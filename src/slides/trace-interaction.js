import { html } from '../html.js';
import { traceDemo } from '../trace-demo.js';

// One interaction in the Performance panel: a session of five taps on the
// home page of trasmed.com, with the INP breakdown open. The phases are the
// ones the panel shows for that trace (public/traces/trasmed-session.json.gz).
const PARTS = [
  { key: 'input', ms: 20 },
  { key: 'processing', ms: 143, main: true },
  { key: 'presentation', ms: 8 },
];

// What the trace shows when it opens: the slowest interaction as a time
// range and, inside its click handlers, who runs: the site's own code and
// the two largest trackers, labelled on their longest call. Zoomed in close
// on the interaction, so the labels of calls that sit side by side do not
// overlap; Google Tag Manager (7 ms) runs between TikTok and Facebook and
// its label would cover theirs, so the notes name it instead.
// Labels are texts of the slide, `annotations`, with {ms} filled in.
const SCRIPTS = {
  site: /www\.trasmed\.com\/_next\//,
  facebook: /connect\.facebook\.net\//,
  tiktok: /analytics\.tiktok\.com\//,
};
export const TRACE = {
  source: 'trasmed-session.json.gz',
  annotations: (find) => {
    const tap = find.slowestInteraction();
    const handlers = find.dispatch(tap, 'click');
    const margin = Math.round((tap.end - tap.start) * 0.005);
    return {
      zoom: { start: tap.start - margin, end: tap.end + margin },
      ranges: [{ text: 'tap', start: tap.start, end: tap.end }],
      entries: Object.entries(SCRIPTS).map(([text, url]) => ({ text, ...find.call(handlers, url) })),
    };
  },
};

export default {
  id: 'trace-interaction',
  section: 'extrem',
  trace: TRACE,
  render: ({ t, ui, lang, locale }) => html`
    <h2>${t.title}</h2>
    ${traceDemo({ trace: TRACE, image: 'trace-interaction', parts: PARTS, t, ui, lang, locale })}
  `,
  text: {
    ca: {
      title: 'Una interacció, per dins',
      alt: "Panell Performance amb una sessió de cinc clics a la portada de trasmed.com, ampliada sobre el clic al menú principal. Una franja anotada, «Del clic al pintat: 171 ms», cobreix tota la interacció. Al fil principal, dins de l'esdeveniment click, tres etiquetes marquen qui s'executa: «TikTok: 14 ms» i «Facebook: 25 ms» a les seves crides, al principi, i «Codi del web: 80 ms» a la crida més llarga, que ocupa la segona meitat del clic.",
      caption: 'Cinc clics a la portada de www.trasmed.com en un mòbil emulat, amb la CPU 4 vegades més lenta.',
      frameTitle: 'Demo en directe: la traça dels cinc clics a trasmed.com a trace.cafe',
      partsLabel: "Fases de l'INP del clic al menú, de 171 ms en total",
      parts: { input: "Retard d'entrada", processing: 'Processament', presentation: 'Presentació' },
      takeaway: 'El temps és del processament: el codi que respon al clic.',
      annotations: {
        tap: 'Del clic al pintat: {ms} ms',
        site: 'Codi del web: {ms} ms',
        facebook: 'Facebook: {ms} ms',
        tiktok: 'TikTok: {ms} ms',
      },
      notes: [
        "Ara, una interacció. He gravat una sessió en què faig clic a cinc controls de la portada: les fletxes i els punts del carrusel i el menú principal. DevTools mostra cada interacció a la pista Interactions, i l'insight de l'INP tria la més lenta: el clic al menú, de 171 mil·lisegons. La traça s'obre ampliada sobre aquest clic, amb una anotació que el cobreix del clic al pintat.",
        "L'INP té tres fases. El retard d'entrada és el temps que el clic espera que el fil principal quedi lliure: 20 mil·lisegons. El processament és el temps dels gestors d'esdeveniments, el codi que respon al clic: 143. I la presentació és el que triga el navegador a pintar el resultat: 8. Aquí no hi ha dubte: el problema és el processament.",
        "Al fil principal es veu qui s'executa dins d'aquest processament, i les anotacions ho marquen. Primer, scripts de seguiment que també escolten el clic: TikTok, 14 mil·lisegons; Google Tag Manager, uns 7; i Facebook, 25. Després, el codi del mateix web, que construeix el menú amb JavaScript: 80 mil·lisegons en una sola crida. Són crides senceres del flame chart: si hi passem el ratolí per sobre, DevTools en dona la mateixa durada. Al primer clic de la sessió, aquests scripts s'inicialitzen i passen a ocupar gairebé tot el temps.",
        "DevTools ens porta fins a la funció i fins al script, en una interacció. Però la pregunta següent ja no és d'una interacció: passa a tots els clics? Quant costa cada script en tota la sessió? Per respondre-ho, obrirem la mateixa traça a Perfetto.",
      ],
    },
  },
};
