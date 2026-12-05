// Interactive map (Leaflet + OpenStreetMap). Data is embedded in the page as JSON.
(function () {
  var el = document.getElementById('map');
  var dataEl = document.getElementById('map-data');
  if (!el || !dataEl || !window.L) return;
  var places = JSON.parse(dataEl.textContent);
  var root = el.getAttribute('data-root') || './';
  var RICHMOND = [37.5407, -77.436];

  var map = L.map(el, { scrollWheelZoom: false, worldCopyJump: false }).setView(RICHMOND, 10);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  // Let people scroll the page past the map; enable wheel zoom after a click/tap in the map.
  map.on('focus', function () { map.scrollWheelZoom.enable(); });
  map.on('blur', function () { map.scrollWheelZoom.disable(); });

  // Home marker
  L.marker(RICHMOND, {
    icon: L.divIcon({ className: '', html: '<span class="pin pin-home" title="Downtown Richmond">★</span>', iconSize: [30, 30], iconAnchor: [15, 15] }),
    zIndexOffset: 1000, keyboard: false,
  }).addTo(map).bindTooltip('Downtown Richmond');

  var layer = (L.markerClusterGroup ? L.markerClusterGroup({ maxClusterRadius: 38, showCoverageOnHover: false, spiderfyOnMaxZoom: true, disableClusteringAtZoom: 14 }) : L.layerGroup()).addTo(map);
  var view = 'richmond';
  var cat = '';
  var count = document.getElementById('map-count');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-view]'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('#map-chips [data-chip]'));

  var inView = {
    richmond: function (p) { return p.a === 'richmond'; },
    virginia: function (p) { return p.a === 'richmond' || p.a === 'virginia'; },
    region: function () { return true; },
    all: function () { return true; },
  };
  // Which places decide how far to zoom for each view.
  var fitSet = {
    richmond: function (p) { return p.a === 'richmond'; },
    virginia: function (p) { return p.a !== 'beyond'; },
    region: function (p) { return p.m <= 330; },
    all: function () { return true; },
  };

  function text(tag, cls, str) { var n = document.createElement(tag); if (cls) n.className = cls; n.textContent = str; return n; }

  function popup(p) {
    var box = document.createElement('div');
    box.className = 'map-pop';
    if (p.ph) {
      var img = document.createElement('img');
      img.src = root + 'images/places/' + p.ph; img.alt = ''; img.loading = 'lazy';
      box.appendChild(img);
    }
    box.appendChild(text('h3', '', p.n));
    box.appendChild(text('p', 'pop-meta', p.c + ' · ' + p.d + ' · ' + p.$));
    box.appendChild(text('p', '', p.b));
    var row = document.createElement('div');
    row.className = 'pop-links';
    var a = document.createElement('a'); a.href = root + p.s + '/#' + p.id; a.textContent = 'Details';
    var d = document.createElement('a'); d.href = 'https://www.google.com/maps/dir/?api=1&destination=' + p.lat + ',' + p.lng; d.target = '_blank'; d.rel = 'noopener'; d.textContent = 'Directions ↗';
    row.appendChild(a); row.appendChild(d); box.appendChild(row);
    return box;
  }

  function render(fit) {
    layer.clearLayers();
    var shown = places.filter(function (p) { return inView[view](p) && (!cat || p.cat === cat); });
    shown.forEach(function (p) {
      var m = L.marker([p.lat, p.lng], {
        icon: L.divIcon({ className: '', html: '<span class="pin pin-' + p.a + '">' + p.i + '</span>', iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14] }),
        title: p.n, alt: p.n,
      });
      m.bindPopup(function () { return popup(p); }, { maxWidth: 260 });
      m.addTo(layer);
    });
    count.textContent = shown.length + (shown.length === 1 ? ' place' : ' places') + ' shown';
    if (fit) {
      var pts = places.filter(function (p) { return fitSet[view](p) && (!cat || p.cat === cat); }).map(function (p) { return [p.lat, p.lng]; });
      if (!pts.length) pts = shown.map(function (p) { return [p.lat, p.lng]; });
      pts.push(RICHMOND);
      map.fitBounds(L.latLngBounds(pts), { padding: [30, 30], maxZoom: view === 'richmond' ? 12 : 9 });
    }
  }

  function setView(v, fit) {
    view = v;
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.view === v)); });
    if (history.replaceState) history.replaceState(null, '', '#' + v);
    render(fit !== false);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { setView(t.dataset.view); }); });
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      cat = b.dataset.chip || '';
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String((x.dataset.chip || '') === cat)); });
      render(true);
    });
  });

  var start = location.hash.replace('#', '');
  setView(inView[start] ? start : 'richmond');
})();
