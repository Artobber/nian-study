/* 年年的学习角 · 离线缓存（Service Worker）
 *
 * 作用：把整个站点存进 iPad / 浏览器本地，之后断网也能打开。
 * 策略：缓存优先 + 后台静默更新（先给本地那份，同时悄悄向服务器要最新的写回缓存）。
 *       首次安装：激活后在后台逐个下载（带 15 秒超时与重试），有进度广播，缺的可以续传。
 * 文件清单是同目录的 sw-files.js（自动生成，别手改）。
 */

importScripts('sw-files.js');

var VERSION = (self.NIAN_VERSION || 'dev');
var CACHE = 'nian-' + VERSION;
var FILES = (self.NIAN_FILES || []).slice();
var warming = null;

/* 给所有打开的页面发消息（进度 / 完成） */
function broadcast(msg) {
  self.clients.matchAll({ includeUncontrolled: true, type: 'window' }).then(function (list) {
    list.forEach(function (c) { c.postMessage(msg); });
  }).catch(function () { });
}

/* 单个文件下载：15 秒超时，只认完整的 200 响应，失败返回 null */
function fetchOne(u) {
  return new Promise(function (resolve) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var done = false;
    var timer = setTimeout(function () {
      if (done) return;
      done = true;
      if (ctrl) { try { ctrl.abort(); } catch (e) { } }
      resolve(null);
    }, 15000);
    var opt = { cache: 'reload' };
    if (ctrl) opt.signal = ctrl.signal;
    fetch(new Request(u, opt)).then(function (res) {
      if (done) return;
      done = true; clearTimeout(timer);
      resolve(res && res.status === 200 ? res : null);
    }).catch(function () {
      if (done) return;
      done = true; clearTimeout(timer);
      resolve(null);
    });
  });
}

/* 把清单里还缺的文件补进缓存：已有的跳过（所以可以随时续传） */
function warmAll(onProgress) {
  if (warming) return warming;
  var total = FILES.length, idx = 0, ok = 0;
  warming = caches.open(CACHE).then(function (cache) {
    function step() {
      if (idx >= total) return ok;
      var batch = FILES.slice(idx, idx + 8);
      return Promise.all(batch.map(function (u) {
        return cache.match(u, { ignoreSearch: true }).then(function (hit) {
          if (hit) { ok++; return; }
          return fetchOne(u).then(function (res) {
            if (!res) return;
            return cache.put(u, res).then(function () { ok++; }).catch(function () { });
          });
        }).catch(function () { });
      })).then(function () {
        idx += batch.length;
        if (onProgress) { try { onProgress(ok, total); } catch (e) { } }
        return step();
      });
    }
    return step();
  }).then(function (count) {
    warming = null;
    return count;
  }).catch(function () {
    warming = null;
    return 0;
  });
  return warming;
}

/* 数一数清单里有多少个文件已经存进缓存 */
function countCached() {
  return caches.open(CACHE).then(function (cache) {
    var hit = 0, i = 0;
    function next() {
      if (i >= FILES.length) return hit;
      var batch = FILES.slice(i, i + 20);
      i += 20;
      return Promise.all(batch.map(function (u) {
        return cache.match(u, { ignoreSearch: true }).then(function (r) { if (r) hit++; }).catch(function () { });
      })).then(next);
    }
    return next();
  }).catch(function () { return 0; });
}

/* 安装：不等下载，立刻进入下一步，避免网络慢时一直卡在「准备中」 */
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function () { return self.skipWaiting(); }));
});

/* 激活：清掉旧版本缓存，接管页面，然后在后台补下载（带进度广播） */
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
      .then(function () {
        return warmAll(function (ok, total) {
          broadcast({ type: 'PROGRESS', version: VERSION, cached: ok, total: total });
        });
      })
      .then(function (ok) {
        broadcast({ type: 'WARMED', version: VERSION, cached: ok, total: FILES.length });
      }).catch(function () { })
  );
});

