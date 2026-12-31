// Announcement banner shown on every page. Edit the text/date here only.
(function () {
  if (sessionStorage.getItem('ws-banner-closed')) return;
  var bar = document.createElement('div');
  bar.className = 'announce';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Announcement');
  bar.innerHTML =
    '<span><strong>Maths Scout sessions coming soon!</strong> Free taster on Monday 4 January 2027.</span>' +
    '<a href="maths">Find out more</a>' +
    '<button type="button" aria-label="Close announcement">&times;</button>';
  bar.querySelector('button').addEventListener('click', function () {
    sessionStorage.setItem('ws-banner-closed', '1');
    bar.remove();
  });
  document.body.insertBefore(bar, document.body.firstChild);
})();

// Pencil trail: a faint grey pencil line follows the mouse on the page background, then fades away.
// Skipped on touch screens and for people who prefer reduced motion.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = document.createElement('canvas');
  cv.className = 'pencil-trail';
  cv.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0;
  function size() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size(); window.addEventListener('resize', size);
  var LIFE = 900;               // how long a mark stays (ms)
  var pts = [], mx = -1, my = -1, sx = -1, sy = -1, running = false;
  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (sx < 0) { sx = mx; sy = my; }
    if (!running) { running = true; requestAnimationFrame(frame); }
  });
  document.addEventListener('mouseleave', function () { sx = -1; });
  function frame(t) {
    // glide the pencil point towards the mouse for a smooth, flowing line
    if (sx >= 0) {
      sx += (mx - sx) * 0.35; sy += (my - sy) * 0.35;
      var last = pts[pts.length - 1];
      if (!last || Math.hypot(sx - last.x, sy - last.y) > 1.2) pts.push({ x: sx, y: sy, t: t });
    }
    while (pts.length && t - pts[0].t > LIFE) pts.shift();
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (var i = 2; i < pts.length; i++) {
      var a = pts[i - 2], b = pts[i - 1], c = pts[i];
      var age = 1 - (t - c.t) / LIFE; if (age <= 0) continue;
      ctx.strokeStyle = 'rgba(95,105,110,' + (0.42 * age * age).toFixed(3) + ')';
      ctx.lineWidth = 0.8 + 1.6 * age;
      ctx.beginPath();
      ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
      ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
      ctx.stroke();
    }
    if (pts.length) requestAnimationFrame(frame); else running = false;
  }
})();
