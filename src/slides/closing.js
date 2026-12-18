import { html } from '../html.js';
import { DEFAULT_SITE_URL } from '../config.js';

// The closing of the talk, outside the pillars: the method the talk followed,
// the questions to ask before adopting a platform feature, and the thanks.

// Cards one per step, each announced by its heading and summary.
export const stepCards = (ids, items) => html`
  <ol class="source-cards closing-steps" data-build="cumulative">
    ${ids.map((id, i) => html`
    <li class="source-card" data-step-id="${id}">
      <h3><span class="closing-number">${i + 1}</span> ${items[id].title}</h3>
      <p class="frame-summary">${items[id].summary}</p>
    </li>`)}
  </ol>
`;

const METHOD = ['field', 'trace', 'perfetto', 'platform', 'back'];

export const method = {
  id: 'method',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    ${stepCards(METHOD, t.steps)}
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Un mètode',
      steps: {
        field: { title: 'Camp', summary: 'Què passa, i a qui: CrUX o el nostre RUM, al p75.' },
        trace: { title: 'Una traça', summary: 'DevTools explica una càrrega o un clic, fins a la funció i el script.' },
        perfetto: { title: 'Perfetto', summary: 'Quan la pregunta és de molts: tots els clics, tots els orígens.' },
        platform: { title: 'La plataforma', summary: 'La millora, amb el que el navegador ja sap fer, i Baseline per decidir quan.' },
        back: { title: 'Camp, una altra vegada', summary: 'Només les dades de camp confirmen la millora.' },
      },
      takeaway: 'Del camp al camp, amb el laboratori al mig.',
      notes: [
        "Per acabar, el que hem fet durant la xerrada, com a mètode. Comencem pel camp: les dades d'usuaris reals ens diuen què passa i a qui. CrUX, si el lloc té prou visites, o la nostra pròpia mesura, sempre al percentil 75.",
        "Després, una traça. DevTools ens explica una càrrega o un clic concret i ens porta fins a la funció i l'script que fan la feina.",
        "Quan la pregunta deixa de ser d'un clic i passa a ser de molts, de tots els clics de la sessió o de tots els orígens que bloquegen, obrim la mateixa traça a Perfetto i li fem preguntes amb SQL.",
        "La millora la busquem primer a la plataforma: el que el navegador ja sap fer, sense llibreries. I Baseline ens diu quan ho podem fer servir i quan necessitem un pla B.",
        "I tornem al camp. El laboratori ens ajuda a entendre i a provar, però només les dades de camp confirmen que usuaris i usuàries ho noten. A CrUX, el canvi hi entra a poc a poc: fins a 28 dies perquè hi pesi del tot. CrUX Vis ens en deixa veure la tendència setmana a setmana.",
      ],
    },
    es: {
      title: 'Un método',
      steps: {
        field: { title: 'Campo', summary: 'Qué pasa, y a quién: CrUX o nuestro RUM, en el p75.' },
        trace: { title: 'Una traza', summary: 'DevTools explica una carga o un clic, hasta la función y el script.' },
        perfetto: { title: 'Perfetto', summary: 'Cuando la pregunta es de muchos: todos los clics, todos los orígenes.' },
        platform: { title: 'La plataforma', summary: 'La mejora, con lo que el navegador ya sabe hacer, y Baseline para decidir cuándo.' },
        back: { title: 'Campo, otra vez', summary: 'Solo los datos de campo confirman la mejora.' },
      },
      takeaway: 'Del campo al campo, con el laboratorio en medio.',
      notes: [
        'Para acabar, lo que hemos hecho durante la charla, como método. Empezamos por el campo: los datos de usuarios y usuarias reales nos dicen qué pasa y a quién. CrUX, si el sitio tiene suficientes visitas, o nuestra propia medición, siempre en el percentil 75.',
        'Después, una traza. DevTools nos explica una carga o un clic concreto y nos lleva hasta la función y el script que hacen el trabajo.',
        'Cuando la pregunta deja de ser de un clic y pasa a ser de muchos, de todos los clics de la sesión o de todos los orígenes que bloquean, abrimos la misma traza en Perfetto y le hacemos preguntas con SQL.',
        'La mejora la buscamos primero en la plataforma: lo que el navegador ya sabe hacer, sin librerías. Y Baseline nos dice cuándo lo podemos usar y cuándo necesitamos un plan B.',
        'Y volvemos al campo. El laboratorio nos ayuda a entender y a probar, pero solo los datos de campo confirman que usuarios y usuarias lo notan. En CrUX, el cambio entra poco a poco: hasta 28 días para que pese del todo. CrUX Vis nos deja ver la tendencia semana a semana.',
      ],
    },
    en: {
      title: 'A method',
      steps: {
        field: { title: 'Field', summary: 'What happens, and to whom: CrUX or our own RUM, at p75.' },
        trace: { title: 'A trace', summary: 'DevTools explains one load or one click, down to the function and the script.' },
        perfetto: { title: 'Perfetto', summary: 'When the question is about many: every click, every origin.' },
        platform: { title: 'The platform', summary: 'The fix, with what the browser already does, and Baseline to decide when.' },
        back: { title: 'Field, again', summary: 'Only field data confirms the improvement.' },
      },
      takeaway: 'From field to field, with the lab in between.',
      notes: [
        'To finish, what we did during the talk, as a method. We start with the field: data from real visitors tells us what happens and to whom. CrUX, if the site has enough traffic, or our own measurement, always at the 75th percentile.',
        'Then, a trace. DevTools explains one specific load or click and takes us down to the function and the script doing the work.',
        'When the question is no longer about one click but about many, every click in the session or every origin that blocks, we open the same trace in Perfetto and ask it questions with SQL.',
        'We look for the fix in the platform first: what the browser already knows how to do, without libraries. And Baseline tells us when we can use it and when we need a fallback.',
        'And we go back to the field. The lab helps us understand and test, but only field data confirms that visitors notice the change. In CrUX, the change comes in gradually: up to 28 days until it counts in full. CrUX Vis shows us the trend week by week.',
      ],
    },
  },
};

