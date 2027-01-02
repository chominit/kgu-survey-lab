(function () {
  'use strict';
  var images = {
    multimodal: ['street-to-map.jpg', 'image-selection.jpg', 'lines-of-sight.jpg', 'road-map.jpg', 'scan-front.jpg', 'rgb-lidar-city.png', 'image-overview.jpg'],
    bridge: ['bridge.jpg', 'girder-stiffness.jpg'],
    indoor: ['indoor.png', 'wifi-bands.jpg'],
    robotics: ['robotics.jpg', 'robot-mapping.png']
  };
  var dialog = document.querySelector('.research-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var image = dialog.querySelector('.gallery-image');
  var title = dialog.querySelector('#gallery-title');
  var count = dialog.querySelector('.gallery-count');
  var close = dialog.querySelector('.gallery-close');
  var files = [];
  var index = 0;
  var opener;

  function render() {
    image.src = 'assets/research/' + files[index];
    image.alt = title.textContent;
    count.textContent = (index + 1) + ' / ' + files.length;
  }
  document.querySelectorAll('.research-open').forEach(function (button) {
    button.addEventListener('click', function () {
      files = images[button.dataset.gallery];
      if (!files || !files.length) return;
      opener = button;
      index = 0;
      title.textContent = button.textContent.trim();
      render();
      dialog.showModal();
      close.focus();
    });
  });
  dialog.querySelector('.gallery-prev').addEventListener('click', function () {
    index = (index + files.length - 1) % files.length;
    render();
  });
  dialog.querySelector('.gallery-next').addEventListener('click', function () {
    index = (index + 1) % files.length;
    render();
  });
  close.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () { if (opener) opener.focus(); });
})();
