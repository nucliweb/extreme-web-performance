import { html } from '../html.js';

// Baseline as the criterion to adopt a platform feature: the three stages a
// feature goes through, one card per step, each with an example of the talk.
// Statuses and dates come from web-features (the data behind Baseline).
const STAGES = [
  { id: 'limited', icon: 'ic-warn' },
  { id: 'newly', icon: 'ic-ok', english: true },
  { id: 'widely', icon: 'ic-ok', english: true },
];
const ROWS = ['example', 'adopt'];

const example = ({ code, text }) => html`${code ? html`<code>${code}</code>` : ''}${text}`;

export default {
  id: 'baseline',
  section: 'modern',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <p class="lead">${t.lead}</p>
    <ol class="source-cards baseline-stages" data-build="cumulative">
      ${STAGES.map(({ id, icon, english }) => {
        const stage = t.stages[id];
        return html`
        <li class="source-card" data-status="${id}">
          <h3${english ? html` lang="en"` : ''}><span class="ic ${icon}" aria-hidden="true"></span>${stage.name}</h3>
          <p class="frame-summary">${stage.summary}</p>
          <dl>
            ${ROWS.map((row) => html`<dt>${t.rows[row]}</dt><dd>${row === 'example' ? example(stage.example) : stage[row]}</dd>`)}
          </dl>
        </li>`;
      })}
    </ol>
    <p class="takeaway">${t.takeaway}</p>
    <p class="source">${t.source}</p>
  `,
  text: {
    ca: {
      title: 'Baseline: quan ho puc fer servir?',
      lead: "Una funcionalitat és Baseline quan funciona a Chrome, Edge, Firefox i Safari, d'escriptori i de mòbil.",
      rows: { example: 'Exemple', adopt: "Com l'adoptem" },
      stages: {
        limited: {
          name: 'Disponibilitat limitada',
          summary: 'Encara falta algun dels navegadors principals.',
          example: { code: 'scheduler.yield()', text: ': Chrome 129 i Firefox 142; Safari, encara no.' },
          adopt: 'Com a millora progressiva, amb un pla B per als altres.',
        },
        newly: {
          name: 'Baseline Newly available',
          summary: "Funciona a l'última versió de tots.",
          example: { text: "LCP i INP, des del 12 de desembre de 2025, amb Safari 26.2." },
          adopt: 'Si el nostre públic actualitza el navegador: ho diuen les dades.',
        },
        widely: {
          name: 'Baseline Widely available',
          summary: '30 mesos després, també a les versions que encara es fan servir.',
          example: { code: 'loading="lazy"', text: ', també en iframes: nou el desembre de 2023, ampli el juny de 2026.' },
          adopt: 'Directament, sense pla B.',
        },
      },
      takeaway: 'Baseline no diu si una API és bona: diu quan necessitem un pla B.',
      source: 'Estats i dates de web-features, les dades amb què es calcula Baseline.',
      notes: [
        "En aquest bloc parlarem d'APIs de la plataforma. Abans, però, una pregunta: quan en podem fer servir una? La resposta que ens dona la mateixa plataforma es diu Baseline. Una funcionalitat és Baseline quan funciona als navegadors principals: Chrome, Edge, Firefox i Safari, tant d'escriptori com de mòbil.",
        "Si en falta algun, la funcionalitat té disponibilitat limitada. És el cas de scheduler.yield(), que veurem per millorar l'INP: Chrome el té des de la versió 129 i Firefox des de la 142, però Safari encara no. No vol dir que no el puguem fer servir; vol dir que l'hem de fer servir com a millora progressiva: comprovem si existeix i tenim un pla B per als navegadors que no el tenen.",
        "Quan l'última versió de tots els navegadors principals la suporta, passa a ser Baseline Newly available. Hi ha un exemple que ens toca de prop: les APIs que mesuren l'LCP i l'INP. Safari 26.2 les va incorporar el 12 de desembre de 2025, i des d'aquell dia són Baseline. Vol dir que, amb una solució de RUM pròpia, ja podem mesurar l'LCP i l'INP dels usuaris de Safari i de Firefox. CrUX, en canvi, continua sortint només de Chrome.",
        "I la plataforma no s'atura: l'anchor positioning de CSS, que permet col·locar un element al costat d'un altre sense JavaScript, va passar a Baseline el 8 de desembre de 2026, deu dies abans d'aquesta xerrada.",
        "Trenta mesos després, la funcionalitat passa a Baseline Widely available: ja la tenen també les versions que la majoria de gent encara fa servir. Per exemple, loading=\"lazy\" és Baseline des del desembre de 2023, quan Firefox el va afegir als iframes, i és àmpliament disponible des del juny de 2026. És el que proposàvem per als iframes de YouTube de Baleària, i el podem fer servir sense pla B.",
        "On ho consultem? MDN i Can I use mostren l'estat Baseline de cada funcionalitat. Les dades surten d'un paquet obert, web-features, que també podem fer servir com a objectiu del projecte: per exemple, a Browserslist amb la consulta \"baseline widely available\". I, com veurem al final del bloc, Modern Web Guidance porta aquestes mateixes dades als agents de codi.",
        "La idea que us voldria deixar: Baseline no diu si una API és bona o dolenta. Diu quan necessitem un pla B.",
      ],
    },
  },
};
