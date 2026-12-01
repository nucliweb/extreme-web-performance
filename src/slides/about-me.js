import { html } from '../html.js';

// Who is talking. Adapted from the deck of "El árbol de accesibilidad
// frágil" (A11y Conf 2026); the photo has no on-screen alt reveal here.
const LOGOS = [
  { key: 'perfreviews', file: 'logo-perfreviews', href: 'https://perf.reviews/' },
  { key: 'gde', file: 'logo-gde', href: 'https://developers.google.com/profile/u/nucliweb' },
  { key: 'gdgGirona', file: 'logo-gdg-girona', href: 'https://gdg.community.dev/gdg-girona/' },
  { key: 'geekscat', file: 'logo-geekscat', href: 'https://geekscat.org/' },
];

const PROFILES = [
  { label: 'joanleon.dev', href: 'https://joanleon.dev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joanleon/' },
  { label: 'X', href: 'https://x.com/nucliweb' },
  { label: 'Bluesky', href: 'https://bsky.app/profile/nucliweb.net' },
];

export default {
  id: 'about-me',
  section: 'opening',
  render: ({ t, lang }) => html`
    <div class="speaker">
      <picture>
        <source type="image/avif" srcset="../assets/joan-leon-400.avif 400w, ../assets/joan-leon-800.avif 800w" sizes="(min-width: 48rem) 24rem, 80vw">
        <img class="speaker-photo" src="../assets/joan-leon-800.webp" srcset="../assets/joan-leon-400.webp 400w, ../assets/joan-leon-800.webp 800w" sizes="(min-width: 48rem) 24rem, 80vw"
             width="800" height="1200" decoding="async" alt="${t.photoAlt}">
      </picture>
      <div class="speaker-info">
        <h2>Joan León</h2>
        <p class="speaker-role">${lang === 'en' ? 'Web Performance Artisan' : html`<span lang="en">Web Performance Artisan</span>`}</p>
        <ul class="logos">
          ${LOGOS.map((logo) => html`<li><a href="${logo.href}"><picture><source type="image/avif" srcset="../assets/${logo.file}.avif"><img src="../assets/${logo.file}.webp" width="240" height="120" alt="${t.logos[logo.key]}"></picture></a></li>`)}
        </ul>
        <ul class="profile-links">
          ${PROFILES.map((profile) => html`<li><a href="${profile.href}">${profile.label}</a></li>`)}
        </ul>
      </div>
    </div>
  `,
  text: {
    ca: {
      photoAlt: 'Joan León, en blanc i negre, amb ulleres i barba, mirant una pantalla al Performance Help Desk de performance.now().',
      logos: {
        perfreviews: 'Fundador de PerfReviews',
        gde: 'Google Developer Expert en Web Technologies',
        gdgGirona: 'Organitzador del GDG Girona',
        geekscat: 'Soci de GeeksCAT',
      },
      notes: [
        "Soc Web Performance Artisan: em dedico al rendiment web, i m'agrada fer-ho amb la cura d'un artesà. Vaig fundar PerfReviews, on ajudem empreses perquè els seus webs carreguin i responguin més de pressa. Soc Google Developer Expert en tecnologies web, organitzo el GDG Girona i soc soci de GeeksCAT. Em trobareu a joanleon.dev, LinkedIn, X i Bluesky.",
      ],
    },
  },
};
