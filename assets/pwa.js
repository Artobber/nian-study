/* 年年的学习角 · 注册离线缓存
 * 每个页面都在 </head> 前引用一次这个文件即可（路径按页面所在层级写）。
 * 它算出站点根目录，注销掉旧的、只管一个小目录的 service worker，
 * 再注册根目录下的 sw.js —— 一个 SW 管全站，缓存策略统一。
 */

/* ---------- 按键反馈（2026-12-21） ----------
 * 1) iOS 上要有 touch 监听，CSS 的 :active「按下」样式才会触发；
 * 2) 点到的元素再亮 200ms（.tapfx），孩子一眼就能确认「点上了」。
 * 这段不依赖 Service Worker，放在最前面，任何页面都生效。 */
(function () {
  try { document.addEventListener('touchstart', function () { }, { passive: true }); } catch (e) { }

  var SEL = 'button, a[class], .opt, .group, .wcard, .word, .cz, .chip, .numtile, .seqslot, ' +
            '.ps-item, .pcard, .pcard-k, .tab, .icon-btn, .hx-pbtn, .di-back, .di-pill, ' +
            '.di-seg button, .modes button, .art-badge';
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest(SEL);
    if (!el) return;
    try {
      el.classList.add('tapfx');
      setTimeout(function () { el.classList.remove('tapfx'); }, 210);
    } catch (err) { }
  }, true);
})();

(function () {
  if (!('serviceWorker' in navigator)) return;

  var root = '';
  try {
    var s = document.currentScript;
    if (s && s.src) root = s.src.replace(/assets\/pwa\.js.*$/, '');
    else {
      /* 兜底：按页面层数反推（assets 在站点根目录） */
      var seg = location.pathname.split('/');
      seg.pop(); /* 去掉文件名 */
      var idx = seg.lastIndexOf('assets');
      if (idx > 0) seg = seg.slice(0, idx);
      root = location.origin + seg.join('/') + '/';
    }
  } catch (e) { root = './'; }

  function normalize(u) {
    try { return new URL(u, location.href).href.replace(/\/$/, ''); } catch (e) { return u; }
  }
  var ROOT = normalize(root);

  function reg() {
    navigator.serviceWorker.getRegistrations().then(function (list) {
      return Promise.all(list.map(function (r) {
        var scope = normalize(r.scope);
        if (scope !== ROOT) return r.unregister().catch(function () { });
        return null;
      }));
    }).catch(function () { }).then(function () {
      navigator.serviceWorker.register(ROOT + '/sw.js', { scope: ROOT + '/' }).then(function (r) {
        try { r.update(); } catch (e) { }
        /* 装了新版本、新 SW 接管时自动刷新一次，免得打开还是旧内容 */
        if (!window.__nianReloadHooked) {
          window.__nianReloadHooked = true;
          var hadCtrl = !!navigator.serviceWorker.controller;
          navigator.serviceWorker.addEventListener('controllerchange', function () {
            if (!hadCtrl) return;                       // 第一次安装不刷新
            var last = 0;
            try { last = Number(sessionStorage.getItem('nian-reloaded') || 0); } catch (e) { }
            if (Date.now() - last < 600000) return;     // 10 分钟内只自动刷一次
            try { sessionStorage.setItem('nian-reloaded', String(Date.now())); } catch (e) { }
            location.reload();
          });
        }
      }).catch(function () { /* 不是 https / localhost 时会失败，正常，不影响在线使用 */ });
    });
  }

  if (document.readyState === 'complete') reg();
  else window.addEventListener('load', reg);
})();
