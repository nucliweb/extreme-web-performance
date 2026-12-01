import { mkdir, rm, writeFile, cp, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, SOURCE_LANG, DEFAULT_SITE_URL } from './config.js';
import { keyPaths } from './i18n.js';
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

export const build = async ({ outDir, siteUrl = DEFAULT_SITE_URL }) => {
  const site = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  const languages = LANGS.filter(isComplete);

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const publicDir = join(ROOT, 'public');
  if (await exists(publicDir)) await cp(publicDir, outDir, { recursive: true });
  for (const file of ['deck.js', 'deck.css']) await cp(join(ROOT, 'src/client', file), join(outDir, file));

  for (const lang of languages) {
    await mkdir(join(outDir, lang), { recursive: true });
    await writeFile(join(outDir, lang, 'index.html'), renderDeck({ lang, languages, slides, site }));
  }
  await writeFile(join(outDir, 'index.html'), renderRoot({ languages, site }));

  return { languages };
};
