import { html } from '../html.js';
import { DEFAULT_SITE_URL } from '../config.js';

// The closing of the talk, outside the pillars: the method the talk followed,
// the questions to ask before adopting a platform feature, and the thanks.

// Cards one per step, each announced by its heading and summary.
export const stepCards = (ids, items) => html`
  <ol class="source-cards closing-steps" data-build="cumulative">
    ${ids.map((id, i) => html`
    <li class="source-card" data-step-id="${id}">
      <h3><span class="closing-number">${i + 1}</span> ${items[id].title}</h3>
      <p class="frame-summary">${items[id].summary}</p>
    </li>`)}
  </ol>
`;

const METHOD = ['field', 'trace', 'perfetto', 'platform', 'back'];

export const method = {
  id: 'method',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    ${stepCards(METHOD, t.steps)}
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Un mètode',
      steps: {
        field: { title: 'Camp', summary: 'Què passa, i a qui: CrUX o el nostre RUM, al p75.' },
        trace: { title: 'Una traça', summary: 'DevTools explica una càrrega o un clic, fins a la funció i el script.' },
        perfetto: { title: 'Perfetto', summary: 'Quan la pregunta és de molts: tots els clics, tots els orígens.' },
        platform: { title: 'La plataforma', summary: 'La millora, amb el que el navegador ja sap fer, i Baseline per decidir quan.' },
        back: { title: 'Camp, una altra vegada', summary: 'Només les dades de camp confirmen la millora.' },
      },
      takeaway: 'Del camp al camp, amb el laboratori al mig.',
      notes: [
        "Per acabar, el que hem fet durant la xerrada, com a mètode. Comencem pel camp: les dades d'usuaris reals ens diuen què passa i a qui. CrUX, si el lloc té prou visites, o la nostra pròpia mesura, sempre al percentil 75.",
        "Després, una traça. DevTools ens explica una càrrega o un clic concret i ens porta fins a la funció i l'script que fan la feina.",
        "Quan la pregunta deixa de ser d'un clic i passa a ser de molts, de tots els clics de la sessió o de tots els orígens que bloquegen, obrim la mateixa traça a Perfetto i li fem preguntes amb SQL.",
        "La millora la busquem primer a la plataforma: el que el navegador ja sap fer, sense llibreries. I Baseline ens diu quan ho podem fer servir i quan necessitem un pla B.",
        "I tornem al camp. El laboratori ens ajuda a entendre i a provar, però només les dades de camp confirmen que usuaris i usuàries ho noten. A CrUX, el canvi hi entra a poc a poc: fins a 28 dies perquè hi pesi del tot. CrUX Vis ens en deixa veure la tendència setmana a setmana.",
      ],
    },
  },
};

const QUESTIONS = ['problem', 'baseline', 'replaces', 'measure'];

export const adoption = {
  id: 'adoption',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    ${stepCards(QUESTIONS, t.questions)}
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: "Abans d'adoptar una API",
      questions: {
        problem: { title: 'Quin problema resol?', summary: "I ho diuen les dades de camp, no l'última novetat." },
        baseline: { title: 'Quin estat Baseline té?', summary: 'Widely, endavant; Newly, mirem el nostre públic; limitada, amb un pla B.' },
        replaces: { title: 'Substitueix codi?', summary: 'Menys JavaScript al camí del clic i de la càrrega, i menys dependències.' },
        measure: { title: 'Puc mesurar-ne l\'efecte?', summary: "Abans i després, al laboratori i al camp; també si la proposa un agent." },
      },
      takeaway: 'La plataforma no para de canviar; les preguntes, no.',
      notes: [
        "I uns criteris per decidir què adoptar. Primer: quin problema resol? Ha de ser un problema que vegem a les dades de camp, no l'última novetat que hem llegit.",
        "Segon: quin estat Baseline té? Si és Widely available, endavant. Si és Newly available, mirem quins navegadors fa servir el nostre públic. I si té disponibilitat limitada, com scheduler.yield(), la fem servir com a millora progressiva, amb un pla B.",
        "Tercer: substitueix codi? Les millors APIs que hem vist treuen JavaScript del camí crític: un menú que ja no cal construir, un iframe que el navegador sap esperar. Menys codi és menys feina per al fil principal i menys dependències per mantenir.",
        "I quart: en puc mesurar l'efecte? Abans i després, al laboratori i al camp. També, i sobretot, quan el canvi el proposa un agent de codi: la mesura és la que decideix, no la confiança.",
        "La plataforma no para de canviar; aquestes preguntes, no.",
      ],
    },
  },
};

const REPO_URL = 'https://github.com/nucliweb/extreme-web-performance';

export const thanks = {
  id: 'thanks',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <div class="thanks">
      <div class="thanks-links">
        <p class="lead">${t.lead}</p>
        <ul class="thanks-list">
          <li><span class="phase-name">${t.slides}</span> <a href="${DEFAULT_SITE_URL}">${DEFAULT_SITE_URL.replace(/^https:\/\//, '')}</a></li>
          <li><span class="phase-name">${t.code}</span> <a href="${REPO_URL}">${REPO_URL.replace(/^https:\/\//, '')}</a></li>
          <li><span class="phase-name">${t.contact}</span> <a href="https://joanleon.dev">joanleon.dev</a></li>
        </ul>
      </div>
      <img class="qr" src="../assets/qr-deck.svg" width="280" height="280" alt="${t.qrAlt} ${DEFAULT_SITE_URL}">
    </div>
    <p class="takeaway">${t.questions}</p>
  `,
  text: {
    ca: {
      title: 'Gràcies',
      lead: 'Les diapositives, les notes, les traces i les demos són obertes.',
      slides: 'Diapositives',
      code: 'Codi',
      contact: 'On trobar-me',
      qrAlt: 'Codi QR que porta a les diapositives:',
      questions: 'Preguntes?',
      notes: [
        "Moltes gràcies. Tot el que heu vist és obert: les diapositives, amb aquestes mateixes notes, les traces anotades i les demos. El codi QR porta a les diapositives, i el repositori té el codi i les traces.",
        "I ara, si voleu, preguntes.",
      ],
    },
  },
};
