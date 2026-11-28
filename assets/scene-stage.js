/* 场景外层页：场景提前加载，封面只作为加载中的海报。
 *
 * 之前是「封面 + 开始体验」按钮，点开才给 iframe 设置 src；
 * 现在改回预加载：iframe 的 src 直接写在 HTML 里，浏览器解析到就开始拉，
 * 封面盖在上面，等场景真正就绪后再淡出。这样打开页面时没有按钮，
 * 也不会看到场景自己的加载遮罩闪一下。
 *
 * 页面结构约定：
 *   .stage-frame[data-scene-src="works/.../index.html"]
 *     img.stage-poster
 *     .stage-cover > .stage-loader > .stage-note
 *     iframe#sceneFrame（src 已在 HTML 中）
 */
(function () {
  'use strict';

  var SLOW_MS = 15000;
  var READY_WAIT_MS = 8000;

  /* 不同场景的“就绪”信号：
     - 雪夜： #loading.loaded
     - 静海： #loading.done 或加载层已移除
     - 海上列车： #intro.hide
     - 云上灯塔： body[data-ready="true"] */
  function sceneReady(frame) {
    try {
      var doc = frame.contentDocument;
      if (!doc || doc.readyState !== 'complete') return false;
      var body = doc.body;
      if (body && body.dataset && body.dataset.ready === 'true') return true;

      var loading = doc.getElementById('loading');
      if (loading) {
        var view = doc.defaultView || window;
        var style = view.getComputedStyle(loading);
        if (loading.classList.contains('loaded') || loading.classList.contains('done')) return true;
        if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) return true;
        return false;
      }

      /* 海上列车用 #intro + #introStatus 做入场层；静海也有一个 id="intro"
         的标题区，不能混用，所以先确认页面上确实有 introStatus。 */
      if (doc.getElementById('introStatus')) {
        var intro = doc.getElementById('intro');
        if (!intro) return true;
        var introStyle = (doc.defaultView || window).getComputedStyle(intro);
        return intro.classList.contains('hide') || parseFloat(introStyle.opacity) === 0;
      }
      return true;
    } catch (e) {
      /* file:// 等拿不到 contentDocument 的环境，直接揭示 */
      return true;
    }
  }

  function init(stage) {
    var frame = stage.querySelector('iframe');
    var note = stage.querySelector('.stage-note');
    var src = stage.getAttribute('data-scene-src');
    if (!frame || !src) return;

    if (!frame.getAttribute('src')) frame.src = src;

    var slowTimer = 0;
    var pollTimer = 0;

    function setNote(text) {
      if (note) note.textContent = text;
    }

    function clearTimers() {
      window.clearTimeout(slowTimer);
      window.clearInterval(pollTimer);
    }

    function markReady() {
      clearTimers();
      stage.classList.remove('is-loading', 'is-slow');
      stage.classList.add('is-ready');
    }

    function startPolling() {
      window.clearInterval(pollTimer);
      var started = Date.now();
      if (sceneReady(frame)) {
        markReady();
        return;
      }
      pollTimer = window.setInterval(function () {
        if (sceneReady(frame)) {
          markReady();
        } else if (Date.now() - started > READY_WAIT_MS) {
          /* 场景已经响应，但自己的加载层还没消失；先把封面交给它 */
          markReady();
        }
      }, 200);
    }

    function begin() {
      clearTimers();
      stage.classList.add('is-loading');
      stage.classList.remove('is-ready', 'is-slow');
      setNote('正在准备场景…');
      slowTimer = window.setTimeout(function () {
        if (stage.classList.contains('is-ready')) return;
        stage.classList.add('is-slow');
        setNote('加载较慢，可点上方「独立窗口打开」');
      }, SLOW_MS);
    }

    function watchLoad() {
      begin();
      frame.addEventListener('load', startPolling, { once: true });
    }

    /* iframe 的 src 已经在 HTML 里，可能在脚本执行前就加载完成 */
    var doc = null;
    try { doc = frame.contentDocument; } catch (e) { doc = null; }
    if (doc && doc.readyState === 'complete' && doc.location && doc.location.href !== 'about:blank') {
      begin();
      startPolling();
    } else {
      watchLoad();
    }

    var fsBtn = document.getElementById('fsBtn');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        if (stage.requestFullscreen) {
          stage.requestFullscreen().catch(function () { window.open(src, '_blank'); });
        } else {
          window.open(src, '_blank');
        }
      });
    }

    var reloadBtn = document.getElementById('reloadBtn');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', function () {
        begin();
        frame.addEventListener('load', startPolling, { once: true });
        frame.src = src;
      });
    }
  }

  var stages = document.querySelectorAll('.stage-frame[data-scene-src]');
  Array.prototype.forEach.call(stages, init);
})();
