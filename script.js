// Announcement banner shown on every page. Edit the text/date here only.
(function () {
  if (sessionStorage.getItem('ws-banner-closed')) return;
  var bar = document.createElement('div');
  bar.className = 'announce';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Announcement');
  bar.innerHTML =
    '<span><strong>Maths Scout sessions coming soon!</strong> Free taster on Monday 4 January 2027.</span>' +
    '<a href="sessions.html#maths">Find out more</a>' +
    '<button type="button" aria-label="Close announcement">&times;</button>';
  bar.querySelector('button').addEventListener('click', function () {
    sessionStorage.setItem('ws-banner-closed', '1');
    bar.remove();
  });
  document.body.insertBefore(bar, document.body.firstChild);
})();
