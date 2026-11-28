/* 场景外层页：先显示封面，只有用户点击后才给 iframe 设置 src。
 *
 * 之前四个杂记场景页一打开就把整个 Three.js 场景拉起来，和字体、壁纸抢带宽；
 * 现在说明、封面和文字先到，3D 内容等「开始体验 / 全屏体验」时再加载。
 *
 * 页面结构约定：
 *   .stage-frame[data-scene-src="works/.../index.html"]
 *     img.stage-poster
 *     .stage-cover > button.stage-play > span.play-label
 *     iframe#sceneFrame（初始没有 src）
 */
(function () {
  'use strict';

  var SLOW_MS = 20000;

  function init(stage) {
    var frame = stage.querySelector('iframe');
    var play = stage.querySelector('.stage-play');
    var cover = stage.querySelector('.stage-cover');
    var note = stage.querySelector('.stage-cover-note');
    var src = stage.getAttribute('data-scene-src');
    if (!frame || !src) return;

    var loaded = false;
    var slowTimer = 0;

    function setLabel(text) {
      if (!play) return;
      var label = play.querySelector('.play-label');
      if (label) label.textContent = text;
    }

    function markReady() {
      window.clearTimeout(slowTimer);
      stage.classList.remove('is-loading', 'is-slow');
      stage.classList.add('is-ready');
      if (play) play.disabled = true;
    }

    function waitForFrame() {
      window.clearTimeout(slowTimer);
      frame.addEventListener('load', markReady, { once: true });
      slowTimer = window.setTimeout(function () {
        if (stage.classList.contains('is-ready')) return;
        stage.classList.add('is-slow');
        if (note) note.textContent = '加载较慢，也可以点上方「独立窗口打开」';
        if (play) {
          play.disabled = false;
          setLabel('继续等待');
        }
      }, SLOW_MS);
    }

    function load() {
      if (loaded) return;
      loaded = true;
      stage.classList.add('is-loading');
      if (play) {
        play.disabled = true;
        setLabel('正在加载…');
      }
      waitForFrame();
      frame.src = src;
    }

    /* 「继续等待」在加载失败/超时后可以再点一次，重新发起请求 */
    function retry() {
      stage.classList.remove('is-ready');
      stage.classList.add('is-loading');
      if (play) {
        play.disabled = true;
        setLabel('正在加载…');
      }
      waitForFrame();
      frame.src = src;
    }

    if (play) {
      play.addEventListener('click', function () {
        if (loaded) retry();
        else load();
      });
    }

    /* 点封面任意位置也能开始（按钮自己已有事件，避免重复触发） */
    if (cover) {
      cover.addEventListener('click', function (event) {
        if (event.target.closest('.stage-play')) return;
        if (!loaded) load();
      });
    }

    var fsBtn = document.getElementById('fsBtn');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        load();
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
        if (!loaded) {
          load();
          return;
        }
        retry();
      });
    }
  }

  var stages = document.querySelectorAll('.stage-frame[data-scene-src]');
  Array.prototype.forEach.call(stages, init);
})();
