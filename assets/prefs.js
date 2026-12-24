/* 显示设置：主题（跟随系统 / 浅色 / 深色）+ 字体（无衬线 / 衬线）
 *
 * 该脚本在 <head> 中同步加载：先设置 html[data-theme] / html[data-font]，
 * 避免样式加载后再切换造成闪烁；DOM 就绪后注入显示设置与跳到正文入口，
 * 并为卡片页增强移动导航（阅读页目录保持原样）。
 * 偏好保存在 localStorage，跨页面生效。
 */
(function () {
  'use strict';

  /* prefs.js 在站内各层目录的页面里都可能被引用（根目录、pdf/reader.html、
     自动生成的 /statistics/ 等笔记页）。字体 URL 要相对 prefs.js 自己解析，
     不能写成相对当前文档的 "assets/fonts/..."。 */
  var ASSET_BASE = (function () {
    var script = document.currentScript;
    if (script && script.src) return script.src.replace(/[^/]*$/, '');
    return 'assets/';
  })();

  var THEME_KEY = 'xiaao-theme';
  var FONT_KEY = 'xiaao-font';
  var HEIGHT_KEY = 'xiaao-card-height';
  var root = document.documentElement;
  var inEditor = root.classList.contains('editor-preview');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var themeMode = null; // null 表示跟随系统。即使浏览器拒绝存储，本页选择仍然有效。
  var themeBtn = null;
  var fontBtn = null;

  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
    } catch (e) { /* 隐私模式下忽略 */ }
  }
  /* 卡片高度过渡的“起点”：上一页离开时把高度记在 sessionStorage，
     这里在首帧前先把卡片撑成旧高度，page-motion.js 再平滑过渡到新高度。
     用 sessionStorage 是为了不跨标签页、不持久化成长期状态。 */
  function readCardHeight() {
    try { return window.sessionStorage.getItem(HEIGHT_KEY); } catch (e) { return null; }
  }
  function clearCardHeight() {
    try { window.sessionStorage.removeItem(HEIGHT_KEY); } catch (e) { /* 忽略 */ }
  }
  function seedCardHeight() {
    var raw = readCardHeight();
    if (!raw) return;
    clearCardHeight();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      var data = JSON.parse(raw);
      var age = Date.now() - Number(data && data.t);
      var height = Number(data && data.h);
      if (!isFinite(age) || age < 0 || age > 15000) return;
      if (!isFinite(height) || height < 120 || height > 20000) return;
      root.style.setProperty('--page-start-height', Math.round(height) + 'px');
      /* 兜底：page-motion.js 没跑到时，别让卡片一直停在旧高度 */
      window.setTimeout(function () {
        root.style.removeProperty('--page-start-height');
      }, 3000);
    } catch (e) { /* 忽略损坏的记录 */ }
  }
  function systemTheme() {
    return mq && mq.matches ? 'dark' : 'light';
  }
  function nextTheme() {
    // 首次点击先切换明暗，再固定为系统当前的颜色，最后恢复自动。
    if (!themeMode) return systemTheme() === 'dark' ? 'light' : 'dark';
    return themeMode === systemTheme() ? null : systemTheme();
  }
  function currentFont() {
    return root.getAttribute('data-font') === 'serif' ? 'serif' : 'sans';
  }

  /* 延后注册分片，由浏览器按字重和实际字符匹配 unicode-range。
     每个分片优先本机字体。未覆盖的字与加载失败的字由 --font-serif 回退。 */
  var serifRequested = false;

  function loadSerifWebfont() {
    if (serifRequested || !document.body || currentFont() !== 'serif') return;
    if (root.getAttribute('data-webfont') === 'off') return;
    if (window.getComputedStyle(document.body).fontFamily.indexOf('XiaAo Serif') === -1) return;
    var sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = ASSET_BASE + 'fonts/serif.css';
    sheet.onerror = function () {
      sheet.remove();
      serifRequested = false;
    };
    serifRequested = true;
    document.head.appendChild(sheet);
  }

  function scheduleSerifWebfont() {
    if (root.getAttribute('data-webfont') === 'off') return;
    var run = function () {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(loadSerifWebfont, { timeout: 2500 });
      } else {
        window.setTimeout(loadSerifWebfont, 1200);
      }
    };
    if (document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });
  }

  function applyTheme(mode, persist) {
    themeMode = mode === 'dark' || mode === 'light' ? mode : null;
    root.setAttribute('data-theme', themeMode || systemTheme());
    if (inEditor) root.classList.toggle('editor-dark', root.getAttribute('data-theme') === 'dark');
    else if (persist) save(THEME_KEY, themeMode);
    updateControls();
  }
  function applyFont(font, persist) {
    font = font === 'serif' ? 'serif' : 'sans';
    if (font === 'serif') root.setAttribute('data-font', 'serif');
    else root.removeAttribute('data-font');
    if (persist) save(FONT_KEY, font);
    updateControls();
    if (font === 'serif') window.setTimeout(loadSerifWebfont, 0);
  }

  function updateControls() {
    if (!themeBtn || !fontBtn) return;

    var dark = root.getAttribute('data-theme') === 'dark';
    var color = dark ? '深色' : '浅色';
    var next = nextTheme();
    var label = (themeMode ? '当前' + color : '自动跟随系统（当前' + color + '）') +
      '，' + (next ? '切换到' + (next === 'dark' ? '深色' : '浅色') : '恢复跟随系统');
    themeBtn.querySelector('[data-role="icon"]').textContent = dark ? '🌙' : '☀️';
    themeBtn.querySelector('[data-role="text"]').textContent = themeMode ? color : '自动';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);

    var serif = currentFont() === 'serif';
    fontBtn.querySelector('[data-role="text"]').textContent = serif ? '衬线' : '无衬线';
    fontBtn.setAttribute('aria-label', serif ? '当前衬线字体，切换到无衬线' : '当前无衬线字体，切换到衬线');
    fontBtn.setAttribute('title', serif ? '切换到无衬线' : '切换到衬线');
  }

  function createControls() {
    var sidebar = document.querySelector('.sidebar');
    if (!sidebar || sidebar.querySelector('.sidebar-prefs')) return;

    var wrap = document.createElement('div');
    wrap.className = 'sidebar-prefs';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', '显示设置');

    themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'pref-btn';
    themeBtn.innerHTML = '<span class="pref-ico" data-role="icon" aria-hidden="true">☀️</span>' +
                         '<span data-role="text">浅色</span>';
    themeBtn.addEventListener('click', function () {
      applyTheme(nextTheme(), true);
    });

    fontBtn = document.createElement('button');
    fontBtn.type = 'button';
    fontBtn.className = 'pref-btn';
    fontBtn.innerHTML = '<span class="pref-aa" aria-hidden="true">Aa</span>' +
                        '<span data-role="text">无衬线</span>';
    fontBtn.addEventListener('click', function () {
      applyFont(currentFont() === 'serif' ? 'sans' : 'serif', true);
    });

    wrap.appendChild(themeBtn);
    wrap.appendChild(fontBtn);

    var brand = sidebar.querySelector('.brand');
    if (brand && brand.parentNode === sidebar) sidebar.insertBefore(wrap, brand.nextSibling);
    else sidebar.insertBefore(wrap, sidebar.firstChild);

    updateControls();
  }

  /* 只生成缺失的 id，不覆盖页面原有锚点。 */
  function ensureId(element, base) {
    if (element.id) return element.id;
    var id = base;
    var suffix = 1;
    while (document.getElementById(id)) id = base + '-' + suffix++;
    element.id = id;
    return id;
  }

  function createSkipLink() {
    var main = document.querySelector('main');
    if (!main || document.querySelector('.skip-link')) return;
    var id = ensureId(main, 'main-content');
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    var link = document.createElement('a');
    link.className = 'skip-link';
    link.href = '#' + id;
    link.textContent = '跳到正文';
    link.addEventListener('click', function (event) {
      event.preventDefault(); // 编辑器预览存在 <base> 时也留在当前文档。
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: 'start' });
    });
    /* 页首第一个可聚焦元素；不改变普通 Tab 顺序。 */
    document.body.insertBefore(link, document.body.firstChild);
  }

  function markCurrentNavigation() {
    function pagePath(url) { return url.pathname.replace(/\/index\.html$/, '/'); }
    var current = new URL(window.location.href);
    document.querySelectorAll('.sidebar nav a[href]').forEach(function (link) {
      try {
        var target = new URL(link.href, document.baseURI);
        /* 父栏目虽有 active 样式，却不一定是当前页；也不把章内锚点都标成当前页。 */
        if (!target.hash && target.origin === current.origin && pagePath(target) === pagePath(current)) {
          link.setAttribute('aria-current', 'page');
        }
      } catch (e) { /* 忽略非 URL 链接 */ }
    });
  }

  function createMobileNavigation() {
    if (document.body.classList.contains('note-page') || !window.matchMedia) return;
    var sidebar = document.querySelector('.page:not(.page-note) .sidebar');
    if (!sidebar || sidebar.hasAttribute('data-mobile-nav')) return;
    var nav = sidebar.querySelector('nav');
    var prefs = sidebar.querySelector('.sidebar-prefs');
    var brand = sidebar.querySelector('.brand');
    if (!nav || !prefs || !brand) return;

    var narrow = window.matchMedia('(max-width: 720px)');
    var groups = [];
    var actions = document.createElement('div');
    actions.className = 'sidebar-mobile-actions';
    if (!nav.hasAttribute('aria-label')) nav.setAttribute('aria-label', '站点导航');

    function disclosure(panel, text, idBase, className) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = className;
      button.textContent = text;
      button.setAttribute('aria-controls', ensureId(panel, idBase));
      button.setAttribute('aria-expanded', 'true');
      return { button: button, panel: panel };
    }
    function isOpen(item) { return item.button.getAttribute('aria-expanded') === 'true'; }
    function setOpen(item, open, restoreFocus) {
      if (!open && restoreFocus && item.panel.contains(document.activeElement)) item.button.focus();
      item.panel.hidden = !open;
      item.button.setAttribute('aria-expanded', String(open));
      if (item.label) {
        item.button.textContent = open ? '收起' : '展开';
        item.button.setAttribute('aria-label', (open ? '收起' : '展开') + item.label + '子栏目');
      }
    }
    var menu = disclosure(nav, '菜单', 'site-navigation', 'sidebar-mobile-btn');
    menu.button.setAttribute('aria-label', '站点菜单');
    var settings = disclosure(prefs, '设置', 'display-preferences', 'sidebar-mobile-btn');
    settings.button.setAttribute('aria-label', '显示设置');
    actions.appendChild(menu.button);
    actions.appendChild(settings.button);
    sidebar.insertBefore(actions, brand.nextSibling);

    nav.querySelectorAll('.nav-group').forEach(function (group) {
      var panel = group.querySelector('.subnav');
      var link = group.querySelector('.nav-item');
      if (!panel || !link) return;
      var item = disclosure(panel, '展开', 'navigation-group', 'nav-subtoggle');
      item.label = link.textContent.trim();
      group.insertBefore(item.button, panel);
      item.button.addEventListener('click', function () { setOpen(item, !isOpen(item), false); });
      groups.push(item);
    });

    function closeMenu(restoreFocus) {
      setOpen(menu, false, restoreFocus);
      groups.forEach(function (item) { setOpen(item, false, false); });
    }
    menu.button.addEventListener('click', function () {
      if (isOpen(menu)) closeMenu(false);
      else {
        setOpen(settings, false, false);
        setOpen(menu, true, false);
      }
    });
    settings.button.addEventListener('click', function () {
      var open = !isOpen(settings);
      closeMenu(false);
      setOpen(settings, open, false);
    });
    sidebar.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !narrow.matches) return;
      /* 先关正在操作的子栏目，再按 Escape 关整份菜单，焦点回到对应按钮。 */
      var child = groups.filter(function (item) {
        return isOpen(item) && (item.panel.contains(event.target) || item.button === event.target);
      })[0];
      if (child) {
        setOpen(child, false, false);
        child.button.focus();
      } else if (isOpen(settings)) {
        setOpen(settings, false, false);
        settings.button.focus();
      } else if (isOpen(menu)) {
        closeMenu(false);
        menu.button.focus();
      } else return;
      event.preventDefault();
      event.stopPropagation();
    });
    function syncViewport() {
      var mobile = narrow.matches;
      /* 从桌面缩窄时如焦点在面板内，移到对应入口；反向切换则回到可见链接。 */
      setOpen(menu, !mobile, mobile);
      setOpen(settings, !mobile, mobile);
      groups.forEach(function (item) { setOpen(item, !mobile, false); });
      if (!mobile) {
        var active = document.activeElement;
        if (active === menu.button) {
          var firstLink = nav.querySelector('a[href]');
          if (firstLink) firstLink.focus();
        } else if (active === settings.button) themeBtn.focus();
        else groups.forEach(function (item) {
          if (active === item.button) item.button.previousElementSibling.focus();
        });
      }
    }
    /* 最后才启用折叠样式：未加载 JS 或初始化未完成时，原导航一直可访问。 */
    sidebar.setAttribute('data-mobile-nav', '');
    syncViewport();
    if (narrow.addEventListener) narrow.addEventListener('change', syncViewport);
    else if (narrow.addListener) narrow.addListener(syncViewport);
  }

  function initializePage() {
    createSkipLink();
    markCurrentNavigation();
    createControls();
    createMobileNavigation();
  }

  /* 尽早应用偏好（脚本在 <head> 中同步执行） */
  var storedTheme = read(THEME_KEY);
  if (storedTheme && storedTheme !== 'light' && storedTheme !== 'dark') {
    save(THEME_KEY, null);
    storedTheme = null;
  }
  if (inEditor) {
    applyTheme(root.classList.contains('editor-dark') ? 'dark' : 'light', false);
    window.addEventListener('editor-preview-theme', function (e) { applyTheme(e.detail, false); });
  } else applyTheme(storedTheme, false);

  var storedFont = read(FONT_KEY);
  if (storedFont && storedFont !== 'serif' && storedFont !== 'sans') {
    save(FONT_KEY, null);
    storedFont = null;
  }
  if (storedFont === 'serif') root.setAttribute('data-font', 'serif');

  seedCardHeight();

  /* 自动模式跟随系统，手动模式只更新按钮提示。 */
  if (mq) {
    var onSystemChange = function () {
      if (themeMode) updateControls();
      else applyTheme(null, false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }
  window.addEventListener('storage', function (event) {
    if (!inEditor && event.key === THEME_KEY) applyTheme(event.newValue, false);
    if (event.key === FONT_KEY) applyFont(event.newValue, false);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
  } else {
    initializePage();
  }

  scheduleSerifWebfont();
})();
