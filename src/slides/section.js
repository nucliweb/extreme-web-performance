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
  es: {
    kicker: 'Bloque 1',
    title: 'Core Web Vitals',
    lead: 'Qué medimos, cómo lo medimos y por qué importa',
    notes: [
      'Empezamos por las Core Web Vitals: las tres métricas con las que Google resume la experiencia de una página. Las necesitamos para entender todo lo que veremos después en las trazas.',
    ],
  },
  en: {
    kicker: 'Part 1',
    title: 'Core Web Vitals',
    lead: 'What we measure, how we measure it and why it matters',
    notes: [
      'We start with the Core Web Vitals: the three metrics Google uses to sum up the experience of a page. We need them to understand everything we will see later in the traces.',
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
  es: {
    kicker: 'Bloque 2',
    title: 'Extremo',
    lead: 'Trazas reales con Chrome DevTools y Perfetto: hilo principal, red y renderizado',
    notes: [
      'Ahora bajamos un nivel. Grabaremos trazas reales y las leeremos para ver qué pasa en el hilo principal, en la red y en el renderizado, y cómo todo eso acaba afectando a LCP, INP y CLS.',
    ],
  },
  en: {
    kicker: 'Part 2',
    title: 'Extreme',
    lead: 'Real traces with Chrome DevTools and Perfetto: main thread, network and rendering',
    notes: [
      'Now we go one level down. We will record real traces and read them to see what happens on the main thread, on the network and in rendering, and how all of that ends up affecting LCP, INP and CLS.',
    ],
  },
});

export const modern = sectionSlide('modern', {
  ca: {
    kicker: 'Bloc 3',
    title: 'Modern',
    lead: 'APIs i patrons de la plataforma que substitueixen llibreries i workarounds',
    notes: [
      'A l\'última part mirem cap on evoluciona la plataforma: APIs i patrons que resolen problemes de rendiment que abans necessitaven llibreries o pedaços, i com Modern Web Guidance porta aquestes bones pràctiques als agents de codi.',
    ],
  },
  es: {
    kicker: 'Bloque 3',
    title: 'Moderno',
    lead: 'APIs y patrones de la plataforma que sustituyen librerías y workarounds',
    notes: [
      'En la última parte miramos hacia dónde evoluciona la plataforma: APIs y patrones que resuelven problemas de rendimiento que antes necesitaban librerías o parches, y cómo Modern Web Guidance lleva estas buenas prácticas a los agentes de código.',
    ],
  },
  en: {
    kicker: 'Part 3',
    title: 'Modern',
    lead: 'Platform APIs and patterns that replace libraries and workarounds',
    notes: [
      'In the last part we look at where the platform is going: APIs and patterns that solve performance problems that used to need libraries or patches, and how Modern Web Guidance brings these good practices to coding agents.',
    ],
  },
});
