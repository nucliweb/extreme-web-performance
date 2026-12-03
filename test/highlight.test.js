// Syntax highlighting of the code a slide shows.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { highlightSql } from '../src/highlight.js';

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