const QUESTIONS = ['problem', 'baseline', 'replaces', 'measure'];

export const adoption = {
  id: 'adoption',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    ${stepCards(QUESTIONS, t.questions)}
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: "Abans d'adoptar una API",
      questions: {
        problem: { title: 'Quin problema resol?', summary: "I ho diuen les dades de camp, no l'última novetat." },
        baseline: { title: 'Quin estat Baseline té?', summary: 'Widely, endavant; Newly, mirem el nostre públic; limitada, amb un pla B.' },
        replaces: { title: 'Substitueix codi?', summary: 'Menys JavaScript al camí del clic i de la càrrega, i menys dependències.' },
        measure: { title: 'Puc mesurar-ne l\'efecte?', summary: "Abans i després, al laboratori i al camp; també si la proposa un agent." },
      },
      takeaway: 'La plataforma no para de canviar; les preguntes, no.',
      notes: [
        "I uns criteris per decidir què adoptar. Primer: quin problema resol? Ha de ser un problema que vegem a les dades de camp, no l'última novetat que hem llegit.",
        "Segon: quin estat Baseline té? Si és Widely available, endavant. Si és Newly available, mirem quins navegadors fa servir el nostre públic. I si té disponibilitat limitada, com scheduler.yield(), la fem servir com a millora progressiva, amb un pla B.",
        "Tercer: substitueix codi? Les millors APIs que hem vist treuen JavaScript del camí crític: un menú que ja no cal construir, un iframe que el navegador sap esperar. Menys codi és menys feina per al fil principal i menys dependències per mantenir.",
        "I quart: en puc mesurar l'efecte? Abans i després, al laboratori i al camp. També, i sobretot, quan el canvi el proposa un agent de codi: la mesura és la que decideix, no la confiança.",
        "La plataforma no para de canviar; aquestes preguntes, no.",
      ],
    },
    es: {
      title: 'Antes de adoptar una API',
      questions: {
        problem: { title: '¿Qué problema resuelve?', summary: 'Y lo dicen los datos de campo, no la última novedad.' },
        baseline: { title: '¿Qué estado Baseline tiene?', summary: 'Widely, adelante; Newly, miramos nuestro público; limitada, con un plan B.' },
        replaces: { title: '¿Sustituye código?', summary: 'Menos JavaScript en el camino del clic y de la carga, y menos dependencias.' },
        measure: { title: '¿Puedo medir su efecto?', summary: 'Antes y después, en el laboratorio y en el campo; también si la propone un agente.' },
      },
      takeaway: 'La plataforma no para de cambiar; las preguntas, no.',
      notes: [
        'Y unos criterios para decidir qué adoptar. Primero: ¿qué problema resuelve? Tiene que ser un problema que veamos en los datos de campo, no la última novedad que hemos leído.',
        'Segundo: ¿qué estado Baseline tiene? Si es Widely available, adelante. Si es Newly available, miramos qué navegadores usa nuestro público. Y si tiene disponibilidad limitada, como scheduler.yield(), la usamos como mejora progresiva, con un plan B.',
        'Tercero: ¿sustituye código? Las mejores APIs que hemos visto quitan JavaScript del camino crítico: un menú que ya no hace falta construir, un iframe que el navegador sabe esperar. Menos código es menos trabajo para el hilo principal y menos dependencias que mantener.',
        'Y cuarto: ¿puedo medir su efecto? Antes y después, en el laboratorio y en el campo. También, y sobre todo, cuando el cambio lo propone un agente de código: la medición es la que decide, no la confianza.',
        'La plataforma no para de cambiar; estas preguntas, no.',
      ],
    },
    en: {
      title: 'Before adopting an API',
      questions: {
        problem: { title: 'What problem does it solve?', summary: 'The field data says so, not the latest trend.' },
        baseline: { title: 'What is its Baseline status?', summary: 'Widely, go ahead; Newly, check our audience; limited, with a fallback.' },
        replaces: { title: 'Does it replace code?', summary: 'Less JavaScript on the path of the click and the load, and fewer dependencies.' },
        measure: { title: 'Can I measure its effect?', summary: 'Before and after, in the lab and in the field; also when an agent proposes it.' },
      },
      takeaway: 'The platform keeps changing; the questions do not.',
      notes: [
        'And some criteria to decide what to adopt. First: what problem does it solve? It has to be a problem we see in the field data, not the latest new thing we read about.',
        'Second: what is its Baseline status? If it is Widely available, go ahead. If it is Newly available, we check which browsers our audience uses. And if it has limited availability, like scheduler.yield(), we use it as progressive enhancement, with a fallback.',
        'Third: does it replace code? The best APIs we have seen take JavaScript off the critical path: a menu we no longer need to build, an iframe the browser knows how to wait for. Less code means less work for the main thread and fewer dependencies to maintain.',
        'And fourth: can I measure its effect? Before and after, in the lab and in the field. Also, and above all, when a coding agent proposes the change: the measurement decides, not trust.',
        'The platform keeps changing; these questions do not.',
      ],
    },
  },
};

