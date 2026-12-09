(function () {
  // 러브로그 글 높이 맞춤
  function report() {
    var h = document.documentElement.scrollHeight;
    try { parent.postMessage({ lvEmbedH: h }, '*'); } catch (e) {}
  }
  if (window.ResizeObserver) new ResizeObserver(report).observe(document.body);
  window.addEventListener('load', report);

  var root = document.querySelector('.bb');
  if (!root) return;

  // 넓은 화면: 1000px 시안 비율 그대로 화면 폭에 맞춰 확대
  var BASE = 1000;
  function fit() {
    var w = document.documentElement.clientWidth;
    root.style.zoom = w > BASE ? (w / BASE).toFixed(4) : '';
    report();
  }
  fit();
  window.addEventListener('resize', fit);
  var fulls = root.querySelectorAll('.bb-full');
  var items = root.querySelectorAll('.bb-th');
  var total = items.length;
  var cur = 0;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  root.querySelector('.bb-no .tot').textContent = pad(total);

  function pick(n) {
    cur = n;
    fulls.forEach(function (im) { im.classList.toggle('on', +im.dataset.n === n); });
    var idx = 0;
    items.forEach(function (b, i) { var on = +b.dataset.n === n; b.classList.toggle('on', on); if (on) idx = i; });
    root.querySelector('.bb-no .cur').textContent = pad(idx + 1);
    var im = items[idx].querySelector('img');
    root.querySelector('.bb-thn').textContent = im ? im.alt : '';
  }
  items.forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.n); }); });

  // 점 세 개 → 옆에 Noah
  var dots = root.querySelector('.bb-dots');
  dots.addEventListener('click', function () {
    var o = dots.parentNode.classList.toggle('open');
    dots.setAttribute('aria-expanded', o);
  });

  // 하트 (보는 사람 기기에 저장)
  var heart = root.querySelector('.bb-heart'), KEY = 'bb-heart-' + location.pathname;
  try { if (localStorage.getItem(KEY) === '1') heart.setAttribute('aria-pressed', 'true'); } catch (e) {}
  heart.addEventListener('click', function () {
    var on = heart.getAttribute('aria-pressed') !== 'true';
    heart.setAttribute('aria-pressed', on);
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
  });

  // 프롬프트: A 페이지(alice.html)의 칸을 그대로 읽어 옴 → A에서 고치면 B도 같이 바뀜
  var src = document.querySelector('meta[name="bb-prompts"]');
  var promptDoc = null;
  fetch(src ? src.content : 'alice.html', { cache: 'no-cache' }).then(function (r) { return r.text(); }).then(function (t) {
    promptDoc = new DOMParser().parseFromString(t, 'text/html');
  }).catch(function () {});
  function val(sel) { var el = promptDoc && promptDoc.querySelector(sel); return el ? el.textContent.trim() : ''; }

  var cp = root.querySelector('.bb-cp');
  cp.addEventListener('click', function () {
    var look = val('.bip-pa[data-n="' + cur + '"]') || val('.bip-pa:not([data-n])');
    var wear = val('.bip-po[data-n="' + cur + '"]');
    var s = look + (wear ? '\n\n' + wear : '');
    if (!s) return;
    var old = cp.innerHTML;
    var done = function () { cp.innerHTML = 'Copied ✓'; setTimeout(function () { cp.innerHTML = old; }, 1500); };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = s; ta.style.position = 'absolute'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done();
    };
    if (navigator.clipboard) navigator.clipboard.writeText(s).then(done, fallback); else fallback();
  });

  pick(0);
})();
