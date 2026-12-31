/* ============================================================
   年年的学习角 · 插图与图标库 illu.js（Pastelki 马卡龙版 2026-12-31）
   用法不变：在任意元素上写 data-illu="名字"，脚本自动注入图形。
     <span data-illu="mascot"></span> → 猫头鹰插画（assets/pastelki/owl.svg）
     <span data-illu="hero-cn"></span> → 学科主视觉（Pastelki 插画组合）
     <span data-illu="back"></span>   → 小图标（同款粗描边 inline SVG）
   插画来自 Pastelki（MIT，见 assets/pastelki/LICENSE-pastelki.txt），
   全部本地文件，零外网请求。
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 资源根路径：跟着 illu.js 自己的地址走 ---------- */
  var BASE = '';
  (function () {
    var s = document.currentScript;
    if (!s || !s.src) {
      var ss = document.getElementsByTagName('script');
      for (var i = ss.length - 1; i >= 0; i--) {
        if (/illu\.js(\?|$)/.test(ss[i].src || '')) { s = ss[i]; break; }
      }
    }
    if (s && s.src) BASE = s.src.replace(/illu\.js(\?.*)?$/, '');
  })();

  var INK = '#4B4453';

  /* ============================================================
     一、Pastelki 插画（assets/pastelki/*.svg）
     ============================================================ */
  var P = {
    'mascot':      'owl',
    'obj-books':   'book',
    'obj-abacus':  'abacus',
    'obj-bubble':  'microphone',
    'obj-note':    'music-note',
    'obj-macaw':   'macaw',
    'obj-drum':    'drum-with-sticks',
    'obj-ball':    'beach-ball',
    'obj-star3':   'smiling-star',
    'obj-medal':   'medal',
    'obj-chest':   'treasure-chest',
    'obj-crown':   'star-with-a-crown',
    'obj-brush':   'inkwell-with-a-feather',
    'obj-calendar':'advent-calendar',
    'obj-leaf':    'leaf',
    'obj-lantern': 'paper-lantern',
    'obj-bulb':    'lamp',
    'obj-cloud':   'cloud',
    'obj-ruler':   'market-scales',
    'obj-target':  'basketball-hoop',
    'obj-shoe':    'roller-skate',
    'obj-spark':   'shooting-star',
    'icon-owl':    'owl',
    'icon-fox':    'fox',
    'icon-trophy': 'trophy',
    'icon-piano':  'toy-piano',
    'icon-sun':    'sun',
    'icon-rainbow':'rainbow',
    'icon-rocket': 'rocket-with-a-star',
    'icon-gift':   'gift',
    'icon-heart':  'heart',
    'icon-puzzle': 'puzzle-piece',
    'icon-sax':    'xylophone'
  };

  /* 主视觉 / 场景：主图 + 小配角的组合（CSS: .pk-scene） */
  var SCENES = {
    'hero-cn':     ['book', 'pencil'],
    'hero-poem':   ['inkwell-with-a-feather', 'moon'],
    'hero-en':     ['macaw', 'toy-block'],
    'hero-talk':   ['parrot', 'microphone'],
    'hero-math':   ['abacus', 'number-three-balloon'],
    'hero-music':  ['xylophone', 'music-note'],
    'hero-sport':  ['basketball', 'jump-rope'],
    'scene-cn':    ['owl', 'pencil'],
    'scene-math':  ['abacus', 'stacking-rings'],
    'scene-en':    ['macaw', 'toy-block'],
    'scene-music': ['xylophone', 'drum-with-sticks'],
    'scene-sport': ['beach-ball', 'jump-rope'],
    'done':        ['owl', 'smiling-star'],
    'empty':       ['teddy-bear']
  };

  function img(file, cls) {
    return '<img class="pk-svg' + (cls ? ' ' + cls : '') + '" src="' + BASE + 'pastelki/' + file +
           '.svg" alt="" draggable="false">';
  }

  function scene(files) {
    var out = '<span class="pk-scene">';
    for (var i = 0; i < files.length; i++) {
      out += img(files[i], 'pk-s' + (i + 1));
    }
    return out + '</span>';
  }

  /* ============================================================
     二、小图标（24×24，粗描边 + 糖果色，和 Pastelki 插画同一套语言）
     ============================================================ */
  var ICON = {
    star: '<path d="M12 2.9l2.8 5.6 6.2.9-4.5 4.4 1.1 6.1L12 17l-5.6 2.9 1.1-6.1L3 9.4l6.2-.9L12 2.9Z" fill="currentColor" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>',
    starLine: '<path d="M12 3.4l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.6l-5.2 2.8 1-5.8-4.2-4.1 5.8-.8L12 3.4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    sparkle: '<path d="M12 2.6l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="#F6C945" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>',
    flame: '<path d="M13 2.6c.6 2.8-1.2 4.3-2.1 5.8-.8 1.4-.5 2.9.5 2.9 1.1 0 1.5-1.2 1.3-2.6 2 1.3 3.4 3.1 3.4 5.4 0 3.2-2.3 5.5-5.3 5.5S5.6 17.3 5.6 14.2c0-3.8 3.4-6.1 4.9-8.7.8-.4 1.8-1.6 2.5-2.9Z" fill="#F28C38" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/><path d="M11.9 20.4c1.5 0 2.6-1.1 2.6-2.6 0-1.4-1-2.4-1.8-3.4-.5.6-1.2 1.2-1.2 2.1 0 .4-.5.6-.8.3-.4-.3-.9.4-1.1 1.1-.3 1.4.7 2.5 2.3 2.5Z" fill="#F6C945"/>',
    back: '<path d="M14.6 5.2 7.8 12l6.8 6.8" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
    arrow: '<path d="M4.6 12h13.8M12.4 5.8l6.2 6.2-6.2 6.2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="M4.4 12.6l4.9 4.9L19.6 6.9" fill="none" stroke="#3C8F4D" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>',
    close: '<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
    plus: '<path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    minus: '<path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    play: '<path d="M8.2 5.3v13.4c0 .8.9 1.3 1.6.9l10-6.7c.6-.4.6-1.4 0-1.8l-10-6.7c-.7-.4-1.6.1-1.6.9Z" fill="#F6C945" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12.8" r="8" fill="#FFF3D6" stroke="' + INK + '" stroke-width="2"/><path d="M12 8.4v4.7l3.1 1.8" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.4 3.4l2.6-1.2 2.6 1.2" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    book: '<path d="M4 5.8c2.6-1.1 5.3-1.1 8 .2 2.7-1.3 5.4-1.3 8-.2v12.4c-2.6-1-5.3-1-8 .3-2.7-1.3-5.4-1.3-8-.3V5.8Z" fill="#DFECFA" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M12 6v12.5" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/><path d="M7 9.4h2.6M7 12.6h2.6M14.4 9.4H17M14.4 12.6H17" fill="none" stroke="#4A90D9" stroke-width="1.9" stroke-linecap="round"/>',
    pencil: '<path d="M4.2 19.8l1.1-4.6L15.6 4.9c.7-.7 1.9-.7 2.6 0l.9.9c.7.7.7 1.9 0 2.6L8.8 18.7l-4.6 1.1Z" fill="#F6C945" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M14.2 6.3l3.5 3.5M5.3 15.2l3.5 3.5" fill="none" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"/><path d="M4.2 19.8l1.1-4.6 3.5 3.5-4.6 1.1Z" fill="#F4A3B4" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>',
    music: '<path d="M9.4 17.6a2.7 2.7 0 1 1-2-2.6V6.4l10.4-2v10.6" fill="none" stroke="' + INK + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7.4" cy="17.6" r="2.7" fill="#C7A9E8" stroke="' + INK + '" stroke-width="2"/><circle cx="17.8" cy="15" r="2.7" fill="#C7A9E8" stroke="' + INK + '" stroke-width="2"/><path d="M9.4 8.2l8.4-1.6" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
    ball: '<circle cx="12" cy="12" r="8.8" fill="#FFF6E2" stroke="' + INK + '" stroke-width="2"/><path d="M12 3.2c-2.2 2.4-3.2 5.4-3.2 8.8s1 6.4 3.2 8.8c2.2-2.4 3.2-5.4 3.2-8.8S14.2 5.6 12 3.2Z" fill="#F6C945" stroke="' + INK + '" stroke-width="1.8"/><path d="M4.4 8.6c2.6 1.3 5.2 1.9 7.6 1.9s5-.6 7.6-1.9" fill="none" stroke="#E5534B" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="8.8" fill="none" stroke="' + INK + '" stroke-width="2"/>',
    sound: '<path d="M4 9.6h3.2L12.6 5v14l-5.4-4.6H4a1 1 0 0 1-1-1v-2.8a1 1 0 0 1 1-1Z" fill="#4A90D9" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M16.2 8.8a4.6 4.6 0 0 1 0 6.4M19 6.2a8.3 8.3 0 0 1 0 11.6" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>',
    sound2: '<path d="M4 9.6h3.2L12.6 5v14l-5.4-4.6H4a1 1 0 0 1-1-1v-2.8a1 1 0 0 1 1-1Z" fill="#5BB36A" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M15.8 9.2c1.4 1.6 1.4 4 0 5.6M18.4 6.8c2.8 2.8 2.8 7.6 0 10.4" fill="none" stroke="' + INK + '" stroke-width="2.1" stroke-linecap="round"/>',
    heart: '<path d="M12 20.4C6.6 16.8 3.6 13.6 3.6 10a4.7 4.7 0 0 1 8.4-2.9A4.7 4.7 0 0 1 20.4 10c0 3.6-3 6.8-8.4 10.4Z" fill="#F4A3B4" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    sun: '<circle cx="12" cy="12" r="4.6" fill="#F6C945" stroke="' + INK + '" stroke-width="2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" fill="none" stroke="#D9A521" stroke-width="2.2" stroke-linecap="round"/>',
    cloud: '<path d="M7.4 18.6a4.4 4.4 0 0 1-.6-8.7 5.7 5.7 0 0 1 10.8-1.1 4.1 4.1 0 0 1 2.9 9.8H7.4Z" fill="#DFECFA" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    leaf: '<path d="M20 4.2c-8-1.4-14.4 2.6-15.3 9.4-.3 2.1.4 3.9 1.6 5.1 3.6-6.3 7.9-9.1 11.9-10.5-3.4 2.8-6.8 6-9.1 10.9 1 .5 2 .6 3 .4C19 18.1 21.6 10.9 20 4.2Z" fill="#8FD49B" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    rocket: '<path d="M12 2.6c3.3 2.2 5 5.5 5 9.4 0 2.1-.7 4.1-1.9 5.7H8.9a10.8 10.8 0 0 1-1.9-5.7c0-3.9 1.7-7.2 5-9.4Z" fill="#FFF6E2" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="9.6" r="2.1" fill="#4A90D9" stroke="' + INK + '" stroke-width="1.8"/><path d="M7.2 16.2 4.4 20.8l3.9-1.4M16.8 16.2l2.8 4.6-3.9-1.4" fill="#E5534B" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M10.4 19.6c.3 1.2 1 2 1.6 2s1.3-.8 1.6-2" fill="none" stroke="#F28C38" stroke-width="2" stroke-linecap="round"/>',
    calendar: '<rect x="3.6" y="5.4" width="16.8" height="15.2" rx="3" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2"/><path d="M3.6 10.4h16.8" fill="none" stroke="' + INK + '" stroke-width="2"/><path d="M3.6 8.4a3 3 0 0 1 3-3h10.8a3 3 0 0 1 3 3v2H3.6V8.4Z" fill="#E5534B" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M8.4 3.2v4M15.6 3.2v4" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="8.4" cy="14.4" r="1.4" fill="#F6C945"/><circle cx="12" cy="14.4" r="1.4" fill="#9B6BC9"/><circle cx="15.6" cy="14.4" r="1.4" fill="#5BB36A"/>',
    target: '<circle cx="12" cy="12" r="8.6" fill="#DFECFA" stroke="' + INK + '" stroke-width="2"/><circle cx="12" cy="12" r="5.2" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2"/><circle cx="12" cy="12" r="2.2" fill="#E5534B" stroke="' + INK + '" stroke-width="1.8"/>',
    gift: '<rect x="3.6" y="9.4" width="16.8" height="11.4" rx="2.6" fill="#F4A3B4" stroke="' + INK + '" stroke-width="2"/><rect x="10.4" y="9.4" width="3.2" height="11.4" fill="#F6C945" stroke="' + INK + '" stroke-width="1.9"/><path d="M3.6 13.2h16.8" fill="none" stroke="' + INK + '" stroke-width="1.9"/><path d="M12 9.2C10 9.2 8.2 8 8.2 6.3 8.2 5 9.2 4 10.6 4c1.8 0 1.4 2.8 1.4 5.2Zm0 0c2 0 3.8-1.2 3.8-2.9C15.8 5 14.8 4 13.4 4 11.6 4 12 6.8 12 9.2Z" fill="#F6C945" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>',
    lock: '<rect x="4.6" y="10.2" width="14.8" height="10" rx="3" fill="#F6C945" stroke="' + INK + '" stroke-width="2"/><path d="M8.2 10.2V8a3.8 3.8 0 0 1 7.6 0v2.2" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="15" r="1.6" fill="' + INK + '"/>',
    flag: '<path d="M6.4 21V4.2" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M6.4 5.2c4-2.1 8 2.1 11.6 0v8.2c-3.6 2.1-7.6-2.1-11.6 0V5.2Z" fill="#E5534B" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    mic: '<rect x="9" y="2.8" width="6" height="10.4" rx="3" fill="#9B6BC9" stroke="' + INK + '" stroke-width="2"/><path d="M5.8 11.2a6.2 6.2 0 0 0 12.4 0M12 17.6v3.2M8.8 20.8h6.4" fill="none" stroke="' + INK + '" stroke-width="2.1" stroke-linecap="round"/>',
    bolt: '<path d="M13.4 2.2 5.6 13.4h5L10 21.8l8.4-11.8h-5.4l.4-7.8Z" fill="#F6C945" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    crown: '<path d="M3.4 8.4l3.4 3 5.2-6.6 5.2 6.6 3.4-3v9.4H3.4V8.4Z" fill="#F6C945" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M3.4 19.6h17.2" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/><circle cx="3.4" cy="8" r="1.3" fill="#E5534B"/><circle cx="12" cy="4.4" r="1.3" fill="#4A90D9"/><circle cx="20.6" cy="8" r="1.3" fill="#5BB36A"/>',
    medal: '<path d="M7.6 8.6 5.2 3h4.6L12 8.4 14.2 3h4.6l-2.4 5.6" fill="#4A90D9" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="15.2" r="5.6" fill="#F6C945" stroke="' + INK + '" stroke-width="2"/><path d="M12 12.4l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3.9-1.9Z" fill="#FFF6E2" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>',
    award: '<circle cx="12" cy="9.4" r="6" fill="#F6C945" stroke="' + INK + '" stroke-width="2"/><path d="M8.4 14.4 6.8 21.6l5.2-2.6 5.2 2.6-1.6-7.2" fill="#E5534B" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    timer: '<circle cx="12" cy="13.2" r="8" fill="#DFECFA" stroke="' + INK + '" stroke-width="2"/><path d="M12 9v4.4l2.8 1.6M9.6 3.2h4.8M12 3.2V5.2" fill="none" stroke="' + INK + '" stroke-width="2.1" stroke-linecap="round"/>',
    list: '<rect x="4" y="4" width="16" height="16" rx="3.4" fill="#FFF6E2" stroke="' + INK + '" stroke-width="2"/><path d="M8 9h8M8 12.4h8M8 15.8h5" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
    search: '<circle cx="10.6" cy="10.6" r="6.4" fill="#DFECFA" stroke="' + INK + '" stroke-width="2"/><path d="M15.4 15.4 20.6 20.6" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>',
    abc: '<rect x="2.6" y="5" width="9" height="9" rx="2.4" fill="#4A90D9" stroke="' + INK + '" stroke-width="1.8"/><rect x="7.4" y="9.6" width="9" height="9" rx="2.4" fill="#F6C945" stroke="' + INK + '" stroke-width="1.8"/><rect x="12.4" y="4.6" width="9" height="9" rx="2.4" fill="#E5534B" stroke="' + INK + '" stroke-width="1.8"/>',
    hand: '<path d="M8 12.6V6.4a1.5 1.5 0 0 1 3 0v4.2-6.2a1.5 1.5 0 0 1 3 0v6-4.6a1.5 1.5 0 0 1 3 0v7.4c0 4-2.3 6.8-6 6.8-2.4 0-4-1-5.4-3.2L4 14.4c-.7-1.1.6-2.3 1.7-1.5L8 15" fill="#F6C945" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
    chart: '<rect x="4" y="12.6" width="3.8" height="7.6" rx="1.6" fill="#9CC9EE" stroke="' + INK + '" stroke-width="1.8"/><rect x="10.1" y="8" width="3.8" height="12.2" rx="1.6" fill="#F6C945" stroke="' + INK + '" stroke-width="1.8"/><rect x="16.2" y="4" width="3.8" height="16.2" rx="1.6" fill="#E5534B" stroke="' + INK + '" stroke-width="1.8"/>',
    home: '<path d="M3.6 11.4 12 4.2l8.4 7.2v7.6a1.6 1.6 0 0 1-1.6 1.6h-4.2v-6.2H9.4v6.2H5.2a1.6 1.6 0 0 1-1.6-1.6v-7.6Z" fill="#FFF6E2" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M2.4 11.8 12 3.4l9.6 8.4" fill="none" stroke="#E5534B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    gear: '<circle cx="12" cy="12" r="3.2" fill="#DFECFA" stroke="' + INK + '" stroke-width="2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8" fill="none" stroke="' + INK + '" stroke-width="2.3" stroke-linecap="round"/><circle cx="12" cy="12" r="6.4" fill="none" stroke="' + INK + '" stroke-width="2"/>',
    map: '<path d="M3.6 6.4 9 4.2l6 2.2 5.4-2.2v13.4L15 19.8l-6-2.2-5.4 2.2V6.4Z" fill="#DFF1E1" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M9 4.2v13.4M15 6.4v13.4" fill="none" stroke="' + INK + '" stroke-width="1.9"/>',
    puzzle: '<path d="M4.4 8.4h3.2a2 2 0 1 1 4 0h3.2v3.2a2 2 0 1 1 0 4v3.2h-3.2a2 2 0 1 0-4 0H4.4v-3.2a2 2 0 1 1 0-4V8.4Z" fill="#9CC9EE" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    volume: '<path d="M4.6 9.4h3.2L13 5v14l-5.2-4.4H4.6a1 1 0 0 1-1-1v-3.2a1 1 0 0 1 1-1Z" fill="#4A90D9" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M16.4 8.8a4.5 4.5 0 0 1 0 6.4M19 6.2a8 8 0 0 1 0 11.6" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>',
    mute: '<path d="M4.6 9.4h3.2L13 5v14l-5.2-4.4H4.6a1 1 0 0 1-1-1v-3.2a1 1 0 0 1 1-1Z" fill="#C9C1CE" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M16.2 9.6l4.4 4.8M20.6 9.6l-4.4 4.8" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>',
    save: '<path d="M12 3.8v10.4M7.8 10.4l4.2 4.2 4.2-4.2M4.6 19.2h14.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    load: '<path d="M12 15V4.6M7.8 8.8 12 4.6l4.2 4.2M4.6 19.2h14.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    sprout: '<path d="M12 21v-7.6" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/><path d="M12 13.4C8 13.4 5 10.5 5 6.9c3.9 0 7 2.9 7 6.5Z" fill="#8FD49B" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M12 13.4c4 0 7-2.9 7-6.5-3.9 0-7 2.9-7 6.5Z" fill="#5BB36A" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'
  };

  function ico(name) {
    var p = ICON[name] || ICON.sparkle;
    return '<svg viewBox="0 0 24 24" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' + p + '</svg>';
  }

  /* 三颗星（奖励用） */
  function stars(n) {
    var out = '<div class="di-done-stars">';
    for (var i = 0; i < 3; i++) {
      out += '<span class="s' + (i < n ? ' lit' : '') + '">' + ico('star') + '</span>';
    }
    return out + '</div>';
  }

  /* 统一入口：返回一段 HTML */
  function art(name) {
    if (P[name]) return img(P[name]);
    if (SCENES[name]) return scene(SCENES[name]);
    if (name === 'mascot') return img('owl');
    return ico(name);
  }

  /* 注入：data-illu → innerHTML */
  function mount() {
    var nodes = document.querySelectorAll('[data-illu]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.dataset.illuDone) continue;
      el.innerHTML = art(el.dataset.illu);
      el.dataset.illuDone = '1';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  window.ILLU = { art: art, ico: ico, stars: stars, mount: mount };
})();
