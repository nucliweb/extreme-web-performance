import { html } from '../html.js';
import { highlightHtml, highlightCss } from '../highlight.js';

// The main menu of trasmed.com, the slowest tap of the Extrem block, as a
// patient of INP. What we find: the tap and the code of the site inside it
// (the annotated trace of trace-interaction), and what that code does,
// checked on the live page (Playwright, iPhone 14 Pro, 16 December 2026): a
// modal dialog (role="dialog", aria-modal="true", focus inside, Escape
// closes) that is built on the tap, 92 new elements, and removed on close.
// How it could improve: the menu in the HTML as a <dialog>, and each thing the
// component does done by the platform. Baseline statuses from web-features.
const TAP_MS = 171;
const SITE_CODE_MS = 80;
const ELEMENTS_BUILT = 92;

const PIECES = [
  { id: 'open', platform: 'command="show-modal"', status: 'newly' },
  { id: 'modal', platform: '<dialog> + showModal()', status: 'widely' },
  { id: 'scroll', platform: ':has(dialog[open])', status: 'widely' },
  { id: 'animate', platform: '@starting-style', status: 'newly' },
];

export default {
  id: 'menu-dialog',
  section: 'modern',
  render: ({ t }) => {
    const facts = [
      { name: t.facts.tap, value: `${TAP_MS} ms` },
      { name: t.facts.code, value: `${SITE_CODE_MS} ms`, main: true },
      { name: t.facts.built, value: String(ELEMENTS_BUILT) },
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
          <p>${t.alreadyAccessible}</p>
        </div>
        <div class="patient-fix" data-step="1">
          <h3>${t.fixTitle}</h3>
          <p class="frame-summary">${t.fixSummary}</p>
          <pre class="code-block"><code>${highlightHtml(t.code.html)}</code></pre>
          <pre class="code-block"><code>${highlightCss(t.code.css)}</code></pre>
          <table class="fix-table">
            <caption class="visually-hidden">${t.table.caption}</caption>
            <thead>
              <tr><th scope="col">${t.table.need}</th><th scope="col">${t.table.platform}</th><th scope="col">Baseline</th></tr>
            </thead>
            <tbody>
              ${PIECES.map((piece) => html`
              <tr>
                <th scope="row">${t.needs[piece.id]}</th>
                <td><code>${piece.platform}</code></td>
                <td class="baseline-status" data-status="${piece.status}" lang="en"><span class="ic ic-ok" aria-hidden="true"></span>${t.statuses[piece.status]}</td>
              </tr>`)}
            </tbody>
          </table>
        </div>
      </div>
      <p class="takeaway">${t.takeaway}</p>
    `;
  },
  text: {
    ca: {
      title: 'INP: un menú que no cal construir',
      foundTitle: 'Què hi trobem',
      factsLabel: 'El clic al menú principal de trasmed.com, al mòbil',
      facts: {
        tap: 'Del clic al pintat',
        code: 'Codi del web dins del clic',
        built: "Elements que es creen en obrir-lo i s'esborren en tancar-lo",
      },
      alreadyAccessible: 'I ja és accessible: el focus hi entra i Esc el tanca.',
      fixTitle: 'Com podria millorar',
      fixSummary: "El menú, a l'HTML des del principi: en fer clic, el navegador només l'obre.",
      code: {
        html: `<button commandfor="menu" command="show-modal">Menú</button>
<dialog id="menu" aria-label="Menú principal">
  <button commandfor="menu" command="close">Tanca</button>
  <nav>…</nav>
</dialog>`,
        css: 'html:has(#menu[open]) { overflow: hidden; }',
      },
      table: {
        caption: 'El que fa el component del menú i la peça de la plataforma que ho fa, amb el seu estat Baseline',
        need: 'El que fa el menú',
        platform: 'La plataforma',
      },
      needs: {
        open: "S'obre des del botó",
        modal: 'Modal: focus a dins, la resta inert, Esc el tanca',
        scroll: 'La pàgina del darrere no fa scroll',
        animate: "Anima l'entrada",
      },
      statuses: { newly: 'Newly', widely: 'Widely' },
      takeaway: 'El que fa el component, la plataforma ja ho sap fer: el nostre codi surt del clic.',
      notes: [
        "Tornem al clic al menú de Trasmed, el més lent de la sessió: 171 mil·lisegons del clic al pintat, i 80 eren codi del mateix web. Hem mirat què fa aquest codi al web real, amb un mòbil emulat. El menú està ben fet: és un diàleg modal, el focus hi entra i la tecla Esc el tanca. Però no és a la pàgina: es construeix en el moment del clic, amb 92 elements nous, i s'esborra en tancar-lo. Cada vegada que l'obrim, el component de JavaScript torna a fer tota la feina dins del clic.",
        "Com podria millorar? Que el menú sigui a l'HTML des del principi, dins d'un element dialog. En fer clic al botó, el navegador només l'ha d'obrir: no hi ha cap element nou per crear ni cap component per muntar.",
        "I tot el que fa el component, la plataforma ja ho sap fer. showModal obre el diàleg com a modal: el focus hi entra, la resta de la pàgina queda inert, Esc el tanca i, en tancar-lo, el focus torna al botó. És Baseline Widely available. Si el menú no fos modal, per exemple un desplegable, l'equivalent seria l'atribut popover, que és Baseline Newly available.",
        "Per obrir-lo sense JavaScript hi ha els Invoker Commands: els atributs commandfor i command del botó. Són Baseline Newly available des del desembre de 2025, i el pla B és una línia de JavaScript que cridi showModal. Aquesta mateixa presentació els fa servir per obrir la consulta SQL de Perfetto.",
        "Per no deixar fer scroll a la pàgina del darrere n'hi ha prou amb una regla de CSS amb :has(). I per animar l'entrada, @starting-style, sense cap llibreria.",
        "No us donaré una xifra de millora d'aquest menú, perquè no és el nostre codi. Però a la pàgina de prova que hem preparat, al final del bloc, farem aquest canvi i el mesurarem.",
      ],
    },
    es: {
      title: 'INP: un menú que no hace falta construir',
      foundTitle: 'Qué encontramos',
      factsLabel: 'El clic en el menú principal de trasmed.com, en el móvil',
      facts: {
        tap: 'Del clic al pintado',
        code: 'Código de la web dentro del clic',
        built: 'Elementos que se crean al abrirlo y se borran al cerrarlo',
      },
      alreadyAccessible: 'Y ya es accesible: el foco entra en él y Esc lo cierra.',
      fixTitle: 'Cómo podría mejorar',
      fixSummary: 'El menú, en el HTML desde el principio: al hacer clic, el navegador solo lo abre.',
      code: {
        html: `<button commandfor="menu" command="show-modal">Menú</button>
<dialog id="menu" aria-label="Menú principal">
  <button commandfor="menu" command="close">Cerrar</button>
  <nav>…</nav>
</dialog>`,
        css: 'html:has(#menu[open]) { overflow: hidden; }',
      },
      table: {
        caption: 'Lo que hace el componente del menú y la pieza de la plataforma que lo hace, con su estado Baseline',
        need: 'Lo que hace el menú',
        platform: 'La plataforma',
      },
      needs: {
        open: 'Se abre desde el botón',
        modal: 'Modal: foco dentro, el resto inerte, Esc lo cierra',
        scroll: 'La página de detrás no hace scroll',
        animate: 'Anima la entrada',
      },
      statuses: { newly: 'Newly', widely: 'Widely' },
      takeaway: 'Lo que hace el componente, la plataforma ya lo sabe hacer: nuestro código sale del clic.',
      notes: [
        'Volvemos al clic en el menú de Trasmed, el más lento de la sesión: 171 milisegundos del clic al pintado, y 80 eran código de la propia web. Hemos mirado qué hace este código en la web real, con un móvil emulado. El menú está bien hecho: es un diálogo modal, el foco entra en él y la tecla Esc lo cierra. Pero no está en la página: se construye en el momento del clic, con 92 elementos nuevos, y se borra al cerrarlo. Cada vez que lo abrimos, el componente de JavaScript vuelve a hacer todo el trabajo dentro del clic.',
        '¿Cómo podría mejorar? Que el menú esté en el HTML desde el principio, dentro de un elemento dialog. Al hacer clic en el botón, el navegador solo tiene que abrirlo: no hay ningún elemento nuevo que crear ni ningún componente que montar.',
        'Y todo lo que hace el componente, la plataforma ya lo sabe hacer. showModal abre el diálogo como modal: el foco entra en él, el resto de la página queda inerte, Esc lo cierra y, al cerrarlo, el foco vuelve al botón. Es Baseline Widely available. Si el menú no fuera modal, por ejemplo un desplegable, el equivalente sería el atributo popover, que es Baseline Newly available.',
        'Para abrirlo sin JavaScript están los Invoker Commands: los atributos commandfor y command del botón. Son Baseline Newly available desde diciembre de 2025, y el plan B es una línea de JavaScript que llame a showModal. Esta misma presentación los usa para abrir la consulta SQL de Perfetto.',
        'Para que la página de detrás no haga scroll basta con una regla de CSS con :has(). Y para animar la entrada, @starting-style, sin ninguna librería.',
        'No os daré una cifra de mejora de este menú, porque no es nuestro código. Pero en la página de prueba que hemos preparado, al final del bloque, haremos este cambio y lo mediremos.',
      ],
    },
    en: {
      title: 'INP: a menu that needs no building',
      foundTitle: 'What we find',
      factsLabel: 'The click on the main menu of trasmed.com, on mobile',
      facts: {
        tap: 'From click to paint',
        code: "Site's own code inside the click",
        built: 'Elements created on open and deleted on close',
      },
      alreadyAccessible: 'And it is already accessible: focus moves into it and Esc closes it.',
      fixTitle: 'How it could improve',
      fixSummary: 'The menu in the HTML from the start: on click, the browser only opens it.',
      code: {
        html: `<button commandfor="menu" command="show-modal">Menu</button>
<dialog id="menu" aria-label="Main menu">
  <button commandfor="menu" command="close">Close</button>
  <nav>…</nav>
</dialog>`,
        css: 'html:has(#menu[open]) { overflow: hidden; }',
      },
      table: {
        caption: 'What the menu component does and the platform piece that does it, with its Baseline status',
        need: 'What the menu does',
        platform: 'The platform',
      },
      needs: {
        open: 'Opens from the button',
        modal: 'Modal: focus inside, the rest inert, Esc closes it',
        scroll: 'The page behind does not scroll',
        animate: 'Animates the entrance',
      },
      statuses: { newly: 'Newly', widely: 'Widely' },
      takeaway: 'The platform already does what the component does: our code moves out of the click.',
      notes: [
        "Back to the click on the Trasmed menu, the slowest of the session: 171 milliseconds from click to paint, and 80 of them were the site's own code. We looked at what that code does on the live site, with an emulated phone. The menu is well built: it is a modal dialog, focus moves into it and the Esc key closes it. But it is not in the page: it is built at the moment of the click, with 92 new elements, and deleted on close. Every time we open it, the JavaScript component does all the work again inside the click.",
        'How could it improve? With the menu in the HTML from the start, inside a dialog element. When someone clicks the button, the browser only has to open it: there are no new elements to create and no component to mount.',
        'And the platform already does everything the component does. showModal opens the dialog as a modal: focus moves into it, the rest of the page becomes inert, Esc closes it and, on close, focus returns to the button. It is Baseline Widely available. If the menu were not modal, a dropdown for example, the equivalent would be the popover attribute, which is Baseline Newly available.',
        'To open it without JavaScript there are Invoker Commands: the commandfor and command attributes of the button. They have been Baseline Newly available since December 2025, and the fallback is one line of JavaScript that calls showModal. This very deck uses them to open the Perfetto SQL query.',
        'To stop the page behind from scrolling, one CSS rule with :has() is enough. And to animate the entrance, @starting-style, with no library.',
        'I will not give you an improvement figure for this menu, because it is not our code. But on the test page we prepared, at the end of the block, we will make this change and measure it.',
      ],
    },
  },
};
