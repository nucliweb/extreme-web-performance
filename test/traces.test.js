// Finding events in a trace and writing DevTools annotations into it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { readTrace, writeTrace, finder, annotate } from '../src/traces.js';

// A load: navigation at 10 ms, first byte at 310.2 ms, two LCP candidates
// (the last one at 1,200 ms) and a render-blocking stylesheet.
const loadEvents = () => [
  { name: 'TracingStartedInBrowser', ph: 'I', ts: 1000 },
  { name: 'navigationStart', ph: 'R', ts: 10_000, args: { frame: 'F', data: { documentLoaderURL: 'https://example.test/', isOutermostMainFrame: true, navigationId: 'NAV' } } },
  { name: 'navigationStart', ph: 'R', ts: 10_100, args: { frame: 'F', data: { documentLoaderURL: '', isOutermostMainFrame: true, navigationId: 'BLANK' } } },
  { name: 'ResourceSendRequest', ph: 'I', ts: 10_200, args: { data: { requestId: 'NAV', url: 'https://example.test/' } } },
  { name: 'ResourceReceiveResponse', ph: 'I', ts: 400_000, args: { data: { requestId: 'NAV', timing: { requestTime: 0.0102, receiveHeadersStart: 300 } } } },
  { name: 'ResourceSendRequest', ph: 'I', ts: 320_000, args: { data: { requestId: 'CSS', url: 'https://fonts.example/css?family=Inter', renderBlocking: 'blocking' } } },
  { name: 'largestContentfulPaint::Candidate', ph: 'I', ts: 900_000, args: { frame: 'F', data: { isOutermostMainFrame: true, navigationId: 'NAV', candidateIndex: 1 } } },
  { name: 'largestContentfulPaint::Candidate', ph: 'I', ts: 1_200_000, args: { frame: 'F', data: { isOutermostMainFrame: true, navigationId: 'NAV', candidateIndex: 2 } } },
];

// Two interactions: a 40 ms tap and a 171 ms one, whose pointerdown is its
// longest event, with a 139 ms click dispatch inside.
const sessionEvents = () => [
  { name: 'TracingStartedInBrowser', ph: 'I', ts: 0 },
  { name: 'EventTiming', ph: 'b', ts: 100_000, id2: { local: '1' }, args: { data: { type: 'pointerdown', interactionId: 7, duration: 30 } } },
  { name: 'EventTiming', ph: 'b', ts: 100_010, id2: { local: '2' }, args: { data: { type: 'click', interactionId: 7, duration: 40 } } },
  { name: 'EventDispatch', ph: 'X', ts: 105_000, dur: 20_000, args: { data: { type: 'click' } } },
  { name: 'EventTiming', ph: 'b', ts: 500_000, id2: { local: '3' }, args: { data: { type: 'pointerdown', interactionId: 9, duration: 170.592 } } },
  { name: 'EventTiming', ph: 'b', ts: 500_010, id2: { local: '4' }, args: { data: { type: 'click', interactionId: 9, duration: 170.582 } } },
  { name: 'EventDispatch', ph: 'X', ts: 510_000, dur: 5_000, args: { data: { type: 'pointerdown' } } },
  { name: 'EventDispatch', ph: 'X', ts: 520_000, dur: 139_300, args: { data: { type: 'click' } } },
  { name: 'EventTiming', ph: 'b', ts: 900_000, id2: { local: '5' }, args: { data: { type: 'mouseover', interactionId: 0, duration: 400 } } },
  // Scripts that run inside the 171 ms click: two calls of a tracker, one
  // nested call, and a call of the same tracker in the earlier tap.
  { name: 'FunctionCall', ph: 'X', ts: 521_000, dur: 3_000, args: { data: { url: 'https://tracker.example/pixel.js' } } },
  { name: 'FunctionCall', ph: 'X', ts: 530_000, dur: 25_000, args: { data: { url: 'https://tracker.example/pixel.js' } } },
  { name: 'FunctionCall', ph: 'X', ts: 531_000, dur: 2_000, args: { data: { url: 'https://site.example/app.js' } } },
  { name: 'FunctionCall', ph: 'X', ts: 106_000, dur: 18_000, args: { data: { url: 'https://tracker.example/pixel.js' } } },
];

test('reads a gzipped trace, as an object or as a bare array of events, and writes it back', () => {
  const events = loadEvents();
  assert.deepEqual(readTrace(gzipSync(JSON.stringify(events))), { traceEvents: events, metadata: {} });
  const trace = { traceEvents: events, metadata: { source: 'DevTools' } };
  assert.deepEqual(readTrace(writeTrace(trace)), trace);
});

