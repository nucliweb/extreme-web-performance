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
    es: {
      title: '¿Quién bloquea el hilo principal de Baleària?',
      alt: 'Perfetto UI con la carga de la portada de www.balearia.com. Abajo, el resultado de la consulta «Bloqueo por origen», ordenado de mayor a menor: www.youtube.com, 9 tareas y 797 ms de bloqueo; www.googletagmanager.com, 17 tareas y 685 ms; sdk.privacy-center.org, 3 tareas y 610 ms, con una tarea de 624 ms; connect.facebook.net, 269 ms; t.contentsquare.net, 236 ms; www.balearia.com, el código de la web, 168 ms; y siete orígenes más, de menos de 140 ms cada uno.',
      caption: 'La carga de la portada de www.balearia.com en un móvil emulado, con la CPU 4 veces más lenta y las cookies aceptadas.',
      frameTitle: 'Demo en directo: la carga de www.balearia.com en Perfetto UI, con la consulta de bloqueo por origen',
      queryTitle: 'Bloqueo por origen',
      queryLabel: 'La consulta SQL, para ejecutarla en Perfetto UI con la misma traza.',
      partsLabel: 'Tiempo de bloqueo desde el primer pintado, según la consulta',
      parts: {
        thirdParties: 'Terceros, en 11 dominios',
        site: 'Código de la web',
        noScript: 'Tareas sin script',
      },
      takeaway: 'Más del 90 % del bloqueo es de terceros. El primero, el reproductor de YouTube, incrustado dos veces.',
      table: {
        caption: 'Bloqueo de cada origen desde el primer pintado, en milisegundos',
        origin: 'Origen',
        who: 'Quién es',
        tasks: 'Tareas',
        blocking: 'Bloqueo (ms)',
        longest: 'Tarea más larga (ms)',
      },
      who: {
        'www.youtube.com': 'YouTube, vídeo incrustado',
        'www.googletagmanager.com': 'Google Tag Manager',
        'sdk.privacy-center.org': 'Didomi (cookies)',
        'connect.facebook.net': 'Meta (Facebook)',
        't.contentsquare.net': 'Contentsquare',
        'www.balearia.com': 'Código de la web',
        'cdn.us.heap-api.com': 'Heap',
        'analytics.tiktok.com': 'TikTok',
        'static.zdassets.com': 'Zendesk',
        '(no script)': 'Ningún script',
        'bzrcdn.openai.com': 'OpenAI',
        'try.abtasty.com': 'AB Tasty',
        'widget.trustpilot.com': 'Trustpilot',
      },
      notes: [
        'Cambiamos de web. En la tabla de CrUX, Baleària es el sitio con el INP más alto: 508 milisegundos en el percentil 75, en móvil. Cuando el hilo principal está ocupado, las interacciones esperan. He grabado la carga de la portada en un móvil emulado, con la CPU cuatro veces más lenta y las cookies ya aceptadas, y la pregunta para Perfetto es esta: ¿quién ocupa el hilo principal?',
        'La consulta aplica la definición del Total Blocking Time a cada origen. Para cada tarea de más de 50 milisegundos desde el First Contentful Paint, cuenta la parte que pasa de 50 y la atribuye al primer script que se ejecuta en ella. Después agrupa por dominio y ordena de mayor a menor. No es exactamente el TBT de Lighthouse, que se detiene en el Time to Interactive: aquí llega hasta el final de la grabación.',
        'El resultado: unos 3 segundos de bloqueo, y más del 90 % es de terceros. Primero, el reproductor de YouTube, con 797 milisegundos; después Google Tag Manager, con 685, y el SDK de consentimiento de Didomi, con 610, casi todo en una sola tarea de 624. El código de la propia web es el sexto, con 168.',
        'Un matiz importante. En esta traza, grabada con un navegador automatizado, los iframes de YouTube, de Trustpilot o de Contentsquare comparten proceso con la página y, por tanto, su hilo principal. En Android pasa lo mismo: lo he comprobado grabando la misma portada en mi Pixel 8a, y todos los iframes se ejecutan en el proceso de la página. En Chrome de escritorio, cada iframe de otro sitio iría en un proceso aparte, y YouTube no saldría en la lista.',
        '¿Qué encontramos y cómo se podría mejorar? El mismo vídeo de YouTube está incrustado dos veces. Los iframes se pueden cargar con loading lazy, o con una fachada que solo carga el reproductor cuando se hace clic en ella. Y vale la pena revisar qué etiquetas carga el gestor de etiquetas durante la carga. Algunas de estas ideas las veremos en el bloque Moderno.',
      ],
    },
    en: {
      title: 'Who blocks the main thread of Baleària?',
      alt: "Perfetto UI with the load of the www.balearia.com home page. Below, the result of the “Blocking by origin” query, sorted from most to least: www.youtube.com, 9 tasks and 797 ms of blocking; www.googletagmanager.com, 17 tasks and 685 ms; sdk.privacy-center.org, 3 tasks and 610 ms, with one task of 624 ms; connect.facebook.net, 269 ms; t.contentsquare.net, 236 ms; www.balearia.com, the site's own code, 168 ms; and seven more origins, under 140 ms each.",
      caption: 'The load of the www.balearia.com home page on an emulated phone, with the CPU 4 times slower and cookies accepted.',
      frameTitle: 'Live demo: the load of www.balearia.com in Perfetto UI, with the blocking by origin query',
      queryTitle: 'Blocking by origin',
      queryLabel: 'The SQL query, to run in Perfetto UI on the same trace.',
      partsLabel: 'Blocking time since the first paint, according to the query',
      parts: {
        thirdParties: 'Third parties, across 11 domains',
        site: "Site's own code",
        noScript: 'Tasks with no script',
      },
      takeaway: 'Over 90% of the blocking comes from third parties. First on the list, the YouTube player, embedded twice.',
      table: {
        caption: 'Blocking by each origin since the first paint, in milliseconds',
        origin: 'Origin',
        who: 'Who it is',
        tasks: 'Tasks',
        blocking: 'Blocking (ms)',
        longest: 'Longest task (ms)',
      },
      who: {
        'www.youtube.com': 'YouTube, embedded video',
        'www.googletagmanager.com': 'Google Tag Manager',
        'sdk.privacy-center.org': 'Didomi (cookies)',
        'connect.facebook.net': 'Meta (Facebook)',
        't.contentsquare.net': 'Contentsquare',
        'www.balearia.com': "Site's own code",
        'cdn.us.heap-api.com': 'Heap',
        'analytics.tiktok.com': 'TikTok',
        'static.zdassets.com': 'Zendesk',
        '(no script)': 'No script',
        'bzrcdn.openai.com': 'OpenAI',
        'try.abtasty.com': 'AB Tasty',
        'widget.trustpilot.com': 'Trustpilot',
      },
      notes: [
        'A different site now. In the CrUX table, Baleària is the site with the highest INP: 508 milliseconds at the 75th percentile, on mobile. When the main thread is busy, interactions wait. I recorded the load of the home page on an emulated phone, with the CPU four times slower and cookies already accepted, and the question for Perfetto is this one: who keeps the main thread busy?',
        'The query applies the definition of Total Blocking Time to each origin. For every task longer than 50 milliseconds from First Contentful Paint on, it counts the part over 50 and credits it to the first script that runs in that task. Then it groups by domain and sorts from most to least. It is not exactly the TBT of Lighthouse, which stops at Time to Interactive: here it runs to the end of the recording.',
        "The result: about 3 seconds of blocking, and over 90% of it comes from third parties. First, the YouTube player, with 797 milliseconds; then Google Tag Manager, with 685, and the Didomi consent SDK, with 610, nearly all of it in a single task of 624. The site's own code comes sixth, with 168.",
        "An important caveat. In this trace, recorded with an automated browser, the YouTube, Trustpilot and Contentsquare iframes share a process with the page and therefore its main thread. The same happens on Android: I checked it by recording the same home page on my Pixel 8a, and every iframe runs in the page's process. In desktop Chrome, each cross-site iframe would run in a separate process, and YouTube would not show up on the list.",
        'What do we find, and how could it improve? The same YouTube video is embedded twice. Iframes can load with loading lazy, or behind a facade that only loads the player when someone clicks it. And it pays to review which tags the tag manager loads during page load. We will see some of these ideas in the Modern block.',
      ],
    },
  },
};
