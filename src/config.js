// Languages of the deck, in the order of the language switcher. Catalan is the
// source: it is written first and every translation must have exactly its keys.
export const LANGS = ['ca', 'es', 'en'];
export const SOURCE_LANG = 'ca';

// Name of each language in that language, for the switcher and the root page.
export const LANGUAGE_NAMES = { ca: 'Català', es: 'Castellano', en: 'English' };

// The three pillars of the talk, in the order they are presented.
export const PILLARS = ['cwv', 'extrem', 'modern'];

// Every slide belongs to a pillar, to the opening or to the closing.
export const SECTIONS = ['opening', ...PILLARS, 'closing'];

// Where the deck is published. Only absolute URLs (canonical, hreflang) use it;
// every internal link is relative, so the deck works under any base path.
export const DEFAULT_SITE_URL = 'https://nucliweb.github.io/extreme-web-performance/';

// Core Web Vitals thresholds at the 75th percentile: up to THRESHOLDS is a
// good experience, above POOR_THRESHOLDS a poor one, in between it needs
// improvement. LCP and INP in milliseconds, CLS unitless.
export const THRESHOLDS = { lcp: 2500, inp: 200, cls: 0.1 };
export const POOR_THRESHOLDS = { lcp: 4000, inp: 500, cls: 0.25 };
