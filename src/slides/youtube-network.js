import { html } from '../html.js';
import { fill } from '../i18n.js';
import { evidence } from '../evidence.js';

// What YouTube loads on www.balearia.com before any consent: the Network
// panel filtered by "youtube" and grouped by frame (Joan's screenshot, iPhone
// emulated, 3 December 2026), cropped and marked. Its totals, in kB.
const NETWORK = { requests: 27, allRequests: 282, transferred: 2321, allTransferred: 10629, resources: 9362, allResources: 29645 };

export default {
  id: 'youtube-network',
  section: 'extrem',
  render: ({ t, locale }) => {
    const mb = (kb) => `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(kb / 1000)} MB`;
    const share = (part, all) => new Intl.NumberFormat(locale, { style: 'percent' }).format(part / all);
    const n = NETWORK;
    const facts = [
      { name: fill(t.facts.requests, { total: n.allRequests }), value: String(n.requests) },
      { name: fill(t.facts.transferred, { total: mb(n.allTransferred), share: share(n.transferred, n.allTransferred) }), value: mb(n.transferred), main: true },
      { name: fill(t.facts.resources, { total: mb(n.allResources), share: share(n.resources, n.allResources) }), value: mb(n.resources) },
    ];
    return html`
      <h2>${t.title}</h2>
      ${evidence({ image: 'youtube-network', width: 2560, height: 1459, t, facts })}
    `;
  },
  text: {
    ca: {
      title: 'YouTube, abans de cap consentiment',
      alt: "Panell Network de Chrome DevTools amb balearia.com en un iPhone emulat i el bàner de galetes encara obert. El filtre és «youtube» i les peticions s'agrupen per frame: una imatge youtube.png i quatre frames de www.youtube.com, marcats. A la barra inferior, també marcat: 27 de 282 peticions, 2.321 kB de 10.629 kB transferits i 9.362 kB de 29.645 kB de recursos.",
      caption: "balearia.com/es en un iPhone emulat, abans d'acceptar les galetes. Filtre: «youtube».",
      factsLabel: "Peticions amb «youtube» a l'URL, abans del consentiment",
      facts: {
        requests: 'Peticions, de {total}',
        transferred: 'Transferit, de {total}: el {share}',
        resources: 'Recursos descomprimits, de {total}: el {share}',
      },
      takeaway: 'Abans de cap clic i de cap decisió sobre les galetes, YouTube ja és una cinquena part dels bytes de la portada.',
      notes: [
        "La traça no és l'única evidència. Al panell Network, abans d'acceptar les galetes i filtrant per «youtube», ja hi ha 27 peticions: 2,3 MB transferits, una cinquena part de tota la càrrega, i 9,4 MB de recursos un cop descomprimits.",
        "Agrupant les peticions per frame es veu d'on surten: quatre frames de www.youtube.com. A la pàgina hi ha dos iframes amb el mateix vídeo, un per al mòbil i un per a l'escriptori, i tots dos es carreguen.",
        "Incrustar un vídeo és habitual, i no és cap error. La pregunta és una altra: cal carregar-lo tan aviat, abans que qui navega l'hagi vist i abans que hagi decidit res sobre les galetes?",
      ],
    },
    es: {
      title: 'YouTube, antes de ningún consentimiento',
      alt: 'Panel Network de Chrome DevTools con balearia.com en un iPhone emulado y el banner de cookies todavía abierto. El filtro es «youtube» y las peticiones se agrupan por frame: una imagen youtube.png y cuatro frames de www.youtube.com, marcados. En la barra inferior, también marcado: 27 de 282 peticiones, 2.321 kB de 10.629 kB transferidos y 9.362 kB de 29.645 kB de recursos.',
      caption: 'balearia.com/es en un iPhone emulado, antes de aceptar las cookies. Filtro: «youtube».',
      factsLabel: 'Peticiones con «youtube» en la URL, antes del consentimiento',
      facts: {
        requests: 'Peticiones, de {total}',
        transferred: 'Transferido, de {total}: el {share}',
        resources: 'Recursos descomprimidos, de {total}: el {share}',
      },
      takeaway: 'Antes de ningún clic y de ninguna decisión sobre las cookies, YouTube ya es una quinta parte de los bytes de la portada.',
      notes: [
        'La traza no es la única evidencia. En el panel Network, antes de aceptar las cookies y filtrando por «youtube», ya hay 27 peticiones: 2,3 MB transferidos, una quinta parte de toda la carga, y 9,4 MB de recursos una vez descomprimidos.',
        'Agrupando las peticiones por frame se ve de dónde salen: cuatro frames de www.youtube.com. En la página hay dos iframes con el mismo vídeo, uno para el móvil y otro para el escritorio, y los dos se cargan.',
        'Incrustar un vídeo es habitual, y no es ningún error. La pregunta es otra: ¿hace falta cargarlo tan pronto, antes de que quien navega lo haya visto y antes de que haya decidido nada sobre las cookies?',
      ],
    },
    en: {
      title: 'YouTube, before any consent',
      alt: 'Network panel of Chrome DevTools with balearia.com on an emulated iPhone and the cookie banner still open. The filter is “youtube” and the requests are grouped by frame: a youtube.png image and four www.youtube.com frames, marked. In the bottom bar, also marked: 27 of 282 requests, 2,321 kB of 10,629 kB transferred and 9,362 kB of 29,645 kB of resources.',
      caption: 'balearia.com/es on an emulated iPhone, before accepting cookies. Filter: “youtube”.',
      factsLabel: 'Requests with “youtube” in the URL, before consent',
      facts: {
        requests: 'Requests, of {total}',
        transferred: 'Transferred, of {total}: {share}',
        resources: 'Decompressed resources, of {total}: {share}',
      },
      takeaway: 'Before any click and before any decision about cookies, YouTube is already a fifth of the bytes of the home page.',
      notes: [
        'The trace is not the only evidence. In the Network panel, before accepting cookies and filtering by “youtube”, there are already 27 requests: 2.3 MB transferred, a fifth of the whole load, and 9.4 MB of resources once decompressed.',
        'Grouping the requests by frame shows where they come from: four www.youtube.com frames. The page has two iframes with the same video, one for mobile and one for desktop, and both of them load.',
        "Embedding a video is common, and it's not a mistake. The question is a different one: does it need to load that early, before visitors have seen it and before they have decided anything about cookies?",
      ],
    },
  },
};
