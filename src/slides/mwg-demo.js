import { html } from '../html.js';

// The live demo of the Modern block: Antigravity with Modern Web Guidance
// improves the INP of a test page that reproduces the Trasmed cases (the
// menu built on every click and three pixels inside the click). The page on
// stage is patient/index.html, not published, without any hint of the fix.
// The plan B opens public/demos/patient.html in the language of the deck:
// the same page with the original and the improved versions and the same
// latency readout. The first click on the menu goes from about 220 ms to
// about 30 ms.
const STEPS = ['page', 'prompt', 'measure'];

export default {
  id: 'mwg-demo',
  section: 'modern',
  render: ({ t, ui, lang }) => {
    const demo = `../demos/patient.html?lang=${lang}`;
    return html`
    <h2>${t.title}</h2>
    <ol class="source-cards closing-steps" data-build="cumulative">
      ${STEPS.map((step, i) => html`
      <li class="source-card">
        <h3><span class="closing-number">${i + 1}</span> ${t.steps[step].title}</h3>
        <p class="frame-summary">${t.steps[step].summary}</p>
      </li>`)}
    </ol>
    <pre class="code-block mwg-prompt"><code>${t.prompt}</code></pre>
    <p class="takeaway">${t.takeaway}</p>
    <div class="demo" data-demo-url="${demo}" data-demo-interactive>
      <button type="button" class="demo-open" hidden data-frame-title="${t.frameTitle}" data-close-label="${ui.demo.close}" data-fullscreen-label="${ui.demo.fullscreen}">${ui.demo.openDemo}</button>
      <a class="demo-link" href="${demo}">${ui.demo.demoLink}</a>
    </div>
  `;
  },
  text: {
    ca: {
      title: 'Demo: Antigravity i la pàgina de prova',
      steps: {
        page: { title: 'La pàgina', summary: 'Una web de ferris inventada amb els casos de Trasmed: el menú i tres píxels dins del clic.' },
        prompt: { title: 'El prompt', summary: "Amb Modern Web Guidance instal·lat, li demanem que millori l'INP amb la plataforma." },
        measure: { title: 'La mesura', summary: 'La mateixa caixa de latència, abans i després del canvi.' },
      },
      prompt: "Millora l'INP del menú principal i dels clics d'aquesta pàgina amb funcionalitats modernes de la plataforma web, i mantén-la accessible.",
      takeaway: 'El pla B és a la mateixa pàgina: la versió original i la millorada, amb la mesura.',
      frameTitle: 'Demo: la pàgina de prova, amb la versió original i la millorada',
      notes: [
        "Ara, en directe. Aquesta és una pàgina de prova que hem preparat: una web de ferris inventada que reprodueix els casos que hem vist a Trasmed. El menú principal es construeix amb JavaScript a cada clic, i tres píxels de seguiment escolten tots els clics, amb un primer clic molt més car, com a la traça real. A la cantonada, una caixa mesura la latència de cada interacció amb l'Event Timing API, la mateixa que fa servir l'INP.",
        "A Antigravity, amb Modern Web Guidance instal·lat, li demano que millori l'INP del menú i dels clics fent servir la plataforma, i que ho mantingui accessible. Fixeu-vos en quines guies busca i recupera: haurien de ser la de trossejar les tasques llargues, amb scheduler.yield(), i la del menú.",
        "Després recarrego la pàgina i repeteixo els mateixos clics. A la versió de referència que hem preparat, el primer clic al menú passa d'uns 220 mil·lisegons a uns 30. I recordeu l'avís que ve ara: el que mesurem aquí és laboratori; qui decideix són les dades de camp.",
        "Si la demo en directe falla, el pla B és aquí mateix: el botó obre la pàgina amb les dues versions, l'original i la millorada, i el mateix panell de mesura.",
      ],
    },
  },
};
