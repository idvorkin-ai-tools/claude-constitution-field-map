// Filter for the list on changes.html. Without JavaScript the whole list shows.
(function () {
  var bar = document.getElementById('cf');
  if (!bar) return;
  var only = document.getElementById('cf-w'), count = document.getElementById('cf-n');
  var btns = [].slice.call(bar.querySelectorAll('button')), rows = [].slice.call(document.querySelectorAll('.chg'));
  var kind = 'all';
  function draw() {
    var n = 0;
    rows.forEach(function (r) {
      var show = (kind === 'all' || r.dataset.kind === kind) && (!only.checked || r.dataset.who === 'w');
      r.hidden = !show;
      if (show) n++;
    });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kind === kind)); });
    count.textContent = n + ' of ' + rows.length + ' shown';
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { kind = b.dataset.kind; draw(); }); });
  only.addEventListener('change', draw);
  bar.hidden = false;
  draw();
})();