const REPO_URL = 'https://github.com/nucliweb/extreme-web-performance';

export const thanks = {
  id: 'thanks',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <div class="thanks">
      <div class="thanks-links">
        <p class="lead">${t.lead}</p>
        <ul class="thanks-list">
          <li><span class="phase-name">${t.slides}</span> <a href="${DEFAULT_SITE_URL}">${DEFAULT_SITE_URL.replace(/^https:\/\//, '')}</a></li>
          <li><span class="phase-name">${t.code}</span> <a href="${REPO_URL}">${REPO_URL.replace(/^https:\/\//, '')}</a></li>
          <li><span class="phase-name">${t.contact}</span> <a href="https://joanleon.dev">joanleon.dev</a></li>
        </ul>
      </div>
      <img class="qr" src="../assets/qr-deck.svg" width="280" height="280" alt="${t.qrAlt} ${DEFAULT_SITE_URL}">
    </div>
    <p class="takeaway">${t.questions}</p>
  `,
  text: {
    ca: {
      title: 'Gràcies',
      lead: 'Les diapositives, les notes, les traces i les demos són obertes.',
      slides: 'Diapositives',
      code: 'Codi',
      contact: 'On trobar-me',
      qrAlt: 'Codi QR que porta a les diapositives:',
      questions: 'Preguntes?',
      notes: [
        "Moltes gràcies. Tot el que heu vist és obert: les diapositives, amb aquestes mateixes notes, les traces anotades i les demos. El codi QR porta a les diapositives, i el repositori té el codi i les traces.",
        "I ara, si voleu, preguntes.",
      ],
    },
    es: {
      title: 'Gracias',
      lead: 'Las diapositivas, las notas, las trazas y las demos son abiertas.',
      slides: 'Diapositivas',
      code: 'Código',
      contact: 'Dónde encontrarme',
      qrAlt: 'Código QR que lleva a las diapositivas:',
      questions: '¿Preguntas?',
      notes: [
        'Muchas gracias. Todo lo que habéis visto es abierto: las diapositivas, con estas mismas notas, las trazas anotadas y las demos. El código QR lleva a las diapositivas, y el repositorio tiene el código y las trazas.',
        'Y ahora, si queréis, preguntas.',
      ],
    },
    en: {
      title: 'Thank you',
      lead: 'The slides, the notes, the traces and the demos are open.',
      slides: 'Slides',
      code: 'Code',
      contact: 'Where to find me',
      qrAlt: 'QR code that leads to the slides:',
      questions: 'Questions?',
      notes: [
        'Thank you very much. Everything you have seen is open: the slides, with these same notes, the annotated traces and the demos. The QR code leads to the slides, and the repository has the code and the traces.',
        'And now, if you like, questions.',
      ],
    },
  },
};
