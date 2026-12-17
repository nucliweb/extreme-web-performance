import { html } from '../html.js';
import { highlightHtml } from '../highlight.js';

// The LCP of the Trasmed homepage as a case of the Modern block, with the
// figures of trace-load: a photo with loading="lazy", requested with Low
// priority 280 ms after the first byte, painted at 1,129 ms (warm cache).
// Checked on the live page (16 December 2026): loading="lazy", no
// fetchpriority, one srcset candidate and no sizes. The offer cards load
// 1920 x 1080 images of about 200 kB to show them about 116 CSS px wide.
// How it could improve: no lazy on the LCP image, fetchpriority="high"
// (Baseline Newly available, October 2024), srcset and sizes (Widely).
const OPTIONS = [
  { id: 'lazy' },
  { id: 'priority', status: 'newly' },
  { id: 'sizes', status: 'widely' },
];

export default {
  id: 'lcp-image',
  section: 'modern',
  render: ({ t, locale }) => {
    const ms = (value) => `${new Intl.NumberFormat(locale).format(value)} ms`;
    const facts = [
      { name: t.facts.delay, value: ms(280), main: true },
      { name: t.facts.priority, value: t.facts.low },
      { name: t.facts.lcp, value: ms(1129) },
    ];
    return html`
      <h2>${t.title}</h2>
      <div class="patient-layout">
        <div class="patient-found">
          <h3>${t.foundTitle}</h3>
          <ul class="phases" aria-label="${t.factsLabel}">
            ${facts.map((fact) => html`
            <li${fact.main ? html` class="is-main"` : ''}><span class="phase-name">${fact.name}</span> <span class="phase-value">${fact.value}</span></li>`)}
          </ul>
          <p>${t.why}</p>
        </div>
        <div class="patient-fix" data-step="1">
          <h3>${t.fixTitle}</h3>
          <p class="frame-summary">${t.fixSummary}</p>
          <pre class="code-block"><code>${highlightHtml(t.code)}</code></pre>
          <ol class="patient-options">
            ${OPTIONS.map(({ id, status }) => html`
            <li>${status ? html`<span class="baseline-status" data-status="${status}" lang="en"><span class="ic ic-ok" aria-hidden="true"></span>${t.statuses[status]}</span> ` : ''}${t.options[id]}</li>`)}
          </ol>
        </div>
      </div>
      <p class="takeaway">${t.takeaway}</p>
    `;
  },
  text: {
    ca: {
      title: "LCP: la imatge que el navegador espera",
      foundTitle: 'Què hi trobem',
      factsLabel: "La imatge de l'LCP de la portada de trasmed.com, al mòbil",
      facts: {
        delay: 'Retard de càrrega de la imatge, després del primer byte',
        priority: 'Prioritat amb què es demana',
        low: 'Baixa',
        lcp: "LCP, amb la memòria cau plena",
      },
      why: 'La imatge de l\'LCP porta loading="lazy": el navegador no la demana fins que sap on és.',
      fixTitle: 'Com podria millorar',
      fixSummary: "La imatge de l'LCP, sense lazy i amb prioritat alta.",
      code: `<img src="mallorca.jpg.webp" alt="…"
     width="640" height="360"
     fetchpriority="high">`,
      statuses: { newly: 'Baseline Newly', widely: 'Baseline Widely' },
      options: {
        lazy: "Cap loading=\"lazy\" a la imatge de l'LCP: les de sota la pantalla, sí.",
        priority: 'fetchpriority="high": que la demani de les primeres.',
        sizes: 'srcset i sizes a les targetes: no 1920 × 1080 per mostrar-les a 116 px.',
      },
      takeaway: "Lazy és per al que no es veu; l'LCP és, per definició, el que més es veu.",
      notes: [
        "Tornem a la càrrega de Trasmed. L'LCP és una imatge, i el temps que s'hi perd és el de la imatge esperant: 280 mil·lisegons després del primer byte, i demanada amb prioritat baixa.",
        "La causa és un atribut: loading lazy. És una bona pràctica per a les imatges de sota la pantalla, però a la imatge de l'LCP fa que el navegador no la demani fins que ha calculat el layout, i amb prioritat baixa. Molts components d'imatge el posen per defecte.",
        "Com podria millorar? A la imatge de l'LCP, cap loading lazy, i fetchpriority high perquè el navegador la demani entre les primeres. fetchpriority és Baseline Newly available des de l'octubre de 2024; on no hi és, el navegador ignora l'atribut i no es trenca res: és millora progressiva per si sola.",
        "I ja que hi som: les imatges de les targetes d'ofertes són de 1920 per 1080, unes 200 kB cadascuna, per mostrar-les a uns 116 píxels CSS d'amplada, uns 350 píxels reals en un mòbil de densitat 3. Amb srcset i sizes, que són Baseline Widely available des de fa anys, el navegador tria la mida que necessita.",
        "Un matís: aquesta traça es va gravar amb la memòria cau plena, i la imatge va trigar 2 mil·lisegons a carregar. Sense memòria cau, el retard seria el mateix, i a més s'hi sumaria la descàrrega.",
      ],
    },
  },
};
