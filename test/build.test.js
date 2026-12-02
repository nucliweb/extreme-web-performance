// Builds the deck into a temporary folder and checks the HTML a browser gets.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, access, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../src/build.js';
import { slides } from '../src/slides/index.js';
import { PILLARS } from '../src/config.js';
import { FORBIDDEN } from '../src/i18n.js';
import { readTrace } from '../src/traces.js';

const SITE = 'https://example.test/talk/';
let out;
let built;
const read = (path) => readFile(join(out, path), 'utf8');
const exists = (path) => access(join(out, path)).then(() => true, () => false);

before(async () => {
  out = await mkdtemp(join(tmpdir(), 'deck-'));
  built = await build({ outDir: out, siteUrl: SITE });
});
after(() => rm(out, { recursive: true, force: true }));

test('builds only the languages that are complete, starting with Catalan', async () => {
  assert.ok(built.languages.includes('ca'));
  for (const lang of ['ca', 'es', 'en']) {
    assert.equal(await exists(`${lang}/index.html`), built.languages.includes(lang), lang);
  }
});

test('each language page declares its language, canonical URL and alternates', async () => {
  for (const lang of built.languages) {
    const html = await read(`${lang}/index.html`);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.ok(html.includes(`<link rel="canonical" href="${SITE}${lang}/">`), `${lang} canonical`);
    for (const other of built.languages) {
      assert.ok(html.includes(`<link rel="alternate" hreflang="${other}" href="${SITE}${other}/">`), `${lang} -> ${other}`);
    }
    assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${SITE}">`), `${lang} x-default`);
  }
});

test('every slide is in the page, in order, with its id', async () => {
  const html = await read('ca/index.html');
  const ids = [...html.matchAll(/<section class="slide[^"]*" id="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(ids, slides.map((slide) => slide.id));
});

test('the cover highlights the pillars in the order of the talk', async () => {
  const html = await read('ca/index.html');
  const cover = html.match(/<section class="slide[^"]*" id="cover"[\s\S]*?<\/section>/)[0];
  const marks = [...cover.matchAll(/<mark class="pillar" data-pillar="([^"]+)" data-step="(\d)"/g)];
  const byStep = marks.toSorted((a, b) => a[2] - b[2]).map((match) => match[1]);
  assert.deepEqual(byStep, PILLARS);
});

test('the cover footer has the byline first and the GDG Menorca logo, themed and labelled, after it', async () => {
  const html = await read('ca/index.html');
  const cover = html.match(/<section class="slide[^"]*" id="cover"[\s\S]*?<\/section>/)[0];
  const footer = cover.match(/<div class="cover-footer">[\s\S]*?<\/svg>/)?.[0];
  assert.ok(footer, 'the cover has a footer with the logo');
  assert.ok(footer.indexOf('cover-byline') < footer.indexOf('<svg'), 'byline before the logo');
  assert.match(footer, /<svg[^>]*role="img"[^>]*aria-label="Google Developer Groups Menorca"/);
  assert.doesNotMatch(footer, /fill="#1F1F1F"|fill="#5F6368"/i, 'text colors follow the theme');
});

test('every slide inside a pillar shows the pillar track with its pillar as current', async () => {
  const html = await read('ca/index.html');
  for (const slide of slides.filter((slide) => PILLARS.includes(slide.section))) {
    const section = html.match(new RegExp(`<section class="slide[^"]*" id="${slide.id}"[\\s\\S]*?</section>`))[0];
    const current = section.match(/<li data-pillar="([^"]+)" aria-current="step"/);
    assert.equal(current?.[1], slide.section, slide.id);
  }
});

