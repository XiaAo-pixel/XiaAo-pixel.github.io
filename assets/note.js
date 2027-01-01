/* 笔记页阅读增强（note.html 专用）
 *
 * 功能：
 *   1. 任意章节展开树：目录里所有章都可展开，记住展开状态
 *   2. 书内搜索：按章名 / 小节标题即时筛选，不请求正文
 *   3. 本页大纲：正文标题 + 定义 / 定理 / 引理 / 例题，随滚动高亮
 *   4. 手机抽屉：目录、本页大纲从两侧滑出，支持遮罩 / Esc / 焦点管理
 *   5. 证明折叠：默认展开，可逐条收起（不改变原文）
 *   6. 专注阅读：隐藏目录与工具栏，可随时退出
 *   7. 阅读记忆：记录上次位置，回到本页时提示「继续阅读」，不自动跳转
 *   8. 顶部阅读进度条
 *
 * 约定：正文标题从 h3 起（h1 是小节名，h2 少用）；脚本只增强，不依赖框架。
 */
(function () {
  'use strict';

  var body = document.body;
  var content = document.querySelector('.content');
  if (!content) return;

  document.documentElement.classList.add('note-js');

  var sidebar = document.getElementById('note-sidebar');
  var outline = document.getElementById('page-outline');
  var outlineList = outline ? outline.querySelector('.outline-list') : null;
  var outlineEmpty = outline ? outline.querySelector('.outline-empty') : null;
  var scrim = document.querySelector('.note-scrim');
  var toc = document.querySelector('.book-toc');
  var search = document.getElementById('book-search');
  var searchStatus = document.getElementById('book-search-status');
  var tocEmpty = document.querySelector('.book-toc-empty');
  var progress = document.querySelector('.reading-progress span');
  var pageNote = document.querySelector('.page-note');
  var pageKind = body.getAttribute('data-note-kind') || 'note';
  var pagePath = location.pathname;
  var course = body.getAttribute('data-course') || pagePath.split('/').filter(Boolean)[0] || 'book';

  var narrowToc = window.matchMedia('(max-width: 900px)');
  var narrowOutline = window.matchMedia('(max-width: 1279px)');

  /* ---------- 小工具 ---------- */

  function normalize(text) {
    return (text || '').replace(/[\s\u00a0]+/g, ' ').trim();
  }

  function shorten(text, limit) {
    text = normalize(text);
    return text.length > limit ? text.slice(0, limit - 1) + '…' : text;
  }

  function decodeHash(value) {
    try { return decodeURIComponent(value); } catch (error) { return value; }
  }

  function slug(text) {
    var value = normalize(text).toLowerCase()
      .replace(/[^\w\u4e00-\u9fff\u3400-\u4dbf-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48);
    return value || 'section';
  }

  function ensureId(element, base) {
    if (element.id) return element.id;
    var id = base;
    var suffix = 2;
    while (document.getElementById(id)) id = base + '-' + suffix++;
    element.id = id;
    return id;
  }

  function readStore(key, fallback) {
    try {
      var value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
    } catch (error) { /* 隐私模式或超额时忽略 */ }
  }

  function readSession(key, fallback) {
    try {
      var value = window.sessionStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function writeSession(key, value) {
    try { window.sessionStorage.setItem(key, value); } catch (error) { /* 忽略 */ }
  }

  /* ---------- 1. 章节展开树 ---------- */

  var groups = Array.prototype.slice.call(document.querySelectorAll('.chapter-group')).map(function (el) {
    var summary = el.querySelector('summary');
    return {
      el: el,
      key: el.getAttribute('data-chapter') || '',
      name: normalize(el.querySelector('.book-chapter-name') ? el.querySelector('.book-chapter-name').textContent : ''),
      summary: summary,
      links: Array.prototype.slice.call(el.querySelectorAll('.book-section')).map(function (link) {
        return { el: link, text: normalize(link.textContent) };
      }),
      active: !!el.querySelector('.book-section.active')
    };
  });

  var treeKey = 'xiaao:note-tree:' + course;
  var openSet = new Set();
  var storedTree = readStore(treeKey, '');
  if (storedTree) storedTree.split(',').forEach(function (key) { if (key) openSet.add(key); });
  groups.forEach(function (group) {
    if (group.active) openSet.add(group.key);
    group.el.open = openSet.has(group.key);
  });

  var searching = false;

  function saveTree() {
    if (searching) return;
    writeStore(treeKey, Array.from(openSet).join(','));
  }

  groups.forEach(function (group) {
    group.el.addEventListener('toggle', function () {
      if (searching) return;
      if (group.el.open) openSet.add(group.key);
      else openSet.delete(group.key);
      saveTree();
    });
  });

  function restoreTree() {
    groups.forEach(function (group) {
      group.el.hidden = false;
      group.links.forEach(function (link) { link.el.hidden = false; });
      group.el.open = openSet.has(group.key);
    });
    if (tocEmpty) tocEmpty.hidden = true;
  }

  /* ---------- 2. 书内搜索 ---------- */

  function runSearch(raw) {
    var query = normalize(raw).toLowerCase();
    if (!query) {
      searching = false;
      restoreTree();
      if (searchStatus) searchStatus.textContent = '';
      return;
    }
    searching = true;
    var total = 0;
    groups.forEach(function (group) {
      var chapterMatch = group.name.toLowerCase().indexOf(query) !== -1;
      var visible = 0;
      group.links.forEach(function (link) {
        var match = chapterMatch || link.text.toLowerCase().indexOf(query) !== -1;
        link.el.hidden = !match;
        if (match) visible += 1;
      });
      group.el.hidden = visible === 0;
      if (visible) group.el.open = true;
      total += visible;
    });
    if (tocEmpty) tocEmpty.hidden = total !== 0;
    if (searchStatus) {
      searchStatus.textContent = total
        ? '找到 ' + total + ' 节'
        : '没有找到「' + shorten(raw, 16) + '」';
    }
  }

  if (search) {
    if (!groups.length) {
      var searchBox = search.closest('.book-search');
      if (searchBox) searchBox.hidden = true;
    } else {
      search.addEventListener('input', function () { runSearch(search.value); });
      search.addEventListener('search', function () { runSearch(search.value); });
      search.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          if (search.value) {
            search.value = '';
            runSearch('');
          } else {
            search.blur();
            closeDrawer(true);
          }
        } else if (event.key === 'Enter') {
          var first = toc ? toc.querySelector('.book-section:not([hidden])') : null;
          if (first) {
            event.preventDefault();
            first.click();
          }
        }
      });
    }
  }

  /* 键盘 / 快速聚焦搜索：不在输入框内按 / 即跳到搜索 */
  document.addEventListener('keydown', function (event) {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    var tag = event.target && event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (event.target && event.target.isContentEditable)) return;
    if (!search || !groups.length || body.classList.contains('note-focus')) return;
    event.preventDefault();
    if (narrowToc.matches && activeDrawer !== 'toc') {
      openDrawer('toc', document.querySelector('[data-drawer-open="toc"]'), true);
      window.setTimeout(function () { search.focus(); }, 60);
    } else {
      search.focus();
    }
  });

  /* ---------- 3. 本页大纲（标题 + 定义 / 定理 / 例题） ---------- */

  var SEMANTIC = /^(定义|定理|引理|命题|推论|例题|例|假设)(?=[：:。．\s（(]|$)/;
  var entries = [];

  function labelFromParagraph(paragraph) {
    if (!paragraph) return null;
    var strong = paragraph.firstElementChild;
    if (!strong || strong.tagName !== 'STRONG') return null;
    var text = normalize(strong.textContent);
    if (!SEMANTIC.test(text)) return null;
    return { strong: strong, text: text };
  }

  function labelOf(node) {
    if (node.tagName === 'P') return labelFromParagraph(node);
    var first = node.firstElementChild;
    if (!first) return null;
    if (first.tagName === 'P') return labelFromParagraph(first);
    if (first.tagName === 'STRONG') {
      var text = normalize(first.textContent);
      if (SEMANTIC.test(text)) return { strong: first, text: text };
    }
    return null;
  }

  function buildOutline() {
    if (!outlineList) return;
    var pageTitle = normalize(content.querySelector('h1') ? content.querySelector('h1').textContent : '');
    var firstHeading = true;
    var candidates = content.querySelectorAll('h2,h3,h4,h5,h6,blockquote,p,div');
    var claimed = new Set();

    Array.prototype.forEach.call(candidates, function (node) {
      if (node.closest('.proof-toggle')) return;

      if (/^H[2-6]$/.test(node.tagName)) {
        var headingText = normalize(node.textContent);
        if (!headingText) return;
        if (firstHeading) {
          firstHeading = false;
          if (pageTitle && pageTitle.indexOf(headingText) !== -1) return;
        }
        var level = Math.max(0, parseInt(node.tagName.charAt(1), 10) - 3);
        ensureId(node, 'note-' + slug(headingText));
        entries.push({
          el: node,
          level: Math.min(level, 2),
          kind: 'heading',
          text: headingText
        });
        return;
      }

      /* 已经被外层引理 / 定义块收录的段落不重复 */
      var owner = node.parentElement ? node.parentElement.closest('blockquote, div[class]') : null;
      if (owner && claimed.has(owner)) return;

      var label = labelOf(node);
      if (!label) return;
      claimed.add(node);
      if (node.tagName === 'DIV') claimed.add(node);

      var display = label.text.replace(/[。．;；]\s*$/, '');
      var kind = (label.text.match(SEMANTIC) || [''])[1] || '';
      if (display === label.text.replace(/[：:。．;；\s]/g, '')) {
        /* 只有「例：」「定义。」这类标签时，补一段去掉公式的摘要；
           MathJax 可能已经排版，先克隆并删掉公式节点，避免把 x² 读成 x2 */
        var clone = node.cloneNode(true);
        Array.prototype.forEach.call(clone.querySelectorAll('mjx-container, mjx-assistive-mml, script, style'), function (element) {
          if (element.parentNode) element.parentNode.removeChild(element);
        });
        var rest = normalize(clone.textContent)
          .replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, ' ')
          .replace(/\\\([\s\S]*?\\\)/g, ' ')
          .replace(/\\\[[\s\S]*?\\\]/g, ' ')
          .replace(/\\\(|\\\)|\\\[|\\\]/g, ' ')
          .replace(/^[^：:。．]*[：:。．]\s*/, '')
          .replace(/\s+/g, ' ')
          .trim();
        rest = rest.split(/[。；;]/)[0].replace(/\s+([，。；：、])/g, '$1');
        display = rest ? kind + ' · ' + (rest.length > 28 ? rest.slice(0, 28) + '…' : rest) : kind;
      }
      var anchor = node;
      var id = ensureId(anchor, 'note-' + slug(display));
      if (anchor.tagName === 'BLOCKQUOTE') anchor.setAttribute('data-kind', kind);
      entries.push({
        el: anchor,
        level: 1,
        kind: kind,
        text: display,
        id: id
      });
    });

    if (!entries.length) {
      if (outlineEmpty) outlineEmpty.hidden = false;
      if (pageNote) pageNote.classList.add('no-outline');
      document.querySelectorAll('[data-drawer-open="outline"]').forEach(function (button) {
        button.hidden = true;
      });
      return;
    }

    entries.forEach(function (entry) {
      var link = document.createElement('a');
      link.className = 'outline-link';
      link.href = '#' + entry.el.id;
      link.setAttribute('data-level', String(entry.level));
      // 不在 TeX 命令或定界符中间截断，也不把源码放进无法排版的原生提示。
      var hasMath = /\\[([]|\$/.test(entry.text);
      if (!hasMath) link.title = entry.text;
      if (entry.kind && entry.kind !== 'heading') {
        link.setAttribute('data-kind', entry.kind);
        var dot = document.createElement('span');
        dot.className = 'ol-dot';
        dot.setAttribute('aria-hidden', 'true');
        link.appendChild(dot);
      }
      var text = document.createElement('span');
      text.textContent = hasMath ? entry.text : shorten(entry.text, 44);
      link.appendChild(text);
      outlineList.appendChild(link);
      entry.link = link;
    });
  }

  buildOutline();

  // 让整张表横向滚动，保留浏览器原生的表格布局和各列宽度。
  content.querySelectorAll('table').forEach(function (table) {
    var scroll = document.createElement('div');
    scroll.setAttribute('data-note-table', '');
    table.parentNode.insertBefore(scroll, table);
    scroll.appendChild(table);
  });

  // 图中的坐标、下标在窄屏缩略图上难以辨认，保留已有的图片链接。
  content.querySelectorAll('img[src]').forEach(function (image) {
    if (image.closest('a, button, picture')) return;
    var link = document.createElement('a');
    link.className = 'note-figure-link';
    link.href = image.src;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = '在新标签页查看原图';
    image.parentNode.insertBefore(link, image);
    link.appendChild(image);
  });

  var currentOutline = -1;

  function outlineScroller() {
    if (outlineList && outlineList.scrollHeight > outlineList.clientHeight + 4) return outlineList;
    return outline;
  }

  function setOutlineCurrent(index, reveal) {
    if (index === currentOutline) return;
    if (currentOutline >= 0 && entries[currentOutline].link) {
      entries[currentOutline].link.classList.remove('current');
    }
    currentOutline = index;
    if (index < 0 || !entries[index] || !entries[index].link) return;
    var link = entries[index].link;
    link.classList.add('current');
    var scroller = outlineScroller();
    if (reveal && outline && scroller && getComputedStyle(outline).display !== 'none') {
      var linkRect = link.getBoundingClientRect();
      var boxRect = scroller.getBoundingClientRect();
      if (linkRect.top < boxRect.top + 8) {
        scroller.scrollTop += linkRect.top - boxRect.top - 8;
      } else if (linkRect.bottom > boxRect.bottom - 8) {
        scroller.scrollTop += linkRect.bottom - boxRect.bottom + 8;
      }
    }
  }

  function updateOutline() {
    if (!entries.length) return;
    var threshold = narrowToc.matches ? 78 : 96;
    var index = -1;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].el.getBoundingClientRect().top <= threshold) index = i;
      else break;
    }
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
      index = entries.length - 1;
    }
    setOutlineCurrent(index, true);
  }

  if (outlineList) {
    outlineList.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var id = decodeHash(link.getAttribute('href').slice(1));
      var target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      closeDrawer(false);
      if (history.replaceState) history.replaceState(null, '', '#' + id);
      /* 等抽屉解除 body 滚动锁后再定位，手机上也能正确滚到标题 */
      window.requestAnimationFrame(function () {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var index = entries.findIndex(function (entry) { return entry.el === target; });
        setOutlineCurrent(index, true);
      });
    });
  }

  /* ---------- 4. 手机抽屉 ---------- */

  var activeDrawer = null;
  var lastFocus = null;

  function setInert(element, inert) {
    if (!element) return;
    if ('inert' in element) element.inert = inert;
    if (inert) element.setAttribute('aria-hidden', 'true');
    else element.removeAttribute('aria-hidden');
  }

  function syncPanels() {
    if (!sidebar || !outline) return;
    var outlineDisabled = pageNote && pageNote.classList.contains('no-outline');
    setInert(sidebar, narrowToc.matches && activeDrawer !== 'toc');
    setInert(outline, outlineDisabled || (narrowOutline.matches && activeDrawer !== 'outline'));
  }

  function drawerButtons(name) {
    return Array.prototype.slice.call(document.querySelectorAll('[data-drawer-open="' + name + '"]'));
  }

  function panelFor(name) {
    return name === 'toc' ? sidebar : outline;
  }

  function focusables(panel) {
    if (!panel) return [];
    return Array.prototype.slice.call(panel.querySelectorAll('summary,a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'))
      .filter(function (element) {
        var rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      });
  }

  function openDrawer(name, trigger, focusSearch) {
    if (!(name === 'toc' ? narrowToc.matches : narrowOutline.matches)) return;
    closeDrawer(false);
    activeDrawer = name;
    lastFocus = trigger || document.activeElement;
    body.classList.add('note-drawer-open', 'note-drawer-' + name);
    if (scrim) scrim.hidden = false;
    drawerButtons(name).forEach(function (button) { button.setAttribute('aria-expanded', 'true'); });
    syncPanels();
    var panel = panelFor(name);
    if (panel) {
      var first = focusSearch && search
        ? search
        : panel.querySelector('.drawer-close') || panel.querySelector('a[href^="#"], button');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function closeDrawer(restoreFocus) {
    if (!activeDrawer) {
      if (scrim) scrim.hidden = true;
      return;
    }
    var name = activeDrawer;
    activeDrawer = null;
    body.classList.remove('note-drawer-open', 'note-drawer-toc', 'note-drawer-outline');
    if (scrim) scrim.hidden = true;
    ['toc', 'outline'].forEach(function (key) {
      drawerButtons(key).forEach(function (button) { button.setAttribute('aria-expanded', 'false'); });
    });
    syncPanels();
    if (restoreFocus && lastFocus && lastFocus.focus) {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
    if (name === 'toc' && search) search.blur();
  }

  document.querySelectorAll('[data-drawer-open]').forEach(function (button) {
    button.addEventListener('click', function () {
      var name = button.getAttribute('data-drawer-open');
      if (activeDrawer === name) closeDrawer(true);
      else openDrawer(name, button);
    });
  });

  document.querySelectorAll('[data-drawer-close]').forEach(function (button) {
    button.addEventListener('click', function () { closeDrawer(true); });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (activeDrawer) {
        event.preventDefault();
        closeDrawer(true);
      } else if (body.classList.contains('note-focus')) {
        event.preventDefault();
        setFocus(false, true);
      }
      return;
    }
    if (event.key !== 'Tab' || !activeDrawer) return;
    var focusable = focusables(panelFor(activeDrawer));
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  if (narrowToc.addEventListener) {
    narrowToc.addEventListener('change', function () {
      if (!narrowToc.matches && activeDrawer === 'toc') closeDrawer(false);
      syncPanels();
    });
  }
  if (narrowOutline.addEventListener) {
    narrowOutline.addEventListener('change', function () {
      if (!narrowOutline.matches && activeDrawer === 'outline') closeDrawer(false);
      syncPanels();
    });
  }

  syncPanels();

  /* 点击目录 / 大纲链接后，在窄屏自动收起抽屉 */
  [sidebar, outline].forEach(function (panel) {
    if (!panel) return;
    panel.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[href]') : null;
      if (!link || !activeDrawer) return;
      if (link.getAttribute('href').charAt(0) === '#' && panel === outline) return;
      closeDrawer(false);
    });
  });

  /* ---------- 5. 证明折叠 ---------- */

  var proofNumber = 0;

  function prepareProofs() {
    Array.prototype.forEach.call(content.querySelectorAll('p'), function (paragraph) {
      var first = paragraph.firstElementChild;
      if (!first || first.tagName !== 'STRONG') return;
      if (normalize(first.textContent).indexOf('证明') !== 0) return;
      if (paragraph.closest('.proof-body, details.derivation') || paragraph.dataset.proofReady) return;

      var blockquote = paragraph.closest('blockquote');
      var target = null;          /* 被折叠的节点：整段引理或包装后的 div */
      var insertBefore = paragraph;
      var wrapper = null;

      if (blockquote && !paragraph.previousElementSibling) {
        /* 整块就是证明：直接折叠 blockquote，按钮放在它前面 */
        target = blockquote;
        insertBefore = blockquote;
        target.dataset.proofReady = '1';
      } else {
        wrapper = document.createElement('div');
        wrapper.className = 'proof-body proof-wrap';
        var scope = blockquote || paragraph.parentNode;
        scope.insertBefore(wrapper, paragraph);

        var node = paragraph;
        while (node) {
          var next = node.nextSibling;
          if (!blockquote && node.nodeType === 1 &&
              !/^(P|UL|OL|BLOCKQUOTE|PRE|TABLE)$/.test(node.tagName)) break;
          wrapper.appendChild(node);
          node = next;
        }
        if (!wrapper.childNodes.length) {
          wrapper.parentNode.removeChild(wrapper);
          return;
        }
        target = wrapper;
        insertBefore = wrapper;
        wrapper.dataset.proofReady = '1';
      }

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'proof-toggle';
      button.setAttribute('aria-expanded', 'true');
      button.title = '收起证明';
      button.innerHTML = '<span class="proof-chev" aria-hidden="true">▾</span><span class="proof-label">收起证明</span>';
      button.setAttribute('aria-controls', ensureId(target, 'proof-' + (++proofNumber)));

      button.addEventListener('click', function () {
        var expanded = button.getAttribute('aria-expanded') === 'true';
        target.classList.toggle('proof-hidden', expanded);
        button.setAttribute('aria-expanded', String(!expanded));
        button.title = expanded ? '展开证明' : '收起证明';
        button.querySelector('.proof-label').textContent = expanded ? '展开证明' : '收起证明';
      });

      insertBefore.parentNode.insertBefore(button, insertBefore);
    });
  }

  prepareProofs();

  /* ---------- 6. 专注阅读 ---------- */

  var focusKey = 'xiaao:note-focus';
  var focusExit = document.createElement('button');
  focusExit.type = 'button';
  focusExit.className = 'focus-exit';
  focusExit.textContent = '退出专注';
  focusExit.setAttribute('aria-label', '退出专注阅读');
  document.body.appendChild(focusExit);
  focusExit.addEventListener('click', function () { setFocus(false, true); });

  function setFocus(enabled, persist) {
    body.classList.toggle('note-focus', enabled);
    if (enabled) closeDrawer(false);
    document.querySelectorAll('[data-focus-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(enabled));
      button.textContent = enabled ? '退出专注' : '专注阅读';
    });
    if (persist) {
      writeStore(focusKey, enabled ? '1' : '0');
      var candidates = enabled
        ? [focusExit]
        : Array.prototype.slice.call(document.querySelectorAll('.note-mobilebar [data-drawer-open="toc"], .note-bar [data-focus-toggle], .note-bar [data-drawer-open="outline"]'));
      var target = candidates.filter(function (element) {
        if (!element) return false;
        var rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      })[0] || focusExit;
      window.setTimeout(function () { target.focus({ preventScroll: true }); }, 0);
    }
  }

  document.querySelectorAll('[data-focus-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      setFocus(!body.classList.contains('note-focus'), true);
    });
  });

  setFocus(readStore(focusKey, '0') === '1', false);

  /* ---------- 7. 阅读进度与上次位置 ---------- */

  var resumeKey = 'xiaao:note-pos:' + pagePath;
  var dismissedKey = 'xiaao:note-pos-dismissed:' + pagePath;
  var saveTimer = null;

  function updateProgress() {
    if (!progress) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
    progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }

  function nearestEntry() {
    if (!entries.length) return null;
    var threshold = 140;
    var found = null;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].el.getBoundingClientRect().top <= threshold) found = entries[i];
      else break;
    }
    return found;
  }

  function savePosition() {
    if (pageKind !== 'note') return;
    if (window.pageYOffset < 300) return;
    var entry = nearestEntry();
    try {
      writeStore(resumeKey, JSON.stringify({
        y: Math.round(window.pageYOffset),
        finished: window.pageYOffset > document.documentElement.scrollHeight - window.innerHeight - 100,
        id: entry ? entry.el.id : '',
        text: entry ? shorten(entry.text, 48) : '',
        ts: Date.now()
      }));
    } catch (error) { /* 忽略 */ }
  }

  function scheduleSave() {
    if (saveTimer) window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(savePosition, 700);
  }

  function removeResumeChip() {
    var chip = document.querySelector('.resume-chip');
    if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
  }

  function goToPosition(data, behavior) {
    var target = data.id ? document.getElementById(data.id) : null;
    if (target) target.scrollIntoView({ behavior: behavior, block: 'start' });
    else window.scrollTo({ top: data.y, behavior: behavior });
  }

  function showResumeChip(data) {
    if (document.querySelector('.resume-chip')) return;
    var chip = document.createElement('div');
    chip.className = 'resume-chip';
    chip.setAttribute('role', 'region');
    chip.setAttribute('aria-label', '继续上次阅读');

    var text = document.createElement('span');
    text.className = 'resume-text';
    text.appendChild(document.createTextNode('上次读到 '));
    var strong = document.createElement('strong');
    strong.textContent = data.text ? '「' + shorten(data.text, 26) + '」' : '此处';
    text.appendChild(strong);

    var go = document.createElement('button');
    go.type = 'button';
    go.className = 'resume-go';
    go.textContent = '继续阅读';

    var dismiss = document.createElement('button');
    dismiss.type = 'button';
    dismiss.className = 'resume-dismiss';
    dismiss.setAttribute('aria-label', '关闭继续阅读提示');
    dismiss.textContent = '×';

    go.addEventListener('click', function () {
      goToPosition(data, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
      removeResumeChip();
    });
    dismiss.addEventListener('click', function () {
      writeSession(dismissedKey, '1');
      removeResumeChip();
    });

    chip.appendChild(text);
    chip.appendChild(go);
    chip.appendChild(dismiss);
    document.body.appendChild(chip);
  }

  function maybeOfferResume() {
    if (pageKind !== 'note' || location.hash) return;
    /* 唯有明确点击首页的“继续阅读”才直接恢复位置，普通链接仍由读者决定。 */
    var url = new URL(location.href);
    var resumeNow = url.searchParams.get('resume') === '1';
    if (resumeNow) {
      url.searchParams.delete('resume');
      history.replaceState(history.state, '', url.href);
    } else if (readSession(dismissedKey, '') === '1') return;
    var raw = readStore(resumeKey, '');
    if (!raw) return;
    var data;
    try { data = JSON.parse(raw); } catch (error) { return; }
    if (!data || data.finished || !Number.isFinite(data.y) || !Number.isFinite(data.ts)) return;
    if (data.ts > Date.now() || Date.now() - data.ts > 60 * 24 * 60 * 60 * 1000) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (resumeNow && data.y >= 350 && (document.getElementById(data.id) || data.y <= max)) {
      goToPosition(data, 'auto');
      return;
    }
    if (data.y < 350 || data.y > max - 100) return;
    showResumeChip(data);
  }

  function afterTypeset(callback) {
    // 本脚本排在 MathJax 之前，等所有 defer 脚本执行完再读取启动状态。
    document.addEventListener('DOMContentLoaded', function () {
      var ready = window.MathJax && MathJax.startup && MathJax.startup.promise;
      Promise.resolve(ready).then(function () {
        // 带编号的公式有 MathJax 计算出的最小宽度。让外层滚动，避免编号与公式重叠。
        content.querySelectorAll('mjx-container[display="true"][width="full"]').forEach(function (math) {
          var scroll = document.createElement('span');
          scroll.className = 'note-equation-scroll';
          math.parentNode.insertBefore(scroll, math);
          scroll.appendChild(math);
        });
      }).then(function () {
        return document.fonts && document.fonts.ready;
      }).then(callback, callback);
    }, { once: true });
  }

  function revealActiveSection() {
    if (!toc) return;
    var active = toc.querySelector('.book-section.active');
    if (!active) return;
    var linkRect = active.getBoundingClientRect();
    var boxRect = toc.getBoundingClientRect();
    if (linkRect.top < boxRect.top + 8 || linkRect.bottom > boxRect.bottom - 8) {
      toc.scrollTop += linkRect.top - boxRect.top - 28;
    }
  }

  afterTypeset(function () {
    updateProgress();
    updateOutline();
    revealActiveSection();
    if (location.hash) {
      var id = decodeHash(location.hash.slice(1));
      var target = document.getElementById(id);
      if (target) target.scrollIntoView({ block: 'start' });
    }
    maybeOfferResume();
  });

  window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    updateProgress();
    updateOutline();
    maybeOfferResume();
  });

  /* ---------- 8. 滚动同步 ---------- */

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateProgress();
      updateOutline();
      scheduleSave();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    updateProgress();
    updateOutline();
  });
  window.addEventListener('pagehide', savePosition);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') savePosition();
  });

  updateProgress();
  updateOutline();
})();
