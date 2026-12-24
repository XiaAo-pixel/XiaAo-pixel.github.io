/* PDF 书架。每次打开只管理当前面板的任务，上传和封面生成分开执行。 */
const pdfUrl = path => '/pdf/' + path.split('/').map(encodeURIComponent).join('/');

async function renderCover(item, signal) {
  const lib = await import('/pdf/viewer/build/pdf.mjs');
  lib.GlobalWorkerOptions.workerSrc = '/pdf/viewer/build/pdf.worker.mjs';
  lib.GlobalWorkerOptions.rendererSrc = '/pdf/viewer/build/pdf.renderer.mjs';
  signal.throwIfAborted();
  const task = lib.getDocument({
    url: pdfUrl(item.file),
    cMapUrl: '/pdf/viewer/web/cmaps/',
    cMapPacked: true,
    standardFontDataUrl: '/pdf/viewer/web/standard_fonts/',
  });
  let timer;
  let cancel;
  const stop = new Promise((_, reject) => {
    cancel = () => reject(new Error('封面生成已取消'));
    signal.addEventListener('abort', cancel, { once: true });
    timer = setTimeout(() => reject(new Error('封面生成超时')), 60000);
  });
  try {
    const doc = await Promise.race([task.promise, stop]);
    const page = await Promise.race([doc.getPage(1), stop]);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: Math.min(2.5, 480 / base.width, 900 / base.height) });
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    await Promise.race([page.render({ canvas, viewport, background: '#ffffff' }).promise, stop]);
    return canvas.toDataURL('image/png');
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', cancel);
    await task.destroy();
  }
}

function upload(file, category, progress) {
  return new Promise((resolve, reject) => {
    if (!/\.pdf$/i.test(file.name) || !file.size) throw new Error('请选择非空 PDF 文件');
    if (file.size > 100 * 1024 * 1024) throw new Error('超过 100 MB');
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/__api/pdf/upload?' + new URLSearchParams({ name: file.name, category }));
    xhr.setRequestHeader('X-Editor-Request', '1');
    xhr.responseType = 'json';
    xhr.upload.onprogress = event => {
      if (event.lengthComputable) progress(Math.round(100 * event.loaded / event.total));
    };
    xhr.onload = () => {
      if (xhr.status === 200 && xhr.response?.pdf) resolve(xhr.response.pdf);
      else reject(new Error(xhr.response?.error || '上传失败，请检查文件列表'));
    };
    xhr.onabort = xhr.onerror = () => reject(new Error('连接已中断，请检查文件列表'));
    xhr.send(file);
  });
}

function size(bytes) {
  if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  return Math.ceil(bytes / 1024) + ' KB';
}

