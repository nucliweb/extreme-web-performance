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
  },
};
