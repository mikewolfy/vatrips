#!/usr/bin/env node
// One-off helper: for each place, find the lead photo of its Wikipedia article, keep it only if it is a freely
// licensed Wikimedia Commons file, download a 500px copy and record author + license in data/photos.json.
// Re-runnable: places already in photos.json are skipped. Usage: node tools/fetch-photos.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src/assets/images/places');
const dbFile = join(root, 'data/photos.json');
mkdirSync(outDir, { recursive: true });
const UA = 'vatrips-site-builder/1.0 (family trips guide; static site)';
const db = existsSync(dbFile) ? JSON.parse(readFileSync(dbFile, 'utf8')) : {};
const skipped = existsSync(join(root, 'data/photos-skipped.json')) ? JSON.parse(readFileSync(join(root, 'data/photos-skipped.json'), 'utf8')) : {};

import { TITLES } from '../data/wiki-titles.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 6) {
  for (let i = 0; i < tries; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.status === 429 || (r.status === 200 && (r.headers.get('content-type') || '').includes('text/plain') && url.includes('api.php'))) {
      await sleep(15000 * (i + 1)); continue;
    }
    return r;
  }
  return null;
}
const text = (h) => String(h || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

for (const [id, title] of Object.entries(TITLES)) {
  if (db[id] || skipped[id]) continue;
  const skip = (why) => { skipped[id] = why; writeFileSync(join(root, 'data/photos-skipped.json'), JSON.stringify(skipped, null, 1)); console.log('skip', id, why); };
  try {
    const sr = await get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
    if (!sr || !sr.ok) { skip('no article'); await sleep(1200); continue; }
    const s = await sr.json();
    const thumb = s.thumbnail && s.thumbnail.source;
    if (s.type === 'disambiguation' || !thumb) { skip('no image'); continue; }
    const m = thumb.match(/\/wikipedia\/commons\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/([^/]+)\//);
    if (!m) { skip('image not on Commons'); continue; }
    const file = decodeURIComponent(m[1]);
    const ir = await get(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent('File:' + file)}&prop=imageinfo&iiprop=extmetadata|url&format=json&formatversion=2`);
    if (!ir) { skip('license lookup failed'); continue; }
    const info = (await ir.json()).query.pages[0].imageinfo?.[0];
    const md = info?.extmetadata || {};
    const lic = text(md.LicenseShortName?.value);
    const free = /^(CC BY|CC BY-SA|CC0|Public domain|PD|Copyrighted free use|GFDL)/i.test(lic) && md.NonFree?.value !== 'true';
    if (!free) { skip('license: ' + lic); continue; }
    const url500 = thumb.replace(/\/\d+px-/, '/500px-').split('?')[0];
    const dr = await get(url500);
    if (!dr || !dr.ok) { skip('download ' + (dr && dr.status)); continue; }
    const ext = (file.match(/\.(jpe?g|png|webp)$/i) || [, 'jpg'])[1].toLowerCase().replace('jpeg', 'jpg');
    const rel = `${id}.${/svg/i.test(file) ? 'png' : ext}`;
    writeFileSync(join(outDir, rel), Buffer.from(await dr.arrayBuffer()));
    db[id] = {
      file: rel, title: file.replace(/\.[a-z]+$/i, '').replace(/_/g, ' '), author: text(md.Artist?.value) || 'Unknown author',
      license: lic, licenseUrl: md.LicenseUrl?.value || '', page: info.descriptionurl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
    };
    writeFileSync(dbFile, JSON.stringify(db, null, 1));
    console.log('ok  ', id, '←', file, '|', lic);
  } catch (e) { console.log('err ', id, e.message); }
  await sleep(1500);
}
console.log('done', Object.keys(db).length, 'photos');
