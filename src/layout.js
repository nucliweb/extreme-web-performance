import { html, raw } from './html.js';
import { plainTitle } from './i18n.js';
import { LANGUAGE_NAMES, PILLARS } from './config.js';
import { ui } from './ui.js';

// One page per language: every slide with its notes, the controls bar, the
// live region for announcements and the help dialog. Without the deck script
// the page is a plain, readable document.

// The notes heading sits one level below the heading of its slide.
const notesHeading = (slide, text) =>
  slide.headingLevel === 1 ? html`<h2 class="notes-heading">${text}</h2>` : html`<h3 class="notes-heading">${text}</h3>`;

const renderSlide = (slide, lang, u) => {
  const t = slide.text[lang];
  const inPillar = PILLARS.includes(slide.section);
  const classes = ['slide', slide.kind && `slide-${slide.kind}`].filter(Boolean).join(' ');
  return html`
      <section class="${classes}" id="${slide.id}" data-section="${slide.section}">
        ${slide.render({ t, lang, locale: u.locale, ui: u })}
        ${inPillar ? html`
        <ol class="pillar-track" aria-label="${u.pillarTrack}">
          ${PILLARS.map((pillar) => html`<li data-pillar="${pillar}"${pillar === slide.section ? html` aria-current="step"` : ''}>${u.pillars[pillar]}</li>`)}
        </ol>` : ''}
        <div class="notes">
          ${notesHeading(slide, u.notesHeading)}
          ${t.notes.map((paragraph) => html`<p>${paragraph}</p>`)}
        </div>
      </section>`;
};

const keys = (list) => list.split(',').map((key, i) => html`${i ? ', ' : ''}<kbd>${key.trim()}</kbd>`);

const renderHelp = (lang, languages, h) => html`
    <dialog id="help" aria-labelledby="help-title">
      <h2 id="help-title">${h.title}</h2>
      <div class="help-columns">
        <div>
          <h3>${h.shortcutsTitle}</h3>
          <table>
            <caption class="visually-hidden">${h.shortcutsTitle}</caption>
            <thead><tr><th scope="col">${h.keyColumn}</th><th scope="col">${h.actionColumn}</th></tr></thead>
            <tbody>
              ${Object.values(h.rows).map((row) => html`<tr><td>${keys(row.keys)}</td><td>${row.action}</td></tr>`)}
            </tbody>
          </table>
        </div>
        <div>
          <h3>${h.settingsTitle}</h3>
          <p><label><input type="checkbox" id="single-key-shortcuts" checked> ${h.singleKey}</label></p>
          <p class="muted">${h.screenReaderTip}</p>
          <fieldset>
            <legend>${h.viewLegend}</legend>
            <label><input type="radio" name="view" value="visual" checked> ${h.viewVisual}</label>
            <label><input type="radio" name="view" value="text"> ${h.viewText}</label>
          </fieldset>
          <fieldset>
            <legend>${h.themeLegend}</legend>
            <label><input type="radio" name="theme" value="system" checked> ${h.themeSystem}</label>
            <label><input type="radio" name="theme" value="light"> ${h.themeLight}</label>
            <label><input type="radio" name="theme" value="dark"> ${h.themeDark}</label>
          </fieldset>
          <h3 id="languages-title">${h.languageTitle}</h3>
          <ul class="languages" id="languages" aria-labelledby="languages-title">
            ${languages.map((other) => html`<li><a href="../${other}/" hreflang="${other}" lang="${other}"${other === lang ? html` aria-current="true"` : ''}>${LANGUAGE_NAMES[other]}</a></li>`)}
          </ul>
          <form method="dialog" class="help-close">
            <button type="submit">${h.close}</button>
          </form>
        </div>
      </div>
    </dialog>`;

// JSON inside a script element must not be able to close it.
const inlineJson = (value) => raw(JSON.stringify(value).replace(/</g, '\\u003c'));

export const renderDeck = ({ lang, languages, slides, site }) => {
  const u = ui[lang];
  const cover = slides[0].text[lang];
  const title = plainTitle(cover.title);
  return `<!doctype html>\n${html`<html lang="${lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <meta name="description" content="${cover.description}">
    <meta name="color-scheme" content="light dark">
    <link rel="icon" href="data:,">
    <link rel="canonical" href="${site}${lang}/">
    ${languages.map((other) => html`<link rel="alternate" hreflang="${other}" href="${site}${other}/">\n    `)}<link rel="alternate" hreflang="x-default" href="${site}">
    <link rel="stylesheet" href="../deck.css">
    <script type="application/json" id="deck-messages">${inlineJson(u.messages)}</script>
    <script src="../deck.js" defer></script>
  </head>
  <body>
    <main id="deck" aria-label="${u.deckLabel}">
      ${slides.map((slide) => renderSlide(slide, lang, u))}
    </main>

    <nav id="deck-controls" aria-label="${u.controls.label}" hidden>
      <div class="controls-buttons">
        <button type="button" id="prev-slide" aria-keyshortcuts="ArrowLeft">${u.controls.prev}</button>
        <button type="button" id="next-slide" aria-keyshortcuts="ArrowRight">${u.controls.next}</button>
        <button type="button" id="toggle-notes" aria-pressed="false" aria-keyshortcuts="N">${u.controls.notes}</button>
        <button type="button" id="toggle-document" aria-pressed="false" aria-keyshortcuts="D">${u.controls.document}</button>
        <button type="button" id="toggle-view" aria-pressed="false" aria-keyshortcuts="G">${u.controls.view}</button>
        <button type="button" id="open-help" aria-keyshortcuts="?">${u.controls.help}</button>
      </div>
      <span id="slide-counter"></span>
    </nav>

    <div id="announcer" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>
${renderHelp(lang, languages, u.help)}
  </body>
</html>
`}`;
};
