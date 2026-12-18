import { html } from '../html.js';
import { highlightHtml } from '../highlight.js';

// The YouTube embeds of balearia.com as a case of the load, with the
// evidence of the Extrem block: the first origin blocking the main thread in
// the Perfetto query (797 ms), 2.3 MB transferred before any click (22% of
// the homepage, Network panel), and two iframes of the same video on mobile,
// the desktop one with display: none (Layers panel and the live page).
// How it could improve: one iframe, loading="lazy" (Baseline Widely
// available since June 2026, web-features), or a facade.
const facts = (t, locale) => [
  { name: t.facts.blocking, value: '797 ms', main: true },
  { name: t.facts.bytes, value: `${new Intl.NumberFormat(locale).format(2.3)} MB` },
  { name: t.facts.iframes, value: '2' },
];
const OPTIONS = ['one', 'lazy', 'facade'];

export default {
  id: 'youtube-embed',
  section: 'modern',
  render: ({ t, locale }) => html`
    <h2>${t.title}</h2>
    <div class="patient-layout">
      <div class="patient-found">
        <h3>${t.foundTitle}</h3>
        <ul class="phases" aria-label="${t.factsLabel}">
          ${facts(t, locale).map((fact) => html`
          <li${fact.main ? html` class="is-main"` : ''}><span class="phase-name">${fact.name}</span> <span class="phase-value">${fact.value}</span></li>`)}
        </ul>
        <p>${t.where}</p>
      </div>
      <div class="patient-fix" data-step="1">
        <h3>${t.fixTitle}</h3>
        <p class="frame-summary">${t.fixSummary}</p>
        <pre class="code-block"><code>${highlightHtml(t.code)}</code></pre>
        <ol class="patient-options">
          ${OPTIONS.map((option) => html`
          <li>${option === 'lazy' ? html`<span class="baseline-status" data-status="widely" lang="en"><span class="ic ic-ok" aria-hidden="true"></span>Baseline Widely</span> ` : ''}${t.options[option]}</li>`)}
        </ol>
      </div>
    </div>
    <p class="takeaway">${t.takeaway}</p>
  `,
  text: {
    ca: {
      title: 'Càrrega: YouTube, només quan cal',
      foundTitle: 'Què hi trobem',
      factsLabel: 'Els iframes de YouTube de la portada de balearia.com, al mòbil',
      facts: {
        blocking: 'Bloqueig del fil principal durant la càrrega',
        bytes: 'Transferit abans de cap clic, el 22 % de la portada',
        iframes: "Iframes del mateix vídeo, l'un amb display: none",
      },
      where: 'I el del mòbil és a 5.170 px del principi: unes sis pantalles avall.',
      fixTitle: 'Com podria millorar',
      fixSummary: "Un sol iframe, i que esperi fins que l'usuari s'hi acosti.",
      code: `<iframe src="https://www.youtube.com/embed/E2ufFrGQq_M"
        title="…" width="560" height="315"
        loading="lazy"></iframe>`,
      options: {
        one: "No crear l'iframe d'escriptori al mòbil: un de sol, i el CSS el col·loca.",
        lazy: "loading=\"lazy\": el navegador no el carrega fins que s'acosta a la pantalla.",
        facade: "Una façana: una imatge i un botó; el reproductor, només en fer-hi clic.",
      },
      takeaway: "El que no es veu pot esperar, i el que està amagat no cal crear-lo.",
      notes: [
        "Tornem a la portada de Baleària. Al bloc Extrem, Perfetto ens deia que el primer origen que bloqueja el fil principal durant la càrrega és YouTube, amb 797 mil·lisegons. El panell Network ens deia que, abans d'acceptar les galetes, ja s'han transferit 2,3 MB des de YouTube, el 22 % de tota la portada, des de dos iframes del mateix vídeo. I el panell Layers, on són: el del mòbil, sis pantalles avall; el d'escriptori, amagat amb display none, però carregat igualment.",
        "Com podria millorar? Primer, no crear el que no es veu: un sol iframe per a totes les mides, i que el CSS decideixi com es mostra.",
        "Segon, l'atribut loading lazy, que als iframes és Baseline Widely available des del juny de 2026. El navegador no carrega l'iframe fins que s'acosta a la pantalla. És un atribut: no cal cap llibreria. Segons web.dev, carregar així un vídeo de YouTube estalvia uns 500 kB a la càrrega inicial.",
        "I tercer, si volem anar més lluny, una façana: una imatge del vídeo amb un botó de reproduir. El reproductor de YouTube només es carrega quan qui navega hi fa clic. És un patró conegut per als incrustats de tercers, però amb un matís: Lighthouse 13 va deixar d'auditar-lo, perquè Google prefereix que siguin els tercers els qui millorin els seus incrustats. La façana, doncs, és una decisió nostra, amb el cost d'un clic més.",
        "Recordem el matís del bloc Extrem: en aquesta traça, YouTube comparteix el fil principal amb la pàgina, com sol passar a Android. Però els bytes es descarreguen igual a tot arreu, i competeixen amb els de la mateixa portada.",
      ],
    },
    es: {
      title: 'Carga: YouTube, solo cuando hace falta',
      foundTitle: 'Qué encontramos',
      factsLabel: 'Los iframes de YouTube de la portada de balearia.com, en el móvil',
      facts: {
        blocking: 'Bloqueo del hilo principal durante la carga',
        bytes: 'Transferido antes de ningún clic, el 22 % de la portada',
        iframes: 'Iframes del mismo vídeo, uno con display: none',
      },
      where: 'Y el del móvil está a 5.170 px del principio: unas seis pantallas más abajo.',
      fixTitle: 'Cómo podría mejorar',
      fixSummary: 'Un solo iframe, y que espere hasta que quien navega se acerque.',
      code: `<iframe src="https://www.youtube.com/embed/E2ufFrGQq_M"
        title="…" width="560" height="315"
        loading="lazy"></iframe>`,
      options: {
        one: 'No crear el iframe de escritorio en el móvil: uno solo, y el CSS lo coloca.',
        lazy: 'loading="lazy": el navegador no lo carga hasta que se acerca a la pantalla.',
        facade: 'Una fachada: una imagen y un botón; el reproductor, solo al hacer clic.',
      },
      takeaway: 'Lo que no se ve puede esperar, y lo que está oculto no hace falta crearlo.',
      notes: [
        'Volvemos a la portada de Baleària. En el bloque Extremo, Perfetto nos decía que el primer origen que bloquea el hilo principal durante la carga es YouTube, con 797 milisegundos. El panel Network nos decía que, antes de aceptar las cookies, ya se han transferido 2,3 MB desde YouTube, el 22 % de toda la portada, desde dos iframes del mismo vídeo. Y el panel Layers, dónde están: el del móvil, seis pantallas más abajo; el de escritorio, oculto con display none, pero cargado igualmente.',
        '¿Cómo podría mejorar? Primero, no crear lo que no se ve: un solo iframe para todos los tamaños, y que el CSS decida cómo se muestra.',
        'Segundo, el atributo loading lazy, que en los iframes es Baseline Widely available desde junio de 2026. El navegador no carga el iframe hasta que se acerca a la pantalla. Es un atributo: no hace falta ninguna librería. Según web.dev, cargar así un vídeo de YouTube ahorra unos 500 kB en la carga inicial.',
        'Y tercero, si queremos ir más lejos, una fachada: una imagen del vídeo con un botón de reproducir. El reproductor de YouTube solo se carga cuando quien navega hace clic. Es un patrón conocido para los contenidos incrustados de terceros, pero con un matiz: Lighthouse 13 dejó de auditarlo, porque Google prefiere que sean los terceros quienes mejoren sus contenidos incrustados. La fachada, por tanto, es una decisión nuestra, con el coste de un clic más.',
        'Recordemos el matiz del bloque Extremo: en esta traza, YouTube comparte el hilo principal con la página, como suele pasar en Android. Pero los bytes se descargan igual en todas partes, y compiten con los de la propia portada.',
      ],
    },
    en: {
      title: 'Load: YouTube, only when needed',
      foundTitle: 'What we find',
      factsLabel: 'The YouTube iframes on the balearia.com homepage, on mobile',
      facts: {
        blocking: 'Main thread blocking during load',
        bytes: 'Transferred before any click, 22% of the homepage',
        iframes: 'Iframes of the same video, one with display: none',
      },
      where: 'And the mobile one is 5,170 px from the top: about six screens down.',
      fixTitle: 'How it could improve',
      fixSummary: 'A single iframe that waits until the visitor scrolls close to it.',
      code: `<iframe src="https://www.youtube.com/embed/E2ufFrGQq_M"
        title="…" width="560" height="315"
        loading="lazy"></iframe>`,
      options: {
        one: "Don't create the desktop iframe on mobile: just one, placed by CSS.",
        lazy: "loading=\"lazy\": the browser doesn't load it until it gets close to the viewport.",
        facade: 'A facade: an image and a button; the player loads only on click.',
      },
      takeaway: "What isn't visible can wait, and what is hidden doesn't need to be created.",
      notes: [
        'Back to the Baleària homepage. In the Extreme block, Perfetto showed that the first origin blocking the main thread during load is YouTube, with 797 milliseconds. The Network panel showed that, before the cookies are accepted, 2.3 MB have already been transferred from YouTube, 22% of the whole homepage, from two iframes of the same video. And the Layers panel showed where they are: the mobile one, six screens down; the desktop one, hidden with display none but loaded all the same.',
        "As for how it could improve: first, don't create what isn't visible. One iframe for every screen size, and let CSS decide how it is shown.",
        "Second, the loading lazy attribute, which has been Baseline Widely available for iframes since June 2026. The browser doesn't load the iframe until it gets close to the viewport. It's an attribute: no library needed. According to web.dev, loading a YouTube video this way saves about 500 kB on the initial load.",
        "And third, if we want to go further, a facade: an image of the video with a play button. The YouTube player only loads when the visitor clicks it. It's a well-known pattern for third-party embeds, with one caveat: Lighthouse 13 stopped auditing it, because Google prefers that third parties improve their own embeds. So the facade is our own decision, at the cost of one more click.",
        "Remember the caveat from the Extreme block: in this trace, YouTube shares the main thread with the page, as it usually does on Android. But the bytes are downloaded the same way everywhere, and they compete with the homepage's own bytes.",
      ],
    },
  },
};
