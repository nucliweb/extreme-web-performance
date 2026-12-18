import { html } from '../html.js';

// Lab data against field data (CrUX and RUM): what each one is, what it is
// for and where it falls short. One card per step.
const SOURCES = ['lab', 'field'];
const ROWS = ['what', 'purpose', 'limit'];

export default {
  id: 'lab-vs-field',
  section: 'cwv',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <ol class="source-cards" data-build="cumulative">
      ${SOURCES.map((source) => {
        const card = t.cards[source];
        return html`
        <li class="source-card" data-source="${source}">
          <p class="card-label">${card.label}</p>
          <h3>${card.title}</h3>
          <dl>
            ${ROWS.map((row) => html`<dt>${t.rows[row]}</dt><dd>${card[row]}</dd>`)}
          </dl>
        </li>`;
      })}
    </ol>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Dades de laboratori i dades de camp',
      rows: { what: 'Eines i fonts', purpose: 'Serveix per', limit: 'Límit' },
      cards: {
        lab: {
          label: 'Laboratori',
          title: 'Una càrrega, en condicions controlades',
          what: 'Lighthouse, el panell Performance de Chrome DevTools, WebPageTest',
          purpose: 'Reproduir, depurar i provar canvis abans de publicar',
          limit: "No és l'experiència real, i sense interaccions no hi ha INP",
        },
        field: {
          label: 'Camp (RUM)',
          title: "Les visites d'usuaris reals",
          what: 'CrUX, públic i de Chrome, amb 28 dies de dades; o RUM, la teva pròpia mesura',
          purpose: 'Saber què viuen els usuaris i si aproves les Core Web Vitals',
          limit: 'És agregat, arriba amb retard i té poc detall per trobar la causa',
        },
      },
      takeaway: 'El camp diu què passa; el laboratori ens ajuda a entendre per què.',
      notes: [
        "Hi ha dues maneres de mesurar el rendiment, i les necessitem totes dues. Les dades de laboratori surten d'una càrrega en condicions controlades: un dispositiu, una xarxa i una ubicació que triem nosaltres. És el que fan Lighthouse, el panell Performance de Chrome DevTools o WebPageTest.",
        "El laboratori és reproduïble: podem repetir la mateixa càrrega, mirar-la amb tot el detall i provar un canvi abans de publicar-lo. Però no és l'experiència real de qui navega, i com que normalment no hi ha interaccions, tampoc no hi ha INP. Per això Lighthouse fa servir el Total Blocking Time com a aproximació.",
        "Les dades de camp són les visites d'usuaris reals, amb els seus dispositius, les seves xarxes i les seves interaccions. També en diem RUM, Real User Monitoring. La font pública és CrUX, el Chrome UX Report: dades d'usuaris de Chrome agregades durant 28 dies. I si volem més detall, per pàgina, per segment o amb atribució, podem mesurar-ho nosaltres amb una solució de RUM pròpia.",
        "Les Core Web Vitals es valoren amb dades de camp: és el que viuen usuaris i usuàries. Però el camp és agregat, arriba amb retard i no diu gaire de la causa. Per això treballem amb tots dos: el camp ens diu què passa, i el laboratori ens ajuda a entendre per què. És exactament el que farem amb Trasmed.",
      ],
    },
    es: {
      title: 'Datos de laboratorio y datos de campo',
      rows: { what: 'Herramientas y fuentes', purpose: 'Sirve para', limit: 'Límite' },
      cards: {
        lab: {
          label: 'Laboratorio',
          title: 'Una carga, en condiciones controladas',
          what: 'Lighthouse, el panel Performance de Chrome DevTools, WebPageTest',
          purpose: 'Reproducir, depurar y probar cambios antes de publicar',
          limit: 'No es la experiencia real, y sin interacciones no hay INP',
        },
        field: {
          label: 'Campo (RUM)',
          title: 'Las visitas de usuarios y usuarias reales',
          what: 'CrUX, público y de Chrome, con 28 días de datos; o RUM, tu propia medición',
          purpose: 'Saber qué viven usuarios y usuarias, y si apruebas las Core Web Vitals',
          limit: 'Es agregado, llega con retraso y tiene poco detalle para encontrar la causa',
        },
      },
      takeaway: 'El campo dice qué pasa; el laboratorio nos ayuda a entender por qué.',
      notes: [
        'Hay dos maneras de medir el rendimiento, y necesitamos las dos. Los datos de laboratorio salen de una carga en condiciones controladas: un dispositivo, una red y una ubicación que elegimos nosotros. Es lo que hacen Lighthouse, el panel Performance de Chrome DevTools o WebPageTest.',
        'El laboratorio es reproducible: podemos repetir la misma carga, mirarla con todo detalle y probar un cambio antes de publicarlo. Pero no es la experiencia real de quien navega, y como normalmente no hay interacciones, tampoco hay INP. Por eso Lighthouse usa el Total Blocking Time como aproximación.',
        'Los datos de campo son las visitas de usuarios y usuarias reales, con sus dispositivos, sus redes y sus interacciones. También los llamamos RUM, Real User Monitoring. La fuente pública es CrUX, el Chrome UX Report: datos de quienes usan Chrome, agregados durante 28 días. Y si queremos más detalle, por página, por segmento o con atribución, podemos medirlo nosotros con una solución de RUM propia.',
        'Las Core Web Vitals se valoran con datos de campo: es lo que viven usuarios y usuarias. Pero el campo es agregado, llega con retraso y no dice gran cosa de la causa. Por eso trabajamos con los dos: el campo nos dice qué pasa, y el laboratorio nos ayuda a entender por qué. Es exactamente lo que haremos con Trasmed.',
      ],
    },
    en: {
      title: 'Lab data and field data',
      rows: { what: 'Tools and sources', purpose: 'Good for', limit: 'Limit' },
      cards: {
        lab: {
          label: 'Lab',
          title: 'One load, under controlled conditions',
          what: 'Lighthouse, the Performance panel in Chrome DevTools, WebPageTest',
          purpose: 'Reproducing, debugging and testing changes before publishing',
          limit: "It isn't the real experience, and without interactions there is no INP",
        },
        field: {
          label: 'Field (RUM)',
          title: 'Visits by real people',
          what: 'CrUX, public and from Chrome, with 28 days of data; or RUM, your own measurement',
          purpose: 'Knowing what visitors experience, and whether you pass Core Web Vitals',
          limit: "It's aggregated, arrives late and has little detail for finding the cause",
        },
      },
      takeaway: 'The field tells us what happens; the lab helps us understand why.',
      notes: [
        "There are two ways to measure performance, and we need both. Lab data comes from one load under controlled conditions: a device, a network and a location that we choose. That's what Lighthouse, the Performance panel in Chrome DevTools or WebPageTest do.",
        "The lab is reproducible: we can repeat the same load, look at it in full detail and test a change before we publish it. But it isn't the real experience of the people browsing, and since there are usually no interactions, there is no INP either. That's why Lighthouse uses Total Blocking Time as a proxy.",
        'Field data is the visits of real people, with their own devices, networks and interactions. We also call it RUM, Real User Monitoring. The public source is CrUX, the Chrome UX Report: data from Chrome users, aggregated over 28 days. And if we want more detail, per page, per segment or with attribution, we can measure it ourselves with our own RUM solution.',
        "Core Web Vitals are assessed with field data: it's what people actually experience. But field data is aggregated, arrives late and says little about the cause. That's why we work with both: the field tells us what happens, and the lab helps us understand why. It's exactly what we'll do with Trasmed.",
      ],
    },
  },
};
