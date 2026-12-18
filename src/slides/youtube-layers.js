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
    es: {
      title: 'Cargado, pero nunca pintado',
      alt: 'Panel Layers de Chrome DevTools con balearia.com en un iPhone emulado, después de aceptar las cookies. En la lista de capas, marcada, iframe.mobile-image, de 693 por 440. En la vista de la página entera, un recuadro marca dónde está, muy por debajo de la parte visible. En los detalles, también marcados: tamaño 693 por 440, motivo de composición «Is an accelerated iFrame», memoria estimada 1,2 MB y Paint count 0.',
      caption: 'La misma portada, después de aceptar las cookies: la capa del iframe de YouTube del móvil.',
      factsLabel: 'Los dos iframes de YouTube, en el móvil',
      facts: {
        paints: 'Veces que se ha pintado el iframe del móvil',
        position: 'Dónde está el iframe del móvil, desde arriba: unas seis pantallas',
        desktop: 'El iframe de escritorio, en el móvil',
      },
      takeaway: 'En el móvil, el iframe de escritorio sobra, y el del móvil puede esperar: con loading="lazy" o con una fachada.',
      notes: [
        'El panel Layers muestra las capas que compone el navegador. Después de aceptar las cookies, el iframe de YouTube del móvil aparece ahí como iframe acelerado, de 693 por 440.',
        'El motivo es la posición: está a 5.170 píxeles del principio de la página, unas seis pantallas más abajo en un iPhone: nadie lo ha visto todavía, pero el panel Network nos decía que ya se ha descargado. Y el iframe de escritorio, en el móvil, está oculto con display none, pero también se carga entero.',
        '¿Cómo se podría mejorar? El iframe de escritorio no hace falta crearlo en el móvil. El del móvil puede llevar loading lazy, que es Baseline, para que el navegador espere a cargarlo hasta que se acerque al viewport. O una fachada: una imagen con un botón que solo carga el reproductor cuando se hace clic en él. Hablaremos de ello en el bloque Moderno.',
      ],
    },
    en: {
      title: 'Loaded, but never painted',
      alt: 'Layers panel of Chrome DevTools with balearia.com on an emulated iPhone, after accepting cookies. In the list of layers, marked, iframe.mobile-image, 693 by 440. In the view of the whole page, a box marks where it is, far below the visible part. In the details, also marked: size 693 by 440, compositing reason “Is an accelerated iFrame”, estimated memory 1.2 MB and Paint count 0.',
      caption: 'The same home page, after accepting cookies: the layer of the mobile YouTube iframe.',
      factsLabel: 'The two YouTube iframes, on mobile',
      facts: {
        paints: 'Times the mobile iframe has been painted',
        position: 'Where the mobile iframe sits, from the top: about six screens down',
        desktop: 'The desktop iframe, on mobile',
      },
      takeaway: 'On mobile, the desktop iframe is not needed, and the mobile one can wait: with loading="lazy" or with a facade.',
      notes: [
        'The Layers panel shows the layers the browser composites. After accepting cookies, the mobile YouTube iframe shows up there as an accelerated iframe, 693 by 440.',
        'The reason is its position: it sits 5,170 pixels from the top of the page, about six screens down on an iPhone. Nobody has seen it yet, but the Network panel showed us it has already been downloaded. And the desktop iframe, on mobile, is hidden with display none, but it also loads in full.',
        "How could it improve? The desktop iframe doesn't need to be created on mobile. The mobile one can use loading lazy, which is Baseline, so the browser waits to load it until it gets close to the viewport. Or a facade: an image with a button that only loads the player when someone clicks it. We'll cover this in the Modern block.",
      ],
    },
  },
};
