import { html } from './html.js';
import { highlightSql } from './highlight.js';

// The trace a language publishes: the source trace in traces/, annotated with
// the labels of that language. The build writes it to traces/ of the site.
export const annotatedTraceName = (source, lang) => source.replace(/\.json\.gz$/, `.${lang}.json.gz`);

// A trace with no annotations, one that only Perfetto opens, is the same in
// every language: the build publishes it once, as recorded.
// Two slides can annotate the same source trace: `name` tells their
// published traces apart.
export const publishedTraceName = (trace, lang) => (trace.annotations ? annotatedTraceName(trace.name ?? trace.source, lang) : trace.source);

// A trace demo: the screenshot of the trace in the Performance panel, with
// its text alternative, and a button that opens the trace itself. The script
// loads it into trace.cafe on top of the slide; without the script, or when
// the network fails, the screenshot tells the same story. `image` is the
// name of the screenshot in public/assets/, one per language because it
// shows the annotations (AVIF and WebP, 2560 x 1440); `t` holds alt, caption
// and frameTitle in the slide language. Beside it, the parts of the metric
// the panel shows, the main one marked, and the takeaway. A part in ms has
// `ms`; any other figure, such as a CLS score, has its text in `value`.
// With `query`, the trace opens in Perfetto UI instead, which runs that SQL
// as soon as the trace loads and shows its result in a tab titled `title`.
// A second button shows the query, highlighted, in a modal dialog: invoker
// commands open and close it with no script, and the code scrolls inside
// the dialog, so the slide underneath stays as it was. `label` says what
// the query is for.
// `data` is the text the screenshot shows, such as the result of that query
// as a table: in the text view it takes the place of the screenshot.
export const traceDemo = ({ trace, image, parts, t, ui, lang, locale, query, data = '' }) => {
  const ms = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const viewer = query ? html` data-viewer="perfetto" data-query="${query.sql}" data-query-title="${query.title}"` : '';
  const dialogId = `query-${image}`;
  const showQuery = query ? html`
        <button type="button" class="query-open" commandfor="${dialogId}" command="show-modal">${ui.demo.showQuery}</button>` : '';
  const queryDialog = query ? html`
      <dialog class="query-dialog" id="${dialogId}" aria-labelledby="${dialogId}-title">
        <div class="query-header">
          <h3 id="${dialogId}-title">${query.title}</h3>
          <button type="button" class="query-close" commandfor="${dialogId}" command="close">${ui.demo.closeQuery}</button>
        </div>
        <p class="query-label">${query.label}</p>
        <pre class="query" tabindex="0" aria-labelledby="${dialogId}-title"><code>${highlightSql(query.sql)}</code></pre>
      </dialog>` : '';
  return html`
    <div class="trace-layout">
      <div class="trace-main">
      <div class="demo" data-trace="../traces/${publishedTraceName(trace, lang)}"${viewer}>
        <figure>
          <picture>
            <source type="image/avif" srcset="../assets/${image}.${lang}.avif">
            <img class="trace-shot" src="../assets/${image}.${lang}.webp" width="2560" height="1440" loading="lazy" decoding="async" alt="${t.alt}">
          </picture>
          <figcaption>${t.caption}</figcaption>
        </figure>
        <button type="button" class="demo-open" hidden data-frame-title="${t.frameTitle}" data-close-label="${ui.demo.close}" data-fullscreen-label="${ui.demo.fullscreen}">${ui.demo.open}</button>${showQuery}
      </div>
      ${queryDialog}
      ${data}
      </div>
      <div class="trace-facts">
        <ul class="phases" aria-label="${t.partsLabel}">
          ${parts.map((part) => html`
            <li${part.main ? html` class="is-main"` : ''}><span class="phase-name">${t.parts[part.key]}</span> <span class="phase-value">${part.value ?? `${ms.format(part.ms)} ms`}</span></li>`)}
        </ul>
        <p class="takeaway">${t.takeaway}</p>
      </div>
    </div>
  `;
};
