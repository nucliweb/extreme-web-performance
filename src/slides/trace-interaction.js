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
    es: {
      title: 'Una interacción, por dentro',
      alt: 'Panel Performance con una sesión de cinco clics en la portada de trasmed.com, ampliada sobre el clic en el menú principal. Una franja anotada, «Del clic al pintado: 171 ms», cubre toda la interacción. En el hilo principal, dentro del evento click, tres etiquetas marcan quién se ejecuta: «TikTok: 14 ms» y «Facebook: 25 ms» en sus llamadas, al principio, y «Código de la web: 80 ms» en la llamada más larga, que ocupa la segunda mitad del clic.',
      caption: 'Cinco clics en la portada de www.trasmed.com en un móvil emulado, con la CPU 4 veces más lenta.',
      frameTitle: 'Demo en directo: la traza de los cinco clics en trasmed.com en trace.cafe',
      partsLabel: 'Fases del INP del clic en el menú, de 171 ms en total',
      parts: { input: 'Retraso de entrada', processing: 'Procesamiento', presentation: 'Presentación' },
      takeaway: 'El tiempo está en el procesamiento: el código que responde al clic.',
      annotations: {
        tap: 'Del clic al pintado: {ms} ms',
        site: 'Código de la web: {ms} ms',
        facebook: 'Facebook: {ms} ms',
        tiktok: 'TikTok: {ms} ms',
      },
      notes: [
        'Ahora, una interacción. He grabado una sesión en la que hago clic en cinco controles de la portada: las flechas y los puntos del carrusel y el menú principal. DevTools muestra cada interacción en la pista Interactions, y el insight del INP elige la más lenta: el clic en el menú, de 171 milisegundos. La traza se abre ampliada sobre este clic, con una anotación que lo cubre del clic al pintado.',
        'El INP tiene tres fases. El retraso de entrada es el tiempo que el clic espera a que el hilo principal quede libre: 20 milisegundos. El procesamiento es el tiempo de los manejadores de eventos, el código que responde al clic: 143. Y la presentación es lo que tarda el navegador en pintar el resultado: 8. Aquí no hay duda: el problema es el procesamiento.',
        'En el hilo principal se ve quién se ejecuta dentro de este procesamiento, y las anotaciones lo marcan. Primero, scripts de seguimiento que también escuchan el clic: TikTok, 14 milisegundos; Google Tag Manager, unos 7; y Facebook, 25. Después, el código de la propia web, que construye el menú con JavaScript: 80 milisegundos en una sola llamada. Son llamadas enteras del flame chart: si pasamos el ratón por encima, DevTools da la misma duración. En el primer clic de la sesión, estos scripts se inicializan y pasan a ocupar casi todo el tiempo.',
        'DevTools nos lleva hasta la función y hasta el script, en una interacción. Pero la pregunta siguiente ya no es de una interacción: ¿pasa en todos los clics? ¿Cuánto cuesta cada script en toda la sesión? Para responderlo, abriremos la misma traza en Perfetto.',
      ],
    },
    en: {
      title: 'One interaction, from the inside',
      alt: "Performance panel with a session of five clicks on the trasmed.com home page, zoomed in on the click on the main menu. An annotated range, “From click to paint: 171 ms”, covers the whole interaction. On the main thread, inside the click event, three labels mark who runs: “TikTok: 14 ms” and “Facebook: 25 ms” on their calls, at the start, and “Site's own code: 80 ms” on the longest call, which takes up the second half of the click.",
      caption: 'Five clicks on the www.trasmed.com home page on an emulated phone, with the CPU 4 times slower.',
      frameTitle: 'Live demo: the trace of the five clicks on trasmed.com in trace.cafe',
      partsLabel: 'INP phases of the menu click, 171 ms in total',
      parts: { input: 'Input delay', processing: 'Processing duration', presentation: 'Presentation delay' },
      takeaway: 'The time goes to processing: the code that responds to the click.',
      annotations: {
        tap: 'From click to paint: {ms} ms',
        site: "Site's own code: {ms} ms",
        facebook: 'Facebook: {ms} ms',
        tiktok: 'TikTok: {ms} ms',
      },
      notes: [
        'Now, one interaction. I recorded a session in which I click five controls on the home page: the arrows and dots of the carousel and the main menu. DevTools shows each interaction in the Interactions track, and the INP insight picks the slowest one: the click on the menu, at 171 milliseconds. The trace opens zoomed in on this click, with an annotation that covers it from click to paint.',
        'INP has three phases. Input delay is the time the click waits for the main thread to be free: 20 milliseconds. Processing duration is the time of the event handlers, the code that responds to the click: 143. And presentation delay is how long the browser takes to paint the result: 8. There is no doubt here: the problem is processing.',
        "The main thread shows who runs inside this processing, and the annotations mark it. First, tracking scripts that also listen to the click: TikTok, 14 milliseconds; Google Tag Manager, about 7; and Facebook, 25. Then the site's own code, which builds the menu with JavaScript: 80 milliseconds in a single call. These are whole calls in the flame chart: if we hover over them, DevTools shows the same duration. On the first click of the session, these scripts initialize and take up almost all the time.",
        "DevTools takes us down to the function and the script, for one interaction. But the next question is no longer about one interaction: does it happen on every click? How much does each script cost over the whole session? To answer that, we'll open the same trace in Perfetto.",
      ],
    },
  },
};
