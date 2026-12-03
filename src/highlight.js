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
