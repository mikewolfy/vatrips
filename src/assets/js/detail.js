// Mini maps: a single place (place pages) or several numbered stops (itinerary guides).
(function () {
  if (!window.L) return;
  var tiles = {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  };
  var el = document.getElementById('place-map');
  var d = document.getElementById('place-map-data');
  if (el && d) {
    var p = JSON.parse(d.textContent);
    var map = L.map(el, { scrollWheelZoom: false }).setView([p.lat, p.lng], 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', tiles).addTo(map);
    L.marker([p.lat, p.lng]).addTo(map).bindTooltip(p.n);
  }

  var tel = document.getElementById('trip-map');
  var td = document.getElementById('trip-map-data');
  if (tel && td) {
    var pts = JSON.parse(td.textContent);
    var tmap = L.map(tel, { scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', tiles).addTo(tmap);
    var bounds = [];
    pts.forEach(function (s, i) {
      var m = L.marker([s.lat, s.lng], {
        icon: L.divIcon({ className: '', html: '<span class="pin pin-trip">' + (i + 1) + '</span>', iconSize: [28, 28], iconAnchor: [14, 14] }),
      }).addTo(tmap);
      m.bindTooltip(s.n);
      m.on('click', function () { location.href = '../../places/' + s.id + '/'; });
      bounds.push([s.lat, s.lng]);
    });
    if (bounds.length === 1) tmap.setView(bounds[0], 12); else tmap.fitBounds(bounds, { padding: [30, 30], maxZoom: 13 });
  }
})();
