/* 年年的学习角 · 离线缓存（Service Worker）
 *
 * 作用：把整个站点存进 iPad / 浏览器本地，之后断网也能打开。
 * 策略：缓存优先 + 后台静默更新（先给本地那份，同时悄悄向服务器要最新的写回缓存）。
 *       首次安装：激活后在后台用并发队列下载（核心页面和程序优先，音频其次），
 *       有进度广播，缺的可以续传。版本更新时，旧的、内容没变的文件会直接搬到新缓存，
 *       只有真正改动过的文件才需要重新下载。
 * 文件清单是同目录的 sw-files.js（自动生成，别手改）。
 */

importScripts('sw-files.js');

var VERSION = (self.NIAN_VERSION || 'dev');
/* 固定缓存名：以后每次更新都在同一份缓存里按指纹换掉改过的文件，没变的不用重新下载、也不用搬来搬去 */
var CACHE = 'nian-site';
var FILES = (self.NIAN_FILES || []).slice();
var REV = self.NIAN_REV || {};
var BASE = new URL('./', self.location.href).href;

/* 同时下载的文件数：iPad 上 8 个会因为个别连接卡住而拖慢整批，这里改成 20 个连续队列 */
var POOL = 20;
/* 单个文件最多等 30 秒；失败自动再试 1 次 */
var TIMEOUT = 30000;
var RETRY = 1;
/* 旧版缓存没有内容指纹：只有音频、图片、字体这类极少改动的文件才敢直接沿用 */
var LEGACY_KEEP = /\.(mp3|wav|m4a|ogg|aac|png|jpe?g|webp|gif|ico|woff2?|ttf|otf)$/i;

var warming = null;

/* 给所有打开的页面发消息（进度 / 完成） */
function broadcast(msg) {
  self.clients.matchAll({ includeUncontrolled: true, type: 'window' }).then(function (list) {
    list.forEach(function (c) { c.postMessage(msg); });
  }).catch(function () { });
}

