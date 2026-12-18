import { html } from '../html.js';

// When to stay in DevTools and when to move to Perfetto: one card per step,
// and the interactive demo (public/demos/devtools-vs-perfetto.html) that
// walks through the five questions of the Trasmed clicks. The deck opens it
// on top of the slide, in the language of the page and in its theme; it is
// accessible on its own, so it stays in the accessibility tree.
const TOOLS = ['devtools', 'perfetto'];

export default {
  id: 'devtools-vs-perfetto',
  section: 'extrem',
  render: ({ t, ui, lang }) => {
    const demo = `../demos/devtools-vs-perfetto.html?lang=${lang}`;
    return html`
      <h2>${t.title}</h2>
      <ol class="source-cards" data-build="cumulative">
        ${TOOLS.map((tool) => {
          const card = t.cards[tool];
          return html`
        <li class="source-card" data-source="${tool}">
          <p class="card-label">${card.label}</p>
          <h3>${card.title}</h3>
          <ul>
            ${card.reasons.map((reason) => html`<li>${reason}</li>`)}
          </ul>
        </li>`;
        })}
      </ol>
      <p class="takeaway">${t.takeaway}</p>
      <div class="demo" data-demo-url="${demo}" data-demo-interactive>
        <button type="button" class="demo-open" hidden data-frame-title="${t.frameTitle}" data-close-label="${ui.demo.close}" data-fullscreen-label="${ui.demo.fullscreen}">${ui.demo.openDemo}</button>
        <a class="demo-link" href="${demo}">${ui.demo.demoLink}</a>
      </div>
    `;
  },
  text: {
    ca: {
      title: 'DevTools o Perfetto?',
      cards: {
        devtools: {
          label: 'Panell Performance de DevTools',
          title: "Queda-t'hi si…",
          reasons: [
            'La pregunta és sobre una càrrega o una interacció',
            'Has d\'arribar a la funció i al codi, amb source maps',
            "Vols el desglossament de l'LCP o de l'INP, i els insights",
            "Ho has d'explicar a algú que no coneix les traces",
          ],
        },
        perfetto: {
          label: 'Perfetto UI',
          title: 'Passa-hi si…',
          reasons: [
            'La pregunta és sobre molts esdeveniments: tots els clics, totes les tasques',
            'Has de comparar traces: abans i després, moltes sessions',
            'Has de mirar altres processos o fils: el navegador, la GPU, el compositor',
            'Vols una consulta que es pugui repetir, fins i tot a la integració contínua',
          ],
        },
      },
      takeaway: 'DevTools per entendre una interacció; Perfetto quan la pregunta és sobre moltes.',
      frameTitle: 'Demo: DevTools o Perfetto, cinc preguntes sobre els clics de Trasmed',
      notes: [
        "Com triem l'eina? DevTools respon per què és lenta aquesta interacció, i hi arriba més avall que Perfetto: fins a la funció i l'script, amb el desglossament de l'INP i els insights. És la primera eina, gairebé sempre.",
        "Perfetto entra quan la pregunta canvia: si passa a tots els clics, quant costa cada proveïdor en tota la sessió, si hem millorat entre dues traces. També quan cal mirar fora del fil principal de la pàgina: el procés del navegador, la GPU o el compositor.",
        "La demo repassa les cinc preguntes del cas de Trasmed, una per pestanya, i en cada una diu quina eina respon i què en queda fora. A l'última, la de fora del fil principal, la resposta és que aquí no cal: la presentació dura entre 0 i 11 mil·lisegons. Saber quan no cal obrir una eina també és fer-la servir bé.",
        'En resum: DevTools per entendre una interacció; Perfetto quan la pregunta és sobre moltes.',
      ],
    },
    es: {
      title: '¿DevTools o Perfetto?',
      cards: {
        devtools: {
          label: 'Panel Performance de DevTools',
          title: 'Quédate si…',
          reasons: [
            'La pregunta es sobre una carga o una interacción',
            'Tienes que llegar a la función y al código, con source maps',
            'Quieres el desglose del LCP o del INP, y los insights',
            'Lo tienes que explicar a alguien que no conoce las trazas',
          ],
        },
        perfetto: {
          label: 'Perfetto UI',
          title: 'Pásate si…',
          reasons: [
            'La pregunta es sobre muchos eventos: todos los clics, todas las tareas',
            'Tienes que comparar trazas: antes y después, muchas sesiones',
            'Tienes que mirar otros procesos o hilos: el navegador, la GPU, el compositor',
            'Quieres una consulta que se pueda repetir, incluso en la integración continua',
          ],
        },
      },
      takeaway: 'DevTools para entender una interacción; Perfetto cuando la pregunta es sobre muchas.',
      frameTitle: 'Demo: DevTools o Perfetto, cinco preguntas sobre los clics de Trasmed',
      notes: [
        '¿Cómo elegimos la herramienta? DevTools responde por qué es lenta esta interacción, y llega más abajo que Perfetto: hasta la función y el script, con el desglose del INP y los insights. Es la primera herramienta, casi siempre.',
        'Perfetto entra cuando la pregunta cambia: si pasa en todos los clics, cuánto cuesta cada proveedor en toda la sesión, si hemos mejorado entre dos trazas. También cuando hay que mirar fuera del hilo principal de la página: el proceso del navegador, la GPU o el compositor.',
        'La demo repasa las cinco preguntas del caso de Trasmed, una por pestaña, y en cada una dice qué herramienta responde y qué queda fuera. En la última, la de fuera del hilo principal, la respuesta es que aquí no hace falta: la presentación dura entre 0 y 11 milisegundos. Saber cuándo no hace falta abrir una herramienta también es usarla bien.',
        'En resumen: DevTools para entender una interacción; Perfetto cuando la pregunta es sobre muchas.',
      ],
    },
    en: {
      title: 'DevTools or Perfetto?',
      cards: {
        devtools: {
          label: 'DevTools Performance panel',
          title: 'Stay there if…',
          reasons: [
            'The question is about one load or one interaction',
            'You need to get down to the function and the code, with source maps',
            'You want the LCP or INP breakdown, and the insights',
            "You have to explain it to someone who doesn't know traces",
          ],
        },
        perfetto: {
          label: 'Perfetto UI',
          title: 'Move to it if…',
          reasons: [
            'The question is about many events: every click, every task',
            'You need to compare traces: before and after, many sessions',
            'You need to look at other processes or threads: the browser, the GPU, the compositor',
            'You want a query you can repeat, even in continuous integration',
          ],
        },
      },
      takeaway: 'DevTools to understand one interaction; Perfetto when the question is about many.',
      frameTitle: 'Demo: DevTools or Perfetto, five questions about the Trasmed clicks',
      notes: [
        'How do we pick the tool? DevTools answers why this interaction is slow, and it goes deeper than Perfetto: down to the function and the script, with the INP breakdown and the insights. It is the first tool, almost always.',
        'Perfetto comes in when the question changes: whether it happens on every click, how much each provider costs over the whole session, whether we improved between two traces. Also when we need to look outside the main thread of the page: the browser process, the GPU or the compositor.',
        "The demo goes through the five questions of the Trasmed case, one per tab, and for each one it says which tool answers it and what is left out. In the last one, about what happens outside the main thread, the answer is that we don't need it here: presentation takes between 0 and 11 milliseconds. Knowing when not to open a tool is also part of using it well.",
        'In short: DevTools to understand one interaction; Perfetto when the question is about many.',
      ],
    },
  },
};
