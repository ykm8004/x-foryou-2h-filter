// ==UserScript==
// @name         X 为你推荐：只看2小时内
// @namespace    nil7b0
// @version      1.0.1
// @description  在 X 网页版主页时间线（为你推荐 / 正在关注）里隐藏超过 N 小时的推文，默认 2 小时，右下角按钮可开关
// @author       nil7b0
// @match        https://x.com/*
// @match        https://twitter.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  // ===== 改这里：时间窗口（小时），想看 1 小时内就改成 1 =====
  var MAX_AGE_HOURS = 2;
  // ============================================================

  var enabled = true;

  // 调试标记：脚本跑起来后，控制台会出现这行；控制台输入 window.__xf2h 也能看到它
  console.log('[xf2h] 脚本已加载，当前页面：' + location.pathname);
  window.__xf2h = { version: '1.0.1', isEnabled: function () { return enabled; } };

  function maxAgeMs() { return MAX_AGE_HOURS * 60 * 60 * 1000; }

  // 只在主页时间线生效（为你推荐 / 正在关注），不碰个人主页、搜索、通知
  function onHomeTimeline() {
    var p = location.pathname;
    return p === '/' || p === '/home';
  }

  function applyOne(article) {
    var t = article.querySelector('time[datetime]');
    if (!t) return;
    var ts = Date.parse(t.getAttribute('datetime'));
    if (isNaN(ts)) return;
    if (Date.now() - ts > maxAgeMs()) {
      article.dataset.xf2hOld = '1';
    }
  }

  function refresh() {
    var hidden = 0;
    document.querySelectorAll('article[data-testid="tweet"]').forEach(function (a) {
      if (!a.dataset.xf2hChecked) {
        a.dataset.xf2hChecked = '1';
        applyOne(a);
      }
      if (a.dataset.xf2hOld === '1') {
        a.style.display = enabled ? 'none' : '';
        if (enabled) hidden++;
      }
    });
    updateBadge(hidden);
  }

  var badge = null;
  function ensureBadge() {
    if (badge) return;
    badge = document.createElement('div');
    badge.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:9999;' +
      'background:#1d9bf0;color:#fff;font-size:13px;line-height:1;padding:10px 14px;' +
      'border-radius:999px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3);' +
      'font-family:system-ui,sans-serif;user-select:none;';
    badge.addEventListener('click', function () {
      enabled = !enabled;
      refresh();
    });
    document.body.appendChild(badge);
  }

  function updateBadge(hidden) {
    ensureBadge();
    badge.textContent = enabled
      ? '只看' + MAX_AGE_HOURS + '小时内：开 · 已隐藏 ' + hidden + ' 条'
      : '只看' + MAX_AGE_HOURS + '小时内：关（点击开启）';
    badge.title = '点击开关按时间过滤';
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; if (onHomeTimeline()) refresh(); }, 300);
  }

  // X 是单页应用，时间线内容动态加载：监听 DOM 变化 + 定时兜底
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
  setInterval(function () { if (onHomeTimeline()) refresh(); }, 5000);
  refresh();
})();
