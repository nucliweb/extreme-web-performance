import { html } from '../html.js';
import { traceDemo } from '../trace-demo.js';

// The load of trasmed.com in the Performance panel, with the LCP breakdown
// open. The screenshot comes from the trace in public/traces/; the figures in
// the text are the ones the panel shows for that trace.
const PARTS = [
  { key: 'ttfb', ms: 564 },
  { key: 'renderDelay', ms: 806, main: true },
];

// What the trace shows when it opens: the two parts of the LCP as time
// ranges, the render-blocking stylesheet of Google Fonts labelled, and the
// zoom from the navigation to a little after the LCP. Labels are texts of
// the slide, `annotations`, with {ms} filled in from the trace.
const TRACE = {
  source: 'trasmed-home.json.gz',
  annotations: (find) => {
    const navigation = find.navigation();
    const firstByte = find.firstByte();
    const lcp = find.lcp();
    return {
      zoom: { start: navigation.start, end: lcp.start + Math.round((lcp.start - navigation.start) * 0.15) },
      ranges: [
        { text: 'firstByte', start: navigation.start, end: firstByte.start },
        { text: 'renderDelay', start: firstByte.start, end: lcp.start },
      ],
      entries: [{ text: 'fontCss', ...find.request(/fonts\.googleapis\.com\/css/) }],
    };
  },
};

export default {
  id: 'trace-load',
  section: 'extrem',
  trace: TRACE,
  render: ({ t, ui, lang, locale }) => html`
    <h2>${t.title}</h2>
    ${traceDemo({ trace: TRACE, image: 'trace-load', parts: PARTS, t, ui, lang, locale })}
  `,
  text: {
    ca: {
      title: 'La càrrega de Trasmed, al panell Performance',
      alt: "Panell Performance de Chrome DevTools amb la càrrega de la portada de trasmed.com en un mòbil emulat, ampliada des de la navegació fins poc després de l'LCP, a 1,37 s. Dues franges anotades divideixen el temps: «Fins al primer byte: 564 ms» i «Esperant per pintar l'LCP: 806 ms». A la pista de xarxa, la petició del CSS de Google Fonts ocupa gairebé tota la segona franja, i la pestanya Annotations la marca: «CSS de Google Fonts: bloqueja el renderitzat».",
      caption: 'Càrrega de www.trasmed.com en un mòbil emulat, amb la CPU 4 vegades més lenta i xarxa 4G lenta.',
      frameTitle: 'Demo en directe: la traça de la càrrega de trasmed.com a trace.cafe',
      partsLabel: "Parts de l'LCP, d'1.370 ms en total",
      parts: { ttfb: 'Fins al primer byte', renderDelay: "Retard de renderitzat de l'element" },
      takeaway: "L'LCP és un text: més de la meitat del temps passa després del primer byte, esperant per pintar-lo.",
      annotations: {
        firstByte: 'Fins al primer byte: {ms} ms',
        renderDelay: "Esperant per pintar l'LCP: {ms} ms",
        fontCss: 'CSS de Google Fonts: bloqueja el renderitzat',
      },
      notes: [
        "Aquesta és la traça de la càrrega de la portada de Trasmed, oberta al panell Performance. A l'esquerra hi ha els insights, que DevTools calcula a partir de la traça. A la dreta, la línia de temps: la xarxa a dalt, després els fotogrames, els desplaçaments de disseny i el fil principal.",
        "La traça s'obre ja ampliada sobre la càrrega, amb anotacions que divideixen l'LCP en les seves parts. L'element més gran és un text, i el temps es reparteix en dues parts: 564 mil·lisegons fins que arriba el primer byte de l'HTML i 806 mil·lisegons més fins que el text es pinta. Com que és un text, no hi ha cap imatge per descarregar: aquest retard és el navegador esperant recursos que bloquegen el renderitzat, com el CSS de Google Fonts. Els insights ho assenyalen: peticions que bloquegen el renderitzat, amb un estalvi estimat de 603 mil·lisegons, i la visualització de les fonts.",
        "Fixeu-vos també en el CLS: 0,00. A les dades de camp és de 0,24, i les APIs de la mateixa pàgina sí que veuen un desplaçament gran del carrusel. Una sola càrrega de laboratori no sempre reprodueix el que viuen els usuaris; per això la contrastem sempre amb les dades de camp.",
        "En directe obro aquesta mateixa traça a trace.cafe, que és el panell Performance de DevTools dins d'una pàgina web: no cal instal·lar res ni tenir Chrome obert amb DevTools.",
      ],
    },
  },
};
