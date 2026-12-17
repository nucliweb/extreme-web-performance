import { html } from '../html.js';

// The slide that opens each pillar, painted with the color of the pillar.
export const sectionSlide = (pillar, text) => ({
  id: pillar,
  section: pillar,
  kind: 'section',
  render: ({ t }) => html`
    <p class="section-kicker">${t.kicker}</p>
    <h2 class="section-title">${t.title}</h2>
    <p class="section-lead">${t.lead}</p>
  `,
  text,
});

export const cwv = sectionSlide('cwv', {
  ca: {
    kicker: 'Bloc 1',
    title: 'Core Web Vitals',
    lead: 'Què mesurem, com ho mesurem i per què importa',
    notes: [
      'Comencem per les Core Web Vitals: les tres mètriques amb què Google resumeix l\'experiència d\'una pàgina. Les necessitem per entendre tot el que veurem després a les traces.',
    ],
  },
});

export const extrem = sectionSlide('extrem', {
  ca: {
    kicker: 'Bloc 2',
    title: 'Extrem',
    lead: 'Traces reals amb Chrome DevTools i Perfetto: fil principal, xarxa i renderitzat',
    notes: [
      'Ara baixem un nivell. Gravarem traces reals i les llegirem per veure què passa al fil principal, a la xarxa i al renderitzat, i com tot això acaba afectant LCP, INP i CLS.',
    ],
  },
});

export const modern = sectionSlide('modern', {
  ca: {
    kicker: 'Bloc 3',
    title: 'Modern',
    lead: 'APIs i patrons de la plataforma que substitueixen llibreries i workarounds',
    notes: [
      'A l\'última part mirem cap on evoluciona la plataforma: APIs i patrons que resolen problemes de rendiment que abans necessitaven llibreries o workarounds, i com Modern Web Guidance porta aquestes bones pràctiques als agents de codi.',
    ],
  },
});
