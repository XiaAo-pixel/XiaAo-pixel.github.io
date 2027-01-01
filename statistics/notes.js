/* 数理统计的课件定位与练习。目录和正文保持静态，检索时才下载全文。 */
(function () {
  'use strict';

  function openTarget() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    for (let p = target.parentElement; p; p = p.parentElement) {
      if (p.tagName === 'DETAILS') p.open = true;
    }
  }
  openTarget();
  window.addEventListener('hashchange', openTarget);

  const doneKey = 'xiaao:statistics:learned';
  const learned = new Set();
  try {
    const ids = JSON.parse(localStorage.getItem(doneKey));
    if (Array.isArray(ids)) ids.forEach(id => learned.add(id));
  } catch { /* 允许在禁用本地存储时练习 */ }

  document.querySelectorAll('main h3[id^="hw"]').forEach(heading => {
    const id = heading.id;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'note-action mark-learned';
    function sync() {
      button.textContent = learned.has(id) ? '✓ 已掌握' : '标为已掌握';
      button.setAttribute('aria-pressed', learned.has(id));
    }
    button.addEventListener('click', () => {
      if (learned.has(id)) learned.delete(id);
      else learned.add(id);
      try { localStorage.setItem(doneKey, JSON.stringify([...learned])); } catch { /* 仅在本页记录 */ }
      sync();
    });
    sync();
    let next = heading.nextElementSibling;
    while (next && !next.matches('h3, .related')) next = next.nextElementSibling;
    if (next?.matches('.related')) next.append(button);
  });

  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  // 只缩排略宽的行间式。更长的公式保持清晰的字号，可横向滚动或单独放大。
  function prepareMath() {
    const main = document.querySelector('main.content');
    if (!main.querySelector('mjx-container')) return;
    const equations = [...main.querySelectorAll('mjx-container[display="true"]')];
    const viewer = document.createElement('dialog');
    viewer.className = 'note-finder math-viewer';
    viewer.setAttribute('aria-label', '公式放大');
    viewer.innerHTML = '<div class="finder-head">公式放大<button type="button" aria-label="关闭公式">×</button></div>' +
      '<div class="equation-view" tabindex="0"></div><button type="button" class="fit-equation">适应宽度</button>';
    const view = viewer.querySelector('.equation-view');
    const fit = viewer.querySelector('.fit-equation');
    document.body.appendChild(viewer);
    viewer.querySelector('button').addEventListener('click', () => viewer.close());
    viewer.addEventListener('keydown', event => event.stopPropagation());
    viewer.addEventListener('close', () => view.replaceChildren());
    fit.addEventListener('click', () => {
      const small = view.style.fontSize !== '';
      view.style.fontSize = small ? '' : (parseFloat(getComputedStyle(view).fontSize) * (view.clientWidth - 4) / view.scrollWidth) + 'px';
      fit.textContent = small ? '适应宽度' : '恢复放大';
    });

    function inspect(e) {
      if (e.type === 'keydown' && e.key !== 'Enter') return;
      const math = e.target.closest('mjx-container');
      if (!math || math.closest('a, button, summary') || !getSelection().isCollapsed) return;
      if (!math.hasAttribute('display') && !math.closest('[data-note-table]') && math.scrollWidth <= math.clientWidth + 2) return;
      e.preventDefault();
      const copy = math.cloneNode(true);
      copy.removeAttribute('tabindex');
      copy.removeAttribute('title');
      copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      view.style.fontSize = '';
      view.replaceChildren(copy);
      viewer.showModal();
      view.scrollLeft = 0;
      fit.textContent = '适应宽度';
      fit.hidden = view.scrollWidth <= view.clientWidth + 2;
    }
    main.addEventListener('click', inspect);
    main.addEventListener('keydown', inspect);

    function measure() {
      equations.forEach(el => el.style.removeProperty('--formula-size'));
      const sizes = equations.map(el => {
        const box = el.closest('.note-equation-scroll') || el;
        const ratio = box.clientWidth ? box.scrollWidth / box.clientWidth : 1;
        return { ratio, size: parseFloat(getComputedStyle(el).fontSize) };
      });
      equations.forEach((el, i) => {
        const { ratio, size } = sizes[i];
        const wide = ratio > 1.01;
        if (wide && ratio < 1.26) el.style.setProperty('--formula-size', (size / ratio * .985) + 'px');
        el.title = wide ? '可左右滑动或点击放大' : '点击放大公式';
        if (wide) el.tabIndex = 0;
        else el.removeAttribute('tabindex');
      });
    }
    measure();
    let timer;
    function refresh() {
      clearTimeout(timer);
      timer = setTimeout(measure, 100);
    }
    window.addEventListener('resize', refresh);
    main.addEventListener('toggle', refresh, true);
    document.querySelectorAll('[data-focus-toggle], .focus-exit').forEach(b => b.addEventListener('click', refresh));
  }
  document.addEventListener('DOMContentLoaded', () => {
    const typeset = window.MathJax?.startup?.promise;
    if (typeset) typeset.then(() => document.fonts.ready).then(prepareMath);
  }, { once: true });

  const dialog = document.createElement('dialog');
  dialog.className = 'note-finder study-finder';
  dialog.setAttribute('aria-labelledby', 'study-label');
  dialog.innerHTML = [
    '<div class="finder-head"><label id="study-label" for="study-query">查找数理统计笔记</label>',
    '<button type="button" aria-label="关闭查找">×</button></div>',
    '<input type="search" id="study-query" placeholder="关键词、L3 P16 或 HW4 Q6" autocomplete="off" spellcheck="false">',
    '<div class="study-filters"><select aria-label="选择讲次"><option value="">全部讲次</option></select>',
    '<select aria-label="选择内容"><option value="all">全部内容</option><option value="key">重点</option>',
    '<option value="card">知识卡</option><option value="lab">互动演示</option><option value="hw">精选作业</option></select></div>',
    '<p class="finder-status" role="status"></p><div class="study-results"></div>'
  ].join('');
  document.body.appendChild(dialog);
  const input = dialog.querySelector('input');
  const [lecture, kind] = dialog.querySelectorAll('select');
  const status = dialog.querySelector('.finder-status');
  const results = dialog.querySelector('.study-results');
  document.querySelectorAll('.chapter-group').forEach(group => {
    const text = group.querySelector('summary').textContent.trim().replace(/\s+/g, ' ');
    lecture.add(new Option(text, Number(group.dataset.chapter)));
  });

  // Liquid 可能先处理索引或先处理正文。两种顺序都保留原有 id 和页码。
  function plain(text) {
    return text
      .replace(/<[^<>]*?>/g, ' ')
      .replace(/!?\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\$\$|\\[()[\]]|\*\*|(?:^|\s)#+\s/g, ' ')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ').trim();
  }

  // 列表标题仅含简单的数学符号，避免在查找面板里重复排版整本书。
  function heading(raw) {
    const symbols = { alpha: 'α', beta: 'β', theta: 'θ', tau: 'τ', sigma: 'σ', pi: 'π',
      chi: 'χ', pm: '±', mid: '∣', mathbf: '', mathrm: '', mathbb: '', mathcal: '' };
    return plain(raw)
      .replace(/\\(hat|bar)\{(\\\w+|[a-zA-Z])\}/g, (_, mark, val) => val + (mark === 'hat' ? '̂' : '̄'))
      .replace(/\\([a-zA-Z]+)/g, (_, word) => symbols[word] ?? word)
      .replace(/[{}]/g, '').replace(/\^2/g, '²')
      .replace(/_([012pixy])/g, (_, k) => '₀₁₂ₚᵢₓᵧ'['012pixy'.indexOf(k)]);
  }

  function entries(page) {
    const n = Number(page.url.match(/ch(\d+)[.-]/)?.[1]);
    if (!n) return [];
    const chapter = page.title.split('·')[0].trim();
    const section = page.title.split('·').pop().trim();
    const items = [];
    const parts = page.body.split(/(?=<(?:h3|p)\s+id="(?:L\d+-|hw\d+q))/).slice(1);
    for (const part of parts) {
      const head = part.match(/^<(h3|p)\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/);
      if (!head) continue;
      const [, tag, id, raw] = head;
      const title = heading(raw);
      const pages = title.match(/(?:^|·\s*)P(\d+)(?:–(\d+))?/);
      const range = pages ? [+pages[1], +(pages[2] || pages[1])] : [];
      const type = id.startsWith('hw') ? 'hw' : 'text';
      const primary = { n, chapter, section, range, id, type, url: page.url,
        module: tag === 'p', title: tag === 'p' ? section : title,
        key: raw.includes('priority key'),
        text: plain(part) };
      items.push(primary);
      for (const sub of part.matchAll(/<(div|aside)\b[^>]*\bid="(c\d+|lab-[^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) {
        const subhead = sub[3].match(/<h4[^>]*>([\s\S]*?)<\/h4>/);
        if (!subhead) continue;
        items.push({ ...primary, id: sub[2], type: sub[1] === 'div' ? 'card' : 'lab',
          title: heading(subhead[1]), text: plain(sub[3]) });
      }
    }
    return items;
  }

  let loading;
  let rows;
  function render() {
    if (!rows) return;
    const raw = input.value.trim().normalize('NFKC').toLowerCase();
    const query = raw.replace(/(?:第\s*(\d+)\s*讲|^l\s*(\d+))\s*/i, '');
    const specified = raw.match(/(?:第\s*(\d+)\s*讲|^l\s*(\d+))/i);
    const chosen = specified ? +(specified[1] || specified[2]) : +lecture.value;
    const pg = query.match(/^p\s*(\d+)$/i);
    const hw = query.match(/^hw\s*(\d+)\s*(?:q|第)\s*(\d+)\s*题?$/i);
    const terms = query.split(/\s+/).filter(Boolean);
    const matches = [];
    for (const item of rows) {
      if (chosen && item.n !== chosen) continue;
      if (kind.value === 'all' && !['text', 'hw'].includes(item.type)) continue;
      if (kind.value === 'key' && (item.type !== 'text' || !item.key)) continue;
      if (!['all', 'key'].includes(kind.value) && item.type !== kind.value) continue;
      if (hw) {
        if (item.id !== 'hw' + hw[1] + 'q' + hw[2]) continue;
      } else if (pg) {
        if (!(item.range[0] <= +pg[1] && +pg[1] <= item.range[1])) continue;
        // 同一页优先落到页内小节，例如第 10 讲 P32 仅在模块导语中。
        if (item.module && rows.some(other => other.n === item.n && other.type === 'text' &&
          !other.module && other.range[0] <= +pg[1] && +pg[1] <= other.range[1])) continue;
      } else if (!terms.every(term => item.search.includes(term))) continue;
      matches.push(item);
    }
    if (terms.length) {
      const score = x => terms.filter(t => x.title.toLowerCase().includes(t)).length;
      matches.sort((a, b) => score(b) - score(a));
    }
    const links = document.createDocumentFragment();
    for (const item of matches) {
      const a = document.createElement('a');
      a.href = item.url + '#' + item.id;
      const context = document.createElement('small');
      context.textContent = '第 ' + item.n + ' 讲 · ' + item.chapter +
        (item.title === item.section ? '' : ' / ' + item.section) + (learned.has(item.id) ? '　✓ 已掌握' : '');
      a.append(document.createTextNode(item.title), context);
      links.append(a);
    }
    results.replaceChildren(links);
    results.scrollTop = 0;
    status.textContent = matches.length ? '找到 ' + matches.length + ' 条' : '未找到匹配项，请换个关键词或讲次。';
  }

  async function show(filter) {
    kind.value = filter;
    lecture.value = '';
    input.value = '';
    dialog.showModal();
    input.focus();
    if (!rows) {
      status.textContent = '正在加载本课索引…';
      try {
        loading ??= fetch('/statistics/lookup.json').then(r => r.json()).then(pages =>
          pages.flatMap(entries).map(item => ({ ...item, search:
            [item.title, item.section, item.chapter, item.id, item.text].join(' ').normalize('NFKC').toLowerCase() })));
        rows = await loading;
        if (!rows.length) {
          rows = null;
          throw new Error('缺少本课索引');
        }
      } catch {
        loading = null;
        status.textContent = '暂时无法加载全文。可在左侧目录搜索章节，或从各讲导学查找知识卡。';
        return;
      }
    }
    render();
  }

  document.querySelectorAll('[data-study]').forEach(button => {
    button.hidden = false;
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => show(button.dataset.study));
  });
  input.addEventListener('input', render);
  lecture.addEventListener('change', render);
  kind.addEventListener('change', render);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  results.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter' && event.target === input) {
      event.preventDefault();
      results.firstElementChild?.click();
    }
    if (!['ArrowUp', 'ArrowDown'].includes(event.key) || event.target.tagName === 'SELECT') return;
    event.preventDefault();
    if (event.target === input) results.firstElementChild?.focus();
    else if (event.target.tagName === 'A') {
      if (event.key === 'ArrowUp') (event.target.previousElementSibling || input).focus();
      else event.target.nextElementSibling?.focus();
    }
  });
})();