test('finds the navigation, the first byte of the document and the last LCP candidate', () => {
  const find = finder({ traceEvents: loadEvents() });
  assert.deepEqual(find.navigation(), { key: 'r-1', start: 10_000, end: 10_000 });
  assert.deepEqual(find.firstByte(), { key: 'r-4', start: 310_200, end: 310_200 });
  assert.deepEqual(find.lcp(), { key: 'r-7', start: 1_200_000, end: 1_200_000 });
});

test('a request ends when its resource finishes, as DevTools draws it, and at its start when the trace has no finish', () => {
  const finish = { name: 'ResourceFinish', ph: 'I', ts: 700_000, args: { data: { requestId: 'CSS', finishTime: 0.65 } } };
  const find = finder({ traceEvents: [...loadEvents(), finish] });
  assert.deepEqual(find.request(/fonts\.example\/css/), { key: 's-5', start: 320_000, end: 650_000 });
});

test('finds a request by its URL, keyed as DevTools keys a network request', () => {
  const find = finder({ traceEvents: loadEvents() });
  assert.deepEqual(find.request(/fonts\.example\/css/), { key: 's-5', start: 320_000, end: 320_000 });
  assert.throws(() => find.request(/missing/), /No request matches/);
});

test('finds the slowest interaction, keyed by its longest event, and the dispatch of a type inside it', () => {
  const find = finder({ traceEvents: sessionEvents() });
  const tap = find.slowestInteraction();
  assert.deepEqual(tap, { key: 's-4', start: 500_000, end: 670_592 });
  assert.deepEqual(find.dispatch(tap, 'click'), { key: 'r-7', start: 520_000, end: 659_300 });
  assert.throws(() => find.dispatch(tap, 'keydown'), /No keydown dispatch/);
});

test('finds the longest call of a script inside a span, so a label can name who runs there', () => {
  const find = finder({ traceEvents: sessionEvents() });
  const click = find.dispatch(find.slowestInteraction(), 'click');
  assert.deepEqual(find.call(click, /tracker\.example/), { key: 'r-10', start: 530_000, end: 555_000 });
  assert.deepEqual(find.call(click, /site\.example/), { key: 'r-11', start: 531_000, end: 533_000 });
  assert.throws(() => find.call(click, /missing\.example/), /No call of/);
});

test('finds the largest layout shift without recent input, keyed as DevTools keys a shift, with its score', () => {
  const shift = (ts, score, recent = false) => ({ name: 'LayoutShift', ph: 'I', ts, args: { frame: 'F', data: { weighted_score_delta: score, had_recent_input: recent } } });
  const find = finder({ traceEvents: [...loadEvents(), shift(2_000_000, 0.0009), shift(2_268_000, 0.244), shift(3_000_000, 0.5, true)] });
  assert.deepEqual(find.largestShift(), { key: 's-9', start: 2_268_000, end: 2_268_000, score: 0.244 });
  assert.throws(() => finder({ traceEvents: [...loadEvents(), shift(1, 0.3, true)] }).largestShift(), /No layout shift/);
});

test('writes annotations and the initial zoom in the format DevTools saves, keeping the rest of the trace', () => {
  const trace = { traceEvents: sessionEvents(), metadata: { 'trace-capture-datetime': 'now' } };
  const annotated = annotate(trace, {
    zoom: { start: 450_000, end: 750_000 },
    entries: [{ key: 'r-7', label: 'Click handlers' }],
    ranges: [{ start: 500_000, end: 670_592, label: 'From tap to paint' }],
    links: [{ from: 's-4', to: 'r-7' }],
  });
  assert.equal(annotated.traceEvents, trace.traceEvents);
  assert.equal(annotated.metadata['trace-capture-datetime'], 'now');
  assert.equal(trace.metadata.modifications, undefined, 'the input is not changed');
  const { modifications } = annotated.metadata;
  assert.deepEqual(modifications.entriesModifications, { hiddenEntries: [], expandableEntries: [] });
  assert.deepEqual(modifications.annotations, {
    entryLabels: [{ entry: 'r-7', label: 'Click handlers' }],
    labelledTimeRanges: [{ bounds: { min: 500_000, max: 670_592, range: 170_592 }, label: 'From tap to paint' }],
    linksBetweenEntries: [{ entryFrom: 's-4', entryTo: 'r-7' }],
  });
  // The breadcrumb starts at the whole trace (events at ts 0 do not count)
  // and zooms into the window.
  assert.deepEqual(modifications.initialBreadcrumb, {
    window: { min: 100_000, max: 900_000, range: 800_000 },
    child: { window: { min: 450_000, max: 750_000, range: 300_000 }, child: null },
  });
});
