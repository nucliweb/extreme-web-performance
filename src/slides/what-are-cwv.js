import { html } from '../html.js';
import { fill } from '../i18n.js';
import { THRESHOLDS, POOR_THRESHOLDS } from '../config.js';
import { metricFormatter } from '../metrics.js';

// What Core Web Vitals are, after https://web.dev/articles/vitals: the three
// metrics, the aspect each measures, and their thresholds. One card per step.
const METRICS = ['lcp', 'inp', 'cls'];

export default {
  id: 'what-are-cwv',
  section: 'cwv',
  render: ({ t, lang, locale }) => {
    const format = metricFormatter(locale);
    return html`
      <h2>${t.title}</h2>
      <p class="lead">${t.lead}</p>
      <ol class="cwv-cards" data-build="cumulative">
        ${METRICS.map((metric) => {
          const m = t.metrics[metric];
          const good = format(metric, THRESHOLDS[metric]);
          const poor = format(metric, POOR_THRESHOLDS[metric]);
          return html`
          <li class="cwv-card" data-metric="${metric}">
            <p class="cwv-aspect">${m.aspect}</p>
            <h3>${metric.toUpperCase()} <span class="cwv-name"${lang === 'en' ? '' : html` lang="en"`}>${m.name}</span></h3>
            <p class="frame-summary">${m.description}</p>
            <p class="threshold-text">${fill(t.thresholds, { good, poor })}</p>
            <div class="threshold-bar" aria-hidden="true">
              <span class="zone is-good">${t.zones.good}</span>
              <span class="mark">${good}</span>
              <span class="zone is-mid">${t.zones.mid}</span>
              <span class="mark">${poor}</span>
              <span class="zone is-poor">${t.zones.poor}</span>
            </div>
          </li>`;
        })}
      </ol>
      <p class="takeaway">${t.passRule}</p>
    `;
  },
  text: {
    ca: {
      title: 'Què són les Core Web Vitals?',
      lead: "Les mètriques que resumeixen l'experiència real d'una pàgina: es mesuren amb usuaris reals i cadascuna mira un aspecte diferent.",
      metrics: {
        lcp: {
          aspect: 'Càrrega',
          name: 'Largest Contentful Paint',
          description: "Quan es pinta l'element de contingut més gran de la pantalla.",
        },
        inp: {
          aspect: 'Interactivitat',
          name: 'Interaction to Next Paint',
          description: 'Quant triga la pàgina a respondre a clics, tocs i tecles, durant tota la visita.',
        },
        cls: {
          aspect: 'Estabilitat visual',
          name: 'Cumulative Layout Shift',
          description: "Quant es mou el contingut sense que l'usuari ho demani.",
        },
      },
      zones: { good: 'Bo', mid: 'Cal millorar', poor: 'Dolent' },
      // Read by screen readers and shown in the text view in place of the bar.
      thresholds: 'Bo fins a {good}, cal millorar fins a {poor}, dolent per sobre de {poor}.',
      passRule: "Una pàgina aprova si les tres són bones al percentil 75 de les visites, separant mòbil i escriptori.",
      notes: [
        "Les Core Web Vitals són el nucli de Web Vitals, la iniciativa de Google per unificar els senyals de qualitat de l'experiència d'usuari. S'apliquen a totes les pàgines, es poden mesurar amb usuaris reals i cadascuna mira un aspecte diferent de l'experiència: la càrrega, la interactivitat i l'estabilitat visual.",
        "LCP, Largest Contentful Paint, mesura la càrrega: el moment en què es pinta l'element de contingut més gran de la pantalla, normalment una imatge o un bloc de text. És bo fins a 2,5 segons i dolent per sobre de 4.",
        'INP, Interaction to Next Paint, mesura la interactivitat: quant triga la pàgina a mostrar la resposta a un clic, un toc o una tecla. Observa totes les interaccions de la visita i es queda amb la més lenta, o gairebé: en visites amb moltes interaccions en descarta alguna d\'extrema. És bo fins a 200 mil·lisegons i dolent per sobre de 500. Va substituir FID el 2024.',
        "CLS, Cumulative Layout Shift, mesura l'estabilitat visual: quant es mou el contingut sense que qui navega ho demani. No té unitats; és bo fins a 0,1 i dolent per sobre de 0,25.",
        "Per decidir si una pàgina aprova mirem el percentil 75 de cada mètrica, separant mòbil i escriptori: com a mínim tres de cada quatre visites han de ser bones en cada una, i la pàgina aprova si ho aconsegueix en totes tres. Aquestes mètriques són estables: canvien com a molt un cop l'any i sempre amb avís previ.",
      ],
    },
    es: {
      title: '¿Qué son las Core Web Vitals?',
      lead: 'Las métricas que resumen la experiencia real de una página: se miden con usuarios y usuarias reales y cada una mira un aspecto distinto.',
      metrics: {
        lcp: {
          aspect: 'Carga',
          name: 'Largest Contentful Paint',
          description: 'Cuándo se pinta el elemento de contenido más grande de la pantalla.',
        },
        inp: {
          aspect: 'Interactividad',
          name: 'Interaction to Next Paint',
          description: 'Cuánto tarda la página en responder a clics, toques y teclas, durante toda la visita.',
        },
        cls: {
          aspect: 'Estabilidad visual',
          name: 'Cumulative Layout Shift',
          description: 'Cuánto se mueve el contenido sin que quien navega lo pida.',
        },
      },
      zones: { good: 'Bueno', mid: 'Necesita mejorar', poor: 'Malo' },
      thresholds: 'Bueno hasta {good}, necesita mejorar hasta {poor}, malo por encima de {poor}.',
      passRule: 'Una página aprueba si las tres son buenas en el percentil 75 de las visitas, separando móvil y escritorio.',
      notes: [
        'Las Core Web Vitals son el núcleo de Web Vitals, la iniciativa de Google para unificar las señales de calidad de la experiencia de usuario. Se aplican a todas las páginas, se pueden medir con usuarios y usuarias reales y cada una mira un aspecto distinto de la experiencia: la carga, la interactividad y la estabilidad visual.',
        'LCP, Largest Contentful Paint, mide la carga: el momento en que se pinta el elemento de contenido más grande de la pantalla, normalmente una imagen o un bloque de texto. Es bueno hasta 2,5 segundos y malo por encima de 4.',
        'INP, Interaction to Next Paint, mide la interactividad: cuánto tarda la página en mostrar la respuesta a un clic, un toque o una tecla. Observa todas las interacciones de la visita y se queda con la más lenta, o casi: en visitas con muchas interacciones descarta alguna extrema. Es bueno hasta 200 milisegundos y malo por encima de 500. Sustituyó a FID en 2024.',
        'CLS, Cumulative Layout Shift, mide la estabilidad visual: cuánto se mueve el contenido sin que quien navega lo pida. No tiene unidades; es bueno hasta 0,1 y malo por encima de 0,25.',
        'Para decidir si una página aprueba miramos el percentil 75 de cada métrica, separando móvil y escritorio: como mínimo tres de cada cuatro visitas tienen que ser buenas en cada una, y la página aprueba si lo consigue en las tres. Estas métricas son estables: cambian como mucho una vez al año y siempre con aviso previo.',
      ],
    },
    en: {
      title: 'What are Core Web Vitals?',
      lead: 'The metrics that sum up the real experience of a page: they are measured with real visitors, and each one looks at a different aspect.',
      metrics: {
        lcp: {
          aspect: 'Loading',
          name: 'Largest Contentful Paint',
          description: 'When the largest content element on the screen is painted.',
        },
        inp: {
          aspect: 'Interactivity',
          name: 'Interaction to Next Paint',
          description: 'How long the page takes to respond to clicks, taps and key presses, during the whole visit.',
        },
        cls: {
          aspect: 'Visual stability',
          name: 'Cumulative Layout Shift',
          description: 'How much the content moves without the visitor asking for it.',
        },
      },
      zones: { good: 'Good', mid: 'Needs improvement', poor: 'Poor' },
      thresholds: 'Good up to {good}, needs improvement up to {poor}, poor above {poor}.',
      passRule: 'A page passes if all three are good at the 75th percentile of visits, with mobile and desktop counted separately.',
      notes: [
        "Core Web Vitals are the core set of Web Vitals, Google's initiative to unify the quality signals of the user experience. They apply to every page, they can be measured with real visitors, and each one looks at a different aspect of the experience: loading, interactivity and visual stability.",
        "LCP, Largest Contentful Paint, measures loading: the moment the largest content element on the screen is painted, usually an image or a block of text. It's good up to 2.5 seconds and poor above 4.",
        "INP, Interaction to Next Paint, measures interactivity: how long the page takes to show the response to a click, a tap or a key press. It observes every interaction in the visit and keeps the slowest one, or nearly: in visits with many interactions it leaves out an extreme one. It's good up to 200 milliseconds and poor above 500. It replaced FID in 2024.",
        "CLS, Cumulative Layout Shift, measures visual stability: how much the content moves without the visitor asking for it. It has no units; it's good up to 0.1 and poor above 0.25.",
        'To decide whether a page passes, we look at the 75th percentile of each metric, with mobile and desktop counted separately: at least three out of four visits have to be good on each one, and the page passes if it gets there on all three. These metrics are stable: they change at most once a year, always with advance notice.',
      ],
    },
  },
};
