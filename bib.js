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
  var fulls = root.querySelectorAll('.bb-full');
  var items = root.querySelectorAll('.bb-ddl li');
  var dd = root.querySelector('.bb-dd');
  var total = items.length;
  var cur = 0;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  root.querySelector('.bb-no .tot').textContent = pad(total);

  function pick(n) {
    cur = n;
    fulls.forEach(function (im) { im.classList.toggle('on', +im.dataset.n === n); });
    items.forEach(function (li) { li.classList.toggle('on', +li.dataset.n === n); });
    var idx = [].indexOf.call(items, root.querySelector('.bb-ddl li[data-n="' + n + '"]'));
    root.querySelector('.bb-no .cur').textContent = pad(idx + 1);
    var nm = root.querySelector('.bb-ddl li[data-n="' + n + '"] span');
    root.querySelector('.bb-cpn').textContent = nm ? nm.textContent : '';
  }

  // 드롭다운
  var ddb = root.querySelector('.bb-ddb');
  ddb.addEventListener('click', function (e) {
    e.stopPropagation();
    var o = dd.classList.toggle('open');
    ddb.setAttribute('aria-expanded', o);
  });
  items.forEach(function (li) {
    li.addEventListener('click', function () { pick(+li.dataset.n); dd.classList.remove('open'); ddb.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('click', function () { dd.classList.remove('open'); ddb.setAttribute('aria-expanded', 'false'); });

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
