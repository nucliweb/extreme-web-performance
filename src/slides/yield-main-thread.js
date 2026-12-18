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
    es: {
      title: 'INP: primero lo que se ve',
      foundTitle: 'Qué encontramos',
      factsLabel: 'Los scripts de seguimiento dentro de los clics de trasmed.com, en el móvil',
      facts: {
        toll: 'Peaje de cada clic, casi todo TikTok y GTM',
        first: 'Primer clic de la visita, el 90 % de tres scripts de seguimiento',
        blocked: 'El mismo clic, bloqueándolos',
      },
      why: 'Escuchan el clic ellos mismos: todos los manejadores van antes del pintado.',
      fixTitle: 'Cómo podría mejorar',
      fixSummary: 'Primero lo que se ve; el resto, después del pintado.',
      code: [
        { step: 4, code: `// Plan B donde no hay scheduler.yield()
const yieldToMain = () =>
  globalThis.scheduler?.yield?.() ??
  new Promise((resolve) => setTimeout(resolve, 0));` },
        { code: '' },
        { code: "menuButton.addEventListener('click', async () => {" },
        { step: 2, code: '  menu.showModal();      // lo que se ve' },
        { step: 3, code: '  await yieldToMain();   // el navegador puede pintar' },
        { step: 5, code: "  dataLayer.push({ event: 'menu_open' }); // después" },
        { code: '});' },
      ],
      status: {
        name: 'Disponibilidad limitada',
        detail: 'Chrome y Firefox; en Safari, el plan B con setTimeout.',
      },
      pixels: 'Y los píxeles, sin escuchar el clic por su cuenta: los avisamos nosotros, después de ceder.',
      takeaway: 'Ceder no hace el trabajo más corto: lo pone después del pintado.',
      notes: [
        'El otro caso que frena el INP de Trasmed son los scripts de seguimiento. En la sesión de Trasmed, cada clic paga un peaje de unos 20 milisegundos, casi todo de TikTok y Google Tag Manager. Y el primer clic de la visita, cuando se inicializan, paga 123, el 90 % de tres scripts de seguimiento. Si los bloqueamos, ese mismo clic baja a unos 7 milisegundos. No es una recomendación de quitarlos: es el límite de lo que podríamos ganar si no trabajaran dentro del clic.',
        '¿Por qué cuentan para el INP? Porque escuchan el clic ellos mismos, y todos los manejadores de un clic se ejecutan en la misma tarea, antes de que el navegador pueda pintar la respuesta. Quien navega espera a que terminen todos.',
        'La idea es ceder el hilo principal: hacer primero lo que se ve, dejar que el navegador pinte y hacer el resto después. scheduler.yield() hace exactamente eso: devuelve una promesa, y el código que viene después del await continúa en una tarea nueva, que pasa por delante de las demás tareas de la misma prioridad. El INP termina en el pintado, así que el trabajo que queda detrás ya no cuenta.',
        'scheduler.yield() es el caso de disponibilidad limitada que hemos visto: Chrome y Firefox lo tienen, Safari todavía no. El plan B son tres líneas: si no existe, una promesa con setTimeout. También cede, pero la continuación hace cola con el resto de tareas, sin pasar por delante.',
        'Ceder dentro de nuestro manejador no mueve los manejadores de los demás. Para los píxeles, la mejora es que no escuchen el clic por su cuenta: Meta, el de Facebook, y TikTok tienen una configuración automática que lo hace y que se puede desactivar. Entonces somos nosotros quienes los avisamos, después de ceder, como este dataLayer.push del ejemplo.',
        'Y un aviso: ceder no hace el trabajo más corto, lo pone después del pintado. Si quien navega hace otro clic justo después, ese trabajo todavía puede estar ahí. Por eso el trabajo largo también hay que trocearlo, cediendo entre trozo y trozo.',
      ],
    },
    en: {
      title: 'INP: the visible part first',
      foundTitle: 'What we find',
      factsLabel: 'The tracking scripts inside the clicks on trasmed.com, on mobile',
      facts: {
        toll: 'Toll on every click, mostly TikTok and GTM',
        first: 'First click of the visit, 90% of it from three tracking scripts',
        blocked: 'The same click, with them blocked',
      },
      why: 'They listen to the click themselves: every handler runs before the paint.',
      fixTitle: 'How it could improve',
      fixSummary: 'The visible part first; the rest, after the paint.',
      code: [
        { step: 4, code: `// Fallback where there is no scheduler.yield()
const yieldToMain = () =>
  globalThis.scheduler?.yield?.() ??
  new Promise((resolve) => setTimeout(resolve, 0));` },
        { code: '' },
        { code: "menuButton.addEventListener('click', async () => {" },
        { step: 2, code: '  menu.showModal();      // what is visible' },
        { step: 3, code: '  await yieldToMain();   // the browser can paint' },
        { step: 5, code: "  dataLayer.push({ event: 'menu_open' }); // afterwards" },
        { code: '});' },
      ],
      status: {
        name: 'Limited availability',
        detail: 'Chrome and Firefox; in Safari, the setTimeout fallback.',
      },
      pixels: 'And the pixels no longer listen to the click on their own: we notify them ourselves, after yielding.',
      takeaway: 'Yielding does not make the work shorter: it moves it after the paint.',
      notes: [
        'The other thing holding back INP on Trasmed is tracking scripts. In the Trasmed session, every click pays a toll of about 20 milliseconds, mostly TikTok and Google Tag Manager. And the first click of the visit, when they initialize, pays 123, 90% of it from three tracking scripts. With them blocked, that same click drops to about 7 milliseconds. This is not a recommendation to remove them: it is the upper bound of what we could win if they did no work inside the click.',
        'Why do they count for INP? Because they listen to the click themselves, and all the handlers of a click run in the same task, before the browser can paint the response. Visitors wait for all of them to finish.',
        'The idea is to yield to the main thread: do what is visible first, let the browser paint, and do the rest afterwards. scheduler.yield() does exactly that: it returns a promise, and the code after the await continues in a new task, which goes ahead of other tasks of the same priority. INP ends at the paint, so the work left behind no longer counts.',
        'scheduler.yield() is the case of limited availability we saw: Chrome and Firefox have it, Safari does not yet. The fallback is three lines: if it does not exist, a promise with setTimeout. It also yields, but the continuation queues up with the rest of the tasks instead of going ahead of them.',
        "Yielding inside our handler does not move anyone else's handlers. For the pixels, the improvement is that they stop listening to the click on their own: the Meta (Facebook) and TikTok pixels have an automatic setting that does it, and it can be turned off. Then we are the ones who notify them, after yielding, like the dataLayer.push in the example.",
        'And a warning: yielding does not make the work shorter, it moves it after the paint. If someone clicks again right after, that work may still be there. That is why long work also has to be split into chunks, yielding between one chunk and the next.',
      ],
    },
  },
};
