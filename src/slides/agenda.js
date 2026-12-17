import { html } from '../html.js';
import { PILLARS } from '../config.js';

// The plan of the talk: the three pillars in order, each in its color, with
// what it covers and how long it takes. The closing goes after them.
const MINUTES = { cwv: 7, extrem: 15, modern: 12 };

export default {
  id: 'agenda',
  section: 'opening',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <ol class="agenda">
      ${PILLARS.map((pillar) => html`
      <li class="agenda-item" data-pillar="${pillar}">
        <h3>${t.pillars[pillar].title}</h3>
        <p class="agenda-summary">${t.pillars[pillar].summary}</p>
        <p class="agenda-time">${MINUTES[pillar]} min</p>
      </li>`)}
    </ol>
    <p class="agenda-closing">${t.closing}</p>
  `,
  text: {
    ca: {
      title: 'Què veurem',
      pillars: {
        cwv: {
          title: 'Core Web Vitals',
          summary: 'Què mesuren LCP, INP i CLS, per què el percentil 75 i on trobar les dades de camp.',
        },
        extrem: {
          title: 'Extrem',
          summary: 'Traces reals amb Chrome DevTools i Perfetto: fil principal, xarxa i renderitzat.',
        },
        modern: {
          title: 'Modern',
          summary: 'APIs de la plataforma que substitueixen llibreries, Baseline i Modern Web Guidance.',
        },
      },
      closing: 'I per acabar, un mètode per investigar i uns criteris per decidir què adoptar.',
      notes: [
        "La xerrada té tres blocs, i cadascun té el seu color, que veureu a la part de baix de cada diapositiva per saber on som.",
        "Primer, les Core Web Vitals, uns set minuts: què mesuren LCP, INP i CLS, per què ens fixem en el percentil 75 i on trobem les dades d'usuaris reals. És la base per a tota la resta.",
        "Després, la part extrema, que és la més llarga, uns quinze minuts: gravarem i llegirem traces reals amb el panell Performance de Chrome DevTools i amb Perfetto, per veure què passa al fil principal, el main thread, a la xarxa i al renderitzat.",
        "Tot seguit, la part moderna, uns dotze minuts: APIs i patrons de la plataforma que resolen aquests problemes sense llibreries, Baseline per decidir quan les podem fer servir i Modern Web Guidance per portar-les als agents de codi.",
        "I per acabar, un mètode per investigar problemes de rendiment i uns criteris per decidir què adoptar.",
      ],
    },
  },
};
