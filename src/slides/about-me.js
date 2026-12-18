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
    es: {
      photoAlt: 'Joan León, en blanco y negro, con gafas y barba, mirando una pantalla en el Performance Help Desk de performance.now().',
      logos: {
        perfreviews: 'Fundador de PerfReviews',
        gde: 'Google Developer Expert en Web Technologies',
        gdgGirona: 'Organizador del GDG Girona',
        geekscat: 'Socio de GeeksCAT',
      },
      notes: [
        'Soy Web Performance Artisan: me dedico al rendimiento web, y me gusta hacerlo con el cuidado de un artesano. Fundé PerfReviews, donde ayudamos a empresas a que sus webs carguen y respondan más rápido. Soy Google Developer Expert en tecnologías web, organizo el GDG Girona y soy socio de GeeksCAT. Me encontraréis en joanleon.dev, LinkedIn, X y Bluesky.',
      ],
    },
    en: {
      photoAlt: 'Joan León, in black and white, with glasses and a beard, looking at a screen at the Performance Help Desk of performance.now().',
      logos: {
        perfreviews: 'Founder of PerfReviews',
        gde: 'Google Developer Expert in Web Technologies',
        gdgGirona: 'Organizer of GDG Girona',
        geekscat: 'Member of GeeksCAT',
      },
      notes: [
        "I'm a Web Performance Artisan: I work on web performance, and I like to do it with the care of a craftsman. I founded PerfReviews, where we help companies make their websites load and respond faster. I'm a Google Developer Expert in Web Technologies, I organize GDG Girona and I'm a member of GeeksCAT. You can find me at joanleon.dev, LinkedIn, X and Bluesky.",
      ],
    },
  },
};
