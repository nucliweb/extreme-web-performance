import { html } from '../html.js';
import { stepCards } from './closing.js';

// One more thing, before the thanks: how to debug a real Android phone over
// USB, after a whole talk of emulated phones. The steps and the screenshot
// were checked on a Pixel 8a with Android 17 and Chrome 159 (17 December
// 2026), whose system is in English, so the menus keep their English names.
// The adb server and chrome://inspect compete for the USB connection.

export const oneMoreThing = {
  id: 'one-more-thing',
  section: 'closing',
  kind: 'statement',
  render: ({ t }) => html`
    <h2 class="statement-title" lang="en">${t.title}</h2>
  `,
  text: {
    ca: {
      title: 'One more thing…',
      notes: [
        "Una cosa més abans d'acabar. Durant tota la xerrada hem mesurat amb un mòbil emulat: la CPU quatre vegades més lenta i una xarxa 4G lenta, des del portàtil. És ràpid i reproduïble, però és una aproximació. Les dades de camp surten de mòbils de veritat, i connectar-ne un al portàtil per depurar-lo és més fàcil del que sembla.",
      ],
    },
    es: {
      title: 'One more thing…',
      notes: [
        'Una cosa más antes de acabar. Durante toda la charla hemos medido con un móvil emulado: la CPU cuatro veces más lenta y una red 4G lenta, desde el portátil. Es rápido y reproducible, pero es una aproximación. Los datos de campo salen de móviles de verdad, y conectar uno al portátil para depurarlo es más fácil de lo que parece.',
      ],
    },
    en: {
      title: 'One more thing…',
      notes: [
        'One more thing before I finish. Throughout the talk we measured with an emulated phone: the CPU four times slower and a Slow 4G network, from the laptop. It is fast and reproducible, but it is an approximation. Field data comes from real phones, and connecting one to the laptop to debug it is easier than it looks.',
      ],
    },
  },
};

const USB_STEPS = ['options', 'usb', 'allow', 'inspect'];

