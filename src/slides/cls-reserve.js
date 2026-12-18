import { html } from '../html.js';
import { highlightCss } from '../highlight.js';

// The layout shift of the Trasmed homepage as a case of the Modern block,
// with two frames of the same trace as trace-cls (screenshots the trace
// recorded, 250 x 500): at 18.5 s, two offer cards side by side; at 20.0 s,
// the booking widget above the content, the offers turned into a carousel
// and the content 94 CSS px lower. How it could improve: the widget painted
// in the server HTML, or its room reserved with CSS (min-height,
// aspect-ratio: Widely available), and a CSS carousel (scroll snap: Widely).
const FRAMES = ['before', 'after'];
const OPTIONS = [
  { id: 'server' },
  { id: 'reserve', status: 'widely' },
  { id: 'carousel', status: 'widely' },
];

export default {
  id: 'cls-reserve',
  section: 'modern',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <div class="patient-layout">
      <div class="patient-found">
        <h3>${t.foundTitle}</h3>
        <div class="cls-frames">
          ${FRAMES.map((frame) => html`
          <figure>
            <picture>
              <source type="image/avif" srcset="../assets/trasmed-cls-${frame}.avif">
              <img src="../assets/trasmed-cls-${frame}.webp" width="250" height="500" loading="lazy" decoding="async" alt="${t.frames[frame].alt}">
            </picture>
            <figcaption>${t.frames[frame].caption}</figcaption>
          </figure>`)}
        </div>
        <p>${t.what}</p>
      </div>
      <div class="patient-fix" data-step="1">
        <h3>${t.fixTitle}</h3>
        <p class="frame-summary">${t.fixSummary}</p>
        <pre class="code-block"><code>${highlightCss(t.code)}</code></pre>
        <ol class="patient-options">
          ${OPTIONS.map(({ id, status }) => html`
          <li>${status ? html`<span class="baseline-status" data-status="${status}" lang="en"><span class="ic ic-ok" aria-hidden="true"></span>Baseline Widely</span> ` : ''}${t.options[id]}</li>`)}
        </ol>
      </div>
    </div>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'CLS: el lloc, reservat des del principi',
      foundTitle: 'Què hi trobem',
      frames: {
        before: {
          alt: 'Portada de trasmed.com al mòbil, als 18,5 segons: a sota de la capçalera, «Descubre nuestras ofertas» amb dues targetes d\'ofertes una al costat de l\'altra.',
          caption: '18,5 s',
        },
        after: {
          alt: 'La mateixa portada als 20 segons: a sota de la capçalera ha aparegut el quadre «Reserva un viaje en ferry», les ofertes s\'han convertit en un carrusel d\'una sola targeta amb punts, i a baix hi ha un bàner de l\'aplicació.',
          caption: '20,0 s',
        },
      },
      what: "El widget de reserva apareix a dalt quan arriba el seu JavaScript: tot baixa 94 px, i el CLS és de 0,24.",
      fixTitle: 'Com podria millorar',
      fixSummary: 'Que el widget tingui el seu lloc des del primer pintat.',
      code: `.booking-widget {
  min-height: 94px; /* el que ocupa quan arriba */
}`,
      options: {
        server: "El widget, pintat a l'HTML del servidor; el JavaScript només el fa interactiu.",
        reserve: 'Si no, el lloc reservat amb CSS: min-height o aspect-ratio.',
        carousel: 'Un carrusel de CSS, amb scroll snap: es pinta igual amb JavaScript o sense.',
      },
      takeaway: "El que apareixerà ha de tenir el lloc reservat des del principi.",
      notes: [
        "L'altre problema de la portada de Trasmed és el CLS: el desplaçament de 0,24 als 19 segons. Aquí el tenim en dues captures de la mateixa traça. Als 18,5 segons, dues ofertes una al costat de l'altra. Als 20, el widget de reserva ha aparegut a dalt, les ofertes s'han convertit en un carrusel i tot ha baixat 94 píxels.",
        "Com podria millorar? La millor opció és que el widget ja vingui pintat a l'HTML del servidor, encara que no respongui fins que arribi el seu JavaScript. És el que hauria de fer la hidratació: fer interactiu el que ja hi és, no canviar-ho.",
        "Si no pot ser, n'hi ha prou amb reservar-ne el lloc amb CSS: un min-height, o un aspect-ratio si és una imatge o un vídeo. Són Baseline Widely available des de fa anys. Quan el widget arriba, ocupa el lloc que ja tenia i no mou res.",
        "I el carrusel de les ofertes: si el fem amb CSS, amb scroll snap, es pinta igual des del primer moment, amb JavaScript o sense. Així el disseny no canvia quan arriba el codi.",
        "No cal cap API nova: el CLS és, sobretot, una qüestió d'arquitectura, de decidir què es pinta i quan.",
      ],
    },
    es: {
      title: 'CLS: el espacio, reservado desde el principio',
      foundTitle: 'Qué encontramos',
      frames: {
        before: {
          alt: 'Portada de trasmed.com en el móvil, a los 18,5 segundos: debajo de la cabecera, «Descubre nuestras ofertas» con dos tarjetas de ofertas una al lado de la otra.',
          caption: '18,5 s',
        },
        after: {
          alt: 'La misma portada a los 20 segundos: debajo de la cabecera ha aparecido el cuadro «Reserva un viaje en ferry», las ofertas se han convertido en un carrusel de una sola tarjeta con puntos, y abajo hay un banner de la aplicación.',
          caption: '20,0 s',
        },
      },
      what: 'El widget de reserva aparece arriba cuando llega su JavaScript: todo baja 94 px, y el CLS es de 0,24.',
      fixTitle: 'Cómo podría mejorar',
      fixSummary: 'Que el widget tenga su espacio desde el primer pintado.',
      code: `.booking-widget {
  min-height: 94px; /* lo que ocupa cuando llega */
}`,
      options: {
        server: 'El widget, pintado en el HTML del servidor; el JavaScript solo lo hace interactivo.',
        reserve: 'Si no, el espacio reservado con CSS: min-height o aspect-ratio.',
        carousel: 'Un carrusel de CSS, con scroll snap: se pinta igual con JavaScript o sin él.',
      },
      takeaway: 'Lo que va a aparecer tiene que tener su espacio reservado desde el principio.',
      notes: [
        'El otro problema de la portada de Trasmed es el CLS: el desplazamiento de 0,24 a los 19 segundos. Aquí lo tenemos en dos capturas de la misma traza. A los 18,5 segundos, dos ofertas una al lado de la otra. A los 20, el widget de reserva ha aparecido arriba, las ofertas se han convertido en un carrusel y todo ha bajado 94 píxeles.',
        '¿Cómo podría mejorar? La mejor opción es que el widget ya venga pintado en el HTML del servidor, aunque no responda hasta que llegue su JavaScript. Es lo que debería hacer la hidratación: hacer interactivo lo que ya está, no cambiarlo.',
        'Si no puede ser, basta con reservar su espacio con CSS: un min-height, o un aspect-ratio si es una imagen o un vídeo. Son Baseline Widely available desde hace años. Cuando el widget llega, ocupa el espacio que ya tenía y no mueve nada.',
        'Y el carrusel de las ofertas: si lo hacemos con CSS, con scroll snap, se pinta igual desde el primer momento, con JavaScript o sin él. Así el diseño no cambia cuando llega el código.',
        'No hace falta ninguna API nueva: el CLS es, sobre todo, una cuestión de arquitectura, de decidir qué se pinta y cuándo.',
      ],
    },
    en: {
      title: 'CLS: the space, reserved from the start',
      foundTitle: 'What we find',
      frames: {
        before: {
          alt: 'The trasmed.com home page on mobile, at 18.5 seconds: below the header, “Descubre nuestras ofertas” with two offer cards side by side.',
          caption: '18.5 s',
        },
        after: {
          alt: 'The same home page at 20 seconds: below the header, the “Reserva un viaje en ferry” box has appeared, the offers have turned into a single-card carousel with dots, and at the bottom there is an app banner.',
          caption: '20.0 s',
        },
      },
      what: 'The booking widget appears at the top when its JavaScript arrives: everything moves down 94 px, and CLS is 0.24.',
      fixTitle: 'How it could improve',
      fixSummary: 'The widget gets its space from the first paint.',
      code: `.booking-widget {
  min-height: 94px; /* the space it takes once loaded */
}`,
      options: {
        server: 'The widget, painted in the server HTML; JavaScript only makes it interactive.',
        reserve: 'Otherwise, its space reserved with CSS: min-height or aspect-ratio.',
        carousel: 'A CSS carousel, with scroll snap: it paints the same with or without JavaScript.',
      },
      takeaway: 'Whatever is going to appear needs its space reserved from the start.',
      notes: [
        'The other issue on the Trasmed home page is CLS: the shift of 0.24 at 19 seconds. Here it is in two screenshots from the same trace. At 18.5 seconds, two offers side by side. At 20, the booking widget has appeared at the top, the offers have turned into a carousel and everything has moved down 94 pixels.',
        'How could it improve? The best option is for the widget to come already painted in the server HTML, even if it does not respond until its JavaScript arrives. That is what hydration should do: make interactive what is already there, not change it.',
        'If that is not possible, reserving its space with CSS is enough: a min-height, or an aspect-ratio if it is an image or a video. Both have been Baseline Widely available for years. When the widget arrives, it takes the space it already had and nothing moves.',
        'And the offers carousel: if we build it with CSS, with scroll snap, it paints the same from the first moment, with or without JavaScript. That way the layout does not change when the code arrives.',
        'No new API is needed: CLS is, above all, a question of architecture, of deciding what gets painted and when.',
      ],
    },
  },
};
