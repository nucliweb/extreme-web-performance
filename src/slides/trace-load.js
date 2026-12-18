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
    es: {
      title: 'La carga de Trasmed, en el panel Performance',
      alt: 'Panel Performance de Chrome DevTools con la carga de la portada de trasmed.com en un móvil emulado, ampliada desde la navegación hasta poco después del LCP, a 1,13 s. Tres franjas anotadas dividen el tiempo: «Hasta el primer byte: 565 ms», «La imagen espera: 280 ms» y «Esperando para pintarla: 282 ms». La pestaña Annotations marca también la petición de la imagen del LCP, mallorca.jpg.webp: «Imagen del LCP: loading=lazy, prioridad baja».',
      caption: 'Carga de www.trasmed.com en un móvil emulado, con la CPU 4 veces más lenta y red 4G lenta.',
      frameTitle: 'Demo en directo: la traza de la carga de trasmed.com en trace.cafe',
      partsLabel: 'Partes del LCP, de 1.129 ms en total',
      parts: {
        ttfb: 'Hasta el primer byte',
        loadDelay: 'Retraso de carga de la imagen',
        loadDuration: 'Duración de la carga, desde la caché',
        renderDelay: 'Retraso de renderizado',
      },
      takeaway: 'El LCP es una imagen con loading="lazy": el navegador no la pide hasta que sabe dónde está.',
      annotations: {
        firstByte: 'Hasta el primer byte: {ms} ms',
        loadDelay: 'La imagen espera: {ms} ms',
        renderDelay: 'Esperando para pintarla: {ms} ms',
        lcpImage: 'Imagen del LCP: loading=lazy, prioridad baja',
      },
      notes: [
        'Esta es la traza de la carga de la portada de Trasmed, abierta en el panel Performance. A la izquierda están los insights, que DevTools calcula a partir de la traza. A la derecha, la línea de tiempo: la red arriba, después los fotogramas, los desplazamientos de diseño y el hilo principal.',
        'La traza se abre ya ampliada sobre la carga, con anotaciones que dividen el LCP en sus partes. El elemento más grande es una imagen: la foto de Mallorca de la franja de destinos, debajo de las ofertas. Primero, 565 milisegundos hasta el primer byte del HTML; con red 4G lenta, es casi todo latencia de la red. Después, 280 milisegundos en los que la imagen espera: el navegador no la pide hasta aquí, y la pide con prioridad baja. La carga en sí son 2 milisegundos, porque la traza se grabó con la caché llena; sin ella, sería mucho más larga. Y todavía 282 milisegundos más hasta que se pinta.',
        '¿Por qué espera? Porque la imagen lleva loading lazy. El navegador no pide una imagen diferida hasta que sabe que está cerca de la pantalla, es decir, hasta que ha calculado el layout. Para la imagen del LCP, es justo lo contrario de lo que queremos. Cómo se podría mejorar, lo veremos en el bloque Moderno.',
        'Y fijaos en el CLS: esta traza sí lo captura, 0,24, como los datos de campo. Pero ocurre mucho más tarde, a los 19 segundos. Lo vemos en la diapositiva siguiente.',
        'En directo abro esta misma traza en trace.cafe, que es el panel Performance de DevTools dentro de una página web: no hace falta instalar nada ni tener Chrome abierto con DevTools.',
      ],
    },
    en: {
      title: 'The Trasmed load, in the Performance panel',
      alt: 'Performance panel of Chrome DevTools with the load of the trasmed.com home page on an emulated phone, zoomed in from the navigation to a little after the LCP, at 1.13 s. Three annotated ranges split the time: “Until the first byte: 565 ms”, “The image waits: 280 ms” and “Waiting to be painted: 282 ms”. The Annotations tab also marks the request of the LCP image, mallorca.jpg.webp: “LCP image: loading=lazy, low priority”.',
      caption: 'Load of www.trasmed.com on an emulated phone, with the CPU 4 times slower and a Slow 4G network.',
      frameTitle: 'Live demo: the trace of the trasmed.com load in trace.cafe',
      partsLabel: 'Parts of the LCP, 1,129 ms in total',
      parts: {
        ttfb: 'Time to first byte',
        loadDelay: 'Image load delay',
        loadDuration: 'Load duration, from the cache',
        renderDelay: 'Render delay',
      },
      takeaway: "The LCP is an image with loading=\"lazy\": the browser doesn't request it until it knows where it is.",
      annotations: {
        firstByte: 'Until the first byte: {ms} ms',
        loadDelay: 'The image waits: {ms} ms',
        renderDelay: 'Waiting to be painted: {ms} ms',
        lcpImage: 'LCP image: loading=lazy, low priority',
      },
      notes: [
        'This is the trace of the Trasmed home page load, opened in the Performance panel. On the left are the insights, which DevTools computes from the trace. On the right, the timeline: the network at the top, then the frames, the layout shifts and the main thread.',
        "The trace opens already zoomed in on the load, with annotations that split the LCP into its parts. The largest element is an image: the photo of Mallorca in the destinations strip, below the offers. First, 565 milliseconds until the first byte of the HTML; on Slow 4G, that is almost all network latency. Then, 280 milliseconds in which the image waits: the browser doesn't request it until this point, and it requests it with low priority. The load itself takes 2 milliseconds, because the trace was recorded with a warm cache; without it, it would take much longer. And another 282 milliseconds until it is painted.",
        "Why does it wait? Because the image has loading lazy. The browser doesn't request a lazy image until it knows the image is close to the screen, that is, until it has calculated the layout. For the LCP image, that is exactly the opposite of what we want. How it could improve, we'll see in the Modern block.",
        "And look at the CLS: this trace does capture it, 0.24, like the field data. But it happens much later, at 19 seconds. We'll look at it on the next slide.",
        'In the live demo I open this same trace in trace.cafe, which is the DevTools Performance panel inside a web page: there is nothing to install, and no need to have Chrome open with DevTools.',
      ],
    },
  },
};
