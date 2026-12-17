import { html } from '../html.js';
import { traceDemo } from '../trace-demo.js';

// Who blocks the main thread of www.balearia.com, the Menorca site with the
// highest INP in CrUX: its load in Perfetto UI, with a query that applies the
// definition of TBT to each origin. The trace (traces/balearia-home.json.gz)
// has no DevTools annotations, so the site serves it as recorded.
const TRACE = { source: 'balearia-home.json.gz' };

const QUERY = `
-- Blocking time of each origin, as TBT counts it: for every task on the
-- page's main thread from the first paint (FCP) on, the part over 50 ms,
-- credited to the first script that runs in it.
WITH main AS (
  SELECT DISTINCT s.track_id
  FROM slice s
  JOIN thread_track tt ON s.track_id = tt.id
  JOIN thread t USING (utid)
  WHERE t.name = 'CrRendererMain' AND s.name = 'firstContentfulPaint'
),
tasks AS (
  SELECT id, ts, dur, track_id FROM slice
  WHERE track_id IN (SELECT track_id FROM main) AND depth = 0
    AND dur > 50e6
    AND ts >= (SELECT MIN(ts) FROM slice WHERE name = 'firstContentfulPaint'
      AND track_id IN (SELECT track_id FROM main))
),
-- The URL of each script, so a call that only names its script id (a
-- microtask, a callback) can be credited too.
script_urls AS (
  SELECT DISTINCT extract_arg(arg_set_id, 'args.data.scriptId') AS script_id,
    extract_arg(arg_set_id, 'args.data.url') AS url
  FROM slice
  WHERE name IN ('FunctionCall', 'EvaluateScript', 'v8.compile', 'ScriptCatchup')
    AND extract_arg(arg_set_id, 'args.data.url') LIKE 'http%'
),
calls AS (
  SELECT t.id AS task, s.ts, s.depth,
    COALESCE(extract_arg(s.arg_set_id, 'args.data.url'),
      (SELECT url FROM script_urls u WHERE u.script_id = COALESCE(
        extract_arg(s.arg_set_id, 'args.data.scriptId'),
        extract_arg(s.arg_set_id, 'args.scriptId')))) AS url
  FROM tasks t
  JOIN slice s ON s.track_id = t.track_id
    AND s.ts >= t.ts AND s.ts < t.ts + t.dur
  WHERE s.name IN ('EvaluateScript', 'FunctionCall', 'v8.compile',
    'v8.compileModule', 'v8.evaluateModule', 'v8.callFunction', 'v8.runMicrotask')
),
first_script AS (
  SELECT task, url, ROW_NUMBER() OVER (PARTITION BY task ORDER BY ts, depth) AS n
  FROM calls WHERE url LIKE 'http%'
),
attributed AS (
  SELECT t.dur,
    IIF(f.url IS NULL, '(no script)',
      substr(f.url, instr(f.url, '://') + 3,
        instr(substr(f.url, instr(f.url, '://') + 3) || '/', '/') - 1)) AS host
  FROM tasks t
  LEFT JOIN first_script f ON f.task = t.id AND f.n = 1
)
SELECT host, COUNT(*) AS tasks,
  ROUND(SUM(dur - 50e6) / 1e6) AS blocking_ms,
  ROUND(MAX(dur) / 1e6) AS longest_ms
FROM attributed
GROUP BY host
ORDER BY blocking_ms DESC
`.trim();

// The result of QUERY on the trace: origin, tasks, blocking time and longest
// task, in ms. Run it again in Perfetto when the trace changes.
const RESULT = [
  ['www.youtube.com', 9, 797, 261],
  ['www.googletagmanager.com', 17, 685, 192],
  ['sdk.privacy-center.org', 3, 610, 624],
  ['connect.facebook.net', 2, 269, 194],
  ['t.contentsquare.net', 5, 236, 213],
  ['www.balearia.com', 4, 168, 120],
  ['cdn.us.heap-api.com', 2, 130, 132],
  ['analytics.tiktok.com', 1, 35, 85],
  ['static.zdassets.com', 1, 26, 76],
  ['(no script)', 1, 22, 72],
  ['bzrcdn.openai.com', 2, 16, 61],
  ['try.abtasty.com', 1, 10, 60],
  ['widget.trustpilot.com', 1, 2, 52],
];
const SITE = 'www.balearia.com';
const NO_SCRIPT = '(no script)';
const blocking = (rows) => rows.reduce((sum, row) => sum + row[2], 0);
const thirdParties = RESULT.filter(([origin]) => origin !== SITE && origin !== NO_SCRIPT);

// Beside the screenshot: what third parties add up to, against the site's
// own code and the tasks no script starts.
const PARTS = [
  { key: 'thirdParties', ms: blocking(thirdParties), main: true },
  { key: 'site', ms: blocking(RESULT.filter(([origin]) => origin === SITE)) },
  { key: 'noScript', ms: blocking(RESULT.filter(([origin]) => origin === NO_SCRIPT)) },
];

