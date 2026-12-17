import { html } from '../html.js';

// What Perfetto is, for an audience that knows DevTools: a definition, then
// the Performance panel and Perfetto UI side by side, one card per step,
// with the same rows. Sources: perfetto.dev (other formats, large traces,
// deep linking) and the DevTools docs, checked on 2 December 2026.
const TOOLS = ['devtools', 'perfetto'];
const ROWS = ['see', 'ask', 'missing'];

export default {
  id: 'what-is-perfetto',
  section: 'extrem',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <p class="lead">${t.lead}</p>
    <ol class="source-cards" data-build="cumulative">
      ${TOOLS.map((tool) => {
        const card = t.cards[tool];
        return html`
        <li class="source-card" data-source="${tool}">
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
      title: 'Què és Perfetto?',
      lead: "Eines de codi obert de Google per gravar i analitzar traces d'Android, Linux i Chrome. El visor, Perfetto UI, funciona al navegador i no puja la traça enlloc.",
      rows: { see: 'Què hi veus', ask: 'Com hi preguntes', missing: 'No hi trobaràs' },
      cards: {
        devtools: {
          label: 'Panell Performance de DevTools',
          title: 'Interpreta la traça per a qui fa webs',
          see: "Els fils de la pàgina, amb l'LCP, l'INP i el CLS desglossats i els insights",
          ask: 'Mirant: una càrrega o una interacció cada vegada',
          missing: 'Els fils de fora de la pàgina, ni consultes sobre molts esdeveniments',
        },
        perfetto: {
          label: 'Perfetto UI',
          title: 'Ensenya la traça en brut, i hi pots fer preguntes',
          see: 'Tots els processos i fils del navegador: la pàgina, la GPU, el compositor',
          ask: 'Amb SQL: cada esdeveniment és una fila, i una consulta els recorre tots',
          missing: "El desglossament de l'LCP i de l'INP, ni els insights, ni els source maps",
        },
      },
      takeaway: "El mateix fitxer: DevTools ens l'explica; Perfetto ens deixa interrogar-lo.",
      notes: [
        "Abans d'obrir la traça a Perfetto, el presento, perquè segurament és l'eina menys coneguda de la xerrada. Perfetto és una plataforma de codi obert de Google per gravar i analitzar traces de rendiment. Es fa servir per a Android, per a Linux i per a Chrome. Nosaltres farem servir Perfetto UI, el visor, que s'obre al navegador a ui.perfetto.dev.",
        "El panell Performance de DevTools ja el coneixem. Està pensat per a qui fa webs: interpreta la traça i ens diu què passa amb l'LCP, l'INP i el CLS, amb els insights i amb el codi font al costat. Però ens ensenya els fils de la pàgina, i una càrrega o una interacció cada vegada.",
        "Perfetto ensenya la mateixa traça en brut: tots els processos i fils que ha recollit la traça, també els del navegador, la GPU i el compositor. I, sobretot, s'hi pot preguntar amb SQL: cada esdeveniment de la traça és una fila d'una taula, i una consulta els pot recórrer tots. A canvi, no hi ha desglossament de l'LCP ni de l'INP, ni insights, ni source maps.",
        "Dues coses pràctiques. Perfetto obre tal qual el fitxer que desa DevTools, sense convertir-lo. I tot es processa al navegador: la traça no es puja a cap servidor, i això importa quan conté dades d'una web real. Ara hi obrim la traça dels cinc clics.",
      ],
    },
  },
};
