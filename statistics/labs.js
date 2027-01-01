/* 数理统计逐页详解的 16 个随堂实验与 5 个作业验算。
 * 题面、参数、解释和知识卡链接保存在对应小节，图形只使用页面内的数值。 */
(function () {
  'use strict';

  const gold = 'var(--chart-gold)',
    mint = 'var(--chart-green)',
    pale = 'var(--text)';
  const f = (v, n = 2) => v.toFixed(n),
    pct = (v) => f(v * 100, 1) + '%';
  function cdf(x) {
    const z = Math.abs(x),
      t = 1 / (1 + 0.2316419 * z),
      s =
        0.39894228 *
        Math.exp((-z * z) / 2) *
        t *
        (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - s : s;
  }
  function curve(F, start = 0, end = 1, cap = 1, color = mint, fill = false, low = 0, high = 1) {
    const line = Array.from({ length: 151 }, (_, i) => {
      let x = low + ((high - low) * i) / 150;
      return 10 + (300 * (x - start)) / (end - start) + ',' + (131 - (110 * F(x)) / cap);
    }).join(' ');
    return (
      '<polyline points="' +
      line +
      '" fill="none" stroke="' +
      color +
      '" stroke-width="2.5" stroke-linejoin="round"/>' +
      (fill
        ? '<polygon points="' +
          (10 + (300 * (low - start)) / (end - start)) +
          ',131 ' +
          line +
          ' ' +
          (10 + (300 * (high - start)) / (end - start)) +
          ',131" fill="' +
          color +
          '" opacity=".27"/>'
        : '')
    );
  }
  const vline = (t, color = gold) =>
    '<path d="M' +
    (10 + 300 * t) +
    ' 11v122" stroke="' +
    color +
    '" stroke-width="1.4" stroke-dasharray="4 4"/>';
  const dot = (x, y, c = gold, r = 4) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const label = (x, y, t, c = pale) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="middle" fill="' +
    c +
    '" font-size="12">' +
    t +
    '</text>';
  const line = (a, b, c, d, color = pale, w = 1.5, dash = '') =>
    `<path d="M${a} ${b}L${c} ${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash || 'none'}"/>`;
  const rect = (x, y, w, h, c, op = 1) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${op}"/>`;
  function draw(id, v) {
    let chart = '',
      stats,
      note,
      unit = '',
      axis = true;
    const x = v / 100;
    switch (id) {
      case 'L1-19': {
        axis = false;
        const a = [9, 10, 1][v],
          b = [1, 10, 9][v];
        const wing = [
            [100, 58],
            [116, 62],
            [83, 66],
            [213, 57],
            [224, 65],
            [202, 67],
            [93, 62],
            [71, 69],
            [237, 70],
            [109, 68],
          ],
          eng = [
            [132, 49],
            [188, 57],
            [131, 62],
            [187, 46],
            [130, 55],
            [187, 68],
            [132, 72],
            [189, 63],
            [130, 44],
            [188, 73],
          ];
        chart =
          '<g stroke="var(--muted)" stroke-width="1.5" stroke-linejoin="round"><path d="M160 4 Q171 8 171 39 L282 75 L283 87 L171 76 L167 112 L195 129 L195 137 L160 130 L125 137 L125 129 L153 112 L149 76 L37 87 L38 75 L149 39 Q149 8 160 4Z" fill="var(--chart-body)"/><path d="M160 12 V128 M55 79L145 69 M265 79L175 69 M149 39V77 M171 39V77" opacity=".45" stroke-dasharray="3 3"/><rect x="124" y="38" width="14" height="41" rx="6" fill="var(--chart-engine)"/><rect x="182" y="38" width="14" height="41" rx="6" fill="var(--chart-engine)"/></g>';
        chart +=
          wing
            .slice(0, a)
            .map((p) => dot(...p, gold, 2.9))
            .join('') +
          eng
            .slice(0, b)
            .map((p) => dot(...p, mint, 2.9))
            .join('');
        chart +=
          label(56, 115, '● 机翼', gold) +
          label(261, 115, '● 引擎', mint) +
          label(160, 155, '模拟数据 · 每个点代表 10 架飞机');
        stats = [
          ['机翼中弹', a * 10 + ' 架'],
          ['引擎中弹', b * 10 + ' 架'],
        ];
        note = [
          '返航的飞机中，90% 的弹孔在机翼。能据此判断机翼更危险吗？',
          '两处各中 100 架。只看返航样本，就看不到两处原本相同的中弹次数。',
          '引擎中弹后有 90% 未能返航。越可能导致坠落的弹孔，反而越难在返航样本中看到。',
        ][v];
        break;
      }
      case 'L2-13': {
        axis = false;
        unit = f(x);
        let p = x * (1 - x);
        for (const [i, t, u] of [
          [0, '总数为 2', 1 / 3],
          [1, '首位为 1', p],
        ]) {
          const y = 37 + 55 * i;
          chart +=
            label(40, y + 5, t) +
            rect(84, y - 8, 216, 16, 'var(--rule)') +
            rect(84, y - 8, (216 * u) / 0.4, 16, i ? gold : mint);
        }
        chart += label(190, 137, '条件概率     0 ～ 0.4');
        stats = [
          ['给定总数', '1 / 3'],
          ['给定首位', f(p, 4)],
        ];
        note = '绿色条始终不动。金色条随 θ 改变，说明只知道第一位时，后两次结果仍能提供关于 θ 的信息。';
        break;
      }
      case 'L3-16':
      case 'hw4q6': {
        const uniform = id === 'L3-16',
          a = v / 10,
          m = uniform ? 2 : 1,
          start = uniform ? 1 : -1,
          end = start + 3,
          t = (m - start) / 3;
        let R = (b) => (uniform ? (b >= 2 ? (2 / b) ** 3 : 0) : b <= 1 ? Math.exp(3 * (b - 1)) : 0);
        unit = f(a, 1);
        chart =
          curve(R, start, end, 1, mint, false, uniform ? m : start, uniform ? end : m) +
          line(uniform ? 10 : 210, 131, uniform ? 110 : 310, 131, mint, 2.5) +
          dot(10 + 300 * t, 21, mint, 3.5) +
          dot(10 + 300 * t, 131, mint, 4) +
          dot(10 + 300 * t, 131, 'var(--read-bg)', 2.5) +
          vline((a - start) / 3) +
          dot(10 + 100 * (a - start), 131 - 110 * R(a)) +
          label(16, 150, start) +
          label(10 + 300 * t, 150, 'θ = ' + m) +
          label(304, 150, end);
        stats = [
          ['可行条件', uniform ? 'θ ≥ 2' : 'θ ≤ 1'],
          ['相对似然', f(R(a), 3)],
        ];
        note =
          a === m
            ? '边界上的实心点给出最大值。空心点表示从不可行的一侧靠近边界时，似然仍然为零。'
            : R(a) === 0
              ? '这个 θ 排除了样本中的 ' + m + '，整组观测的联合密度为零。'
              : uniform
                ? '上界放得越宽，三个观测的联合密度越小。试着靠近最小可行上界 2。'
                : '下界右移时似然上升，直到碰到最小的观测值 1。';
        break;
      }
      case 'L3-57': {
        const loss = (t) => (1 - t) ** 2 + 0.25 * t * t;
        unit = f(x);
        chart =
          curve(loss) +
          vline(x) +
          dot(10 + 300 * x, 131 - 110 * loss(x)) +
          label(26, 149, 'a = 0') +
          label(290, 149, 'a = 1') +
          label(223, 27, 'MSE', mint);
        stats = [
          ['偏差平方', f((1 - x) ** 2, 4)],
          ['方差', f(0.25 * x * x, 4)],
        ];
        note =
          'MSE = ' +
          f(loss(x), 5) +
          '。' +
          (v === 80
            ? '这里达到最小值，比无偏估计低了 20%。'
            : v === 100
              ? '此时偏差为零。往左移一点，哪一项变得更快？'
              : v < 80
                ? '收缩过多，偏差平方的增加已超过方差的下降。'
                : '再向左移一点，看看总误差能否继续下降。');
        break;
      }
      case 'L4-9': {
        const a = v / 10,
          c = 1.644854,
          F = (h) => (t) => Math.exp(-0.5 * (t - h) ** 2);
        unit = f(a, 1);
        chart =
          curve(F(0), -5, 9, 1, mint, false, -5, 9) +
          curve(F(a), -5, 9, 1, gold, true, c, 9) +
          curve(F(a), -5, 9, 1, gold, false, -5, 9) +
          vline((c + 5) / 14) +
          label(10 + (300 * (c + 5)) / 14, 149, '1.645');
        stats = [
          ['检验大小', '5%'],
          ['拒绝概率', pct(cdf(a - c))],
        ];
        note =
          (a === 0
            ? '两条曲线重合，右尾恰好是 5%。'
            : a < 0
              ? '在零假设内部，拒绝概率比边界处更小。'
              : '真实均值越大，落在临界值右侧的概率越大。') +
          '绿色曲线固定在 θ₀，金色阴影表示当前的拒绝概率。';
        break;
      }
      case 'L5-3': {
        axis = false;
        let z = [1.644854, 1.959964, 2.575829][v],
          N = 36,
          k = 0,
          seed = 48167;
        function rnd() {
          seed = (16807 * seed) % 2147483647;
          return seed / 2147483647;
        }
        chart = '<path d="M5 75H315" stroke="currentColor" stroke-dasharray="3 3"/>';
        for (let j = 0; j < N; j++) {
          let y = Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd()),
            c = Math.abs(y) <= z ? mint : gold;
          if (c === mint) k++;
          let a = 9 + j * 8.6,
            b = 75 - y * 12;
          chart +=
            '<path stroke="' +
            c +
            '" stroke-width="2" d="M' +
            a +
            ' ' +
            (b - 12 * z) +
            'v' +
            24 * z +
            '"/>' +
            dot(a, b, c, 2.5);
        }
        chart += label(160, 154, '虚线为真值 0 · 金色区间未覆盖');
        stats = [
          ['覆盖真值', k + ' / ' + N],
          ['实际比例', pct(k / N)],
        ];
        note = '同一批模拟数据，置信水平越高，区间越宽。有限次实验的命中比例不必等于名义置信水平。';
        break;
      }
      case 'L5-11':
      case 'hw9q5': {
        axis = false;
        unit = f(x);
        const two = id === 'L5-11',
          z = two ? 1.959964 : 1.644854,
          px = (t) => 160 + (t - 2) * 28;
        const ok = two ? Math.abs(x - 2) <= z : x <= 2 + z,
          ok2 = two ? ok : x >= 2 - z;
        function row(y, t, a, b, val, name) {
          const color = val >= a && val <= b ? gold : 'var(--chart-red)';
          return (
            label(160, y - 17, t) +
            line(10, y, 310, y, 'var(--muted)') +
            line(px(a), y, px(b), y, mint, 5) +
            dot(px(val), y, color, 5) +
            label(160, y + 21, name, color)
          );
        }
        chart = two
          ? row(38, '样本均值的接受域  [' + f(x - z) + ', ' + f(x + z) + ']', x - z, x + z, 2, 'x̄ = 2') +
            row(116, 'μ 的置信区间  [0.04, 3.96]', 2 - z, 2 + z, x, 'μ₀ = ' + unit)
          : row(38, '(b) 左尾检验  ·  θ₀ ≤ 3.645', -3, 2 + z, x, 'θ₀ = ' + unit) +
            row(116, '(c) 右尾检验  ·  θ₀ ≥ 0.355', 2 - z, 7, x, 'θ₀ = ' + unit) +
            label(18, 43, '◀', mint) +
            label(302, 121, '▶', mint);
        stats = two
          ? [
              ['双侧检验', ok ? '不拒绝' : '拒绝'],
              ['区间含 μ₀', ok ? '是' : '否'],
            ]
          : [
              ['(b) 左尾', ok ? '不拒绝' : '拒绝'],
              ['(c) 右尾', ok2 ? '不拒绝' : '拒绝'],
            ];
        note = two
          ? '上下两行调换了数据和参数的位置。|2−μ₀| = ' +
            f(Math.abs(x - 2)) +
            (ok ? '，两行的点都在区间内。' : '，两个红点都在区间外。')
          : !ok
            ? 'θ₀ 太大，样本均值 2 落入左尾，(b) 拒绝。'
            : !ok2
              ? 'θ₀ 太小，样本均值 2 落入右尾，(c) 拒绝。'
              : '金点落在两条绿线的共同范围内，两个单侧检验都不拒绝。';
        break;
      }
      case 'L6-9': {
        let a = v / 2,
          beta = (a, b) => {
            let m = a + b === 2 ? 0.5 : (a - 1) / (a + b - 2);
            return (t) => (t / m) ** (a - 1) * ((1 - t) / (1 - m)) ** (b - 1);
          },
          p = (8 + a) / (v + 10);
        unit = v;
        chart =
          curve(beta(a, a), 0, 1, 1.12, mint) +
          curve(beta(a + 8, a + 2), 0, 1, 1.12, gold) +
          vline(p) +
          label(15, 149, '0') +
          label(305, 149, '1');
        stats = [
          ['先验权重', pct(v / (v + 10))],
          ['后验均值', f(p, 3)],
        ];
        note =
          '绿色为先验，金色为后验，均按峰高归一。虚线是后验均值。当前后验为 Beta(' +
          (a + 8) +
          ', ' +
          (a + 2) +
          ')。';
        break;
      }
      case 'L6-27': {
        const a = v / 10,
          r = 1.959964 * Math.SQRT2,
          lo = a - r,
          hi = a + r,
          F = (t) => Math.exp((-t * t) / 2);
        unit = f(a, 1);
        chart =
          curve(F, -8, 8, 1, mint, false, -8, 8) +
          curve(F, -8, 8, 1, gold, true, lo, hi) +
          vline((lo + 8) / 16) +
          vline((hi + 8) / 16) +
          label(160, 150, 'Z = 0') +
          label(26, 150, '−8') +
          label(299, 150, '8');
        stats = [
          ['后验概率', '95%'],
          ['频率覆盖率', pct(cdf(hi) - cdf(lo))],
        ];
        note =
          '覆盖要求 ' +
          f(lo) +
          ' ≤ Z ≤ ' +
          f(hi) +
          '。' +
          (a === 0
            ? '此时阴影居中，覆盖率达到最高。'
            : '真值离 0 越远，满足条件的金色面积越小，后验区间内的后验概率仍为 95%。');
        break;
      }
      case 'L7-17': {
        const R = (t) => (t * (1 - t)) / 100,
          c = 1 / 484;
        unit = f(x);
        chart =
          curve(R, 0, 1, 0.0028) +
          curve(() => c, 0, 1, 0.0028, gold) +
          vline(x) +
          dot(10 + 300 * x, 131 - (110 * R(x)) / 0.0028, mint) +
          dot(10 + 300 * x, 131 - (110 * c) / 0.0028) +
          label(20, 150, '0') +
          label(300, 150, '1');
        stats = [
          ['样本比例风险', f(R(x), 6)],
          ['收缩估计风险', f(c, 6)],
        ];
        note =
          '绿色为样本比例，金线为收缩估计。' +
          (R(x) > c
            ? '此处收缩估计风险更小。移到两端，比较次序会反过来。'
            : '这里样本比例更准，但绿色曲线在中间的峰值高于金线。');
        break;
      }
      case 'L8-20': {
        let a = v / 10;
        unit = f(a, 1);
        axis = false;
        for (let j = 0; j < 3; j++) {
          let px = 60 + j * 100,
            b = 76 + (1 - j) * a * 13;
          chart +=
            label(px, 155, '组 ' + (j + 1)) +
            '<path d="M' +
            (px - 23) +
            ' ' +
            b +
            'h46" stroke="' +
            gold +
            '" stroke-width="2"/>';
          for (let i = -1; i <= 1; i++) chart += dot(px + i * 8, b + i * 13);
        }
        stats = [
          ['组间平方和', f(6 * a * a)],
          ['F 统计量', f(3 * a * a)],
        ];
        note =
          '横线表示组均值，各组内部三个点的相对距离固定。组间差距加倍时，组间平方和与 F 值都会变成四倍。';
        break;
      }
      case 'L8-34': {
        const raw = (t) => 1 - 0.95 ** t,
          adj = (t) => 1 - (1 - 0.05 / t) ** t;
        unit = v;
        chart =
          curve(raw, 1, 60, 1, gold, false, 1, 60) +
          curve(adj, 1, 60, 1, mint, false, 1, 60) +
          vline((v - 1) / 59) +
          dot(10 + (300 * (v - 1)) / 59, 131 - 110 * raw(v)) +
          dot(10 + (300 * (v - 1)) / 59, 131 - 110 * adj(v), mint) +
          label(19, 150, '1') +
          label(292, 150, '60 次') +
          label(46, 19, '100%');
        stats = [
          ['未校正 FWER', pct(raw(v))],
          ['校正后 FWER', f(100 * adj(v), 2) + '%'],
        ];
        note =
          '金线按每次 5% 计算。绿线将每次的水平降为 ' +
          f(5 / v, 3) +
          '%。独立假设下可精确计算这两条曲线，相关检验不能直接套用。';
        break;
      }
      case 'L9-11':
      case 'L10-57': {
        axis = false;
        const fit = id === 'L9-11',
          X = [-2, -1, 0, 1, 2],
          Y = [-1, -2, 0, 2, 1];
        if (!fit) {
          X.push([5, 5, 0][v]);
          Y.push([4, -2, -3][v]);
        }
        const n = X.length,
          sum = (arr) => arr.reduce((a, b) => a + b, 0),
          mx = sum(X) / n,
          my = sum(Y) / n,
          sxx = sum(X.map((t) => (t - mx) ** 2));
        const b = fit ? v / 10 : sum(X.map((t, i) => (t - mx) * Y[i])) / sxx,
          a = my - b * mx;
        const px = (t) => (fit ? 160 + t * 59 : 96 + t * 40),
          py = (t) => 81 - t * 16,
          hi = fit ? 2 : 5;
        chart =
          line(10, 81, 310, 81, 'var(--muted)', 0.7) + line(px(0), 6, px(0), 155, 'var(--muted)', 0.7);
        if (!fit) chart += line(px(-2), py(-1.6), px(5), py(4), mint, 2, '5 3');
        chart += line(px(-2), py(a - 2 * b), px(hi), py(a + hi * b), gold, 2);
        X.forEach((t, i) => {
          if (fit) chart += line(px(t), py(Y[i]), px(t), py(b * t), mint, 2);
          chart += dot(px(t), py(Y[i]), i === 5 ? gold : pale, i === 5 ? 5 : 3.5);
        });
        if (fit) {
          unit = f(b, 1);
          stats = [
            ['残差平方和', f(10 * b * b - 16 * b + 10)],
            ['残差之和', '0'],
          ];
          note =
            '绿色竖线标出残差的大小。' +
            (v === 8
              ? '此处平方和最小。五个点中只有原点恰好落在直线上。'
              : '残差之和始终为 0，正负会相抵。比较平方和才能分出拟合好坏。');
        } else {
          stats = [
            ['新点杠杆值', f(1 / n + (X[5] - mx) ** 2 / sxx, 3)],
            ['新斜率', f(b, 3)],
          ];
          note =
            '绿虚线是原拟合，金线是加入 (' +
            X[5] +
            ', ' +
            Y[5] +
            ') 后的拟合。' +
            [
              '两条线重合。点虽远，残差为零。',
              '杠杆值没变，偏离原直线后，斜率甚至改变了符号。',
              '新点处于横坐标中心，只改变截距，斜率仍为 0.8。',
            ][v];
        }
        break;
      }
      case 'L9-52': {
        let a = v / 10,
          r = (t) => Math.sqrt(1 / 12 + (t * t) / 20) * 2.22814,
          s = (t) => Math.sqrt(1 + 1 / 12 + (t * t) / 20) * 2.22814;
        unit = f(a, 1);
        axis = false;
        for (let [F, c] of [
          [s, gold],
          [r, mint],
        ]) {
          let poly = [];
          for (let j = -50; j <= 50; j++) poly.push([160 + j * 3, 78 - j * 0.43 - F(j / 10) * 11]);
          for (let j = 50; j >= -50; j--) poly.push([160 + j * 3, 78 - j * 0.43 + F(j / 10) * 11]);
          chart +=
            '<polygon fill="' +
            c +
            '" fill-opacity=".17" stroke="' +
            c +
            '" stroke-width="1.6" points="' +
            poly.join(' ') +
            '"/>';
        }
        chart += vline((a + 5) / 10) + label(160, 150, 'x̄ = 0');
        for (const [F, c] of [
          [s, gold],
          [r, mint],
        ])
          for (const sign of [-1, 1]) chart += dot(160 + 30 * a, 78 - a * 4.3 + sign * F(a) * 11, c, 3);
        stats = [
          ['均值区间半宽', f(r(a))],
          ['预测区间半宽', f(s(a))],
        ];
        note =
          '绿色内带估计平均响应，金色外带预测单个新观测。两者在设计中心最窄。新观测含有额外噪声，在中心也保留较大的半宽。';
        break;
      }
      case 'L10-66': {
        let R = (t) => 1 / (1 - t * t);
        unit = f(x);
        chart =
          curve(R, 0, 0.99, 51, mint, false, 0, 0.99) +
          vline(x / 0.99) +
          dot(10 + (300 * x) / 0.99, 131 - (110 * R(x)) / 51) +
          label(20, 149, '0') +
          label(292, 149, '0.99');
        stats = [
          ['方差膨胀倍数', f(R(x))],
          ['斜率差的方差', f(2 / (1 - x))],
        ];
        note =
          '曲线表示 VIF。此时斜率和的方差为 ' +
          f(2 / (1 + x)) +
          '。当两列趋于相同，数据仍能识别斜率和，却越来越难区分各自的贡献。';
        break;
      }
      case 'hw7q6': {
        const c = Math.sqrt(1 - x);
        unit = v + '%';
        for (const [F, color] of [
          [(t) => 2 * t, mint],
          [(t) => 3 * t * t, gold],
        ])
          chart += curve(F, 0, 1, 3, color) + curve(F, 0, 1, 3, color, true, c, 1);
        chart += vline(c) + label(17, 150, '0') + label(155, 150, 'c = ' + f(c, 4)) + label(305, 150, '1');
        stats = [
          ['H₀ 右尾', pct(x)],
          ['H₁ 右尾', f(100 * (1 - c ** 3), 2) + '%'],
        ];
        note =
          '绿色直线是 f₀，金色曲线是 f₁。门槛 c = ' +
          f(c, 4) +
          ' 由 H₀ 确定，改用 H₁ 计算同一右尾的概率就得到功效。';
        break;
      }
      case 'hw11q3': {
        const a = v / 10,
          R = (t) => (9 * t * (1 - t) + a * a * (1 - 2 * t) ** 2) / (9 + 2 * a) ** 2;
        unit = f(a, 1);
        chart =
          curve((t) => (t * (1 - t)) / 9, 0, 1, 0.045, mint) +
          curve(R, 0, 1, 0.045, gold) +
          label(20, 150, '0') +
          label(160, 150, 'p = 0.5') +
          label(300, 150, '1');
        stats = [
          ['端点风险', f(R(0), 5)],
          ['中点风险', f(R(0.5), 5)],
        ];
        note =
          '绿线为样本比例，金线为 Bayes 估计。' +
          (v === 15
            ? '金线水平，风险恒为 1/64，此时再用常风险贝叶斯定理。'
            : v < 15
              ? '中间高、两端低。增大 a 试试。'
              : '两端高、中间低。收缩过强使端点偏差变大。');
        break;
      }
      case 'hw13q1': {
        const a = v / 10;
        axis = false;
        unit = f(a, 1);
        chart =
          rect(46, 14, 57, 132, mint, 0.34) +
          rect(217, 14, 57, 132, mint, 0.34) +
          rect(103, 14, 114, 33, gold, 0.5) +
          rect(103, 113, 114, 33, gold, 0.5);
        for (let i of [-1, 1])
          chart +=
            line(46, 80 + 33 * i, 274, 80 + 33 * i, pale, 1, '3 3') +
            line(160 + 57 * i, 14, 160 + 57 * i, 146, pale, 1, '3 3') +
            label(31, 84 - 33 * i, i) +
            label(160 + 57 * i, 158, i);
        chart +=
          line(46, 80, 274, 80, pale, 1) +
          line(160, 14, 160, 146, pale, 1) +
          label(290, 84, 'u') +
          label(160, 11, 'v') +
          dot(188.5, 80 - 33 * a, gold, 5);
        stats = [
          ['固定 u', '0.50'],
          ['仅 A₁₃ 发生', Math.abs(a) > 1 ? '是' : '否'],
        ];
        note =
          '绿区是 A₁₂，金区是 A₁₃ 中超出 A₁₂ 的部分。' +
          (Math.abs(a) > 1
            ? '点已进入金区，附近还有一整片满足条件的取值。'
            : '把 |v| 调到大于 1，观察点落在哪一块。');
        break;
      }
    }

    return {
      chart:
        '<svg class="plot" role="img" aria-label="' +
        note +
        '" viewBox="0 0 320 160">' +
        (axis
          ? '<path d="M10 10V131H310M10 76H310" fill="none" stroke="var(--muted)" opacity=".4" stroke-width=".8"/>'
          : '') +
        chart +
        '</svg>',
      stats: stats.map(([a, b]) => '<div>' + a + '<b>' + b + '</b></div>').join(''),
      note,
      unit,
    };
  }

  for (const lab of document.querySelectorAll('[data-lab]')) {
    const input = lab.querySelector('input[type="range"]');
    const choices = lab.querySelectorAll('[data-case]');
    function render(value) {
      const { chart, stats, note, unit } = draw(lab.dataset.lab, value);
      lab.querySelector('[data-plot]').innerHTML = chart;
      lab.querySelector('[data-values]').innerHTML = stats;
      lab.querySelector('[data-note]').textContent = note;
      if (input) {
        lab.querySelector('output').value = unit;
        input.setAttribute('aria-valuetext', unit);
      }
      choices.forEach((button) =>
        button.setAttribute('aria-pressed', Number(button.dataset.case) === value)
      );
    }
    if (input) {
      input.addEventListener('input', () => render(input.valueAsNumber));
      render(input.valueAsNumber);
    } else {
      choices.forEach((button) =>
        button.addEventListener('click', () => render(Number(button.dataset.case)))
      );
      render(Number(lab.querySelector('[aria-pressed="true"]').dataset.case));
    }
    lab.querySelector('[data-experiment]').hidden = false;
  }
})();
