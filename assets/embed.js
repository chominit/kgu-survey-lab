/* Embedded mode: add ?embed=1 to hide the site header, hero and footer so the
   page sits cleanly inside an external frame (e.g. a Google Sites embed) that
   already provides its own navigation. */
(function(){
  var p = new URLSearchParams(window.location.search);
  if (p.get('embed') === '1') {
    document.documentElement.classList.add('embedded');
  }
})();
