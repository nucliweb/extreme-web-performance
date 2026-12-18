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
        "CrUX Vis mostra l'evolució setmana a setmana. És el que farem servir per saber si un canvi ha millorat les coses per a qui hi navega, o si una mètrica empitjora.",
        "La CrUX API dona les mateixes dades per a scripts, actualitzades cada dia amb els últims 28 dies. D'aquí surt la comparativa de llocs de Menorca que veurem a continuació.",
        "I Chrome DevTools, al panell Performance, pot posar les dades de CrUX al costat de les mesures que fem en local. És el pont entre el camp i el laboratori.",
        "Una distinció important: l'origen agrupa totes les pàgines d'un lloc, i la URL és una sola pàgina. Per tenir dades d'una URL cal prou trànsit; si no n'hi ha, PageSpeed Insights ens mostra les de l'origen. I si el lloc sencer no té prou visites, no hi ha dades: és el que passa amb la majoria de llocs de Menorca.",
      ],
    },
    es: {
      title: 'CrUX en la práctica',
      tools: {
        pagespeed: 'La consulta rápida: los datos de campo de una URL y de su origen, en móvil y escritorio, encima del informe de Lighthouse.',
        'crux-vis': 'La evolución semana a semana, para ver si una métrica mejora o empeora.',
        'crux-api': 'Los mismos datos para scripts, actualizados cada día. La comparativa de Menorca sale de aquí.',
        devtools: 'El panel Performance pone los datos de CrUX al lado de nuestras medidas locales.',
      },
      scopesTitle: 'Origen o URL',
      scopes: {
        origin: {
          label: 'Origen',
          description: 'Todas las páginas del sitio, agregadas: por ejemplo, todo https://www.trasmed.com.',
        },
        url: {
          label: 'URL',
          description: 'Una sola página. Necesita suficiente tráfico; si no lo hay, PageSpeed Insights muestra el origen.',
        },
      },
      takeaway: 'Sin suficientes visitas no hay datos: la mayoría de sitios de Menorca no aparecen en CrUX.',
      notes: [
        '¿Dónde encontramos estos datos de campo? CrUX es público, y lo podemos consultar de varias maneras según lo que necesitemos.',
        'PageSpeed Insights es la consulta rápida: ponemos una dirección y, encima del informe de Lighthouse, nos muestra los datos de campo de esa URL y de su origen, para móvil y para escritorio. Es la parte de arriba, la que vale la pena mirar primero.',
        'CrUX Vis muestra la evolución semana a semana. Es lo que usaremos para saber si un cambio ha mejorado las cosas para quien navega, o si una métrica empeora.',
        'La CrUX API da los mismos datos para scripts, actualizados cada día con los últimos 28 días. De aquí sale la comparativa de sitios de Menorca que veremos a continuación.',
        'Y Chrome DevTools, en el panel Performance, puede poner los datos de CrUX al lado de las medidas que hacemos en local. Es el puente entre el campo y el laboratorio.',
        'Una distinción importante: el origen agrupa todas las páginas de un sitio, y la URL es una sola página. Para tener datos de una URL hace falta suficiente tráfico; si no lo hay, PageSpeed Insights nos muestra los del origen. Y si el sitio entero no tiene suficientes visitas, no hay datos: es lo que pasa con la mayoría de sitios de Menorca.',
      ],
    },
    en: {
      title: 'CrUX in practice',
      tools: {
        pagespeed: 'The quick check: field data for a URL and its origin, on mobile and desktop, above the Lighthouse report.',
        'crux-vis': 'Week-by-week trends, to see whether a metric gets better or worse.',
        'crux-api': 'The same data for scripts, updated daily. The Menorca comparison comes from here.',
        devtools: 'The Performance panel puts CrUX data next to our local measurements.',
      },
      scopesTitle: 'Origin or URL',
      scopes: {
        origin: {
          label: 'Origin',
          description: 'All the pages of the site, aggregated: for example, all of https://www.trasmed.com.',
        },
        url: {
          label: 'URL',
          description: 'A single page. It needs enough traffic; without it, PageSpeed Insights shows the origin.',
        },
      },
      takeaway: "Without enough visits there is no data: most Menorca sites don't appear in CrUX.",
      notes: [
        'Where do we find this field data? CrUX is public, and we can query it in several ways, depending on what we need.',
        'PageSpeed Insights is the quick check: we enter an address and, above the Lighthouse report, it shows the field data for that URL and its origin, for mobile and for desktop. That top section is the one to look at first.',
        "CrUX Vis shows the trend week by week. It's what we'll use to find out whether a change has made things better for visitors, or whether a metric is getting worse.",
        "The CrUX API provides the same data for scripts, updated daily with the last 28 days. The comparison of Menorca sites we'll see next comes from here.",
        "And Chrome DevTools, in the Performance panel, can put CrUX data next to the measurements we take locally. It's the bridge between field and lab.",
        "One important distinction: the origin groups all the pages of a site, and the URL is a single page. A URL needs enough traffic to have its own data; without it, PageSpeed Insights shows the origin's data. And if the whole site doesn't have enough visits, there's no data at all: that's the case for most Menorca sites.",
      ],
    },
  },
};
