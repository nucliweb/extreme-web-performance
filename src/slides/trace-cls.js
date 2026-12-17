import { html } from '../html.js';
import { traceDemo } from '../trace-demo.js';

// The layout shift of the Trasmed homepage, in the same trace as its load
// (trace-load): a single shift of 0.244 at 19.6 s, the CLS of the field data.
// MAIN#content moves 94 CSS px down when the booking widget is inserted
// above it, and the offers become a carousel. Right before it, a JavaScript
// chunk of 364 kB requested at 0.6 s arrives at 19.2 s, and a 229 ms call of
// the site's script runs. The trace is published under its own name, with
// its own annotations.
const SHIFT_PX = 94;
const SCRIPT_MS = 229;

const TRACE = {
  source: 'trasmed-home.json.gz',
  name: 'trasmed-cls.json.gz',
  annotations: (find) => {
    const shift = find.largestShift();
    const span = { start: shift.start - 1_200_000, end: shift.start + 150_000 };
    return {
      zoom: { start: shift.start - 700_000, end: shift.start + 150_000 },
      entries: [
        { text: 'chunk', ...find.request(/1xjboxe_ofaup\.js/) },
        { text: 'script', ...find.call(span, /1kgke76dmifm0\.js/) },
        { text: 'shift', ...shift },
      ],
    };
  },
};

export default {
  id: 'trace-cls',
  section: 'extrem',
  trace: TRACE,
  render: ({ t, ui, lang, locale }) => {
    const number = (value, digits) => new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
    const parts = [
      { key: 'score', value: number(0.244, 2), main: true },
      { key: 'when', value: `${number(19.6, 1)} s` },
      { key: 'moved', value: `${SHIFT_PX} px` },
      { key: 'script', ms: SCRIPT_MS },
    ];
    return html`
      <h2>${t.title}</h2>
      ${traceDemo({ trace: TRACE, image: 'trace-cls', parts, t, ui, lang, locale })}
    `;
  },
  text: {
    ca: {
      title: 'Un sol desplaçament, als 19 segons',
      alt: "Panell Performance de Chrome DevTools amb la mateixa càrrega de trasmed.com, ampliada al voltant dels 19,5 s. Al fil principal, una crida llarga marcada: «Codi del web: 229 ms». A la pista de desplaçaments, just després, un sol desplaçament marcat: «Desplaçament de 0,24». La pestanya Annotations també marca la petició de JavaScript que acaba just abans: «JavaScript de 364 kB, sense memòria cau».",
      caption: 'La mateixa traça de la càrrega, quan arriba el JavaScript que faltava.',
      frameTitle: 'Demo en directe: el desplaçament de la portada de trasmed.com a trace.cafe',
      partsLabel: 'El desplaçament de la portada de trasmed.com',
      parts: {
        score: 'Puntuació del desplaçament: el CLS de les dades de camp',
        when: 'Quan passa, des de la navegació',
        moved: 'Quant baixa el contingut principal',
        script: 'Codi del web just abans',
      },
      takeaway: "El widget de reserva apareix a sobre quan arriba el seu JavaScript, i tot el que hi havia baixa.",
      annotations: {
        chunk: 'JavaScript de 364 kB, sense memòria cau',
        script: 'Codi del web: {ms} ms',
        shift: 'Desplaçament de 0,24',
      },
      notes: [
        "A la mateixa traça hi ha el CLS que veiem a les dades de camp: un sol desplaçament de 0,24, molt per sobre del 0,1 que es considera bo. Però no passa durant la càrrega que hem vist, sinó als 19 segons i mig.",
        "Què passa just abans? Un fragment de JavaScript de 364 kB comprimits, 1,1 MB un cop descomprimit, que es va demanar als 0,6 segons, no acaba de descarregar-se fins als 19,2 segons: és un dels pocs que no venien de la memòria cau, i amb 4G lenta competeix amb tota la resta. Quan arriba, el codi del web s'executa durant 229 mil·lisegons, i en acabar insereix el widget de reserva a sobre del contingut. Amb una connexió real arribaria abans; el desplaçament seria el mateix, perquè depèn de quan arriba el codi, no del segon exacte.",
        "El contingut principal baixa 94 píxels, i les ofertes, que fins aleshores eren dues targetes una al costat de l'altra, es converteixen en un carrusel. Per a qui ja estava llegint o anava a fer clic en una oferta, la pàgina es mou just en aquell moment.",
        "És un bon exemple de per què el CLS no és només de la càrrega: compta tota la visita. I de per què val la pena gravar traces llargues: en una de cinc segons no hi seria. Com evitar-ho, ho veurem al bloc Modern.",
      ],
    },
  },
};
