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
  },
};
