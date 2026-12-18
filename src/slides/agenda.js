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
    es: {
      title: 'Qué veremos',
      pillars: {
        cwv: {
          title: 'Core Web Vitals',
          summary: 'Qué miden LCP, INP y CLS, por qué el percentil 75 y dónde encontrar los datos de campo.',
        },
        extrem: {
          title: 'Extremo',
          summary: 'Trazas reales con Chrome DevTools y Perfetto: hilo principal, red y renderizado.',
        },
        modern: {
          title: 'Moderno',
          summary: 'APIs de la plataforma que sustituyen librerías, Baseline y Modern Web Guidance.',
        },
      },
      closing: 'Y para acabar, un método para investigar y unos criterios para decidir qué adoptar.',
      notes: [
        'La charla tiene tres bloques, y cada uno tiene su color, que veréis en la parte de abajo de cada diapositiva para saber dónde estamos.',
        'Primero, las Core Web Vitals, unos siete minutos: qué miden LCP, INP y CLS, por qué nos fijamos en el percentil 75 y dónde encontramos los datos de usuarios y usuarias reales. Es la base para todo lo demás.',
        'Después, la parte extrema, que es la más larga, unos quince minutos: grabaremos y leeremos trazas reales con el panel Performance de Chrome DevTools y con Perfetto, para ver qué pasa en el hilo principal, el main thread, en la red y en el renderizado.',
        'A continuación, la parte moderna, unos doce minutos: APIs y patrones de la plataforma que resuelven estos problemas sin librerías, Baseline para decidir cuándo las podemos usar y Modern Web Guidance para llevarlas a los agentes de código.',
        'Y para acabar, un método para investigar problemas de rendimiento y unos criterios para decidir qué adoptar.',
      ],
    },
    en: {
      title: 'What we will cover',
      pillars: {
        cwv: {
          title: 'Core Web Vitals',
          summary: 'What LCP, INP and CLS measure, why the 75th percentile and where to find field data.',
        },
        extrem: {
          title: 'Extreme',
          summary: 'Real traces with Chrome DevTools and Perfetto: main thread, network and rendering.',
        },
        modern: {
          title: 'Modern',
          summary: 'Platform APIs that replace libraries, Baseline and Modern Web Guidance.',
        },
      },
      closing: 'And to finish, a method to investigate and some criteria to decide what to adopt.',
      notes: [
        'The talk has three parts, and each one has its own color, which you will see at the bottom of every slide so you know where we are.',
        'First, the Core Web Vitals, about seven minutes: what LCP, INP and CLS measure, why we look at the 75th percentile and where we find data from real visitors. It is the base for everything else.',
        'Then the extreme part, the longest one, about fifteen minutes: we will record and read real traces with the Performance panel of Chrome DevTools and with Perfetto, to see what happens on the main thread, on the network and in rendering.',
        'Next, the modern part, about twelve minutes: platform APIs and patterns that solve these problems without libraries, Baseline to decide when we can use them, and Modern Web Guidance to bring them to coding agents.',
        'And to finish, a method to investigate performance problems and some criteria to decide what to adopt.',
      ],
    },
  },
};
