// Client-side search over places and itineraries (index embedded in the page).
(function () {
  var dataEl = document.getElementById('search-data');
  var root = document.getElementById('search-root');
  if (!dataEl || !root) return;
  var idx = JSON.parse(dataEl.textContent);
  var rel = root.getAttribute('data-root') || './';
  var input = document.getElementById('q');
  var out = document.getElementById('q-results');
  var count = document.getElementById('q-count');

  idx.forEach(function (e) { e.nl = e.n.toLowerCase(); e.cl = e.c.toLowerCase(); e.bl = e.b.toLowerCase(); });

  function score(e, toks) {
    var total = 0;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], s = 0;
      if (e.nl.indexOf(t) !== -1) s += e.nl.indexOf(t) === 0 ? 14 : 10;
      if (e.cl.indexOf(t) !== -1) s += 6;
      if (e.f.indexOf(t) !== -1) s += 4;
      if (e.bl.indexOf(t) !== -1) s += 3;
      if (e.t.indexOf(t) !== -1) s += 1;
      if (!s) return 0;
      total += s;
    }
    return total;
  }

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }

  function row(e) {
    var a = el('a', 'card search-hit');
    a.href = rel + (e.k === 'g' ? 'itineraries/' : 'places/') + e.id + '/';
    a.appendChild(el('span', 'place-icon', e.i)); a.firstChild.setAttribute('aria-hidden', 'true');
    var box = el('div');
    var h = el('h3', null, e.n); box.appendChild(h);
    var meta = el('p', 'loc', e.c + (e.d ? ' · ' + e.d : '') + (e.k === 'g' ? '' : '')); box.appendChild(meta);
    box.appendChild(el('p', null, e.b));
    a.appendChild(box);
    return a;
  }

  function run() {
    var q = input.value.trim().toLowerCase();
    out.textContent = '';
    if (window.history && history.replaceState) history.replaceState(null, '', location.pathname + (q ? '?q=' + encodeURIComponent(q) : ''));
    if (!q) { count.textContent = 'Type to search.'; return; }
    var toks = q.split(/\s+/).filter(Boolean);
    var hits = idx.map(function (e) { return { e: e, s: score(e, toks) }; }).filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s || a.e.n.localeCompare(b.e.n); });
    count.textContent = hits.length + (hits.length === 1 ? ' result' : ' results');
    if (!hits.length) { out.appendChild(el('div', 'empty-state', 'Nothing matched. Try a shorter word, a town, or a type like “museum” or “beach”.')); return; }
    hits.slice(0, 60).forEach(function (x) { out.appendChild(row(x.e)); });
    if (hits.length > 60) out.appendChild(el('p', 'muted', 'Showing the top 60. Add another word to narrow it down.'));
  }

  var q0 = new URLSearchParams(location.search).get('q');
  if (q0) input.value = q0;
  input.addEventListener('input', run);
  document.getElementById('q-clear').addEventListener('click', function () { input.value = ''; run(); input.focus(); });
  run();
})();
