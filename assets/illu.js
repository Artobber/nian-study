/* ============================================================
   年年学习角 · 插图与图标库 (illu.js)
   用法：在任意元素上写 data-illu="名字"，脚本自动注入 SVG。
   例：<span class="di-hero-art" data-illu="hero-math"></span>
   所有颜色都用 CSS 变量，自动跟随当前页面的学科色。
   ============================================================ */
(function () {
  'use strict';

  var G = 'var(--green)', GD = 'var(--green-d)', GL = 'var(--green-l)';
  var ACC = 'var(--accent)', ACCD = 'var(--accent-d)', ACCT = 'var(--accent-t)';
  var INK = 'var(--ink)', LINE = 'var(--line)', GOLD = 'var(--gold)';
  var PINK = 'var(--pink)';

  /* ---------- 小绿芽吉祥物 ---------- */
  function mascot() {
    return '' +
      '<svg class="di-mascot" viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
        '<g class="body">' +
          '<path d="M60 22c24 0 42 20 42 44s-18 40-42 40S18 90 18 66s18-44 42-44Z" fill="' + G + '"/>' +
          '<path d="M60 106c-24 0-42-16-42-40 0 24 18 40 42 40s42-16 42-40c0 24-18 40-42 40Z" fill="' + GD + '" opacity=".5"/>' +
          '<ellipse cx="60" cy="86" rx="26" ry="15" fill="' + GL + '" opacity=".55"/>' +
          '<g class="leaf">' +
            '<path d="M60 24c-1-6-1-9-1-12" stroke="' + GD + '" stroke-width="4.4" stroke-linecap="round" fill="none"/>' +
            '<path d="M59 14C50 14 42 8 41 1c10 0 17 5 18 13Z" fill="#3f8f1c"/>' +
            '<path d="M59 14c10 0 18-6 19-13-10 0-17 5-18 13Z" fill="' + G + '"/>' +
          '</g>' +
          '<g class="eye">' +
            '<ellipse cx="45" cy="60" rx="14" ry="15.5" fill="#fff"/>' +
            '<circle cx="46.5" cy="62" r="7" fill="#3c3c3c"/>' +
            '<circle cx="43.4" cy="58" r="2.6" fill="#fff"/>' +
          '</g>' +
          '<g class="eye r">' +
            '<ellipse cx="75" cy="60" rx="14" ry="15.5" fill="#fff"/>' +
            '<circle cx="76.5" cy="62" r="7" fill="#3c3c3c"/>' +
            '<circle cx="73.4" cy="58" r="2.6" fill="#fff"/>' +
          '</g>' +
          '<ellipse cx="29" cy="79" rx="8" ry="5" fill="#ff8fb1" opacity=".7"/>' +
          '<ellipse cx="91" cy="79" rx="8" ry="5" fill="#ff8fb1" opacity=".7"/>' +
          '<path d="M54 78c2 4 10 4 12 0" stroke="#3c3c3c" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
        '</g>' +
      '</svg>';
  }

  /* ---------- 图标（24×24，currentColor） ---------- */
  var ICON = {
    star: '<path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L3.6 9.4l6.5-.9z" fill="currentColor"/>',
    starLine: '<path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6L3.2 9.6l6.1-.9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    flame: '<path d="M12 2.5c.6 3.1-.7 4.4-1.9 5.7-1.6 1.7-2.6 3.2-2.6 5.3a5.5 5.5 0 0011 0c0-2.1-1-3.7-2.4-5.2-.2 1-.9 1.8-1.7 2-.1-2.6-1.2-5.2-2.4-7.8z" fill="currentColor"/>',
    back: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.4V12l3.2 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    trophy: '<path d="M7 4h10v4a5 5 0 01-10 0V4z" fill="currentColor"/><path d="M7 5H4.4a2.6 2.6 0 002.6 2.6M17 5h2.6A2.6 2.6 0 0117 7.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 13v3.4M8.6 20h6.8M10 20c0-1.9.9-3.6 2-3.6s2 1.7 2 3.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    book: '<path d="M12 6.6C10.4 5.2 8.3 4.4 6 4.4H4.1v13.9H6c2.3 0 4.4.8 6 2.1 1.6-1.3 3.7-2.1 6-2.1h1.9V4.4H18c-2.3 0-4.4.8-6 2.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6.6v13.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    pencil: '<path d="M4 20l1-5 9.6-9.6a2 2 0 012.8 0l1.2 1.2a2 2 0 010 2.8L9 19l-5 1z" fill="currentColor"/>',
    music: '<path d="M9 18.5a2.5 2.5 0 11-2.5-2.5c.4 0 .8.1 1.1.2V6.2l9-1.7v9.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17.5" cy="16.5" r="2.5" fill="currentColor"/>',
    ball: '<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.4c2 2.4 3 5.4 3 8.6s-1 6.2-3 8.6M12 3.4c-2 2.4-3 5.4-3 8.6s1 6.2 3 8.6M3.7 9.6h16.6M3.7 14.4h16.6" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    sparkle: '<path d="M12 2l1.8 5.7L19.5 9.5l-5.7 1.8L12 17l-1.8-5.7L4.5 9.5l5.7-1.8z" fill="currentColor"/>',
    sound: '<path d="M5 9.5h3L12.5 5v14L8 14.5H5z" fill="currentColor"/><path d="M16 8.6a4.8 4.8 0 010 6.8M18.6 6a8.4 8.4 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    arrow: '<path d="M5 12h13M13 6.5l5.5 5.5L13 17.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="currentColor"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" opacity=".45"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="currentColor" opacity=".45"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="currentColor"/>',

    home: '<path d="M4 11.2 12 4.4l8 6.8v7.8a1.9 1.9 0 0 1-1.9 1.9H14.4v-6.1H9.6v6.1H5.9A1.9 1.9 0 0 1 4 19V11.2Z" fill="currentColor"/>',
    chart: '<rect x="4" y="12.6" width="3.6" height="7.8" rx="1.4" fill="currentColor" opacity=".45"/><rect x="10.2" y="7.4" width="3.6" height="13" rx="1.4" fill="currentColor" opacity=".7"/><rect x="16.4" y="3.6" width="3.6" height="16.8" rx="1.4" fill="currentColor"/>',
    target: '<circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
    gift: '<rect x="3.4" y="9.6" width="17.2" height="11.4" rx="2.4" fill="currentColor" opacity=".5"/><rect x="10.4" y="9.6" width="3.2" height="11.4" fill="currentColor"/><path d="M12 9.4C10 9.4 8.3 8 8.3 6.3 8.3 5 9.3 4 10.6 4c1.7 0 1.4 2.6 1.4 5.4Zm0 0c2 0 3.7-1.4 3.7-3.1C15.7 5 14.7 4 13.4 4c-1.7 0-1.4 2.6-1.4 5.4Z" fill="currentColor"/>',
    lock: '<rect x="4.6" y="10.4" width="14.8" height="9.6" rx="2.6" fill="currentColor"/><path d="M8.2 10.4V8a3.8 3.8 0 0 1 7.6 0v2.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    flag: '<path d="M6 21V4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M6 5.2c4-2.2 8 2.2 12 0v8.4c-4 2.2-8-2.2-12 0V5.2Z" fill="currentColor"/>',
    calendar: '<rect x="3.6" y="5.6" width="16.8" height="15" rx="2.8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.6 10.4h16.8" stroke="currentColor" stroke-width="2"/><path d="M8.4 3.4v4M15.6 3.4v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="8.6" cy="14.6" r="1.5" fill="currentColor"/><circle cx="12" cy="14.6" r="1.5" fill="currentColor" opacity=".45"/>',
    mic: '<rect x="9" y="2.6" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0M12 17.8V21M9 21h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    play: '<path d="M8 5.4a1 1 0 0 1 1.5-.9l9 6.6a1 1 0 0 1 0 1.8l-9 6.6A1 1 0 0 1 8 18.6V5.4Z" fill="currentColor"/>',
    heart: '<path d="M12 20.4C6.4 16.6 3.4 13.4 3.4 9.8a4.8 4.8 0 0 1 8.6-2.8 4.8 4.8 0 0 1 8.6 2.8c0 3.6-3 6.8-8.6 10.6Z" fill="currentColor"/>',
    bolt: '<path d="M13.4 2 5.6 13.2h5L10 22l8.4-11.6h-5.4L13.4 2Z" fill="currentColor"/>',
    crown: '<path d="M3.4 8.6l3.4 3 5.2-6.6 5.2 6.6 3.4-3v9.2H3.4V8.6Z" fill="currentColor"/><path d="M3.4 19.4h17.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    medal: '<circle cx="12" cy="15" r="5.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M7.6 8.4 5.2 3h5l2 5.4L14.2 3h4.8l-2.4 5.4" fill="currentColor" opacity=".55"/><path d="M12 12.4l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3.9-1.9Z" fill="currentColor"/>',
    leaf: '<path d="M20 4c-8-1.4-14.4 2.6-15.4 9.4-.3 2.2.4 4 1.6 5.2 3.6-6.4 8-9.2 12-10.6-3.4 2.8-6.8 6-9.2 11 1 .5 2 .6 3 .4C19 18 21.6 10.8 20 4Z" fill="currentColor"/>',
    cloud: '<path d="M7.4 18.4a4.4 4.4 0 0 1-.5-8.8 5.6 5.6 0 0 1 10.6-1.2 4 4 0 0 1 2.9 10H7.4Z" fill="currentColor"/>',
    sun: '<circle cx="12" cy="12" r="4.6" fill="currentColor"/><path d="M12 2.6v2.4M12 19v2.4M2.6 12h2.4M19 12h2.4M5.4 5.4l1.7 1.7M16.9 16.9l1.7 1.7M18.6 5.4l-1.7 1.7M7.1 16.9l-1.7 1.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    rocket: '<path d="M12 2.4c3.4 2.2 5.2 5.6 5.2 9.6 0 2.2-.8 4.2-2 5.8h-6.4a11 11 0 0 1-2-5.8c0-4 1.8-7.4 5.2-9.6Z" fill="currentColor"/><circle cx="12" cy="9.6" r="2.2" fill="#fff"/><path d="M6.8 16.4 4.4 21l4-1.6M17.2 16.4 19.6 21l-4-1.6" fill="currentColor" opacity=".55"/>',
    map: '<path d="M3.6 6.4 9 4.2l6 2.2 5.4-2.2v13.4L15 19.8l-6-2.2-5.4 2.2V6.4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 4.2v13.4M15 6.4v13.4" stroke="currentColor" stroke-width="2"/>',
    puzzle: '<path d="M4.4 4.4h5a2.2 2.2 0 1 1 4.4 0h5v5a2.2 2.2 0 1 0 0 4.4v5h-5a2.2 2.2 0 1 1-4.4 0h-5v-5a2.2 2.2 0 1 0 0-4.4v-5Z" fill="currentColor" opacity=".85"/>',
    plus: '<path d="M12 5.4v13.2M5.4 12h13.2" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    minus: '<path d="M5.4 12h13.2" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    close: '<path d="M6.4 6.4l11.2 11.2M17.6 6.4 6.4 17.6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    award: '<circle cx="12" cy="9.4" r="6.2" fill="currentColor"/><path d="M8.2 14.2 6.4 22l5.6-2.8 5.6 2.8-1.8-7.8" fill="currentColor" opacity=".55"/><path d="M12 6.4l1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.2-2.2 1.2.4-2.4-1.7-1.7 2.4-.4L12 6.4Z" fill="#fff"/>',
    timer: '<path d="M9.4 2.6h5.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="14" r="7.4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9.6V14l3 1.8M18.6 6.4l1.8 1.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    list: '<path d="M4.4 6.4h15.2M4.4 12h15.2M4.4 17.6h10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.4 15.4 20 20" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    abc: '<path d="M2.6 19 6.4 5.4 10.2 19M4 14.4h4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 19V5.4h3.4a3.2 3.2 0 0 1 0 6.4H13M13 11.8h3.8a3.6 3.6 0 0 1 0 7.2H13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    sound2: '<rect x="3.6" y="9" width="3.4" height="6" rx="1.4" fill="currentColor"/><rect x="9.2" y="5.6" width="3.4" height="12.8" rx="1.4" fill="currentColor" opacity=".8"/><rect x="14.8" y="7.6" width="3.4" height="8.8" rx="1.4" fill="currentColor" opacity=".55"/>',
    hand: '<path d="M8.4 11V4.6a1.7 1.7 0 0 1 3.4 0V11m0-1.4a1.7 1.7 0 0 1 3.4 0V11m0-.6a1.7 1.7 0 0 1 3.4 0v5.2c0 3.4-2.6 6-6 6h-1.2c-2.2 0-4.2-1.2-5.2-3.2l-2-4a1.7 1.7 0 0 1 2.8-1.9l1 1.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  function ico(name) {
    var p = ICON[name] || ICON.sparkle;
    return '<svg viewBox="0 0 24 24" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' + p + '</svg>';
  }

  /* ---------- HERO 插画（180×140 画布，平涂 + 圆头粗线） ---------- */

  function heroCn() {
    return '<svg viewBox="0 0 180 140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g class="di-float">' +
        '<rect x="14" y="20" width="92" height="92" rx="16" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<path d="M60 24v84M18 66h84" stroke="' + ACCT + '" stroke-width="2" stroke-dasharray="6 6"/>' +
        '<text x="60" y="82" text-anchor="middle" font-family="MaoKenTangYuan" font-size="46" fill="' + ACCD + '">大</text>' +
      '</g>' +
      '<g transform="rotate(38 138 74)" class="di-float d1">' +
        '<rect x="132" y="16" width="13" height="58" rx="6" fill="' + GOLD + '"/>' +
        '<rect x="132" y="16" width="13" height="14" rx="6" fill="' + ACCD + '"/>' +
        '<path d="M132 74h13l-4 22-2.5 6-2.5-6z" fill="' + ACCD + '"/>' +
      '</g>' +
      '<circle cx="150" cy="112" r="7" fill="' + ACC + '" opacity=".35" class="di-float d2"/>' +
      '<circle cx="24" cy="122" r="5" fill="' + ACC + '" opacity=".28"/>' +
      '</svg>';
  }

  function heroMath() {
    return '<svg viewBox="0 0 180 140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g class="di-float">' +
        '<rect x="16" y="24" width="104" height="76" rx="14" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<path d="M22 50h92M22 74h92" stroke="' + ACCT + '" stroke-width="3"/>' +
        '<circle cx="38" cy="50" r="8" fill="' + ACC + '"/><circle cx="58" cy="50" r="8" fill="' + ACC + '" opacity=".55"/>' +
        '<circle cx="88" cy="50" r="8" fill="' + ACC + '" opacity=".55"/><circle cx="100" cy="50" r="8" fill="' + ACC + '"/>' +
        '<circle cx="44" cy="74" r="8" fill="' + ACC + '" opacity=".55"/><circle cx="72" cy="74" r="8" fill="' + ACC + '"/>' +
        '<circle cx="94" cy="74" r="8" fill="' + ACC + '" opacity=".55"/>' +
      '</g>' +
      '<g class="di-float d1">' +
        '<rect x="122" y="66" width="44" height="44" rx="12" fill="' + ACC + '"/>' +
        '<text x="144" y="99" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="26" fill="#fff">7</text>' +
      '</g>' +
      '<g class="di-float d2">' +
        '<rect x="126" y="18" width="38" height="38" rx="11" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<text x="145" y="45" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="22" fill="' + ACCD + '">3</text>' +
      '</g>' +
      '<path d="M28 112c8 6 18 6 26 0" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" fill="none" opacity=".4"/>' +
      '</svg>';
  }

  function heroEn() {
    function block(x, y, w, h, ch, fill, tc, rot) {
      return '<g transform="rotate(' + rot + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')" class="di-float' + (rot ? ' d1' : '') + '">' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '"/>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + h * 0.72) + '" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="' + (h * 0.6) + '" fill="' + tc + '">' + ch + '</text>' +
        '</g>';
    }
    return '<svg viewBox="0 0 180 140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M114 32c0-7 6-13 13-13 2 0 4 0 6 1 3-6 9-10 16-10 9 0 16 7 17 15 5 1 9 5 9 11 0 6-5 11-11 11h-39c-6 0-11-5-11-11z" fill="#fff" opacity=".75" class="di-float d2"/>' +
      block(16, 42, 52, 52, 'A', ACC, '#fff', 0) +
      block(58, 66, 46, 46, 'B', '#fff', ACCD, 0) +
      block(104, 44, 48, 48, 'C', GOLD, '#fff', 0) +
      '<path d="M30 118h96" stroke="' + ACC + '" stroke-width="3.5" stroke-linecap="round" opacity=".28"/>' +
      '<circle cx="150" cy="112" r="6" fill="' + ACC + '" opacity=".4"/>' +
      '</svg>';
  }

  function heroTalk() {
    return '<svg viewBox="0 0 180 140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g class="di-float">' +
        '<path d="M18 30h86a12 12 0 0112 12v34a12 12 0 01-12 12H54l-16 14v-14H18a12 12 0 01-12-12V42a12 12 0 0112-12z" fill="' + ACC + '"/>' +
        '<text x="62" y="68" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="22" fill="#fff">Hello!</text>' +
      '</g>' +
      '<g class="di-float d1">' +
        '<path d="M92 70h70a12 12 0 0112 12v28a12 12 0 01-12 12h-14l-14 12v-12H92a12 12 0 01-12-12V82a12 12 0 0112-12z" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<text x="127" y="104" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="19" fill="' + ACCD + '">Hi!</text>' +
      '</g>' +
      '<circle cx="160" cy="34" r="6" fill="' + GOLD + '" opacity=".85" class="di-float d2"/>' +
      '<circle cx="24" cy="118" r="5" fill="' + ACC + '" opacity=".28"/>' +
      '</svg>';
  }

  function heroMusic() {
    return '<svg viewBox="0 0 180 140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g class="di-float">' +
        '<ellipse cx="62" cy="52" rx="15" ry="11" transform="rotate(-20 62 52)" fill="' + ACC + '"/>' +
        '<path d="M74 48V14l22 6v9l-16-4v27" fill="none" stroke="' + ACC + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>' +
      '<g class="di-float d1">' +
        '<ellipse cx="118" cy="34" rx="11" ry="8" transform="rotate(-20 118 34)" fill="' + ACC + '" opacity=".55"/>' +
        '<path d="M127 31V10" fill="none" stroke="' + ACC + '" stroke-width="4.5" stroke-linecap="round" opacity=".55"/>' +
      '</g>' +
      '<g>' +
        '<rect x="18" y="82" width="144" height="42" rx="10" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<path d="M54 85v36M90 85v36M126 85v36" stroke="' + ACCT + '" stroke-width="2.5"/>' +
        '<rect x="40" y="82" width="16" height="24" rx="5" fill="' + ACCD + '"/>' +
        '<rect x="76" y="82" width="16" height="24" rx="5" fill="' + ACCD + '"/>' +
        '<rect x="112" y="82" width="16" height="24" rx="5" fill="' + ACCD + '"/>' +
      '</g>' +
      '<circle cx="164" cy="70" r="5" fill="' + GOLD + '" class="di-float d2"/>' +
      '</svg>';
  }

  function heroSport() {
    return '<svg viewBox="0 0 180 140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<ellipse cx="100" cy="122" rx="52" ry="8" fill="' + ACC + '" opacity=".12"/>' +
      '<path d="M22 92C26 52 56 30 96 30s66 26 62 66" fill="none" stroke="' + ACCD + '" stroke-width="3.2" stroke-linecap="round" opacity=".55"/>' +
      '<rect x="15" y="86" width="9" height="18" rx="4.5" fill="' + GOLD + '"/>' +
      '<rect x="153" y="90" width="9" height="18" rx="4.5" fill="' + GOLD + '"/>' +
      '<g class="di-float">' +
        '<ellipse cx="94" cy="44" rx="8" ry="19" fill="#fff" stroke="' + ACCD + '" stroke-width="3"/>' +
        '<ellipse cx="110" cy="46" rx="8" ry="18" fill="#fff" stroke="' + ACCD + '" stroke-width="3"/>' +
        '<ellipse cx="94" cy="45" rx="3.4" ry="11" fill="' + ACC + '" opacity=".4"/>' +
        '<ellipse cx="110" cy="47" rx="3.4" ry="10" fill="' + ACC + '" opacity=".4"/>' +
        '<circle cx="102" cy="72" r="21" fill="#fff" stroke="' + ACCD + '" stroke-width="3"/>' +
        '<ellipse cx="92" cy="102" rx="26" ry="20" fill="#fff" stroke="' + ACCD + '" stroke-width="3"/>' +
        '<ellipse cx="76" cy="120" rx="11" ry="6" fill="' + ACC + '" opacity=".55"/>' +
        '<ellipse cx="106" cy="120" rx="11" ry="6" fill="' + ACC + '" opacity=".55"/>' +
        '<circle cx="96" cy="70" r="2.8" fill="' + INK + '"/>' +
        '<circle cx="112" cy="70" r="2.8" fill="' + INK + '"/>' +
        '<ellipse cx="87" cy="78" rx="4.6" ry="3.2" fill="' + PINK + '" opacity=".75"/>' +
        '<ellipse cx="121" cy="78" rx="4.6" ry="3.2" fill="' + PINK + '" opacity=".75"/>' +
        '<path d="M101 79c1.8 2.2 5 2.2 6.8 0" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '</g>' +
      '<circle cx="30" cy="34" r="5" fill="' + ACC + '" opacity=".3"/>' +
      '<circle cx="152" cy="58" r="4" fill="' + GOLD + '" opacity=".8"/>' +
      '</svg>';
  }

  function heroPoem() {
    return '<svg viewBox="0 0 180 140" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<circle cx="140" cy="40" r="26" fill="' + GOLD + '" opacity=".85" class="di-float"/>' +
      '<circle cx="130" cy="34" r="22" fill="' + ACCT + '"/>' +
      '<g class="di-float d1">' +
        '<rect x="26" y="40" width="66" height="82" rx="10" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<path d="M26 52h66" stroke="' + ACCT + '" stroke-width="3"/>' +
        '<path d="M40 70h38M40 84h38M40 98h24" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" opacity=".4"/>' +
        '<rect x="18" y="34" width="12" height="94" rx="6" fill="' + ACC + '"/>' +
        '<rect x="88" y="34" width="12" height="94" rx="6" fill="' + ACC + '"/>' +
      '</g>' +
      '<path d="M112 132c6-16 4-32-2-44" stroke="' + ACC + '" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>' +
      '<path d="M110 92c8-2 14 2 16 10-8 2-14-2-16-10z" fill="' + ACC + '" opacity=".55"/>' +
      '<path d="M108 104c-9 1-14 6-14 14 9 0 14-5 14-14z" fill="' + ACC + '" opacity=".4"/>' +
      '</svg>';
  }

  /* ---------- 小装饰：四角闪光 ---------- */
  function sp(x, y, s, c, o) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-6L1.6-1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6-1.6Z" fill="' +
      (c || GOLD) + '" opacity="' + (o || 1) + '"/>';
  }

  /* ============================================================
     场景大图（240×160）
     ============================================================ */

  /* 首页：一张小书桌 —— 台灯、书堆、小绿芽、笔筒 */
  function sceneHome() {
    return '<svg viewBox="0 0 240 160" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="6" y="8" width="228" height="144" rx="26" fill="' + ACCT + '"/>' +
      '<ellipse cx="120" cy="140" rx="94" ry="8" fill="' + ACC + '" opacity=".12"/>' +
      '<g class="di-float d1">' +
        '<rect x="24" y="124" width="42" height="9" rx="4.5" fill="' + ACC + '"/>' +
        '<path d="M45 124V76" stroke="' + ACC + '" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M22 76h46l-9-23H31z" fill="' + ACCD + '"/>' +
        '<circle cx="45" cy="46" r="5" fill="' + GOLD + '"/>' +
      '</g>' +
      '<path d="M28 79c6 17 11 28 17 36 6-8 11-19 17-36z" fill="' + GOLD + '" opacity=".22"/>' +
      '<g>' +
        '<rect x="86" y="120" width="70" height="12" rx="5.5" fill="' + ACCD + '"/>' +
        '<rect x="92" y="106" width="58" height="12" rx="5.5" fill="' + ACC + '"/>' +
        '<rect x="88" y="92" width="66" height="12" rx="5.5" fill="#fff" stroke="' + ACC + '" stroke-width="2.6"/>' +
        '<path d="M96 98h16M120 98h14" stroke="' + ACC + '" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>' +
      '</g>' +
      '<g class="di-float">' +
        '<path d="M154 92c0-19 10-30 22-30s22 11 22 30z" fill="' + G + '"/>' +
        '<path d="M176 64V50" stroke="' + GD + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M175 52c-6 0-11-4-11-9 7 0 11 4 11 9Z" fill="#3f8f1c"/>' +
        '<path d="M177 52c6 0 11-4 11-9-7 0-11 4-11 9Z" fill="' + G + '"/>' +
        '<ellipse cx="168" cy="80" rx="4.4" ry="5" fill="#fff"/>' +
        '<ellipse cx="184" cy="80" rx="4.4" ry="5" fill="#fff"/>' +
        '<circle cx="169" cy="81" r="2.4" fill="' + INK + '"/>' +
        '<circle cx="185" cy="81" r="2.4" fill="' + INK + '"/>' +
        '<path d="M172 87c2 2 6 2 8 0" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="161" cy="86" rx="3.4" ry="2.2" fill="' + PINK + '" opacity=".8"/>' +
        '<ellipse cx="191" cy="86" rx="3.4" ry="2.2" fill="' + PINK + '" opacity=".8"/>' +
      '</g>' +
      '<g class="di-float d2">' +
        '<rect x="198" y="102" width="28" height="30" rx="7" fill="#fff" stroke="' + ACC + '" stroke-width="2.6"/>' +
        '<rect x="204" y="80" width="5" height="26" rx="2.5" fill="' + GOLD + '"/>' +
        '<rect x="211" y="76" width="5" height="30" rx="2.5" fill="' + ACC + '"/>' +
        '<rect x="218" y="84" width="5" height="22" rx="2.5" fill="' + PINK + '"/>' +
      '</g>' +
      sp(74, 44, .9) + sp(196, 60, .6, ACC) + sp(132, 44, .55, ACC, .8) +
      '<circle cx="84" cy="70" r="4" fill="' + ACC + '" opacity=".3"/>' +
      '</svg>';
  }

  /* 识字：打开的书 + 声旁 + 印章 */
  function sceneCn() {
    return '<svg viewBox="0 0 240 160" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="6" y="8" width="228" height="144" rx="26" fill="' + ACCT + '"/>' +
      '<g class="di-float">' +
        '<path d="M30 118c26-12 50-12 74 0V46c-24-12-48-12-74 0z" fill="#fff" stroke="' + ACC + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M104 46c24-12 48-12 74 0v72c-26-12-50-12-74 0z" fill="#fff" stroke="' + ACC + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M104 46v72" stroke="' + ACC + '" stroke-width="3"/>' +
        '<text x="66" y="102" text-anchor="middle" font-family="MaoKenTangYuan" font-size="34" fill="' + ACCD + '">日</text>' +
        '<text x="66" y="72" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="800" font-size="10" fill="' + ACC + '" opacity=".7">rì</text>' +
        '<path d="M140 66h40M140 84h36M140 102h26" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" opacity=".3"/>' +
        '<rect x="136" y="52" width="22" height="22" rx="5" fill="' + PINK + '" opacity=".8" transform="rotate(-8 147 63)"/>' +
        '<text x="147" y="68" text-anchor="middle" font-family="MaoKenTangYuan" font-size="13" fill="#fff" transform="rotate(-8 147 63)">学</text>' +
      '</g>' +
      '<g class="di-float d1" transform="rotate(24 196 96)">' +
        '<rect x="188" y="52" width="14" height="62" rx="7" fill="' + GOLD + '"/>' +
        '<rect x="188" y="52" width="14" height="13" rx="6" fill="' + ACCD + '"/>' +
        '<path d="M188 114h14l-4.5 20-2.5 5.5-2.5-5.5z" fill="' + ACCD + '"/>' +
      '</g>' +
      sp(38, 40, 1) + sp(196, 34, .7, ACC) + sp(120, 130, .6, GOLD) +
      '<circle cx="212" cy="128" r="4" fill="' + ACC + '" opacity=".3"/>' +
      '</svg>';
  }

  /* 数学：算盘 + 几何块 + 算式 */
  function sceneMath() {
    return '<svg viewBox="0 0 240 160" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="6" y="8" width="228" height="144" rx="26" fill="' + ACCT + '"/>' +
      '<g class="di-float">' +
        '<rect x="26" y="30" width="104" height="92" rx="14" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<path d="M32 62h92M32 92h92" stroke="' + ACCT + '" stroke-width="3"/>' +
        '<circle cx="46" cy="62" r="8.5" fill="' + ACC + '"/><circle cx="66" cy="62" r="8.5" fill="' + ACC + '" opacity=".45"/>' +
        '<circle cx="86" cy="62" r="8.5" fill="' + ACC + '" opacity=".45"/><circle cx="106" cy="62" r="8.5" fill="' + ACC + '"/>' +
        '<circle cx="52" cy="92" r="8.5" fill="' + ACC + '" opacity=".45"/><circle cx="78" cy="92" r="8.5" fill="' + ACC + '"/>' +
        '<circle cx="104" cy="92" r="8.5" fill="' + ACC + '" opacity=".45"/>' +
        '<circle cx="58" cy="30" r="8.5" fill="' + ACC + '" opacity=".45"/><circle cx="92" cy="30" r="8.5" fill="' + ACC + '"/>' +
      '</g>' +
      '<g class="di-float d1">' +
        '<rect x="150" y="26" width="60" height="34" rx="12" fill="' + ACC + '"/>' +
        '<text x="180" y="50" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="21" fill="#fff">2+3</text>' +
      '</g>' +
      '<g class="di-float d2">' +
        '<circle cx="172" cy="90" r="18" fill="' + GOLD + '"/>' +
        '<path d="M196 74l18 32h-36z" fill="' + PINK + '" opacity=".9"/>' +
        '<rect x="200" y="96" width="30" height="30" rx="8" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
      '</g>' +
      '<path d="M140 130h80" stroke="' + ACC + '" stroke-width="3.4" stroke-linecap="round" opacity=".22"/>' +
      sp(206, 40, .8) + sp(30, 136, .6, ACC) +
      '</svg>';
  }

  /* 英语：读本 + 飞出字母 + 气泡 */
  function sceneEn() {
    return '<svg viewBox="0 0 240 160" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="6" y="8" width="228" height="144" rx="26" fill="' + ACCT + '"/>' +
      '<g class="di-float">' +
        '<path d="M26 116c26-12 50-12 74 0V48c-24-12-48-12-74 0z" fill="#fff" stroke="' + ACC + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M100 48c24-12 48-12 74 0v68c-26-12-50-12-74 0z" fill="#fff" stroke="' + ACC + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M100 48v68" stroke="' + ACC + '" stroke-width="3"/>' +
        '<text x="72" y="92" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="30" fill="' + ACCD + '">cat</text>' +
        '<path d="M52 106h44M124 74h38M124 92h30" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" opacity=".28"/>' +
      '</g>' +
      '<g class="di-float d1">' +
        '<rect x="148" y="20" width="30" height="30" rx="9" fill="' + GOLD + '"/>' +
        '<text x="163" y="42" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="17" fill="#fff">A</text>' +
      '</g>' +
      '<g class="di-float d2">' +
        '<rect x="188" y="34" width="26" height="26" rx="8" fill="' + ACC + '"/>' +
        '<text x="201" y="53" text-anchor="middle" font-family="MaoKenTangYuan" font-weight="900" font-size="15" fill="#fff">b</text>' +
      '</g>' +
      '<g class="di-float">' +
        '<path d="M186 108h38a9 9 0 0 1 9 9v10a9 9 0 0 1-9 9h-6l-9 8v-8h-23a9 9 0 0 1-9-9v-10a9 9 0 0 1 9-9Z" fill="#fff" stroke="' + ACC + '" stroke-width="2.8"/>' +
        '<path d="M192 122h8M206 122h15" stroke="' + ACC + '" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>' +
      '</g>' +
      sp(134, 30, .7, GOLD) + sp(34, 34, .65, ACC) +
      '</svg>';
  }

  /* 音乐：木琴 + 音符 + 小鼓 */
  function sceneMusic() {
    return '<svg viewBox="0 0 240 160" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="6" y="8" width="228" height="144" rx="26" fill="' + ACCT + '"/>' +
      '<g class="di-float">' +
        '<rect x="22" y="88" width="140" height="44" rx="12" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<rect x="32" y="96" width="14" height="30" rx="5" fill="' + GOLD + '"/>' +
        '<rect x="52" y="96" width="14" height="30" rx="5" fill="' + PINK + '"/>' +
        '<rect x="72" y="96" width="14" height="30" rx="5" fill="' + ACC + '"/>' +
        '<rect x="92" y="96" width="14" height="30" rx="5" fill="' + ACCD + '"/>' +
        '<rect x="112" y="96" width="14" height="30" rx="5" fill="' + GOLD + '"/>' +
        '<rect x="132" y="96" width="14" height="30" rx="5" fill="' + PINK + '"/>' +
      '</g>' +
      '<g class="di-float d1">' +
        '<ellipse cx="78" cy="52" rx="13" ry="9.5" transform="rotate(-18 78 52)" fill="' + ACC + '"/>' +
        '<path d="M88 48V20l20 5.5v8l-14-4v22" fill="none" stroke="' + ACC + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>' +
      '<g class="di-float d2">' +
        '<ellipse cx="152" cy="30" rx="10" ry="7.5" transform="rotate(-18 152 30)" fill="' + ACC + '" opacity=".5"/>' +
        '<path d="M160 27V10" fill="none" stroke="' + ACC + '" stroke-width="4" stroke-linecap="round" opacity=".5"/>' +
      '</g>' +
      '<g class="di-float">' +
        '<rect x="176" y="82" width="46" height="38" rx="10" fill="' + ACCD + '"/>' +
        '<ellipse cx="199" cy="82" rx="23" ry="8" fill="#fff" stroke="' + ACCD + '" stroke-width="3"/>' +
        '<path d="M186 120l-4 14M212 120l4 14" stroke="' + ACCD + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '</g>' +
      sp(36, 34, .85, GOLD) + sp(214, 40, .6, ACC) +
      '</svg>';
  }

  /* 体育：球 + 跳绳弧 + 奖牌 */
  function sceneSport() {
    return '<svg viewBox="0 0 240 160" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="6" y="8" width="228" height="144" rx="26" fill="' + ACCT + '"/>' +
      '<path d="M24 96c8-40 42-64 84-64s76 24 84 64" fill="none" stroke="' + ACCD + '" stroke-width="3.4" stroke-linecap="round" opacity=".5"/>' +
      '<rect x="17" y="90" width="9" height="18" rx="4.5" fill="' + GOLD + '"/>' +
      '<rect x="192" y="90" width="9" height="18" rx="4.5" fill="' + GOLD + '"/>' +
      '<g class="di-float">' +
        '<circle cx="108" cy="106" r="30" fill="#fff" stroke="' + ACCD + '" stroke-width="3.4"/>' +
        '<path d="M108 76v60M78 106h60" stroke="' + ACCD + '" stroke-width="3" fill="none"/>' +
        '<path d="M86 84c14 8 30 8 44 0M86 128c14-8 30-8 44 0" stroke="' + ACCD + '" stroke-width="3" fill="none"/>' +
        '<circle cx="108" cy="106" r="30" fill="' + ACC + '" opacity=".14"/>' +
      '</g>' +
      '<g class="di-float d1">' +
        '<path d="M164 34l14 6-4 16 14 12-18 8-14-6 4-16-14-12z" fill="' + GOLD + '"/>' +
        '<path d="M158 26h22M162 74h16" stroke="' + ACCD + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="172" cy="50" r="9" fill="#fff" opacity=".85"/>' +
        '<path d="M172 45l1.6 3.2 3.4.5-2.5 2.4.6 3.4-3.1-1.7-3.1 1.7.6-3.4-2.5-2.4 3.4-.5z" fill="' + GOLD + '"/>' +
      '</g>' +
      '<g class="di-float d2">' +
        '<circle cx="208" cy="120" r="15" fill="' + PINK + '" opacity=".85"/>' +
        '<path d="M196 116c8 4 16 4 24 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>' +
      '</g>' +
      '<ellipse cx="108" cy="142" rx="42" ry="6" fill="' + ACC + '" opacity=".14"/>' +
      sp(46, 38, .8) + sp(206, 54, .55, ACC) +
      '</svg>';
  }

  /* 古诗：卷轴 + 月 + 竹 + 灯笼 */
  function scenePoem() {
    return '<svg viewBox="0 0 240 160" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="6" y="8" width="228" height="144" rx="26" fill="' + ACCT + '"/>' +
      '<circle cx="196" cy="44" r="26" fill="' + GOLD + '" opacity=".9" class="di-float"/>' +
      '<circle cx="186" cy="38" r="21" fill="' + ACCT + '"/>' +
      '<g class="di-float d1">' +
        '<rect x="30" y="42" width="86" height="86" rx="10" fill="#fff" stroke="' + ACC + '" stroke-width="3"/>' +
        '<path d="M30 54h86" stroke="' + ACCT + '" stroke-width="3"/>' +
        '<text x="73" y="90" text-anchor="middle" font-family="MaoKenTangYuan" font-size="24" fill="' + ACCD + '">春晓</text>' +
        '<path d="M48 106h50M48 118h34" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" opacity=".3"/>' +
        '<rect x="22" y="36" width="12" height="98" rx="6" fill="' + ACC + '"/>' +
        '<rect x="112" y="36" width="12" height="98" rx="6" fill="' + ACC + '"/>' +
      '</g>' +
      '<path d="M158 138c6-18 4-36-2-50" stroke="' + ACC + '" stroke-width="4" stroke-linecap="round" fill="none" opacity=".6"/>' +
      '<path d="M156 92c9-2 16 2 18 11-9 2-16-2-18-11z" fill="' + ACC + '" opacity=".6"/>' +
      '<path d="M154 106c-10 1-16 7-16 16 10 0 16-6 16-16z" fill="' + ACC + '" opacity=".42"/>' +
      '<g class="di-float d2">' +
        '<path d="M196 92c11 0 18 8 18 20s-7 20-18 20-18-8-18-20 7-20 18-20z" fill="' + PINK + '"/>' +
        '<path d="M178 100h36M178 124h36" stroke="' + ACCD + '" stroke-width="2" opacity=".35"/>' +
        '<path d="M196 92V84M196 132v8" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g>' +
      sp(140, 34, .75, GOLD) + sp(34, 132, .55, ACC) +
      '</svg>';
  }

  /* ============================================================
     卡通物件（120×120）
     ============================================================ */

  function objChest() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<ellipse cx="60" cy="106" rx="40" ry="6" fill="' + ACC + '" opacity=".15"/>' +
      '<path d="M20 46c0-9 8-16 17-16h46c9 0 17 7 17 16v10H20z" fill="' + ACCD + '"/>' +
      '<rect x="20" y="56" width="80" height="44" rx="8" fill="' + ACC + '"/>' +
      '<rect x="30" y="30" width="60" height="10" rx="5" fill="' + GOLD + '"/>' +
      '<rect x="52" y="52" width="16" height="22" rx="5" fill="' + GOLD + '"/>' +
      '<circle cx="60" cy="62" r="3.4" fill="' + ACCD + '"/>' +
      '<path d="M20 68h80" stroke="#fff" stroke-width="2" opacity=".25"/>' +
      sp(28, 22, .8) + sp(94, 30, .6, GOLD) +
      '</svg>';
  }

  function objMedal() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M38 14h20l10 30H48z" fill="' + ACC + '" opacity=".75"/>' +
      '<path d="M82 14H62L52 44h20z" fill="' + ACCD + '" opacity=".75"/>' +
      '<circle cx="60" cy="76" r="30" fill="' + GOLD + '"/>' +
      '<circle cx="60" cy="76" r="23" fill="#fff" opacity=".28"/>' +
      '<path d="M60 58l4.6 9.6 10.4 1.5-7.5 7.3 1.8 10.4L60 81.8l-9.3 5-1.8-10.4L41.4 69l10.4-1.5z" fill="#fff"/>' +
      '<path d="M36 96c6 4 14 6 24 6s18-2 24-6" stroke="' + ACCD + '" stroke-width="3" fill="none" opacity=".3"/>' +
      sp(96, 100, .9, GOLD) +
      '</svg>';
  }

  function objCrown() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<ellipse cx="60" cy="102" rx="36" ry="6" fill="' + ACC + '" opacity=".14"/>' +
      '<path d="M20 84l6-46 26 22 8-34 8 34 26-22 6 46z" fill="' + GOLD + '"/>' +
      '<path d="M20 84h80v14a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V84z" fill="' + GOLD + '" opacity=".85"/>' +
      '<circle cx="60" cy="90" r="5" fill="' + PINK + '"/>' +
      '<circle cx="38" cy="74" r="3.4" fill="#fff" opacity=".85"/>' +
      '<circle cx="82" cy="74" r="3.4" fill="#fff" opacity=".85"/>' +
      sp(18, 26, .85) + sp(100, 30, .6, GOLD) +
      '</svg>';
  }

  function objRocket() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g transform="rotate(-8 60 60)">' +
      '<path d="M60 12c16 12 24 28 24 46 0 10-3 19-8 26H44a40 40 0 0 1-8-26c0-18 8-34 24-46z" fill="#fff" stroke="' + ACC + '" stroke-width="3.4"/>' +
      '<circle cx="60" cy="46" r="10" fill="' + ACCT + '" stroke="' + ACC + '" stroke-width="3"/>' +
      '<path d="M44 74 32 90l14-2M76 74l12 16-14-2" fill="' + ACCD + '"/>' +
      '<path d="M50 86h20l-6 10h-8z" fill="' + ACCD + '"/>' +
      '</g>' +
      '<path d="M54 98c-2 8-6 12-10 14 6 2 12-2 14-8zM66 98c2 8 6 12 10 14-6 2-12-2-14-8z" fill="' + GOLD + '" opacity=".85"/>' +
      sp(96, 30, .9, GOLD) + sp(24, 44, .6, ACC) +
      '</svg>';
  }

  function objBulb() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<circle cx="60" cy="50" r="30" fill="' + GOLD + '"/>' +
      '<circle cx="60" cy="50" r="18" fill="#fff" opacity=".3"/>' +
      '<path d="M60 34v16M52 42l8 8 8-8" stroke="' + INK + '" stroke-width="0" fill="none"/>' +
      '<path d="M46 74h28v8H46z" fill="' + ACC + '" opacity=".7"/>' +
      '<rect x="48" y="82" width="24" height="10" rx="4" fill="' + ACC + '"/>' +
      '<rect x="52" y="92" width="16" height="6" rx="3" fill="' + ACCD + '"/>' +
      '<path d="M40 50c0-11 9-20 20-20" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/>' +
      sp(26, 30, .9) + sp(94, 38, .55, GOLD) + sp(72, 18, .5, GOLD) +
      '</svg>';
  }

  /* 绿色诗卷（古诗背诵入口用）：上下绿卷轴 + 白纸上的竖排诗句 + 金色小印章，和本子/拼音卡/书堆同一套画法 */
  function objPoem() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      // 纸面
      '<rect x="30" y="28" width="60" height="66" fill="#fff"/>' +
      '<rect x="30" y="28" width="60" height="66" fill="none" stroke="' + ACC + '" stroke-width="3.5"/>' +
      // 竖排诗句：三列，每列几个小短横（像线装古诗）
      '<g stroke="' + ACC + '" stroke-width="3.4" stroke-linecap="round" opacity=".85">' +
        '<path d="M43 41v9M43 56v9M43 71v9"/>' +
        '<path d="M60 41v9M60 56v9M60 71v12"/>' +
        '<path d="M77 41v9M77 56v9"/>' +
      '</g>' +
      // 金色小印章
      '<rect x="71" y="72" width="12" height="12" rx="3" fill="' + GOLD + '"/>' +
      // 上卷轴
      '<rect x="22" y="16" width="76" height="13" rx="6.5" fill="' + ACC + '"/>' +
      '<circle cx="22" cy="22.5" r="7" fill="' + ACCD + '"/><circle cx="98" cy="22.5" r="7" fill="' + ACCD + '"/>' +
      // 下卷轴
      '<rect x="22" y="93" width="76" height="13" rx="6.5" fill="' + ACCD + '"/>' +
      '<circle cx="22" cy="99.5" r="6" fill="' + ACC + '"/><circle cx="98" cy="99.5" r="6" fill="' + ACC + '"/>' +
      sp(101, 38, .85, GOLD) +
      '</svg>';
  }
  /* 绿色拼音卡（拼音启蒙入口用）：亮绿卡片 + 白色拼音字母 ā + 后面斜靠一张深绿卡，加一点金色星光 */
  function objPinyin() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g transform="rotate(-13 47 60)">' +
        '<rect x="14" y="27" width="60" height="66" rx="13" fill="' + ACCD + '" opacity=".55"/>' +
        '<rect x="27" y="17" width="60" height="66" rx="13" fill="#fff" opacity=".9"/>' +
      '</g>' +
      '<rect x="38" y="22" width="64" height="76" rx="15" fill="' + ACC + '"/>' +
      '<path d="M90 22h1a11 11 0 0 1 11 11v54a11 11 0 0 1-11 11h-1V22Z" fill="' + ACCD + '" opacity=".3"/>' +
      '<text x="69" y="79" text-anchor="middle" font-family="MaoKenTangYuan, Nunito, sans-serif" font-size="52" font-weight="700" fill="#fff">ā</text>' +
      sp(101, 20, .85, GOLD) +
      '</svg>';
  }

  /* 绿色小喇叭（再听一遍按钮用）：圆润绿喇叭 + 两道声波 + 金色小星星，和本子/拼音卡同一套画法 */
  function objSpeaker() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M16 50a10 10 0 0 1 10-10h8l24-19a9 9 0 0 1 15 7v64a9 9 0 0 1-15 7L34 80h-8a10 10 0 0 1-10-10z" fill="' + ACC + '"/>' +
      '<path d="M34 40h24l-24 19zM34 80h24L34 61z" fill="' + ACCD + '" opacity=".25"/>' +
      '<path d="M58 21a9 9 0 0 1 15 7v64a9 9 0 0 1-15 7z" fill="' + ACCD + '" opacity=".22"/>' +
      '<rect x="24" y="47" width="7" height="26" rx="3.5" fill="#fff" opacity=".32"/>' +
      '<circle cx="44" cy="58" r="3.4" fill="#fff" opacity=".45"/>' +
      '<path d="M84 46a20 20 0 0 1 0 28" stroke="' + ACCD + '" stroke-width="6.5" stroke-linecap="round" fill="none"/>' +
      '<path d="M94 36a34 34 0 0 1 0 48" stroke="' + G + '" stroke-width="5.6" stroke-linecap="round" fill="none" opacity=".8"/>' +
      sp(101, 23, .85, GOLD) +
      '</svg>';
  }
  /* 绿色小本子（错题本入口用）：绿封面 + 白标签 + 金书签，和书堆/气泡/铅笔同一套画法 */
  function objNotebook() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="28" y="16" width="62" height="88" rx="11" fill="' + ACC + '"/>' +
      '<path d="M78 16h1a11 11 0 0 1 11 11v66a11 11 0 0 1-11 11h-1V16Z" fill="' + ACCD + '" opacity=".32"/>' +
      '<path d="M28 29a13 13 0 0 1 13-13h1v88h-1a13 13 0 0 1-13-13V29Z" fill="' + ACCD + '" opacity=".45"/>' +
      '<circle cx="37" cy="36" r="3.2" fill="#fff"/><circle cx="37" cy="54" r="3.2" fill="#fff"/>' +
      '<circle cx="37" cy="72" r="3.2" fill="#fff"/><circle cx="37" cy="90" r="3.2" fill="#fff"/>' +
      '<rect x="50" y="40" width="30" height="36" rx="6" fill="#fff"/>' +
      '<path d="M57 51h16M57 59h16M57 67h10" stroke="' + ACC + '" stroke-width="2.8" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M62 16h11v22l-5.5-5.5L62 38V16Z" fill="' + GOLD + '"/>' +
      sp(97, 86, .85, GOLD) +
      '</svg>';
  }
  function objPuzzle() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M24 24h26a9 9 0 1 1 20 0h26v26a9 9 0 1 0 0 20v26H70a9 9 0 1 1-20 0H24V70a9 9 0 1 0 0-20V24z" fill="' + ACC + '" opacity=".9"/>' +
      '<path d="M50 24a9 9 0 1 1 20 0h26v26a9 9 0 1 0 0 20v26H70a9 9 0 1 1-20 0" fill="' + ACCD + '" opacity=".28"/>' +
      '<circle cx="52" cy="52" r="4" fill="#fff" opacity=".5"/>' +
      sp(98, 100, .8, GOLD) +
      '</svg>';
  }

  function objStar3() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M36 34l5 10.6 11.4 1.6-8.2 8 1.9 11.4L36 60l-10.1 5.6 1.9-11.4-8.2-8L31 42.6z" fill="' + GOLD + '" opacity=".55" transform="rotate(-14 36 50)"/>' +
      '<path d="M84 34l5 10.6 11.4 1.6-8.2 8 1.9 11.4L84 60l-10.1 5.6 1.9-11.4-8.2-8L79 42.6z" fill="' + GOLD + '" opacity=".55" transform="rotate(14 84 50)"/>' +
      '<path d="M60 44l7.6 16 17.4 2.5-12.6 12.4 2.9 17.4L60 83.9l-15.3 8.4 2.9-17.4L35 62.5l17.4-2.5z" fill="' + GOLD + '"/>' +
      '<path d="M60 54l4.6 9.6 10.4 1.5-7.5 7.3 1.8 10.4L60 78l-9.3 5-1.8-10.4L41.4 65l10.4-1.5z" fill="#fff" opacity=".4"/>' +
      '</svg>';
  }

  function objCloud() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M32 86a20 20 0 0 1-2-40 26 26 0 0 1 49-6 19 19 0 0 1 13 46z" fill="#fff" stroke="' + ACC + '" stroke-width="3.2"/>' +
      '<path d="M44 86c6-8 14-8 20 0" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" fill="none" opacity=".4"/>' +
      '<circle cx="46" cy="66" r="3" fill="' + ACC + '" opacity=".6"/><circle cx="74" cy="66" r="3" fill="' + ACC + '" opacity=".6"/>' +
      sp(96, 34, .8, GOLD) +
      '</svg>';
  }

  function objRainbow() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M18 88a42 42 0 0 1 84 0" fill="none" stroke="' + PINK + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M27 88a33 33 0 0 1 66 0" fill="none" stroke="' + GOLD + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M36 88a24 24 0 0 1 48 0" fill="none" stroke="' + ACC + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="18" cy="92" r="8" fill="#fff" stroke="' + ACC + '" stroke-width="2.4"/>' +
      '<circle cx="102" cy="92" r="8" fill="#fff" stroke="' + ACC + '" stroke-width="2.4"/>' +
      '<path d="M10 100h16M94 100h16" stroke="' + ACC + '" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>' +
      sp(60, 30, .8) +
      '</svg>';
  }

  function objLeaf() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M60 104V56" stroke="' + GD + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M58 60C40 60 26 46 26 26c18 0 32 14 32 34z" fill="' + G + '"/>' +
      '<path d="M62 60c18 0 32-14 32-34-18 0-32 14-32 34z" fill="' + ACC + '" opacity=".65"/>' +
      '<path d="M60 88c-14 0-24-10-24-22 14 0 24 10 24 22z" fill="' + ACC + '" opacity=".35"/>' +
      sp(92, 70, .7, GOLD) +
      '</svg>';
  }

  function objBrush() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g transform="rotate(20 60 60)">' +
      '<rect x="53" y="10" width="14" height="56" rx="7" fill="' + GOLD + '"/>' +
      '<rect x="53" y="10" width="14" height="12" rx="6" fill="' + ACCD + '"/>' +
      '<path d="M53 66h14l-3 8c0 6-4 12-4 12s-4-6-4-12z" fill="' + ACCD + '"/>' +
      '<path d="M54 88c2 6 4 10 6 14 2-4 4-8 6-14z" fill="' + INK + '" opacity=".75"/>' +
      '</g>' +
      '<ellipse cx="52" cy="106" rx="10" ry="4" fill="' + ACC + '" opacity=".3"/>' +
      sp(90, 30, .85, GOLD) + sp(26, 40, .55, ACC) +
      '</svg>';
  }

  function objAbacus() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="16" y="20" width="88" height="80" rx="12" fill="#fff" stroke="' + ACC + '" stroke-width="3.4"/>' +
      '<path d="M22 44h76M22 66h76M22 88h76" stroke="' + ACCT + '" stroke-width="2.6"/>' +
      '<circle cx="36" cy="44" r="7" fill="' + ACC + '"/><circle cx="58" cy="44" r="7" fill="' + ACC + '" opacity=".45"/>' +
      '<circle cx="80" cy="44" r="7" fill="' + ACC + '" opacity=".45"/>' +
      '<circle cx="46" cy="66" r="7" fill="' + ACC + '" opacity=".45"/><circle cx="68" cy="66" r="7" fill="' + ACC + '"/>' +
      '<circle cx="36" cy="88" r="7" fill="' + ACC + '"/><circle cx="58" cy="88" r="7" fill="' + ACC + '" opacity=".45"/>' +
      sp(102, 26, .7, GOLD) +
      '</svg>';
  }

  function objDrum() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<ellipse cx="60" cy="54" rx="34" ry="13" fill="#fff" stroke="' + ACCD + '" stroke-width="3.2"/>' +
      '<path d="M26 54v20c0 7 15 13 34 13s34-6 34-13V54" fill="' + ACC + '"/>' +
      '<path d="M26 74c0 7 15 13 34 13s34-6 34-13" stroke="' + ACCD + '" stroke-width="3" fill="none"/>' +
      '<path d="M40 60v26M60 62v26M80 60v26" stroke="' + ACCD + '" stroke-width="2.4" opacity=".4"/>' +
      '<path d="M84 30l14-14M92 34l16-6" stroke="' + GOLD + '" stroke-width="4.4" stroke-linecap="round"/>' +
      '<circle cx="99" cy="15" r="5" fill="' + GOLD + '"/>' +
      sp(30, 26, .8, GOLD) +
      '</svg>';
  }

  function objShoe() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M16 78c0-10 6-16 16-16 6 0 10-2 14-7l8-9c4-4 9-3 10 3l2 12c1 5 5 8 11 9l20 3c6 1 9 5 9 10 0 6-5 9-11 9H26c-6 0-10-5-10-14z" fill="#fff" stroke="' + ACC + '" stroke-width="3.2"/>' +
      '<path d="M52 62l16 6M46 70l22 8" stroke="' + ACC + '" stroke-width="2.8" stroke-linecap="round" opacity=".5"/>' +
      '<path d="M16 92h88" stroke="' + ACCD + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="88" cy="46" r="4" fill="' + GOLD + '"/>' +
      sp(34, 40, .8, GOLD) +
      '</svg>';
  }

  function objLantern() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M60 8v10" stroke="' + ACCD + '" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="42" y="18" width="36" height="9" rx="4.5" fill="' + GOLD + '"/>' +
      '<ellipse cx="60" cy="62" rx="32" ry="34" fill="' + PINK + '"/>' +
      '<ellipse cx="60" cy="62" rx="20" ry="34" fill="#fff" opacity=".18"/>' +
      '<path d="M28 62h64" stroke="' + ACCD + '" stroke-width="2" opacity=".3"/>' +
      '<rect x="42" y="94" width="36" height="9" rx="4.5" fill="' + GOLD + '"/>' +
      '<path d="M52 104h16l-8 14z" fill="' + GOLD + '" opacity=".8"/>' +
      sp(24, 34, .75, GOLD) + sp(96, 44, .55, GOLD) +
      '</svg>';
  }

  function objBall() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<ellipse cx="60" cy="104" rx="30" ry="6" fill="' + ACC + '" opacity=".15"/>' +
      '<circle cx="60" cy="58" r="36" fill="' + GOLD + '"/>' +
      '<path d="M60 22v72M24 58h72" stroke="' + ACCD + '" stroke-width="3" opacity=".55"/>' +
      '<path d="M35 32c14 10 36 10 50 0M35 84c14-10 36-10 50 0" stroke="' + ACCD + '" stroke-width="3" fill="none" opacity=".55"/>' +
      '<circle cx="60" cy="58" r="36" fill="#fff" opacity=".12"/>' +
      sp(94, 26, .8, GOLD) +
      '</svg>';
  }

  function objRuler() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<g transform="rotate(-16 60 60)">' +
      '<rect x="14" y="42" width="92" height="36" rx="8" fill="#fff" stroke="' + ACC + '" stroke-width="3.2"/>' +
      '<path d="M26 42v12M38 42v8M50 42v12M62 42v8M74 42v12M86 42v8" stroke="' + ACC + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="98" cy="60" r="3" fill="' + ACC + '" opacity=".5"/>' +
      '</g>' +
      sp(22, 26, .75, GOLD) +
      '</svg>';
  }

  function objBookStack() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="18" y="82" width="84" height="16" rx="6" fill="' + ACCD + '"/>' +
      '<rect x="24" y="66" width="72" height="16" rx="6" fill="' + ACC + '"/>' +
      '<rect x="20" y="50" width="80" height="16" rx="6" fill="#fff" stroke="' + ACC + '" stroke-width="2.8"/>' +
      '<path d="M32 58h20M64 58h16" stroke="' + ACC + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
      '<rect x="30" y="34" width="60" height="16" rx="6" fill="' + GOLD + '"/>' +
      '<path d="M52 20v8" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" opacity=".5"/>' +
      sp(98, 26, .8, GOLD) +
      '</svg>';
  }

  function objCalendar() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect x="18" y="24" width="84" height="76" rx="12" fill="#fff" stroke="' + ACC + '" stroke-width="3.2"/>' +
      '<path d="M18 46h84" stroke="' + ACC + '" stroke-width="3.2"/>' +
      '<rect x="18" y="24" width="84" height="22" rx="12" fill="' + ACC + '" opacity=".12"/>' +
      '<path d="M40 16v14M80 16v14" stroke="' + ACCD + '" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="32" y="56" width="14" height="14" rx="4" fill="' + ACC + '" opacity=".25"/>' +
      '<rect x="53" y="56" width="14" height="14" rx="4" fill="' + ACC + '" opacity=".25"/>' +
      '<rect x="74" y="56" width="14" height="14" rx="4" fill="' + ACC + '"/>' +
      '<rect x="32" y="76" width="14" height="14" rx="4" fill="' + ACC + '" opacity=".25"/>' +
      '<rect x="53" y="76" width="14" height="14" rx="4" fill="' + GOLD + '"/>' +
      sp(98, 100, .7, GOLD) +
      '</svg>';
  }

  function objTarget() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<circle cx="56" cy="64" r="38" fill="#fff" stroke="' + ACC + '" stroke-width="3.2"/>' +
      '<circle cx="56" cy="64" r="26" fill="' + ACCT + '"/>' +
      '<circle cx="56" cy="64" r="14" fill="' + ACC + '" opacity=".45"/>' +
      '<circle cx="56" cy="64" r="5" fill="' + ACCD + '"/>' +
      '<path d="M96 20 66 50" stroke="' + GOLD + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M96 20l6-6M84 26l6 6" stroke="' + GOLD + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
      sp(26, 24, .8, GOLD) +
      '</svg>';
  }

  function objSpark() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M60 16l7 30 27 14-27 14-7 30-7-30-27-14 27-14z" fill="' + GOLD + '"/>' +
      '<path d="M60 42l4 16 14 8-14 8-4 16-4-16-14-8 14-8z" fill="#fff" opacity=".55"/>' +
      sp(96, 30, .55, GOLD) + sp(24, 96, .45, GOLD) +
      '</svg>';
  }

  function objBubble() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M20 30h80a12 12 0 0 1 12 12v34a12 12 0 0 1-12 12H58l-18 14v-14H20a12 12 0 0 1-12-12V42a12 12 0 0 1 12-12z" fill="#fff" stroke="' + ACC + '" stroke-width="3.2"/>' +
      '<path d="M30 50h60M30 66h44" stroke="' + ACC + '" stroke-width="4" stroke-linecap="round" opacity=".35"/>' +
      '<circle cx="30" cy="80" r="3.4" fill="' + ACC + '" opacity=".5"/>' +
      '<circle cx="42" cy="80" r="3.4" fill="' + ACC + '" opacity=".5"/>' +
      '<circle cx="54" cy="80" r="3.4" fill="' + ACC + '" opacity=".5"/>' +
      '</svg>';
  }

  function art(name) {
    switch (name) {
      case 'scene-home': return sceneHome();
      case 'scene-cn': return sceneCn();
      case 'scene-math': return sceneMath();
      case 'scene-en': return sceneEn();
      case 'scene-music': return sceneMusic();
      case 'scene-sport': return sceneSport();
      case 'scene-poem': return scenePoem();
      case 'obj-chest': return objChest();
      case 'obj-medal': return objMedal();
      case 'obj-crown': return objCrown();
      case 'obj-rocket': return objRocket();
      case 'obj-bulb': return objBulb();
      case 'obj-puzzle': return objPuzzle();
      case 'obj-star3': return objStar3();
      case 'obj-cloud': return objCloud();
      case 'obj-rainbow': return objRainbow();
      case 'obj-leaf': return objLeaf();
      case 'obj-brush': return objBrush();
      case 'obj-abacus': return objAbacus();
      case 'obj-drum': return objDrum();
      case 'obj-shoe': return objShoe();
      case 'obj-lantern': return objLantern();
      case 'obj-ball': return objBall();
      case 'obj-ruler': return objRuler();
      case 'obj-books': return objBookStack();
      case 'obj-calendar': return objCalendar();
      case 'obj-target': return objTarget();
      case 'obj-spark': return objSpark();
      case 'obj-bubble': return objBubble();
      case 'obj-notebook': return objNotebook();
      case 'obj-pinyin': return objPinyin();
      case 'obj-poem': return objPoem();
      case 'obj-speaker': return objSpeaker();
      case 'hero-cn': return heroCn();
      case 'hero-math': return heroMath();
      case 'hero-en': return heroEn();
      case 'hero-talk': return heroTalk();
      case 'hero-music': return heroMusic();
      case 'hero-sport': return heroSport();
      case 'hero-poem': return heroPoem();
      case 'mascot': return mascot();
      default: return ico(name);
    }
  }

  /* ---------- 奖励用：三颗星 ---------- */
  function stars(n) {
    var out = '<div class="di-done-stars">';
    for (var i = 0; i < 3; i++) {
      out += '<span class="s' + (i < n ? ' lit' : '') + '">' + ico('star') + '</span>';
    }
    return out + '</div>';
  }

  /* ---------- 注入 ---------- */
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