export const androidUsb = {
  id: 'android-usb',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <div class="phone-layout">
      <figure class="phone-figure">
        <picture>
          <source type="image/avif" srcset="../assets/android-usb-debugging.avif">
          <img class="phone-shot" src="../assets/android-usb-debugging.webp" width="1080" height="1170" loading="lazy" decoding="async" alt="${t.alt}">
        </picture>
        <figcaption>${t.caption}</figcaption>
      </figure>
      <div class="phone-steps">
        ${stepCards(USB_STEPS, t.steps)}
        <p class="patient-status">${t.tipBefore} <code>adb devices</code> ${t.tipAfter}</p>
      </div>
    </div>
  `,
  text: {
    ca: {
      title: 'Un Android de veritat, per USB',
      alt: "Pantalla Developer options d'un Pixel 8a amb Android 17, en mode fosc. L'interruptor «Use developer options» està activat. A l'apartat Debugging, «USB debugging», amb el text «Debug mode when USB is connected», està activat; a sota, «Wireless debugging» està desactivat, i després hi ha «Revoke adb debugging authorisations».",
      caption: 'Pixel 8a amb Android 17: Settings › System › Developer options.',
      steps: {
        options: { title: 'Opcions per a desenvolupadors', summary: 'Settings › About phone: prem set vegades «Build number».' },
        usb: { title: 'Depuració per USB', summary: 'Settings › System › Developer options: activa «USB debugging».' },
        allow: { title: 'Connecta i autoritza', summary: 'Amb el cable, el mòbil pregunta «Allow USB debugging?» per a aquest ordinador.' },
        inspect: { title: 'chrome://inspect', summary: "Al Chrome de l'ordinador surt el mòbil amb les seves pestanyes; «inspect» obre les DevTools." },
      },
      tipBefore: "Si Chrome es queda a «Pending authentication», desmarqueu «Discover USB devices» i executeu",
      tipAfter: "amb el mòbil connectat: el telèfon demana permís, i Chrome el veu a través d'adb. Sense cable també es pot, amb «Wireless debugging», però per a una demo, millor el cable.",
      notes: [
        "Quatre passos, comprovats amb el Pixel 8a que porto, amb Android 17; el sistema està en anglès, i per això els menús surten en anglès. Primer, activar les opcions per a desenvolupadors: a la informació del telèfon, es prem set vegades el número de compilació. Sembla un truc, però fa anys que és així.",
        "Segon, a les opcions per a desenvolupadors, activar la depuració per USB. Al mateix menú hi ha la depuració sense fil, per si no tenim cable.",
        "Tercer, connectar el cable. El primer cop, el mòbil pregunta si permetem la depuració des d'aquest ordinador, amb l'empremta de la clau de l'ordinador. Acceptem, i si volem, que ho recordi.",
        "I quart, al Chrome de l'ordinador, chrome://inspect. Hi surt el mòbil, amb les pestanyes obertes del seu Chrome. El botó inspect obre unes DevTools connectades a aquella pestanya: el panell Performance grava amb la CPU i la xarxa del mòbil, sense emular res. Ho veiem en directe.",
        "Un detall que fa perdre temps: Chrome i l'eina adb no poden fer servir l'USB alhora. Si teniu adb en marxa, per exemple la d'Android Studio, Chrome no veu el mòbil, i adb kill-server ho resol. I al revés: si Chrome es queda a «Pending authentication» i el mòbil no pregunta res, desmarqueu «Discover USB devices» i connecteu-lo amb adb devices. El mòbil demana permís, i Chrome el veu a través d'adb. Em va passar preparant aquesta xerrada. I un consell: per a una demo, el cable, i el mòbil autoritzat abans de pujar a l'escenari. La depuració sense fil necessita que el mòbil i l'ordinador es vegin a la mateixa xarxa, i a la wifi d'un congrés sovint no és així.",
      ],
    },
    es: {
      title: 'Un Android de verdad, por USB',
      alt: 'Pantalla Developer options de un Pixel 8a con Android 17, en modo oscuro. El interruptor «Use developer options» está activado. En el apartado Debugging, «USB debugging», con el texto «Debug mode when USB is connected», está activado; debajo, «Wireless debugging» está desactivado, y después aparece «Revoke adb debugging authorisations».',
      caption: 'Pixel 8a con Android 17: Settings › System › Developer options.',
      steps: {
        options: { title: 'Opciones para desarrolladores', summary: 'Settings › About phone: pulsa siete veces «Build number».' },
        usb: { title: 'Depuración por USB', summary: 'Settings › System › Developer options: activa «USB debugging».' },
        allow: { title: 'Conecta y autoriza', summary: 'Con el cable, el móvil pregunta «Allow USB debugging?» para este ordenador.' },
        inspect: { title: 'chrome://inspect', summary: 'En el Chrome del ordenador aparece el móvil con sus pestañas; «inspect» abre las DevTools.' },
      },
      tipBefore: 'Si Chrome se queda en «Pending authentication», desmarcad «Discover USB devices» y ejecutad',
      tipAfter: 'con el móvil conectado: el teléfono pide permiso, y Chrome lo ve a través de adb. Sin cable también se puede, con «Wireless debugging», pero para una demo, mejor el cable.',
      notes: [
        'Cuatro pasos, comprobados con el Pixel 8a que llevo, con Android 17; el sistema está en inglés, y por eso los menús salen en inglés. Primero, activar las opciones para desarrolladores: en la información del teléfono, se pulsa siete veces el número de compilación. Parece un truco, pero hace años que es así.',
        'Segundo, en las opciones para desarrolladores, activar la depuración por USB. En el mismo menú está la depuración inalámbrica, por si no tenemos cable.',
        'Tercero, conectar el cable. La primera vez, el móvil pregunta si permitimos la depuración desde este ordenador, con la huella de la clave del ordenador. Aceptamos y, si queremos, que lo recuerde.',
        'Y cuarto, en el Chrome del ordenador, chrome://inspect. Aparece el móvil, con las pestañas abiertas de su Chrome. El botón inspect abre unas DevTools conectadas a esa pestaña: el panel Performance graba con la CPU y la red del móvil, sin emular nada. Lo vemos en directo.',
        'Un detalle que hace perder tiempo: Chrome y la herramienta adb no pueden usar el USB a la vez. Si tenéis adb en marcha, por ejemplo la de Android Studio, Chrome no ve el móvil, y adb kill-server lo resuelve. Y al revés: si Chrome se queda en «Pending authentication» y el móvil no pregunta nada, desmarcad «Discover USB devices» y conectadlo con adb devices. El móvil pide permiso, y Chrome lo ve a través de adb. Me pasó preparando esta charla. Y un consejo: para una demo, el cable, y el móvil autorizado antes de subir al escenario. La depuración inalámbrica necesita que el móvil y el ordenador se vean en la misma red, y en la wifi de un congreso a menudo no es así.',
      ],
    },
    en: {
      title: 'A real Android phone, over USB',
      alt: 'Developer options screen of a Pixel 8a with Android 17, in dark mode. The “Use developer options” switch is on. Under Debugging, “USB debugging”, with the text “Debug mode when USB is connected”, is on; below it, “Wireless debugging” is off, followed by “Revoke adb debugging authorisations”.',
      caption: 'Pixel 8a with Android 17: Settings › System › Developer options.',
      steps: {
        options: { title: 'Developer options', summary: 'Settings › About phone: press “Build number” seven times.' },
        usb: { title: 'USB debugging', summary: 'Settings › System › Developer options: turn on “USB debugging”.' },
        allow: { title: 'Connect and allow', summary: 'With the cable plugged in, the phone asks “Allow USB debugging?” for this computer.' },
        inspect: { title: 'chrome://inspect', summary: 'Chrome on the computer lists the phone and its tabs; “inspect” opens DevTools.' },
      },
      tipBefore: 'If Chrome stays at “Pending authentication”, uncheck “Discover USB devices” and run',
      tipAfter: 'with the phone connected: the phone asks for permission, and Chrome sees it through adb. It also works without a cable, with “Wireless debugging”, but for a demo, the cable is better.',
      notes: [
        'Four steps, checked with the Pixel 8a I carry, running Android 17; the system is in English, which is why the menus are in English. First, turn on developer options: in the phone information, press the build number seven times. It looks like a trick, but it has worked this way for years.',
        'Second, in developer options, turn on USB debugging. The same menu has wireless debugging, in case we have no cable.',
        'Third, plug in the cable. The first time, the phone asks whether we allow debugging from this computer, and shows the fingerprint of the computer key. We accept and, if we want, let it remember the choice.',
        'And fourth, in Chrome on the computer, open chrome://inspect. The phone shows up, with the open tabs of its Chrome. The inspect button opens DevTools connected to that tab: the Performance panel records with the CPU and the network of the phone, with nothing emulated. We see it live.',
        'One detail that costs time: Chrome and the adb tool cannot use USB at the same time. If adb is running, for example the one from Android Studio, Chrome does not see the phone, and adb kill-server fixes it. And the other way around: if Chrome stays at “Pending authentication” and the phone asks nothing, uncheck “Discover USB devices” and connect it with adb devices. The phone asks for permission, and Chrome sees it through adb. It happened to me while preparing this talk. And one tip: for a demo, use the cable, and authorize the phone before going on stage. Wireless debugging needs the phone and the computer to see each other on the same network, and on conference Wi-Fi that is often not the case.',
      ],
    },
  },
};

const REASONS = ['cpu', 'processes', 'input', 'tools'];

export const androidWhy = {
  id: 'android-why',
  section: 'closing',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    ${stepCards(REASONS, t.reasons)}
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Per què un mòbil de veritat',
      reasons: {
        cpu: { title: 'La CPU de veritat', summary: "No la del portàtil alentida quatre vegades: el processador i la memòria del mòbil, que va més lent quan s'escalfa." },
        processes: { title: "Els processos d'Android", summary: 'Els iframes d\'altres llocs poden compartir procés amb la pàgina, com a Baleària.' },
        input: { title: 'Les interaccions i la xarxa', summary: 'Clics, scroll i teclat del mòbil, i la seva connexió real, wifi o dades mòbils.' },
        tools: { title: 'Les mateixes eines', summary: 'El panell Performance per a una traça, i Perfetto per gravar tot el sistema.' },
      },
      takeaway: "L'emulació és per anar de pressa; el mòbil, per confirmar-ho.",
      notes: [
        "Per què val la pena? Perquè l'emulació és una aproximació. Alentir quatre vegades la CPU del portàtil no la converteix en el processador d'un mòbil, que té menys memòria, va més lent quan s'escalfa i comparteix la CPU amb altres aplicacions. Un exemple real, gravat al meu Pixel el dia abans d'aquesta xerrada: a la portada de Baleària, una eina de proves A/B canvia el logo per un de Nadal de 7.068 per 2.646 píxels, que es mostra en un espai de 312 per 117. El mòbil triga més de 100 mil·lisegons a descodificar-lo cada vegada que el pinta per primer cop: durant la càrrega, i en tancar el bàner de reserva, on la resposta al clic no es pinta fins que acaba. Com es podria millorar? Exportar el logo a la mida que es mostra, o en SVG.",
        "Perquè Android aïlla els llocs d'una altra manera: en un mòbil, els iframes d'altres llocs sovint comparteixen procés amb la pàgina. Ho he comprovat gravant la portada de Baleària al meu Pixel: YouTube, Trustpilot i Contentsquare s'executen al mateix fil principal que la pàgina. A Chrome d'escriptori, cada un aniria al seu procés.",
        "Perquè les interaccions i la xarxa són les reals: els clics, l'scroll i el teclat del mòbil, i la seva connexió, la wifi o les dades mòbils, amb una latència que varia amb la cobertura. La xarxa emulada de DevTools només afegeix un retard i un límit d'amplada de banda; com explicava Jacob Groß, ni tan sols respecta les prioritats d'HTTP/2.",
        "I perquè no cal aprendre res de nou: és el mateix panell Performance, i si volem anar més avall, Perfetto pot gravar tot el sistema del mòbil des del navegador, per WebUSB. Un consell: feu-ho amb un mòbil semblant al de qui navega pels vostres webs; un Pixel 8a és més ràpid que molts dels mòbils que surten a les dades de camp.",
        "L'emulació és per anar de pressa; el mòbil, per confirmar-ho. I, al final, qui decideix són les dades de camp.",
      ],
    },
    es: {
      title: 'Por qué un móvil de verdad',
      reasons: {
        cpu: { title: 'La CPU de verdad', summary: 'No la del portátil ralentizada cuatro veces: el procesador y la memoria del móvil, que va más lento cuando se calienta.' },
        processes: { title: 'Los procesos de Android', summary: 'Los iframes de otros sitios pueden compartir proceso con la página, como en Baleària.' },
        input: { title: 'Las interacciones y la red', summary: 'Clics, scroll y teclado del móvil, y su conexión real, wifi o datos móviles.' },
        tools: { title: 'Las mismas herramientas', summary: 'El panel Performance para una traza, y Perfetto para grabar todo el sistema.' },
      },
      takeaway: 'La emulación es para ir rápido; el móvil, para confirmarlo.',
      notes: [
        '¿Por qué vale la pena? Porque la emulación es una aproximación. Ralentizar cuatro veces la CPU del portátil no la convierte en el procesador de un móvil, que tiene menos memoria, va más lento cuando se calienta y comparte la CPU con otras aplicaciones. Un ejemplo real, grabado en mi Pixel el día antes de esta charla: en la portada de Baleària, una herramienta de pruebas A/B cambia el logo por uno de Navidad de 7.068 por 2.646 píxeles, que se muestra en un espacio de 312 por 117. El móvil tarda más de 100 milisegundos en decodificarlo cada vez que lo pinta por primera vez: durante la carga, y al cerrar el banner de reserva, donde la respuesta al clic no se pinta hasta que acaba. ¿Cómo se podría mejorar? Exportando el logo al tamaño en que se muestra, o en SVG.',
        'Porque Android aísla los sitios de otra manera: en un móvil, los iframes de otros sitios a menudo comparten proceso con la página. Lo he comprobado grabando la portada de Baleària en mi Pixel: YouTube, Trustpilot y Contentsquare se ejecutan en el mismo hilo principal que la página. En Chrome de escritorio, cada uno iría a su propio proceso.',
        'Porque las interacciones y la red son las reales: los clics, el scroll y el teclado del móvil, y su conexión, la wifi o los datos móviles, con una latencia que varía con la cobertura. La red emulada de DevTools solo añade un retraso y un límite de ancho de banda; como explicaba Jacob Groß, ni siquiera respeta las prioridades de HTTP/2.',
        'Y porque no hace falta aprender nada nuevo: es el mismo panel Performance, y si queremos ir más abajo, Perfetto puede grabar todo el sistema del móvil desde el navegador, por WebUSB. Un consejo: hacedlo con un móvil parecido al de quien navega por vuestras webs; un Pixel 8a es más rápido que muchos de los móviles que aparecen en los datos de campo.',
        'La emulación es para ir rápido; el móvil, para confirmarlo. Y, al final, lo que decide son los datos de campo.',
      ],
    },
    en: {
      title: 'Why a real phone',
      reasons: {
        cpu: { title: 'The real CPU', summary: 'Not the laptop CPU slowed down four times: the processor and memory of the phone, which gets slower as it heats up.' },
        processes: { title: 'Android processes', summary: 'Iframes from other sites can share a process with the page, as on Baleària.' },
        input: { title: 'Interactions and network', summary: 'Clicks, scrolling and keyboard on the phone, and its real connection, Wi-Fi or mobile data.' },
        tools: { title: 'The same tools', summary: 'The Performance panel for one trace, and Perfetto to record the whole system.' },
      },
      takeaway: 'Emulation is for going fast; the phone is for confirming.',
      notes: [
        'Why is it worth it? Because emulation is an approximation. Slowing down the laptop CPU four times does not turn it into the processor of a phone, which has less memory, gets slower as it heats up and shares the CPU with other apps. A real example, recorded on my Pixel the day before this talk: on the Baleària home page, an A/B testing tool swaps the logo for a Christmas one of 7,068 by 2,646 pixels, displayed in a 312 by 117 space. The phone takes more than 100 milliseconds to decode it each time it paints it for the first time: during the load, and when the booking banner is closed, where the response to the click is not painted until decoding ends. How could it improve? By exporting the logo at the size it is displayed, or as SVG.',
        'Because Android isolates sites differently: on a phone, iframes from other sites often share a process with the page. I checked it by recording the Baleària home page on my Pixel: YouTube, Trustpilot and Contentsquare run on the same main thread as the page. In desktop Chrome, each one would get its own process.',
        'Because the interactions and the network are the real ones: the clicks, scrolling and keyboard of the phone, and its connection, Wi-Fi or mobile data, with a latency that changes with coverage. The emulated network in DevTools only adds a delay and a bandwidth limit; as Jacob Groß explained, it does not even respect HTTP/2 priorities.',
        'And because there is nothing new to learn: it is the same Performance panel, and if we want to go deeper, Perfetto can record the whole system of the phone from the browser, over WebUSB. One tip: do it with a phone similar to the ones people browsing our sites use; a Pixel 8a is faster than many of the phones that show up in the field data.',
        'Emulation is for going fast; the phone is for confirming. And in the end, field data decides.',
      ],
    },
  },
};
