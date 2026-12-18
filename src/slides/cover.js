import { readFileSync } from 'node:fs';
import { html, raw } from '../html.js';
import { parsePillarMarks } from '../i18n.js';
import { PILLARS } from '../config.js';

// The GDG Menorca logo goes inline, so its text follows the theme of the
// deck; role="img" and its label stand for the whole drawing.
const logo = readFileSync(new URL('../assets/gdg-menorca.svg', import.meta.url), 'utf8')
  .replace(/<!--[\s\S]*?-->\s*/g, '')
  .replace('<svg ', '<svg class="cover-logo" role="img" aria-label="Google Developer Groups Menorca" ');

// The official title of the talk. Each "next" highlights the words of one
// pillar, in the order of the talk, whatever their order in the sentence.
export default {
  id: 'cover',
  section: 'opening',
  headingLevel: 1,
  render: ({ t }) => html`
    <div class="cover-main">
      <h1 class="cover-title">${parsePillarMarks(t.title).map((part) =>
        part.pillar
          ? html`<mark class="pillar" data-pillar="${part.pillar}" data-step="${PILLARS.indexOf(part.pillar) + 1}">${part.text}</mark>`
          : part.text,
      )}</h1>
    </div>
    <div class="cover-footer">
      <p class="cover-byline">${t.byline}</p>
      ${raw(logo)}
    </div>
  `,
  text: {
    ca: {
      title: "Optimització de rendiment web {extrem:extrem}, {cwv:Core Web Vitals} i l'evolució dels estàndards {modern:moderns} de frontend",
      byline: 'Joan León',
      description:
        'Anàlisi a fons de traces amb Chrome DevTools i Perfetto, Core Web Vitals i estàndards moderns de frontend amb Modern Web Guidance. Xerrada de Joan León al DevFest Menorca 2026.',
      notes: [
        'Hola a tothom. Soc Joan León i aquesta xerrada va de rendiment web quan les eines habituals ja no expliquen per què una pàgina va lenta.',
        'La xerrada té tres parts. Primer, les Core Web Vitals, perquè tothom parteixi de la mateixa base. Després, la part extrema: traces reals amb Chrome DevTools i Perfetto. I per acabar, la part moderna: cap a on evoluciona la plataforma i com ens ajuda a resoldre problemes de rendiment.',
      ],
    },
    es: {
      title: 'Optimización de rendimiento web {extrem:extremo}, {cwv:Core Web Vitals} y la evolución de los estándares {modern:modernos} de frontend',
      byline: 'Joan León',
      description:
        'Análisis a fondo de trazas con Chrome DevTools y Perfetto, Core Web Vitals y estándares modernos de frontend con Modern Web Guidance. Charla de Joan León en el DevFest Menorca 2026.',
      notes: [
        'Hola a todos. Soy Joan León y esta charla va de rendimiento web cuando las herramientas habituales ya no explican por qué una página va lenta.',
        'La charla tiene tres partes. Primero, las Core Web Vitals, para que todo el mundo parta de la misma base. Después, la parte extrema: trazas reales con Chrome DevTools y Perfetto. Y para acabar, la parte moderna: hacia dónde evoluciona la plataforma y cómo nos ayuda a resolver problemas de rendimiento.',
      ],
    },
    en: {
      title: '{extrem:Extreme} web performance optimization, {cwv:Core Web Vitals} and the evolution of {modern:modern} frontend standards',
      byline: 'Joan León',
      description:
        'An in-depth look at traces with Chrome DevTools and Perfetto, Core Web Vitals and modern frontend standards with Modern Web Guidance. A talk by Joan León at DevFest Menorca 2026.',
      notes: [
        "Hi everyone. I'm Joan León, and this talk is about web performance when the usual tools no longer explain why a page is slow.",
        'The talk has three parts. First, the Core Web Vitals, so that everyone starts from the same base. Then the extreme part: real traces with Chrome DevTools and Perfetto. And to finish, the modern part: where the platform is going and how it helps us solve performance problems.',
      ],
    },
  },
};
