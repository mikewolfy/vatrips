// Shared site shell: navigation config, header, footer, and the HTML document wrapper.

export const SITE = {
  name: 'VA Family Trips',
  short: 'VT',
  tagline: 'Family-friendly adventures around Richmond, across Virginia and the states next door.',
  description:
    'A family guide to things to do around Richmond, Virginia: museums, parks, farms, history, day trips across Virginia, and weekend getaways to nearby states.',
  owner: 'Michael Wolfgang',
  ownerUrl: 'https://michaelwolfgang.com',
};

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Navigation. `path` is the page's folder relative to the site root ('' = home).
export const NAV = [
  { label: 'Home', path: '' },
  { label: 'Richmond', path: 'richmond' },
  { label: 'Map', path: 'map' },
  {
    group: 'Get Away',
    items: [
      { label: 'Day Trips in Virginia', path: 'virginia', desc: 'Williamsburg, the beach, mountains' },
      { label: 'Beyond Virginia', path: 'beyond-virginia', desc: 'DC, MD, NC, WV, PA, DE, TN' },
      { label: 'Explore Everything', path: 'explore', desc: 'Search & filter all places' },
    ],
  },
  {
    group: 'Plan',
    items: [
      { label: 'Sample Itineraries', path: 'itineraries', desc: 'Ready-made days & weekends' },
      { label: 'Seasonal Calendar', path: 'seasonal', desc: 'What to do each month' },
      { label: 'Free & Cheap', path: 'free-and-cheap', desc: 'Fun on a small budget' },
      { label: 'Rainy-Day Ideas', path: 'rainy-day', desc: 'Indoor options' },
      { label: 'Tips for Trips with Kids', path: 'planning', desc: 'Packing, passes, planning' },
    ],
  },
  { label: '🔍 Search', path: 'search' },
  { label: '♥ Favorites', path: 'favorites' },
  { label: 'About', path: 'about' },
];

// ---- URL helpers -----------------------------------------------------------
export const rootFor = (path) => (path ? '../'.repeat(path.split('/').length) : './');
export const hrefFor = (root, path) => (path ? `${root}${path}/` : root);

// ---- Header ----------------------------------------------------------------
function header(root, current) {
  const link = (item) =>
    `<a href="${hrefFor(root, item.path)}"${item.path === current ? ' aria-current="page"' : ''}>${esc(item.label)}${
      item.desc ? `<small>${esc(item.desc)}</small>` : ''
    }</a>`;

  const nav = NAV.map((entry) => {
    if (!entry.group) return link(entry);
    const isCurrent = entry.items.some((i) => i.path === current);
    return `<div class="nav-group">
        <button class="nav-btn${isCurrent ? ' is-current' : ''}" type="button" aria-haspopup="true" aria-expanded="false">${esc(entry.group)}</button>
        <div class="menu${entry.items.length > 8 ? ' menu-wide' : ''}"><div class="menu-title">${esc(entry.group)}</div>${entry.items.map(link).join('')}</div>
      </div>`;
  }).join('\n      ');

  return `<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${root}"><span class="brand-mark" aria-hidden="true">${SITE.short}</span>${esc(SITE.name)}</a>
    <nav class="nav" id="site-nav" aria-label="Main">
      ${nav}
      <button class="theme-toggle" type="button" aria-label="Toggle light / dark theme" title="Toggle theme">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      </button>
    </nav>
    <button class="nav-toggle" type="button" aria-label="Menu" aria-controls="site-nav" aria-expanded="false">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
  </div>
</header>`;
}

// ---- Footer ----------------------------------------------------------------
function footer(root) {
  const a = (path, label) => `<li><a href="${hrefFor(root, path)}">${esc(label)}</a></li>`;
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="brand" href="${root}"><span class="brand-mark" aria-hidden="true">${SITE.short}</span>${esc(SITE.name)}</a>
        <p class="tag">${esc(SITE.tagline)}</p>
      </div>
      <div>
        <h4>Close to home</h4>
        <ul>${a('richmond', 'Richmond Area')}${a('free-and-cheap', 'Free & Cheap')}${a('rainy-day', 'Rainy-Day Ideas')}${a('seasonal', 'Seasonal Calendar')}</ul>
      </div>
      <div>
        <h4>Get away</h4>
        <ul>${a('virginia', 'Day Trips in Virginia')}${a('beyond-virginia', 'Beyond Virginia')}${a('itineraries', 'Itineraries')}${a('explore', 'Explore Everything')}${a('map', 'Interactive Map')}</ul>
      </div>
      <div>
        <h4>Good to know</h4>
        <ul>${a('planning', 'Tips for Trips with Kids')}${a('about', 'About this site')}</ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; ${new Date().getFullYear()} ${esc(SITE.name)}. Always check an attraction’s website for current hours and prices.</span>
      <span>By <a href="${SITE.ownerUrl}">${esc(SITE.owner)}</a></span>
    </div>
  </div>
</footer>`;
}

// ---- Page chrome -----------------------------------------------------------
/** Header band used at the top of inner pages. */
export function pageHead({ title, lede, eyebrow, crumbs = [], actions = '' }) {
  const trail = crumbs.length
    ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs
        .map((c) => (c.href ? `<a href="${c.href}">${esc(c.label)}</a><span aria-hidden="true">/</span>` : `<span>${esc(c.label)}</span>`))
        .join('')}</nav>`
    : '';
  return `<section class="page-head"><div class="wrap">
    ${trail}
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h1>${esc(title)}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ''}
    ${actions ? `<div class="head-actions">${actions}</div>` : ''}
  </div></section>`;
}

/** Full HTML document. */
export function renderDocument({ path, title, description, body, scripts = [], inlineHead = '' }) {
  const root = rootFor(path);
  const fullTitle = path === '' ? `${SITE.name} — Richmond, Virginia & Beyond` : `${title} — ${SITE.name}`;
  const desc = esc(description || SITE.description);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0f7b6c">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="stylesheet" href="${root}assets/css/site.css">
${inlineHead}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(root, path)}
<main id="main">
${body}
</main>
${footer(root)}
<script src="${root}assets/js/site.js"></script>
<script src="${root}assets/js/favorites.js"></script>
${scripts.map((s) => `<script src="${root}assets/js/${s}"></script>`).join('\n')}
</body>
</html>
`;
}
