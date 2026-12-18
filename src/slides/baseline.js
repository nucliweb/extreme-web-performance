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
    es: {
      title: 'Baseline: ¿cuándo puedo usarlo?',
      lead: 'Una funcionalidad es Baseline cuando funciona en Chrome, Edge, Firefox y Safari, de escritorio y de móvil.',
      rows: { example: 'Ejemplo', adopt: 'Cómo la adoptamos' },
      stages: {
        limited: {
          name: 'Disponibilidad limitada',
          summary: 'Todavía falta alguno de los navegadores principales.',
          example: { code: 'scheduler.yield()', text: ': Chrome 129 y Firefox 142; Safari, todavía no.' },
          adopt: 'Como mejora progresiva, con un plan B para los demás.',
        },
        newly: {
          name: 'Baseline Newly available',
          summary: 'Funciona en la última versión de todos.',
          example: { text: 'LCP e INP, desde el 12 de diciembre de 2025, con Safari 26.2.' },
          adopt: 'Si nuestro público actualiza el navegador: lo dicen los datos.',
        },
        widely: {
          name: 'Baseline Widely available',
          summary: '30 meses después, también en las versiones que todavía se usan.',
          example: { code: 'loading="lazy"', text: ', también en iframes: nuevo en diciembre de 2023, amplio en junio de 2026.' },
          adopt: 'Directamente, sin plan B.',
        },
      },
      takeaway: 'Baseline no dice si una API es buena: dice cuándo necesitamos un plan B.',
      source: 'Estados y fechas de web-features, los datos con los que se calcula Baseline.',
      notes: [
        'En este bloque hablaremos de APIs de la plataforma. Antes, sin embargo, una pregunta: ¿cuándo podemos usar una? La respuesta que nos da la propia plataforma se llama Baseline. Una funcionalidad es Baseline cuando funciona en los navegadores principales: Chrome, Edge, Firefox y Safari, tanto de escritorio como de móvil.',
        'Si falta alguno, la funcionalidad tiene disponibilidad limitada. Es el caso de scheduler.yield(), que veremos para mejorar el INP: Chrome lo tiene desde la versión 129 y Firefox desde la 142, pero Safari todavía no. No quiere decir que no podamos usarlo; quiere decir que tenemos que usarlo como mejora progresiva: comprobamos si existe y tenemos un plan B para los navegadores que no lo tienen.',
        'Cuando la última versión de todos los navegadores principales la soporta, pasa a ser Baseline Newly available. Hay un ejemplo que nos toca de cerca: las APIs que miden el LCP y el INP. Safari 26.2 las incorporó el 12 de diciembre de 2025, y desde ese día son Baseline. Quiere decir que, con una solución de RUM propia, ya podemos medir el LCP y el INP de los usuarios y usuarias de Safari y de Firefox. CrUX, en cambio, sigue saliendo solo de Chrome.',
        'Y la plataforma no se detiene: el anchor positioning de CSS, que permite colocar un elemento al lado de otro sin JavaScript, pasó a Baseline el 8 de diciembre de 2026, diez días antes de esta charla.',
        'Treinta meses después, la funcionalidad pasa a Baseline Widely available: ya la tienen también las versiones que la mayoría de la gente todavía usa. Por ejemplo, loading="lazy" es Baseline desde diciembre de 2023, cuando Firefox lo añadió a los iframes, y está ampliamente disponible desde junio de 2026. Es lo que proponíamos para los iframes de YouTube de Baleària, y podemos usarlo sin plan B.',
        '¿Dónde lo consultamos? MDN y Can I use muestran el estado Baseline de cada funcionalidad. Los datos salen de un paquete abierto, web-features, que también podemos usar como objetivo del proyecto: por ejemplo, en Browserslist con la consulta "baseline widely available". Y, como veremos al final del bloque, Modern Web Guidance lleva estos mismos datos a los agentes de código.',
        'La idea que os querría dejar: Baseline no dice si una API es buena o mala. Dice cuándo necesitamos un plan B.',
      ],
    },
    en: {
      title: 'Baseline: when can I use it?',
      lead: 'A feature is Baseline when it works in Chrome, Edge, Firefox and Safari, on desktop and on mobile.',
      rows: { example: 'Example', adopt: 'How we adopt it' },
      stages: {
        limited: {
          name: 'Limited availability',
          summary: 'One of the main browsers is still missing.',
          example: { code: 'scheduler.yield()', text: ': Chrome 129 and Firefox 142; Safari, not yet.' },
          adopt: 'As progressive enhancement, with a fallback for the rest.',
        },
        newly: {
          name: 'Baseline Newly available',
          summary: 'Works in the latest version of all of them.',
          example: { text: 'LCP and INP, since 12 December 2025, with Safari 26.2.' },
          adopt: 'If our audience keeps their browsers up to date: the data tells us.',
        },
        widely: {
          name: 'Baseline Widely available',
          summary: '30 months later, also in the versions still in use.',
          example: { code: 'loading="lazy"', text: ', in iframes too: newly available in December 2023, widely available in June 2026.' },
          adopt: 'Straight away, with no fallback.',
        },
      },
      takeaway: 'Baseline does not say whether an API is good: it says when we need a fallback.',
      source: 'Statuses and dates from web-features, the data Baseline is computed from.',
      notes: [
        'This block is about platform APIs. First, though, a question: when can we use one? The answer the platform itself gives us is called Baseline. A feature is Baseline when it works in the main browsers: Chrome, Edge, Firefox and Safari, on both desktop and mobile.',
        'If one is missing, the feature has limited availability. That is the case of scheduler.yield(), which we will use to improve INP: Chrome has had it since version 129 and Firefox since 142, but Safari does not have it yet. It does not mean we cannot use it; it means we have to use it as progressive enhancement: we check whether it exists and keep a fallback for the browsers that lack it.',
        'When the latest version of every main browser supports it, it becomes Baseline Newly available. One example is close to home: the APIs that measure LCP and INP. Safari 26.2 shipped them on 12 December 2025, and since that day they are Baseline. So, with our own RUM solution, we can now measure LCP and INP for people browsing with Safari and Firefox. CrUX, on the other hand, still comes from Chrome only.',
        'And the platform keeps moving: CSS anchor positioning, which places an element next to another one without JavaScript, became Baseline on 8 December 2026, ten days before this talk.',
        'Thirty months later, the feature becomes Baseline Widely available: the versions most people still use have it too. For example, loading="lazy" has been Baseline since December 2023, when Firefox added it to iframes, and widely available since June 2026. It is what we proposed for the YouTube iframes on Baleària, and we can use it with no fallback.',
        'Where do we check it? MDN and Can I use show the Baseline status of every feature. The data comes from an open package, web-features, which we can also use as the target of our project: for example, in Browserslist with the query "baseline widely available". And, as we will see at the end of the block, Modern Web Guidance brings this same data to coding agents.',
        'The idea I would like to leave you with: Baseline does not say whether an API is good or bad. It says when we need a fallback.',
      ],
    },
  },
};
