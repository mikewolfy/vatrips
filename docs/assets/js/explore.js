// Filtering for place lists: category chips, and the full filter form on the Explore page.
(function () {
  var root = document.querySelector('[data-filter-root]');
  if (!root) return;
  var cardsEls = Array.prototype.slice.call(root.querySelectorAll('.place'));
  var regions = Array.prototype.slice.call(root.querySelectorAll('.region'));
  var chips = Array.prototype.slice.call(root.querySelectorAll('[data-chip]'));
  var controls = {};
  Array.prototype.slice.call(root.querySelectorAll('[data-f]')).forEach(function (el) { controls[el.dataset.f] = el; });
  var count = document.getElementById('result-count');
  var empty = document.getElementById('empty');
  var costRank = { Free: 0, $: 1, $$: 2, $$$: 3 };
  var chipCat = '';

  function val(name) { return controls[name] ? controls[name].value : ''; }

  function matches(c) {
    var d = c.dataset;
    var q = val('q').trim().toLowerCase();
    if (q && d.text.indexOf(q) === -1) return false;
    var cat = chipCat || val('cat');
    if (cat && d.cat !== cat) return false;
    var ar = val('area'); if (ar && d.area !== ar) return false;
    var rg = val('region'); if (rg && d.region !== rg) return false;
    var tw = val('town'); if (tw && d.town !== tw) return false;
    var st = val('state'); if (st && d.state !== st) return false;
    var max = val('max'); if (max && Number(d.mins) > Number(max)) return false;
    var cost = val('cost'); if (cost && costRank[d.cost] > costRank[cost]) return false;
    var age = val('age'); if (age && Number(d.age) > Number(age)) return false;
    var se = val('season'); if (se && (' ' + d.seasons + ' ').indexOf(' ' + se + ' ') === -1) return false;
    var set = val('setting'); if (set && d.setting !== set && d.setting !== 'both') return false;
    return true;
  }

  function apply() {
    var n = 0;
    cardsEls.forEach(function (c) { var ok = matches(c); c.hidden = !ok; if (ok) n++; });
    regions.forEach(function (r) { r.hidden = !r.querySelector('.place:not([hidden])'); });
    chips.forEach(function (b) { b.setAttribute('aria-pressed', String((b.dataset.chip || '') === chipCat)); });
    if (count) count.textContent = n + (n === 1 ? ' place' : ' places');
    if (empty) empty.hidden = n !== 0;
    syncUrl();
  }

  function syncUrl() {
    if (!Object.keys(controls).length || !window.history || !history.replaceState) return;
    var p = new URLSearchParams();
    Object.keys(controls).forEach(function (k) {
      var v = controls[k].value;
      if (v && v !== '999') p.set(k, v);
    });
    var s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }

  // Town list follows the chosen region / state.
  var townSel = controls.town;
  var townOpts = townSel ? Array.prototype.slice.call(townSel.options).slice(1) : [];
  function fillTowns() {
    if (!townSel) return;
    var rg = val('region'), st = val('state'), keep = townSel.value;
    while (townSel.options.length > 1) townSel.remove(1);
    townOpts.forEach(function (o) {
      if (rg && o.dataset.regions.split('|').indexOf(rg) === -1) return;
      if (st && o.dataset.states.split('|').indexOf(st) === -1) return;
      townSel.appendChild(o);
    });
    townSel.value = keep;
    if (townSel.value !== keep) townSel.value = '';
  }

  // Read initial state from the URL (e.g. explore/?max=60&cat=History)
  var params = new URLSearchParams(location.search);
  Object.keys(controls).forEach(function (k) {
    if (params.has(k)) controls[k].value = params.get(k);
  });
  fillTowns();
  if (townSel && params.has('town')) townSel.value = params.get('town');

  Object.keys(controls).forEach(function (k) {
    controls[k].addEventListener(controls[k].tagName === 'INPUT' ? 'input' : 'change', function () { if (k === 'region' || k === 'state') fillTowns(); apply(); });
  });
  chips.forEach(function (b) { b.addEventListener('click', function () { chipCat = b.dataset.chip || ''; apply(); }); });
  var reset = document.getElementById('f-reset');
  if (reset) reset.addEventListener('click', function () {
    Object.keys(controls).forEach(function (k) { controls[k].value = k === 'max' ? '999' : ''; });
    chipCat = '';
    fillTowns();
    apply();
  });
  apply();
})();
