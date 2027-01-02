/* Keep the Google Sites navigation as the only navigation inside an embed. */
(function () {
  'use strict';
  var params = new URLSearchParams(window.location.search);
  var framed = window.self !== window.top;
  if (params.get('embed') !== '1' && !framed) return;

  document.documentElement.classList.add('embedded');

  // Links to another lab page must carry embedded mode and language with them.
  // Otherwise following a homepage link renders a second full navigation bar
  // inside the Google Sites page.
  var lang = params.get('lang');
  if (lang !== 'ko' && lang !== 'en') {
    try { lang = localStorage.getItem('kgu-lab-language'); } catch (e) {}
  }
  if (lang !== 'ko' && lang !== 'en') lang = 'en';

  document.querySelectorAll('a[href]').forEach(function (link) {
    var destination;
    try { destination = new URL(link.href, window.location.href); } catch (e) { return; }
    if (destination.origin !== window.location.origin || !/\.html$/i.test(destination.pathname)) return;
    destination.searchParams.set('embed', '1');
    destination.searchParams.set('lang', lang);
    link.href = destination.href;
  });
})();
