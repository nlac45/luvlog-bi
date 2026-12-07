(function () {
  // 1) 러브로그 글에 높이 알려 주기 (러브로그가 lvEmbedH 를 받아 iframe 높이를 맞춤)
  function report() {
    var h = Math.ceil(document.documentElement.getBoundingClientRect().height);
    if (window.parent !== window) window.parent.postMessage({ lvEmbedH: h }, '*');
  }
  if (window.ResizeObserver) new ResizeObserver(report).observe(document.body);
  window.addEventListener('load', report);

  // 첫 등장 모션: 프로필이 실제로 화면에 보이고 사진까지 불러온 뒤 시작
  var roots = document.querySelectorAll('.bip');
  var loaded = document.readyState === 'complete';
  function go(r) {
    if (!r.classList.contains('bip-wait') || !loaded || !r._seen) return;
    r.classList.remove('bip-wait');
    r.classList.add('bip-go');
    setTimeout(function () { r.classList.add('bip-ready'); }, 1400);
  }
  roots.forEach(function (r) { r.classList.add('bip-wait'); });
  window.addEventListener('load', function () { loaded = true; roots.forEach(go); });
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target._seen = true; io.unobserve(e.target); go(e.target); }
      });
    }, { threshold: 0.15 });
    roots.forEach(function (r) { io.observe(r); });
  } else {
    roots.forEach(function (r) { r._seen = true; go(r); });
  }

  // 지금 고른 의상의 프롬프트 (비어 있으면 '')
  function outfit(r) {
    var c = r.querySelector('.bip-th input:checked');
    var n = c ? c.parentNode.getAttribute('data-n') : '0';
    var o = '';
    r.querySelectorAll('.bip-po').forEach(function (p) {
      if (p.getAttribute('data-n') === n) o = p.value.trim();
    });
    return o;
  }
  // 복사 버튼 글자: 의상 프롬프트가 있으면 「외관 + 의상」
  function label() {
    document.querySelectorAll('.bip').forEach(function (r) { r.classList.toggle('bip-o', !!outfit(r)); });
  }
  document.addEventListener('change', label);
  label();

  // 2) 외관(+고른 의상) 프롬프트 복사
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.bip-cp');
    if (!b) return;
    var r = b.closest('.bip');
    // 외관: 고른 의상 전용 외관 칸이 있으면 그것, 없으면 기본 외관
    var c = r.querySelector('.bip-th input:checked');
    var n = c ? c.parentNode.getAttribute('data-n') : '0';
    var pa = r.querySelector('.bip-pa[data-n="' + n + '"]') || r.querySelector('.bip-pa:not([data-n])');
    var s = pa.value.trim();
    var o = outfit(r);
    if (o) s += '\n\n' + o;
    b.dataset.o = b.dataset.o || b.innerHTML;
    var done = function () {
      b.innerHTML = '복사됨 ✓';
      setTimeout(function () { b.innerHTML = b.dataset.o; }, 1500);
    };
    var fallback = function () {
      var t = document.createElement('textarea');
      t.value = s; t.style.position = 'absolute'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      document.execCommand('copy'); t.remove(); done();
    };
    if (navigator.clipboard) navigator.clipboard.writeText(s).then(done, fallback);
    else fallback();
  });
})();
