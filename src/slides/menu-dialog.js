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
        "Tornem al clic al menú de Trasmed, el més lent de la sessió: 171 mil·lisegons del clic al pintat, i 80 eren codi del mateix web. Hem mirat què fa aquest codi a la web real, amb un mòbil emulat. El menú està ben fet: és un diàleg modal, el focus hi entra i la tecla Esc el tanca. Però no és a la pàgina: es construeix en el moment del clic, amb 92 elements nous, i s'esborra en tancar-lo. Cada vegada que l'obrim, el component de JavaScript torna a fer tota la feina dins del clic.",
        "Com podria millorar? Que el menú sigui a l'HTML des del principi, dins d'un element dialog. En fer clic al botó, el navegador només l'ha d'obrir: no hi ha cap element nou per crear ni cap component per muntar.",
        "I tot el que fa el component, la plataforma ja ho sap fer. showModal obre el diàleg com a modal: el focus hi entra, la resta de la pàgina queda inert, Esc el tanca i, en tancar-lo, el focus torna al botó. És Baseline Widely available. Si el menú no fos modal, per exemple un desplegable, l'equivalent seria l'atribut popover, que és Baseline Newly available.",
        "Per obrir-lo sense JavaScript hi ha els Invoker Commands: els atributs commandfor i command del botó. Són Baseline Newly available des del desembre de 2025, i el pla B és una línia de JavaScript que cridi showModal. Aquesta mateixa presentació els fa servir per obrir la consulta SQL de Perfetto.",
        "Per no deixar fer scroll a la pàgina del darrere n'hi ha prou amb una regla de CSS amb :has(). I per animar l'entrada, @starting-style, sense cap llibreria.",
        "No us donaré una xifra de millora d'aquest menú, perquè no és el nostre codi. Però a la pàgina de prova que hem preparat, al final del bloc, farem aquest canvi i el mesurarem.",
      ],
    },
  },
};