export function openPdfLibrary({ api, openModal, toast, icon, escAttr: esc, bindFileDrop, enqueueTask, onChange }) {
  const jobs = new AbortController();
  let items = [];
  let pending = 0;
  let uploading = false;
  let changed = false;
  let generating = false;
  const modal = openModal({
    title: 'PDF 书架',
    subtitle: '文件保存在本地，发布后同步到主页。点击标题或分类即可修改。',
    cardClass: 'pdf-modal',
    body: `<div class="pdf-drop">
        <span class="pdf-drop-icon">${icon('cloud-upload')}</span>
        <div><strong>拖放 PDF 到这里</strong><small>支持多选，每份不超过 100 MB</small></div>
        <input class="field-input" id="pdf-upload-category" list="pdf-cat-options" aria-label="上传分类" placeholder="上传分类（可选）" maxlength="100">
        <input type="file" id="pdf-files" accept=".pdf,application/pdf" multiple hidden>
        <button class="btn primary" data-pdf-action="upload" disabled>${icon('plus')}上传 PDF</button>
      </div>
      <datalist id="pdf-cat-options"></datalist>
      <div class="pdf-upload-status" role="status" hidden><span></span><progress max="100"></progress></div>
      <div class="pdf-report" role="status" hidden></div>
      <div class="pdf-tools">
        <label class="search-field">${icon('search')}<input id="pdf-search" type="search" aria-label="搜索 PDF" placeholder="搜索标题或文件名"></label>
        <select class="field-select" id="pdf-filter" aria-label="筛选分类"><option>全部分类</option></select>
        <button class="icon-btn" data-pdf-action="refresh" title="刷新列表">${icon('refresh')}</button>
      </div>
      <div class="pdf-list"></div>
      <div class="content-empty" id="pdf-empty">正在读取书架…</div>`,
    footer: `<span class="modal-foot-hint" id="pdf-summary"></span>
      <span class="pdf-cover-status" role="status"></span>
      <button class="btn ghost" data-close>关闭</button>`,
    onClose() {
      jobs.abort();
      if (changed) onChange();
    },
  });
  if (!modal) return;
  const root = modal.root;
  const find = selector => root.querySelector(selector);
  const list = find('.pdf-list');
  const search = find('#pdf-search');
  const filter = find('#pdf-filter');
  const empty = find('#pdf-empty');
  const submit = find('[data-pdf-action="upload"]');
  const refresh = find('[data-pdf-action="refresh"]');
  const category = find('#pdf-upload-category');
  const report = find('.pdf-report');
  const status = find('.pdf-upload-status');
  const picker = find('#pdf-files');
  const coverStatus = find('.pdf-cover-status');
  const rows = new Map();
  modal.beforeClose = () => {
    // Esc 关闭时输入框可能尚未失焦，先触发本次元数据保存。
    if (document.activeElement?.matches('.pdf-row input')) document.activeElement.blur();
    if (pending) {
      toast('正在写入文件，请稍后再关闭', 'info');
      return false;
    }
    const missing = items.filter(item => !item.thumbPath && !item.failed).length;
    return !missing || window.confirm(`还有 ${missing} 份封面未完成。关闭后将暂停生成，下次打开书架时继续。确定关闭吗？`);
  };

  async function write(task) {
    pending++;
    refresh.disabled = true;
    try {
      return await enqueueTask(task);
    } finally {
      pending--;
      refresh.disabled = pending > 0;
    }
  }

  function filterRows() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const [item, row] of rows) {
      row.hidden = (filter.selectedIndex > 0 && item.category !== filter.value) ||
        !(item.title + ' ' + item.file).toLowerCase().includes(query);
      if (!row.hidden) count++;
    }
    empty.hidden = count !== 0;
    empty.textContent = items.length ? '未找到符合条件的 PDF' : '书架上还没有 PDF';
    find('#pdf-summary').textContent = `显示 ${count} / ${items.length} 份 · 共 ${size(items.reduce((n, item) => n + item.size, 0))}`;
  }

  function updateCategories() {
    const selected = filter.selectedIndex > 0 ? filter.value : null;
    const categories = [...new Set(items.map(item => item.category))].sort();
    const choices = categories.map(c => `<option value="${esc(c)}">${esc(c || '未分类')}</option>`).join('');
    find('#pdf-cat-options').innerHTML = choices;
    filter.innerHTML = '<option value="*">全部分类</option>' + choices;
    filter.selectedIndex = categories.indexOf(selected) + 1;
    filterRows();
  }

  function coverHtml(item) {
    return item.thumbPath ? `<img loading="lazy" src="${esc(pdfUrl(item.thumbPath))}" alt="">` : icon('file');
  }

  function addRow(item, first = false) {
    const row = document.createElement('div');
    row.className = 'pdf-row';
    row.dataset.file = item.file;
    row.innerHTML = `<span class="pdf-cover">${coverHtml(item)}</span>
      <div class="pdf-name">
        <input aria-label="文档标题" class="pdf-title-input" data-field="title" value="${esc(item.title)}">
        <small title="${esc(item.file)}">${size(item.size)} · ${esc(item.added)} · ${esc(item.file.slice(6))}</small>
      </div>
      <input class="pdf-cat-input" data-field="category" aria-label="文档分类" list="pdf-cat-options" placeholder="未分类" value="${esc(item.category)}">
      <div class="pdf-actions">
        <button class="icon-btn" data-pdf-action="open" title="打开阅读器">${icon('external')}</button>
        <button class="icon-btn danger" data-pdf-action="delete" title="删除 PDF">${icon('trash')}</button>
      </div>`;
    rows.set(item, row);
    if (first) list.prepend(row);
    else list.append(row);
    row.querySelector('[data-pdf-action="open"]').onclick = () => {
      window.open('/pdf/reader.html?' + new URLSearchParams({ file: item.file, title: item.title }), '_blank', 'noopener');
    };
    row.querySelector('[data-pdf-action="delete"]').onclick = async event => {
      const button = event.currentTarget;
      if (!window.confirm(`删除《${item.title}》？\n\n${item.file}\n文件和封面将移至 editor/.backups/pdf-deleted/，发布后线上同步移除。`)) return;
      button.disabled = true;
      try {
        await write(() => api('/__api/pdf/delete', { method: 'POST', body: { file: item.file, mtimeMs: item.mtimeMs } }));
        items = items.filter(other => other !== item);
        rows.delete(item);
        row.remove();
        updateCategories();
        changed = true;
        toast('已删除，文件已备份', 'success');
      } catch (error) {
        toast(error.message, 'error');
        button.disabled = false;
      }
    };
    for (const input of row.querySelectorAll('[data-field]')) {
      input.onkeydown = event => {
        if (!event.isComposing && event.key === 'Enter') input.blur();
      };
      input.onchange = async () => {
        const field = input.dataset.field;
        const value = input.value.trim();
        if (value === item[field]) { input.value = value; return; }
        input.readOnly = true;
        try {
          const body = { file: item.file, mtimeMs: item.mtimeMs, [field]: value };
          const data = await write(() => api('/__api/pdf/update', { method: 'POST', body }));
          item[field] = data.pdf[field];
          changed = true;
          updateCategories();
          toast('已保存', 'success', 1400);
        } catch (error) {
          toast(error.message, 'error');
        } finally {
          input.value = item[field];
          input.readOnly = false;
        }
      };
    }
  }

  async function generateCovers() {
    if (generating) return;
    generating = true;
    const { signal } = jobs;
    while (!signal.aborted) {
      const item = items.find(entry => !entry.thumbPath && !entry.failed);
      if (!item) break;
      coverStatus.textContent = '正在生成封面 · ' + item.title;
      try {
        const dataUrl = await renderCover(item, signal);
        if (signal.aborted || !rows.has(item)) continue;
        const body = { file: item.file, mtimeMs: item.mtimeMs, dataUrl };
        const result = await write(() => api('/__api/pdf/thumb', { method: 'POST', body }));
        item.thumbPath = result.thumb;
        if (rows.has(item)) rows.get(item).querySelector('.pdf-cover').innerHTML = coverHtml(item);
        changed = true;
      } catch (error) {
        item.failed = true;
        if (rows.has(item)) rows.get(item).querySelector('.pdf-cover').title = error.message;
      }
    }
    generating = false;
    const failed = items.filter(item => item.failed);
    coverStatus.textContent = failed.length ? failed.length + ' 份封面生成失败，刷新可重试' : '';
  }

  async function load() {
    if (pending || refresh.disabled) return;
    list.inert = true;
    report.hidden = true;
    refresh.disabled = submit.disabled = true;
    try {
      const result = await api('/__api/pdfs');
      if (jobs.signal.aborted) return;
      items = result.pdfs;
      rows.clear();
      list.replaceChildren();
      items.forEach(item => addRow(item));
      updateCategories();
      submit.disabled = false;
      generateCovers();
    } catch (error) {
      list.replaceChildren();
      items = [];
      rows.clear();
      updateCategories();
      empty.textContent = error.message;
    } finally {
      refresh.disabled = false;
      list.inert = false;
    }
  }

  async function uploadFiles(files) {
    if (!files.length) return;
    if (uploading || submit.disabled) {
      toast(uploading ? '正在上传，请稍后再拖入文件' : '书架尚未就绪，请刷新列表后重试', 'info');
      return;
    }
    uploading = submit.disabled = category.disabled = true;
    report.hidden = true;
    status.hidden = false;
    const errors = [];
    let saved = 0;
    try {
      await write(async () => {
        for (const [i, file] of files.entries()) {
          const progress = pct => {
            status.querySelector('span').textContent = `${i + 1} / ${files.length} · ${file.name} · ${pct}%`;
            status.querySelector('progress').value = pct;
          };
          progress(0);
          try {
            const item = await upload(file, category.value.trim(), progress);
            items.unshift(item);
            addRow(item, true);
            saved++;
            changed = true;
          } catch (error) {
            errors.push(file.name + ' · ' + error.message);
          }
        }
      });
      if (saved) { search.value = ''; filter.value = '*'; }
      updateCategories();
      list.scrollTop = 0;
      report.textContent = [`已上传 ${saved} 份${errors.length ? '，失败 ' + errors.length + ' 份' : ''}`, ...errors].join('\n');
      report.classList.toggle('has-errors', Boolean(errors.length));
      report.hidden = false;
    } finally {
      uploading = submit.disabled = category.disabled = false;
      status.hidden = true;
      generateCovers();
    }
  }

  search.oninput = filterRows;
  filter.onchange = filterRows;
  refresh.onclick = load;
  submit.onclick = () => picker.click();
  picker.onchange = () => {
    uploadFiles([...picker.files]);
    picker.value = '';
  };
  bindFileDrop(find('.pdf-drop'), uploadFiles);
  load();
}
