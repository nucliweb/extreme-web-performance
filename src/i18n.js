// Helpers for the text of the deck: walking translations, the writing rules,
// filling placeholders and the pillar marks of the cover title.

// Every key path of a text object, sorted: { a: { b: '' } } gives ['a.b'].
// Arrays count as a single key, so a translation may have more or fewer
// paragraphs of notes than the source.
export const keyPaths = (value, prefix = '') => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return [prefix];
  return Object.entries(value)
    .flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key))
    .toSorted();
};

// Every string inside a text object, however deep.
export const strings = (value) => {
  if (typeof value === 'string') return [value];
  if (typeof value === 'function') return [];
  if (typeof value !== 'object' || value === null) return [];
  return Object.values(value).flatMap(strings);
};

// Writing rules: no em dash (an en dash in a range such as 2–3 is fine) and no emoji.
export const FORBIDDEN = /—|\p{Extended_Pictographic}/u;

// "Dades fins al {date}" with { date: '29/11' } gives "Dades fins al 29/11".
export const fill = (template, values) =>
  template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));

// The cover title marks the words of each pillar as {pillar:words}, so every
// language can place them wherever its grammar needs. Returns the plain parts
// and the marked parts in order.
export const parsePillarMarks = (title) => {
  const parts = [];
  let last = 0;
  for (const match of title.matchAll(/\{(\w+):([^}]+)\}/g)) {
    if (match.index > last) parts.push({ text: title.slice(last, match.index) });
    parts.push({ pillar: match[1], text: match[2] });
    last = match.index + match[0].length;
  }
  if (last < title.length) parts.push({ text: title.slice(last) });
  return parts;
};

// The title without its marks, for the document title and metadata.
export const plainTitle = (title) => parsePillarMarks(title).map((part) => part.text).join('');
