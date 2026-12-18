# Extreme web performance

Slides for the DevFest Menorca 2026 talk "Optimització de rendiment web extrem, Core Web Vitals i l'evolució dels estàndards moderns de frontend", by Joan León, given on 18 December 2026. The deck is for people who view it afterwards, and its notes are the base of a post on joanleon.dev. The deck is a web page in Catalan, Spanish and English. Code, comments and identifiers are in English.

## The talk

40 minutes plus questions, in three pillars, each with its own color:

1. **Core Web Vitals** (`cwv`): LCP, INP and CLS, field data (CrUX, p75) against lab data, so the whole audience starts from the same base.
2. **Extrem** (`extrem`): real traces recorded with the Performance panel of Chrome DevTools and opened in Perfetto: main thread, network and rendering, and how they affect LCP, INP and CLS. The demos trace trasmed.com (chosen from CrUX data; see `src/slides/why-trasmed.js`) and a "patient" page of this repository.
3. **Modern** (`modern`): platform APIs and patterns that replace libraries and workarounds, Baseline as the adoption criterion, and Modern Web Guidance in coding agents (demo with Antigravity).

The cover highlights the words of each pillar in the official title, one per step. Every pillar opens with a section slide in its color, and every slide of a pillar shows the pillar track with the current one marked.

Real sites are presented as "what we find and how it could improve", never as criticism.

## Writing rules

- No emoji and no em dash (U+2014) in any text. An en dash in a range (`2–3`) is fine. `npm test` enforces it on the source and on the generated pages.
- Catalan is the source language. Write a slide in Catalan first; Spanish and English come later.
- Notes are written as full sentences a reader can follow: they are part of the accessible content, not private speaker aids.
- No text speaks of the talk as live ("en directe", "live demo"): the deck is read after the talk. `npm test` enforces it.

## How the deck is built

HTML, CSS and JavaScript of the platform, and a Node build with no dependencies.

- `src/slides/*.js`: one module per slide, with its markup once (`render`) and its text per language (`text.ca`, `text.es`, `text.en`). `src/slides/index.js` sets the order.
- `src/ui.js`: interface text (controls, help, announcements) per language.
- `src/config.js`: languages, pillars, sections, CWV thresholds and the default site URL.
- `src/layout.js`, `src/root.js`: the page of each language and the root language picker.
- `src/client/deck.js`, `src/client/deck.css`: the runtime of the deck and its styles.
- `src/data/crux-menorca.json`: CrUX field data of the Menorca sites (`npm run crux` refreshes it; needs `CRUX_API_KEY`).
- `public/`: copied as is to the root of the site (`public/demos/` for the interactive demos, `public/assets/` for images and the screenshots of the traces).
- `traces/`: the source traces of the demos, not published. A slide with a trace declares it (`trace: { source, annotations }`) and the build writes it to `traces/<name>.<lang>.json.gz` of the site with DevTools annotations: the events come from `src/traces.js` finders, the labels from the `annotations` texts of the slide.

A language is built only when the interface and every slide have exactly the keys of Catalan; a language that is present but incomplete fails `npm test`.

Every internal link is relative, so the deck works under any base path. `SITE_URL` (default `https://nucliweb.github.io/extreme-web-performance/`) sets the absolute URLs for `canonical` and `hreflang`.

```bash
npm test         # content rules and build checks (node:test)
npm run build    # dist/
npm start        # build and serve dist/ at http://127.0.0.1:8000/
```

`.github/workflows/pages.yml` tests, builds and publishes `dist/` to GitHub Pages on every push to `main`.

## Interactive demos

Concepts are explained with interactive demos that follow the contract and the visual language of the webperf-snippets demos (`public/demos/README.md` in that repository): self-contained HTML with no network requests, both themes, reduced motion respected, usable with the keyboard and a screen reader. Demos copied from webperf-snippets are translated; new ones follow the same components.

Every demo of a trace has a screenshot with a text alternative, and an "open" button (shortcut `O`, or `1`, `2`... with several) that loads the annotated trace of its language in trace.cafe or Perfetto UI, so readers can explore it themselves. The screenshot shows the trace as it opens, annotations included, so there is one per language (`<name>.<lang>.avif` and `.webp`).

## Accessibility is mandatory

WCAG 2.2 AA is a release requirement, verified on every slide: semantic HTML first, full keyboard operation, every slide change announced, no information carried only by color, images or audio, AA contrast in both themes, reflow at 200% zoom and `prefers-reduced-motion` respected. Without JavaScript the page is a readable document with every slide and its notes.

Shortcuts, listed in the help dialog (`?`): arrows, Page Up/Down, Space, Home and End to move; `N` notes, `D` document mode, `G` visual or text view, `H` controls bar, `T` theme, `L` next language, `O` and `1`-`9` demos, `F` fullscreen demo, `Esc` close demo, `A` alt text on screen, and holding `Alt` for 2 s shows the key of every button. Single-key shortcuts can be turned off (WCAG 2.1.4).

Before treating slide work as done, check it in a real browser with the keyboard only, run an automated audit (axe) in both themes, and look at screenshots of the changed slides.