export default {
  id: 'third-party-blocking',
  section: 'extrem',
  trace: TRACE,
  render: ({ t, ui, lang, locale }) => {
    const ms = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
    const data = html`
      <div class="chart-data">
        <table class="chart-table">
          <caption>${t.table.caption}</caption>
          <thead>
            <tr><th scope="col">${t.table.origin}</th><th scope="col">${t.table.who}</th><th scope="col" class="num">${t.table.tasks}</th><th scope="col" class="num">${t.table.blocking}</th><th scope="col" class="num">${t.table.longest}</th></tr>
          </thead>
          <tbody>
            ${RESULT.map(([origin, tasks, blocked, longest]) => html`
            <tr><th scope="row">${origin}</th><td>${t.who[origin]}</td><td class="num">${tasks}</td><td class="num">${ms.format(blocked)}</td><td class="num">${ms.format(longest)}</td></tr>`)}
          </tbody>
        </table>
      </div>
    `;
    return html`
      <h2>${t.title}</h2>
      ${traceDemo({ trace: TRACE, image: 'third-party-blocking', parts: PARTS, t, ui, lang, locale, query: { sql: QUERY, title: t.queryTitle, label: t.queryLabel }, data })}
    `;
  },
  text: {
    ca: {
      title: 'Qui bloqueja el fil principal de Baleària?',
      alt: "Perfetto UI amb la càrrega de la portada de www.balearia.com. A baix, el resultat de la consulta «Bloqueig per origen», ordenat de més a menys: www.youtube.com, 9 tasques i 797 ms de bloqueig; www.googletagmanager.com, 17 tasques i 685 ms; sdk.privacy-center.org, 3 tasques i 610 ms, amb una tasca de 624 ms; connect.facebook.net, 269 ms; t.contentsquare.net, 236 ms; www.balearia.com, el codi del web, 168 ms; i set orígens més, de menys de 140 ms cadascun.",
      caption: 'La càrrega de la portada de www.balearia.com en un mòbil emulat, amb la CPU 4 vegades més lenta i les galetes acceptades.',
      frameTitle: 'Demo en directe: la càrrega de www.balearia.com a Perfetto UI, amb la consulta de bloqueig per origen',
      queryTitle: 'Bloqueig per origen',
      queryLabel: 'La consulta SQL, per executar-la a Perfetto UI amb la mateixa traça.',
      partsLabel: 'Temps de bloqueig des del primer pintat, segons la consulta',
      parts: {
        thirdParties: 'Tercers, en 11 dominis',
        site: 'Codi del web',
        noScript: 'Tasques sense script',
      },
      takeaway: "Més del 90 % del bloqueig és de tercers. El primer, el reproductor de YouTube, incrustat dues vegades.",
      table: {
        caption: 'Bloqueig de cada origen des del primer pintat, en mil·lisegons',
        origin: 'Origen',
        who: 'Qui és',
        tasks: 'Tasques',
        blocking: 'Bloqueig (ms)',
        longest: 'Tasca més llarga (ms)',
      },
      who: {
        'www.youtube.com': 'YouTube, vídeo incrustat',
        'www.googletagmanager.com': 'Google Tag Manager',
        'sdk.privacy-center.org': 'Didomi (galetes)',
        'connect.facebook.net': 'Meta (Facebook)',
        't.contentsquare.net': 'Contentsquare',
        'www.balearia.com': 'Codi del web',
        'cdn.us.heap-api.com': 'Heap',
        'analytics.tiktok.com': 'TikTok',
        'static.zdassets.com': 'Zendesk',
        '(no script)': 'Cap script',
        'bzrcdn.openai.com': 'OpenAI',
        'try.abtasty.com': 'AB Tasty',
        'widget.trustpilot.com': 'Trustpilot',
      },
      notes: [
        "Canviem de web. A la taula de CrUX, Baleària és el lloc amb l'INP més alt: 508 mil·lisegons al percentil 75, en mòbil. Quan el fil principal està ocupat, les interaccions esperen. He gravat la càrrega de la portada en un mòbil emulat, amb la CPU quatre vegades més lenta i les galetes ja acceptades, i la pregunta per a Perfetto és aquesta: qui ocupa el fil principal?",
        "La consulta aplica la definició del Total Blocking Time a cada origen. Per cada tasca de més de 50 mil·lisegons des del First Contentful Paint, compta la part que passa de 50 i l'atribueix al primer script que s'hi executa. Després agrupa per domini i ordena de més a menys. No és exactament el TBT de Lighthouse, que s'atura al Time to Interactive: aquí arriba fins al final de la gravació.",
        "El resultat: uns 3 segons de bloqueig, i més del 90 % és de tercers. Primer, el reproductor de YouTube, amb 797 mil·lisegons; després Google Tag Manager, amb 685, i l'SDK de consentiment de Didomi, amb 610, gairebé tot en una sola tasca de 624. El codi del mateix web és el sisè, amb 168.",
        "Un matís important. En aquesta traça, gravada amb un navegador automatitzat, els iframes de YouTube, de Trustpilot o de Contentsquare comparteixen procés amb la pàgina i, per tant, el seu fil principal. A Android passa el mateix: ho he comprovat gravant la mateixa portada al meu Pixel 8a, i tots els iframes s'executen al procés de la pàgina. A Chrome d'escriptori, cada iframe d'un altre lloc aniria en un procés a part, i YouTube no sortiria a la llista.",
        "Què hi trobem i com es podria millorar? El mateix vídeo de YouTube està incrustat dues vegades. Els iframes es poden carregar amb loading lazy, o amb una façana que només carrega el reproductor quan s'hi fa clic. I val la pena revisar quines etiquetes carrega el gestor d'etiquetes durant la càrrega. Algunes d'aquestes idees les veurem al bloc Modern.",
      ],
    },
  },
};
