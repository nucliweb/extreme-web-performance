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
      takeaway: "Trasmed és l'únic que suspèn les tres mètriques, a l'origen i a la portada, i quan es van prendre aquestes dades els valors feia sis setmanes que es mantenien estables.",
      source: 'Font: CrUX API, mòbil, percentil 75, 28 dies fins al {date}.',
      notes: [
        "Per triar el lloc que analitzarem he consultat les dades de camp de CrUX, el Chrome UX Report: mètriques d'usuaris reals de Chrome, agregades durant 28 dies. Faig servir el mòbil i el percentil 75, que és el valor amb què Google decideix si una pàgina ofereix una bona experiència.",
        'He consultat una seixantena de llocs vinculats a Menorca. La majoria no tenen prou trànsit per aparèixer a CrUX. Els llocs institucionals i la premsa que hi apareixen aproven les tres mètriques. A la taula hi ha els que en suspenen alguna.',
        "Trasmed és l'únic que suspèn LCP, INP i CLS, tant a l'origen com a la portada, i quan es van prendre les dades feia setmanes que els valors no es movien. Baleària també les suspèn totes tres, però el seu LCP millorava setmana a setmana. Per això Trasmed és un bon cas: les dades de camp deien que el problema hi era cada dia, i la traça ens ajudarà a entendre per què.",
        'I una cosa important: això no és una crítica. Quan analitzo un lloc real, la pregunta sempre és què hi trobem i com es podria millorar.',
      ],
    },
    es: {
      title: '¿Por qué Trasmed?',
      caption: 'Sitios de Menorca que suspenden alguna Core Web Vital. Datos de campo de CrUX, móvil, percentil 75.',
      columns: { site: 'Sitio', link: 'Vínculo con Menorca', lcp: 'LCP', inp: 'INP', cls: 'CLS' },
      sites: {
        trasmed: 'Ferris a Mahón y Ciutadella',
        balearia: 'Ferris Ciutadella–Alcúdia y Barcelona–Ciutadella',
        artiem: 'Cadena hotelera nacida en Menorca',
        ria: 'Calzado menorquín',
        xoroi: 'Lugar emblemático de la isla',
      },
      chosen: 'Elegido',
      pass: 'aprueba',
      fail: 'suspende',
      takeaway: 'Trasmed es el único que suspende las tres métricas, en el origen y en la portada, y cuando se tomaron estos datos los valores llevaban seis semanas estables.',
      source: 'Fuente: CrUX API, móvil, percentil 75, 28 días hasta el {date}.',
      notes: [
        'Para elegir el sitio que analizaremos he consultado los datos de campo de CrUX, el Chrome UX Report: métricas de usuarios y usuarias reales de Chrome, agregadas durante 28 días. Uso el móvil y el percentil 75, que es el valor con el que Google decide si una página ofrece una buena experiencia.',
        'He consultado unos sesenta sitios vinculados a Menorca. La mayoría no tienen suficiente tráfico para aparecer en CrUX. Los sitios institucionales y la prensa que aparecen aprueban las tres métricas. En la tabla están los que suspenden alguna.',
        'Trasmed es el único que suspende LCP, INP y CLS, tanto en el origen como en la portada, y cuando se tomaron los datos hacía semanas que los valores no se movían. Baleària también las suspende las tres, pero su LCP mejoraba semana a semana. Por eso Trasmed es un buen caso: los datos de campo decían que el problema estaba ahí cada día, y la traza nos ayudará a entender por qué.',
        'Y una cosa importante: esto no es una crítica. Cuando analizo un sitio real, la pregunta siempre es qué encontramos y cómo se podría mejorar.',
      ],
    },
    en: {
      title: 'Why Trasmed?',
      caption: 'Menorca sites that fail at least one Core Web Vital. CrUX field data, mobile, 75th percentile.',
      columns: { site: 'Site', link: 'Link to Menorca', lcp: 'LCP', inp: 'INP', cls: 'CLS' },
      sites: {
        trasmed: 'Ferries to Maó and Ciutadella',
        balearia: 'Ferries Ciutadella–Alcúdia and Barcelona–Ciutadella',
        artiem: 'Hotel chain born in Menorca',
        ria: 'Menorcan footwear',
        xoroi: 'Landmark of the island',
      },
      chosen: 'Chosen',
      pass: 'passes',
      fail: 'fails',
      takeaway: 'Trasmed is the only one that fails all three metrics, for the origin and for the home page, and when this data was taken its values had been stable for six weeks.',
      source: 'Source: CrUX API, mobile, 75th percentile, 28 days up to {date}.',
      notes: [
        'To choose the site we will analyze, I checked the CrUX field data, the Chrome UX Report: metrics from real Chrome users, aggregated over 28 days. I use mobile and the 75th percentile, the value Google uses to decide whether a page offers a good experience.',
        'I checked about sixty sites linked to Menorca. Most of them do not have enough traffic to appear in CrUX. The institutional and press sites that do appear pass all three metrics. The table shows the ones that fail at least one.',
        'Trasmed is the only one that fails LCP, INP and CLS, both for the origin and for the home page, and when the data was taken its values had not moved for weeks. Baleària also fails all three, but its LCP was improving week after week. That makes Trasmed a good case: the field data said the problem was there every day, and the trace will help us understand why.',
        'And one important thing: this is not criticism. When I analyze a real site, the question is always what we find and how it could improve.',
      ],
    },
  },
};
