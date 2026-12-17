import { html } from '../html.js';
import { fill } from '../i18n.js';
import { THRESHOLDS } from '../config.js';
import crux from '../data/crux-menorca.json' with { type: 'json' };

// Why Trasmed is the site we trace: CrUX field data for the Menorca sites
// that fail at least one Core Web Vital. The data lives in crux-menorca.json
// (refresh it with `npm run crux`); the choice is editorial and lives here.
const CHOSEN = 'trasmed';
const METRICS = ['lcp', 'inp', 'cls'];

export default {
  id: 'why-trasmed',
  section: 'cwv',
  render: ({ t, locale }) => {
    const ms = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
    const score = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const value = (metric, number) => (metric === 'cls' ? score.format(number) : `${ms.format(number)} ms`);
    const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(crux.lastDate));
    return html`
      <h2>${t.title}</h2>
      <table class="crux-table">
        <caption>${t.caption}</caption>
        <thead>
          <tr>
            <th scope="col">${t.columns.site}</th>
            <th scope="col">${t.columns.link}</th>
            ${METRICS.map((metric) => html`<th scope="col" class="num">${t.columns[metric]}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${crux.sites.map((site) => html`
            <tr${site.id === CHOSEN ? html` class="is-chosen"` : ''}>
              <th scope="row">${new URL(site.origin).hostname.replace(/^www\./, '')}${site.id === CHOSEN ? html` <span class="badge">${t.chosen}</span>` : ''}</th>
              <td>${t.sites[site.id]}</td>
              ${METRICS.map((metric) => {
                const good = site[metric] <= THRESHOLDS[metric];
                return html`<td class="num ${good ? 'is-good' : 'is-poor'}"><span class="ic ${good ? 'ic-ok' : 'ic-bad'}" aria-hidden="true"></span>${value(metric, site[metric])}<span class="visually-hidden"> (${good ? t.pass : t.fail})</span></td>`;
              })}
            </tr>`)}
        </tbody>
      </table>
      <p class="takeaway">${t.takeaway}</p>
      <p class="source">${fill(t.source, { date })}</p>
    `;
  },
  text: {
    ca: {
      title: 'Per què Trasmed?',
      caption: 'Llocs de Menorca que suspenen alguna Core Web Vital. Dades de camp de CrUX, mòbil, percentil 75.',
      columns: { site: 'Lloc', link: 'Vincle amb Menorca', lcp: 'LCP', inp: 'INP', cls: 'CLS' },
      sites: {
        trasmed: 'Ferris a Maó i Ciutadella',
        balearia: 'Ferris Ciutadella–Alcúdia i Barcelona–Ciutadella',
        artiem: 'Cadena hotelera nascuda a Menorca',
        ria: 'Calçat menorquí',
        xoroi: "Lloc emblemàtic de l'illa",
      },
      chosen: 'Triat',
      pass: 'aprova',
      fail: 'suspèn',
      takeaway: "Trasmed és l'únic que suspèn les tres mètriques, a l'origen i a la portada, i fa sis setmanes que els valors es mantenen estables.",
      source: 'Font: CrUX API, mòbil, percentil 75, 28 dies fins al {date}.',
      notes: [
        "Per triar el lloc que analitzarem he consultat les dades de camp de CrUX, el Chrome UX Report: mètriques d'usuaris reals de Chrome, agregades durant 28 dies. Faig servir el mòbil i el percentil 75, que és el valor amb què Google decideix si una pàgina ofereix una bona experiència.",
        'He consultat una seixantena de llocs vinculats a Menorca. La majoria no tenen prou trànsit per aparèixer a CrUX. Els llocs institucionals i la premsa que hi apareixen aproven les tres mètriques. A la taula hi ha els que en suspenen alguna.',
        "Trasmed és l'únic que suspèn LCP, INP i CLS, tant a l'origen com a la portada, i fa setmanes que els valors no es mouen. Baleària també les suspèn totes tres, però el seu LCP millora setmana a setmana. Per això Trasmed és un bon cas: les dades de camp diuen que el problema hi és cada dia, i la traça ens ajudarà a entendre per què.",
        'I una cosa important: això no és una crítica. Quan analitzo un lloc real, la pregunta sempre és què hi trobem i com es podria millorar.',
      ],
    },
  },
};
