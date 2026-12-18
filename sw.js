/* 年年的学习角 · 离线缓存（Service Worker）
 *
 * 作用：把整个站点存进 iPad / 浏览器本地，之后断网也能打开。
 * 策略：缓存优先 + 后台静默更新（先给本地那份，同时悄悄向服务器要最新的写回缓存）。
 * 文件清单是同目录的 sw-files.js（自动生成，别手改）。
 */

importScripts('sw-files.js');

var VERSION = (self.NIAN_VERSION || 'dev');
var CACHE = 'nian-' + VERSION;
var FILES = (self.NIAN_FILES || []).slice();

/* 把清单分批塞进缓存：某一批整体失败时，退化成逐个重试，一个坏文件不至于拖垮全部 */
function warm(cache, list) {
  var i, chunk, jobs = [];
  for (i = 0; i < list.length; i += 10) {
    chunk = list.slice(i, i + 10);
    jobs.push((function (part) {
      return function () {
        return cache.addAll(part).catch(function () {
          return Promise.all(part.map(function (u) {
            return cache.add(new Request(u, { cache: 'reload' })).catch(function () { });
          }));
        });
      };
    })(chunk));
  }
  return jobs.reduce(function (p, fn) { return p.then(fn); }, Promise.resolve());
}

/* 数一数清单里有多少个文件已经存进缓存（给家长设置页显示进度用） */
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

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return warm(c, FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* 页面发消息查进度 / 手动补缓存 */
self.addEventListener('message', function (e) {
  var d = e.data || {};
  var reply = function (msg) { if (e.source) e.source.postMessage(msg); };
  if (d.type === 'STATUS') {
    e.waitUntil(countCached().then(function (n) {
      reply({ type: 'STATUS', version: VERSION, cached: n, total: FILES.length });
    }));
  } else if (d.type === 'WARM') {
    e.waitUntil(caches.open(CACHE).then(function (c) { return warm(c, FILES); })
      .then(countCached).then(function (n) {
        reply({ type: 'WARMED', version: VERSION, cached: n, total: FILES.length });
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