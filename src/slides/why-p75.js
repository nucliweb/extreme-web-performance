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
    es: {
      title: '¿Por qué el percentil 75?',
      lead: 'Veinte visitas de ejemplo a la misma página, ordenadas por LCP.',
      caption: 'Veinte visitas de ejemplo, ordenadas por LCP.',
      columns: { visit: 'Visita', rating: 'Valoración' },
      zones: { good: 'Bueno', mid: 'Necesita mejorar', poor: 'Malo' },
      readings: {
        fastest: {
          label: 'La visita más rápida',
          summary: 'La que vemos cuando lo probamos con nuestro portátil y nuestra fibra.',
        },
        p50: {
          label: 'Mediana (p50)',
          summary: 'Aprueba, pero la mitad de las visitas van más lentas.',
        },
        p75: {
          label: 'Percentil 75 (p75)',
          summary: 'Tres de cada cuatro visitas tardan {value} o menos, y eso ya no es bueno.',
        },
      },
      takeaway: 'Google mira el p75: para que una página apruebe, tres de cada cuatro visitas tienen que ser buenas.',
      notes: [
        'Los datos de campo no son un número: son miles de visitas, cada una con su dispositivo y su red. Aquí tenemos veinte de ejemplo, ordenadas de la más rápida a la más lenta según el LCP. Las líneas marcan los umbrales: 2,5 segundos para ser bueno y 4 segundos para no ser malo.',
        'Si nos quedamos con la visita más rápida, 1,1 segundos, parece que todo va bien. Pero esa es la que vemos cuando probamos la página con nuestro portátil y nuestra conexión, y no representa a nadie más.',
        'La mediana, el percentil 50, es la visita del medio: 2,1 segundos. Aprueba, pero significa que la mitad de las visitas van más lentas que eso.',
        'El percentil 75 es la visita que deja tres cuartas partes por debajo: si ordenamos las veinte, es la decimoquinta. Aquí es 2,6 segundos, y por tanto esta página no aprueba el LCP, aunque la mediana sí.',
        'Por eso Google usa el percentil 75: obliga a que la gran mayoría de visitas sean buenas, sin que unas pocas visitas extremas, como la de 6,2 segundos, lo decidan todo. CrUX lo calcula con las visitas de las personas que usan Chrome y comparten sus estadísticas de uso, de los últimos 28 días, separando móvil y escritorio.',
      ],
    },
    en: {
      title: 'Why the 75th percentile?',
      lead: 'Twenty example visits to the same page, sorted by LCP.',
      caption: 'Twenty example visits, sorted by LCP.',
      columns: { visit: 'Visit', rating: 'Rating' },
      zones: { good: 'Good', mid: 'Needs improvement', poor: 'Poor' },
      readings: {
        fastest: {
          label: 'The fastest visit',
          summary: 'The one we see when we test on our own laptop and fiber connection.',
        },
        p50: {
          label: 'Median (p50)',
          summary: 'It passes, but half of the visits are slower.',
        },
        p75: {
          label: '75th percentile (p75)',
          summary: 'Three out of four visits take {value} or less, and that is no longer good.',
        },
      },
      takeaway: 'Google looks at the p75: for a page to pass, three out of four visits have to be good.',
      notes: [
        "Field data isn't a single number: it's thousands of visits, each with its own device and network. Here we have twenty examples, sorted from fastest to slowest by LCP. The lines mark the thresholds: 2.5 seconds to be good and 4 seconds to not be poor.",
        "If we keep only the fastest visit, 1.1 seconds, everything looks fine. But that's the one we see when we test the page on our own laptop and connection, and it doesn't represent anyone else.",
        'The median, the 50th percentile, is the visit in the middle: 2.1 seconds. It passes, but it means half of the visits are slower than that.',
        "The 75th percentile is the visit that leaves three quarters of the visits below it: if we sort all twenty, it's the fifteenth. Here it's 2.6 seconds, so this page doesn't pass LCP, even though the median does.",
        "That's why Google uses the 75th percentile: it requires the vast majority of visits to be good, without a few extreme visits, like the 6.2-second one, deciding everything. CrUX calculates it from the visits of people who use Chrome and share their usage statistics, over the last 28 days, with mobile and desktop counted separately.",
      ],
    },
  },
};
