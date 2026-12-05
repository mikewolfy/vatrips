// Home page: show this month's ideas from the seasonal calendar.
(function () {
  var el = document.getElementById('months-data');
  var list = document.getElementById('this-month-list');
  var title = document.getElementById('this-month-title');
  if (!el || !list || !title) return;
  try {
    var months = JSON.parse(el.textContent);
    var m = months[new Date().getMonth()];
    if (!m) return;
    title.textContent = 'This month: ' + m.m;
    list.innerHTML = '';
    m.items.forEach(function (it) {
      var li = document.createElement('li');
      var b = document.createElement('strong');
      b.textContent = it[0];
      li.appendChild(b);
      li.appendChild(document.createTextNode(' \u2014 ' + it[1] + '. ' + it[2]));
      list.appendChild(li);
    });
  } catch (e) { /* leave the fallback text */ }
})();
