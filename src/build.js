import { mkdir, rm, writeFile, readFile, cp, copyFile, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, SOURCE_LANG, DEFAULT_SITE_URL } from './config.js';
import { keyPaths, fill } from './i18n.js';
import { readTrace, writeTrace, finder, annotate } from './traces.js';
import { annotatedTraceName } from './trace-demo.js';
import { slides } from './slides/index.js';
import { ui } from './ui.js';
import { renderDeck } from './layout.js';
import { renderRoot } from './root.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const same = (a, b) => JSON.stringify(keyPaths(a)) === JSON.stringify(keyPaths(b));

// A language is built only when the interface and every slide have exactly
// the keys of the source language.
export const isComplete = (lang) =>
  lang === SOURCE_LANG ||
  (Boolean(ui[lang]) && same(ui[lang], ui[SOURCE_LANG]) && slides.every((slide) => slide.text[lang] && same(slide.text[lang], slide.text[SOURCE_LANG])));

const exists = (path) => access(path).then(() => true, () => false);

// Each slide with an annotated trace publishes it once per language,
// annotated with the texts of that language; the annotated source traces in
// traces/ are not published. A trace with no annotations is published once,
// as recorded.
const writeTraces = async (outDir, languages) => {
  await mkdir(join(outDir, 'traces'), { recursive: true });
  for (const slide of slides.filter((slide) => slide.trace && !slide.trace.annotations)) {
    await copyFile(join(ROOT, 'traces', slide.trace.source), join(outDir, 'traces', slide.trace.source));
  }
  for (const slide of slides.filter((slide) => slide.trace?.annotations)) {
    const trace = readTrace(await readFile(join(ROOT, 'traces', slide.trace.source)));
    const { zoom, entries = [], ranges = [], links = [] } = slide.trace.annotations(finder(trace));
    for (const lang of languages) {
      const ms = new Intl.NumberFormat(ui[lang].locale, { maximumFractionDigits: 0 });
      const label = ({ text, start, end }) => fill(slide.text[lang].annotations[text], { ms: ms.format((end - start) / 1000) });
      const annotated = annotate(trace, {
        zoom,
        entries: entries.map((entry) => ({ key: entry.key, label: label(entry) })),
        ranges: ranges.map((range) => ({ start: range.start, end: range.end, label: label(range) })),
        links,
      });
      await writeFile(join(outDir, 'traces', annotatedTraceName(slide.trace.name ?? slide.trace.source, lang)), writeTrace(annotated));
    }
  }
};

export const build = async ({ outDir, siteUrl = DEFAULT_SITE_URL }) => {
  const site = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  const languages = LANGS.filter(isComplete);

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const publicDir = join(ROOT, 'public');
  if (await exists(publicDir)) await cp(publicDir, outDir, { recursive: true });
  for (const file of ['deck.js', 'deck.css']) await cp(join(ROOT, 'src/client', file), join(outDir, file));
  await writeTraces(outDir, languages);

  for (const lang of languages) {
    await mkdir(join(outDir, lang), { recursive: true });
    await writeFile(join(outDir, lang, 'index.html'), renderDeck({ lang, languages, slides, site }));
  }
  await writeFile(join(outDir, 'index.html'), renderRoot({ languages, site }));

  return { languages };
};
