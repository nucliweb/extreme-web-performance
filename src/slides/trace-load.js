import { html } from '../html.js';
import { traceDemo } from '../trace-demo.js';

// The load of trasmed.com in the Performance panel, with the LCP breakdown
// open. The trace is the speaker's own recording of the homepage (DevTools
// "Save trace", 4 December 2026, emulated phone, 4x CPU, Slow 4G, warm
// cache), trimmed of calls and tasks under 1 ms. The LCP is the photo of the
// first offer, an image with loading="lazy" requested with Low priority. The
// figures in the text are the ones the panel shows for that trace.
const PARTS = [
  { key: 'ttfb', ms: 565 },
  { key: 'loadDelay', ms: 280, main: true },
  { key: 'loadDuration', ms: 2 },
  { key: 'renderDelay', ms: 282 },
];

// What the trace shows when it opens: the parts of the LCP as time ranges,
// the request of the LCP image labelled, and the zoom from the navigation to
// a little after the LCP. Labels are texts of the slide, `annotations`, with
// {ms} filled in from the trace.
const TRACE = {
  source: 'trasmed-home.json.gz',
  annotations: (find) => {
    const navigation = find.navigation();
    const firstByte = find.firstByte();
    const image = find.request(/mallorca\.jpg/);
    const lcp = find.lcp();
    return {
      zoom: { start: navigation.start, end: lcp.start + Math.round((lcp.start - navigation.start) * 0.15) },
      ranges: [
        { text: 'firstByte', start: navigation.start, end: firstByte.start },
        { text: 'loadDelay', start: firstByte.start, end: image.start },
        { text: 'renderDelay', start: image.end, end: lcp.start },
      ],
      entries: [{ text: 'lcpImage', ...image }],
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
      alt: "Panell Performance de Chrome DevTools amb la càrrega de la portada de trasmed.com en un mòbil emulat, ampliada des de la navegació fins poc després de l'LCP, a 1,13 s. Tres franges anotades divideixen el temps: «Fins al primer byte: 565 ms», «La imatge espera: 280 ms» i «Esperant per pintar-la: 282 ms». La pestanya Annotations marca també la petició de la imatge de l'LCP, mallorca.jpg.webp: «Imatge de l'LCP: loading=lazy, prioritat baixa».",
      caption: 'Càrrega de www.trasmed.com en un mòbil emulat, amb la CPU 4 vegades més lenta i xarxa 4G lenta.',
      frameTitle: 'Demo en directe: la traça de la càrrega de trasmed.com a trace.cafe',
      partsLabel: "Parts de l'LCP, d'1.129 ms en total",
      parts: {
        ttfb: 'Fins al primer byte',
        loadDelay: 'Retard de càrrega de la imatge',
        loadDuration: 'Durada de la càrrega, des de la memòria cau',
        renderDelay: 'Retard de renderitzat',
      },
      takeaway: "L'LCP és una imatge amb loading=\"lazy\": el navegador no la demana fins que sap on és.",
      annotations: {
        firstByte: 'Fins al primer byte: {ms} ms',
        loadDelay: 'La imatge espera: {ms} ms',
        renderDelay: 'Esperant per pintar-la: {ms} ms',
        lcpImage: "Imatge de l'LCP: loading=lazy, prioritat baixa",
      },
      notes: [
        "Aquesta és la traça de la càrrega de la portada de Trasmed, oberta al panell Performance. A l'esquerra hi ha els insights, que DevTools calcula a partir de la traça. A la dreta, la línia de temps: la xarxa a dalt, després els fotogrames, els desplaçaments de disseny i el fil principal.",
        "La traça s'obre ja ampliada sobre la càrrega, amb anotacions que divideixen l'LCP en les seves parts. L'element més gran és una imatge: la foto de Mallorca de la franja de destinacions, sota les ofertes. Primer, 565 mil·lisegons fins al primer byte de l'HTML; amb xarxa 4G lenta, és gairebé tot latència de la xarxa. Després, 280 mil·lisegons en què la imatge espera: el navegador no la demana fins aquí, i la demana amb prioritat baixa. La càrrega en si són 2 mil·lisegons, perquè la traça es va gravar amb la memòria cau plena; sense, seria molt més llarga. I encara 282 mil·lisegons més fins que es pinta.",
        "Per què espera? Perquè la imatge porta loading lazy. El navegador no demana una imatge diferida fins que sap que és a prop de la pantalla, és a dir, fins que ha calculat el layout. Per a la imatge de l'LCP, és just el contrari del que volem. Com es podria millorar, ho veurem al bloc Modern.",
        "I fixeu-vos en el CLS: aquesta traça sí que el captura, 0,24, com les dades de camp. Però passa molt més tard, als 19 segons. Ho mirem a la diapositiva següent.",
        "En directe obro aquesta mateixa traça a trace.cafe, que és el panell Performance de DevTools dins d'una pàgina web: no cal instal·lar res ni tenir Chrome obert amb DevTools.",
      ],
    },
  },
};
