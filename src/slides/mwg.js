import { html } from '../html.js';

// Modern Web Guidance, the agent skills of the Chrome team (1.0 on 10
// November 2026): how it works, in the three steps of its CLI (search,
// retrieve, apply with the Baseline target of the project), and how to
// install it in Antigravity. Facts from developer.chrome.com/docs/
// modern-web-guidance and the guide catalog of 12 December 2026 (216 guides,
// 29 of them on performance).
const STEPS = ['search', 'retrieve', 'apply'];
// The install commands, with the comment of the second one per language.
const installCode = (anyAgent) => `# Antigravity
agy plugin install https://github.com/GoogleChrome/modern-web-guidance

# ${anyAgent}
npx modern-web-guidance@latest install`;
const INSTALL = installCode('Qualsevol agent, amb actualitzacions');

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
        "Els dos casos d'INP que hem vist tenen guia: break-up-long-tasks, que cedeix amb scheduler.yield() i un pla B amb setTimeout, i menu, que construeix el menú amb popover i Invoker Commands: la versió no modal del que hem vist amb dialog. La demo de la diapositiva següent ho posa a prova. A Antigravity s'instal·la amb una línia, i amb npx, a qualsevol agent. L'equip de Chrome recomana fer-la servir amb Chrome DevTools for agents, perquè l'agent pugui comprovar els canvis en un navegador.",
      ],
    },
    es: {
      lead: 'Skills del equipo de Chrome para que los agentes de código usen la plataforma de hoy: 216 guías, 29 de rendimiento.',
      steps: {
        search: { title: 'Busca', summary: 'El agente describe qué quiere hacer, y la CLI encuentra las guías que encajan, en local.' },
        retrieve: { title: 'Recupera', summary: 'Cada guía dice qué funcionalidades usa, con su estado Baseline y un plan B.' },
        apply: { title: 'Aplica', summary: 'Según el objetivo Baseline del proyecto: por defecto, Widely available.' },
      },
      install: installCode('Cualquier agente, con actualizaciones'),
      takeaway: 'Los dos casos de INP tienen guía: break-up-long-tasks y menu.',
      notes: [
        'Todo esto que hemos visto, los agentes de código todavía no lo hacen solos: tienden a proponer soluciones antiguas, porque han aprendido de una web que ya no es la de hoy. Modern Web Guidance es la respuesta del equipo de Chrome: un conjunto de skills para agentes de código, con más de doscientas guías revisadas por expertos, también de accesibilidad, y 29 de rendimiento. La versión 1.0 salió el 10 de noviembre de 2026.',
        'Funciona en tres pasos. Primero, el agente busca: la skill le dice que llame a una CLI, modern-web-guidance, con lo que quiere hacer. La búsqueda se hace en local, y devuelve las guías que encajan.',
        'Después, el agente recupera una: un documento en Markdown que explica cómo hacerlo, qué funcionalidades de la plataforma usa, con su estado Baseline, y qué plan B hace falta donde no están.',
        'Y el agente la aplica según el objetivo del proyecto. Por defecto, solo funcionalidades Baseline Widely available; si en el fichero AGENTS.md decimos, por ejemplo, que el objetivo es Baseline 2024, el agente lo tiene en cuenta. Es el criterio que hemos usado durante toda la charla, ahora en manos del agente.',
        'Los dos casos de INP que hemos visto tienen guía: break-up-long-tasks, que cede con scheduler.yield() y un plan B con setTimeout, y menu, que construye el menú con popover e Invoker Commands: la versión no modal de lo que hemos visto con dialog. La demo de la diapositiva siguiente lo pone a prueba. En Antigravity se instala con una línea, y con npx, en cualquier agente. El equipo de Chrome recomienda usarla con Chrome DevTools for agents, para que el agente pueda comprobar los cambios en un navegador.',
      ],
    },
    en: {
      lead: "Skills from the Chrome team so that coding agents use today's platform: 216 guides, 29 of them on performance.",
      steps: {
        search: { title: 'Search', summary: 'The agent describes what it wants to do, and the CLI finds the guides that match, locally.' },
        retrieve: { title: 'Retrieve', summary: 'Each guide says which features it uses, with their Baseline status and a fallback.' },
        apply: { title: 'Apply', summary: "Following the project's Baseline target: Widely available by default." },
      },
      install: installCode('Any agent, with updates'),
      takeaway: 'Both INP cases have a guide: break-up-long-tasks and menu.',
      notes: [
        "Coding agents do not do all of this on their own yet: they tend to suggest old solutions, because they learned from a web that is no longer today's. Modern Web Guidance is the Chrome team's answer: a set of skills for coding agents, with more than two hundred guides reviewed by experts, accessibility included, and 29 on performance. Version 1.0 came out on 10 November 2026.",
        'It works in three steps. First, the agent searches: the skill tells it to call a CLI, modern-web-guidance, with what it wants to do. The search runs locally and returns the guides that match.',
        'Then the agent retrieves one: a Markdown document that explains how to do it, which platform features it uses, with their Baseline status, and which fallback is needed where they are missing.',
        "And the agent applies it following the project's target. By default, only Baseline Widely available features; if our AGENTS.md file says, for example, that the target is Baseline 2024, the agent takes it into account. It is the criterion we have used throughout the talk, now in the agent's hands.",
        "Both INP cases we have seen have a guide: break-up-long-tasks, which yields with scheduler.yield() and a setTimeout fallback, and menu, which builds the menu with popover and Invoker Commands: the non-modal version of what we saw with dialog. The demo on the next slide puts it to the test. In Antigravity it installs with one line, and with npx in any agent. The Chrome team recommends using it with Chrome DevTools for agents, so the agent can check its changes in a browser.",
      ],
    },
  },
};
