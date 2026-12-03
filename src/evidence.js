import { html } from './html.js';

// A screenshot as evidence: one image for every language (AVIF and WebP in
// public/assets/, `width` x `height`), with its full description and a
// caption, and beside it the facts it shows and the takeaway. `facts` are
// { name, value } in the slide language, the main ones marked.
export const evidence = ({ image, width, height, t, facts }) => html`
  <div class="trace-layout">
    <div class="trace-main">
      <figure class="evidence">
        <picture>
          <source type="image/avif" srcset="../assets/${image}.avif">
          <img class="trace-shot" src="../assets/${image}.webp" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${t.alt}">
        </picture>
        <figcaption>${t.caption}</figcaption>
      </figure>
    </div>
    <div class="trace-facts">
      <ul class="phases" aria-label="${t.factsLabel}">
        ${facts.map((fact) => html`
        <li${fact.main ? html` class="is-main"` : ''}><span class="phase-name">${fact.name}</span> <span class="phase-value">${fact.value}</span></li>`)}
      </ul>
      <p class="takeaway">${t.takeaway}</p>
    </div>
  </div>
`;
