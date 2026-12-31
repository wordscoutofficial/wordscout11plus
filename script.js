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

// Soft cyan glow that follows the mouse. Skipped on touch screens and for people who prefer reduced motion.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);
  var tx = -500, ty = -500, x = tx, y = ty, shown = false;
  document.addEventListener('mousemove', function (e) {
    tx = e.clientX; ty = e.clientY;
    if (!shown) { x = tx; y = ty; glow.style.opacity = '1'; shown = true; }
  });
  document.addEventListener('mouseleave', function () { glow.style.opacity = '0'; shown = false; });
  (function loop() {
    x += (tx - x) * 0.15; y += (ty - y) * 0.15;
    glow.style.transform = 'translate3d(' + (x - 90) + 'px,' + (y - 90) + 'px,0)';
    requestAnimationFrame(loop);
  })();
})();
