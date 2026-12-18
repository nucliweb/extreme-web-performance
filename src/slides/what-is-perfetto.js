import { html } from '../html.js';

// What Perfetto is, for an audience that knows DevTools: a definition, then
// the Performance panel and Perfetto UI side by side, one card per step,
// with the same rows. Sources: perfetto.dev (other formats, large traces,
// deep linking) and the DevTools docs, checked on 2 December 2026.
const TOOLS = ['devtools', 'perfetto'];
const ROWS = ['see', 'ask', 'missing'];

export default {
  id: 'what-is-perfetto',
  section: 'extrem',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <p class="lead">${t.lead}</p>
    <ol class="source-cards" data-build="cumulative">
      ${TOOLS.map((tool) => {
        const card = t.cards[tool];
        return html`
        <li class="source-card" data-source="${tool}">
          <p class="card-label">${card.label}</p>
          <h3>${card.title}</h3>
          <dl>
            ${ROWS.map((row) => html`<dt>${t.rows[row]}</dt><dd>${card[row]}</dd>`)}
          </dl>
        </li>`;
      })}
    </ol>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Què és Perfetto?',
      lead: "Eines de codi obert de Google per gravar i analitzar traces d'Android, Linux i Chrome. El visor, Perfetto UI, funciona al navegador i no puja la traça enlloc.",
      rows: { see: 'Què hi veus', ask: 'Com hi preguntes', missing: 'No hi trobaràs' },
      cards: {
        devtools: {
          label: 'Panell Performance de DevTools',
          title: 'Interpreta la traça per a qui fa webs',
          see: "Els fils de la pàgina, amb l'LCP, l'INP i el CLS desglossats i els insights",
          ask: 'Mirant: una càrrega o una interacció cada vegada',
          missing: 'Els fils de fora de la pàgina, ni consultes sobre molts esdeveniments',
        },
        perfetto: {
          label: 'Perfetto UI',
          title: 'Ensenya la traça en brut, i hi pots fer preguntes',
          see: 'Tots els processos i fils del navegador: la pàgina, la GPU, el compositor',
          ask: 'Amb SQL: cada esdeveniment és una fila, i una consulta els recorre tots',
          missing: "El desglossament de l'LCP i de l'INP, ni els insights, ni els source maps",
        },
      },
      takeaway: "El mateix fitxer: DevTools ens l'explica; Perfetto ens deixa interrogar-lo.",
      notes: [
        "Abans d'obrir la traça a Perfetto, el presento, perquè segurament és l'eina menys coneguda de la xerrada. Perfetto és una plataforma de codi obert de Google per gravar i analitzar traces de rendiment. Es fa servir per a Android, per a Linux i per a Chrome. Nosaltres farem servir Perfetto UI, el visor, que s'obre al navegador a ui.perfetto.dev.",
        "El panell Performance de DevTools ja el coneixem. Està pensat per a qui fa webs: interpreta la traça i ens diu què passa amb l'LCP, l'INP i el CLS, amb els insights i amb el codi font al costat. Però ens ensenya els fils de la pàgina, i una càrrega o una interacció cada vegada.",
        "Perfetto ensenya la mateixa traça en brut: tots els processos i fils que ha recollit la traça, també els del navegador, la GPU i el compositor. I, sobretot, s'hi pot preguntar amb SQL: cada esdeveniment de la traça és una fila d'una taula, i una consulta els pot recórrer tots. A canvi, no hi ha desglossament de l'LCP ni de l'INP, ni insights, ni source maps.",
        "Dues coses pràctiques. Perfetto obre tal qual el fitxer que desa DevTools, sense convertir-lo. I tot es processa al navegador: la traça no es puja a cap servidor, i això importa quan conté dades d'una web real. Ara hi obrim la traça dels cinc clics.",
      ],
    },
    es: {
      title: '¿Qué es Perfetto?',
      lead: 'Herramientas de código abierto de Google para grabar y analizar trazas de Android, Linux y Chrome. El visor, Perfetto UI, funciona en el navegador y no sube la traza a ningún sitio.',
      rows: { see: 'Qué ves', ask: 'Cómo le preguntas', missing: 'No encontrarás' },
      cards: {
        devtools: {
          label: 'Panel Performance de DevTools',
          title: 'Interpreta la traza para quien hace webs',
          see: 'Los hilos de la página, con el LCP, el INP y el CLS desglosados y los insights',
          ask: 'Mirando: una carga o una interacción cada vez',
          missing: 'Los hilos de fuera de la página, ni consultas sobre muchos eventos',
        },
        perfetto: {
          label: 'Perfetto UI',
          title: 'Muestra la traza en bruto, y le puedes hacer preguntas',
          see: 'Todos los procesos e hilos del navegador: la página, la GPU, el compositor',
          ask: 'Con SQL: cada evento es una fila, y una consulta los recorre todos',
          missing: 'El desglose del LCP y del INP, ni los insights, ni los source maps',
        },
      },
      takeaway: 'El mismo archivo: DevTools nos lo explica; Perfetto nos deja interrogarlo.',
      notes: [
        'Antes de abrir la traza en Perfetto, lo presento, porque seguramente es la herramienta menos conocida de la charla. Perfetto es una plataforma de código abierto de Google para grabar y analizar trazas de rendimiento. Se usa para Android, para Linux y para Chrome. Nosotros usaremos Perfetto UI, el visor, que se abre en el navegador en ui.perfetto.dev.',
        'El panel Performance de DevTools ya lo conocemos. Está pensado para quien hace webs: interpreta la traza y nos dice qué pasa con el LCP, el INP y el CLS, con los insights y con el código fuente al lado. Pero nos muestra los hilos de la página, y una carga o una interacción cada vez.',
        'Perfetto muestra la misma traza en bruto: todos los procesos e hilos que ha recogido la traza, también los del navegador, la GPU y el compositor. Y, sobre todo, se le puede preguntar con SQL: cada evento de la traza es una fila de una tabla, y una consulta los puede recorrer todos. A cambio, no hay desglose del LCP ni del INP, ni insights, ni source maps.',
        'Dos cosas prácticas. Perfetto abre tal cual el archivo que guarda DevTools, sin convertirlo. Y todo se procesa en el navegador: la traza no se sube a ningún servidor, y eso importa cuando contiene datos de una web real. Ahora abrimos en él la traza de los cinco clics.',
      ],
    },
    en: {
      title: 'What is Perfetto?',
      lead: "Open source tools from Google to record and analyze traces from Android, Linux and Chrome. The viewer, Perfetto UI, runs in the browser and doesn't upload the trace anywhere.",
      rows: { see: 'What you see', ask: 'How you ask it', missing: "What you won't find" },
      cards: {
        devtools: {
          label: 'DevTools Performance panel',
          title: 'Interprets the trace for people who build websites',
          see: 'The threads of the page, with LCP, INP and CLS broken down, and the insights',
          ask: 'By looking: one load or one interaction at a time',
          missing: 'Threads outside the page, or queries over many events',
        },
        perfetto: {
          label: 'Perfetto UI',
          title: 'Shows the raw trace, and you can ask it questions',
          see: 'Every process and thread of the browser: the page, the GPU, the compositor',
          ask: 'With SQL: each event is a row, and one query goes through all of them',
          missing: 'The LCP and INP breakdowns, the insights, or source maps',
        },
      },
      takeaway: 'The same file: DevTools explains it to us; Perfetto lets us query it.',
      notes: [
        'Before opening the trace in Perfetto, I introduce it, because it is probably the least known tool of the talk. Perfetto is an open source platform from Google to record and analyze performance traces. It is used for Android, Linux and Chrome. We use Perfetto UI, the viewer, which opens in the browser at ui.perfetto.dev.',
        'We already know the DevTools Performance panel. It is designed for people who build websites: it interprets the trace and tells us what happens with LCP, INP and CLS, with the insights and the source code alongside. But it shows us the threads of the page, and one load or one interaction at a time.',
        'Perfetto shows the same trace raw: every process and thread the trace collected, including those of the browser, the GPU and the compositor. And above all, we can ask it questions with SQL: each event in the trace is a row in a table, and one query can go through all of them. In exchange, there is no LCP or INP breakdown, no insights and no source maps.',
        'Two practical points. Perfetto opens the file DevTools saves as is, without converting it. And everything is processed in the browser: the trace is not uploaded to any server, which matters when it holds data from a real site. Now we open the trace of the five clicks in it.',
      ],
    },
  },
};
