import { html } from '../html.js';

// A warning before trusting an agent's measurements: the instrumentation of
// DevTools and CDP inflates what it measures. Figures from "DevTools trace
// papercuts" by Jacob Groß (PerfPlanet calendar, 4 December 2026), measured
// on an M4 Pro MacBook with Chrome 158.
const POST_URL = 'https://calendar.perfplanet.com/2026/devtools-papercuts/';

export default {
  id: 'papercuts',
  section: 'modern',
  render: ({ t, locale }) => {
    const facts = [
      { name: t.facts.timers, value: '6–26×' },
      { name: t.facts.dom, value: '11–21×' },
      { name: t.facts.firstClick, value: '89×', main: true },
      { name: t.facts.latency, value: `${new Intl.NumberFormat(locale).format(0.2)} ms` },
    ];
    return html`
      <h2>${t.title}</h2>
      <div class="patient-layout">
        <div class="patient-found">
          <h3>${t.foundTitle}</h3>
          <ul class="phases" aria-label="${t.factsLabel}">
            ${facts.map((fact) => html`
            <li${fact.main ? html` class="is-main"` : ''}><span class="phase-name">${fact.name}</span> <span class="phase-value">${fact.value}</span></li>`)}
          </ul>
        </div>
        <div class="papercuts-why">
          <h3>${t.whyTitle}</h3>
          <blockquote lang="en" class="papercuts-quote">
            <p>${t.quote}</p>
          </blockquote>
          <p>${t.translation}</p>
          <p class="source">${t.sourceBefore} <a href="${POST_URL}" lang="en">DevTools trace papercuts</a>${t.sourceAfter}</p>
        </div>
      </div>
      <p class="takeaway">${t.takeaway}</p>
    `;
  },
  text: {
    ca: {
      title: 'Un agent que mesura també es pot enganyar',
      foundTitle: 'El cost de mesurar',
      factsLabel: 'Quant encareix la instrumentació de DevTools i CDP el que mesura',
      facts: {
        timers: 'setTimeout i similars, amb les piles de crides de DevTools',
        dom: 'Inserir nodes al DOM, amb invalidation tracking',
        firstClick: "El primer clic d'una traça per CDP, sense escalfar el profiler",
        latency: "Estalvi de treure 55 ms del servidor, amb la latència emulada de CDP",
      },
      whyTitle: 'Per què importa',
      quote: "Agents also run into this and claim performance improvements when, in reality, it's just overhead from profiling.",
      translation: 'Els agents també hi cauen: celebren millores que només són el cost de mesurar.',
      sourceBefore: 'Jacob Groß,',
      sourceAfter: ', PerfPlanet, 4 de desembre de 2026. Mesurat amb Chrome 158.',
      takeaway: "Que l'agent proposi; que les dades de camp decideixin.",
      notes: [
        "Un avís abans de deixar que un agent mesuri per nosaltres. El 4 de desembre de 2026, Jacob Groß va publicar al calendari de PerfPlanet una llista del que la instrumentació de DevTools i del protocol CDP encareix quan mesura.",
        "Alguns exemples: amb les piles de crides que recull DevTools, un setTimeout sembla entre 6 i 26 vegades més car. Amb l'invalidation tracking activat, inserir nodes al DOM, entre 11 i 21 vegades. El primer clic d'una traça gravada per CDP, sense res que escalfi el profiler de V8, 89 vegades. I amb la latència de xarxa emulada per CDP, treure 55 mil·lisegons de feina del servidor només n'estalviava 0,2.",
        "Per a una persona són detalls; per a un agent que mesura, apaga una opció, torna a mesurar i celebra la diferència, són millores fantasma. Ho diu el mateix article: els agents també hi cauen, i celebren millores que només són el cost de mesurar.",
        "Ho vam comprovar a la nostra traça de la sessió de Trasmed: l'arrencada del profiler acaba uns 220 mil·lisegons abans del primer clic, així que el clic lent no s'explica per aquí. La instrumentació encara el pot inflar una mica, però la comparació aguanta: si bloquegem els scripts de seguiment, el mateix clic baixa a uns 7 mil·lisegons. És una comprovació que cal fer.",
        "Per això, el mètode és el mateix amb agent o sense: que l'agent proposi i ens ajudi a entendre, però que siguin les dades de camp les que decideixin.",
      ],
    },
    es: {
      title: 'Un agente que mide también puede engañarse',
      foundTitle: 'El coste de medir',
      factsLabel: 'Cuánto encarece la instrumentación de DevTools y CDP lo que mide',
      facts: {
        timers: 'setTimeout y similares, con las pilas de llamadas de DevTools',
        dom: 'Insertar nodos en el DOM, con invalidation tracking',
        firstClick: 'El primer clic de una traza por CDP, sin calentar el profiler',
        latency: 'Ahorro de quitar 55 ms del servidor, con la latencia emulada de CDP',
      },
      whyTitle: 'Por qué importa',
      quote: "Agents also run into this and claim performance improvements when, in reality, it's just overhead from profiling.",
      translation: 'Los agentes también caen en ello: celebran mejoras que solo son el coste de medir.',
      sourceBefore: 'Jacob Groß,',
      sourceAfter: ', PerfPlanet, 4 de diciembre de 2026. Medido con Chrome 158.',
      takeaway: 'Que el agente proponga; que decidan los datos de campo.',
      notes: [
        'Un aviso antes de dejar que un agente mida por nosotros. El 4 de diciembre de 2026, Jacob Groß publicó en el calendario de PerfPlanet una lista de lo que la instrumentación de DevTools y del protocolo CDP encarece cuando mide.',
        'Algunos ejemplos: con las pilas de llamadas que recoge DevTools, un setTimeout parece entre 6 y 26 veces más caro. Con el invalidation tracking activado, insertar nodos en el DOM, entre 11 y 21 veces. El primer clic de una traza grabada por CDP, sin nada que caliente el profiler de V8, 89 veces. Y con la latencia de red emulada por CDP, quitar 55 milisegundos de trabajo del servidor solo ahorraba 0,2.',
        'Para una persona son detalles; para un agente que mide, apaga una opción, vuelve a medir y celebra la diferencia, son mejoras fantasma. Lo dice el propio artículo: los agentes también caen en ello, y celebran mejoras que solo son el coste de medir.',
        'Lo comprobamos en nuestra traza de la sesión de Trasmed: el arranque del profiler termina unos 220 milisegundos antes del primer clic, así que el clic lento no se explica por ahí. La instrumentación todavía lo puede inflar un poco, pero la comparación se sostiene: si bloqueamos los scripts de seguimiento, el mismo clic baja a unos 7 milisegundos. Es una comprobación que hay que hacer.',
        'Por eso, el método es el mismo con agente o sin él: que el agente proponga y nos ayude a entender, pero que sean los datos de campo los que decidan.',
      ],
    },
    en: {
      title: 'An agent that measures can be fooled too',
      foundTitle: 'The cost of measuring',
      factsLabel: 'How much DevTools and CDP instrumentation inflates what it measures',
      facts: {
        timers: 'setTimeout and similar, with DevTools call stacks',
        dom: 'Inserting nodes into the DOM, with invalidation tracking',
        firstClick: 'The first click of a trace over CDP, without warming up the profiler',
        latency: 'Saving from cutting 55 ms of server time, with CDP emulated latency',
      },
      whyTitle: 'Why it matters',
      quote: "Agents also run into this and claim performance improvements when, in reality, it's just overhead from profiling.",
      translation: 'In other words, the gain an agent reports can be the cost of measuring and nothing else.',
      sourceBefore: 'Jacob Groß,',
      sourceAfter: ', PerfPlanet, 4 December 2026. Measured with Chrome 158.',
      takeaway: 'Let the agent propose; let field data decide.',
      notes: [
        'A warning before we let an agent measure for us. On 4 December 2026, Jacob Groß published a list on the PerfPlanet calendar of what the instrumentation of DevTools and of CDP, the Chrome DevTools Protocol, makes more expensive while it measures.',
        'Some examples: with the call stacks DevTools collects, a setTimeout looks between 6 and 26 times more expensive. With invalidation tracking on, inserting nodes into the DOM, between 11 and 21 times. The first click of a trace recorded over CDP, with nothing to warm up the V8 profiler, 89 times. And with network latency emulated by CDP, removing 55 milliseconds of server work only saved 0.2.',
        'For a person these are details. For an agent that measures, turns an option off, measures again and celebrates the difference, they are phantom improvements. The article says it too: agents also fall for this, and celebrate improvements that are only the cost of measuring.',
        "We checked this in our trace of the Trasmed session: the profiler startup ends about 220 milliseconds before the first click, so it doesn't explain the slow click. The instrumentation can still inflate it a little, but the comparison holds: if we block the tracking scripts, the same click drops to about 7 milliseconds. It's a check we need to make.",
        "That's why the method is the same with or without an agent: let the agent propose and help us understand, but let field data decide.",
      ],
    },
  },
};
