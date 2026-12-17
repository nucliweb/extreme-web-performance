import { html } from '../html.js';

// How we record a trace in the Performance panel of DevTools, so every trace
// of the talk is taken in the same conditions and can be compared.
const STEPS = ['clean', 'device', 'screenshots', 'record', 'save'];

export default {
  id: 'record-trace',
  section: 'extrem',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <ol class="record-steps">
      ${STEPS.map((step) => html`
        <li data-step-name="${step}">
          <h3>${t.steps[step].label}</h3>
          <p>${t.steps[step].text}</p>
        </li>`)}
    </ol>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Com gravem una traça',
      steps: {
        clean: {
          label: 'Una finestra neta',
          text: 'Un perfil de convidat, sense extensions ni altres pestanyes: tot el que hi ha a la traça és de la pàgina.',
        },
        device: {
          label: 'Condicions de mòbil',
          text: 'Dispositiu emulat, CPU 4 vegades més lenta i xarxa 4G lenta, les mateixes a cada traça.',
        },
        screenshots: {
          label: 'Captures de pantalla',
          text: "Activades: lliguen cada moment de la traça amb el que veu qui navega.",
        },
        record: {
          label: 'Què gravem',
          text: "Per a la càrrega, «Record and reload». Per a l'INP, gravem mentre interactuem amb la pàgina.",
        },
        save: {
          label: 'Desar-la',
          text: '«Save trace» la guarda en un fitxer per compartir-la, comparar-la i obrir-la en altres eines.',
        },
      },
      takeaway: "El mateix fitxer s'obre a DevTools, a trace.cafe i a Perfetto.",
      notes: [
        "Una traça és tan bona com les condicions en què la gravem. Faig servir el panell Performance de Chrome DevTools en una finestra de convidat, sense extensions ni altres pestanyes obertes. Si no, la traça recull feina que no és de la pàgina: extensions, altres pestanyes i, de vegades, dades que no volem compartir.",
        "Després, les condicions: emulo un mòbil, alenteixo la CPU quatre vegades i poso la xarxa en 4G lenta. No reprodueix cap persona concreta, però fa visibles els problemes que un portàtil potent amaga. I sobretot són sempre les mateixes, de manera que puc comparar una traça amb una altra.",
        "Activo les captures de pantalla, que lliguen cada moment de la traça amb el que veu qui navega. Per a la càrrega faig servir «Record and reload», que recarrega la pàgina i grava des de l'inici de la navegació. Per a l'INP gravo mentre faig servir la pàgina, com ho faria una persona: sense interaccions no hi ha INP.",
        "I la deso amb «Save trace». És un fitxer que puc compartir, comparar amb una altra traça i obrir en altres eines. El mateix fitxer s'obre al panell Performance, a trace.cafe, que és aquest mateix panell al navegador sense instal·lar res, i a Perfetto, que és on acabarem aquest bloc.",
      ],
    },
  },
};
