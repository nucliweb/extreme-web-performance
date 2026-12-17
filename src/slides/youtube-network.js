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
  },
};
