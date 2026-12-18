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
    es: {
      title: 'Un solo desplazamiento, a los 19 segundos',
      alt: 'Panel Performance de Chrome DevTools con la misma carga de trasmed.com, ampliada alrededor de los 19,5 s. En el hilo principal, una llamada larga marcada: «Código de la web: 229 ms». En la pista de desplazamientos, justo después, un solo desplazamiento marcado: «Desplazamiento de 0,24». La pestaña Annotations también marca la petición de JavaScript que termina justo antes: «JavaScript de 364 kB, sin caché».',
      caption: 'La misma traza de la carga, cuando llega el JavaScript que faltaba.',
      frameTitle: 'Demo en directo: el desplazamiento de la portada de trasmed.com en trace.cafe',
      partsLabel: 'El desplazamiento de la portada de trasmed.com',
      parts: {
        score: 'Puntuación del desplazamiento: el CLS de los datos de campo',
        when: 'Cuándo ocurre, desde la navegación',
        moved: 'Cuánto baja el contenido principal',
        script: 'Código de la web justo antes',
      },
      takeaway: 'El widget de reserva aparece encima cuando llega su JavaScript, y todo lo que había baja.',
      annotations: {
        chunk: 'JavaScript de 364 kB, sin caché',
        script: 'Código de la web: {ms} ms',
        shift: 'Desplazamiento de 0,24',
      },
      notes: [
        'En la misma traza está el CLS que vemos en los datos de campo: un solo desplazamiento de 0,24, muy por encima del 0,1 que se considera bueno. Pero no ocurre durante la carga que hemos visto, sino a los 19 segundos y medio.',
        '¿Qué pasa justo antes? Un fragmento de JavaScript de 364 kB comprimidos, 1,1 MB una vez descomprimido, que se pidió a los 0,6 segundos, no termina de descargarse hasta los 19,2 segundos: es uno de los pocos que no venían de la caché, y con 4G lenta compite con todo lo demás. Cuando llega, el código de la web se ejecuta durante 229 milisegundos, y al terminar inserta el widget de reserva encima del contenido. Con una conexión real llegaría antes; el desplazamiento sería el mismo, porque depende de cuándo llega el código, no del segundo exacto.',
        'El contenido principal baja 94 píxeles, y las ofertas, que hasta entonces eran dos tarjetas una al lado de la otra, se convierten en un carrusel. Para quien ya estaba leyendo o iba a hacer clic en una oferta, la página se mueve justo en ese momento.',
        'Es un buen ejemplo de por qué el CLS no es solo de la carga: cuenta toda la visita. Y de por qué vale la pena grabar trazas largas: en una de cinco segundos no aparecería. Cómo evitarlo, lo veremos en el bloque Moderno.',
      ],
    },
    en: {
      title: 'A single shift, at 19 seconds',
      alt: "Performance panel of Chrome DevTools with the same trasmed.com load, zoomed in around 19.5 s. On the main thread, a long call is marked: “Site's own code: 229 ms”. On the layout shifts track, right after it, a single shift is marked: “Layout shift of 0.24”. The Annotations tab also marks the JavaScript request that finishes just before: “364 kB of JavaScript, not cached”.",
      caption: 'The same load trace, when the missing JavaScript arrives.',
      frameTitle: 'Live demo: the layout shift of the trasmed.com home page in trace.cafe',
      partsLabel: 'The layout shift of the trasmed.com home page',
      parts: {
        score: 'Shift score: the CLS of the field data',
        when: 'When it happens, from the navigation',
        moved: 'How far the main content moves down',
        script: "Site's own code right before",
      },
      takeaway: 'The booking widget appears above the content when its JavaScript arrives, and everything that was there moves down.',
      annotations: {
        chunk: '364 kB of JavaScript, not cached',
        script: "Site's own code: {ms} ms",
        shift: 'Layout shift of 0.24',
      },
      notes: [
        "The same trace holds the CLS we see in the field data: a single shift of 0.24, well above the 0.1 that counts as good. But it doesn't happen during the load we've seen; it happens at 19 and a half seconds.",
        "What happens right before? A JavaScript chunk of 364 kB compressed, 1.1 MB once decompressed, requested at 0.6 seconds, doesn't finish downloading until 19.2 seconds: it is one of the few that didn't come from the cache, and on Slow 4G it competes with everything else. When it arrives, the site's own code runs for 229 milliseconds, and when it finishes it inserts the booking widget above the content. On a real connection it would arrive sooner; the shift would be the same, because it depends on when the code arrives, not on the exact second.",
        'The main content moves down 94 pixels, and the offers, which until then were two cards side by side, turn into a carousel. For anyone who was already reading or about to click an offer, the page moves right at that moment.',
        "It's a good example of why CLS is not only about the load: it counts the whole visit. And of why it pays to record long traces: a five-second one would miss it. How to avoid it, we'll see in the Modern block.",
      ],
    },
  },
};
