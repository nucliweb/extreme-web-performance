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
    es: {
      title: 'La misma traza, en Perfetto',
      alt: 'Perfetto UI con la traza de los cinco clics en trasmed.com. Arriba, las pistas del navegador, del renderer y de la GPU a lo largo de 25 segundos. Abajo, el resultado de la consulta «Scripts por clic»: una fila por clic, con el total y los milisegundos de TikTok, Facebook, Google Tag Manager, el código de la web, otros scripts y el tiempo sin autor. El primer clic suma 122,7 ms y el quinto, el del menú, 139,3 ms, de los cuales 81,1 son del código de la web; los otros tres, entre 19 y 22 ms.',
      caption: 'La traza de los cinco clics, abierta en Perfetto UI con una consulta SQL que mide cada script dentro de cada clic.',
      frameTitle: 'Demo en directo: la traza de los cinco clics en trasmed.com en Perfetto UI, con la consulta por clic',
      queryTitle: 'Scripts por clic',
      partsLabel: 'Lo que dice la consulta, en tiempo de los manejadores de clic',
      parts: {
        first: 'Primer clic: los scripts de seguimiento se inicializan',
        toll: 'Clics 2 a 4, cada uno: TikTok y GTM',
        menu: 'Menú: 81 ms son código de la web',
      },
      takeaway: 'Una consulta, todos los clics. Y se repite igual en cada traza.',
      table: {
        caption: 'Tiempo de cada script dentro de cada clic de la sesión, en milisegundos, según la consulta',
        click: 'Clic',
        total: 'Total',
        tiktok: 'TikTok',
        facebook: 'Facebook',
        gtm: 'Google Tag Manager',
        site: 'Código de la web',
        other: 'Otros',
        unattributed: 'Sin autor',
      },
      queryLabel: 'La consulta SQL, para ejecutarla en Perfetto UI con la misma traza.',
      notes: [
        'Esta es la traza de los cinco clics, abierta en Perfetto. Arriba, las pistas de todos los procesos. Abajo, el resultado de una consulta SQL que pone todos los clics de la sesión en una tabla, con el tiempo de cada script dentro de cada clic. No hace falta escribirla en directo: el botón abre la traza con la consulta ya ejecutada, y el otro botón muestra la consulta entera.',
        'La tabla muestra tres patrones que no se ven mirando un solo clic. Primero, un peaje fijo: cada clic paga unos 20 milisegundos, casi todo de TikTok y Google Tag Manager, mientras que el código del carrusel no llega a 1. Segundo, el primer clic es mucho más caro, 123 milisegundos, porque es cuando Facebook y TikTok se inicializan. Y tercero, el menú es lento sobre todo por el código de la web: unos 80 milisegundos construyendo el menú.',
        'La consulta cuenta las llamadas de cada script. Lo que no cuelga de ninguna llamada, como las microtareas, queda sin autor: en el primer clic, 43 milisegundos que DevTools sí atribuye a TikTok. Para entender un clic, DevTools llega más abajo. Para preguntar por todos, Perfetto.',
        'Y la misma consulta se puede repetir en cada traza: antes y después de un cambio, o en muchas sesiones. Si bloqueamos los tres scripts de seguimiento, los manejadores del primer clic pasan de 123 a unos 7 milisegundos. No es una recomendación de quitarlos: es el límite de lo que se ganaría si no trabajaran dentro del clic. Cómo conseguirlo, cediendo el hilo principal o difiriendo el trabajo, lo veremos en el bloque Moderno.',
      ],
    },
    en: {
      title: 'The same trace, in Perfetto',
      alt: "Perfetto UI with the trace of the five clicks on trasmed.com. At the top, the browser, renderer and GPU tracks across 25 seconds. At the bottom, the result of the “Scripts per click” query: one row per click, with the total and the milliseconds of TikTok, Facebook, Google Tag Manager, the site's own code, other scripts and unattributed time. The first click adds up to 122.7 ms and the fifth, the menu click, to 139.3 ms, of which 81.1 are the site's own code; the other three, between 19 and 22 ms.",
      caption: 'The trace of the five clicks, opened in Perfetto UI with an SQL query that measures each script inside each click.',
      frameTitle: 'Live demo: the trace of the five clicks on trasmed.com in Perfetto UI, with the per-click query',
      queryTitle: 'Scripts per click',
      partsLabel: 'What the query says, in click handler time',
      parts: {
        first: 'First click: the tracking scripts initialize',
        toll: 'Clicks 2 to 4, each: TikTok and GTM',
        menu: "Menu: 81 ms is the site's own code",
      },
      takeaway: 'One query, every click. And it works the same on every trace.',
      table: {
        caption: 'Time of each script inside each click of the session, in milliseconds, according to the query',
        click: 'Click',
        total: 'Total',
        tiktok: 'TikTok',
        facebook: 'Facebook',
        gtm: 'Google Tag Manager',
        site: "Site's own code",
        other: 'Other',
        unattributed: 'Unattributed',
      },
      queryLabel: 'The SQL query, to run in Perfetto UI on the same trace.',
      notes: [
        "This is the trace of the five clicks, opened in Perfetto. At the top, the tracks of every process. At the bottom, the result of an SQL query that puts every click of the session in a table, with the time of each script inside each click. We don't have to write it live: the button opens the trace with the query already run, and the other button shows the full query.",
        "The table shows three patterns that we can't see by looking at a single click. First, a fixed toll: every click pays about 20 milliseconds, almost all of it TikTok and Google Tag Manager, while the carousel code takes less than 1. Second, the first click costs much more, 123 milliseconds, because that is when Facebook and TikTok initialize. And third, the menu is slow mostly because of the site's own code: about 80 milliseconds building the menu.",
        "The query counts the calls of each script. Whatever doesn't hang from a call, such as microtasks, is left unattributed: on the first click, 43 milliseconds that DevTools does attribute to TikTok. To understand one click, DevTools goes deeper. To ask about all of them, Perfetto.",
        "And the same query can be repeated on every trace: before and after a change, or across many sessions. If we block the three tracking scripts, the handlers of the first click go from 123 to about 7 milliseconds. This is not a recommendation to remove them: it is the limit of what we would gain if they did no work inside the click. How to get there, by yielding to the main thread or deferring the work, we'll see in the Modern block.",
      ],
    },
  },
};