function sleep(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

/* 把清单里的 './xxx' 变成绝对地址，统一缓存键 */
function urlOf(f) {
  return new URL(f.replace(/^\.\//, ''), BASE).href;
}

/* 把缓存里的绝对地址还原成清单里的 './xxx'（忽略 ?v= 这类查询参数） */
function relOf(u) {
  var s = String(u);
  try {
    var p = new URL(s, BASE).pathname;
    var basePath = new URL(BASE).pathname;
    if (p.indexOf(basePath) === 0) p = p.slice(basePath.length);
    return './' + decodeURIComponent(p);
  } catch (e) {
    return '';
  }
}

function revOf(url) {
  var r = relOf(url);
  return r ? (REV[r] || '') : '';
}

/* 下载顺序：页面/样式/程序优先 → 图片字体 → 音频最后。这样主界面很快就能离线用 */
function rankOf(f) {
  if (/\.(mp3|wav|m4a|ogg|aac)$/i.test(f)) return 2;
  if (/\.(png|jpe?g|webp|gif|ico|svg|woff2?|ttf|otf)$/i.test(f)) return 1;
  return 0;
}
function orderedFiles() {
  return FILES.slice().sort(function (a, b) { return rankOf(a) - rankOf(b); });
}

/* 给缓存响应贴上内容指纹，下次版本更新时用来判断能不能直接沿用 */
function withRev(response, rev) {
  if (!rev) return Promise.resolve(response);
  return response.blob().then(function (blob) {
    var h = new Headers(response.headers);
    h.set('X-Nian-Rev', rev);
    return new Response(blob, { status: response.status, statusText: response.statusText, headers: h });
  });
}

/* 单个文件下载：30 秒超时，只认完整的 200 响应，失败返回 null */
function fetchOne(u) {
  return new Promise(function (resolve) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var done = false;
    var timer = setTimeout(function () {
      if (done) return;
      done = true;
      if (ctrl) { try { ctrl.abort(); } catch (e) { } }
      resolve(null);
    }, TIMEOUT);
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

/* 把一个文件存进当前版本缓存（带指纹） */
function storeFile(cache, u, res) {
  var rev = revOf(u);
  return withRev(res, rev).then(function (out) {
    return cache.put(new Request(urlOf(relOf(u))), out);
  });
}

/* 第一次升级到本版本时，把旧版缓存里「清单里还有、内容也没变」的文件搬进固定缓存。
 * 旧版缓存没有指纹头，只有音频/图片/字体这类文件才沿用；页面/样式/程序一律重新下载，保证是新的。 */
function migrateOldCaches(newCache) {
  return caches.keys().then(function (keys) {
    var olds = keys.filter(function (k) {
      return k.indexOf('nian-') === 0 && k !== CACHE;
    });
    if (!olds.length) return 0;
    var keepSet = {};
    FILES.forEach(function (f) { keepSet[f] = true; });
    var tasks = [];
    return Promise.all(olds.map(function (k) {
      return caches.open(k).then(function (oc) {
        return oc.keys().then(function (reqs) {
          reqs.forEach(function (req) { tasks.push({ cache: oc, req: req }); });
        });
      }).catch(function () { });
    })).then(function () {
      var moved = 0, idx = 0;
      async function worker() {
        while (true) {
          var i = idx++;
          if (i >= tasks.length) return;
          var t = tasks[i];
          var rel = relOf(t.req.url);
          if (!rel || !keepSet[rel]) continue;
          try {
            var hit = await t.cache.match(t.req);
            if (!hit) continue;
            var want = REV[rel] || '';
            var got = hit.headers.get('X-Nian-Rev') || '';
            if (got) {
              if (want && got !== want) continue;
            } else if (!LEGACY_KEEP.test(rel.split('?')[0])) {
              continue;
            }
            var out = await withRev(hit, want);
            await newCache.put(new Request(urlOf(rel)), out);
            moved++;
          } catch (e) { }
        }
      }
      var workers = [];
      for (var w = 0; w < 10; w++) workers.push(worker());
      return Promise.all(workers).then(function () { return moved; });
    });
  }).catch(function () { return 0; });
}

/* 固定缓存里的旧文件：清单里已经删掉的、指纹对不上的、没指纹又不是音频图片字体的，全部清掉等重新下载 */
function pruneCache(cache) {
  return cache.keys().then(function (reqs) {
    var keepSet = {};
    FILES.forEach(function (f) { keepSet[f] = true; });
    var idx = 0;
    async function worker() {
      while (true) {
        var i = idx++;
        if (i >= reqs.length) return;
        var req = reqs[i];
        var rel = relOf(req.url);
        try {
          if (!rel || !keepSet[rel]) { await cache.delete(req); continue; }
          var want = REV[rel] || '';
          if (!want) continue;
          var hit = await cache.match(req);
          if (!hit) continue;
          var got = hit.headers.get('X-Nian-Rev') || '';
          if (got) {
            if (got !== want) await cache.delete(req);
          } else if (!LEGACY_KEEP.test(rel)) {
            await cache.delete(req);
          }
        } catch (e) { }
      }
    }
    var workers = [];
    for (var w = 0; w < 8; w++) workers.push(worker());
    return Promise.all(workers);
  }).catch(function () { });
}

/* 把清单里还缺的文件补进缓存：20 个并发连续跑，一个慢文件不会卡住其它文件 */
function warmAll(onProgress) {
  if (warming) return warming;
  warming = (async function () {
    var cache = await caches.open(CACHE);
    var missing = [];
    var total = FILES.length;
    try {
      for (var i = 0; i < FILES.length; i += 40) {
        var chunk = FILES.slice(i, i + 40);
        await Promise.all(chunk.map(async function (f) {
          var hit = null;
          try { hit = await cache.match(urlOf(f), { ignoreSearch: true }); } catch (e) { }
          if (!hit) missing.push(f);
        }));
      }
    } catch (e) { }
    missing = missing.filter(function (f) { return rankOf(f) === 0; })
      .concat(missing.filter(function (f) { return rankOf(f) === 1; }))
      .concat(missing.filter(function (f) { return rankOf(f) === 2; }));

    var done = total - missing.length;
    var lastEmit = 0;
    function emit(force) {
      var now = Date.now();
      if (onProgress && (force || now - lastEmit > 150)) {
        lastEmit = now;
        try { onProgress(done, total); } catch (e) { }
      }
    }
    emit(true);

    var next = 0;
    async function worker() {
      while (true) {
        var idx = next++;
        if (idx >= missing.length) return;
        var f = missing[idx];
        var u = urlOf(f);
        for (var attempt = 0; attempt <= RETRY; attempt++) {
          var res = await fetchOne(u);
          if (res) {
            try {
              await storeFile(cache, u, res);
              done++;
            } catch (e) { }
            break;
          }
          if (attempt < RETRY) await sleep(350);
        }
        emit();
      }
    }
    var n = Math.min(POOL, missing.length || 1);
    var workers = [];
    for (var w = 0; w < n; w++) workers.push(worker());
    await Promise.all(workers);
    emit(true);
    return done;
  })().then(function (count) {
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
      var batch = FILES.slice(i, i + 40);
      i += 40;
      return Promise.all(batch.map(function (u) {
        return cache.match(urlOf(u), { ignoreSearch: true }).then(function (r) { if (r) hit++; }).catch(function () { });
      })).then(next);
    }
    return next();
  }).catch(function () { return 0; });
}

/* 安装：不等下载，立刻进入下一步，避免网络慢时一直卡在「准备中」 */
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function () { return self.skipWaiting(); }));
});

/* 激活：旧版缓存里没变的文件搬进固定缓存 → 清掉过期文件 → 删旧缓存 → 接管页面 → 后台补下载缺的 */
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var cache = await caches.open(CACHE);
    await migrateOldCaches(cache);
    await pruneCache(cache);
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) {
      if (k !== CACHE) return caches.delete(k);
      return null;
    }));
    await self.clients.claim();
    var ok = await warmAll(function (done, total) {
      broadcast({ type: 'PROGRESS', version: VERSION, cached: done, total: total });
    });
    broadcast({ type: 'WARMED', version: VERSION, cached: ok, total: FILES.length });
  })().catch(function () { }));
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
    e.waitUntil(warmAll(function (done, total) {
      broadcast({ type: 'PROGRESS', version: VERSION, cached: done, total: total });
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
            if (res && res.status === 200) {
              storeFile(cache, req.url, res.clone()).catch(function () { });
            }
          }).catch(function () { });
          return hit;
        }

        return fetchWithTimeout(req, 6000).then(function (res) {
          /* 只缓存完整的 200 响应，206 片段不能覆盖整份缓存 */
          if (res && res.status === 200) {
            storeFile(cache, req.url, res.clone()).catch(function () { });
          }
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
/* 版本戳: 20261231-1615（发布脚本自动写入，用来触发 iPad 识别新版本） */
