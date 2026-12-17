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
  },
};
