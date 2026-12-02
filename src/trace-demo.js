import { html } from './html.js';

// The trace a language publishes: the source trace in traces/, annotated with
// the labels of that language. The build writes it to traces/ of the site.
export const annotatedTraceName = (source, lang) => source.replace(/\.json\.gz$/, `.${lang}.json.gz`);

// A trace demo: the screenshot of the trace in the Performance panel, with
// its text alternative, and a button that opens the trace itself. The script
// loads it into trace.cafe on top of the slide; without the script, or when
// the network fails, the screenshot tells the same story. `image` is the
// name of the screenshot in public/assets/, one per language because it
// shows the annotations (AVIF and WebP, 2560 x 1440); `t` holds alt, caption
// and frameTitle in the slide language. Beside it, the parts of the metric
// the panel shows, the main one marked, and the takeaway.
export const traceDemo = ({ trace, image, parts, t, ui, lang, locale }) => {
  const ms = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  return html`
    <div class="trace-layout">
      <div class="demo" data-trace="../traces/${annotatedTraceName(trace.source, lang)}">
        <figure>
          <picture>
            <source type="image/avif" srcset="../assets/${image}.${lang}.avif">
            <img class="trace-shot" src="../assets/${image}.${lang}.webp" width="2560" height="1440" loading="lazy" decoding="async" alt="${t.alt}">
          </picture>
          <figcaption>${t.caption}</figcaption>
        </figure>
        <button type="button" class="demo-open" hidden data-frame-title="${t.frameTitle}" data-close-label="${ui.demo.close}" data-fullscreen-label="${ui.demo.fullscreen}">${ui.demo.open}</button>
      </div>
      <div class="trace-facts">
        <ul class="phases" aria-label="${t.partsLabel}">
          ${parts.map((part) => html`
            <li${part.main ? html` class="is-main"` : ''}><span class="phase-name">${t.parts[part.key]}</span> <span class="phase-value">${ms.format(part.ms)} ms</span></li>`)}
        </ul>
        <p class="takeaway">${t.takeaway}</p>
      </div>
    </div>
  `;
};