/* 页面发消息查进度 / 手动补缓存 */
self.addEventListener('message', function (e) {
  var d = e.data || {};
  var reply = function (msg) { if (e.source) e.source.postMessage(msg); };
  if (d.type === 'STATUS') {
    e.waitUntil(countCached().then(function (n) {
      reply({ type: 'STATUS', version: VERSION, cached: n, total: FILES.length, warming: !!warming });
    }));
  } else if (d.type === 'WARM') {
    e.waitUntil(warmAll(function (ok, total) {
      broadcast({ type: 'PROGRESS', version: VERSION, cached: ok, total: total });
    }).then(countCached).then(function (n) {
      broadcast({ type: 'WARMED', version: VERSION, cached: n, total: FILES.length });
    }));
  }
});

/* 联网；断网或超时（6 秒）就失败 */
function fetchWithTimeout(req, ms) {
  return new Promise(function (resolve, reject) {
    var done = false;
    var timer = setTimeout(function () {
      if (!done) { done = true; reject(new Error('timeout')); }
    }, ms);
    fetch(req).then(function (res) {
      if (!done) { done = true; clearTimeout(timer); resolve(res); }
    }).catch(function (err) {
      if (!done) { done = true; clearTimeout(timer); reject(err); }
    });
  });
}

function offlinePage() {
  return new Response('这一页还没存下来，联网打开一次就好', {
    status: 504, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

/* Safari 播放音频会带 Range 头。缓存里存的是完整文件（200），
 * 这里按 Range 切出 206 片段返回，否则部分版本的 iOS Safari 会拒绝播放离线音频。 */
function sliceForRange(hit, rangeHeader) {
  var m = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader || '');
  if (!m) return Promise.resolve(hit);
  return hit.blob().then(function (blob) {
    var size = blob.size, start, end;
    if (m[1] === '') {
      var n = parseInt(m[2], 10);
      if (isNaN(n) || n <= 0) return hit;
      start = Math.max(0, size - n);
      end = size - 1;
    } else {
      start = parseInt(m[1], 10);
      end = (m[2] === '') ? size - 1 : Math.min(parseInt(m[2], 10), size - 1);
    }
    if (isNaN(start) || isNaN(end) || start > end || start >= size) {
      return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    }
    var headers = new Headers();
    hit.headers.forEach(function (v, k) { headers.set(k, v); });
    headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    headers.set('Content-Length', String(end - start + 1));
    headers.set('Accept-Ranges', 'bytes');
    return new Response(blob.slice(start, end + 1), {
      status: 206, statusText: 'Partial Content', headers: headers
    });
  }).catch(function () { return hit; });
}

/* 缓存优先 + 后台更新 */
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u;
  try { u = new URL(req.url); } catch (err) { return; }
  if (u.origin !== self.location.origin) return;

  var range = req.headers.get('range');

  e.respondWith(
    caches.open(CACHE).then(function (cache) {
      /* 带 Range 的请求用 URL 去匹配，避免个别内核对 Range 匹配不上缓存 */
      var lookup = range ? cache.match(req.url, { ignoreSearch: true })
                         : cache.match(req, { ignoreSearch: true });
      return lookup.then(function (hit) {
        if (hit) {
          if (range) return sliceForRange(hit, range);
          /* 有缓存：先给缓存，网络那份慢慢写回，失败无所谓 */
          fetchWithTimeout(req, 6000).then(function (res) {
            if (res && res.status === 200) cache.put(req, res.clone()).catch(function () { });
          }).catch(function () { });
          return hit;
        }

        return fetchWithTimeout(req, 6000).then(function (res) {
          /* 只缓存完整的 200 响应，206 片段不能覆盖整份缓存 */
          if (res && res.status === 200) cache.put(req, res.clone()).catch(function () { });
          return res;
        }).catch(function () {
          if (req.mode === 'navigate') {
            return cache.match('index.html', { ignoreSearch: true }).then(function (idx) {
              return idx || offlinePage();
            });
          }
          return new Response('', { status: 504 });
        });
      });
    })
  );
});
/* 版本戳: 20261231-1316（发布脚本自动写入，用来触发 iPad 识别新版本） */
