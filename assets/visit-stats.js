/* 全站访问计数 + 首页统计展示
 *
 * - 仅正式站页面加载时向 Abacus 公共计数器 +1（无 Cookie）；
 * - 首页读取 /assets/data/visits.json 的每日累计快照，计算近 7 / 30 天；
 * - 快照由 .github/workflows/update-visits.yml 每天生成。
 *
 * 计数器命名空间与 key 同时定义在 scripts/update-visits.mjs，修改时需同步。
 */
(function () {
  'use strict';

  if (window.__xiaaoVisitStatsLoaded) return;
  window.__xiaaoVisitStatsLoaded = true;

  var API = 'https://abacus.jasoncameron.dev';
  var NAMESPACE = 'xiaao-pixel-gh';
  var KEY = 'site-pageviews';
  var DATA_URL = '/assets/data/visits.json';
  var DAY = 86400000;
  // 每天保存一条，容许定时任务延迟半天。日期相差太远就不能作为区间端点。
  var MAX_GAP = 1.5 * DAY;

  var stats = document.getElementById('visit-stats');
  // 启用自定义域名时同步修改。预览及嵌入页面只读本站快照。
  var published = location.origin === 'https://xiaao-pixel.github.io' &&
    window.top === window && !document.documentElement.classList.contains('editor-preview');

  function fetchJson(url, extra) {
    var options = {
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    };
    // Abacus 挂掉时连接可能长时间悬着，不设超时会卡住整个渲染（实测全显「—」）
    if (window.AbortSignal && typeof AbortSignal.timeout === 'function') {
      options.signal = AbortSignal.timeout(5000);
    }
    if (extra) {
      Object.keys(extra).forEach(function (key) { options[key] = extra[key]; });
    }
    return fetch(url, options).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function hitCounter() {
    return fetchJson(API + '/hit/' + NAMESPACE + '/' + KEY, { keepalive: true })
      .then(function (data) {
        return typeof data.value === 'number' ? data.value : null;
      })
      .catch(function () { return null; });
  }

  function readCounter() {
    return fetchJson(API + '/get/' + NAMESPACE + '/' + KEY)
      .then(function (data) {
        return typeof data.value === 'number' ? data.value : null;
      })
      .catch(function () { return null; });
  }

  function readHistory() {
    if (location.protocol === 'file:') return Promise.resolve(null);
    return fetchJson(DATA_URL).catch(function () { return null; });
  }

  function snapshotTime(day) {
    if (day && day.ts) {
      var ts = Date.parse(day.ts);
      if (isFinite(ts)) return ts;
    }
    if (day && day.date) {
      var fallback = Date.parse(day.date + 'T23:59:59+08:00');
      if (isFinite(fallback)) return fallback;
    }
    return NaN;
  }

  function delta(days, total, end, windowDays) {
    var cutoff = end - windowDays * DAY;
    for (var i = days.length - 1; i >= 0; i--) {
      var ts = snapshotTime(days[i]);
      if (ts > cutoff) continue;
      if (cutoff - ts > MAX_GAP || total < days[i].total) return null;
      return total - days[i].total;
    }
    return null;
  }

  function format(n) {
    if (n == null || !isFinite(n)) return '—';
    try { return new Intl.NumberFormat('zh-CN').format(n); }
    catch (e) { return String(n); }
  }

  function setNum(name, value) {
    var el = stats.querySelector('[data-stat="' + name + '"]');
    if (!el) return;
    var available = value != null && isFinite(value);
    el.textContent = available ? format(value) : '—';
    el.classList.toggle('is-empty', !available);
    if (name !== 'total') el.parentElement.hidden = !available;
  }

  var days = [];
  var liveTotal = null;

  function render() {
    var latestSnapshot = days.length ? days[days.length - 1] : null;
    var live = liveTotal != null;
    var current = live ? liveTotal : latestSnapshot && latestSnapshot.total;
    var now = Date.now();
    var last = snapshotTime(latestSnapshot);
    var fresh = now - last <= MAX_GAP;
    // 实时断连时，区间首尾都相对最近快照。过期快照只可用来显示累计量。
    var end = live ? now : last;
    setNum('total', current);
    setNum('7d', fresh ? delta(days, current, end, 7) : null);
    setNum('30d', fresh ? delta(days, current, end, 30) : null);
    stats.setAttribute('aria-busy', 'false');

    var note = document.getElementById('visit-stats-note');
    if (note) {
      if (current == null) {
        note.textContent = published ? '统计服务暂时不可用。' : '本地预览 · 未读取到访问快照';
      } else if (!live) {
        note.textContent = (published ? '' : '预览不计数 · ') + '快照截至 ' + latestSnapshot.date;
      } else if (latestSnapshot && !fresh) {
        note.textContent = '快照截至 ' + latestSnapshot.date + ' · 仅显示实时累计量';
      } else {
        note.textContent = '全站按页面加载计数 · 无 Cookie';
      }
    }
  }

  function start() {
    if (stats) {
      readHistory().then(function (history) {
        if (history && Array.isArray(history.days)) {
          days = history.days.filter(function (day) {
            return day && day.date && Number.isSafeInteger(day.total) && day.total >= 0 &&
              isFinite(snapshotTime(day));
          }).sort(function (a, b) { return snapshotTime(a) - snapshotTime(b); });
        }
        render();
      });
    }
    if (!published) return;
    // 超时也可能已写入，不能重复 hit。首页仅用只读接口补一次。
    hitCounter().then(function (value) {
      return value == null && stats ? readCounter() : value;
    }).then(function (value) {
      if (!stats || !Number.isSafeInteger(value) || value < 0) return;
      liveTotal = value;
      render();
    });
  }

  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true });
  else start();
})();
