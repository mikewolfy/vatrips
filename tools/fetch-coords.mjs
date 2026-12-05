#!/usr/bin/env node
// Helper: collect coordinates for each place from its Wikipedia article (REST summary API) into data/coords.json.
// Places with no article/coordinates are filled by hand in data/coords-manual.json. Re-runnable.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TITLES } from '../data/wiki-titles.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'data/coords.json');
const db = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
const UA = 'vatrips-site-builder/1.0 (family trips guide; static site)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [id, title] of Object.entries(TITLES)) {
  if (id in db) continue;
  let r;
  for (let i = 0; i < 5; i++) {
    r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`, { headers: { 'User-Agent': UA } });
    if (r.status !== 429) break;
    await sleep(10000 * (i + 1));
  }
  const c = r.ok ? (await r.json()).coordinates : null;
  db[id] = c ? [Number(c.lat.toFixed(4)), Number(c.lon.toFixed(4))] : null;
  console.log(id, db[id]);
  writeFileSync(file, JSON.stringify(db));
  await sleep(700);
}
console.log('done');
