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
        "Com triem l'eina? DevTools respon per què és lenta aquesta interacció, i hi arriba més avall que Perfetto: fins a la funció i el script, amb el desglossament de l'INP i els insights. És la primera eina, gairebé sempre.",
        "Perfetto entra quan la pregunta canvia: si passa a tots els clics, quant costa cada proveïdor en tota la sessió, si hem millorat entre dues traces. També quan cal mirar fora del fil principal de la pàgina: el procés del navegador, la GPU o el compositor.",
        "La demo repassa les cinc preguntes del cas de Trasmed, una per pestanya, i en cada una diu quina eina respon i què en queda fora. A l'última, la de fora del fil principal, la resposta és que aquí no cal: la presentació dura entre 0 i 11 mil·lisegons. Saber quan no cal obrir una eina també és fer-la servir bé.",
        'En resum: DevTools per entendre una interacció; Perfetto quan la pregunta és sobre moltes.',
      ],
    },
  },
};