test('the Core Web Vitals slide shows every good and poor threshold, in the format of the language', async () => {
  const html = await read('ca/index.html');
  const slide = html.match(/<section class="slide[^"]*" id="what-are-cwv"[\s\S]*?<\/section>/)?.[0];
  assert.ok(slide, 'the slide exists');
  for (const value of ['2,5 s', '4 s', '200 ms', '500 ms', '0,1', '0,25']) assert.ok(slide.includes(value), value);
  const cards = [...slide.matchAll(/<li class="cwv-card" data-metric="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(cards, ['lcp', 'inp', 'cls']);
});

test('the lab and field slide compares both, one card per step, and names CrUX and RUM', async () => {
  const html = await read('ca/index.html');
  const slide = html.match(/<section class="slide[^"]*" id="lab-vs-field"[\s\S]*?<\/section>/)?.[0];
  assert.ok(slide, 'the slide exists');
  assert.match(slide, /<ol class="source-cards" data-build="cumulative">/);
  const cards = [...slide.matchAll(/<li class="source-card" data-source="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(cards, ['lab', 'field']);
  for (const name of ['CrUX', 'RUM', 'Lighthouse']) assert.ok(slide.includes(name), name);
  const order = slides.map((s) => s.id);
  assert.equal(order.indexOf('lab-vs-field'), order.indexOf('why-p75') + 1, 'right after Why p75');
});

const slideHtml = async (id) => (await read('ca/index.html')).match(new RegExp(`<section class="slide[^"]*" id="${id}"[\\s\\S]*?</section>`))?.[0];
const order = () => slides.map((slide) => slide.id);

test('the agenda follows About me and lists the three pillars in order, each with its time, outside any pillar', async () => {
  const slide = await slideHtml('agenda');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('agenda'), order().indexOf('about-me') + 1);
  assert.match(slide, /data-section="opening"/);
  assert.doesNotMatch(slide, /class="pillar-track"/);
  const items = [...slide.matchAll(/<li class="agenda-item" data-pillar="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(items, PILLARS);
  assert.equal([...slide.matchAll(/<p class="agenda-time">\d+ min<\/p>/g)].length, PILLARS.length);
});

test('the p75 slide follows What are CWV and charts the visits with a table that gives the same values', async () => {
  const slide = await slideHtml('why-p75');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('why-p75'), order().indexOf('what-are-cwv') + 1);
  const bars = [...slide.matchAll(/<li class="visit-bar is-(good|mid|poor)"/g)];
  const rows = [...slide.matchAll(/<tr><th scope="row">\d+<\/th><td class="num">([^<]+)<\/td>/g)];
  assert.ok(bars.length >= 12, 'enough visits to read a distribution');
  assert.equal(rows.length, bars.length, 'one table row per bar');
  // The chart is decoration for sighted readers; the table carries the data.
  assert.match(slide, /<div class="visit-chart chart-view" aria-hidden="true">/);
  assert.match(slide, /<table class="chart-table">/);
});

test('the p75 slide marks the median and the p75 of the same visits and steps through them', async () => {
  const slide = await slideHtml('why-p75');
  const readings = [...slide.matchAll(/<li class="reading" data-reading="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(readings, ['fastest', 'p50', 'p75']);
  assert.match(slide, /<ol class="readings" data-build="cumulative">/);
  // The visits are chosen so the median passes and the p75 does not.
  assert.match(slide, /data-reading="p50"[\s\S]*?class="reading-value is-good">2,1 s</);
  assert.match(slide, /data-reading="p75"[\s\S]*?class="reading-value is-mid">2,6 s</);
  for (const mark of ['p50', 'p75']) assert.match(slide, new RegExp(`<li class="visit-bar[^"]*" data-mark="${mark}"`), mark);
});

test('the CrUX slide sits between lab and field and Why Trasmed, and links every tool it names', async () => {
  const slide = await slideHtml('crux-in-practice');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('crux-in-practice'), order().indexOf('lab-vs-field') + 1);
  assert.equal(order().indexOf('why-trasmed'), order().indexOf('crux-in-practice') + 1);
  const tools = [...slide.matchAll(/<li class="crux-tool" data-tool="([\w-]+)">[\s\S]*?<a href="(https:\/\/[^"]+)"/g)];
  assert.deepEqual(tools.map((match) => match[1]), ['pagespeed', 'crux-vis', 'crux-api', 'devtools']);
  const scopes = [...slide.matchAll(/<div class="crux-scope" data-scope="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(scopes, ['origin', 'url']);
});

test('the Extrem block starts with DevTools: how to record, the load and one interaction, right after its section slide', async () => {
  const extrem = order().indexOf('extrem');
  assert.deepEqual(order().slice(extrem + 1, extrem + 4), ['record-trace', 'trace-load', 'trace-interaction']);
  for (const id of ['record-trace', 'trace-load', 'trace-interaction']) {
    assert.match(await slideHtml(id), /data-section="extrem"/, id);
  }
});

test('every trace demo has a screenshot with a text alternative, an open button and a trace the site serves', async () => {
  const html = await read('ca/index.html');
  const demos = [...html.matchAll(/<div class="demo" data-trace="([^"]+)">([\s\S]*?)<\/div>/g)];
  const ids = [...html.matchAll(/<section class="slide[^"]*" id="([^"]+)"[\s\S]*?<\/section>/g)]
    .filter(([section]) => section.includes('class="demo" data-trace='))
    .map(([, id]) => id);
  assert.deepEqual(ids, ['trace-load', 'trace-interaction']);
  for (const [, trace, body] of demos) {
    assert.match(trace, /^\.\.\/traces\/[\w-]+\.ca\.json\.gz$/, `the trace of the language: ${trace}`);
    assert.ok(await exists(join('ca', trace)), `the trace exists: ${trace}`);
    assert.match(body, /<img class="trace-shot" src="\.\.\/assets\/[\w-]+\.ca\.webp"/, `${trace}: the screenshot of the language`);
    assert.match(body, /<figure>[\s\S]*<img\b[^>]*\balt="[^"]{80,}"[\s\S]*<figcaption>/, `${trace}: screenshot with a full description`);
    assert.match(body, /<button type="button" class="demo-open" hidden data-frame-title="[^"]+"/, `${trace}: open button`);
  }
});

test('each language gets its traces annotated in its language, zoomed in, and the source traces are not published', async () => {
  const published = await readdir(join(out, 'traces'));
  for (const slide of slides.filter((slide) => slide.trace)) {
    for (const lang of built.languages) {
      const name = slide.trace.source.replace(/\.json\.gz$/, `.${lang}.json.gz`);
      assert.ok(published.includes(name), name);
      const { modifications } = readTrace(await readFile(join(out, 'traces', name))).metadata;
      const labels = [...modifications.annotations.entryLabels, ...modifications.annotations.labelledTimeRanges].map((a) => a.label);
      assert.ok(labels.length > 0, `${name}: annotated`);
      const texts = Object.values(slide.text[lang].annotations).map((text) => text.split('{')[0]);
      for (const label of labels) {
        assert.ok(texts.some((text) => label.startsWith(text)), `${name}: "${label}" is a text of ${lang}`);
        assert.doesNotMatch(label, /[{}]/, `${name}: "${label}" has every value filled in`);
      }
      assert.ok(modifications.initialBreadcrumb.child, `${name}: opens zoomed in`);
    }
  }
  assert.deepEqual(published.filter((file) => !/\.(ca|es|en)\.json\.gz$/.test(file)), []);
});

test('the slide counter sits in the controls bar but outside its buttons, so hiding the buttons keeps the number', async () => {
  const html = await read('ca/index.html');
  const nav = html.match(/<nav id="deck-controls"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(nav, 'the controls bar exists');
  const buttons = nav.match(/<div class="controls-buttons">[\s\S]*?<\/div>/)?.[0];
  assert.ok(buttons, 'the buttons are grouped');
  assert.match(buttons, /id="next-slide"/);
  assert.doesNotMatch(buttons, /slide-counter/);
  assert.match(nav, /<\/div>\s*<span id="slide-counter"><\/span>\s*<\/nav>/);
});

test('internal links are relative, so the deck works under any base path', async () => {
  for (const page of ['index.html', ...built.languages.map((lang) => `${lang}/index.html`)]) {
    const html = await read(page);
    for (const [, attr, value] of html.matchAll(/\b(href|src)="([^"]*)"/g)) {
      if (/^(https?:|data:|#)/.test(value)) continue;
      assert.doesNotMatch(value, /^\//, `${page}: ${attr}="${value}"`);
    }
  }
});

test('the root page links to every built language and redirects with a script', async () => {
  const html = await read('index.html');
  for (const lang of built.languages) assert.ok(html.includes(`href="${lang}/" hreflang="${lang}"`), lang);
  assert.match(html, /navigator\.languages/);
  assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${SITE}">`));
});

test('the deck script, the styles and the public files are copied', async () => {
  for (const file of ['deck.js', 'deck.css']) assert.ok(await exists(file), file);
});

test('every image has a text alternative and reserves its space', async () => {
  for (const lang of built.languages) {
    const html = await read(`${lang}/index.html`);
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /\balt="[^"]+"/, `${lang}: ${tag}`);
      assert.match(tag, /\bwidth="\d+"/, `${lang}: ${tag}`);
      assert.match(tag, /\bheight="\d+"/, `${lang}: ${tag}`);
    }
  }
});

test('every image source the pages reference exists', async () => {
  for (const lang of built.languages) {
    const html = await read(`${lang}/index.html`);
    const sources = [...html.matchAll(/\b(?:src|srcset)="([^"]+)"/g)]
      .flatMap(([, value]) => value.split(',').map((candidate) => candidate.trim().split(/\s+/)[0]))
      .filter((url) => !/^(https?:|data:)/.test(url) && !url.endsWith('.js'));
    for (const url of sources) assert.ok(await exists(join(lang, url)), `${lang}: ${url}`);
  }
});

test('no generated page contains an em dash or an emoji', async () => {
  for (const page of ['index.html', ...built.languages.map((lang) => `${lang}/index.html`)]) {
    assert.doesNotMatch(await read(page), FORBIDDEN, page);
  }
});
