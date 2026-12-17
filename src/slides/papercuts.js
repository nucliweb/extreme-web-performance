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
  },
};
