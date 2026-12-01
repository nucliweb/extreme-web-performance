// Refreshes src/data/crux-menorca.json with the latest CrUX field data for
// the origins it lists (phone, p75). Needs CRUX_API_KEY in the environment.
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../src/data/crux-menorca.json', import.meta.url);
const KEY = process.env.CRUX_API_KEY;
if (!KEY) {
  console.error('Set CRUX_API_KEY to query the CrUX API.');
  process.exit(1);
}

const METRICS = { lcp: 'largest_contentful_paint', inp: 'interaction_to_next_paint', cls: 'cumulative_layout_shift' };
const data = JSON.parse(await readFile(FILE, 'utf8'));

for (const site of data.sites) {
  const response = await fetch(`https://chromeuxreport.googleapis.com/v1/records:queryRecord?key=${KEY}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ origin: site.origin, formFactor: data.formFactor, metrics: Object.values(METRICS) }),
  });
  if (!response.ok) {
    console.warn(`${site.origin}: no data (${response.status}), keeping the previous values`);
    continue;
  }
  const { record } = await response.json();
  for (const [key, metric] of Object.entries(METRICS)) site[key] = Number(record.metrics[metric].percentiles.p75);
  const { year, month, day } = record.collectionPeriod.lastDate;
  data.lastDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  console.log(`${site.origin}: LCP ${site.lcp} ms, INP ${site.inp} ms, CLS ${site.cls}`);
}

await writeFile(FILE, `${JSON.stringify(data, null, 2)}\n`);
