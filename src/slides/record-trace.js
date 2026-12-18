import { html } from '../html.js';

// How we record a trace in the Performance panel of DevTools, so every trace
// of the talk is taken in the same conditions and can be compared.
const STEPS = ['clean', 'device', 'screenshots', 'record', 'save'];

export default {
  id: 'record-trace',
  section: 'extrem',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <ol class="record-steps">
      ${STEPS.map((step) => html`
        <li data-step-name="${step}">
          <h3>${t.steps[step].label}</h3>
          <p>${t.steps[step].text}</p>
        </li>`)}
    </ol>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Com gravem una traça',
      steps: {
        clean: {
          label: 'Una finestra neta',
          text: 'Un perfil de convidat, sense extensions ni altres pestanyes: tot el que hi ha a la traça és de la pàgina.',
        },
        device: {
          label: 'Condicions de mòbil',
          text: 'Dispositiu emulat, CPU 4 vegades més lenta i xarxa 4G lenta, les mateixes a cada traça.',
        },
        screenshots: {
          label: 'Captures de pantalla',
          text: "Activades: lliguen cada moment de la traça amb el que veu qui navega.",
        },
        record: {
          label: 'Què gravem',
          text: "Per a la càrrega, «Record and reload». Per a l'INP, gravem mentre interactuem amb la pàgina.",
        },
        save: {
          label: 'Desar-la',
          text: '«Save trace» la guarda en un fitxer per compartir-la, comparar-la i obrir-la en altres eines.',
        },
      },
      takeaway: "El mateix fitxer s'obre a DevTools, a trace.cafe i a Perfetto.",
      notes: [
        "Una traça és tan bona com les condicions en què la gravem. Faig servir el panell Performance de Chrome DevTools en una finestra de convidat, sense extensions ni altres pestanyes obertes. Si no, la traça recull feina que no és de la pàgina: extensions, altres pestanyes i, de vegades, dades que no volem compartir.",
        "Després, les condicions: emulo un mòbil, alenteixo la CPU quatre vegades i poso la xarxa en 4G lenta. No reprodueix cap persona concreta, però fa visibles els problemes que un portàtil potent amaga. I sobretot són sempre les mateixes, de manera que puc comparar una traça amb una altra.",
        "Activo les captures de pantalla, que lliguen cada moment de la traça amb el que veu qui navega. Per a la càrrega faig servir «Record and reload», que recarrega la pàgina i grava des de l'inici de la navegació. Per a l'INP gravo mentre faig servir la pàgina, com ho faria una persona: sense interaccions no hi ha INP.",
        "I la deso amb «Save trace». És un fitxer que puc compartir, comparar amb una altra traça i obrir en altres eines. El mateix fitxer s'obre al panell Performance, a trace.cafe, que és aquest mateix panell al navegador sense instal·lar res, i a Perfetto, que és on acabarem aquest bloc.",
      ],
    },
    es: {
      title: 'Cómo grabamos una traza',
      steps: {
        clean: {
          label: 'Una ventana limpia',
          text: 'Un perfil de invitado, sin extensiones ni otras pestañas: todo lo que hay en la traza es de la página.',
        },
        device: {
          label: 'Condiciones de móvil',
          text: 'Dispositivo emulado, CPU 4 veces más lenta y red 4G lenta, las mismas en cada traza.',
        },
        screenshots: {
          label: 'Capturas de pantalla',
          text: 'Activadas: relacionan cada momento de la traza con lo que ve quien navega.',
        },
        record: {
          label: 'Qué grabamos',
          text: 'Para la carga, «Record and reload». Para el INP, grabamos mientras interactuamos con la página.',
        },
        save: {
          label: 'Guardarla',
          text: '«Save trace» la guarda en un archivo para compartirla, compararla y abrirla en otras herramientas.',
        },
      },
      takeaway: 'El mismo archivo se abre en DevTools, en trace.cafe y en Perfetto.',
      notes: [
        'Una traza es tan buena como las condiciones en que la grabamos. Uso el panel Performance de Chrome DevTools en una ventana de invitado, sin extensiones ni otras pestañas abiertas. Si no, la traza recoge trabajo que no es de la página: extensiones, otras pestañas y, a veces, datos que no queremos compartir.',
        'Después, las condiciones: emulo un móvil, ralentizo la CPU cuatro veces y pongo la red en 4G lenta. No reproduce a ninguna persona concreta, pero hace visibles los problemas que un portátil potente esconde. Y sobre todo son siempre las mismas, de modo que puedo comparar una traza con otra.',
        'Activo las capturas de pantalla, que relacionan cada momento de la traza con lo que ve quien navega. Para la carga uso «Record and reload», que recarga la página y graba desde el inicio de la navegación. Para el INP grabo mientras uso la página, como lo haría una persona: sin interacciones no hay INP.',
        'Y la guardo con «Save trace». Es un archivo que puedo compartir, comparar con otra traza y abrir en otras herramientas. El mismo archivo se abre en el panel Performance, en trace.cafe, que es este mismo panel en el navegador sin instalar nada, y en Perfetto, que es donde acabaremos este bloque.',
      ],
    },
    en: {
      title: 'How we record a trace',
      steps: {
        clean: {
          label: 'A clean window',
          text: 'A guest profile, with no extensions or other tabs: everything in the trace belongs to the page.',
        },
        device: {
          label: 'Mobile conditions',
          text: 'Emulated device, CPU 4 times slower and a Slow 4G network, the same for every trace.',
        },
        screenshots: {
          label: 'Screenshots',
          text: 'Turned on: they tie each moment of the trace to what visitors see.',
        },
        record: {
          label: 'What we record',
          text: 'For the load, “Record and reload”. For INP, we record while we interact with the page.',
        },
        save: {
          label: 'Save it',
          text: '“Save trace” stores it in a file to share it, compare it and open it in other tools.',
        },
      },
      takeaway: 'The same file opens in DevTools, in trace.cafe and in Perfetto.',
      notes: [
        "A trace is only as good as the conditions we record it in. I use the Performance panel of Chrome DevTools in a guest window, with no extensions or other tabs open. Otherwise the trace picks up work that doesn't belong to the page: extensions, other tabs and sometimes data we don't want to share.",
        "Then the conditions: I emulate a phone, slow the CPU down four times and set the network to Slow 4G. It doesn't reproduce any specific person, but it shows the problems that a powerful laptop hides. And above all they are always the same, so I can compare one trace with another.",
        'I turn on screenshots, which tie each moment of the trace to what visitors see. For the load I use “Record and reload”, which reloads the page and records from the start of the navigation. For INP I record while I use the page, as a person would: without interactions there is no INP.',
        "And I save it with “Save trace”. It's a file I can share, compare with another trace and open in other tools. The same file opens in the Performance panel, in trace.cafe, which is this same panel in the browser with nothing to install, and in Perfetto, which is where we'll end this block.",
      ],
    },
  },
};
