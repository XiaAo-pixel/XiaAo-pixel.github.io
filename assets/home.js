/* 首页和课程总览共用搜索索引，未取得数据时保留 HTML 中的入口和笔记清单。 */
(function () {
  'use strict';

  function setCount(selector, value) {
    document.querySelectorAll(selector).forEach(node => { node.textContent = String(value); });
  }

  // 每天先按 URL 倒序排，再按“该课当日第几篇”交替展示，不让批量更新占满首页。
  function recentNotes(notes) {
    const ranks = new Map();
    return notes.filter(note => /^\d{4}-\d{2}-\d{2}$/.test(note.date))
      .sort((a, b) => b.href.localeCompare(a.href, 'en'))
      .map(note => {
        const key = note.date + '/' + note.course;
        const rank = ranks.get(key) || 0;
        ranks.set(key, rank + 1);
        return { note, rank };
      })
      .sort((a, b) => b.note.date.localeCompare(a.note.date) || a.rank - b.rank)
      .slice(0, 5).map(item => item.note);
  }

  function shortTitle(title) {
    // 仅缩短首页条目，完整标题仍可在搜索和阅读页查看。
    return window.xiaaoNoteTitle(title.split('·').pop().trim())
      .replace(/^(第 \d+ 讲) 泊松过程的性质.*Q 矩阵$/, '$1 泊松过程与 Q 矩阵')
      .replace(/^(第 \d+ 讲) ([^；（]+).*$/, '$1 · $2')
      .replace(/^期中复习 /, '期中复习 · ')
      .replace(/^(\d+\.\d+) /, '§$1 ');
  }

  function showDay(element, day) {
    const [year, month, date] = day.split('-');
    element.dateTime = day;
    element.textContent = year + ' 年 ' + Number(month) + ' 月 ' + Number(date) + ' 日';
  }

  function showUpdates(notes, list) {
    const latest = recentNotes(notes);
    if (!latest.length) return;
    const rows = document.createDocumentFragment();
    showDay(document.getElementById('updates-date'), latest[0].date);
    latest.forEach((note, i) => {
      const row = document.createElement('li');
      if (i && note.date !== latest[i - 1].date) {
        const date = document.createElement('time');
        date.className = 'date';
        showDay(date, note.date);
        row.appendChild(date);
      }
      const link = document.createElement('a');
      link.href = window.xiaaoNoteHref(note.href);
      link.title = window.xiaaoNoteTitle(note.title);
      const course = document.createElement('span');
      course.className = 'update-course';
      course.textContent = note.courseTitle;
      const title = document.createElement('span');
      title.className = 'update-title';
      title.textContent = shortTitle(note.title);
      link.append(course, title);
      row.appendChild(link);
      rows.appendChild(row);
    });
    list.replaceChildren(rows);
  }

  if (window.xiaaoNoteIndex) window.xiaaoNoteIndex.then(notes => {
    if (!notes.length) return;
    const totals = new Map();
    for (const note of notes) totals.set(note.course, (totals.get(note.course) || 0) + 1);
    document.querySelectorAll('[data-course-count]').forEach(el => {
      el.textContent = String(totals.get(el.dataset.courseCount) || 0);
    });
    setCount('[data-total-courses]', totals.size);
    setCount('[data-total-notes]', notes.length);
    const list = document.getElementById('recent-updates');
    if (list) showUpdates(notes, list);
  });

  const showcase = document.querySelector('.work-showcase');
  if (!showcase) return;

  if (location.protocol !== 'file:') {
    fetch('pdf/manifest.json').then(res => res.ok ? res.json() : null).then(data => {
      if (data && Array.isArray(data.pdfs)) setCount('[data-total-pdfs]', data.pdfs.length);
    }).catch(() => { /* 书架清单暂时不可用，保留静态数量。 */ });
  }

  // 首件作品直接来自 HTML，支持无脚本访问。切换由访客控制，不自动播放。
  const link = showcase.querySelector('.featured-work');
  const cover = link.querySelector('img');
  const title = link.querySelector('.t');
  const desc = link.querySelector('.d');
  const action = link.querySelector('.work-action');
  const works = [
    { href: link.getAttribute('href'), src: cover.getAttribute('src'), alt: cover.alt,
      title: title.textContent, desc: desc.textContent, action: action.textContent },
    { href: 'misc-sea-train.html', src: 'works/sea-train/cover.jpg', alt: '在星空和夜海之间行驶的列车',
      title: '海上列车', desc: '坐到窗边，看星光落进海面。', action: '登上列车 →' },
    { href: 'misc-snowlight-station.html', src: 'works/snowlight-station/cover.svg', alt: '雪夜群山里亮着暖灯的小站',
      title: '雪夜候车站', desc: '调大风雪，听候车站外的冬夜。', action: '走进小站 →' },
    { href: 'misc-lunar-greenhouse.html', src: 'works/lunar-greenhouse/cover.jpg', alt: '静海基地月面上的透明温室',
      title: '静海温室', desc: '在月球上，照看一株生菜幼苗。', action: '进入温室 →' }
  ];
  setCount('[data-total-works]', works.length);
  const controls = showcase.querySelector('.work-controls');
  let index = 0;
  controls.hidden = false;
  controls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      index = (index + Number(button.dataset.step) + works.length) % works.length;
      const work = works[index];
      link.href = work.href;
      cover.src = work.src;
      cover.alt = work.alt;
      title.textContent = work.title;
      desc.textContent = work.desc;
      action.textContent = work.action;
      document.getElementById('work-status').textContent =
        '第 ' + (index + 1) + ' 个，共 ' + works.length + ' 个。' + work.title;
    });
  });
})();
