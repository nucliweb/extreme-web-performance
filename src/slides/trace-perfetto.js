import { html } from '../html.js';
import { traceDemo } from '../trace-demo.js';
import { TRACE } from './trace-interaction.js';

// The same trace as the interaction, in Perfetto UI: one SQL query gives the
// time of every script inside every click of the session. The query opens
// with the trace (the "open" button runs it on load), and a second button
// shows it in a dialog, so the audience can take it home.
const QUERY = `
-- Time of each script inside each click, in ms, by origin.
-- Only top-level calls count: a call inside another is not counted twice.
WITH clicks AS (
  SELECT ts, dur, track_id, ROW_NUMBER() OVER (ORDER BY ts) AS click
  FROM slice
  WHERE name = 'EventDispatch'
    AND extract_arg(arg_set_id, 'args.data.type') = 'click'
    AND dur > 1e6
),
calls AS (
  SELECT c.click, f.dur, extract_arg(f.arg_set_id, 'args.data.url') AS url
  FROM clicks c
  JOIN slice f ON f.track_id = c.track_id
    AND f.ts >= c.ts AND f.ts + f.dur <= c.ts + c.dur
  WHERE f.name = 'FunctionCall'
    AND NOT EXISTS (
      SELECT 1 FROM slice p
      WHERE p.track_id = f.track_id AND p.name = 'FunctionCall'
        AND p.depth < f.depth
        AND p.ts <= f.ts AND p.ts + p.dur >= f.ts + f.dur)
)
SELECT c.click,
  ROUND(c.dur / 1e6, 1) AS total,
  ROUND(SUM(IIF(url LIKE '%tiktok.com%', a.dur, 0)) / 1e6, 1) AS tiktok,
  ROUND(SUM(IIF(url LIKE '%facebook.net%', a.dur, 0)) / 1e6, 1) AS facebook,
  ROUND(SUM(IIF(url LIKE '%googletagmanager.com%', a.dur, 0)) / 1e6, 1) AS gtm,
  ROUND(SUM(IIF(url LIKE '%trasmed.com/_next/%', a.dur, 0)) / 1e6, 1) AS site,
  ROUND(SUM(IIF(url LIKE '%tiktok.com%' OR url LIKE '%facebook.net%'
    OR url LIKE '%googletagmanager.com%' OR url LIKE '%trasmed.com/_next/%',
    0, IFNULL(a.dur, 0))) / 1e6, 1) AS other,
  ROUND((c.dur - IFNULL(SUM(a.dur), 0)) / 1e6, 1) AS unattributed
FROM clicks c
LEFT JOIN calls a USING (click)
GROUP BY c.click
ORDER BY c.click
`.trim();

// The result of QUERY on traces/trasmed-session.json.gz, in ms: click,
// total, TikTok, Facebook, Google Tag Manager, the site's own code, other
// scripts and time no script call accounts for. Run it again in Perfetto
// when the trace changes.
const COLUMNS = ['total', 'tiktok', 'facebook', 'gtm', 'site', 'other', 'unattributed'];
const RESULT = [
  [1, 122.7, 25.5, 40.3, 8.5, 2.8, 2.8, 42.9],
  [2, 22.3, 14.1, 1.5, 6.6, 0, 0, 0.1],
  [3, 19.1, 12.5, 1, 5.5, 0, 0, 0.1],
  [4, 20.1, 12.8, 1.2, 5, 0, 1, 0.1],
  [5, 139.3, 14.4, 24.9, 6.8, 81.1, 1.8, 10.3],
];

// What the table says, one line per pattern: the first click, the toll of
// every other click (2 to 4, about 20 ms each) and the menu.
const PARTS = [
  { key: 'first', ms: 123, main: true },
  { key: 'toll', ms: 20 },
  { key: 'menu', ms: 139, main: true },
];

