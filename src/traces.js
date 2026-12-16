// Traces of the talk: find the events a slide talks about and write DevTools
// annotations into the trace file, so the Performance panel (and trace.cafe,
// which uses it) opens the trace zoomed in and labelled.
//
// The annotation format is the one DevTools saves with "Save trace"
// (front_end/models/trace/types/File.ts in devtools-frontend): it lives in
// metadata.modifications, and events are referenced by key. A raw event is
// `r-<index>`, its position in traceEvents as the file has it; a synthetic
// event, such as an interaction or a network request, is `s-<index>` of the
// raw event it comes from. Times are trace timestamps, in microseconds.
import { gunzipSync, gzipSync } from 'node:zlib';

export const readTrace = (buffer) => {
  const data = JSON.parse(gunzipSync(buffer));
  return Array.isArray(data) ? { traceEvents: data, metadata: {} } : data;
};

export const writeTrace = (trace) => gzipSync(JSON.stringify(trace));

// Something found in a trace: its key and when it starts and ends.
const found = (prefix, index, start, end = start) => ({ key: `${prefix}-${index}`, start, end });

export const finder = ({ traceEvents: events }) => {
  const indexed = events.map((event, index) => ({ event, index }));
  const named = (name) => indexed.filter(({ event }) => event.name === name);

  // The navigation of the page: the main frame loading a document.
  const navigationEvent = () => {
    const match = named('navigationStart').find(({ event }) => event.args?.data?.isOutermostMainFrame && event.args.data.documentLoaderURL);
    if (!match) throw new Error('No navigation in the trace');
    return match;
  };

  const navigation = () => {
    const { event, index } = navigationEvent();
    return found('r', index, event.ts);
  };

  // The first byte of the document, as DevTools measures TTFB: when the
  // response headers start to arrive.
  const firstByte = () => {
    const id = navigationEvent().event.args.data.navigationId;
    const match = named('ResourceReceiveResponse').find(({ event }) => event.args?.data?.requestId === id);
    if (!match) throw new Error('No response for the document');
    const { requestTime, receiveHeadersStart } = match.event.args.data.timing;
    return found('r', match.index, Math.round(requestTime * 1e6 + receiveHeadersStart * 1000));
  };

  // The LCP is the last candidate of the main frame.
  const lcp = () => {
    const match = named('largestContentfulPaint::Candidate').filter(({ event }) => event.args?.data?.isOutermostMainFrame).at(-1);
    if (!match) throw new Error('No LCP candidate in the trace');
    return found('r', match.index, match.event.ts);
  };

  // A request lasts until its resource finishes (finishTime, on the clock of
  // the trace in seconds), as DevTools draws it; without a finish, it is the
  // moment it was sent.
  const request = (url) => {
    const match = named('ResourceSendRequest').find(({ event }) => url.test(event.args?.data?.url ?? ''));
    if (!match) throw new Error(`No request matches ${url}`);
    const id = match.event.args.data.requestId;
    const finish = named('ResourceFinish').find(({ event }) => event.args?.data?.requestId === id)?.event;
    const end = finish ? (finish.args.data.finishTime ? Math.round(finish.args.data.finishTime * 1e6) : finish.ts) : match.event.ts;
    return found('s', match.index, match.event.ts, end);
  };

  // An interaction is the events that share an interactionId; it lasts as
  // long as its longest event, which is also the one DevTools draws.
  const slowestInteraction = () => {
    const longest = new Map();
    for (const { event, index } of named('EventTiming')) {
      const data = event.args?.data;
      if (event.ph !== 'b' || !data?.interactionId) continue;
      const current = longest.get(data.interactionId);
      if (!current || data.duration > current.event.args.data.duration) longest.set(data.interactionId, { event, index });
    }
    if (!longest.size) throw new Error('No interaction in the trace');
    const { event, index } = [...longest.values()].reduce((a, b) => (b.event.args.data.duration > a.event.args.data.duration ? b : a));
    return found('s', index, event.ts, event.ts + Math.round(event.args.data.duration * 1000));
  };

  // The longest dispatch of an event type inside a span, such as the click
  // handlers of an interaction.
  const dispatch = (span, type) => {
    const match = named('EventDispatch')
      .filter(({ event }) => event.args?.data?.type === type && event.ts >= span.start && event.ts <= span.end)
      .reduce((a, b) => (!a || b.event.dur > a.event.dur ? b : a), null);
    if (!match) throw new Error(`No ${type} dispatch in that span`);
    return found('r', match.index, match.event.ts, match.event.ts + match.event.dur);
  };

  // The longest call of a script (by its URL) that runs whole inside a span,
  // such as a tracker inside the click handlers. A script's top-level call is
  // the "Function call" entry that names it in the flame chart.
  const call = (span, url) => {
    const match = named('FunctionCall')
      .filter(({ event }) => url.test(event.args?.data?.url ?? '') && event.ts >= span.start && event.ts + event.dur <= span.end)
      .reduce((a, b) => (!a || b.event.dur > a.event.dur ? b : a), null);
    if (!match) throw new Error(`No call of ${url} in that span`);
    return found('r', match.index, match.event.ts, match.event.ts + match.event.dur);
  };

  // The largest layout shift, as CLS counts them: without recent input. A
  // shift is a synthetic event in DevTools, keyed from its raw event; the
  // score is the one CLS adds up (weighted_score_delta).
  const largestShift = () => {
    const match = named('LayoutShift')
      .filter(({ event }) => event.args?.data && !event.args.data.had_recent_input)
      .reduce((a, b) => (!a || b.event.args.data.weighted_score_delta > a.event.args.data.weighted_score_delta ? b : a), null);
    if (!match) throw new Error('No layout shift without recent input in the trace');
    return { ...found('s', match.index, match.event.ts), score: match.event.args.data.weighted_score_delta };
  };

  return { navigation, firstByte, lcp, request, slowestInteraction, dispatch, call, largestShift };
};

const traceWindow = (min, max) => ({ min, max, range: max - min });

// The whole trace, from its first to its last timestamp. Metadata events
// carry ts 0 and do not count.
const bounds = (events) => {
  let min = Infinity;
  let max = -Infinity;
  for (const event of events) {
    if (typeof event.ts !== 'number' || event.ts === 0) continue;
    min = Math.min(min, event.ts);
    max = Math.max(max, event.ts + (event.dur ?? 0));
  }
  return traceWindow(min, max);
};

// A copy of the trace with the annotations and the initial zoom in its
// metadata. The events are shared, not copied.
export const annotate = (trace, { zoom, entries = [], ranges = [], links = [] }) => ({
  ...trace,
  metadata: {
    ...trace.metadata,
    modifications: {
      entriesModifications: { hiddenEntries: [], expandableEntries: [] },
      initialBreadcrumb: {
        window: bounds(trace.traceEvents),
        child: zoom ? { window: traceWindow(zoom.start, zoom.end), child: null } : null,
      },
      annotations: {
        entryLabels: entries.map(({ key, label }) => ({ entry: key, label })),
        labelledTimeRanges: ranges.map(({ start, end, label }) => ({ bounds: traceWindow(start, end), label })),
        linksBetweenEntries: links.map(({ from, to }) => ({ entryFrom: from, entryTo: to })),
      },
    },
  },
});
