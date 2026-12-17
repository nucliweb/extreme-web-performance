import { html } from '../html.js';
import { highlightJs } from '../highlight.js';

// The trackers inside every click of trasmed.com as a patient of INP. What
// we find comes from the session of five clicks (Extrem block): a toll of
// about 20 ms on every click, mostly TikTok and GTM; 123 ms of handlers on
// the first click, 90% of them three trackers; about 7 ms for the same click
// with the trackers blocked, the upper bound of what moving their work out
// of the click could win. How it could improve: what the user sees first,
// then yield to the main thread, then the rest; scheduler.yield() where it
// exists and setTimeout as the plan B (scheduler is not Baseline).
const facts = (t) => [
  { name: t.facts.toll, value: '≈ 20 ms' },
  { name: t.facts.first, value: '123 ms', main: true },
  { name: t.facts.blocked, value: '7 ms' },
];

// The code, one span per line or group of lines; the ones with a step are
// singled out in turn, in the order of the explanation.
const codeLines = (segments) => segments
  .map(({ step, code }) => html`<span class="code-line"${step ? html` data-step="${step}"` : ''}>${highlightJs(code)}</span>`)
  .reduce((out, line, i) => (i ? html`${out}\n${line}` : line), '');

export default {
  id: 'yield-main-thread',
  section: 'modern',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <div class="patient-layout">
      <div class="patient-found">
        <h3>${t.foundTitle}</h3>
        <ul class="phases" aria-label="${t.factsLabel}">
          ${facts(t).map((fact) => html`
          <li${fact.main ? html` class="is-main"` : ''}><span class="phase-name">${fact.name}</span> <span class="phase-value">${fact.value}</span></li>`)}
        </ul>
        <p>${t.why}</p>
      </div>
      <div class="patient-fix" data-step="1">
        <h3>${t.fixTitle}</h3>
        <p class="frame-summary">${t.fixSummary}</p>
        <pre class="code-block"><code>${codeLines(t.code)}</code></pre>
        <p class="patient-status"><span class="baseline-status" data-status="limited"><span class="ic ic-warn" aria-hidden="true"></span>${t.status.name}</span>: ${t.status.detail}</p>
        <p class="patient-status">${t.pixels}</p>
      </div>
    </div>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'INP: primer el que es veu',
      foundTitle: 'Què hi trobem',
      factsLabel: 'Els scripts de seguiment dins dels clics de trasmed.com, al mòbil',
      facts: {
        toll: 'Peatge de cada clic, gairebé tot TikTok i GTM',
        first: 'Primer clic de la visita, el 90 % de tres scripts de seguiment',
        blocked: 'El mateix clic, bloquejant-los',
      },
      why: 'Escolten el clic ells mateixos: tots els gestors van abans del pintat.',
      fixTitle: 'Com podria millorar',
      fixSummary: 'Primer el que es veu; la resta, després del pintat.',
      code: [
        { step: 4, code: `// Pla B on no hi ha scheduler.yield()
const yieldToMain = () =>
  globalThis.scheduler?.yield?.() ??
  new Promise((resolve) => setTimeout(resolve, 0));` },
        { code: '' },
        { code: "menuButton.addEventListener('click', async () => {" },
        { step: 2, code: '  menu.showModal();      // el que es veu' },
        { step: 3, code: '  await yieldToMain();   // el navegador pot pintar' },
        { step: 5, code: "  dataLayer.push({ event: 'menu_open' }); // després" },
        { code: '});' },
      ],
      status: {
        name: 'Disponibilitat limitada',
        detail: 'Chrome i Firefox; a Safari, el pla B amb setTimeout.',
      },
      pixels: "I els píxels, sense escoltar el clic pel seu compte: els avisem nosaltres, després de cedir.",
      takeaway: 'Cedir no fa la feina més curta: la posa després del pintat.',
      notes: [
        "L'altre cas que frena l'INP de Trasmed són els scripts de seguiment. A la sessió de Trasmed, cada clic paga un peatge d'uns 20 mil·lisegons, gairebé tot de TikTok i Google Tag Manager. I el primer clic de la visita, quan s'inicialitzen, en paga 123, el 90 % de tres scripts de seguiment. Si els bloquegem, aquest mateix clic baixa a uns 7 mil·lisegons. No és una recomanació de treure'ls: és el límit del que podríem guanyar si no treballessin dins del clic.",
        "Per què compten per a l'INP? Perquè escolten el clic ells mateixos, i tots els gestors d'un clic s'executen en la mateixa tasca, abans que el navegador pugui pintar la resposta. Qui navega espera que acabin tots.",
        "La idea és cedir el fil principal: fer primer el que es veu, deixar que el navegador pinti i fer la resta després. scheduler.yield() fa exactament això: retorna una promesa, i el codi que ve després de l'await continua en una tasca nova, que passa per davant de les altres tasques de la mateixa prioritat. L'INP s'acaba al pintat, així que la feina que queda darrere ja no hi compta.",
        "scheduler.yield() és el cas de disponibilitat limitada que hem vist: Chrome i Firefox el tenen, Safari encara no. El pla B són tres línies: si no existeix, una promesa amb setTimeout. També cedeix, però la continuació fa cua amb la resta de tasques, sense passar per davant.",
        "Cedir dins del nostre gestor no mou els gestors dels altres. Per als píxels, la millora és que no escoltin el clic pel seu compte: Meta, el de Facebook, i TikTok tenen una configuració automàtica que ho fa i que es pot desactivar. Llavors som nosaltres qui els avisem, després de cedir, com aquest dataLayer.push de l'exemple.",
        "I un avís: cedir no fa la feina més curta, la posa després del pintat. Si qui navega fa un altre clic just després, aquesta feina encara hi pot ser. Per això la feina llarga també s'ha de trossejar, cedint entre tros i tros.",
      ],
    },
  },
};
