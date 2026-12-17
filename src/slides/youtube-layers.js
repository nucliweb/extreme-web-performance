import { html } from '../html.js';
import { evidence } from '../evidence.js';

// Why loading YouTube that early buys nothing: the Layers panel shows the
// mobile iframe as an accelerated iframe that has never been painted (Joan's
// screenshot, iPhone emulated, after consent), cropped and marked. Where the
// iframes sit was measured on the live page (Playwright, iPhone 14 Pro,
// 3 December 2026): iframe.mobile-image 5,170 px from the top of the page,
// iframe.desktop-image with display: none; neither has a loading attribute.
const MOBILE_IFRAME_TOP = 5170;

export default {
  id: 'youtube-layers',
  section: 'extrem',
  render: ({ t, locale }) => {
    const px = `${new Intl.NumberFormat(locale).format(MOBILE_IFRAME_TOP)} px`;
    const facts = [
      { name: t.facts.paints, value: '0', main: true },
      { name: t.facts.position, value: px },
      { name: t.facts.desktop, value: 'display: none' },
    ];
    return html`
      <h2>${t.title}</h2>
      ${evidence({ image: 'youtube-layers', width: 2560, height: 1458, t, facts })}
    `;
  },
  text: {
    ca: {
      title: 'Carregat, però mai pintat',
      alt: "Panell Layers de Chrome DevTools amb balearia.com en un iPhone emulat, després d'acceptar les galetes. A la llista de capes, marcada, iframe.mobile-image, de 693 per 440. A la vista de la pàgina sencera, un requadre marca on és, molt per sota de la part visible. Als detalls, també marcats: mida 693 per 440, motiu de composició «Is an accelerated iFrame», memòria estimada 1,2 MB i Paint count 0.",
      caption: "La mateixa portada, després d'acceptar les galetes: la capa de l'iframe de YouTube del mòbil.",
      factsLabel: 'Els dos iframes de YouTube, al mòbil',
      facts: {
        paints: "Vegades que s'ha pintat l'iframe del mòbil",
        position: "On és l'iframe del mòbil, des de dalt: unes sis pantalles",
        desktop: "L'iframe d'escriptori, al mòbil",
      },
      takeaway: "Al mòbil, l'iframe d'escriptori sobra, i el del mòbil pot esperar: amb loading=\"lazy\" o amb una façana.",
      notes: [
        "El panell Layers ensenya les capes que compon el navegador. Després d'acceptar les galetes, l'iframe de YouTube del mòbil hi apareix com a iframe accelerat, de 693 per 440.",
        "El motiu és la posició: és a 5.170 píxels del principi de la pàgina, unes sis pantalles per sota en un iPhone: ningú no l'ha vist encara, però el panell Network ens deia que ja s'ha descarregat. I l'iframe d'escriptori, al mòbil, està amagat amb display none, però també es carrega sencer.",
        "Com es podria millorar? L'iframe d'escriptori no cal crear-lo al mòbil. El del mòbil pot portar loading lazy, que és Baseline, perquè el navegador l'esperi fins que s'acosti al viewport. O una façana: una imatge amb un botó que només carrega el reproductor quan s'hi fa clic. En parlarem al bloc Modern.",
      ],
    },
  },
};
