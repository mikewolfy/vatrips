// Every page's content. Place data lives in /data and is rendered into cards here.
import { esc, pageHead, SITE } from './layout.mjs';
import { CATEGORIES } from '../data/helpers.mjs';
import { richmond } from '../data/places-richmond.mjs';
import { williamsburg, hamptonRoads, northVa, piedmont, shenandoah, skiing, farAway } from '../data/places-virginia.mjs';
import { dc, maryland, paDe, northCarolina, westVirginiaTennessee, upstateNy, southeast, bigTrips, newEngland } from '../data/places-beyond.mjs';
import { MONTHS, PICK_YOUR_OWN } from '../data/events.mjs';
import { ITINERARIES } from '../data/itineraries.mjs';
import { GUIDES as BASE_GUIDES } from '../data/guides.mjs';
import { OPTIONS, MORE_GUIDES } from '../data/guides-more.mjs';
const GUIDES = [...BASE_GUIDES, ...MORE_GUIDES].map((g) => ({ ...g, options: g.options || OPTIONS[g.id] || [] }));
import { DETAILS } from '../data/details.mjs';
import { readFileSync, existsSync } from 'node:fs';

// Photos (data/photos.json) are fetched by tools/fetch-photos.mjs from Wikimedia Commons; every one is freely licensed.
const photosFile = new URL('../data/photos.json', import.meta.url);
const PHOTOS = existsSync(photosFile) ? JSON.parse(readFileSync(photosFile, 'utf8')) : {};
const cleanAuthor = (a) => {
  let s = String(a || '').replace(/No machine-readable author provided\.?\s*/i, '').replace(/\s*assumed \(based on copyright claims\)\.?/i, '').replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
  if (s.length > 55) s = s.slice(0, 52).replace(/\s+\S*$/, '') + '…';
  return s || 'Unknown author';
};
// Coordinates: data/coords.json (from Wikipedia) overlaid with hand-set values in data/coords-manual.json.
const readJsonIf = (rel) => (existsSync(new URL(rel, import.meta.url)) ? JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8')) : {});
const COORDS = { ...readJsonIf('../data/coords.json'), ...readJsonIf('../data/coords-manual.json') };
const photoFigure = (p, root = '../') => {
  const ph = PHOTOS[p.id];
  if (!ph) return '';
  const lic = ph.licenseUrl ? `<a href="${esc(ph.licenseUrl)}" rel="noopener" target="_blank">${esc(ph.license)}</a>` : esc(ph.license);
  return `<figure class="place-photo"><img src="${root}images/places/${esc(ph.file)}" alt="${esc(p.name)}" loading="lazy" decoding="async"><figcaption>Photo: ${esc(cleanAuthor(ph.author))} · ${lic} · <a href="${esc(ph.page)}" rel="noopener" target="_blank">Wikimedia Commons</a></figcaption></figure>`;
};

// ---- Data ------------------------------------------------------------------
const VIRGINIA_GROUPS = [williamsburg, hamptonRoads, northVa, piedmont, shenandoah, skiing, farAway];
const BEYOND_GROUPS = [dc, maryland, paDe, northCarolina, westVirginiaTennessee, upstateNy, southeast, bigTrips, newEngland];
const virginia = VIRGINIA_GROUPS.flat();
const beyond = BEYOND_GROUPS.flat();
export const ALL = [...richmond, ...virginia, ...beyond];

const byId = new Map();
for (const p of ALL) {
  if (byId.has(p.id)) throw new Error(`Duplicate place id: ${p.id}`);
  byId.set(p.id, p);
}
const catIcon = Object.fromEntries(CATEGORIES.map((c) => [c.name, c.icon]));
for (const p of ALL) if (!catIcon[p.category]) throw new Error(`Unknown category "${p.category}" on ${p.id}`);

// Every place belongs to exactly one area: around Richmond, elsewhere in Virginia, or outside Virginia.
const AREA = (p) => (p.state !== 'VA' ? 'beyond' : p.region === 'Richmond Area' ? 'richmond' : 'virginia');
const AREA_PAGE = { richmond: 'richmond', virginia: 'virginia', beyond: 'beyond-virginia' };
const SECTION = (p) => AREA_PAGE[AREA(p)];
const STATE_NAMES = { VA: 'Virginia', DC: 'Washington, DC', MD: 'Maryland', PA: 'Pennsylvania', DE: 'Delaware', NC: 'North Carolina', WV: 'West Virginia', TN: 'Tennessee', NY: 'New York', FL: 'Florida', SC: 'South Carolina', GA: 'Georgia', MA: 'Massachusetts', CT: 'Connecticut' };
const PRICE_NOTE = { Free: 'Free or free general admission', $: 'Under about $15 per person', $$: 'About $15–$40 per person', $$$: 'Over about $40 per person' };

// ---- Helpers ---------------------------------------------------------------
/** A clean town name for filtering: drops the state suffix and rolls Richmond neighborhoods into Richmond. */
const townOf = (p) => (/Richmond/.test(p.city) ? 'Richmond' : p.city.replace(/, [A-Z]{2}$/, ''));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const mapUrl = (p) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${p.city} ${p.state}`)}`;

export function driveLabel(mins) {
  if (mins <= 20) return 'In Richmond';
  if (mins < 60) return `~${Math.round(mins / 5) * 5} min drive`;
  const h = Math.floor(mins / 60);
  const m = Math.round((mins % 60) / 15) * 15;
  const hh = m === 60 ? h + 1 : h;
  const mm = m === 60 ? 0 : m;
  return `~${hh} hr${mm ? ` ${mm} min` : ''} drive`;
}
const ageLabel = (a) => (a === 0 ? 'All ages' : `Ages ${a}+`);
const settingLabel = { indoor: 'Indoors', outdoor: 'Outdoors', both: 'Indoors & outdoors' };
const seasonNames = { sp: 'Spring', su: 'Summer', fa: 'Fall', wi: 'Winter' };
const seasonLabel = (s) => (s.length === 4 ? 'Year-round' : s.map((x) => seasonNames[x]).join(', '));

/** Save-to-favorites button. variant: 'pill' (on cards) or 'lg' (page header). */
const favBtn = (id, name, variant = 'pill') => `<button class="fav-btn fav-${variant}" type="button" data-fav="${esc(id)}" data-on="Saved" data-off="Save" aria-pressed="false" aria-label="Save ${esc(name)} to favorites" title="Save to favorites"><span class="fav-heart" aria-hidden="true">♡</span> <span class="fav-label">Save</span></button>`;

function cardExtras(p) {
  const dt = DETAILS[p.id];
  if (!dt) return '';
  return `<p class="card-time"><strong>Plan on:</strong> ${esc(dt.time)}</p><ul class="card-hl">${dt.highlights.slice(0, 3).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`;
}

function card(p) {
  const links = [
    p.url ? `<a class="btn btn-sm" href="${esc(p.url)}" rel="noopener" target="_blank">Website ↗</a>` : '',
    `<a class="btn btn-sm btn-ghost" href="${esc(mapUrl(p))}" rel="noopener" target="_blank">Map ↗</a>`,
  ].join('');
  return `<article class="card place" id="${esc(p.id)}" data-name="${esc(p.name.toLowerCase())}" data-text="${esc(`${p.name} ${p.city} ${p.blurb} ${p.region || ''}`.toLowerCase())}" data-cat="${esc(p.category)}" data-region="${esc(p.region || '')}" data-town="${esc(townOf(p))}" data-area="${AREA(p)}" data-state="${p.state}" data-mins="${p.mins}" data-cost="${p.cost}" data-age="${p.minAge}" data-seasons="${p.seasons.join(' ')}" data-setting="${p.setting}">
  ${photoFigure(p)}
  ${favBtn(p.id, p.name)}
  <div class="place-top">
    <span class="place-icon" aria-hidden="true">${catIcon[p.category]}</span>
    <div>
      <h3><a class="place-link" href="../places/${esc(p.id)}/">${esc(p.name)}</a></h3>
      <p class="loc">${esc(p.city)}${p.state !== 'VA' ? '' : ', VA'}</p>
    </div>
  </div>
  <div class="chip-row">
    <span class="chip">${esc(p.category)}</span>
    <span class="chip chip-drive">🚗 ${driveLabel(p.mins)}</span>
    <span class="chip chip-cost" title="${esc(PRICE_NOTE[p.cost])}">${p.cost === 'Free' ? 'Free' : p.cost}</span>
  </div>
  <p>${esc(p.blurb)}</p>
  <dl class="meta">
    <div><dt>Ages</dt><dd>${ageLabel(p.minAge)}</dd></div>
    <div><dt>Best season</dt><dd>${seasonLabel(p.seasons)}</dd></div>
    <div><dt>Setting</dt><dd>${settingLabel[p.setting]}</dd></div>
  </dl>
  ${cardExtras(p)}
  <p class="tip"><strong>Good to know:</strong> ${esc(p.tip)}</p>
  <div class="btn-row place-links"><a class="btn btn-sm" href="../places/${esc(p.id)}/">Full guide →</a>${links}</div>
</article>`;
}

const cards = (list) => `<div class="grid cols-2 place-grid">${list.map(card).join('\n')}</div>`;

/** A section of cards under a heading, hidden by the filter script when it is empty. */
function region(title, list, blurb = '') {
  if (!list.length) return '';
  return `<section class="region" id="${slug(title)}">
  <h2 class="region-title">${esc(title)}<span class="region-count">${list.length}</span></h2>
  ${blurb ? `<p class="muted region-blurb">${blurb}</p>` : ''}
  ${cards(list)}
</section>`;
}

function catChips(list) {
  const names = CATEGORIES.map((c) => c.name).filter((n) => list.some((p) => p.category === n));
  return `<div class="chip-row filter-chips" role="group" aria-label="Filter by type">
    <button class="chip" type="button" data-chip="" aria-pressed="true">All</button>
    ${names.map((n) => `<button class="chip" type="button" data-chip="${esc(n)}" aria-pressed="false">${catIcon[n]} ${esc(n)}</button>`).join('')}
  </div>
  <p class="result-count"><span id="result-count"></span></p>`;
}

/** Region / state / town selects for a list of places (region and state only when there is more than one). */
function placeFilters(list) {
  const count = (key) => { const m = new Map(); for (const p of list) { const k = key(p); m.set(k, (m.get(k) || 0) + 1); } return m; };
  const regions = count((p) => p.region);
  const states = count((p) => p.state);
  const towns = new Map();
  for (const p of list) {
    const t = townOf(p);
    if (!towns.has(t)) towns.set(t, { n: 0, regions: new Set(), states: new Set() });
    const e = towns.get(t); e.n++; e.regions.add(p.region); e.states.add(p.state);
  }
  const opt = (v, t, extra = '') => `<option value="${esc(v)}"${extra}>${esc(t)}</option>`;
  const fields = [];
  if (regions.size > 1) fields.push(`<div class="field"><label for="f-region">Region</label><select id="f-region" data-f="region">${opt('', `All regions (${list.length})`)}${[...regions].map(([r, n]) => opt(r, `${r} (${n})`)).join('')}</select></div>`);
  if (states.size > 1) fields.push(`<div class="field"><label for="f-state">State</label><select id="f-state" data-f="state">${opt('', `All states (${list.length})`)}${[...states].map(([st, n]) => opt(st, `${STATE_NAMES[st]} (${n})`)).join('')}</select></div>`);
  const townOpts = [...towns].sort((a, b) => a[0].localeCompare(b[0])).map(([t, e]) => opt(t, `${t} (${e.n})`, ` data-regions="${esc([...e.regions].join('|'))}" data-states="${[...e.states].join('|')}"`)).join('');
  fields.push(`<div class="field"><label for="f-town">Town or city</label><select id="f-town" data-f="town">${opt('', `All towns (${towns.size})`)}${townOpts}</select></div>`);
  return `<form class="filters card place-filters" onsubmit="return false" aria-label="Filter by place">
    <div class="toolbar">${fields.join('')}<div class="field"><button class="btn btn-ghost btn-sm" type="button" id="f-reset">Reset filters</button></div></div>
  </form>`;
}

function listPage({ path, title, lede, eyebrow, list, regions, note = '', placeFilter = false }) {
  return {
    path, title, description: lede.replace(/<[^>]+>/g, ''),
    scripts: ['explore.js'],
    body: `${pageHead({ title, lede, eyebrow })}
<div class="wrap section tight" data-filter-root>
  ${note}
  ${placeFilter ? placeFilters(list) : ''}
  ${catChips(list)}
  <div id="regions">${regions}</div>
  <div class="empty-state" id="empty" hidden>No places match that filter.</div>
</div>`,
  };
}

/** Split into drive-time bands. */
function bands(list) {
  const b = [
    ['Close to home (under 45 minutes)', (p) => p.mins < 45],
    ['A short drive (45 minutes to 2 hours)', (p) => p.mins >= 45 && p.mins <= 120],
    ['A real day trip (2 to 3 hours)', (p) => p.mins > 120 && p.mins <= 180],
    ['Make it a weekend (3 hours or more)', (p) => p.mins > 180],
  ];
  return b.map(([t, f]) => region(t, list.filter(f).sort((x, y) => x.mins - y.mins || x.name.localeCompare(y.name)))).join('');
}

/** [[place-id]] -> link to its card. */
function linkify(text) {
  return esc(text).replace(/\[\[([a-z0-9-]+)\]\]/g, (_, id) => {
    const p = byId.get(id);
    if (!p) throw new Error(`Itinerary references unknown place: ${id}`);
    return `<a href="../places/${id}/">${esc(p.name)}</a>`;
  });
}

const rad = (x) => (x * Math.PI) / 180;
const miles = (a, b) => {
  const h = Math.sin(rad(b[0] - a[0]) / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(rad(b[1] - a[1]) / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(h));
};
/** Place ids mentioned as [[id]] anywhere in some text or data. */
const idsIn = (x) => [...new Set([...JSON.stringify(x).matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map((m) => m[1]))];
/** Places near a set of stops (but not among them), nearest first. */
function nearbyTo(stopIds, limit = 8, radius = 30) {
  const have = new Set(stopIds);
  const pts = stopIds.map((id) => COORDS[id]).filter(Array.isArray);
  if (!pts.length) return [];
  return ALL.filter((q) => !have.has(q.id) && Array.isArray(COORDS[q.id]))
    .map((q) => ({ q, mi: Math.min(...pts.map((pt) => miles(pt, COORDS[q.id]))) }))
    .sort((a, b) => a.mi - b.mi).filter((x, i, arr) => x.mi <= radius || (arr.filter((y) => y.mi <= radius).length < 4 && x.mi <= radius * 2.5 && i < limit)).slice(0, limit);
}

// ---- Pages -----------------------------------------------------------------
export function buildPages() {
  const pages = [];
  const states = new Set(ALL.map((p) => p.state));
  const picks = ['maymont', 'colonial-williamsburg', 'belleisle', 'shenandoah-np', 'virginia-beach', 'smv', 'dc-mall', 'outer-banks', 'carter-mountain']
    .map((id) => byId.get(id));

  // Home ---------------------------------------------------------------------
  const ladder = [
    ['Under 30 min', 30, '🌳', 'Maymont, museums, parks and Kings Dominion'],
    ['Under 1 hour', 60, '🚗', 'Williamsburg, Petersburg, Fredericksburg'],
    ['Under 2 hours', 120, '🛣️', 'Charlottesville, Virginia Beach, DC'],
    ['Under 3 hours', 180, '⛰️', 'Shenandoah, Baltimore, Raleigh'],
    ['Under 5 hours', 300, '🏖️', 'Outer Banks, Gettysburg, Chincoteague'],
    ['Any distance', 999, '🧳', 'Smokies, New York City, Disney World'],
  ];
  pages.push({
    path: '',
    title: SITE.name,
    description: SITE.description,
    scripts: ['home.js'],
    inlineHead: `<script type="application/json" id="months-data">${JSON.stringify(MONTHS).replace(/</g, '\\u003c')}</script>`,
    body: `<section class="hero">
  <div class="wrap">
    <div>
      <p class="eyebrow">Richmond, Virginia &amp; beyond</p>
      <h1>Family adventures, from five minutes to five hours away.</h1>
      <p class="lede">A hand-built guide to ${ALL.length} family-friendly places around Richmond, across Virginia and beyond, from New York City to Disney World. Filter by drive time, kids’ ages, budget and season.</p>
      <div class="hero-actions">
        <a class="btn btn-light" href="explore/">Explore everything</a>
        <a class="btn btn-outline-light" href="map/">Open the map</a>
      </div>
      <div class="hero-stats">
        <div><strong>${ALL.length}</strong><span>places</span></div>
        <div><strong>${states.size}</strong><span>states &amp; DC</span></div>
        <div><strong>${ALL.filter((p) => p.cost === 'Free').length}</strong><span>free to enter</span></div>
        <div><strong>${ITINERARIES.length}</strong><span>sample itineraries</span></div>
      </div>
    </div>
    <div class="hero-art hero-card" aria-hidden="true">
      <div class="hero-card-inner">
        <p class="hero-card-title">How far from Richmond?</p>
        <ul class="hero-ladder">
          <li><span>15 min</span>Maymont</li>
          <li><span>1 hr</span>Williamsburg</li>
          <li><span>1¾ hr</span>Virginia Beach</li>
          <li><span>2 hr</span>Washington, DC</li>
          <li><span>2½ hr</span>Shenandoah</li>
          <li><span>4 hr</span>Outer Banks</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section"><div class="wrap">
  <div class="section-head"><h2>Start with how far you want to drive</h2><p class="muted">Times are approximate, from downtown Richmond without heavy traffic.</p></div>
  <div class="grid cols-3">
    ${ladder.map(([t, m, i, d]) => `<a class="card card-link" href="explore/?max=${m}"><div class="card-icon" aria-hidden="true">${i}</div><h3>${t}</h3><p>${d}</p><span class="more">See places →</span></a>`).join('\n    ')}
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="card month-card" id="this-month">
    <p class="eyebrow">On the calendar</p>
    <h2 class="card-title" id="this-month-title">Seasonal ideas</h2>
    <ul class="checklist" id="this-month-list"><li>Browse the <a href="seasonal/">seasonal calendar</a> for what to do each month.</li></ul>
    <p class="small muted" style="margin-top:1rem"><a href="seasonal/">See the full year →</a></p>
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="section-head"><h2>Browse by area</h2></div>
  <div class="grid cols-3">
    <a class="card card-link" href="explore/?area=richmond"><div class="card-icon" aria-hidden="true">📍</div><h3>Around Richmond</h3><p>${richmond.length} places in and near town, from museums to river days.</p><span class="more">See places →</span></a>
    <a class="card card-link" href="explore/?area=virginia"><div class="card-icon" aria-hidden="true">🌄</div><h3>Virginia beyond Richmond</h3><p>${virginia.length} day trips and getaways, including Williamsburg, the beach, mountains and skiing.</p><span class="more">See places →</span></a>
    <a class="card card-link" href="explore/?area=beyond"><div class="card-icon" aria-hidden="true">🧳</div><h3>Beyond Virginia</h3><p>${beyond.length} places from DC and the Outer Banks to New York City and Disney World.</p><span class="more">See places →</span></a>
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="section-head"><h2>Browse by type</h2></div>
  <div class="grid cols-4 cat-grid">
    ${CATEGORIES.map((c) => `<a class="card card-link" href="explore/?cat=${encodeURIComponent(c.name)}"><div class="card-icon" aria-hidden="true">${c.icon}</div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></a>`).join('\n    ')}
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="section-head"><h2>Good places to start</h2></div>
  <div class="grid cols-3">
    ${picks.map((p) => `<a class="card card-link" href="${SECTION(p)}/#${p.id}"><div class="card-icon" aria-hidden="true">${catIcon[p.category]}</div><h3>${esc(p.name)}</h3><p>${esc(p.blurb.split('. ')[0].replace(/\.$/, ''))}.</p><span class="more">${driveLabel(p.mins)} →</span></a>`).join('\n    ')}
  </div>
</div></section>

<section class="section tight"><div class="wrap">
  <div class="grid cols-4">
    <a class="card card-link" href="map/"><div class="card-icon" aria-hidden="true">📍</div><h3>Interactive map</h3><p>See every place on a map of Richmond, Virginia and the wider region.</p><span class="more">Open the map →</span></a>
    <a class="card card-link" href="itineraries/"><div class="card-icon" aria-hidden="true">🗺️</div><h3>Ready-made itineraries</h3><p>Williamsburg, the beach, Shenandoah, DC and more, planned hour by hour.</p><span class="more">See itineraries →</span></a>
    <a class="card card-link" href="free-and-cheap/"><div class="card-icon" aria-hidden="true">🎟️</div><h3>Free &amp; cheap</h3><p>${ALL.filter((p) => p.cost === 'Free').length} places that cost nothing to enter.</p><span class="more">Save money →</span></a>
    <a class="card card-link" href="rainy-day/"><div class="card-icon" aria-hidden="true">☔</div><h3>Rainy-day ideas</h3><p>${ALL.filter((p) => p.setting === 'indoor').length} indoor places for wet or freezing days.</p><span class="more">Stay dry →</span></a>
  </div>
</div></section>`,
  });

  // Richmond -----------------------------------------------------------------
  const richmondCats = CATEGORIES.map((c) => region(`${c.icon} ${c.name}`, richmond.filter((p) => p.category === c.name))).join('');
  pages.push(listPage({
    path: 'richmond', title: 'Things to Do in Richmond', eyebrow: 'Close to home',
    lede: `${richmond.length} family-friendly ideas in and around Richmond, from museums and gardens to river days, history and a theme park 30 minutes up the road.`,
    list: richmond, regions: richmondCats, placeFilter: true,
  }));

  // Virginia -----------------------------------------------------------------
  const vaRegions = VIRGINIA_GROUPS.map((g) => region(g[0].region, g.slice().sort((a, b) => a.mins - b.mins))).join('');
  pages.push(listPage({
    path: 'virginia', title: 'Day Trips & Getaways in Virginia', eyebrow: 'Get away',
    lede: `${virginia.length} places across the Commonwealth, grouped by direction from Richmond: colonial Williamsburg, the beach, Fredericksburg, Charlottesville, Shenandoah, ski slopes and the far corners.`,
    list: virginia, regions: vaRegions, placeFilter: true,
  }));

  // Beyond Virginia ----------------------------------------------------------
  const beyondRegions = BEYOND_GROUPS.map((g) => region(g[0].region, g.slice().sort((a, b) => a.mins - b.mins))).join('');
  pages.push(listPage({
    path: 'beyond-virginia', title: 'Beyond Virginia', eyebrow: 'Get away',
    lede: `${beyond.length} places outside Virginia: Washington DC, Maryland, Pennsylvania, Delaware, North Carolina, West Virginia and Tennessee for long weekends, plus the Carolinas, Georgia, New York and Florida for bigger trips.`,
    list: beyond, regions: beyondRegions, placeFilter: true,
  }));

  // Explore (everything, with filters) ---------------------------------------
  const opt = (v, t) => `<option value="${esc(v)}">${esc(t)}</option>`;
  pages.push({
    path: 'explore', title: 'Explore Everything',
    description: 'Search and filter every place by drive time, type, cost, child’s age, season and indoor or outdoor.',
    scripts: ['explore.js'],
    body: `${pageHead({ title: 'Explore Everything', eyebrow: 'Search & filter', lede: 'Narrow all ' + ALL.length + ' places by how far you will drive, how old your kids are, your budget and the season.' })}
<div class="wrap section tight" data-filter-root>
  <form class="card filters" id="filters" onsubmit="return false" aria-label="Filter places">
    <div class="toolbar">
      <div class="field"><label for="f-q">Search</label><input type="search" id="f-q" data-f="q" placeholder="Name, town or keyword"></div>
      <div class="field"><label for="f-area">Area</label><select id="f-area" data-f="area">${opt('', 'Everywhere')}${opt('richmond', `Around Richmond (${richmond.length})`)}${opt('virginia', `Virginia beyond Richmond (${virginia.length})`)}${opt('beyond', `Beyond Virginia (${beyond.length})`)}</select></div>
      <div class="field"><label for="f-max">Drive time</label><select id="f-max" data-f="max">
        ${opt('999', 'Any distance')}${opt('30', 'Under 30 minutes')}${opt('60', 'Under 1 hour')}${opt('120', 'Under 2 hours')}${opt('180', 'Under 3 hours')}${opt('300', 'Under 5 hours')}</select></div>
      <div class="field"><label for="f-cat">Type</label><select id="f-cat" data-f="cat">${opt('', 'Any type')}${CATEGORIES.map((c) => opt(c.name, `${c.icon} ${c.name}`)).join('')}</select></div>
      <div class="field"><label for="f-state">State</label><select id="f-state" data-f="state">${opt('', 'Any state')}${[...states].map((s) => opt(s, STATE_NAMES[s])).join('')}</select></div>
      <div class="field"><label for="f-cost">Budget</label><select id="f-cost" data-f="cost">${opt('', 'Any price')}${opt('Free', 'Free only')}${opt('$', 'Free or $')}${opt('$$', '$$ or less')}</select></div>
      <div class="field"><label for="f-age">Youngest child</label><select id="f-age" data-f="age">${opt('', 'Any age')}${opt('2', 'Toddler (0–2)')}${opt('5', 'Preschool (3–5)')}${opt('8', 'Elementary (6–8)')}${opt('12', 'Tween (9–12)')}</select></div>
      <div class="field"><label for="f-season">Season</label><select id="f-season" data-f="season">${opt('', 'Any season')}${opt('sp', 'Spring')}${opt('su', 'Summer')}${opt('fa', 'Fall')}${opt('wi', 'Winter')}</select></div>
      <div class="field"><label for="f-setting">Setting</label><select id="f-setting" data-f="setting">${opt('', 'Indoor or outdoor')}${opt('indoor', 'Indoors')}${opt('outdoor', 'Outdoors')}</select></div>
    </div>
    <div class="btn-row"><button class="btn btn-ghost btn-sm" type="button" id="f-reset">Reset filters</button></div>
  </form>
  <p class="result-count"><span id="result-count"></span><span class="muted small">Sorted nearest first</span></p>
  <div id="regions">${cards(ALL.slice().sort((a, b) => a.mins - b.mins || a.name.localeCompare(b.name)))}</div>
  <div class="empty-state" id="empty" hidden>No places match those filters. Try widening your drive time or budget.</div>
</div>`,
  });

  // Map ----------------------------------------------------------------------
  const mapped = ALL.filter((p) => Array.isArray(COORDS[p.id]));
  const unmapped = ALL.filter((p) => !Array.isArray(COORDS[p.id]));
  if (unmapped.length) console.warn(`No coordinates for: ${unmapped.map((p) => p.id).join(', ')}`);
  const mapData = mapped.map((p) => ({
    id: p.id, n: p.name, c: p.city + (p.state === 'VA' ? ', VA' : ''), lat: COORDS[p.id][0], lng: COORDS[p.id][1], cat: p.category, i: catIcon[p.category],
    a: AREA(p), s: 'places', m: p.mins, d: driveLabel(p.mins), $: p.cost, b: p.blurb.split('. ')[0].replace(/\.$/, '') + '.', ph: PHOTOS[p.id] ? PHOTOS[p.id].file : '',
  }));
  pages.push({
    path: 'map', title: 'Interactive Map',
    description: 'An interactive map of family-friendly places around Richmond, across Virginia and in the wider mid-Atlantic and Southeast region.',
    scripts: ['../vendor/leaflet/leaflet.js', '../vendor/leaflet/leaflet.markercluster.js', 'map.js'],
    inlineHead: `<link rel="stylesheet" href="../assets/vendor/leaflet/leaflet.css">\n<link rel="stylesheet" href="../assets/vendor/leaflet/MarkerCluster.css">\n<link rel="stylesheet" href="../assets/vendor/leaflet/MarkerCluster.Default.css">\n<script type="application/json" id="map-data">${JSON.stringify(mapData).replace(/</g, '\\u003c')}</script>`,
    body: `${pageHead({ title: 'Interactive Map', eyebrow: 'Explore', lede: `One map of every place, from downtown Richmond to Orlando. Zoom and drag to explore, tap a pin for details, and filter by type.` })}
<div class="wrap section tight">
  <div class="map-controls">
    <div class="map-jump" role="group" aria-label="Zoom the map to">
      <span class="small muted">Zoom to:</span>
      <button class="chip" type="button" data-view="richmond">Richmond</button>
      <button class="chip" type="button" data-view="virginia">Virginia</button>
      <button class="chip" type="button" data-view="region">Mid-Atlantic &amp; Southeast</button>
      <button class="chip" type="button" data-view="all">Everything</button>
    </div>
    <ul class="map-legend" aria-label="Legend">
      <li><span class="dot dot-richmond"></span>Around Richmond</li>
      <li><span class="dot dot-virginia"></span>Virginia beyond Richmond</li>
      <li><span class="dot dot-beyond"></span>Beyond Virginia</li>
    </ul>
  </div>
  <div class="chip-row filter-chips" id="map-chips" role="group" aria-label="Filter by type">
    <button class="chip" type="button" data-chip="" aria-pressed="true">All</button>
    ${CATEGORIES.map((c) => `<button class="chip" type="button" data-chip="${esc(c.name)}" aria-pressed="false">${c.icon} ${esc(c.name)}</button>`).join('')}
  </div>
  <p class="result-count"><span id="map-count"></span><span class="muted small">Pins are approximate. Use the Directions link for exact routing.</span></p>
  <div id="map" class="map" role="region" aria-label="Map of family-friendly places" data-root="../"></div>
  <noscript><p class="note card">The interactive map needs JavaScript. You can still browse every place on the <a href="../explore/">Explore page</a>.</p></noscript>
  <p class="small muted" style="margin-top:0.8rem">Map &copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> contributors, rendered with <a href="https://leafletjs.com" rel="noopener">Leaflet</a> and Leaflet.markercluster.</p>
</div>`,
  });

  // Free & cheap -------------------------------------------------------------
  const free = ALL.filter((p) => p.cost === 'Free');
  const cheap = ALL.filter((p) => p.cost === '$');
  pages.push(listPage({
    path: 'free-and-cheap', title: 'Free & Cheap Family Fun', eyebrow: 'Plan',
    lede: `${free.length} places that are free to enter and ${cheap.length} more that are under about $15 per person.`,
    list: [...free, ...cheap],
    note: `<div class="card note"><p><strong>Free</strong> means free entry or free general admission. Parking, special exhibits, tours and food can still cost money, and some state and national parks charge a per-vehicle fee. Always check the website before you go.</p></div>`,
    regions: region('Free to enter', free.sort((a, b) => a.mins - b.mins)) + region('Under about $15 per person', cheap.sort((a, b) => a.mins - b.mins)),
  }));

  // Rainy day ----------------------------------------------------------------
  const indoor = ALL.filter((p) => p.setting === 'indoor');
  const mixed = ALL.filter((p) => p.setting === 'both' && p.mins < 120);
  pages.push(listPage({
    path: 'rainy-day', title: 'Rainy-Day & Cold-Weather Ideas', eyebrow: 'Plan',
    lede: `${indoor.length} indoor places for wet, hot or freezing days, plus ${mixed.length} nearby spots with plenty of indoor time.`,
    list: [...indoor, ...mixed],
    regions: bands(indoor).replace(/<h2 class="region-title">/g, '<h2 class="region-title">☔ ') + region('Mixed indoor & outdoor (within 2 hours)', mixed.sort((a, b) => a.mins - b.mins)),
  }));

  // Itineraries --------------------------------------------------------------
  pages.push({
    path: 'itineraries', title: 'Sample Itineraries',
    description: 'Ready-made family days and weekends: Richmond, Williamsburg, Virginia Beach, Shenandoah, Washington DC, the Outer Banks and the Smokies.',
    body: `${pageHead({ title: 'Sample Itineraries', eyebrow: 'Plan', lede: 'Ready-made days and weekends. Swap anything out, and treat the times as a rhythm rather than a schedule.' })}
<div class="wrap section tight">
  <h2>Destination guides</h2>
  <p class="muted">Several attractions in one area, planned as a day or a weekend.</p>
  <div class="grid cols-3 guide-grid" style="margin-bottom:2rem">
    ${GUIDES.map((g) => `<div class="card-wrap">${favBtn(`it:${g.id}`, `${g.title} itinerary`)}<a class="card card-link" href="${g.id}/"><div class="card-icon" aria-hidden="true">${g.icon}</div><h3>${esc(g.title)}</h3><p>${esc(g.blurb)}</p><span class="chip-row"><span class="chip">${esc(g.length)}</span><span class="chip chip-drive">🚗 ${esc(g.from)}</span></span><span class="more">See the plan →</span></a></div>`).join('\n    ')}
  </div>
  <h2>Quick sample plans</h2>
  <div class="chip-row" style="margin-bottom:1.5rem">${ITINERARIES.map((i) => `<a class="chip" href="#${i.id}">${i.icon} ${esc(i.title)}</a>`).join('')}</div>
  <div class="stack">
  ${ITINERARIES.map((i) => `<section class="card itinerary" id="${i.id}">
    ${favBtn(`it:${i.id}`, i.title)}<div class="it-head"><span class="place-icon" aria-hidden="true">${i.icon}</span><div><h2>${esc(i.title)}</h2>
    <div class="chip-row"><span class="chip">${esc(i.length)}</span><span class="chip chip-drive">🚗 ${esc(i.drive)}</span></div></div></div>
    <p>${esc(i.blurb)}</p>
    ${i.days.map((d) => `${d.label ? `<h3 class="day-label">${esc(d.label)}</h3>` : ''}<ol class="timeline">${d.steps.map(([t, s]) => `<li><span class="when">${esc(t)}</span><span>${linkify(s)}</span></li>`).join('')}</ol>`).join('')}
    ${(() => { const near = nearbyTo(idsIn(i.days), 6, 25); return near.length ? `<h3 class="day-label">Nearby attractions</h3><div class="chip-row">${near.map((x) => `<a class="chip" href="../places/${esc(x.q.id)}/">${catIcon[x.q.category]} ${esc(x.q.name)}</a>`).join('')}</div>` : ''; })()}
  </section>`).join('\n  ')}
  </div>
</div>`,
  });

  // Destination guides -------------------------------------------------------
  for (const g of GUIDES) {
    const mentioned = idsIn([g.days, g.options, g.base, g.stay]);
    const stopIds = [...g.stops, ...mentioned.filter((id) => !g.stops.includes(id))];
    const stopPlaces = stopIds.map((id) => { const p = byId.get(id); if (!p) throw new Error(`Guide ${g.id} references unknown place: ${id}`); return p; });
    const nearGuide = nearbyTo(stopIds);
    const tripLinkify = (text) => linkify(text).replace(/href="\.\.\/places\//g, 'href="../../places/');
    const mapPts = stopPlaces.filter((p) => Array.isArray(COORDS[p.id])).map((p) => ({ id: p.id, n: p.name, lat: COORDS[p.id][0], lng: COORDS[p.id][1] }));
    const others = GUIDES.filter((x) => x.id !== g.id).sort((a, b) => Math.abs(a.stops.length - g.stops.length) - Math.abs(b.stops.length - g.stops.length)).slice(0, 3);
    pages.push({
      path: `itineraries/${g.id}`,
      title: `${g.title} Itinerary`,
      description: `${g.title} with kids: ${g.blurb}`.slice(0, 200),
      scripts: mapPts.length ? ['../vendor/leaflet/leaflet.js', 'detail.js'] : [],
      inlineHead: mapPts.length ? `<link rel="stylesheet" href="../../assets/vendor/leaflet/leaflet.css">\n<script type="application/json" id="trip-map-data">${JSON.stringify(mapPts).replace(/</g, '\\u003c')}</script>` : '',
      body: `${pageHead({ title: g.title, eyebrow: 'Itinerary', lede: esc(g.blurb), crumbs: [{ label: 'Home', href: '../../' }, { label: 'Itineraries', href: '../' }, { label: g.title }], actions: favBtn(`it:${g.id}`, `${g.title} itinerary`, 'lg') })}
<div class="wrap section tight detail">
  <div class="detail-grid">
    <div class="detail-main">
      <div class="chip-row"><span class="chip">${esc(g.length)}</span><span class="chip chip-drive">🚗 ${esc(g.from)} from Richmond</span></div>
      <h2>The plan</h2>
      ${g.days.map((d) => `${d.label ? `<h3 class="day-label">${esc(d.label)}</h3>` : ''}<ol class="timeline">${d.steps.map(([t, x]) => `<li><span class="when">${esc(t)}</span><span>${tripLinkify(x)}</span></li>`).join('')}</ol>`).join('')}
      ${g.options.length ? `<h2>Other ways to do it</h2><div class="stack">${g.options.map((o) => `<section class="card option"><h3>${esc(o.label)}</h3>${o.blurb ? `<p class="muted">${esc(o.blurb)}</p>` : ''}<ol class="timeline">${o.steps.map(([t, x]) => `<li><span class="when">${esc(t)}</span><span>${tripLinkify(x)}</span></li>`).join('')}</ol></section>`).join('')}</div>` : ''}
      <h2>Where to base yourself</h2>
      <p>${esc(g.base)}</p>
      <p>${tripLinkify(g.stay)}</p>
      <h2>Tips</h2>
      <ul class="detail-list">${g.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="small muted">Hours, ticketing and prices change, so check each attraction’s website before you go. Drive times are approximate.</p>
    </div>
    <aside class="detail-side">
      ${mapPts.length ? '<div id="trip-map" class="map place-map trip-map" role="region" aria-label="Map of the stops"></div>' : ''}
      <div class="card"><h2 class="side-title">Places on this trip</h2><ul class="link-list stop-list">${stopPlaces.map((p) => `<li><a href="../../places/${esc(p.id)}/">${catIcon[p.category]} ${esc(p.name)}</a> <span class="small muted">${driveLabel(p.mins)}</span></li>`).join('')}</ul></div>
    </aside>
  </div>
  ${nearGuide.length ? `<h2>Nearby attractions</h2><p class="muted">Other places on this site within about 30 miles of these stops.</p><div class="mini-grid">${nearGuide.map((x) => `<a class="mini-place" href="../../places/${esc(x.q.id)}/">${PHOTOS[x.q.id] ? `<img src="../../images/places/${esc(PHOTOS[x.q.id].file)}" alt="" loading="lazy">` : `<span class="mini-icon" aria-hidden="true">${catIcon[x.q.category]}</span>`}<span><strong>${esc(x.q.name)}</strong><small>${esc(x.q.city.replace(/, [A-Z]{2}$/, ''))} · ${Math.max(1, Math.round(x.mi))} mi from a stop</small></span></a>`).join('')}</div>` : ''}
  <h2>More itineraries</h2>
  <div class="mini-grid">${others.map((o) => `<a class="mini-place" href="../${o.id}/"><span class="mini-icon" aria-hidden="true">${o.icon}</span><span><strong>${esc(o.title)}</strong><small>${esc(o.length)}</small></span></a>`).join('')}</div>
</div>`,
    });
  }

  // Search -------------------------------------------------------------------
  const flat = (x) => String(x || '').toLowerCase();
  const searchIndex = [
    ...ALL.map((p) => { const dt = DETAILS[p.id]; return {
      k: 'p', id: p.id, n: p.name, c: p.city.replace(/, [A-Z]{2}$/, '') + (p.state === 'VA' ? ', VA' : `, ${p.state}`), i: catIcon[p.category], d: driveLabel(p.mins), b: p.blurb,
      f: flat(`${p.category} ${p.region} ${STATE_NAMES[p.state]} ${AREA(p) === 'richmond' ? 'around richmond' : ''} ${p.setting === 'indoor' ? 'indoor rainy day' : ''} ${p.cost === 'Free' ? 'free' : ''}`),
      t: flat(dt ? `${dt.highlights.join(' ')} ${dt.overview.join(' ')} ${dt.kids} ${dt.eat}` : p.tip),
    }; }),
    ...GUIDES.map((g) => ({
      k: 'g', id: g.id, n: `${g.title} itinerary`, c: g.length, i: g.icon, d: g.from, b: g.blurb, f: 'itinerary guide day trip weekend plan',
      t: flat(g.stops.map((id) => byId.get(id).name).join(' ')),
    })),
  ];
  pages.push({
    path: 'search', title: 'Search',
    description: 'Search every place and itinerary by name, town, type or what you want to do.',
    scripts: ['search.js'],
    inlineHead: `<script type="application/json" id="search-data">${JSON.stringify(searchIndex).replace(/</g, '\\u003c')}</script>`,
    body: `${pageHead({ title: 'Search', eyebrow: 'Find it fast', lede: `Search all ${ALL.length} places and ${GUIDES.length} itineraries by name, town, type or what you want to do (try “caves”, “free”, “ski” or “Luray”).` })}
<div class="wrap section tight" id="search-root" data-root="../">
  <form class="search-form" role="search" onsubmit="return false"><label class="sr-only" for="q">Search</label><input id="q" type="search" placeholder="Search places and itineraries…" autocomplete="off" autofocus><button class="btn btn-ghost btn-sm" type="button" id="q-clear">Clear</button></form>
  <p class="result-count"><span id="q-count"></span></p>
  <div id="q-results" class="stack"></div>
  <noscript><p>Search needs JavaScript enabled. Try <a href="../explore/">Explore</a> instead.</p></noscript>
</div>`,
  });

  // Seasonal -----------------------------------------------------------------
  pages.push({
    path: 'seasonal', title: 'Seasonal Calendar',
    description: 'What to do each month around Richmond and Virginia: festivals, pick-your-own, fall foliage, beach season and holiday lights.',
    body: `${pageHead({ title: 'Seasonal Calendar', eyebrow: 'Plan', lede: 'What is worth doing each month. Event dates shift from year to year, so confirm before you go.' })}
<div class="wrap section tight">
  <div class="card" style="margin-bottom:1.5rem"><h2 class="card-title">Pick-your-own calendar</h2>
    <div class="pyo">${PICK_YOUR_OWN.map(([f, w]) => `<div><strong>${esc(f)}</strong><span>${esc(w)}</span></div>`).join('')}</div>
    <p class="small muted" style="margin:1rem 0 0">Ripening varies with the weather, so call or check the farm’s social page first.</p></div>
  <div class="grid cols-3 months">
  ${MONTHS.map((m) => `<section class="card month season-${m.season.toLowerCase()}" id="${m.m.toLowerCase()}"><p class="eyebrow">${esc(m.season)}</p><h3>${m.m}</h3>
    <ul class="link-list">${m.items.map(([t, w, d]) => `<li><strong>${esc(t)}</strong><p><em>${esc(w)}</em> — ${esc(d)}</p></li>`).join('')}</ul></section>`).join('\n  ')}
  </div>
</div>`,
  });

  // Planning -----------------------------------------------------------------
  const tiers = Object.entries(PRICE_NOTE).map(([k, v]) => `<li><strong>${k}</strong> — ${v}</li>`).join('');
  pages.push({
    path: 'planning', title: 'Tips for Trips with Kids',
    description: 'Practical tips for family day trips and weekend getaways: how far to drive, what to pack, passes that save money and how to avoid crowds.',
    body: `${pageHead({ title: 'Tips for Trips with Kids', eyebrow: 'Plan', lede: 'A few things that make family outings smoother. These are rules of thumb, not rules.' })}
<div class="wrap section tight"><div class="grid cols-2">
  <div class="card"><h2 class="card-title">How far to go</h2>
    <ul class="checklist">
      <li><strong>Under 5:</strong> keep it under about an hour each way, and plan around naps.</li>
      <li><strong>Ages 5–9:</strong> two hours is comfortable, and a good snack stop helps.</li>
      <li><strong>Tweens and teens:</strong> they can handle a long day if there is something they chose.</li>
      <li><strong>Overnights:</strong> anything over three hours is usually nicer as a weekend than a marathon day.</li>
    </ul></div>
  <div class="card"><h2 class="card-title">Pack list</h2>
    <ul class="checklist">
      <li>Water bottles and more snacks than you think you need</li>
      <li>Sunscreen, hats and bug spray (and a tick check after hikes)</li>
      <li>A change of clothes and towels, especially near water</li>
      <li>Layers: caves, mountains and air conditioning are all chilly</li>
      <li>A wagon or stroller for big parks and zoos</li>
      <li>Offline maps, a car-game list and an audiobook</li>
    </ul></div>
  <div class="card"><h2 class="card-title">Save money</h2>
    <ul class="checklist">
      <li>Buy tickets online, since many places discount them or require timed entry.</li>
      <li>Ask about a membership at a museum or zoo you will visit twice. Many have reciprocal programs with other museums.</li>
      <li>Look at the National Parks &ldquo;Every Kid Outdoors&rdquo; pass for 4th graders and the America the Beautiful pass for families.</li>
      <li>Virginia State Parks sell annual parking passes that pay for themselves quickly.</li>
      <li>Go on a weekday, and stay a few blocks from the main attraction.</li>
      <li>Pack lunch. Many parks have picnic areas.</li>
    </ul></div>
  <div class="card"><h2 class="card-title">Beat the crowds</h2>
    <ul class="checklist">
      <li>Arrive when the gates open, or go for the last two hours of the day.</li>
      <li>Fall color weekends in Shenandoah, summer weekends at the beach and Saturdays in Williamsburg are the busiest.</li>
      <li>Book lodging for events such as the Chincoteague Pony Swim many months ahead.</li>
      <li>Have a rainy-day backup for each outdoor plan.</li>
    </ul></div>
  <div class="card"><h2 class="card-title">Water &amp; trail safety</h2>
    <ul class="checklist">
      <li>Rivers such as the James can rise fast. Check levels and wear life jackets with kids.</li>
      <li>Stay behind the rails at overlooks and waterfalls.</li>
      <li>Never feed or approach wild ponies, horses or bears.</li>
      <li>Tell someone your plan if you hike somewhere remote.</li>
    </ul></div>
  <div class="card"><h2 class="card-title">How prices are shown</h2>
    <ul class="checklist">${tiers}</ul>
    <p class="small muted" style="margin:1rem 0 0">These tiers are rough guides to help you compare, not quotes. Prices change, so check the attraction’s website.</p></div>
</div></div>`,
  });

  // About --------------------------------------------------------------------
  pages.push({
    path: 'about', title: 'About this site',
    description: 'About VA Family Trips: a hand-built family guide to Richmond, Virginia and nearby states.',
    body: `${pageHead({ title: 'About this site', eyebrow: 'About' })}
<div class="wrap section tight"><div class="card prose">
  <p>${esc(SITE.name)} is a personal, hand-built guide to family outings around Richmond, Virginia, from five-minute detours to long weekends in the states next door. It is a plain static site with no ads, tracking or accounts, made by <a href="${SITE.ownerUrl}">${esc(SITE.owner)}</a> for friends and family.</p>
  <h2>How to use it</h2>
  <ul>
    <li>Use <a href="../explore/">Explore</a> to filter by drive time, kids’ ages, budget, season and indoor or outdoor.</li>
    <li>Use <a href="../itineraries/">Itineraries</a> when you want a plan handed to you.</li>
    <li>Use the <a href="../seasonal/">Seasonal Calendar</a> to see what is on when.</li>
  </ul>
  <h2>Please double-check before you go</h2>
  <p>Hours, prices, tour schedules, closures and event dates change often. Drive times are approximate, from downtown Richmond. Always check an attraction’s own website or call ahead, particularly for seasonal attractions, parks that need timed tickets and anything with age or height limits. Map and website links open in a new tab.</p>
  ${Object.keys(PHOTOS).length ? `<h2>Photo credits</h2>
  <p>Photos come from Wikimedia Commons and are used under their free licenses. Each card links to the original file page.</p>
  <ul class="credits small">${ALL.filter((p) => PHOTOS[p.id]).map((p) => { const ph = PHOTOS[p.id]; return `<li><strong>${esc(p.name)}</strong>: ${esc(cleanAuthor(ph.author))}, ${esc(ph.license)} (<a href="${esc(ph.page)}" rel="noopener" target="_blank">source</a>)</li>`; }).join('')}</ul>` : ''}
  <h2>Adding places</h2>
  <p>Every place lives in a simple list in the <code>data/</code> folder. Add a line, run <code>node build.mjs</code>, and the cards, filters and counts update automatically.</p>
</div></div>`,
  });

  // Favorites ----------------------------------------------------------------
  const favData = ALL.map((p) => ({ id: p.id, n: p.name, c: p.city + (p.state === 'VA' ? ', VA' : `, ${p.state}`), i: catIcon[p.category], cat: p.category, d: driveLabel(p.mins), m: p.mins, $: p.cost, b: p.blurb, ph: PHOTOS[p.id] ? PHOTOS[p.id].file : '' })).concat(
    GUIDES.map((g) => ({ id: `it:${g.id}`, n: g.title, c: g.length, i: g.icon, cat: 'Itinerary', d: g.from, m: 9e5, $: '', b: g.blurb, ph: '', u: `itineraries/${g.id}/` })),
    ITINERARIES.map((x) => ({ id: `it:${x.id}`, n: x.title, c: x.length, i: x.icon, cat: 'Itinerary', d: x.drive, m: 9e5, $: '', b: x.blurb, ph: '', u: `itineraries/#${x.id}` })),
  );
  pages.push({
    path: 'favorites', title: 'My Favorites',
    description: 'Your saved places, stored in this browser, with a link you can share.',
    inlineHead: `<script type="application/json" id="fav-data">${JSON.stringify(favData).replace(/</g, '\\u003c')}</script>`,
    body: `${pageHead({ title: 'My Favorites', eyebrow: 'Plan', lede: 'Tap the ♡ Save button on any place or itinerary to keep it here. Favorites live in this browser, and you can share your list with a link.' })}
<div class="wrap section tight" id="fav-root" data-root="../">
  <div class="fav-banner" id="fav-banner" hidden></div>
  <div class="btn-row fav-actions" id="fav-actions" hidden>
    <button class="btn" type="button" id="fav-share">🔗 Copy share link</button>
    <button class="btn btn-ghost" type="button" id="fav-clear">Clear all</button>
    <span class="small muted" id="fav-status" role="status"></span>
  </div>
  <h2 id="fav-it-h" hidden>Itineraries</h2>
  <div class="grid cols-2 place-grid" id="fav-it-list"></div>
  <h2 id="fav-pl-h" hidden>Places</h2>
  <div class="grid cols-2 place-grid" id="fav-list"></div>
  <div class="empty-state" id="fav-empty" hidden>No favorites yet. Browse <a href="../richmond/">Richmond</a>, <a href="../virginia/">Virginia</a> or <a href="../explore/">everything</a> and tap the ♡ to save places here.</div>
  <noscript><p>Favorites need JavaScript enabled.</p></noscript>
</div>`,
  });

  // Place detail pages -------------------------------------------------------
  const missing = ALL.filter((p) => !DETAILS[p.id]);
  if (missing.length) console.warn(`No detail entry for: ${missing.map((p) => p.id).join(', ')}`);
  const RVA = [37.5407, -77.436];
  const miniCard = (q, extra = '') => `<a class="mini-place" href="../${esc(q.id)}/">${PHOTOS[q.id] ? `<img src="../../images/places/${esc(PHOTOS[q.id].file)}" alt="" loading="lazy">` : `<span class="mini-icon" aria-hidden="true">${catIcon[q.category]}</span>`}<span><strong>${esc(q.name)}</strong><small>${esc(q.city)} · ${driveLabel(q.mins)}${extra}</small></span></a>`;
  const AREA_LABEL = { richmond: 'Around Richmond', virginia: 'Virginia beyond Richmond', beyond: 'Beyond Virginia' };
  for (const p of ALL) {
    const dt = DETAILS[p.id];
    if (!dt) continue;
    const c = COORDS[p.id];
    const near = c ? ALL.filter((q) => q.id !== p.id && Array.isArray(COORDS[q.id])).map((q) => ({ q, mi: miles(c, COORDS[q.id]) })).filter((x) => x.mi <= 60).sort((a, b) => a.mi - b.mi).slice(0, 4) : [];
    const nearIds = new Set(near.map((x) => x.q.id));
    const similar = ALL.filter((q) => q.id !== p.id && !nearIds.has(q.id) && q.category === p.category).sort((a, b) => Math.abs(a.mins - p.mins) - Math.abs(b.mins - p.mins)).slice(0, 4);
    const facts = [
      ['From Richmond', `${driveLabel(p.mins)}${c ? ` · ${Math.round(miles(RVA, c))} mi straight-line` : ''}`],
      ['Area', `${AREA_LABEL[AREA(p)]} · ${esc(STATE_NAMES[p.state])}`],
      ['Type', `${catIcon[p.category]} ${esc(p.category)}`],
      ['Cost', `${p.cost === 'Free' ? 'Free' : p.cost} — ${esc(PRICE_NOTE[p.cost])}`],
      ['Ages', ageLabel(p.minAge)],
      ['Best season', seasonLabel(p.seasons)],
      ['Setting', settingLabel[p.setting]],
      ['Time needed', esc(dt.time)],
    ];
    const links = [
      p.url ? `<a class="btn" href="${esc(p.url)}" rel="noopener" target="_blank">Official website ↗</a>` : '',
      `<a class="btn btn-ghost" href="${c ? `https://www.google.com/maps/dir/?api=1&destination=${c[0]},${c[1]}` : esc(mapUrl(p))}" rel="noopener" target="_blank">Directions ↗</a>`,
      `<a class="btn btn-ghost" href="../../${SECTION(p)}/#${esc(p.id)}">See in list</a>`,
    ].join('');
    const detailMap = c ? JSON.stringify({ lat: c[0], lng: c[1], n: p.name }).replace(/</g, '\\u003c') : '';
    pages.push({
      path: `places/${p.id}`,
      title: p.name,
      description: `${p.name} in ${p.city}: ${dt.overview[0]}`.slice(0, 200),
      scripts: c ? ['../vendor/leaflet/leaflet.js', 'detail.js'] : [],
      inlineHead: c ? `<link rel="stylesheet" href="../../assets/vendor/leaflet/leaflet.css">\n<script type="application/json" id="place-map-data">${detailMap}</script>` : '',
      body: `${pageHead({ title: p.name, eyebrow: `${p.city}${p.state === 'VA' ? ', VA' : `, ${p.state}`}`, lede: esc(p.blurb), crumbs: [{ label: 'Home', href: '../../' }, { label: AREA_LABEL[AREA(p)], href: `../../${SECTION(p)}/` }, { label: p.name }], actions: favBtn(p.id, p.name, 'lg') })}
<div class="wrap section tight detail">
  <div class="detail-grid">
    <div class="detail-main">
      ${photoFigure(p, '../../').replace('place-photo', 'place-photo detail-photo')}
      <h2>Overview</h2>
      ${dt.overview.map((t) => `<p>${esc(t)}</p>`).join('')}
      <h2>Highlights</h2>
      <ul class="detail-list">${dt.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <h2>With kids</h2>
      <p>${esc(dt.kids)}</p>
      <h2>Plan your visit</h2>
      <ul class="detail-list">${[...dt.plan, p.tip].map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <h2>Food</h2>
      <p>${esc(dt.eat)}</p>
      <div class="btn-row detail-links">${favBtn(p.id, p.name, 'lg')}${links}</div>
    </div>
    <aside class="detail-side">
      <div class="card"><h2 class="side-title">Quick facts</h2><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
      ${c ? '<div id="place-map" class="map place-map" role="region" aria-label="Map showing this place"></div>' : ''}
    </aside>
  </div>
  ${near.length ? `<h2>Nearby places</h2><div class="mini-grid">${near.map((x) => miniCard(x.q, ` · ${Math.round(x.mi)} mi away`)).join('')}</div>` : ''}
  ${similar.length ? `<h2>Similar places</h2><div class="mini-grid">${similar.map((q) => miniCard(q)).join('')}</div>` : ''}
</div>`,
    });
  }

  return pages;
}
