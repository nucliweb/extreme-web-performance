import { html } from '../html.js';
import { fill } from '../i18n.js';
import { THRESHOLDS, POOR_THRESHOLDS } from '../config.js';
import { percentile, zoneOf, metricFormatter } from '../metrics.js';

// Why the 75th percentile: twenty example visits to one page, sorted by LCP,
// read three ways. The visits are chosen so the median passes and the p75
// does not, which is the point of the slide. The chart is for sighted
// readers; the table under it holds the same values for everyone else and
// for the text view.
const VISITS = [1100, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2900, 3300, 3900, 4800, 6200];
const SCALE = 6500;
const READINGS = {
  fastest: Math.min(...VISITS),
  p50: percentile(VISITS, 50),
  p75: percentile(VISITS, 75),
};
// The visit each percentile lands on, by its position in the sorted list.
const MARKS = new Map(['p50', 'p75'].map((reading) => [VISITS.indexOf(READINGS[reading]), reading]));

const share = (value) => (value / SCALE).toFixed(3);

export default {
  id: 'why-p75',
  section: 'cwv',
  render: ({ t, locale }) => {
    const format = metricFormatter(locale);
    return html`
      <h2>${t.title}</h2>
      <p class="lead">${t.lead}</p>
      <div class="p75-layout">
        <div class="visit-chart chart-view" aria-hidden="true">
          <ol class="visit-bars">
            ${VISITS.map((value, i) => {
              const mark = MARKS.get(i);
              return html`<li class="visit-bar is-${zoneOf('lcp', value)}"${mark ? html` data-mark="${mark}"` : ''} style="--share: ${share(value)}">${mark ? html`<span class="visit-mark">${mark}</span>` : ''}</li>`;
            })}
          </ol>
          ${[THRESHOLDS.lcp, POOR_THRESHOLDS.lcp].map((limit) => html`<span class="visit-threshold" style="--share: ${share(limit)}"><span>${format('lcp', limit)}</span></span>`)}
        </div>
        <div class="chart-data">
        <table class="chart-table">
          <caption>${t.caption}</caption>
          <thead><tr><th scope="col">${t.columns.visit}</th><th scope="col" class="num">LCP</th><th scope="col">${t.columns.rating}</th></tr></thead>
          <tbody>
            ${VISITS.map((value, i) => {
              const mark = MARKS.get(i);
              return html`<tr><th scope="row">${i + 1}</th><td class="num">${format('lcp', value)}</td><td>${t.zones[zoneOf('lcp', value)]}${mark ? `, ${t.readings[mark].label}` : ''}</td></tr>`;
            })}
          </tbody>
        </table>
        </div>
        <ol class="readings" data-build="cumulative">
          ${Object.entries(READINGS).map(([reading, value]) => {
            const r = t.readings[reading];
            const formatted = format('lcp', value);
            return html`
            <li class="reading" data-reading="${reading}">
              <h3>${r.label}<span class="visually-hidden">:</span> <span class="reading-value is-${zoneOf('lcp', value)}">${formatted}</span></h3>
              <p class="frame-summary">${fill(r.summary, { value: formatted })}</p>
            </li>`;
          })}
        </ol>
      </div>
      <p class="takeaway">${t.takeaway}</p>
    `;
  },
  text: {
    ca: {
      title: 'Per què el percentil 75?',
      lead: "Vint visites d'exemple a la mateixa pàgina, ordenades per LCP.",
      caption: "Vint visites d'exemple, ordenades per LCP.",
      columns: { visit: 'Visita', rating: 'Valoració' },
      zones: { good: 'Bo', mid: 'Cal millorar', poor: 'Dolent' },
      readings: {
        fastest: {
          label: 'La visita més ràpida',
          summary: 'La que veiem quan ho provem amb el nostre portàtil i la nostra fibra.',
        },
        p50: {
          label: 'Mediana (p50)',
          summary: 'Aprova, però la meitat de les visites van més lentes.',
        },
        p75: {
          label: 'Percentil 75 (p75)',
          summary: 'Tres de cada quatre visites tarden {value} o menys, i això ja no és bo.',
        },
      },
      takeaway: 'Google mira el p75: perquè una pàgina aprovi, tres de cada quatre visites han de ser bones.',
      notes: [
        "Les dades de camp no són un número: són milers de visites, cadascuna amb el seu dispositiu i la seva xarxa. Aquí en tenim vint d'exemple, ordenades de la més ràpida a la més lenta segons l'LCP. Les línies marquen els llindars: 2,5 segons per ser bo i 4 segons per no ser dolent.",
        "Si ens quedem amb la visita més ràpida, 1,1 segons, sembla que tot va bé. Però aquesta és la que veiem quan provem la pàgina amb el nostre portàtil i la nostra connexió, i no representa ningú més.",
        "La mediana, el percentil 50, és la visita del mig: 2,1 segons. Aprova, però vol dir que la meitat de les visites van més lentes que això.",
        "El percentil 75 és la visita que deixa tres quartes parts per sota: si ordenem les vint, és la quinzena. Aquí és 2,6 segons, i per tant aquesta pàgina no aprova l'LCP, encara que la mediana sí.",
        "Per això Google fa servir el percentil 75: obliga que la gran majoria de visites siguin bones, sense que unes poques visites extremes, com la de 6,2 segons, ho decideixin tot. CrUX el calcula amb les visites de les persones que fan servir Chrome i en comparteixen les estadístiques d'ús, dels últims 28 dies, separant mòbil i escriptori.",
      ],
    },
  },
};
