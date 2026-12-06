/* 러브로그 글 쪽에서 실행: 프로필 iframe 높이를 내용에 맞게 자동 조절 */
(function () {
  if (window.__bipEmbed) return;   // 한 화면에 글이 여러 개여도 한 번만
  window.__bipEmbed = true;
  window.addEventListener('message', function (e) {
    if (!e.data || !e.data.bipH || e.origin.indexOf('github.io') < 0) return;
    var frames = document.querySelectorAll('.bip-frame');
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === e.source) frames[i].style.height = e.data.bipH + 'px';
    }
  });
})();
