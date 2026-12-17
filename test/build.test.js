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

test('right after the cover, the chat where the title came from: the agenda card, then one step per turn of the chat, and the pillars of the talk lit in the card at the end', async () => {
  const slide = await slideHtml('talk-origin');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('talk-origin'), order().indexOf('cover') + 1);
  assert.equal(order().indexOf('about-me'), order().indexOf('talk-origin') + 1);
  assert.match(slide, /data-section="opening"/);
  assert.doesNotMatch(slide, /class="pillar-track"/);
  // The agenda card holds the words of the three pillars.
  const card = slide.match(/<article class="event-card"[\s\S]*?<\/article>/)?.[0];
  assert.ok(card, 'the agenda card');
  assert.deepEqual([...card.matchAll(/<mark class="pillar" data-pillar="(\w+)"/g)].map((m) => m[1]).toSorted(), [...PILLARS].toSorted());
  // Steps, in the order of their number (the deck's order, not the
  // document's): every turn of the chat, then the outcome.
  const steps = [...slide.matchAll(/class="(chat-turn|chat-outcome)[^"]*"[^>]*data-step="(\d+)"/g)].toSorted((a, b) => a[2] - b[2]);
  assert.deepEqual(steps.map((m) => Number(m[2])), steps.map((_, i) => i + 1));
  assert.equal(steps.at(-1)[1], 'chat-outcome');
  assert.ok(steps.length >= 4, 'several turns');
  // Each turn says who speaks, also to a screen reader.
  for (const turn of slide.match(/<li class="chat-turn[\s\S]*?<\/li>/g)) {
    assert.match(turn, /<span class="chat-sender[^"]*">[^<]+<\/span>/);
  }
  // The sticker and the reaction are drawings with a text alternative.
  assert.match(slide, /<svg class="chat-sticker" role="img" aria-label="[^"]+"/);
});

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

test('the Extrem block starts with DevTools: how to record, the load and one interaction, right after its section slide, then Perfetto: what it is, the same trace, when to use each tool, and who blocks the main thread of Balearia, then back to DevTools for the evidence on YouTube', async () => {
  const extrem = order().indexOf('extrem');
  const ids = ['record-trace', 'trace-load', 'trace-cls', 'trace-interaction', 'what-is-perfetto', 'trace-perfetto', 'devtools-vs-perfetto', 'third-party-blocking', 'back-to-devtools', 'youtube-network', 'youtube-layers'];
  assert.deepEqual(order().slice(extrem + 1, extrem + 1 + ids.length), ids);
  for (const id of ids) {
    assert.match(await slideHtml(id), /data-section="extrem"/, id);
  }
});

test('every trace demo has a screenshot with a text alternative, an open button and a trace the site serves', async () => {
  const html = await read('ca/index.html');
  const demos = [...html.matchAll(/<div class="demo" data-trace="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)];
  const ids = [...html.matchAll(/<section class="slide[^"]*" id="([^"]+)"[\s\S]*?<\/section>/g)]
    .filter(([section]) => section.includes('class="demo" data-trace='))
    .map(([, id]) => id);
  assert.deepEqual(ids, ['trace-load', 'trace-cls', 'trace-interaction', 'trace-perfetto', 'third-party-blocking']);
  for (const [, trace, body] of demos) {
    // Annotated traces are one per language; a trace that only Perfetto opens is the same in every language.
    assert.match(trace, /^\.\.\/traces\/[\w-]+(\.ca)?\.json\.gz$/, `the trace of the language: ${trace}`);
    assert.ok(await exists(join('ca', trace)), `the trace exists: ${trace}`);
    assert.match(body, /<img class="trace-shot" src="\.\.\/assets\/[\w-]+\.ca\.webp"/, `${trace}: the screenshot of the language`);
    assert.match(body, /<figure>[\s\S]*<img\b[^>]*\balt="[^"]{80,}"[\s\S]*<figcaption>/, `${trace}: screenshot with a full description`);
    assert.match(body, /<button type="button" class="demo-open" hidden data-frame-title="[^"]+"/, `${trace}: open button`);
  }
});

test('what Perfetto is: a definition, then DevTools and Perfetto side by side, one card per step, the same rows in each', async () => {
  const slide = await slideHtml('what-is-perfetto');
  assert.match(slide, /<p class="lead">[^<]{60,}<\/p>/, 'a definition first');
  const cards = [...slide.matchAll(/<li class="source-card" data-source="([\w-]+)">([\s\S]*?)<\/li>/g)];
  assert.deepEqual(cards.map((card) => card[1]), ['devtools', 'perfetto']);
  assert.match(slide, /<ol class="source-cards" data-build="cumulative">/);
  const rows = (card) => [...card.matchAll(/<dt>([^<]+)<\/dt><dd>[^<]+<\/dd>/g)].map((row) => row[1]);
  assert.equal(rows(cards[0][2]).length, 3);
  assert.deepEqual(rows(cards[0][2]), rows(cards[1][2]));
});

// A Perfetto demo: its trace and query, the dialog that shows the query
// (opened declaratively, with invoker commands) and the result table.
const perfettoDemo = (slide) => {
  const demo = slide.match(/<div class="demo" data-trace="([^"]+)" data-viewer="perfetto" data-query="([^"]+)" data-query-title="[^"]+">/);
  assert.ok(demo, 'a Perfetto demo with its query');
  const unescape = (text) => text.replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const opener = slide.match(/<button type="button" class="query-open" commandfor="([\w-]+)" command="show-modal">[^<]+<\/button>/);
  assert.ok(opener, 'a button opens the query');
  const dialog = slide.match(new RegExp(`<dialog class="query-dialog" id="${opener[1]}" aria-labelledby="${opener[1]}-title">([\\s\\S]*?)</dialog>`))?.[1];
  assert.ok(dialog, 'the dialog the button opens, named by its title');
  assert.match(dialog, new RegExp(`<h3 id="${opener[1]}-title">[^<]+</h3>`));
  assert.match(dialog, new RegExp(`<button type="button" class="query-close" commandfor="${opener[1]}" command="close">[^<]+</button>`));
  const shown = dialog.match(/<pre class="query" tabindex="0" aria-labelledby="[\w-]+-title"><code>([\s\S]*?)<\/code><\/pre>/);
  assert.ok(shown, 'the code scrolls inside the dialog and takes the keyboard');
  assert.equal(unescape(demo[2]), unescape(shown[1]), 'the demo runs the query the dialog shows');
  assert.match(shown[1], /<span class="tok-keyword">SELECT<\/span>/, 'the code is highlighted');
  const main = slide.match(/<div class="trace-main">([\s\S]*?)<div class="trace-facts">/)?.[1];
  assert.ok(main, 'the screenshot column comes before the facts');
  const table = main.match(/<div class="chart-data">[\s\S]*?<table[\s\S]*?<\/table>/)?.[0];
  assert.ok(table, 'the result, as a table in the screenshot column, hidden in the visual view');
  return { trace: demo[1], query: unescape(shown[1]), rows: [...table.matchAll(/<tr>\s*<th scope="row">/g)].length };
};

test('the Perfetto demo opens the trace of the interaction with the query the slide shows in a dialog, and the slide has its result as a table', async () => {
  const { trace, query, rows } = perfettoDemo(await slideHtml('trace-perfetto'));
  const interaction = (await slideHtml('trace-interaction')).match(/<div class="demo" data-trace="([^"]+)"/)[1];
  assert.equal(trace, interaction, 'the same trace as the interaction');
  assert.match(query, /FunctionCall/);
  assert.equal(rows, 5, 'one row per click');
});

test('who blocks the main thread of Balearia: its load in Perfetto, with the blocking time of each origin, served as recorded', async () => {
  const { trace, query, rows } = perfettoDemo(await slideHtml('third-party-blocking'));
  assert.equal(trace, '../traces/balearia-home.json.gz');
  assert.deepEqual(await readFile(join(out, 'traces/balearia-home.json.gz')), await readFile(new URL('../traces/balearia-home.json.gz', import.meta.url)), 'the trace as recorded');
  assert.match(query, /dur - 50e6/, 'the part of each task over 50 ms, as TBT counts it');
  assert.ok(rows >= 10, `one row per origin: ${rows}`);
});

test('when to use DevTools and when Perfetto: one card per step, and the interactive demo of the five questions, in the language of the page', async () => {
  const slide = await slideHtml('devtools-vs-perfetto');
  const cards = [...slide.matchAll(/<li class="source-card" data-source="([\w-]+)">([\s\S]*?)<\/li>\s*(?=<li class="source-card"|<\/ol>)/g)];
  assert.deepEqual(cards.map((card) => card[1]), ['devtools', 'perfetto']);
  for (const [, tool, body] of cards) assert.ok([...body.matchAll(/<li>[^<]+<\/li>/g)].length >= 3, `${tool}: at least three reasons`);
  assert.match(slide, /<ol class="source-cards" data-build="cumulative">/);
  const demo = slide.match(/<div class="demo" data-demo-url="([^"]+)" data-demo-interactive>([\s\S]*?)<\/div>/);
  assert.ok(demo, 'an interactive demo, which stays in the accessibility tree');
  assert.equal(demo[1], '../demos/devtools-vs-perfetto.html?lang=ca');
  assert.ok(await exists('demos/devtools-vs-perfetto.html'), 'the demo is published');
  assert.match(demo[2], /<button type="button" class="demo-open" hidden data-frame-title="[^"]+" data-close-label="[^"]+" data-fullscreen-label="[^"]+">[^<]+<\/button>/);
  assert.match(demo[2], /<a class="demo-link" href="\.\.\/demos\/devtools-vs-perfetto\.html\?lang=ca">[^<]+<\/a>/, 'without the script, a link to the demo');
});

test('the evidence on YouTube: a screenshot of the Network panel and one of the Layers panel, each described and with its facts beside it', async () => {
  for (const id of ['youtube-network', 'youtube-layers']) {
    const slide = await slideHtml(id);
    assert.match(slide, new RegExp(`<img class="trace-shot" src="\\.\\./assets/${id}\\.webp"[^>]*\\balt="[^"]{120,}"`), `${id}: one screenshot for every language, fully described`);
    assert.match(slide, /<figcaption>[^<]+<\/figcaption>/, `${id}: caption`);
    assert.ok([...slide.matchAll(/<li[^>]*><span class="phase-name">/g)].length >= 3, `${id}: facts beside it`);
    assert.match(slide, /<p class="takeaway">/, `${id}: takeaway`);
  }
});

test('Baseline opens the Modern block: the three stages of a feature, one card per step, each announced by its name and meaning', async () => {
  const slide = await slideHtml('baseline');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('baseline'), order().indexOf('modern') + 1);
  assert.match(slide, /data-section="modern"/);
  assert.match(slide, /<ol class="source-cards baseline-stages" data-build="cumulative">/);
  const stages = [...slide.matchAll(/<li class="source-card" data-status="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(stages, ['limited', 'newly', 'widely']);
  // A step announces the h3 and the summary: the name of the stage is the h3.
  for (const card of slide.match(/<li class="source-card"[\s\S]*?<\/li>/g)) {
    assert.match(card, /<h3[^>]*>[\s\S]*?<\/h3>\s*<p class="frame-summary">[^<]+<\/p>/);
  }
  for (const fact of ['scheduler.yield()', 'Safari 26.2', 'loading="lazy"']) assert.ok(slide.includes(fact.replaceAll('"', '&quot;')) || slide.includes(fact), fact);
  assert.match(slide, /<p class="takeaway">/);
});

test('the Trasmed menu as a patient of INP: what we find, then how it could improve, with the code and the Baseline status of each piece', async () => {
  const slide = await slideHtml('menu-dialog');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('menu-dialog'), order().indexOf('baseline') + 1);
  assert.match(slide, /data-section="modern"/);
  // What we find: the figures of the Extrem block and of the live page.
  const found = slide.match(/<ul class="phases"[\s\S]*?<\/ul>/)?.[0];
  for (const value of ['171 ms', '80 ms', '92']) assert.ok(found?.includes(`<span class="phase-value">${value}</span>`), value);
  // How it could improve: one step, announced by its heading and summary.
  const fix = slide.match(/<div class="patient-fix" data-step="1">[\s\S]*?<\/table>/)?.[0];
  assert.ok(fix, 'the improvement is a step');
  assert.match(fix, /<h3>[^<]+<\/h3>\s*<p class="frame-summary">/);
  assert.match(fix, /<span class="tok-tag">dialog<\/span>/, 'highlighted HTML');
  assert.match(fix, /<span class="tok-attr">command<\/span>=<span class="tok-string">&quot;show-modal&quot;<\/span>/);
  assert.match(fix, /<span class="tok-function">:has<\/span>/, 'highlighted CSS');
  const statuses = [...fix.matchAll(/<td class="baseline-status" data-status="(\w+)"/g)].map((match) => match[1]);
  assert.deepEqual(statuses, ['newly', 'widely', 'widely', 'newly']);
  assert.match(slide, /<p class="takeaway">/);
});

test('the trackers inside every click as a patient of INP: what we find, then how yielding could improve it, with a plan B where scheduler.yield() is missing', async () => {
  const slide = await slideHtml('yield-main-thread');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('yield-main-thread'), order().indexOf('menu-dialog') + 1);
  assert.match(slide, /data-section="modern"/);
  const found = slide.match(/<ul class="phases"[\s\S]*?<\/ul>/)?.[0];
  for (const value of ['20 ms', '123 ms', '7 ms']) assert.ok(found?.includes(value), value);
  const fix = slide.match(/<div class="patient-fix" data-step="1">[\s\S]*?<\/div>/)?.[0];
  assert.ok(fix, 'the improvement is a step');
  assert.match(fix, /<h3>[^<]+<\/h3>\s*<p class="frame-summary">/);
  assert.match(fix, /<span class="tok-function">yield<\/span>/, 'highlighted JavaScript');
  assert.match(fix, /<span class="tok-keyword">await<\/span>/);
  assert.match(fix, /<span class="tok-function">setTimeout<\/span>/, 'the plan B');
  assert.match(fix, /<span class="baseline-status" data-status="limited"/);
  // The code is walked through line by line, one step each, in the order of
  // the explanation: what the user sees, the yield, how it yields, the rest.
  const lines = [...slide.matchAll(/<span class="code-line" data-step="(\d+)">([\s\S]*?)<\/span>(?=\n<span class="code-line"|<\/code>)/g)]
    .map(([, step, code]) => ({ step: Number(step), code: code.replace(/<[^>]+>/g, '') }))
    .toSorted((a, b) => a.step - b.step);
  assert.deepEqual(lines.map((line) => line.step), [2, 3, 4, 5]);
  assert.match(lines[0].code, /menu\.showModal\(\)/);
  assert.match(lines[1].code, /await yieldToMain\(\)/);
  assert.match(lines[2].code, /const yieldToMain = [\s\S]*setTimeout/);
  assert.match(lines[3].code, /dataLayer\.push/);
  assert.match(slide, /<p class="takeaway">/);
});

test('the YouTube embeds of Balearia as a case of the load: what we find, then three ways to wait, one of them Baseline', async () => {
  const slide = await slideHtml('youtube-embed');
  assert.ok(slide, 'the slide exists');
  assert.equal(order().indexOf('youtube-embed'), order().indexOf('lcp-image') + 1);
  assert.match(slide, /data-section="modern"/);
  const found = slide.match(/<ul class="phases"[\s\S]*?<\/ul>/)?.[0];
  for (const value of ['797 ms', '2,3 MB', '2']) assert.ok(found?.includes(`<span class="phase-value">${value}</span>`), value);
  const fix = slide.match(/<div class="patient-fix" data-step="1">[\s\S]*?<\/ol>/)?.[0];
  assert.ok(fix, 'the improvement is a step');
  assert.match(fix, /<h3>[^<]+<\/h3>\s*<p class="frame-summary">/);
  assert.match(fix, /<span class="tok-attr">loading<\/span>=<span class="tok-string">&quot;lazy&quot;<\/span>/);
  assert.equal([...fix.matchAll(/<li>/g)].length, 3, 'three options');
  assert.match(fix, /<span class="baseline-status" data-status="widely"/);
  assert.match(slide, /<p class="takeaway">/);
});

test('the cases of the Modern block go by metric: INP, then LCP and the load, then CLS, before Modern Web Guidance', async () => {
  const at = (id) => order().indexOf(id);
  assert.deepEqual(order().slice(at('baseline'), at('mwg')), ['baseline', 'menu-dialog', 'yield-main-thread', 'lcp-image', 'youtube-embed', 'cls-reserve']);
  for (const id of ['lcp-image', 'cls-reserve']) {
    const slide = await slideHtml(id);
    assert.match(slide, /data-section="modern"/, id);
    const fix = slide.match(/<div class="patient-fix" data-step="1">[\s\S]*?<\/ol>/)?.[0];
    assert.ok(fix, `${id}: the improvement is a step`);
    assert.match(fix, /<h3>[^<]+<\/h3>\s*<p class="frame-summary">/, id);
    assert.equal([...fix.matchAll(/<li>/g)].length, 3, `${id}: three options`);
    assert.match(slide, /<p class="takeaway">/, id);
  }
  const lcp = await slideHtml('lcp-image');
  assert.match(lcp, /<span class="tok-attr">fetchpriority<\/span>=<span class="tok-string">&quot;high&quot;<\/span>/);
  assert.match(lcp, /<span class="baseline-status" data-status="newly"/);
  assert.ok(lcp.includes('<span class="phase-value">280 ms</span>'), 'the load delay');
  // The shift, before and after, in two frames of the trace with their times.
  const cls = await slideHtml('cls-reserve');
  for (const frame of ['before', 'after']) {
    assert.match(cls, new RegExp(`<img src="\\.\\./assets/trasmed-cls-${frame}\\.webp" width="250" height="500"[^>]*alt="[^"]{40,}"`), frame);
  }
  assert.equal([...cls.matchAll(/<figcaption>[^<]+<\/figcaption>/g)].length, 2, 'each frame says when');
  assert.match(cls, /<span class="tok-attr">min-height<\/span>/);
});

test('Modern Web Guidance closes the Modern block: what it is in three steps, the install line for Antigravity, then the warning about agents that measure', async () => {
  const at = (id) => order().indexOf(id);
  assert.ok(at('mwg') > at('youtube-embed'), 'after the cases');
  assert.equal(at('mwg-demo'), at('mwg') + 1);
  assert.equal(at('papercuts'), at('mwg-demo') + 1);
  // The live demo: three steps, the prompt, and the test page as plan B.
  const demo = await slideHtml('mwg-demo');
  assert.match(demo, /data-section="modern"/);
  assert.equal((demo.match(/<li class="source-card"/g) ?? []).length, 3);
  assert.match(demo, /<pre class="code-block mwg-prompt"><code>Millora l&#39;INP/, 'the prompt in the language of the talk');
  assert.match(demo, /<div class="demo" data-demo-url="\.\.\/demos\/patient\.html\?lang=ca" data-demo-interactive>/, 'the demo in the language of the page');
  assert.match(demo, /<a class="demo-link" href="\.\.\/demos\/patient\.html\?lang=ca">/);
  assert.equal(at('method'), at('papercuts') + 1, 'right before the closing');
  const slide = await slideHtml('mwg');
  assert.match(slide, /data-section="modern"/);
  const cards = slide.match(/<li class="source-card"[\s\S]*?<\/li>/g) ?? [];
  assert.equal(cards.length, 3);
  for (const card of cards) assert.match(card, /<h3[^>]*>[\s\S]*?<\/h3>\s*<p class="frame-summary">[^<]+<\/p>/);
  assert.match(slide, /agy plugin install https:\/\/github\.com\/GoogleChrome\/modern-web-guidance/);
  const papercuts = await slideHtml('papercuts');
  assert.match(papercuts, /data-section="modern"/);
  assert.match(papercuts, /<a href="https:\/\/calendar\.perfplanet\.com\/2026\/devtools-papercuts\/"/);
  assert.match(papercuts, /<p class="takeaway">/);
});

test('the closing comes last, outside any pillar: the method, the adoption criteria, one more thing and the thanks', async () => {
  const ids = ['method', 'adoption', 'one-more-thing', 'android-usb', 'android-why', 'thanks'];
  assert.deepEqual(order().slice(-ids.length), ids);
  for (const id of ids) {
    const slide = await slideHtml(id);
    assert.ok(slide, `${id}: the slide exists`);
    assert.match(slide, /data-section="closing"/, id);
    assert.doesNotMatch(slide, /class="pillar-track"/, id);
  }
  // The method and the criteria go one card per step, each announced by its
  // heading and summary.
  for (const [id, count] of [['method', 5], ['adoption', 4]]) {
    const slide = await slideHtml(id);
    assert.match(slide, /<ol class="source-cards closing-steps" data-build="cumulative">/, id);
    const cards = slide.match(/<li class="source-card"[\s\S]*?<\/li>/g) ?? [];
    assert.equal(cards.length, count, id);
    for (const card of cards) assert.match(card, /<h3[^>]*>[\s\S]*?<\/h3>\s*<p class="frame-summary">[^<]+<\/p>/, id);
  }
  // The thanks: where the deck lives, as a link and as a QR code with its text.
  const thanks = await slideHtml('thanks');
  assert.match(thanks, /<a href="https:\/\/nucliweb\.github\.io\/extreme-web-performance\/">/);
  assert.match(thanks, /<img class="qr" src="\.\.\/assets\/qr-deck\.svg"[^>]*alt="[^"]*nucliweb\.github\.io\/extreme-web-performance/);
  assert.match(thanks, /github\.com\/nucliweb\/extreme-web-performance/);
});

test('the layout shift of Trasmed is the same trace as its load, published under its own name, with the score and the script before it', async () => {
  const slide = await slideHtml('trace-cls');
  assert.match(slide, /data-trace="\.\.\/traces\/trasmed-cls\.ca\.json\.gz"/);
  assert.ok(await exists('ca/../traces/trasmed-cls.ca.json.gz'), 'the annotated trace of the shift');
  assert.ok(await exists('ca/../traces/trasmed-home.ca.json.gz'), 'and the one of the load, apart');
  const facts = slide.match(/<ul class="phases"[\s\S]*?<\/ul>/)?.[0];
  for (const value of ['0,24', '94 px', '229 ms']) assert.ok(facts?.includes(value), value);
});

test('one more thing: a pause, then how to debug a real Android phone over USB, one step each, and why it is worth it', async () => {
  const pause = await slideHtml('one-more-thing');
  assert.match(pause, /class="slide slide-statement"/);
  assert.match(pause, /<h2 class="statement-title" lang="en">One more thing…<\/h2>/);
  const usb = await slideHtml('android-usb');
  assert.match(usb, /<ol class="source-cards closing-steps" data-build="cumulative">/);
  const steps = usb.match(/<li class="source-card"[\s\S]*?<\/li>/g) ?? [];
  assert.equal(steps.length, 4);
  for (const step of steps) assert.match(step, /<h3[^>]*>[\s\S]*?<\/h3>\s*<p class="frame-summary">[\s\S]+?<\/p>/);
  assert.match(usb, /<img class="phone-shot" src="\.\.\/assets\/android-usb-debugging\.webp" width="1080" height="1170"[^>]*alt="[^"]{80,}"/);
  assert.ok(usb.includes('chrome://inspect'), 'where the phone shows up');
  assert.match(usb, /<p class="patient-status">[^<]*Pending authentication[^<]*<code>adb devices<\/code>/, 'the way out when Chrome waits for an authorization');
  assert.ok(usb.includes('adb kill-server'), 'the server that takes the USB, in the notes');
  const why = await slideHtml('android-why');
  assert.equal((why.match(/<li class="source-card"/g) ?? []).length, 4);
  assert.match(why, /<p class="takeaway">/);
});

test('each language gets its traces annotated in its language, zoomed in, and the source traces are not published', async () => {
  const published = await readdir(join(out, 'traces'));
  for (const slide of slides.filter((slide) => slide.trace?.annotations)) {
    for (const lang of built.languages) {
      const name = (slide.trace.name ?? slide.trace.source).replace(/\.json\.gz$/, `.${lang}.json.gz`);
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
  // A trace with no annotations is published once, as it is.
  const plain = slides.filter((slide) => slide.trace && !slide.trace.annotations).map((slide) => slide.trace.source);
  assert.deepEqual(published.filter((file) => !/\.(ca|es|en)\.json\.gz$/.test(file)).sort(), [...new Set(plain)].sort());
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
