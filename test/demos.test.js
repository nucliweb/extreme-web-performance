// Every interactive demo in public/demos follows the contract of the
// webperf-snippets demos: self-contained, both themes, its height reported to
// the parent, reduced motion respected and usable without a mouse.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { FORBIDDEN } from '../src/i18n.js';

const DIR = new URL('../public/demos/', import.meta.url);
const demos = (await readdir(DIR).catch(() => [])).filter((name) => name.endsWith('.html'));
const read = (name) => readFile(new URL(name, DIR), 'utf8');

test('the DevTools and Perfetto demo exists', () => {
  assert.ok(demos.includes('devtools-vs-perfetto.html'));
});

test('demos load nothing from the network', async () => {
  for (const name of demos) {
    const html = await read(name);
    assert.doesNotMatch(html, /<script[^>]+\bsrc=/i, `${name}: external script`);
    assert.doesNotMatch(html, /<link[^>]+rel="?stylesheet/i, `${name}: external stylesheet`);
    assert.doesNotMatch(html, /url\(\s*['"]?https?:/i, `${name}: remote CSS url()`);
    assert.doesNotMatch(html, /\b(fetch|XMLHttpRequest|import)\s*\(/, `${name}: network request in script`);
  }
});

test('demos follow the theme of the page, report their height and respect reduced motion', async () => {
  for (const name of demos) {
    const html = await read(name);
    assert.ok(html.includes('localStorage.getItem("theme")'), `${name}: reads the stored theme`);
    assert.ok(html.includes('addEventListener("storage"'), `${name}: reacts to theme changes`);
    assert.ok(html.includes('matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme)'), `${name}: follows the OS`);
    assert.ok(html.includes('[data-theme="light"]'), `${name}: styles the light theme`);
    assert.ok(html.includes('demoHeight'), `${name}: reports its height`);
    assert.match(html, /@media \(prefers-reduced-motion: reduce\)/, `${name}: reduced motion`);
  }
});

test('demo choices are toggle buttons in labelled groups, and changes are announced', async () => {
  for (const name of demos) {
    const html = await read(name);
    assert.match(html, /role="group" aria-label="[^"]+"/, `${name}: labelled group`);
    assert.match(html, /aria-pressed/, `${name}: toggle state`);
    assert.match(html, /aria-live="polite"/, `${name}: live explanation`);
  }
});

test('demos have no em dash and no emoji', async () => {
  for (const name of demos) assert.doesNotMatch(await read(name), FORBIDDEN, name);
});

test('the patient demo shows the same page in an original and an improved version', async () => {
  assert.ok(demos.includes('patient.html'));
  const html = await read('patient.html');
  assert.match(html, /data-version="original"/);
  assert.match(html, /data-version="improved"/);
  assert.match(html, /<dialog id="menu"/, 'improved: the menu is in the HTML');
  assert.match(html, /commandfor="menu" command="show-modal"/, 'improved: Invoker Commands open it');
  assert.match(html, /html:has\(#menu\[open\]\) \{ overflow: hidden; \}/, 'improved: scroll lock without script');
  assert.match(html, /scheduler\?\.yield/, 'improved: the trackers wait for a yield');
  assert.match(html, /type: "event", durationThreshold: 16/, 'measures interactions with Event Timing');
});

// The text of the patient demo lives in one dictionary, Catalan first: every
// language has exactly the keys of Catalan, so a new one can be added safely.
test('the patient demo is in Catalan by default and every language has the keys of Catalan', async () => {
  const html = await read('patient.html');
  assert.match(html, /<html lang="ca">/);
  const source = html.match(/const T = (\{[\s\S]*?\n\});/)?.[1];
  assert.ok(source, 'the dictionary T');
  const T = new Function(`return ${source}`)();
  assert.deepEqual(Object.keys(T)[0], 'ca', 'Catalan comes first');
  assert.match(html, /: "ca";/, 'Catalan is the default language');
  const shape = (value) => Array.isArray(value)
    ? value.map(shape)
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])]))
      : typeof value;
  for (const lang of Object.keys(T)) assert.deepEqual(shape(T[lang]), shape(T.ca), `${lang} has the keys of ca`);
  assert.ok(Object.keys(T).includes('en'), 'English is kept');
  assert.doesNotMatch(html, /id="read"/, 'no button that only writes to a hidden region');
});

// The page a coding agent fixes on stage: the original version only, with
// no hint of the fix and no forbidden characters.
test('the patient page has the problems and no hint of the fix', async () => {
  const html = await readFile(new URL('../patient/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, FORBIDDEN);
  assert.doesNotMatch(html, /<script[^>]+\bsrc=|\b(fetch|XMLHttpRequest|import)\s*\(/, 'loads nothing');
  assert.match(html, /document\.addEventListener\("click"/, 'trackers listen to every click');
  for (const hint of ['<dialog', 'showModal', 'commandfor', 'popover', 'scheduler', 'yield', 'requestIdleCallback', 'loading="lazy"', 'facade', 'IntersectionObserver', ':has(']) {
    assert.ok(!html.includes(hint), `no hint of the fix: ${hint}`);
  }
});
