// Rules for the content of the deck: the source language is complete, every
// translation has exactly its keys, and no text breaks the writing rules.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slides } from '../src/slides/index.js';
import { ui } from '../src/ui.js';
import { SOURCE_LANG, LANGS, PILLARS, SECTIONS } from '../src/config.js';
import { keyPaths, strings, FORBIDDEN, parsePillarMarks } from '../src/i18n.js';

const presentLanguages = () =>
  LANGS.filter((lang) => ui[lang] || slides.some((slide) => slide.text[lang]));

test('every slide has text in the source language', () => {
  for (const slide of slides) assert.ok(slide.text[SOURCE_LANG], `${slide.id} has no ${SOURCE_LANG} text`);
});

test('slide ids are unique and safe to use in a URL', () => {
  const ids = slides.map((slide) => slide.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('every slide belongs to a known section', () => {
  for (const slide of slides) assert.ok(SECTIONS.includes(slide.section), `${slide.id}: unknown section ${slide.section}`);
});

test('a language that is present has exactly the keys of the source language', () => {
  for (const lang of presentLanguages().filter((lang) => lang !== SOURCE_LANG)) {
    assert.ok(ui[lang], `ui has no ${lang} strings`);
    assert.deepEqual(keyPaths(ui[lang]), keyPaths(ui[SOURCE_LANG]), `ui: ${lang} keys differ from ${SOURCE_LANG}`);
    for (const slide of slides) {
      assert.ok(slide.text[lang], `${slide.id} has no ${lang} text`);
      assert.deepEqual(keyPaths(slide.text[lang]), keyPaths(slide.text[SOURCE_LANG]), `${slide.id}: ${lang} keys differ from ${SOURCE_LANG}`);
    }
  }
});

test('no text contains an em dash or an emoji', () => {
  const sources = [['ui', ui], ...slides.map((slide) => [slide.id, slide.text])];
  for (const [name, source] of sources) {
    for (const value of strings(source)) assert.doesNotMatch(value, FORBIDDEN, `${name}: "${value}"`);
  }
});

// The talk was given on 18 December 2026: the deck is read afterwards, so no
// text speaks as if it were happening on stage.
test('no text speaks of the talk as live', () => {
  const LIVE = /\ben direct[eo]\b|\blive demo\b|\bnow, live\b|\b(see|write) it live\b/i;
  for (const slide of slides) {
    for (const value of strings(slide.text)) assert.doesNotMatch(value, LIVE, `${slide.id}: "${value}"`);
  }
});

test('the forbidden pattern catches em dashes and emojis but allows en dashes in ranges', () => {
  assert.match('una pausa — llarga', FORBIDDEN);
  assert.match('a—b', FORBIDDEN);
  assert.match('molt bé \u{1F680}', FORBIDDEN);
  assert.doesNotMatch('2–3 segons', FORBIDDEN);
});

test('the cover title marks every pillar exactly once, in every language', () => {
  const cover = slides.find((slide) => slide.id === 'cover');
  for (const lang of presentLanguages()) {
    const marks = parsePillarMarks(cover.text[lang].title).filter((part) => part.pillar);
    assert.deepEqual(marks.map((mark) => mark.pillar).toSorted(), [...PILLARS].toSorted(), `cover title in ${lang}`);
  }
});
