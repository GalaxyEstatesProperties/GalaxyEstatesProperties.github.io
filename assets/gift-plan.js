// GIFT City master plan: a dot for every name in the lists, zoom, drag and filter.
(function () {
  var view = document.querySelector('.gp-view'), stage = document.querySelector('.gp-stage'), info = document.querySelector('.gp-info');
  if (!view) return;
  var zoom = 1, dots = [], on;
  function setZoom(z) {
    z = Math.min(8, Math.max(1, z));
    var cx = (view.scrollLeft + view.clientWidth / 2) / zoom, cy = (view.scrollTop + view.clientHeight / 2) / zoom;
    zoom = z;
    stage.style.width = z * 100 + '%';
    view.scrollLeft = cx * z - view.clientWidth / 2;
    view.scrollTop = cy * z - view.clientHeight / 2;
  }
  function select(d, move) {
    if (on) on.classList.remove('on');
    on = d; d.classList.add('on'); d.hidden = false;
    info.textContent = d.title;
    if (!move) return;
    if (zoom < 3) setZoom(3);
    view.scrollTo(d.offsetLeft - view.clientWidth / 2, d.offsetTop - view.clientHeight / 2);
    view.scrollIntoView({ block: 'center' });
  }
  document.querySelectorAll('.gp-group').forEach(function (g) {
    g.querySelectorAll('button').forEach(function (b) {
      var d = document.createElement('button');
      d.type = 'button'; d.className = 'gp-dot'; d.dataset.cat = g.dataset.cat;
      d.style.left = (b.dataset.x - 380) / 102.2 + '%';
      d.style.top = (b.dataset.y - 640) / 76.2 + '%';
      d.title = 'Plot ' + b.textContent.replace(' ', ': ') + ' · ' + g.querySelector('summary').firstChild.textContent.trim();
      d.setAttribute('aria-label', d.title);
      d.onclick = function () { select(d); };
      b.onclick = function () { select(d, true); };
      stage.appendChild(d); dots.push(d);
    });
  });
  document.querySelectorAll('[data-z]').forEach(function (b) {
    b.onclick = function () { setZoom(zoom * (b.dataset.z > 0 ? 1.5 : 1 / 1.5)); };
  });
  document.querySelectorAll('[data-f]').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('[data-f]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      dots.forEach(function (d) { d.hidden = !!b.dataset.f && d.dataset.cat !== b.dataset.f; });
    };
  });
  // Mouse drag to move; touch screens scroll the map natively.
  view.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.target.closest('.gp-dot')) return;
    var x = e.clientX + view.scrollLeft, y = e.clientY + view.scrollTop;
    function drag(m) { view.scrollLeft = x - m.clientX; view.scrollTop = y - m.clientY; }
    addEventListener('pointermove', drag);
    addEventListener('pointerup', function () { removeEventListener('pointermove', drag); }, { once: true });
  });
  if (innerWidth < 700) { setZoom(2.5); view.scrollLeft = stage.clientWidth * .5 - view.clientWidth / 2; view.scrollTop = stage.clientHeight * .6 - view.clientHeight / 2; }
})();
