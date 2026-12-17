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
  },
};
