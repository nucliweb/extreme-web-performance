import { html } from '../html.js';

// Modern Web Guidance, the agent skills of the Chrome team (1.0 on 10
// November 2026): how it works, in the three steps of its CLI (search,
// retrieve, apply with the Baseline target of the project), and how to
// install it in Antigravity. Facts from developer.chrome.com/docs/
// modern-web-guidance and the guide catalog of 12 December 2026 (216 guides,
// 29 of them on performance).
const STEPS = ['search', 'retrieve', 'apply'];
const INSTALL = `# Antigravity
agy plugin install https://github.com/GoogleChrome/modern-web-guidance

# Qualsevol agent, amb actualitzacions
npx modern-web-guidance@latest install`;

export default {
  id: 'mwg',
  section: 'modern',
  render: ({ t }) => html`
    <h2 lang="en">Modern Web Guidance</h2>
    <p class="lead">${t.lead}</p>
    <ol class="source-cards closing-steps" data-build="cumulative">
      ${STEPS.map((step, i) => html`
      <li class="source-card">
        <h3><span class="closing-number">${i + 1}</span> ${t.steps[step].title}</h3>
        <p class="frame-summary">${t.steps[step].summary}</p>
      </li>`)}
    </ol>
    <pre class="code-block mwg-install"><code>${t.install}</code></pre>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      lead: "Skills de l'equip de Chrome perquè els agents de codi facin servir la plataforma d'avui: 216 guies, 29 de rendiment.",
      steps: {
        search: { title: 'Busca', summary: "L'agent descriu què vol fer, i la CLI troba les guies que hi encaixen, en local." },
        retrieve: { title: 'Recupera', summary: 'Cada guia diu quines funcionalitats fa servir, amb el seu estat Baseline i un pla B.' },
        apply: { title: 'Aplica', summary: "Segons l'objectiu Baseline del projecte: per defecte, Widely available." },
      },
      install: INSTALL,
      takeaway: "Els dos casos d'INP tenen guia: break-up-long-tasks i menu.",
      notes: [
        "Tot això que hem vist, els agents de codi encara no ho fan sols: tendeixen a proposar solucions antigues, perquè han après d'un web que ja no és el d'avui. Modern Web Guidance és la resposta de l'equip de Chrome: un conjunt de skills per a agents de codi, amb més de dues-centes guies revisades per experts, també en accessibilitat, i 29 de rendiment. La versió 1.0 va sortir el 10 de novembre de 2026.",
        "Funciona en tres passos. Primer, l'agent busca: la skill li diu que cridi una CLI, modern-web-guidance, amb el que vol fer. La cerca es fa en local, i torna les guies que hi encaixen.",
        "Després, l'agent en recupera una: un document en Markdown que explica com fer-ho, quines funcionalitats de la plataforma fa servir, amb el seu estat Baseline, i quin pla B cal on no hi són.",
        "I l'agent l'aplica segons l'objectiu del projecte. Per defecte, només funcionalitats Baseline Widely available; si al fitxer AGENTS.md diem, per exemple, que l'objectiu és Baseline 2024, l'agent ho té en compte. És el criteri que hem fet servir durant tota la xerrada, ara en mans de l'agent.",
        "Els dos casos d'INP que hem vist tenen guia: break-up-long-tasks, que cedeix amb scheduler.yield() i un pla B amb setTimeout, i menu, que construeix el menú amb popover i Invoker Commands: la versió no modal del que hem vist amb dialog. A la demo veurem quina tria l'agent. A Antigravity s'instal·la amb una línia, i amb npx, a qualsevol agent. L'equip de Chrome recomana fer-la servir amb Chrome DevTools for agents, perquè l'agent pugui comprovar els canvis en un navegador.",
      ],
    },
  },
};
