// Mini map on a place detail page.
(function () {
  var el = document.getElementById('place-map');
  var d = document.getElementById('place-map-data');
  if (!el || !d || !window.L) return;
  var p = JSON.parse(d.textContent);
  var map = L.map(el, { scrollWheelZoom: false }).setView([p.lat, p.lng], 11);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  L.marker([p.lat, p.lng]).addTo(map).bindTooltip(p.n);
})();
