import { THRESHOLDS, POOR_THRESHOLDS } from './config.js';

// The value below which p percent of the values fall, by nearest rank: sort
// the visits and take the one at position ceil(p / 100 * n). It is how the
// deck explains a percentile, and it needs no interpolation.
export const percentile = (values, p) => {
  const sorted = values.toSorted((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)];
};

// Whether a value at the 75th percentile is a good experience, needs
// improvement (mid) or is poor.
export const zoneOf = (metric, value) =>
  value <= THRESHOLDS[metric] ? 'good' : value <= POOR_THRESHOLDS[metric] ? 'mid' : 'poor';

// LCP in seconds, INP in milliseconds and CLS without unit, as each language
// writes them. Values come in milliseconds for LCP and INP.
export const metricFormatter = (locale) => {
  const seconds = new Intl.NumberFormat(locale, { style: 'unit', unit: 'second', maximumFractionDigits: 1 });
  const milliseconds = new Intl.NumberFormat(locale, { style: 'unit', unit: 'millisecond' });
  const score = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  return (metric, value) =>
    metric === 'lcp' ? seconds.format(value / 1000) : metric === 'inp' ? milliseconds.format(value) : score.format(value);
};
