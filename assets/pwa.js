/* 年年的学习角 · 注册离线缓存
 * 每个页面都在 </head> 前引用一次这个文件即可（路径按页面所在层级写）。
 * 它算出站点根目录，注销掉旧的、只管一个小目录的 service worker，
 * 再注册根目录下的 sw.js —— 一个 SW 管全站，缓存策略统一。
 */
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
      }).catch(function () { /* 不是 https / localhost 时会失败，正常，不影响在线使用 */ });
    });
  }

  if (document.readyState === 'complete') reg();
  else window.addEventListener('load', reg);
})();
