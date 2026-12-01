import { html, raw } from './html.js';
import { LANGUAGE_NAMES } from './config.js';

// The root of the site: a language picker that is useful on its own, and a
// script that skips it. GitHub Pages cannot read Accept-Language, so the
// choice happens in the browser: first a language the person picked before
// (saved by the deck), then the first match in navigator.languages. With no
// match, the picker stays.
export const LANGUAGE_KEY = 'deck-language';

export const renderRoot = ({ languages, site }) => `<!doctype html>\n${html`<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Extreme web performance · DevFest Menorca 2026</title>
    <meta name="color-scheme" content="light dark">
    <link rel="icon" href="data:,">
    ${languages.map((lang) => html`<link rel="alternate" hreflang="${lang}" href="${site}${lang}/">\n    `)}<link rel="alternate" hreflang="x-default" href="${site}">
    <script>
      (() => {
        const available = ${raw(JSON.stringify(languages))};
        let chosen = null;
        try { chosen = localStorage.getItem('${LANGUAGE_KEY}'); } catch {}
        if (!available.includes(chosen)) {
          chosen = navigator.languages.map((tag) => tag.toLowerCase().split('-')[0]).find((lang) => available.includes(lang));
        }
        if (chosen) location.replace(chosen + '/' + location.hash);
      })();
    </script>
    <style>
      body { margin: 0; min-height: 100dvh; display: grid; place-content: center; gap: 1rem; font: 1.25rem/1.5 system-ui, sans-serif; text-align: center; }
      ul { list-style: none; padding: 0; display: flex; gap: 1rem; justify-content: center; }
      a { color: LinkText; }
    </style>
  </head>
  <body>
    <h1>Extreme web performance</h1>
    <p>DevFest Menorca 2026</p>
    <ul>
      ${languages.map((lang) => html`<li><a href="${lang}/" hreflang="${lang}" lang="${lang}" data-language="${lang}">${LANGUAGE_NAMES[lang]}</a></li>`)}
    </ul>
    <script>
      for (const link of document.querySelectorAll('[data-language]')) {
        link.addEventListener('click', () => {
          try { localStorage.setItem('${LANGUAGE_KEY}', link.dataset.language); } catch {}
        });
      }
    </script>
  </body>
</html>
`}`;
