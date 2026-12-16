// Syntax highlighting of the code a slide shows.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { highlightSql, highlightHtml, highlightCss, highlightJs } from '../src/highlight.js';

const text = (markup) =>
  String(markup)
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

const SQL = `-- Clicks, in ms.
WITH clicks AS (
  SELECT ts, ROUND(dur / 1e6, 1) AS ms
  FROM slice
  WHERE name = 'EventDispatch' AND dur > 1e6
)
SELECT ROW_NUMBER() OVER (ORDER BY ts) AS click FROM clicks`;

test('keeps the code as it is: only spans are added', () => {
  assert.equal(text(highlightSql(SQL)), SQL);
});

test('marks comments, keywords, strings, numbers and function names', () => {
  const html = String(highlightSql(SQL));
  assert.match(html, /<span class="tok-comment">-- Clicks, in ms\.<\/span>/);
  for (const keyword of ['WITH', 'AS', 'SELECT', 'FROM', 'WHERE', 'AND', 'OVER', 'ORDER', 'BY']) {
    assert.match(html, new RegExp(`<span class="tok-keyword">${keyword}</span>`), keyword);
  }
  assert.match(html, /<span class="tok-string">&#39;EventDispatch&#39;<\/span>/);
  assert.match(html, /<span class="tok-number">1e6<\/span>/);
  assert.match(html, /<span class="tok-number">1<\/span>\)/);
  assert.match(html, /<span class="tok-function">ROUND<\/span>\(/);
  assert.match(html, /<span class="tok-function">ROW_NUMBER<\/span>\(/);
});

test('leaves names alone: columns, tables and aliases are plain text', () => {
  const html = String(highlightSql(SQL));
  for (const name of ['clicks', 'ts', 'dur', 'slice', 'name', 'ms', 'click']) {
    assert.doesNotMatch(html, new RegExp(`<span class="tok-\\w+">${name}</span>`), name);
  }
});

test('a keyword inside a string or a comment stays part of it, and markup is escaped', () => {
  const html = String(highlightSql(`SELECT 'a AND b' -- WHERE x < 1 & y\nFROM t`));
  assert.match(html, /<span class="tok-string">&#39;a AND b&#39;<\/span>/);
  assert.match(html, /<span class="tok-comment">-- WHERE x &lt; 1 &amp; y<\/span>/);
  assert.equal(text(html), `SELECT 'a AND b' -- WHERE x < 1 & y\nFROM t`);
});

test('a quote doubled inside a string does not end it', () => {
  assert.match(String(highlightSql(`SELECT 'it''s'`)), /<span class="tok-string">&#39;it&#39;&#39;s&#39;<\/span>/);
});

const HTML = `<!-- The menu is in the page from the start. -->
<button commandfor="menu" command="show-modal">Menú</button>
<dialog id="menu" aria-label="Menú principal">
  <nav>…</nav>
</dialog>`;

test('HTML: keeps the code as it is and marks comments, tag names, attribute names and values', () => {
  const html = String(highlightHtml(HTML));
  assert.equal(text(html), HTML);
  assert.match(html, /<span class="tok-comment">&lt;!-- The menu is in the page from the start\. --&gt;<\/span>/);
  for (const tag of ['button', 'dialog', 'nav']) assert.match(html, new RegExp(`&lt;<span class="tok-tag">${tag}</span>`), tag);
  assert.match(html, /&lt;\/<span class="tok-tag">dialog<\/span>&gt;/);
  for (const attr of ['commandfor', 'command', 'id', 'aria-label']) assert.match(html, new RegExp(` <span class="tok-attr">${attr}</span>=`), attr);
  assert.match(html, /=<span class="tok-string">&quot;show-modal&quot;<\/span>/);
  // Text between tags stays plain.
  assert.doesNotMatch(html, /<span class="tok-\w+">Menú<\/span>/);
});

const CSS = `/* No scroll behind the open menu. */
html:has(#menu[open]) { overflow: hidden; }
@starting-style {
  #menu[open] { opacity: 0; }
}`;

test('CSS: keeps the code as it is and marks comments, at-rules, pseudo-classes and properties', () => {
  const html = String(highlightCss(CSS));
  assert.equal(text(html), CSS);
  assert.match(html, /<span class="tok-comment">\/\* No scroll behind the open menu\. \*\/<\/span>/);
  assert.match(html, /<span class="tok-keyword">@starting-style<\/span>/);
  assert.match(html, /html<span class="tok-function">:has<\/span>\(/);
  for (const property of ['overflow', 'opacity']) assert.match(html, new RegExp(`<span class="tok-attr">${property}</span>:`), property);
  // Values and selectors stay plain.
  for (const plain of ['hidden', 'html', 'open']) assert.doesNotMatch(html, new RegExp(`<span class="tok-\\w+">${plain}</span>`), plain);
});

const JS = `// Plan B where scheduler.yield() is missing.
const yieldToMain = () =>
  globalThis.scheduler?.yield?.() ??
  new Promise((resolve) => setTimeout(resolve, 0));

button.addEventListener('click', async () => {
  await yieldToMain();
});`;

test('JavaScript: keeps the code as it is and marks comments, keywords, strings, numbers and calls', () => {
  const html = String(highlightJs(JS));
  assert.equal(text(html), JS);
  assert.match(html, /<span class="tok-comment">\/\/ Plan B where scheduler\.yield\(\) is missing\.<\/span>/);
  for (const keyword of ['const', 'new', 'async', 'await']) assert.match(html, new RegExp(`<span class="tok-keyword">${keyword}</span>`), keyword);
  assert.match(html, /<span class="tok-string">&#39;click&#39;<\/span>/);
  assert.match(html, /<span class="tok-number">0<\/span>/);
  // A call, also an optional one, and a method.
  for (const call of ['yield', 'setTimeout', 'addEventListener', 'yieldToMain']) assert.match(html, new RegExp(`<span class="tok-function">${call}</span>`), call);
  // Names that are not called stay plain.
  for (const plain of ['globalThis', 'scheduler', 'resolve', 'button']) assert.doesNotMatch(html, new RegExp(`<span class="tok-\\w+">${plain}</span>`), plain);
});
