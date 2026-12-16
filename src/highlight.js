// Syntax highlighting of the code a slide shows, done at build time so the
// page ships no highlighter. The code stays as it is: each token only gets a
// span with its kind, which the styles color. Color is an aid here, never
// the only carrier of meaning: the code reads the same without it.
import { html, escape, raw } from './html.js';

const SQL_KEYWORDS = new Set([
  'WITH', 'AS', 'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'EXISTS', 'IN', 'IS', 'NULL',
  'JOIN', 'LEFT', 'INNER', 'ON', 'USING', 'GROUP', 'BY', 'ORDER', 'OVER', 'PARTITION',
  'HAVING', 'LIMIT', 'DISTINCT', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'LIKE', 'ASC', 'DESC',
]);

// One pattern per kind of token, tried in this order at each position:
// comments and strings first, so what they hold is never read as code.
const SQL_TOKENS = /(--[^\n]*)|('(?:[^']|'')*')|(\b\d+(?:\.\d+)?(?:e\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/g;

const span = (kind, value) => html`<span class="tok-${kind}">${value}</span>`;

// Keywords are the ones written in capitals, as the deck writes SQL, so a
// column such as `end` stays a name.
export const highlightSql = (code) => {
  let out = '';
  let last = 0;
  for (const match of code.matchAll(SQL_TOKENS)) {
    const [token, comment, string, number, call, word] = match;
    out += escape(code.slice(last, match.index));
    last = match.index + token.length;
    if (comment) out += span('comment', comment);
    else if (string) out += span('string', string);
    else if (number) out += span('number', number);
    else if (call && !SQL_KEYWORDS.has(call)) out += span('function', call);
    else if (SQL_KEYWORDS.has(call ?? word)) out += span('keyword', call ?? word);
    else out += escape(token);
  }
  return raw(out + escape(code.slice(last)));
};

// HTML: comments, tag names, attribute names and their values. Text between
// tags stays plain.
const HTML_TOKENS = /(<!--[\s\S]*?-->)|<(\/?)([A-Za-z][\w-]*)([^>]*)>/g;
const HTML_ATTRS = /([A-Za-z_:][\w:.-]*)(?:=("[^"]*"|'[^']*'|[^\s"'>]+))?/g;

const highlightAttrs = (attrs) => {
  let out = '';
  let last = 0;
  for (const match of attrs.matchAll(HTML_ATTRS)) {
    const [token, name, value] = match;
    out += escape(attrs.slice(last, match.index));
    last = match.index + token.length;
    out += span('attr', name);
    if (value !== undefined) out += `=${span('string', value)}`;
  }
  return out + escape(attrs.slice(last));
};

export const highlightHtml = (code) => {
  let out = '';
  let last = 0;
  for (const match of code.matchAll(HTML_TOKENS)) {
    const [token, comment, slash, name, attrs] = match;
    out += escape(code.slice(last, match.index));
    last = match.index + token.length;
    if (comment) out += span('comment', comment);
    else out += `${escape(`<${slash}`)}${span('tag', name)}${highlightAttrs(attrs)}${escape('>')}`;
  }
  return raw(out + escape(code.slice(last)));
};

// CSS: comments, at-rules, strings, property names (a name followed by a
// colon and a space, as the deck writes them) and pseudo-classes. Selectors
// and values stay plain.
const CSS_TOKENS = /(\/\*[\s\S]*?\*\/)|(@[\w-]+)|("[^"]*"|'[^']*')|([\w-]+)(?=:\s)|(::?[A-Za-z][\w-]*)/g;

export const highlightCss = (code) => {
  let out = '';
  let last = 0;
  for (const match of code.matchAll(CSS_TOKENS)) {
    const [token, comment, atRule, string, property, pseudo] = match;
    out += escape(code.slice(last, match.index));
    last = match.index + token.length;
    if (comment) out += span('comment', comment);
    else if (atRule) out += span('keyword', atRule);
    else if (string) out += span('string', string);
    else if (property) out += span('attr', property);
    else out += span('function', pseudo);
  }
  return raw(out + escape(code.slice(last)));
};

// JavaScript: comments, strings, numbers, keywords and the names that are
// called, also through optional chaining (name?.()). Other names stay plain.
const JS_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of', 'in', 'while',
  'new', 'async', 'await', 'true', 'false', 'null', 'undefined', 'typeof', 'import', 'export', 'from',
]);
const JS_TOKENS = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*(?:\?\.)?\()|([A-Za-z_$][\w$]*)/g;

export const highlightJs = (code) => {
  let out = '';
  let last = 0;
  for (const match of code.matchAll(JS_TOKENS)) {
    const [token, comment, string, number, call, word] = match;
    out += escape(code.slice(last, match.index));
    last = match.index + token.length;
    if (comment) out += span('comment', comment);
    else if (string) out += span('string', string);
    else if (number) out += span('number', number);
    else if (JS_KEYWORDS.has(call ?? word)) out += span('keyword', call ?? word);
    else if (call) out += span('function', call);
    else out += escape(token);
  }
  return raw(out + escape(code.slice(last)));
};
