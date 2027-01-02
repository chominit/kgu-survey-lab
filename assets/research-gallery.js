(function () {
  'use strict';
  var images = {
    multimodal: [
      ['street-to-map.jpg', 'Mapping features from measured imagery and point clouds', '실측 영상과 점군을 활용한 객체 추출 및 지도화'],
      ['image-selection.jpg', 'Selecting UAV imagery for spatial coverage', '공간을 고르게 촬영하기 위한 UAV 영상 선택'],
      ['lines-of-sight.jpg', 'Photogrammetric lines of sight for power-line extraction', '전선 추출을 위한 사진측량 시선'],
      ['road-map.jpg', 'Road features extracted from mobile mapping data', '이동형 매핑 자료에서 추출한 도로 객체'],
      ['scan-front.jpg', 'Visualizing the transition from scans to road features', '스캔 자료에서 도로 객체로 전환되는 과정'],
      ['rgb-lidar-city.png', 'RGB and LiDAR point clouds', 'RGB와 LiDAR 점군'],
      ['image-overview.jpg', 'Overview of research images', '연구 이미지 전체 보기']
    ],
    bridge: [
      ['bridge.jpg', 'Bridge displacement measurement — conceptual illustration', '교량 변위 계측 개념도'],
      ['girder-stiffness.jpg', 'Girder stiffness and deflection — conceptual illustration', '거더 강성과 처짐 개념도']
    ],
    indoor: [
      ['indoor.png', 'UWB positioning in a laboratory scan', '연구실 스캔을 활용한 UWB 위치 추정'],
      ['wifi-bands.jpg', 'Multi-band Wi-Fi ranging — conceptual illustration', '다중 대역 Wi-Fi 거리 측정 개념도']
    ],
    robotics: [
      ['robotics.jpg', 'Robotic rebar inspection — conceptual illustration', '로봇을 이용한 철근 배근 검사 개념도'],
      ['robot-mapping.png', 'Robot mapping in a laboratory scan', '연구실 스캔을 활용한 로봇 매핑']
    ]
  };
  var dialog = document.querySelector('.research-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var image = dialog.querySelector('.gallery-image');
  var title = dialog.querySelector('#gallery-title');
  var count = dialog.querySelector('.gallery-count');
  var caption = dialog.querySelector('.gallery-caption');
  var close = dialog.querySelector('.gallery-close');
  var files = [];
  var index = 0;
  var opener;

  function render() {
    var item = files[index];
    var description = item[document.documentElement.lang === 'ko' ? 2 : 1];
    image.src = 'assets/research/' + item[0];
    image.alt = description;
    caption.textContent = description;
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
