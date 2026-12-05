// Favorites: saved in localStorage, shareable via ?ids=a,b,c on the Favorites page.
(function () {
  var KEY = 'vt-favs';
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* ignore */ } }
  var favs = load();
  var subs = [];

  function has(id) { return favs.indexOf(id) !== -1; }
  function set(list) { favs = list; save(favs); refresh(); subs.forEach(function (f) { f(); }); }
  function toggle(id) { set(has(id) ? favs.filter(function (x) { return x !== id; }) : favs.concat(id)); }

  // Count badge in the nav
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('a[href$="favorites/"]'));
  var badges = navLinks.map(function (a) { var s = document.createElement('span'); s.className = 'fav-count'; a.appendChild(s); return s; });

  function refresh() {
    badges.forEach(function (b) { b.textContent = favs.length ? String(favs.length) : ''; b.hidden = !favs.length; });
    Array.prototype.slice.call(document.querySelectorAll('[data-fav]')).forEach(function (b) {
      var on = has(b.getAttribute('data-fav'));
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-on', on);
      var heart = b.querySelector('span[aria-hidden]'); if (heart) heart.textContent = on ? '♥' : '♡';
      var lab = b.querySelector('.fav-label'); if (lab) lab.textContent = on ? 'Saved to favorites' : 'Save to favorites';
      var name = (b.getAttribute('aria-label') || '').replace(/^(Save|Remove) /, '').replace(/ (to|from) favorites$/, '');
      if (name && b.classList.contains('fav-btn') && !lab) b.setAttribute('aria-label', (on ? 'Remove ' : 'Save ') + name + (on ? ' from favorites' : ' to favorites'));
    });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-fav]');
    if (b) { e.preventDefault(); toggle(b.getAttribute('data-fav')); }
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { favs = load(); refresh(); subs.forEach(function (f) { f(); }); } });
  refresh();

  // ---- Favorites page ----
  var root = document.getElementById('fav-root');
  var dataEl = document.getElementById('fav-data');
  if (!root || !dataEl) return;
  var all = JSON.parse(dataEl.textContent);
  var byId = {}; all.forEach(function (p) { byId[p.id] = p; });
  var rel = root.getAttribute('data-root') || './';
  var list = document.getElementById('fav-list');
  var empty = document.getElementById('fav-empty');
  var banner = document.getElementById('fav-banner');
  var actions = document.getElementById('fav-actions');
  var status = document.getElementById('fav-status');

  var param = new URLSearchParams(location.search).get('ids');
  var shared = param ? param.split(',').filter(function (id) { return byId[id]; }) : null;
  if (shared && !shared.length) shared = null;

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function cardFor(p) {
    var a = el('article', 'card place');
    if (p.ph) { var f = el('figure', 'place-photo'); var im = document.createElement('img'); im.src = rel + 'images/places/' + p.ph; im.alt = p.n; im.loading = 'lazy'; f.appendChild(im); a.appendChild(f); }
    var h = document.createElement('button'); h.type = 'button'; h.className = 'fav-btn'; h.setAttribute('data-fav', p.id); h.setAttribute('aria-label', 'Save ' + p.n + ' to favorites'); h.appendChild(el('span', '', '♡')); h.firstChild.setAttribute('aria-hidden', 'true'); a.appendChild(h);
    var top = el('div', 'place-top'); top.appendChild(el('span', 'place-icon', p.i));
    var box = document.createElement('div'); var h3 = document.createElement('h3'); var l = document.createElement('a'); l.className = 'place-link'; l.href = rel + 'places/' + p.id + '/'; l.textContent = p.n; h3.appendChild(l); box.appendChild(h3); box.appendChild(el('p', 'loc', p.c)); top.appendChild(box); a.appendChild(top);
    var chips = el('div', 'chip-row'); chips.appendChild(el('span', 'chip', p.cat)); chips.appendChild(el('span', 'chip chip-drive', '🚗 ' + p.d)); chips.appendChild(el('span', 'chip chip-cost', p.$)); a.appendChild(chips);
    a.appendChild(el('p', '', p.b));
    var row = el('div', 'btn-row place-links'); var g = el('a', 'btn btn-sm', 'Full guide →'); g.href = rel + 'places/' + p.id + '/'; row.appendChild(g); a.appendChild(row);
    return a;
  }

  function render() {
    var ids = shared || favs;
    var items = ids.map(function (id) { return byId[id]; }).filter(Boolean);
    if (!shared) items.sort(function (a, b) { return a.m - b.m || a.n.localeCompare(b.n); });
    list.textContent = '';
    items.forEach(function (p) { list.appendChild(cardFor(p)); });
    empty.hidden = items.length > 0;
    actions.hidden = !favs.length && !shared;
    if (shared) {
      banner.hidden = false; banner.textContent = '';
      banner.appendChild(el('strong', '', 'Shared list: ' + items.length + ' place' + (items.length === 1 ? '' : 's') + '. '));
      var add = el('button', 'btn btn-sm', 'Add all to my favorites'); add.type = 'button';
      add.addEventListener('click', function () { var next = favs.slice(); items.forEach(function (p) { if (next.indexOf(p.id) === -1) next.push(p.id); }); set(next); status.textContent = 'Added to your favorites.'; });
      var mine = el('a', 'btn btn-sm btn-ghost', 'View my favorites'); mine.href = location.pathname;
      banner.appendChild(add); banner.appendChild(document.createTextNode(' ')); banner.appendChild(mine);
    }
    refresh();
  }
  render();
  subs.push(function () { if (!shared) render(); });

  function shareUrl() { var ids = shared || favs; return location.origin + location.pathname + '?ids=' + ids.join(','); }
  document.getElementById('fav-share').addEventListener('click', function () {
    var url = shareUrl();
    if (navigator.share) { navigator.share({ title: 'My favorite family trips', url: url }).catch(function () {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { status.textContent = 'Link copied.'; }, function () { window.prompt('Copy this link:', url); });
    else window.prompt('Copy this link:', url);
  });
  document.getElementById('fav-clear').addEventListener('click', function () {
    if (shared) { location.href = location.pathname; return; }
    if (favs.length && window.confirm('Remove all favorites?')) set([]);
  });
})();
