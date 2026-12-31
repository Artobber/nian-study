/* ============================================================
   汉字启蒙 · 104 个单元的统一绿色系图标（2026-12-31）
   用法：window.UNIT_ICON.svg('u12') → 返回一个 24×24 的 inline SVG 字符串。
   画法：同 illu.js 的 obj-* 一套语言——粗线条、圆头圆角、实心小点，
   颜色用 currentColor，自动跟随 .unit .ico 的绿色。
   ============================================================ */
(function () {
  'use strict';

  function W(inner) {
    return '<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + inner + '</g>';
  }

  var G = {
    /* 数字 */
    num123: '<text x="12" y="16.6" text-anchor="middle" font-family="Nunito,Arial Rounded MT Bold,Arial,sans-serif" font-size="12" font-weight="800" fill="currentColor">123</text>',
    /* 说话常用的字：气泡 */
    bubble: W('<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h10a2.5 2.5 0 0 1 2.5 2.5v6.5A2.5 2.5 0 0 1 17 14.5h-6.6l-4 3.6v-3.6A2.5 2.5 0 0 1 4.5 12z"/><circle cx="9" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="12.5" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="16" cy="9" r="1.1" fill="currentColor" stroke="none"/>'),
    /* 写字 / 文具：铅笔 */
    pencil: W('<path d="M4 20l1.1-4.4L16.6 4a2.1 2.1 0 0 1 3 0l.4.4a2.1 2.1 0 0 1 0 3L8.4 18.9z"/><path d="M14.6 6l3.4 3.4"/>'),
    /* 拼图 */
    puzzle: W('<path d="M4 20V7h4.5a2.2 2.2 0 1 1 4.4 0H20v4.5a2.2 2.2 0 1 1 0 4.4V20z"/>'),
    /* 星星 */
    star: '<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.4l5.9-.8z" fill="currentColor" stroke="none"/>',
    /* 图钉 */
    pin: W('<path d="M12 21.2s6.6-6 6.6-11A6.6 6.6 0 0 0 5.4 10.2c0 5 6.6 11 6.6 11z"/><circle cx="12" cy="10" r="2.4"/>'),
    /* 一个人 */
    person: W('<circle cx="12" cy="7.6" r="3.4"/><path d="M5 20.4c.8-4 3.6-6.1 7-6.1s6.2 2.1 7 6.1"/>'),
    /* 家人：两个大人 */
    family: W('<circle cx="7.4" cy="7.8" r="2.8"/><circle cx="16.6" cy="7.8" r="2.8"/><path d="M2.6 20c.5-3.6 2.4-5.6 4.8-5.6s4.3 2 4.8 5.6M11.8 20c.5-3.6 2.4-5.6 4.8-5.6s4.3 2 4.8 5.6"/>'),
    /* 天地：日出 */
    sun: W('<path d="M6 17.4h12"/><path d="M8.2 17.4a3.8 3.8 0 0 1 7.6 0"/><path d="M12 5.4v2.2M5.7 8.2l1.6 1.6M18.3 8.2l-1.6 1.6"/><path d="M3.5 20.5h17"/>'),
    /* 天气：云 */
    cloud: W('<path d="M7 18h10.2a3.9 3.9 0 0 0 .5-7.8 5.6 5.6 0 0 0-10.8-1A4 4 0 0 0 7 18z"/>'),
    /* 动物：爪印 */
    paw: W('<circle cx="5.4" cy="11.2" r="1.8"/><circle cx="9.2" cy="7.2" r="1.9"/><circle cx="14.8" cy="7.2" r="1.9"/><circle cx="18.6" cy="11.2" r="1.8"/><path d="M12 11.2c-3.4 0-6.2 2.6-6.2 5 0 1.6 1.2 2.6 2.8 2.3 1.2-.2 2.3-.9 3.4-.9s2.2.7 3.4.9c1.6.3 2.8-.7 2.8-2.3 0-2.4-2.8-5-6.2-5z"/>'),
    /* 多少：天平 */
    scale: W('<path d="M12 4v16M7.5 20.5h9M5 7.5h14"/><path d="M5 7.5L2.3 13a3 3 0 0 0 5.4 0zM19 7.5L16.3 13a3 3 0 0 0 5.4 0z"/>'),
    /* 动作：跑 */
    run: W('<circle cx="14.5" cy="5.2" r="2.2"/><path d="M13.6 8.2l-2.8 4.6 3.6 2.2-1 5M10.8 12.8l-4.6 1.2M14.4 15l3.6 2.4M11.5 9l4 2.2 2.5-1.8"/>'),
    /* 颜色：调色盘 */
    palette: W('<circle cx="9" cy="9" r="5.2"/><circle cx="15" cy="9" r="5.2"/><circle cx="12" cy="15" r="5.2"/>'),
    /* 你我他 / 社交：两个气泡 */
    chat: W('<path d="M3.5 6.2A2.2 2.2 0 0 1 5.7 4h8.1a2.2 2.2 0 0 1 2.2 2.2v4.6a2.2 2.2 0 0 1-2.2 2.2H9l-3.2 2.8v-2.8a2.2 2.2 0 0 1-2.3-2.2z"/><path d="M16.6 9.2h1.7a2.2 2.2 0 0 1 2.2 2.2v4.4a2.2 2.2 0 0 1-2.2 2.2v2.6l-3-2.6h-3.8a2.2 2.2 0 0 1-2.1-1.6"/>'),
    /* 植物：小芽 */
    sprout: W('<path d="M12 21v-8.5"/><path d="M12 12.5c0-4-2.8-6.8-7.8-6.8 0 4.4 2.8 6.8 7.8 6.8zM12 12.5c0-3.4 2.5-5.8 6.8-5.8 0 3.8-2.7 5.8-6.8 5.8z"/>'),
    /* 家居：沙发 */
    sofa: W('<path d="M5 11.5V8.6A2.1 2.1 0 0 1 7.1 6.5h9.8A2.1 2.1 0 0 1 19 8.6v2.9"/><path d="M3.6 11.8a2 2 0 0 1 3.5 1.2v1.7h9.8V13a2 2 0 0 1 3.5-1.2v5.3a1.6 1.6 0 0 1-1.6 1.6H5.2a1.6 1.6 0 0 1-1.6-1.6z"/><path d="M6 19.2v1.3M18 19.2v1.3"/>'),
    /* 时间：钟 */
    clock: W('<circle cx="12" cy="12" r="8.4"/><path d="M12 7.2V12l3.2 1.9"/>'),
    /* 心 */
    heart: '<path d="M12 20.2s-7.6-4.6-7.6-10.1A4.4 4.4 0 0 1 12 7.1a4.4 4.4 0 0 1 7.6 3c0 5.5-7.6 10.1-7.6 10.1z" fill="currentColor" stroke="none"/>',
    /* 学校 */
    school: W('<path d="M3 20.5h18"/><path d="M5 20.5V10.4L12 5.6l7 4.8v10.1"/><path d="M10 20.5v-4.6h4v4.6"/><path d="M12 5.6V3"/><path d="M12 2.8l3 .8-3 .9"/>'),
    /* 食物：一碗热饭 */
    bowl: W('<path d="M4 11.5h16a8 8 0 0 1-16 0z"/><path d="M9 8c0-1.1.9-1.5.9-2.6M12 8c0-1.1.9-1.5.9-2.6M15 8c0-1.1.9-1.5.9-2.6"/>'),
    /* 衣物：T 恤 */
    shirt: W('<path d="M8.6 4.2L4 6.9l1.9 3.3 2.4-1.3v10.9h7.4V8.9l2.4 1.3L20 6.9l-4.6-2.7a3.4 3.4 0 0 1-6.8 0z"/>'),
    /* 数量：算盘 */
    abacus: W('<rect x="4" y="4.2" width="16" height="15.6" rx="2.4"/><path d="M4 9.4h16M4 14.6h16"/><circle cx="8.2" cy="6.8" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.8" cy="17.2" r="1.3" fill="currentColor" stroke="none"/>'),
    /* 方位：指南针 */
    compass: W('<circle cx="12" cy="12" r="8.4"/><path d="M15.3 8.7l-2 4.6-4.6 2 2-4.6z" fill="currentColor" stroke="none"/>'),
    /* 家务：扫帚 */
    broom: W('<path d="M13.2 3.5l-3 7.2"/><path d="M8.6 9.5l5.4 2.6-1 2.2c-1.5 3.2-4.9 4.8-8.2 3.7-.4-3.5.8-6 3.1-7.9z"/><path d="M10.3 13.2l2.9 1.4"/>'),
    /* 交通：小汽车 */
    car: W('<path d="M4.6 11.4l1.7-4A2 2 0 0 1 8.2 6h7.6a2 2 0 0 1 1.9 1.4l1.7 4"/><rect x="3" y="11.2" width="18" height="5" rx="1.8"/><circle cx="7.5" cy="17.8" r="1.9"/><circle cx="16.5" cy="17.8" r="1.9"/><path d="M6.5 13.7h11"/>'),
    /* 形状：方圆三角 */
    shapes: W('<path d="M7.6 3.4l4.2 6.8H3.4z"/><rect x="3.4" y="12.6" width="7.6" height="7.6" rx="1.6"/><circle cx="16.6" cy="14.8" r="4.2"/>'),
    /* 难过脸 */
    sad: W('<circle cx="12" cy="12" r="8.4"/><circle cx="9" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.15" fill="currentColor" stroke="none"/><path d="M8.4 16.6c1-1.5 2.2-2.2 3.6-2.2s2.6.7 3.6 2.2"/>'),
    /* 玩具：积木 */
    blocks: W('<rect x="3.5" y="13.2" width="8" height="7" rx="1.5"/><rect x="12.5" y="13.2" width="8" height="7" rx="1.5"/><rect x="8" y="5.6" width="8" height="7" rx="1.5"/>'),
    /* 时刻：小闹钟 */
    alarm: W('<circle cx="12" cy="13.2" r="6.8"/><path d="M12 9.6v3.9l2.5 1.5"/><path d="M5.5 4.6L3 7M18.5 4.6L21 7"/><path d="M4.2 19.8l1.6-1.7M19.8 19.8l-1.6-1.7"/>'),
    /* 文具：蜡笔 */
    pen: W('<path d="M12 3.2l3.4 4.2-1 2H9.6l-1-2z"/><path d="M9.6 9.4h4.8v9.4a2.4 2.4 0 0 1-4.8 0z"/><path d="M9.6 12.4h4.8M11 17.5h2"/>'),
    /* 山水 */
    mountain: W('<path d="M2.6 18.2l6-10.1 4 6 2.5-3.4 6.3 7.5z"/><path d="M2.5 20.8c1.6-1 3.2-1 4.8 0s3.2 1 4.8 0 3.2-1 4.8 0 3.2 1 4.6 0"/>'),
    /* 手 */
    hand: W('<path d="M8.6 12.2V6a1.4 1.4 0 0 1 2.8 0v5V4.9a1.4 1.4 0 0 1 2.8 0V11V5.9a1.4 1.4 0 0 1 2.8 0v6.3c0 4.4-2.5 8-6.2 8-3.2 0-5.6-2-6.4-4.9l-1-3.4a1.4 1.4 0 0 1 2.6-1z"/>'),
    /* 相反方向的双箭头 */
    arrowLR: W('<path d="M4 9.2h15.4"/><path d="M16 5.8l3.4 3.4-3.4 3.4"/><path d="M20 14.8H4.6"/><path d="M8 11.4l-3.4 3.4L8 18.2"/>'),
    /* 尺子 */
    ruler: W('<path d="M3.4 15.4L15.4 3.4l5.2 5.2-12 12z"/><path d="M7 12l1.6 1.6M10.2 8.8l1.6 1.6M13.4 5.6L15 7.2"/>'),
    /* 小脚丫 */
    foot: W('<path d="M4 16.8h12.6a3.4 3.4 0 0 0 3.4-3.4v-1.8h-4.6L11.8 6H6v6.6l-2 2.2z"/><path d="M4 19.6h16"/>'),
    /* 笑脸 */
    face: W('<circle cx="12" cy="12" r="8.4"/><circle cx="9" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.15" fill="currentColor" stroke="none"/><path d="M8.4 14.2c1 1.5 2.2 2.2 3.6 2.2s2.6-.7 3.6-2.2"/>'),
    /* 亲戚：一家三代的小树 */
    tree3: W('<circle cx="12" cy="5.2" r="2.2"/><circle cx="6" cy="18.6" r="2.2"/><circle cx="18" cy="18.6" r="2.2"/><path d="M12 7.6v3.6M12 11.2H6v5.2M12 11.2h6v5.2"/>'),
    /* 天气景象：云和太阳 */
    cloudSun: W('<path d="M8.5 17.5h8.2a3.4 3.4 0 0 0 .4-6.8 4.8 4.8 0 0 0-9.2-.8 3.5 3.5 0 0 0 .6 7.6z"/><circle cx="17.4" cy="6.4" r="2.6"/><path d="M17.4 2v1M21.6 6.4h-1M20.4 3.4l-.7.7M20.4 9.4l-.7-.7"/>'),
    /* 火 */
    flame: W('<path d="M12 3c1 3.4 5.4 5.6 5.4 10.4a5.4 5.4 0 0 1-10.8 0c0-2 1-3.3 2-4.4.3 1.6 1.2 2.3 1.8 2.6C10 8 10.5 5 12 3z"/>'),
    /* 叶子（树木花草） */
    leaf: W('<path d="M4.6 19.4c0-8 5-13.4 14.8-14.8-.4 9.4-5.4 14.8-14.8 14.8z"/><path d="M4.6 19.4l8.4-8.4"/>'),
    /* 花 */
    flower: W('<circle cx="12" cy="6.2" r="2.5"/><circle cx="17.6" cy="10.3" r="2.5"/><circle cx="15.5" cy="16.9" r="2.5"/><circle cx="8.5" cy="16.9" r="2.5"/><circle cx="6.4" cy="10.3" r="2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>'),
    /* 老虎 */
    tiger: W('<path d="M5.2 6.2l2 2.4M18.8 6.2l-2 2.4"/><circle cx="12" cy="12.6" r="7.8"/><path d="M12 4.8v1.8M4.2 12.6h1.8M19.8 12.6h-1.8"/><circle cx="9.2" cy="11.4" r="1.15" fill="currentColor" stroke="none"/><circle cx="14.8" cy="11.4" r="1.15" fill="currentColor" stroke="none"/><path d="M10.2 15.4c.6.6 1.2.9 1.8.9s1.2-.3 1.8-.9M12 13.4v1"/>'),
    /* 母鸡 */
    hen: W('<circle cx="11" cy="13.4" r="6.4"/><path d="M9 7.4l1.2-1.9 1.1 1.5 1.4-1.1 1 1.6M17.2 12.6l3.4 1.4-3.4 1.6"/><circle cx="12.8" cy="11.8" r="1.05" fill="currentColor" stroke="none"/><path d="M8.2 19.6v2M13.2 19.6v2M11.4 13.8c.6.6 1.2.9 1.8.9"/>'),
    /* 小鸟 */
    bird: W('<circle cx="11.2" cy="12.6" r="4.4"/><circle cx="15.2" cy="9" r="2.5"/><path d="M17.6 9l2.6.8-2.6 1.2"/><circle cx="16" cy="8.6" r=".85" fill="currentColor" stroke="none"/><path d="M7.4 13.6L3.4 11.8l1.4 4.4 3-1.2"/><path d="M10.4 16.9v3.2M13.4 16.7v3.4M9.2 20.1h2.4M12.2 20.1h2.4"/>'),
    /* 鱼 */
    fish: W('<path d="M3 12c3-4.2 8-5.6 12.4-3.4L20 5v14l-4.6-3.6C11 17.6 6 16.2 3 12z"/><circle cx="8.4" cy="11.2" r="1" fill="currentColor" stroke="none"/>'),
    /* 小瓢虫 */
    bug: W('<circle cx="12" cy="13" r="7"/><path d="M12 6v14M5 9l1.6 1M19 9l-1.6 1M5 17l1.6-1M19 17l-1.6-1"/><circle cx="8.6" cy="10.4" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.4" cy="10.4" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.8" cy="15.6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.2" cy="15.6" r="1.3" fill="currentColor" stroke="none"/>'),
    /* 胡萝卜 */
    carrot: W('<path d="M19.8 4.2c-6.6.4-11.6 3.8-14 11.8L3.6 20.4l4.4-2.2c8-2.4 11.4-7.4 11.8-14z"/><path d="M13.6 5.4c1-1.6 3-2.2 5-1.6M15.4 7c1.4-1 3.4-1 4.8 0"/><path d="M8.4 12.4l2 2M11 9.4l2 2"/>'),
    /* 苹果 */
    apple: W('<path d="M12 7.2c-2-2-6-1.6-7.2 1.7-1.4 3.6 1.1 10.6 4.6 11.4 1 .2 1.7-.5 2.6-.5s1.6.7 2.6.5c3.5-.8 6-7.8 4.6-11.4C18 5.6 14 5.2 12 7.2z"/><path d="M12 7.2c0-2 .7-3.4 2.1-4.4"/>'),
    /* 锅 */
    pot: W('<path d="M4.2 10.4h15.6v5.2a4.6 4.6 0 0 1-4.6 4.6H8.8a4.6 4.6 0 0 1-4.6-4.6z"/><path d="M2.4 10.4h19.2"/><path d="M9 6.8c0-1 .9-1.4.9-2.5M15 6.8c0-1 .9-1.4.9-2.5"/>'),
    /* 味道：吐舌头 */
    tongue: W('<circle cx="12" cy="12" r="8.4"/><circle cx="9" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.15" fill="currentColor" stroke="none"/><path d="M8.4 13.8c1 1.2 2.2 1.8 3.6 1.8s2.6-.6 3.6-1.8"/><path d="M10.4 16.4c0 2.2.7 3.6 1.6 3.6s1.6-1.4 1.6-3.6"/>'),
    /* 平底锅 */
    pan: W('<circle cx="10" cy="13" r="6.4"/><circle cx="10" cy="13" r="3.4"/><path d="M14.8 8.2l5.6-4M18.4 5.2l1.8 1.9"/>'),
    /* 插头 */
    plug: W('<path d="M9 3.2v4M15 3.2v4"/><path d="M7 7.2h10v3.2a5 5 0 0 1-10 0z"/><path d="M12 15.4v3a2.3 2.3 0 0 0 4.6 0V18"/>'),
    /* 线轴 */
    spool: W('<rect x="6" y="5.4" width="12" height="13.2" rx="2.4"/><path d="M4 5.4h16M4 18.6h16"/><path d="M8.6 9.2h6.8M8.6 12h6.8M8.6 14.8h4.4"/>'),
    /* 彩虹 */
    rainbow: W('<path d="M3 18a9 9 0 0 1 18 0"/><path d="M6.4 18a5.6 5.6 0 0 1 11.2 0"/><path d="M9.8 18a2.2 2.2 0 0 1 4.4 0"/>'),
    /* 剪刀 */
    scissors: W('<circle cx="6.4" cy="6.6" r="2.5"/><circle cx="6.4" cy="17.4" r="2.5"/><path d="M8.5 8.3L20 19.2M8.5 15.7L20 4.8"/>'),
    /* 音符 */
    note: W('<path d="M9 17.6V5.6l10-2.1V15"/><circle cx="6.5" cy="17.6" r="2.6" fill="currentColor" stroke="none"/><circle cx="16.5" cy="15" r="2.6" fill="currentColor" stroke="none"/>'),
    /* 足球 */
    ball: W('<circle cx="12" cy="12" r="8.4"/><path d="M12 7.2l3.4 2.4-1.3 3.9h-4.2L8.6 9.6z" fill="currentColor" stroke="none"/><path d="M12 7.2V3.7M15.4 9.6l3.4-1.3M14.1 13.5l2.1 3M9.9 13.5l-2.1 3M8.6 9.6L5.2 8.3"/>'),
    /* 医院：十字 */
    hospital: W('<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.2"/><path d="M12 8.2v7.6M8.2 12h7.6"/>'),
    /* 体温计 */
    thermometer: W('<path d="M14 14.6V6.2a2 2 0 0 0-4 0v8.4a4.2 4.2 0 1 0 4 0z"/><path d="M12 10v6.6"/><circle cx="12" cy="17.4" r="1.7" fill="currentColor" stroke="none"/>'),
    /* 购物车 */
    cart: W('<path d="M2.8 3.8h2.6l2.1 11.2h10.9l2-8.2H6.2"/><circle cx="9.6" cy="19" r="1.7"/><circle cx="17" cy="19" r="1.7"/>'),
    /* 房子 */
    house: W('<path d="M3.4 11.6L12 4.2l8.6 7.4"/><path d="M5.4 10.2v10.2h13.2V10.2"/><path d="M9.8 20.4v-5.6h4.4v5.6"/>'),
    /* 麦穗 */
    wheat: W('<path d="M12 21V9"/><path d="M12 9c-3 0-4.8-1.9-4.8-4.8C10.2 4.2 12 6 12 9zM12 9c3 0 4.8-1.9 4.8-4.8C13.8 4.2 12 6 12 9zM12 14.6c-3 0-4.8-1.9-4.8-4.8 3 0 4.8 1.8 4.8 4.8zM12 14.6c3 0 4.8-1.9 4.8-4.8-3 0-4.8 1.8-4.8 4.8z"/>'),
    /* 地球 */
    globe: W('<circle cx="12" cy="12" r="8.4"/><ellipse cx="12" cy="12" rx="3.8" ry="8.4"/><path d="M3.6 12h16.8"/>'),
    /* 四向箭头 */
    arrows4: W('<path d="M12 4.2v15.6M4.2 12h15.6"/><path d="M12 4.2l-2 2M12 4.2l2 2M12 19.8l-2-2M12 19.8l2-2M4.2 12l2-2M4.2 12l2 2M19.8 12l-2-2M19.8 12l-2 2"/>'),
    /* 动手的手势（带动感短线） */
    handMove: W('<path d="M8.8 12.4V6.2a1.4 1.4 0 0 1 2.8 0v5V5a1.4 1.4 0 0 1 2.8 0v6.2V6a1.4 1.4 0 0 1 2.8 0v6.4c0 4.3-2.4 7.9-6 7.9-3.1 0-5.4-2-6.2-4.8l-1-3.3a1.4 1.4 0 0 1 2.5-1z"/><path d="M3 8.6l1.5 1M2.8 5.4l1.4 1M2.8 12h1.4"/>'),
    /* 扳手 */
    wrench: W('<path d="M14.8 6.6a3.9 3.9 0 0 0-5.2 5.1l-5.8 5.8a1.9 1.9 0 0 0 2.7 2.7l5.8-5.8a3.9 3.9 0 0 0 5.1-5.2l-2.4 2.4-2.1-2.1z"/>'),
    /* 喇叭 */
    mega: W('<path d="M3.6 10v4h3l7.2 4.2V5.8L6.6 10z"/><path d="M16.8 9.2a4 4 0 0 1 0 5.6M19.4 6.8a7.5 7.5 0 0 1 0 10.4"/>'),
    /* 铃铛 */
    bell: W('<path d="M6 16.4c1.3-1.4 1.6-3.2 1.6-5.2a4.4 4.4 0 0 1 8.8 0c0 2 .3 3.8 1.6 5.2z"/><path d="M4.4 16.4h15.2"/><path d="M9.8 19.2a2.2 2.2 0 0 0 4.4 0"/><path d="M12 4.6V3"/>'),
    /* 大笑脸 */
    smiley: W('<circle cx="12" cy="12" r="8.4"/><circle cx="9" cy="10" r="1.15" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.15" fill="currentColor" stroke="none"/><path d="M8.2 14c1 1.6 2.3 2.4 3.8 2.4s2.8-.8 3.8-2.4"/>'),
    /* 奖章 */
    medal: W('<circle cx="12" cy="14.6" r="5.4"/><path d="M12 12.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor" stroke="none"/><path d="M8.6 9.6L6.2 3.6h3.8l2 5.2M15.4 9.6l2.4-6h-3.8l-2 5.2"/>'),
    /* 沙漏 */
    hourglass: W('<path d="M6.2 3.6h11.6M6.2 20.4h11.6"/><path d="M7.4 3.6c0 3.8 2 5.4 4.6 7.4 2.6-2 4.6-3.6 4.6-7.4M7.4 20.4c0-3.8 2-5.4 4.6-7.4 2.6 2 4.6 3.6 4.6 7.4"/><path d="M12 14.4l3.4 4H8.6z" fill="currentColor" stroke="none"/>'),
    /* 九宫格点数 */
    dots: W('<rect x="4.2" y="4.2" width="15.6" height="15.6" rx="3.2"/><g fill="currentColor" stroke="none"><circle cx="8.4" cy="8.4" r="1.25"/><circle cx="12" cy="8.4" r="1.25"/><circle cx="15.6" cy="8.4" r="1.25"/><circle cx="8.4" cy="12" r="1.25"/><circle cx="12" cy="12" r="1.25"/><circle cx="15.6" cy="12" r="1.25"/><circle cx="8.4" cy="15.6" r="1.25"/><circle cx="12" cy="15.6" r="1.25"/><circle cx="15.6" cy="15.6" r="1.25"/></g>'),
    /* 礼物盒 */
    gift: W('<rect x="4" y="9.2" width="16" height="11" rx="2.2"/><path d="M12 9.2v11M4 13.6h16"/><path d="M12 9.2c-1.4-2.5-4.4-3.1-5.2-1.7-.9 1.6 1.9 1.7 5.2 1.7zm0 0c1.4-2.5 4.4-3.1 5.2-1.7.9 1.6-1.9 1.7-5.2 1.7z"/>'),
    /* 床 */
    bed: W('<path d="M3 20v-8.6M3 13.6h18V20"/><path d="M21 20v-4.6a3 3 0 0 0-3-3h-7.4v1.6"/><circle cx="7.2" cy="10.7" r="2.2"/>'),
    /* 牙刷 */
    brush: W('<g transform="rotate(-35 12 12)"><rect x="9" y="2.8" width="6" height="9" rx="1.6"/><path d="M9 5.4h6M9 7.8h6M12 11.8v9"/></g>'),
    /* 红绿灯 */
    traffic: W('<rect x="7" y="3" width="10" height="18" rx="4.4"/><circle cx="12" cy="8" r="2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="16" r="2"/>'),
    /* 公文包 */
    briefcase: W('<rect x="3.4" y="7.4" width="17.2" height="12.2" rx="2.8"/><path d="M9 7.4V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.4"/><path d="M3.4 13.2h17.2"/>'),
    /* 加减号 */
    plusminus: W('<path d="M12 4v8M8 8h8"/><path d="M7.5 17.6h9"/>'),
    /* 对和错 */
    checkx: W('<path d="M3.2 12.6l4.2 4.2 7-8.8"/><path d="M13.6 13.8l6 6M19.6 13.8l-6 6"/>'),
    /* 问号 */
    qmark: W('<path d="M8.4 8.6a3.7 3.7 0 1 1 5.8 3.1c-1.4 1-2.2 1.8-2.2 3.6"/><circle cx="12" cy="19" r="1.35" fill="currentColor" stroke="none"/>'),
    /* 链环 */
    chain: W('<g transform="rotate(-45 12 12)"><rect x="2.8" y="8.4" width="10.2" height="7.2" rx="3.6"/><rect x="10.8" y="8.4" width="10.4" height="7.2" rx="3.6"/></g>'),
    /* 小旗 */
    flag: W('<path d="M5 21V3.6"/><path d="M5 4.4h13.4l-2.6 4 2.6 4H5"/>'),
    /* 锤子 */
    hammer: W('<path d="M13.8 3.8l6.4 6.4-2.6 2.6-6.4-6.4z"/><path d="M12 8.6L4 16.6a1.9 1.9 0 0 0 2.7 2.7l8-8"/>'),
    /* 大树 */
    tree: W('<path d="M12 3.2l5.8 7.6h-3.2l4 6.2H5.4l4-6.2H6.2z"/><path d="M12 17v4.4"/>'),
    /* 砖墙 */
    brick: W('<g stroke-width="1.7"><rect x="3" y="4.2" width="9" height="4.6" rx="1.2"/><rect x="13.4" y="4.2" width="7.6" height="4.6" rx="1.2"/><rect x="3" y="9.7" width="4.8" height="4.6" rx="1.2"/><rect x="9.2" y="9.7" width="11.8" height="4.6" rx="1.2"/><rect x="3" y="15.2" width="9" height="4.6" rx="1.2"/><rect x="13.4" y="15.2" width="7.6" height="4.6" rx="1.2"/></g>'),
    /* 走路的人 */
    walk: W('<circle cx="13" cy="5" r="2.1"/><path d="M12.6 7.8l-2.6 4.6 3.6 2.2-1.2 5.2M10 12.4l-4.4 1.4M13.6 14.6l3.6 2.4M11 9.2l3.6 1.8 2.6-1.6"/>'),
    /* 杯子 */
    cup: W('<path d="M4.8 8.2h11v7a4.2 4.2 0 0 1-4.2 4.2H9a4.2 4.2 0 0 1-4.2-4.2z"/><path d="M15.8 10.2h2.2a2.6 2.6 0 0 1 0 5.2h-2.2"/><path d="M8.4 4v2M12.2 4v2"/>'),
    /* 方块积木 */
    cube: W('<path d="M12 3.2l8 4.4v8.8l-8 4.4-8-4.4V7.6z"/><path d="M4 7.6l8 4.4 8-4.4M12 12v8.8"/>'),
    /* 眼睛 */
    eye: W('<path d="M2.6 12S6.2 5.6 12 5.6 21.4 12 21.4 12 17.8 18.4 12 18.4 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="3"/>'),
    /* 雨 */
    rain: W('<path d="M7.2 14.2h9.6a3.8 3.8 0 0 0 .5-7.6 5.4 5.4 0 0 0-10.4-1 3.9 3.9 0 0 0 .3 8.6z"/><path d="M8.6 17.2l-1 3.2M13 17.2l-1 3.2M17.2 17.2l-1 3.2"/>'),
    /* 点赞 */
    thumb: W('<path d="M7.6 10.4v10H5.2a1.6 1.6 0 0 1-1.6-1.6v-6.8a1.6 1.6 0 0 1 1.6-1.6z"/><path d="M7.6 10.4l3.2-6.2a1.8 1.8 0 0 1 3.4 1.1l-.7 3.2h4.2a1.8 1.8 0 0 1 1.8 2.2l-1.3 6.4a2.4 2.4 0 0 1-2.3 1.9H7.6"/>'),
    /* 心 + 心跳线 */
    heartPulse: W('<path d="M12 20s-7.4-4.6-7.4-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.4 3c0 5.4-7.4 10-7.4 10z"/><path d="M6.2 12.2h3l1.5-2.6 2 4.6 1.4-2h3.5"/>'),
    /* 灯泡 */
    bulb: W('<path d="M9 17.4a6.4 6.4 0 1 1 6 0v1.6H9z"/><path d="M9.6 21.4h4.8"/><path d="M10.4 14.4l1.6-2 1.6 2"/>'),
    /* 日历 */
    calendar: W('<rect x="3.4" y="5" width="17.2" height="15.4" rx="3"/><path d="M3.4 10h17.2M8.2 3v4M15.8 3v4"/><g fill="currentColor" stroke="none"><circle cx="8.4" cy="14" r="1.15"/><circle cx="12" cy="14" r="1.15"/><circle cx="15.6" cy="14" r="1.15"/></g>'),
    /* 谷仓 */
    barn: W('<path d="M3 20.4V11l9-6.2 9 6.2v9.4z"/><path d="M3 11h18"/><path d="M8.2 20.4v-5h7.6v5"/><path d="M8.2 15.4l3 2.6M15.8 15.4l-3 2.6"/>'),
    /* 炒锅 */
    wok: W('<path d="M3.2 12.6a8.8 4.6 0 0 0 17.6 0z"/><path d="M20.8 12.6l1.4-2.6"/><path d="M8.6 8.8c0-1 .8-1.4.8-2.4M12 8.8c0-1 .8-1.4.8-2.4M15.4 8.8c0-1 .8-1.4.8-2.4"/>'),
    /* 行李箱 */
    suitcase: W('<rect x="4" y="8.2" width="16" height="11.6" rx="2.6"/><path d="M9 8.2V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2.2"/><path d="M8.6 12v4.2M15.4 12v4.2"/>'),
    /* 打开的书 */
    book: W('<path d="M12 6.6C10 5 6.8 4.6 3.6 5.2v13c3.2-.6 6.4-.2 8.4 1.4 2-1.6 5.2-2 8.4-1.4v-13C17.2 4.6 14 5 12 6.6z"/><path d="M12 6.6v13"/>'),
    /* 台阶 + 向上箭头 */
    stairs: W('<path d="M3.4 20h4.6v-4.4h4.4v-4.4h4.4V6.8h3.8"/><path d="M17 4l3.6 3-3.6 3"/>')
  };

  /* 104 个单元 → 图标 */
  var MAP = {
    u1: 'num123', u2: 'bubble', u3: 'pencil', u4: 'puzzle', u5: 'star', u6: 'pin',
    u7: 'person', u8: 'family', u9: 'sun', u10: 'cloud', u11: 'paw', u12: 'scale',
    u13: 'run', u14: 'palette', u15: 'chat', u16: 'sprout', u17: 'sofa', u18: 'clock',
    u19: 'heart', u20: 'school', u21: 'bowl', u22: 'shirt', u23: 'abacus', u24: 'compass',
    u25: 'broom', u26: 'car', u27: 'shapes', u28: 'sad', u29: 'blocks', u30: 'alarm',
    u31: 'pen', u32: 'mountain', u33: 'hand', u34: 'arrowLR', u35: 'chat', u36: 'ruler',
    u37: 'foot', u38: 'face', u39: 'tree3', u40: 'cloudSun', u41: 'flame', u42: 'leaf',
    u43: 'tiger', u44: 'hen', u45: 'bird', u46: 'fish', u47: 'bug', u48: 'carrot',
    u49: 'apple', u50: 'pot', u51: 'tongue', u52: 'pan', u53: 'plug', u54: 'spool',
    u55: 'rainbow', u56: 'school', u57: 'scissors', u58: 'note', u59: 'ball', u60: 'hospital',
    u61: 'thermometer', u62: 'cart', u63: 'house', u64: 'wheat', u65: 'mountain', u66: 'globe',
    u67: 'arrowLR', u68: 'handMove', u69: 'wrench', u70: 'mega', u71: 'bell', u72: 'smiley',
    u73: 'medal', u74: 'hourglass', u75: 'dots', u76: 'gift', u77: 'bed', u78: 'brush',
    u79: 'traffic', u80: 'briefcase', u81: 'plusminus', u82: 'checkx', u83: 'qmark', u84: 'chain',
    u85: 'flag', u86: 'broom', u87: 'hammer', u88: 'flower', u89: 'tree', u90: 'brick',
    u91: 'walk', u92: 'cup', u93: 'cube', u94: 'eye', u95: 'rain', u96: 'thumb',
    u97: 'heartPulse', u98: 'bulb', u99: 'calendar', u100: 'barn', u101: 'wok', u102: 'suitcase',
    u103: 'book', u104: 'stairs'
  };

  function svg(id) {
    var key = MAP[id];
    var inner = key && G[key];
    if (!inner) inner = G.star;
    return '<svg viewBox="0 0 24 24" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' + inner + '</svg>';
  }

  window.UNIT_ICON = { svg: svg, map: MAP, glyphs: G };
})();
