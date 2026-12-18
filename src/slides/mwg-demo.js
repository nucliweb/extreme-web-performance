import { html } from '../html.js';

// The demo of the Modern block: Antigravity with Modern Web Guidance
// improves the INP of a test page that reproduces the Trasmed cases (the
// menu built on every click and three pixels inside the click). The page the
// agent works on is patient/index.html, not published, without any hint of
// the fix. The button opens public/demos/patient.html in the language of the
// deck: the same page with the original and the improved versions and the
// same latency readout. The first click on the menu goes from about 220 ms to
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
        page: { title: 'La pàgina', summary: 'Una web de ferris amb els casos de Trasmed: el menú i tres píxels dins del clic.' },
        prompt: { title: 'El prompt', summary: "Amb Modern Web Guidance instal·lat, li demanem que millori l'INP amb la plataforma." },
        measure: { title: 'La mesura', summary: 'La mateixa caixa de latència, abans i després del canvi.' },
      },
      prompt: "Millora l'INP del menú principal i dels clics d'aquesta pàgina amb funcionalitats modernes de la plataforma web, i mantén-la accessible.",
      takeaway: 'La pàgina té les dues versions, l\'original i la millorada, amb la mesura: es pot provar sense l\'agent.',
      frameTitle: 'Demo: la pàgina de prova, amb la versió original i la millorada',
      notes: [
        "Aquesta és una pàgina de prova que hem preparat: un web de ferris que reprodueix els casos que hem vist a Trasmed. El menú principal es construeix amb JavaScript a cada clic, i tres píxels de seguiment escolten tots els clics, amb un primer clic molt més car, com a la traça real. A la cantonada, una caixa mesura la latència de cada interacció amb l'Event Timing API, la mateixa que fa servir l'INP.",
        "A Antigravity, amb Modern Web Guidance instal·lat, li demanem que millori l'INP del menú i dels clics fent servir la plataforma, i que ho mantingui accessible: és el prompt de la diapositiva. Val la pena mirar quines guies busca i recupera: haurien de ser la de trossejar les tasques llargues, amb scheduler.yield(), i la del menú.",
        "Després recarreguem la pàgina i repetim els mateixos clics. A la versió de referència que hem preparat, el primer clic al menú passa d'uns 220 mil·lisegons a uns 30. I un avís, que és el de la diapositiva següent: el que mesurem aquí és laboratori; qui decideix són les dades de camp.",
        "Per provar-ho sense l'agent, el botó obre la pàgina amb les dues versions, l'original i la millorada, i el mateix panell de mesura: hi podem fer els mateixos clics i comparar-les.",
      ],
    },
    es: {
      title: 'Demo: Antigravity y la página de prueba',
      steps: {
        page: { title: 'La página', summary: 'Una web de ferris con los casos de Trasmed: el menú y tres píxeles dentro del clic.' },
        prompt: { title: 'El prompt', summary: 'Con Modern Web Guidance instalado, le pedimos que mejore el INP con la plataforma.' },
        measure: { title: 'La medida', summary: 'La misma caja de latencia, antes y después del cambio.' },
      },
      prompt: 'Mejora el INP del menú principal y de los clics de esta página con funcionalidades modernas de la plataforma web, y mantenla accesible.',
      takeaway: 'La página tiene las dos versiones, la original y la mejorada, con la medida: se puede probar sin el agente.',
      frameTitle: 'Demo: la página de prueba, con la versión original y la mejorada',
      notes: [
        'Esta es una página de prueba que hemos preparado: una web de ferris que reproduce los casos que hemos visto en Trasmed. El menú principal se construye con JavaScript en cada clic, y tres píxeles de seguimiento escuchan todos los clics, con un primer clic mucho más caro, como en la traza real. En la esquina, una caja mide la latencia de cada interacción con la Event Timing API, la misma que usa el INP.',
        'En Antigravity, con Modern Web Guidance instalado, le pedimos que mejore el INP del menú y de los clics usando la plataforma, y que lo mantenga accesible: es el prompt de la diapositiva. Vale la pena mirar qué guías busca y recupera: deberían ser la de trocear las tareas largas, con scheduler.yield(), y la del menú.',
        'Después recargamos la página y repetimos los mismos clics. En la versión de referencia que hemos preparado, el primer clic en el menú pasa de unos 220 milisegundos a unos 30. Y un aviso, que es el de la diapositiva siguiente: lo que medimos aquí es laboratorio; quien decide son los datos de campo.',
        'Para probarlo sin el agente, el botón abre la página con las dos versiones, la original y la mejorada, y el mismo panel de medida: podemos hacer los mismos clics y compararlas.',
      ],
    },
    en: {
      title: 'Demo: Antigravity and the test page',
      steps: {
        page: { title: 'The page', summary: 'A ferry website with the Trasmed cases: the menu and three pixels inside the click.' },
        prompt: { title: 'The prompt', summary: 'With Modern Web Guidance installed, we ask it to improve INP using the platform.' },
        measure: { title: 'The measurement', summary: 'The same latency box, before and after the change.' },
      },
      prompt: 'Improve the INP of the main menu and of the clicks on this page using modern web platform features, and keep it accessible.',
      takeaway: 'The page has both versions, the original and the improved one, with the measurement: it can be tried without the agent.',
      frameTitle: 'Demo: the test page, with the original and the improved versions',
      notes: [
        'This is a test page we prepared: a ferry website that reproduces the cases we saw on Trasmed. The main menu is built with JavaScript on every click, and three tracking pixels listen to every click, with a much more expensive first click, as in the real trace. In the corner, a box measures the latency of each interaction with the Event Timing API, the same API that INP uses.',
        'In Antigravity, with Modern Web Guidance installed, we ask it to improve the INP of the menu and the clicks using the platform, and to keep the page accessible: that is the prompt on the slide. It is worth watching which guides it searches for and retrieves: they should be the one on breaking up long tasks, with scheduler.yield(), and the one on the menu.',
        'Then we reload the page and repeat the same clicks. In the reference version we prepared, the first click on the menu goes from about 220 milliseconds to about 30. And a warning, the one on the next slide: what we measure here is lab data; field data makes the call.',
        'To try it without the agent, the button opens the page with both versions, the original and the improved one, and the same measurement panel: we can repeat the same clicks on each and compare them.',
      ],
    },
  },
};
