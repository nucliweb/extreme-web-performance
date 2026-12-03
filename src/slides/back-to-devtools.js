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
  },
};
