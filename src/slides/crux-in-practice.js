import { html } from '../html.js';

// Where to read CrUX field data and what origin and URL mean. The tools go
// from the quick check to the one we use in the Extrem block.
const TOOLS = [
  { id: 'pagespeed', name: 'PageSpeed Insights', href: 'https://pagespeed.web.dev/' },
  { id: 'crux-vis', name: 'CrUX Vis', href: 'https://cruxvis.withgoogle.com/' },
  { id: 'crux-api', name: 'CrUX API', href: 'https://developer.chrome.com/docs/crux/api' },
  { id: 'devtools', name: 'Chrome DevTools', href: 'https://developer.chrome.com/docs/devtools/performance/overview' },
];
const SCOPES = ['origin', 'url'];

export default {
  id: 'crux-in-practice',
  section: 'cwv',
  render: ({ t }) => html`
    <h2>${t.title}</h2>
    <div class="crux-practice">
      <ul class="crux-tools">
        ${TOOLS.map((tool) => html`
        <li class="crux-tool" data-tool="${tool.id}">
          <h3><a href="${tool.href}" lang="en">${tool.name}</a></h3>
          <p>${t.tools[tool.id]}</p>
        </li>`)}
      </ul>
      <div class="crux-scopes">
        <h3>${t.scopesTitle}</h3>
        ${SCOPES.map((scope) => html`
        <div class="crux-scope" data-scope="${scope}">
          <p class="card-label">${t.scopes[scope].label}</p>
          <p>${t.scopes[scope].description}</p>
        </div>`)}
      </div>
    </div>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'CrUX a la pràctica',
      tools: {
        pagespeed: "La consulta ràpida: les dades de camp d'una URL i del seu origen, en mòbil i escriptori, a sobre de l'informe de Lighthouse.",
        'crux-vis': "L'evolució setmana a setmana, per veure si una mètrica millora o empitjora.",
        'crux-api': "Les mateixes dades per a scripts, actualitzades cada dia. La comparativa de Menorca surt d'aquí.",
        devtools: 'El panell Performance posa les dades de CrUX al costat de les nostres mesures locals.',
      },
      scopesTitle: 'Origen o URL',
      scopes: {
        origin: {
          label: 'Origen',
          description: 'Totes les pàgines del lloc, agregades: per exemple, tot https://www.trasmed.com.',
        },
        url: {
          label: 'URL',
          description: "Una sola pàgina. Necessita prou trànsit; si no n'hi ha, PageSpeed Insights mostra l'origen.",
        },
      },
      takeaway: "Sense prou visites no hi ha dades: la majoria de llocs de Menorca no apareixen a CrUX.",
      notes: [
        "On trobem aquestes dades de camp? CrUX és públic, i el podem consultar de diverses maneres segons el que necessitem.",
        "PageSpeed Insights és la consulta ràpida: posem una adreça i, a sobre de l'informe de Lighthouse, ens mostra les dades de camp d'aquella URL i del seu origen, per a mòbil i per a escriptori. És la part de dalt, la que val la pena mirar primer.",
        "CrUX Vis mostra l'evolució setmana a setmana. És el que farem servir per saber si un canvi ha millorat les coses per als usuaris reals, o si una mètrica empitjora.",
        "La CrUX API dona les mateixes dades per a scripts, actualitzades cada dia amb els últims 28 dies. D'aquí surt la comparativa de llocs de Menorca que veurem a continuació.",
        "I Chrome DevTools, al panell Performance, pot posar les dades de CrUX al costat de les mesures que fem en local. És el pont entre el camp i el laboratori, i el farem servir al bloc Extrem.",
        "Una distinció important: l'origen agrupa totes les pàgines d'un lloc, i la URL és una sola pàgina. Per tenir dades d'una URL cal prou trànsit; si no n'hi ha, PageSpeed Insights ens mostra les de l'origen. I si el lloc sencer no té prou visites, no hi ha dades: és el que passa amb la majoria de llocs de Menorca.",
      ],
    },
  },
};
