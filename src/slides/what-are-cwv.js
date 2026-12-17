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
  },
};
