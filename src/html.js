// A tagged template that escapes every interpolated value unless it was
// already produced by html`` or marked with raw(). Arrays are joined.
class Raw {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
}

export const raw = (value) => new Raw(String(value));

export const escape = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const render = (value) => {
  if (value === null || value === undefined || value === false) return '';
  if (value instanceof Raw) return value.value;
  if (Array.isArray(value)) return value.map(render).join('');
  return escape(value);
};

export const html = (strings, ...values) =>
  raw(strings.reduce((out, string, i) => out + string + (i < values.length ? render(values[i]) : ''), ''));
