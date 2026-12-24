/* 跨课程标题搜索。首页、课程页共用一份索引，阅读页打开搜索时才加载。 */
(function () {
  'use strict';

  const assets = new URL('.', document.currentScript.src);
  const resume = document.getElementById('note-resume');
  let preview = false;
  let index;

  // 原始文件夹没有 Jekyll 生成的阅读页。仅在这种预览下把课程链接指向已发布页面。
  window.xiaaoNoteHref = href => preview ? 'https://xiaao-pixel.github.io' + href : href;

  // 仅处理标题里用到的幂记号，卡片页无须加载 MathJax。
  window.xiaaoNoteTitle = function (title) {
    return title.replace(/\$\$/g, '').replace(/L\^\{?p\}?/g, 'Lᵖ').replace(/L\^\{?1\}?/g, 'L¹');
  };

  function previewIndex() {
    preview = true;
    return new Promise(function (resolve) {
      const script = document.createElement('script');
      script.src = new URL('_note-index-preview.js', assets).href;
      script.onload = script.onerror = function () {
        resolve(window.xiaaoPreviewNotes || []);
        delete window.xiaaoPreviewNotes;
        script.remove();
      };
      document.head.appendChild(script);
    });
  }

  async function loadIndex() {
    if (assets.protocol === 'file:') return previewIndex();
    const options = typeof AbortSignal !== 'undefined' && AbortSignal.timeout
      ? { signal: AbortSignal.timeout(8000) } : {};
    const response = await fetch(new URL('note-index.json', assets), options);
    if (!response.ok) return [];
    const raw = await response.text();
    // 简易静态服务器原样返回 Jekyll 文件头。线上服务异常时不使用旧快照。
    if (raw.trimStart().startsWith('---')) return previewIndex();
    return JSON.parse(raw);
  }

  function getIndex() {
    if (!index) {
      index = loadIndex().then(function (rows) {
        return rows.filter(row => row && typeof row.title === 'string' && row.title &&
          typeof row.courseTitle === 'string' && typeof row.href === 'string' &&
          /^\/(?!\/)[^\\?#\s]+$/.test(row.href));
      }).catch(() => []).then(function (rows) {
        if (preview) {
          const covers = new Set(rows.map(row => '/' + row.course + '/'));
          document.querySelectorAll('a[href^="/"]').forEach(link => {
            const href = link.getAttribute('href');
            if (covers.has(href)) link.href = window.xiaaoNoteHref(href);
          });
        }
        if (!rows.length) index = null; // 下次打开时重试。
        return rows;
      });
      window.xiaaoNoteIndex = index;
    }
    return index;
  }

  // 与 note.js 共用按路径存储的阅读位置。只允许跳转到当前索引中的站内笔记。
  function renderResume(rows) {
    if (!resume || preview) return;
    const prefix = 'xiaao:note-pos:';
    const now = Date.now();
    let latest = 0;
    let note;
    resume.hidden = true;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith(prefix)) continue;
        let pos;
        try { pos = JSON.parse(localStorage.getItem(key)); } catch (error) { continue; }
        if (!pos || pos.finished || !Number.isFinite(pos.y) || pos.y < 350 ||
            !Number.isFinite(pos.ts) || pos.ts <= latest || pos.ts > now ||
            now - pos.ts > 60 * 86400000) continue;
        const match = rows.find(row => row.href === key.slice(prefix.length));
        if (!match) continue;
        latest = pos.ts;
        note = match;
      }
    } catch (error) { return; } // 禁用存储时不显示续读入口。
    if (!note) return;
    const link = document.createElement('a');
    link.href = note.href + '?resume=1';
    const label = document.createElement('strong');
    label.textContent = '继续阅读';
    const title = document.createElement('span');
    title.textContent = note.courseTitle + ' · ' + window.xiaaoNoteTitle(note.title.split('·').pop().trim());
    link.title = title.textContent;
    link.append(label, title);
    resume.replaceChildren(link);
    resume.hidden = false;
  }

  if (resume || document.querySelector('[data-course-count]')) getIndex();
  if (resume) {
    getIndex().then(renderResume);
    window.addEventListener('pageshow', function (event) {
      if (event.persisted) getIndex().then(renderResume);
    });
    window.addEventListener('storage', function (event) {
      if (!event.key || event.key.startsWith('xiaao:note-pos:')) getIndex().then(renderResume);
    });
  }

  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'note-finder';
  dialog.setAttribute('aria-labelledby', 'finder-title');
  dialog.innerHTML = [
    '<div class="finder-head">',
      '<label id="finder-title" for="finder-input">搜索所有课程的笔记</label>',
      '<button type="button" aria-label="关闭笔记搜索">×</button>',
    '</div>',
    '<input id="finder-input" type="search" role="combobox" autocomplete="off" spellcheck="false"',
      ' aria-autocomplete="list" aria-controls="finder-results" aria-expanded="false"',
      ' placeholder="输入课程、章节或标题，如「收敛」" autofocus>',
    '<div class="finder-status" role="status"></div>',
    '<div id="finder-results" role="listbox" aria-label="匹配的笔记"></div>',
    '<div class="finder-keys">↑ ↓ 选择　Enter 打开　Esc 关闭</div>'
  ].join('');
  document.body.appendChild(dialog);
  const input = dialog.querySelector('input');
  const status = dialog.querySelector('.finder-status');
  const results = dialog.querySelector('#finder-results');
  let notes = [];
  let active;
  let loading = false;

  function normalize(value) {
    return value.normalize('NFKC').toLowerCase().replace(/[\s^{}]/g, '');
  }

  function prepare(row) {
    const parts = window.xiaaoNoteTitle(row.title).split('·');
    const title = parts.pop().trim();
    const context = [row.courseTitle].concat(parts).map(s => s.trim()).join(' · ');
    const key = normalize(title);
    return { title, context, href: row.href, key, full: normalize(context + title) };
  }

  function select(link, scroll) {
    if (active) active.setAttribute('aria-selected', 'false');
    active = link;
    if (!active) {
      input.removeAttribute('aria-activedescendant');
      return;
    }
    active.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', active.id);
    if (scroll) active.scrollIntoView({ block: 'nearest' });
  }

  function render() {
    const terms = input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    const matches = [];
    const indirect = [];
    if (terms.length) {
      for (const note of notes) {
        if (!terms.every(term => note.full.includes(term))) continue;
        // 直接命中小节标题的优先，然后是命中章名或课程名的。
        (terms.some(term => note.key.includes(term)) ? matches : indirect).push(note);
      }
      matches.push(...indirect);
    }
    let message;
    if (loading) message = '正在读取笔记目录…';
    else if (!notes.length) message = '笔记目录暂时不可用，请稍后重新打开搜索。';
    else if (!terms.length) message = '共 ' + notes.length + ' 篇笔记，多个关键词用空格分隔。';
    else if (!matches.length) message = '没有匹配的笔记，试试更短的关键词。';
    else message = '找到 ' + matches.length + ' 篇笔记';
    status.textContent = preview && notes.length ? message + '　预览模式，结果将打开线上笔记。' : message;

    const fragment = document.createDocumentFragment();
    matches.forEach(function (note, i) {
      const link = document.createElement('a');
      link.href = window.xiaaoNoteHref(note.href);
      link.id = 'finder-option-' + i;
      link.tabIndex = -1;
      link.setAttribute('role', 'option');
      link.setAttribute('aria-selected', 'false');
      const context = document.createElement('small');
      context.textContent = note.context;
      link.append(note.title, context);
      fragment.appendChild(link);
    });
    results.replaceChildren(fragment);
    results.scrollTop = 0;
    input.setAttribute('aria-expanded', String(matches.length > 0));
    select(results.firstElementChild, false);
  }

  async function open() {
    if (dialog.open) {
      input.select();
      return;
    }
    input.value = '';
    loading = true;
    render();
    dialog.showModal();
    input.focus();
    const rows = await getIndex();
    if (!dialog.open) return;
    notes = rows.map(prepare);
    loading = false;
    render();
  }

  document.querySelectorAll('.note-find-trigger').forEach(function (button) {
    button.hidden = false;
    button.dataset.shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-keyshortcuts', 'Control+k Meta+k');
    button.title = '搜索所有课程的笔记（Ctrl / ⌘ + K）';
    button.addEventListener('click', open);
  });
  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey ||
        !(event.ctrlKey || event.metaKey) || !/^k$/i.test(event.key)) return;
    if (event.target.isContentEditable) return;
    event.preventDefault();
    open();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', function (event) {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  input.addEventListener('input', render);
  results.addEventListener('pointermove', function (event) {
    const option = event.target.closest('[role="option"]');
    if (option && option !== active && event.pointerType === 'mouse') select(option, false);
  });
  dialog.addEventListener('keydown', function (event) {
    // 不把按键传给底下的书内搜索、抽屉、专注模式。中文输入法确认候选时不跳转。
    if (event.key === 'Escape' || event.key === 'Tab' || event.key === '/') event.stopPropagation();
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    } else if (event.target === input && active) {
      if (event.key === 'Enter') {
        event.preventDefault();
        active.click();
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        select(event.key === 'ArrowDown'
          ? active.nextElementSibling || results.firstElementChild
          : active.previousElementSibling || results.lastElementChild, true);
      }
    }
  });
})();
