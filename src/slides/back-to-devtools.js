import { html } from '../html.js';

// A pause inside a pillar: one message on the solid color of the pillar.
// Here it marks the return from Perfetto to the panels of DevTools.
export default {
  id: 'back-to-devtools',
  section: 'extrem',
  kind: 'statement',
  render: ({ t }) => html`
    <h2 class="statement-title">${t.title}</h2>
  `,
  text: {
    ca: {
      title: 'Tornem a les DevTools',
      notes: [
        "Perfetto ens ha dit qui ocupa el fil principal de Baleària, i el primer de la llista és el reproductor de YouTube. Ara la pregunta canvia: què carrega exactament i quan. Per respondre-la no cal cap consulta, n'hi ha prou amb dos panells de les DevTools: Network i Layers.",
      ],
    },
    es: {
      title: 'Volvemos a las DevTools',
      notes: [
        'Perfetto nos ha dicho quién ocupa el hilo principal de Baleària, y el primero de la lista es el reproductor de YouTube. Ahora la pregunta cambia: qué se carga exactamente y cuándo. Para responderla no hace falta ninguna consulta, basta con dos paneles de las DevTools: Network y Layers.',
      ],
    },
    en: {
      title: 'Back to DevTools',
      notes: [
        'Perfetto has told us who keeps the main thread of Baleària busy, and first on the list is the YouTube player. Now the question changes: what exactly loads, and when. To answer it we need no query; two DevTools panels are enough: Network and Layers.',
      ],
    },
  },
};