export default {
  id: 'trace-perfetto',
  section: 'extrem',
  render: ({ t, ui, lang, locale }) => {
    const ms = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
    const data = html`
      <div class="chart-data">
        <table class="chart-table">
          <caption>${t.table.caption}</caption>
          <thead>
            <tr><th scope="col">${t.table.click}</th>${COLUMNS.map((column) => html`<th scope="col">${t.table[column]}</th>`)}</tr>
          </thead>
          <tbody>
            ${RESULT.map(([click, ...values]) => html`
            <tr><th scope="row">${click}</th>${values.map((value) => html`<td>${ms.format(value)}</td>`)}</tr>`)}
          </tbody>
        </table>
      </div>
    `;
    return html`
      <h2>${t.title}</h2>
      ${traceDemo({ trace: TRACE, image: 'trace-perfetto', parts: PARTS, t, ui, lang, locale, query: { sql: QUERY, title: t.queryTitle, label: t.queryLabel }, data })}
    `;
  },
  text: {
    ca: {
      title: 'La mateixa traça, a Perfetto',
      alt: "Perfetto UI amb la traça dels cinc clics a trasmed.com. A dalt, les pistes del navegador, del renderer i de la GPU al llarg de 25 segons. A baix, el resultat de la consulta «Scripts per clic»: una fila per clic, amb el total i els mil·lisegons de TikTok, Facebook, Google Tag Manager, el codi del web, altres scripts i el temps sense autor. El primer clic suma 122,7 ms i el cinquè, el del menú, 139,3 ms, dels quals 81,1 són del codi del web; els altres tres, entre 19 i 22 ms.",
      caption: 'La traça dels cinc clics, oberta a Perfetto UI amb una consulta SQL que mesura cada script dins de cada clic.',
      frameTitle: 'Demo en directe: la traça dels cinc clics a trasmed.com a Perfetto UI, amb la consulta per clic',
      queryTitle: 'Scripts per clic',
      partsLabel: 'El que diu la consulta, en temps dels gestors de clic',
      parts: {
        first: "Primer clic: els scripts de seguiment s'inicialitzen",
        toll: 'Clics 2 a 4, cadascun: TikTok i GTM',
        menu: 'Menú: 81 ms són codi del web',
      },
      takeaway: 'Una consulta, tots els clics. I es repeteix igual a cada traça.',
      table: {
        caption: 'Temps de cada script dins de cada clic de la sessió, en mil·lisegons, segons la consulta',
        click: 'Clic',
        total: 'Total',
        tiktok: 'TikTok',
        facebook: 'Facebook',
        gtm: 'Google Tag Manager',
        site: 'Codi del web',
        other: 'Altres',
        unattributed: 'Sense autor',
      },
      queryLabel: 'La consulta SQL, per executar-la a Perfetto UI amb la mateixa traça.',
      notes: [
        "Aquesta és la traça dels cinc clics, oberta a Perfetto. A dalt, les pistes de tots els processos. A baix, el resultat d'una consulta SQL que posa tots els clics de la sessió en una taula, amb el temps de cada script dins de cada clic. No l'hem d'escriure en directe: el botó obre la traça amb la consulta ja executada, i l'altre botó ensenya la consulta sencera.",
        "La taula mostra tres patrons que no es veuen mirant un sol clic. Primer, un peatge fix: cada clic paga uns 20 mil·lisegons, gairebé tot de TikTok i Google Tag Manager, mentre que el codi del carrusel no arriba a 1. Segon, el primer clic és molt més car, 123 mil·lisegons, perquè és quan Facebook i TikTok s'inicialitzen. I tercer, el menú és lent sobretot pel codi del web: uns 80 mil·lisegons construint el menú.",
        "La consulta compta les crides de cada script. El que no penja de cap crida, com les microtasques, queda sense autor: al primer clic, 43 mil·lisegons que DevTools sí atribueix a TikTok. Per entendre un clic, DevTools arriba més avall. Per preguntar per tots, Perfetto.",
        "I la mateixa consulta es pot repetir a cada traça: abans i després d'un canvi, o en moltes sessions. Si bloquegem els tres scripts de seguiment, els gestors del primer clic passen de 123 a uns 7 mil·lisegons. No és una recomanació de treure'ls: és el límit del que es guanyaria si no treballessin dins del clic. Com aconseguir-ho, cedint el fil principal o diferint la feina, ho veurem al bloc Modern.",
      ],
    },
  },
};
