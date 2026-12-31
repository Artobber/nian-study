/* 汉字启蒙 · 主程序 */
(function () {
  'use strict';

  /* ================= 数据准备 ================= */
  var UNITS = window.CHAR_UNITS || [];
  var STROKES = window.CHAR_STROKES || {};
  var WORDS = window.CHAR_WORDS || {};

  /* 笔顺库现在有 1000 字、约 2.5MB，不再在首屏加载：
     第一次进「写一写」或者点开字卡时，才按需把 data/char-strokes.js 拉进来 */
  var strokesLoading = false, strokesWaiters = [];
  function finishStrokes() {
    var ws = strokesWaiters; strokesWaiters = [];
    for (var i = 0; i < ws.length; i++) { try { ws[i](); } catch (e) { } }
  }
  function needStrokes(cb) {
    if (window.CHAR_STROKES) { STROKES = window.CHAR_STROKES; cb(); return; }
    strokesWaiters.push(cb);
    if (strokesLoading) return;
    strokesLoading = true;
    var s = document.createElement('script');
    s.src = 'data/char-strokes.js?v=1231';
    s.onload = function () { STROKES = window.CHAR_STROKES || {}; strokesLoading = false; finishStrokes(); };
    s.onerror = function () { strokesLoading = false; finishStrokes(); };
    document.body.appendChild(s);
  }
  /* 绿色小喇叭图标（2026-12-31）：统一替换丑丑的 🔊 emoji */
  function spkIco() {
    return (window.ILLU && ILLU.art) ? ILLU.art('obj-speaker') : '🔊';
  }
  var ALL = [];
  UNITS.forEach(function (u, ui) {
    u.items.forEach(function (it) {
      it.unit = u.id;
      it.unitName = u.name;
      it.unitIndex = ui;
      ALL.push(it);
    });
  });
  var TOTAL = ALL.length;
  var DAILY_NEW = 10;   /* 每天新学字数 */
  var REVIEW_N = 10;    /* 随机复习每次抽出的字数 */
  var BY_CHAR = {};
  ALL.forEach(function (it) { BY_CHAR[it.c] = it; });
  var UNIT_COLORS = ['#F0824F', '#5FB878', '#6FA8DC', '#E4685C', '#F4C251',
    '#9B8BD4', '#4FB3A8', '#E08CB0', '#8CA84E', '#B98A5E',
    '#E9A23B', '#7A8FD9', '#59B7A6', '#C77FA8', '#8DA33B'];

  /* 答对时的浮层小提示。自己建元素，不依赖任何外部组件 */
  var __ttEl = null, __ttTimer = null;
  function popTip(msg) {
    try {
      if (!__ttEl) {
        __ttEl = document.createElement('div');
        __ttEl.className = 'di-toast';
        document.body.appendChild(__ttEl);
      }
      __ttEl.textContent = msg;
      __ttEl.classList.add('on');
      clearTimeout(__ttTimer);
      __ttTimer = setTimeout(function () { __ttEl.classList.remove('on'); }, 1400);
    } catch (e) { /* 提示失败不影响答题 */ }
  }

  /* ================= 存储 ================= */
  var KEY = 'nian_hz_v2';
  function defState() {
    return { v: 1, stars: 0, learned: {}, streak: { last: '', n: 0 }, log: {}, mistakes: {} };
  }
  var S = defState();
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var o = JSON.parse(raw);
      if (o && o.v === 1) {
        S = Object.assign(defState(), o);
        S.learned = o.learned || {};
        S.log = o.log || {};
        S.streak = o.streak || { last: '', n: 0 };
        S.mistakes = o.mistakes || {};
      }
    }
  } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  /* ================= 小工具 ================= */
  function $(id) { return document.getElementById(id); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function ymd(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return ymd(); }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ================= 语音 ================= */
  var zhVoice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    var vs = [];
    try { vs = speechSynthesis.getVoices() || []; } catch (e) { return null; }
    var prefer = ['Huihui', 'Yaoyao', 'Xiaoxiao', 'Kangkang', 'Tingting', 'Meijia', 'Xiaoyi', 'Yunxi'];
    for (var i = 0; i < prefer.length; i++) {
      for (var j = 0; j < vs.length; j++) {
        if (vs[j].name && vs[j].name.indexOf(prefer[i]) >= 0) return vs[j];
      }
    }
    for (var k = 0; k < vs.length; k++) {
      if (/^zh/i.test(vs[k].lang || '')) return vs[k];
    }
    return null;
  }
  if ('speechSynthesis' in window) {
    zhVoice = pickVoice();
    try { speechSynthesis.onvoiceschanged = function () { zhVoice = pickVoice(); }; } catch (e) { }
  }
  function speak(text, rate) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'zh-CN';
      u.rate = rate || 0.78;
      u.pitch = 1.04;
      u.volume = 1;
      var v = zhVoice || pickVoice();
      if (v) { zhVoice = v; u.voice = v; }
      speechSynthesis.speak(u);
    } catch (e) { }
  }

  /* ================= 音效 ================= */
  var AC = null;
  function ac() {
    if (!AC) {
      try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
    }
    if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) { } }
    return AC;
  }
  function tone(freq, start, dur, type, gain) {
    var c = ac(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      o.connect(g); g.connect(c.destination);
      var t0 = c.currentTime + start;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gain || 0.12, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.start(t0); o.stop(t0 + dur + 0.03);
    } catch (e) { }
  }
  function sfxRight() { tone(784, 0, 0.12, 'sine', 0.12); tone(1047, 0.09, 0.2, 'sine', 0.1); }
  function sfxWrong() { tone(233, 0, 0.14, 'triangle', 0.09); tone(185, 0.08, 0.18, 'triangle', 0.08); }
  function sfxDone() { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, 0.3, 'sine', 0.1); }); }
  function sfxTap() { tone(680, 0, 0.05, 'sine', 0.05); }

  /* ================= 路由 ================= */
  var SCREENS = ['home', 'learn', 'cards', 'master', 'parent'];
  function show(name) {
    SCREENS.forEach(function (s) {
      var e = $('sc-' + s);
      if (e) e.classList.toggle('on', s === name);
    });
    document.body.dataset.screen = name;
    var bk = $('backBtn');
    if (bk) bk.textContent = name === 'home' ? '学习中心' : '返回';
    try { window.scrollTo(0, 0); } catch (e) { }
  }

  /* ================= 进度计算 ================= */
  function learnedCount() { return Object.keys(S.learned).length; }
  function unlearned() { return ALL.filter(function (it) { return !S.learned[it.c]; }); }

  /* 不进入复习的单元：数字（一二三四五六七八九十）太简单，复习里不用再出现 */
  var NO_REVIEW_UNIT = { u1: 1 };
  function canReview(it) { return !!it && !NO_REVIEW_UNIT[it.unit]; }
  /* 「找一找」的干扰项也不用数字：太熟、笔画又相近。例外：要学的字本身就是数字
     （数字单元），那时就得让别的数字来当干扰项，才分得清一二三 */
  function canDistract(x, target) {
    if (!x) return false;
    if (target && NO_REVIEW_UNIT[target.unit]) return true;
    return !NO_REVIEW_UNIT[x.unit];
  }

  function dueList() {
    var now = Date.now();
    var arr = [];
    Object.keys(S.learned).forEach(function (c) {
      var it = BY_CHAR[c];
      if (!it || !canReview(it)) return;
      var r = S.learned[c];
      if ((r.due || 0) <= now) arr.push(it);
    });
    arr.sort(function (a, b) { return (S.learned[a.c].due || 0) - (S.learned[b.c].due || 0); });
    return arr;
  }
  function weakList() {
    var arr = [];
    Object.keys(S.learned).forEach(function (c) {
      var it = BY_CHAR[c], r = S.learned[c];
      if (it && r && (r.w || 0) > 0 && (r.s || 1) <= 2) arr.push(it);
    });
    return arr;
  }
  function touchStreak() {
    var t = today();
    if (S.streak.last === t) return;
    var y = ymd(new Date(Date.now() - 86400000));
    if (S.streak.last === y) S.streak.n = (S.streak.n || 0) + 1;
    else S.streak.n = 1;
    S.streak.last = t;
  }
  function logToday(field, n) {
    var t = today();
    if (!S.log[t]) S.log[t] = { n: 0, r: 0 };
    S.log[t][field] = (S.log[t][field] || 0) + n;
  }

  var GAPS = [0, 1, 2, 4, 7, 15, 30];
  function markNew(it) {
    if (S.learned[it.c]) return;
    S.learned[it.c] = { s: 1, r: 0, w: 0, first: Date.now(), due: Date.now() + 86400000, last: Date.now() };
    S.stars = (S.stars || 0) + 1;
    var stEl = $('stars'); if (stEl) stEl.textContent = S.stars;
    logToday('n', 1);
    touchStreak();
    save();
  }
  function markReview(it, ok) {
    var r = S.learned[it.c];
    if (!r) return;
    r.last = Date.now();
    if (ok) {
      r.r = (r.r || 0) + 1;
      r.s = Math.min(6, (r.s || 1) + 1);
      r.due = Date.now() + GAPS[Math.min(6, r.s)] * 86400000;
    } else {
      r.w = (r.w || 0) + 1;
      r.s = Math.max(1, (r.s || 1) - 1);
      r.due = Date.now() + 4 * 3600000;
    }
    logToday('r', 1);
    touchStreak();
    save();
  }

  /* ================= 错题本 =================
     只要在「找一找」或复习的「听音找字」里点错，这个字就记一笔进来。
     之后同一个字连着答对 2 次，就自动从错题本里毕业。 */
  function mistakes() { if (!S.mistakes) S.mistakes = {}; return S.mistakes; }
  function addMistake(it) {
    if (!it) return;
    var m = mistakes();
    var r = m[it.c] || { n: 0, ok: 0, last: 0, unit: it.unitName || '' };
    r.n = (r.n || 0) + 1;
    r.ok = 0;
    r.last = Date.now();
    m[it.c] = r;
    save();
    refreshMistakeBadge();
  }
  function clearMistake(it) {
    if (!it) return;
    var m = mistakes();
    var r = m[it.c];
    if (!r) return;
    r.ok = (r.ok || 0) + 1;
    if (r.ok >= 2) delete m[it.c];
    save();
    refreshMistakeBadge();
  }
  function mistakeList() {
    var m = S.mistakes || {}, arr = [];
    Object.keys(m).forEach(function (c) {
      var it = BY_CHAR[c];
      if (!it) return;
      arr.push({ it: it, n: m[c].n || 1, last: m[c].last || 0 });
    });
    arr.sort(function (a, b) { return (b.n - a.n) || (b.last - a.last); });
    return arr;
  }
  function refreshMistakeBadge() {
    var n = mistakeList().length;
    var a = $('mk-inline');
    if (a) a.textContent = n ? n + ' 个待巩固' : '暂时没有错字';
    var b = $('mk-badge');
    if (b) { b.textContent = n; b.style.display = n ? '' : 'none'; }
    var c = $('mini-mistake');
    if (c) c.innerHTML = n + '<small>个</small>';
  }

  /* 选项右上角的「＋ 错题本」小标签：点一下就把这个字记进错题本，不算答对也不算答错 */
  function mkTagHtml(c) {
    var on = !!(mistakes()[c]);
    return '<span class="mk-tag' + (on ? ' on' : '') + '" role="button" aria-label="加入错题本" data-mk="' + esc(c) + '">' +
      '<i class="mk-dot"></i></span>';
  }
  function syncOptTags(root) {
    if (!root) return;
    var m = mistakes();
    var tags = root.querySelectorAll('.opt .mk-tag');
    for (var i = 0; i < tags.length; i++) {
      var on = !!m[tags[i].getAttribute('data-mk')];
      tags[i].classList.toggle('on', on);
      tags[i].innerHTML = '<i class="mk-dot"></i>';
    }
  }
  function bindOptTags(root) {
    if (!root) return;
    var tags = root.querySelectorAll('.opt .mk-tag');
    for (var i = 0; i < tags.length; i++) {
      tags[i].addEventListener('click', function (e) {
        e.stopPropagation();
        e.preventDefault();
        var c = this.getAttribute('data-mk');
        var it = BY_CHAR[c];
        if (!it) return;
        var m = mistakes();
        if (m[c]) {
          /* 已经标记过：再点一下 = 取消标记，并从错题本里移除 */
          delete m[c];
          save();
          refreshMistakeBadge();
          sfxTap();
          syncOptTags(root);
          popTip('「' + c + '」已从错题本移除');
          return;
        }
        addMistake(it);
        sfxTap();
        syncOptTags(root);
        popTip('「' + c + '」已加入错题本');
      });
    }
  }
  /* ================= 首页 ================= */
  var COLORS_BY_UNIT = {};
  UNITS.forEach(function (u, i) { COLORS_BY_UNIT[u.id] = UNIT_COLORS[i % UNIT_COLORS.length]; });

  function unitProgress(u) {
    var got = u.items.filter(function (it) { return !!S.learned[it.c]; }).length;
    return { got: got, total: u.items.length };
  }

  function renderHome() {
    var d = new Date();
    var wd = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
    $('today-date').textContent = (d.getMonth() + 1) + '月' + d.getDate() + '日 周' + wd;

    var n = learnedCount();
    var due = dueList().length;
    var left = unlearned().length;
    var todayNew = (S.log[today()] && S.log[today()].n) || 0;

    var ttl, dsc, btnTxt;
    if (left === 0 && due === 0) {
      ttl = TOTAL + ' 个字都认识啦';
      dsc = '去看看字卡库，或者把学过的字念给爸爸妈妈听。';
      btnTxt = '打开字卡库';
    } else if (todayNew >= DAILY_NEW) {
      ttl = '今天的 ' + DAILY_NEW + ' 个新字完成啦';
      dsc = '已经认识 <b>' + n + '</b> 个字了。要不要再玩一会儿找字？';
      btnTxt = '再复习一会儿';
    } else {
      ttl = '来认识 ' + DAILY_NEW + ' 个新字';
      dsc = '已经认识 <b>' + n + '</b> 个字，还剩 <b>' + left + '</b> 个。今天用十来分钟就够。';
      btnTxt = '开始学习';
    }
    $('ht-title').textContent = ttl;
    $('ht-desc').innerHTML = dsc;
    $('btn-start').textContent = btnTxt + ' →';

    $('mini-due').innerHTML = due + '<small>个</small>';
    $('mini-total').innerHTML = n + '<small>/' + TOTAL + '</small>';
    $('mini-streak').innerHTML = (S.streak.n || 0) + '<small>天</small>';
    $('stars').textContent = S.stars || 0;
    refreshMistakeBadge();


    $('ring-num').textContent = n;
    var arc = $('ring-arc');
    if (arc) {
      var C = 2 * Math.PI * 56;
      arc.setAttribute('stroke-dasharray', C.toFixed(1));
      arc.setAttribute('stroke-dashoffset', (C * (1 - n / TOTAL)).toFixed(1));
    }

    var box = $('units');
    box.innerHTML = '';
    UNITS.forEach(function (u, i) {
      var p = unitProgress(u);
      var icoHtml = (window.UNIT_ICON ? UNIT_ICON.svg(u.id) : esc(u.icon));
      var div = document.createElement('div');
      div.className = 'unit' + (p.got === p.total ? ' done' : '');
      div.innerHTML =
        '<div class="cnt">' + p.got + '/' + p.total + '</div>' +
        '<div class="ico">' + icoHtml + '</div>' +
        '<div class="nm">' + esc(u.name) + '</div>' +
        '<div class="ds">' + esc(u.desc) + '</div>' +
        '<div class="bar"><i style="width:' + (p.got / p.total * 100) + '%"></i></div>';
      div.onclick = function () { startUnit(u); };
      box.appendChild(div);
    });
  }

  /* ================= 会话 ================= */
  var sess = null;
  var writer = null;
  var lock = false;

  function startToday() {
    var left = unlearned();
    if (left.length === 0) {
      if (dueList().length) startReview();
      else { openCards(); }
      return;
    }
    var q = left.slice(0, DAILY_NEW);
    sess = { type: 'new', queue: q, i: 0, step: 'meet', ok: 0 };
    show('learn');
    renderLearn();
  }

  function startUnit(u) {
    var q = u.items.filter(function (it) { return !S.learned[it.c]; });
    if (q.length === 0) {
      var arr = u.items.slice(0, DAILY_NEW);
      sess = { type: 'review', form: 'words', queue: arr, i: 0, step: 'pick', ok: 0, unitName: u.name };
      show('learn');
      renderLearn();
      return;
    }
    q = q.slice(0, DAILY_NEW);
    sess = { type: 'new', queue: q, i: 0, step: 'meet', ok: 0, unitName: u.name };
    show('learn');
    renderLearn();
  }

  function startReview() {
    var list = dueList().slice(0, REVIEW_N);
    if (list.length === 0) {
      var all = ALL.filter(function (it) { return !!S.learned[it.c] && canReview(it); });
      shuffle(all);
      list = all.slice(0, Math.min(REVIEW_N, all.length));
    }
    if (list.length === 0) { startToday(); return; }
    sess = { type: 'review', form: 'words', queue: list, i: 0, step: 'pick', ok: 0 };
    show('learn');
    renderLearn();
  }

  /* 随机复习：从所有已认识的字里打乱抽 REVIEW_N 个，每个字走「① 听音找字 → ② 认词」两关。
     两条规则：① 数字单元不抽；② 昨天复习过的字今天不再抽，隔一天（第三天）才能再来。 */
  function reviewPool() {
    var y = ymd(new Date(Date.now() - 86400000));
    var t = today();
    var pool = { fresh: [], seenToday: [], blocked: [] };
    ALL.forEach(function (it) {
      var r = S.learned[it.c];
      if (!r || !canReview(it)) return;
      if (r.rv === y) { pool.blocked.push(it); return; }   /* 昨天出现过：今天不出现 */
      if (r.rv === t) pool.seenToday.push(it);             /* 今天已经复习过：排后面 */
      else pool.fresh.push(it);
    });
    return pool;
  }

  function startRandomReview() {
    var pool = reviewPool();
    var list = shuffle(pool.fresh).concat(shuffle(pool.seenToday));
    /* 兜底：可抽的字还不够一轮（比如刚学没几个），才把昨天出现过的补回来，不然按钮会点不动 */
    if (list.length === 0) list = shuffle(pool.blocked);
    if (list.length === 0) { startToday(); return; }
    list = list.slice(0, REVIEW_N);
    sess = { type: 'review', form: 'words', random: true, queue: list, i: 0, step: 'pick', ok: 0, unitName: '随机复习' };
    show('learn');
    renderLearn();
  }

  function renderLearn() {
    if (!sess) return;
    var len = sess.queue.length;
    var it = sess.queue[sess.i];
    $('pl-label').textContent = sess.type === 'review' ? (sess.random ? '随机复习' : (sess.unitName ? sess.unitName + ' · 复习' : '复习')) : (sess.unitName ? sess.unitName : '学新字');
    var bar = $('pl-bar');
    if (bar) bar.style.width = ((sess.i) / len * 100).toFixed(1) + '%';
    $('pl-txt').textContent = (sess.i + 1) + '/' + len;

    if (!it) { finishSession(); return; }
    if (sess.form === 'words') { if (sess.step === 'words') renderWordReview(it); else renderWordPick(it); }
    else if (sess.step === 'meet') renderMeet(it);
    else if (sess.step === 'write') renderWrite(it);
    else renderFind(it);
  }

  function dotsHtml(n) {
    var h = '';
    for (var i = 0; i < n; i++) h += '<i></i>';
    return h;
  }

  function renderMeet(it) {
    writer = null;
    var h = '<div class="hero">';
    h += '<div class="step-tag">① 认一认</div>';
    if (it.e) h += '<div class="pic-wrap"><div class="pic">' + it.e + '</div></div>';
    else h += '<div class="pic-wrap"><div class="dots">' + dotsHtml(it.n || 1) + '</div></div>';
    h += '<div class="pinyin">' + esc(it.p) + '</div>';
    h += '<div class="hz">' + esc(it.c) + '</div>';
    h += '<div class="words">' + it.w.map(function (w, i) {
      return '<button class="word" data-i="' + i + '">' + esc(w) + '</button>';
    }).join('') + '</div>';
    h += '<div class="hint">' + esc(it.h) + '</div>';
    h += '<div class="actions">' +
      '<button class="btn ghost" id="b-listen"><span class="spk">' + spkIco() + '</span> 再听一遍</button>' +
      '<button class="btn" id="b-next">写一写 →</button>' +
      '</div>';
    h += '</div>';
    $('learn-body').innerHTML = h;

    // 先读字，再把页面上的每个组词都读一遍（原来只读第一个词）
    var meetSay = it.c + '，' + (it.w || []).join('，');
    setTimeout(function () { speak(meetSay); }, 260);

    $('b-listen').onclick = function () { sfxTap(); speak(meetSay); };
    var ws = $('learn-body').querySelectorAll('.word');
    for (var i = 0; i < ws.length; i++) {
      ws[i].onclick = (function (w) {
        return function () { sfxTap(); speak(w, 0.72); };
      })(it.w[i]);
    }
    $('b-next').onclick = function () {
      if (lock) return; lock = true; sfxTap();
      sess.step = 'write';
      renderLearn();
      setTimeout(function () { lock = false; }, 220);
    };
  }

  function renderWrite(it) {
    var h = '<div class="hero">';
    h += '<div class="step-tag">② 写一写</div>';
    h += '<div class="write-area">' +
      '<div class="grid-v"></div><div class="grid-h"></div>' +
      '<div class="hw-target" id="hwTarget"></div>' +
      '<canvas class="pen" id="penCanvas"></canvas>' +
      '</div>';
    h += '<div class="actions">' +
      '<button class="btn ghost" id="b-again">▶ 看笔顺</button>' +
      '<button class="btn ghost" id="b-clear">擦掉重来</button>' +
      '<button class="btn" id="b-next">找一找 →</button>' +
      '</div>';
    h += '</div>';
    $('learn-body').innerHTML = h;

    setTimeout(function () {
      initPen();
      needStrokes(function () { if (document.body.dataset.screen === 'learn') initWriter(it); });
    }, 30);

    $('b-again').onclick = function () { sfxTap(); playStrokes(it); };
    $('b-clear').onclick = function () {
      sfxTap();
      var c = $('penCanvas');
      if (c) { var ctx = c.getContext('2d'); ctx.clearRect(0, 0, c.width, c.height); }
    };
    $('b-next').onclick = function () {
      if (lock) return; lock = true; sfxTap();
      sess.step = 'find';
      renderLearn();
      setTimeout(function () { lock = false; }, 220);
    };
  }

  function initWriter(it) {
    var t = $('hwTarget');
    if (!t) return;
    if (!window.HanziWriter || !STROKES[it.c]) {
      t.innerHTML = '<div style="height:100%;display:flex;align-items:center;justify-content:center;font-family:var(--font-cn);font-size:150px;color:#EFE3D6">' + esc(it.c) + '</div>';
      return;
    }
    var size = t.clientWidth || 300;
    try {
      writer = window.HanziWriter.create(t, it.c, {
        width: size,
        height: size,
        padding: 14,
        showOutline: true,
        strokeColor: '#F0824F',
        radicalColor: '#F0824F',
        outlineColor: '#E4D5BE',
        strokeAnimationSpeed: 1.2,
        delayBetweenStrokes: 380,
        charDataLoader: function (ch, onLoad) {
          if (STROKES[ch]) onLoad(STROKES[ch]);
          else onLoad(null);
        }
      });
      writer.animateCharacter();
    } catch (e) {
      t.innerHTML = '<div style="height:100%;display:flex;align-items:center;justify-content:center;font-family:var(--font-cn);font-size:150px;color:#EFE3D6">' + esc(it.c) + '</div>';
    }
  }
  function playStrokes(it) {
    if (writer && writer.animateCharacter) {
      try { writer.animateCharacter(); return; } catch (e) { }
    }
    initWriter(it);
  }

  /* 手写描红层 */
  function initPen() {
    var cv = $('penCanvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var rect = cv.getBoundingClientRect();
    var dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(rect.width * dpr);
    cv.height = Math.round(rect.height * dpr);
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    /* 孩子自己写的笔画用蓝色，跟田字格里橙红的示范字区分开 */
    ctx.strokeStyle = 'rgba(28,92,196,0.88)';

    var drawing = false, lx = 0, ly = 0;
    function pt(e) {
      var r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function down(e) {
      drawing = true;
      var p = pt(e); lx = p.x; ly = p.y;
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 0.1, ly + 0.1); ctx.stroke();
      e.preventDefault();
    }
    function move(e) {
      if (!drawing) return;
      var p = pt(e);
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(p.x, p.y); ctx.stroke();
      lx = p.x; ly = p.y;
      e.preventDefault();
    }
    function up() { drawing = false; }
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    cv.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
  }

  /* ================= 复习 · 听音找字 + 认词 =================
     每个字走两关：
     ① 听音找字——给出读音（拼音 + 朗读），从四个字里把孩子挑出来，先考「听到能不能认」；
     ② 认词——把这个字的 4 个常用词直接摆出来，一个一个读，看字在词里长什么样。
     先提取（回忆读音对应哪个字）再输入（看词），比单纯看词记得牢。 */
  function speakList(list) {
    if (!('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      for (var i = 0; i < list.length; i++) {
        var u = new SpeechSynthesisUtterance(String(list[i]));
        u.lang = 'zh-CN';
        u.rate = 0.72;
        u.pitch = 1.04;
        var v = zhVoice || pickVoice();
        if (v) { zhVoice = v; u.voice = v; }
        speechSynthesis.speak(u);
      }
    } catch (e) { }
  }

  /* 把词里的目标字标绿（词本身完整显示，不遮） */
  function revealWord(w, c) {
    var i = w.indexOf(c);
    if (i < 0) return esc(w);
    return esc(w.slice(0, i)) + '<b class="whit">' + esc(c) + '</b>' + esc(w.slice(i + 1));
  }

  /* 第一关的四个选项：目标字 + 3 个干扰字（已学优先，同音避开，数字不当干扰项） */
  function pickOptions(it) {
    var learnedPool = [];
    Object.keys(S.learned).forEach(function (c) {
      if (c !== it.c && BY_CHAR[c] && canDistract(BY_CHAR[c], it)) learnedPool.push(BY_CHAR[c]);
    });
    shuffle(learnedPool);
    var sameUnit = ALL.filter(function (x) { return x.unit === it.unit && x.c !== it.c && canDistract(x, it); });
    shuffle(sameUnit);
    var rest = ALL.filter(function (x) { return x.c !== it.c && canDistract(x, it); });
    shuffle(rest);
    var picked = [], seenC = {}, seenP = {};
    seenC[it.c] = 1; seenP[it.p] = 1;
    var sources = [learnedPool, sameUnit, rest];
    for (var si = 0; si < sources.length; si++) {
      var src = sources[si];
      for (var k = 0; k < src.length && picked.length < 3; k++) {
        if (seenC[src[k].c] || seenP[src[k].p]) continue;
        seenC[src[k].c] = 1; seenP[src[k].p] = 1;
        picked.push(src[k]);
      }
    }
    var opts = [it].concat(picked);
    shuffle(opts);
    return opts;
  }

  /* ① 听音找字 */
  function renderWordPick(it) {
    writer = null;
    sess.curWrong = false;
    var opts = pickOptions(it);
    var h = '<div class="hero">';
    h += '<div class="step-tag">复习 · ① 听音找字</div>';
    h += '<div class="pick-py">' + esc(it.p) + '</div>';
    h += '<div class="q-title" style="margin-top:6px">哪个字读「<span style="color:var(--primary)">' + esc(it.p) + '</span>」？</div>';
    h += '<div class="q-sub">先听一遍，再从下面四个字里把它挑出来</div>';
    h += '<button class="q-speaker" id="b-play"><span class="ico">' + spkIco() + '</span> 再听一遍</button>';
    h += '<div class="opts">';
    opts.forEach(function (o, idx) {
      h += '<button class="opt" data-c="' + esc(o.c) + '" data-i="' + idx + '"' +
        (o.c === it.c ? ' data-ok="1"' : '') + '>' + esc(o.c) + mkTagHtml(o.c) + '</button>';
    });
    h += '</div></div>';
    $('learn-body').innerHTML = h;
    bindOptTags($('learn-body'));

    setTimeout(function () { speak(it.c); }, 320);
    $('b-play').onclick = function () { sfxTap(); speak(it.c); };

    var btns = $('learn-body').querySelectorAll('.opt');
    var answered = false;
    for (var i = 0; i < btns.length; i++) {
      btns[i].onclick = (function (btn, ch) {
        return function () {
          if (answered) return;
          if (ch === it.c) {
            answered = true;
            btn.classList.add('right');
            sfxRight();
            popTip('听对了！');
            clearMistake(it);
            syncOptTags($('learn-body'));
            setTimeout(function () {
              if (!sess) return;
              sess.step = 'words';
              renderLearn();
            }, 680);
          } else {
            btn.classList.add('wrong');
            sfxWrong();
            speak(it.c);
            sess.curWrong = true;
            addMistake(it);
            syncOptTags($('learn-body'));
            setTimeout(function () { btn.classList.remove('wrong'); }, 620);
          }
        };
      })(btns[i], btns[i].getAttribute('data-c'));
    }
  }

  /* ② 认词：4 个词全摆出来，点哪个读哪个 */
  function renderWordReview(it) {
    writer = null;
    var list = (WORDS[it.c] || []).slice(0, 4);
    if (list.length < 2) list = (it.w || []).slice(0, 4);
    var h = '<div class="hero rv-hero">';
    h += '<div class="step-tag">复习 · ② 认词</div>';
    h += '<div class="rv-top" id="rv-char">';
    if (it.e) h += '<div class="rv-fig">' + it.e + '</div>';
    else h += '<div class="dots">' + dotsHtml(it.n || 1) + '</div>';
    h += '<div class="rv-py">' + esc(it.p) + '</div>';
    h += '<div class="rv-char">' + esc(it.c) + '</div>';
    h += '</div>';
    h += '<div class="q-title" style="margin-top:10px">「<span style="color:var(--primary)">' + esc(it.c) + '</span>」可以组这 4 个词</div>';
    h += '<div class="q-sub" id="rv-sub">点一个词读一遍，跟着一起读出声</div>';
    h += '<div class="wgrid" id="wgrid">';
    for (var i = 0; i < list.length; i++) {
      h += '<button class="wcard" data-i="' + i + '">' + revealWord(list[i], it.c) +
        '<span class="wdot">✓</span></button>';
    }
    h += '</div>';
    h += '<div class="hint" id="rv-hint">' + esc(it.h) + '</div>';
    h += '<div class="actions">';
    h += '<button class="btn ghost" id="b-all"><span class="spk">' + spkIco() + '</span> 连起来听一遍</button>';
    h += '<button class="btn" id="b-next">下一个 →</button>';
    h += '</div></div>';
    $('learn-body').innerHTML = h;

    /* 自动读：先字，再 4 个词 */
    setTimeout(function () { speakList([it.c].concat(list)); }, 300);

    $('rv-char').onclick = function () { sfxTap(); speak(it.c + '，' + list[0]); };
    $('b-all').onclick = function () {
      sfxTap();
      speakList([it.c].concat(list));
    };
    $('b-next').onclick = function () {
      if (lock) return; lock = true; sfxTap();
      markReview(it, true);
      /* 记下「这个字是哪天在随机复习里出现过的」，第二天抽题时据此排除 */
      if (sess.random && S.learned[it.c]) { S.learned[it.c].rv = today(); save(); }
      sess.i++;
      sess.step = 'pick';
      setTimeout(function () { lock = false; }, 180);
      if (sess.i >= sess.queue.length) { finishSession(); return; }
      renderLearn();
    };

    var read = 0;
    var cards = $('wgrid').querySelectorAll('.wcard');
    for (var k = 0; k < cards.length; k++) {
      cards[k].onclick = (function (btn, w) {
        return function () {
          if (!btn.classList.contains('on')) {
            btn.classList.add('on');
            read++;
            if (read === cards.length) {
              $('rv-sub').textContent = '4 个词都读过了，这个字放进词里就忘不掉了';
              $('rv-hint').textContent = '再问他一句：还有哪个词里也有「' + it.c + '」？';
              popTip('都会读啦！');
            }
          }
          sfxTap();
          speak(w);
        };
      })(cards[k], list[k]);
    }
  }

  function renderFind(it) {
    writer = null;
    sess.curWrong = false;
    /* 干扰项：先用学过的字（真辨别），不够再用同单元的字，最后才用生字；同音字一律避开。
       数字（一二三四五六七八九十）不当干扰项：太熟、笔画又像，选了没意义 */
    var learnedPool = [];
    Object.keys(S.learned).forEach(function (c) {
      if (c !== it.c && BY_CHAR[c] && canDistract(BY_CHAR[c], it)) learnedPool.push(BY_CHAR[c]);
    });
    shuffle(learnedPool);
    var sameUnit = ALL.filter(function (x) { return x.unit === it.unit && x.c !== it.c && canDistract(x, it); });
    shuffle(sameUnit);
    var rest = ALL.filter(function (x) { return x.c !== it.c && canDistract(x, it); });
    shuffle(rest);
    var picked = [], seenC = {}, seenP = {};
    seenC[it.c] = 1; seenP[it.p] = 1;
    var sources = [learnedPool, sameUnit, rest];
    for (var si = 0; si < sources.length; si++) {
      var src = sources[si];
      for (var k = 0; k < src.length && picked.length < 3; k++) {
        if (seenC[src[k].c] || seenP[src[k].p]) continue;
        seenC[src[k].c] = 1; seenP[src[k].p] = 1;
        picked.push(src[k]);
      }
    }
    var opts = [it].concat(picked);
    shuffle(opts);

    var h = '<div class="hero">';
    h += '<div class="step-tag">③ 找一找</div>';
    h += '<div class="q-title" style="margin-top:14px">哪个字读「<span style="color:var(--primary)">' + esc(it.p) + '</span>」？</div>';
    h += '<button class="q-speaker" id="b-play"><span class="ico">' + spkIco() + '</span> 再听一遍</button>';
    h += '<div class="opts">';
    opts.forEach(function (o, idx) {
      h += '<button class="opt" data-c="' + esc(o.c) + '" data-i="' + idx + '"' +
        (o.c === it.c ? ' data-ok="1"' : '') + '>' + esc(o.c) + mkTagHtml(o.c) + '</button>';
    });
    h += '</div>';
    h += '</div>';
    $('learn-body').innerHTML = h;
    bindOptTags($('learn-body'));

    setTimeout(function () { speak(it.c); }, 320);
    $('b-play').onclick = function () { sfxTap(); speak(it.c); };

    var btns = $('learn-body').querySelectorAll('.opt');
    var answered = false;
    for (var i = 0; i < btns.length; i++) {
      btns[i].onclick = (function (btn, ch) {
        return function () {
          if (answered) return;
          if (ch === it.c) {
            answered = true;
            btn.classList.add('right');
            sfxRight();
            popTip('认对了！');
            if (sess.type === 'review') markReview(it, true);
            sess.ok++;
            clearMistake(it);
            syncOptTags($('learn-body'));
            if (!sess.curWrong) sess.firstOk = (sess.firstOk || 0) + 1;
            setTimeout(function () { advance(); }, 720);
          } else {
            btn.classList.add('wrong');
            sfxWrong();
            speak(it.c);
            if (sess.type === 'review' && S.learned[it.c]) markReview(it, false);
            sess.curWrong = true;
            addMistake(it);
            syncOptTags($('learn-body'));
            setTimeout(function () { btn.classList.remove('wrong'); }, 620);
          }
        };
      })(btns[i], btns[i].getAttribute('data-c'));
    }
  }

  function advance() {
    if (!sess) return;
    var it = sess.queue[sess.i];
    if (sess.type === 'new') markNew(it);
    sess.i++;
    if (sess.i >= sess.queue.length) { finishSession(); return; }
    sess.step = sess.type === 'review' ? 'find' : 'meet';
    renderLearn();
  }

  function finishSession() {
    var n = sess.type === 'new' ? sess.queue.length : sess.i;
    var isReview = sess.type === 'review';
    var isWords = sess.form === 'words';
    var h = '<div class="done-wrap">';
    h += '<div class="done-emoji">' + (isReview ? '👏' : '🎉') + '</div>';
    h += '<h2>' + (isReview ? (isWords ? '这 ' + n + ' 个字又过了一遍' : '全部找完啦') : '今天认识了 ' + n + ' 个新字') + '</h2>';
    var fo = sess.firstOk || 0;
    var sub;
    if (isWords) {
      sub = '每个字都是先听读音找出来，再读了 4 个词。这些字今天先休息，明天换别的字来。';
    } else if (isReview) {
      sub = fo >= n ? '这 ' + n + ' 个字全都一次找对，真棒。' : '有 ' + fo + ' 个一次就找对，剩下的明天再玩一次。';
    } else {
      sub = '明天它会再来找你，别忘啦。';
    }
    h += '<p>' + sub + '</p>';
    if (!isReview || isWords) {
      h += '<div class="recap">';
      sess.queue.forEach(function (it) { h += '<div class="cz">' + esc(it.c) + '</div>'; });
      h += '</div>';
    }
    h += '<div class="actions">';
    var due = dueList().length;
    if (isWords) h += '<button class="btn ghost" id="b-again-rv">' + (n >= REVIEW_N ? '再来 10 个' : '再来一轮') + '</button>';
    if (!isReview && due > 0) h += '<button class="btn ghost" id="b-more">再复习 ' + Math.min(due, REVIEW_N) + ' 个</button>';
    h += '<button class="btn" id="b-home">回首页</button>';
    h += '</div></div>';
    $('learn-body').innerHTML = h;
    $('pl-bar').style.width = '100%';
    $('pl-txt').textContent = n + '/' + n;
    $('pl-label').textContent = isReview ? '复习' : '学新字';

    if (!isReview) { sfxDone(); confetti(); }
    else { sfxDone(); confetti(); }

    var bm = $('b-more');
    if (bm) bm.onclick = function () { startReview(); };
    var brv = $('b-again-rv');
    if (brv) brv.onclick = function () { startRandomReview(); };
    $('b-home').onclick = function () {
      sess = null;
      renderHome();
      show('home');
    };
    renderHome();
  }

  function confetti() {
    var box = $('confetti');
    if (!box) return;
    box.innerHTML = '';
    var colors = ['#F0824F', '#F4C251', '#5FB878', '#6FA8DC', '#E4685C', '#9B8BD4'];
    for (var i = 0; i < 64; i++) {
      var p = document.createElement('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.top = '-24px';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (1.7 + Math.random() * 1.5) + 's';
      p.style.animationDelay = (Math.random() * 0.45) + 's';
      p.style.opacity = '0.9';
      box.appendChild(p);
    }
    setTimeout(function () { box.innerHTML = ''; }, 3800);
  }

  /* ================= 字卡库 ================= */
  var cardFilter = 'all';
  function openCards() {
    cardFilter = 'all';
    renderCards();
    show('cards');
  }
  function renderCards() {
    var n = learnedCount();
    $('cards-sub').textContent = '已经认识 ' + n + ' / ' + TOTAL + ' 个字，点开可以再听一遍';
    var fr = $('card-filter');
    fr.innerHTML = '';
    var allChip = document.createElement('button');
    allChip.className = 'chip' + (cardFilter === 'all' ? ' on' : '');
    allChip.textContent = '全部';
    allChip.onclick = function () { cardFilter = 'all'; renderCards(); };
    fr.appendChild(allChip);
    UNITS.forEach(function (u) {
      var b = document.createElement('button');
      b.className = 'chip' + (cardFilter === u.id ? ' on' : '');
      b.textContent = u.name;
      b.onclick = function () { cardFilter = u.id; renderCards(); };
      fr.appendChild(b);
    });

    var grid = $('card-grid');
    grid.innerHTML = '';
    ALL.filter(function (it) { return cardFilter === 'all' || it.unit === cardFilter; })
      .forEach(function (it) {
        var r = S.learned[it.c];
        var d = document.createElement('div');
        d.className = 'cz' + (r ? '' : ' locked') + (r && (r.w || 0) > 0 && (r.s || 1) <= 2 ? ' weak' : '');
        d.innerHTML = '<div class="c">' + esc(it.c) + '</div><div class="p">' + esc(it.p) + '</div>' +
          (r ? '<div class="dot"></div>' : '');
        d.onclick = function () { openSheet(it, !!r); };
        grid.appendChild(d);
      });
  }

  /* ================= 错题本页 ================= */
  function openMistakes() {
    renderMistakes();
    show('master');
  }
  function renderMistakes() {
    var list = mistakeList();
    var cnt = $('mk-count');
    if (cnt) cnt.innerHTML = list.length + '<small> 个</small>';
    var sub = $('mk-sub');
    if (sub) sub.textContent = list.length ? '这些字点错了，同一个字连对两次就自动出本' : '';

    var box = $('mk-list');
    if (box) {
      box.innerHTML = '';
      if (!list.length) {
        box.innerHTML = '<div class="mk-empty">错题本还是空的。<br>在「找一找」和复习的「听音找字」里点错了哪个字，那个字就会自己记到这里来；也可以点选项右上角的小圆点手动加、再点一下取消。</div>';
      } else {
        list.forEach(function (w) {
          var it = w.it;
          var d = document.createElement('div');
          d.className = 'mk-card';
          d.innerHTML = '<div class="mk-ch">' + esc(it.c) + '</div>' +
            '<div class="mk-py">' + esc(it.p) + '</div>' +
            '<div class="mk-times">错 <b>' + w.n + '</b> 次</div>' +
            '<div class="mk-unit">' + esc(it.unitName || '') + '</div>';
          d.onclick = function () { sfxTap(); openSheet(it, !!S.learned[it.c]); };
          box.appendChild(d);
        });
      }
    }

    var pr = $('btn-practice');
    if (pr) {
      pr.textContent = list.length ? '练一练这 ' + Math.min(list.length, REVIEW_N) + ' 个字 →' : '练一练';
      pr.onclick = function () {
        if (!list.length) { popTip('错题本里还没有字'); return; }
        sfxTap();
        startMistakePractice();
      };
    }
    var cl = $('btn-clear-mk');
    if (cl) cl.onclick = function () {
      if (!list.length) { popTip('本来就是空的'); return; }
      if (!confirm('清空错题本？记下的错字会全部删掉。')) return;
      S.mistakes = {};
      save();
      refreshMistakeBadge();
      renderMistakes();
      popTip('清空了');
    };
  }
  function startMistakePractice() {
    var list = mistakeList().map(function (w) { return w.it; }).slice(0, REVIEW_N);
    if (!list.length) { popTip('错题本里还没有字'); return; }
    sess = { type: 'review', form: 'words', queue: list, i: 0, step: 'pick', ok: 0, unitName: '错题本' };
    show('learn');
    renderLearn();
  }

  /* ================= 字卡弹层 ================= */
  var sheetWriter = null;
  function openSheet(it, learned) {
    var b = $('sheet-body');
    var h = '';
    if (it.e) h += '<div style="font-size:64px;line-height:1.1;margin-top:6px">' + it.e + '</div>';
    else h += '<div class="dots" style="justify-content:center;margin-top:8px">' + dotsHtml(it.n || 1) + '</div>';
    h += '<div class="pinyin">' + esc(it.p) + '</div>';
    h += '<div class="hz">' + esc(it.c) + '</div>';
    h += '<div class="words">' + it.w.map(function (w) {
      return '<button class="word" data-w="' + esc(w) + '">' + esc(w) + '</button>';
    }).join('') + '</div>';
    h += '<div class="hint" style="margin-top:8px">' + esc(it.h) + '</div>';
    h += '<div class="sheet-hw-wrap"><div class="sheet-hw-grid"><div class="grid-v"></div><div class="grid-h"></div><div id="sheet-hw"></div></div></div>';
    if (!learned) h += '<div style="margin-top:10px;font-size:13.5px;color:var(--muted)">这个字还没学过，在学习里会遇到的</div>';
    b.innerHTML = h;

    var ws = b.querySelectorAll('.word');
    for (var i = 0; i < ws.length; i++) {
      ws[i].onclick = (function (w) { return function () { sfxTap(); speak(w, 0.72); }; })(ws[i].getAttribute('data-w'));
    }
    $('mask').classList.add('on');
    speak(it.c + '，' + (it.w || []).join('，'));

    setTimeout(function () {
      needStrokes(function () {
        var t = $('sheet-hw');
        if (!t || !window.HanziWriter || !STROKES[it.c]) return;
        try {
          sheetWriter = window.HanziWriter.create(t, it.c, {
            width: 168, height: 168, padding: 8,
            showOutline: true,
            strokeColor: '#F0824F',
            outlineColor: '#E4D5BE',
            strokeAnimationSpeed: 1.2,
            delayBetweenStrokes: 340,
            charDataLoader: function (ch, onLoad) { onLoad(STROKES[ch] || null); }
          });
          sheetWriter.animateCharacter();
        } catch (e) { }
      });
    }, 60);
  }
  function closeSheet() {
    $('mask').classList.remove('on');
    $('sheet-body').innerHTML = '';
    sheetWriter = null;
  }

  /* ================= 家长页 ================= */
  function renderParent() {
    var n = learnedCount();
    var t = today();
    var tl = S.log[t] || { n: 0, r: 0 };
    var weak = weakList();
    $('p-learned').innerHTML = n + '<small> 字</small>';
    $('p-today').innerHTML = (tl.n || 0) + '<small> 字</small>';
    $('p-streak').innerHTML = (S.streak.n || 0) + '<small> 天</small>';
    $('p-weak').innerHTML = weak.length + '<small> 字</small>';

    var box = $('p-units');
    box.innerHTML = '';
    UNITS.forEach(function (u) {
      var p = unitProgress(u);
      var d = document.createElement('div');
      d.className = 'urow';
      d.innerHTML = '<div class="n">' + esc(u.name) + '</div>' +
        '<div class="b"><i style="width:' + (p.got / p.total * 100) + '%"></i></div>' +
        '<div class="c">' + p.got + '/' + p.total + '</div>';
      box.appendChild(d);
    });

    var tip = '';
    if (weak.length) {
      tip = '<b>这几个字还不太稳：</b>' + weak.slice(0, 10).map(function (x) { return x.c; }).join('、') +
        '。不用专门坐下来补，刷牙、吃饭的时候随口问一句「这个字念什么」就行。';
    } else if (n === 0) {
      tip = '<b>还没开始。</b>第一次可以从「数字」这个单元入手，一、二、三最直观，五分钟就能认四个。';
    } else if (n < 20) {
      tip = '<b>节奏正好。</b>5 岁注意力一般只有 5–8 分钟，每天十个字、玩一次找字游戏就够了。宁可少，不要断。';
    } else {
      tip = '<b>已经很不错了。</b>现在可以把学过的字在生活里指给他看——电梯按钮、牛奶盒、路牌，比在屏幕上多认十遍都管用。';
    }
    $('p-tip').innerHTML = tip;
  }

  /* ================= 导出 / 导入 ================= */
  function exportData() {
    try {
      var txt = JSON.stringify(S, null, 2);
      var blob = new Blob([txt], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = '汉字启蒙-学习记录-' + today() + '.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(a.href); }, 400);
    } catch (e) {
      alert('导出失败，可以截图家长页留档。');
    }
  }
  function importData() {
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.onchange = function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var o = JSON.parse(String(fr.result));
          if (!o || !o.learned) { alert('这个文件看着不像学习记录。'); return; }
          if (!confirm('导入会覆盖现在的记录，确定吗？')) return;
          S = Object.assign(defState(), o);
          save();
          renderParent(); renderHome();
          alert('好了，记录恢复完成。');
        } catch (e) { alert('文件读不出来。'); }
      };
      fr.readAsText(f);
    };
    inp.click();
  }
  function resetAll() {
    if (!confirm('会把所有学习记录清空，确定吗？')) return;
    if (!confirm('再确认一次：清空后没办法恢复。')) return;
    S = defState();
    save();
    renderHome(); renderParent();
  }

  /* ================= 事件绑定 ================= */
  function bind() {
    var bk = $('backBtn');
    if (bk) {
      bk.onclick = function (e) {
        if (document.body.dataset.screen === 'home') return;
        e.preventDefault();
        sess = null;
        try { if (writer && writer.pauseAnimation) { } } catch (er) { }
        renderHome();
        show('home');
      };
    }
    $('btn-start').onclick = function () {
      sfxTap();
      var left = unlearned();
      if (left.length === 0) {
        if (dueList().length) startReview(); else openCards();
      } else if (((S.log[today()] && S.log[today()].n) || 0) >= DAILY_NEW && dueList().length) {
        startReview();
      } else {
        startToday();
      }
    };
    var minis = document.querySelectorAll('.mini');
    for (var i = 0; i < minis.length; i++) {
      minis[i].onclick = (function (go) {
        return function () {
          sfxTap();
          if (go === 'review') { if (dueList().length || learnedCount()) startReview(); else startToday(); }
          else if (go === 'cards') openCards();
          else if (go === 'mistake') openMistakes();
          else { renderParent(); show('parent'); }
        };
      })(minis[i].getAttribute('data-go'));
    }
    var rvBtn = $('btn-random-review');
    if (rvBtn) {
      rvBtn.onclick = function () {
        sfxTap();
        var pool = reviewPool();
        if (pool.fresh.length + pool.seenToday.length + pool.blocked.length === 0) {
          popTip(learnedCount() ? '复习里不放数字，学了别的字再来' : '先学几个新字，就能来复习啦');
          return;
        }
        startRandomReview();
      };
    }
    $('sheet-close').onclick = closeSheet;
    var mkCard = $('card-mistakes');
    if (mkCard) mkCard.onclick = function () { sfxTap(); openMistakes(); };
    $('mask').onclick = function (e) { if (e.target === $('mask')) closeSheet(); };
    $('btn-export').onclick = exportData;
    $('btn-import').onclick = importData;
    $('btn-reset').onclick = resetAll;

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSheet();
    });
  }

  /* ================= 启动 ================= */
  function boot() {
    bind();
    if (location.protocol === 'file:') {
      var tip = $('fileTip');
      if (tip) {
        var hidden = false;
        try { hidden = localStorage.getItem('nian_hz_tip') === '1'; } catch (e) { }
        if (!hidden) {
          tip.style.display = 'flex';
          tip.style.alignItems = 'center';
          tip.style.gap = '14px';
          tip.innerHTML = '<span style="flex:1">直接双击也能用，但学习记录会和「启动学习中心.bat」分开存。建议固定用一种方式打开。</span><a href="javascript:;" style="color:#B98A18;text-decoration:underline;white-space:nowrap" id="tip-x">知道了</a>';
          var x = $('tip-x');
          if (x) x.onclick = function () {
            tip.style.display = 'none';
            try { localStorage.setItem('nian_hz_tip', '1'); } catch (e) { }
          };
        }
      }
    }
    renderHome();
    show('home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();