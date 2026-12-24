// 编号与教材纸质目录一致。00-00、02-00 是章前导读，01-13、01-14 是章末工具页。
// 片段键为“源文件编号.原稿二级标题编号”，与新页码无关。空标题表示将原稿中的
// 三级标题提升一层。按知识点取片段，避免靠行号切断定理、表格、代码或公式。
const chapters = ['预备知识', '马氏链', '跳过程', '布朗运动'];

// 手写笔记第 61–64 页接在 §2.2 的排队模型处。以下各节从第 65 页起独立成篇。
const continuation = [
  ['02-03', '2.3 常返性'],
  ['02-04', '2.4 正常返与不变分布'],
  ['02-05', '2.5 逆过程与可逆分布'],
  ['03-01', '3.1 高斯分布与高斯过程'],
  ['03-02', '3.2 布朗运动的定义与 Lévy 构造'],
  ['03-03', '3.3 不变原理'],
  ['03-04', '3.4 布朗轨道的性质'],
  ['03-05', '3.5 位势理论'],
  ['03-06', '3.6 布朗桥与 O–U 过程'],
  ['03-07', '3.7 随机积分与随机微分方程'],
];
export const supplementIds = ['02-02', ...continuation.map(([id]) => id)];

const plan = [
  ['00-00', '课程导读与随机过程简史', [
    ['01.1', '课程信息'], ['01.2', '北大概率方向课程地图'], ['01.3', '随机过程简史与研究版图'],
    ['01.4', '时间与状态的分类'], ['01.5', '预备知识自学清单'], ['records', '课程记录与作业'],
  ]],
  ['00-01', '0.1 概率空间', [['02.space', '样本空间、事件与概率']]],
  ['00-02', '0.2 随机变量及其独立性', [['02.variables', '随机变量与分布函数']]],
  ['00-03', '0.3 期望与收敛性', [
    ['02.1.2', '四种收敛与 Borel–Cantelli 引理'], ['02.1.3', '极限与期望的交换'],
  ]],
  ['00-04', '0.4 条件概率、条件分布与条件期望', [['02.1.4', '条件分布与重期望公式']]],
  ['00-05', '0.5 随机过程', [
    ['02.1.5', '随机过程作为随机元'], ['02.1.6', '分布与轨道两种视角'],
  ]],
  ['01-01', '1.1 定义与例子', [
    ['02.2'], ['02.3', '马氏链的极限与联合分布'], ['03.1', '从一步转移到多步转移'],
    ['03.2', '有限维联合分布'], ['03.3', '马氏性'], ['03.4', '$n$ 步转移概率与 C-K 方程'],
    ['03.5', '马氏链的构造'],
  ]],
  ['01-02', '1.2 不变分布与可逆分布', [
    ['03.6'], ['04.1', '配称测度与细致平衡'], ['04.2', '逆过程与可逆性'],
    ['04.3', '例 1.2.12　生灭链'], ['04.4', 'Kolmogorov 环条件'],
    ['04.5', '例 1.2.14　$\\mathbb Z$ 上的一维紧邻随机游动'],
    ['04.6', '访问频率与更新定理'], ['04.7', '$P^n$ 的极限（例 1.2.18）'],
  ]],
  ['01-03', '1.3 状态的分类', [['05.1']]],
  ['01-04', '1.4 首达时与强马氏性', [
    ['05.2'], ['06.1', '强马氏性的严格表述与证明'],
  ]],
  ['01-05', '1.5 常返性', [['06.2'], ['07.1', '常返判据与常返类的闭性']]],
  ['01-06', '1.6 击中概率', [['07.2'], ['07.3', '用击中概率判别常返性']]],
  ['01-07', '1.7 格林函数', [['07.4'], ['08.1']]],
  ['01-08', '1.8 遍历定理与正常返', [
    ['08.2'], ['09.1', '从访问频率到不变分布'], ['09.2', '正常返与不变分布'],
    ['09.3', '遍历定理'], ['09.4', '平均回访时间与遍历定理的应用'],
  ]],
  ['01-09', '1.9 强遍历定理', [
    ['09.5'], ['10.1', '耦合误差与 Wright–Fisher 模型'], ['10.2', '正常返但有周期'],
    ['10.3', '零常返情形'], ['10.4', '不可约链中 $p_{ij}^{(n)}$ 的极限'],
  ]],
  ['01-10', '1.10 收敛速度', [
    ['10.5'], ['11.1', 'Dobrushin 准则与指数收敛的证明'], ['10.cutoff', 'Cutoff 现象（Persi Diaconis，1980 年代）'],
  ]],
  ['01-11', '1.11 分支过程', [['11.2']]],
  ['01-12', '1.12 综合练习题（课堂选题）', [['13.4']]],
  ['01-13', '记号与结论总览', [['00.guide']]],
  ['01-14', '题型与方法速查', [['review.guide']]],
  ['02-00', '跳过程导引', [['11.3']]],
  ['02-01', '2.1 泊松过程', [
    ['11.4'], ['12.1', '到达时刻与计数过程'], ['12.2', '无记忆性、独立增量与马氏性'],
    ['12.3', '基于均匀分布与泊松分布的构造'], ['12.4', '泊松流的合并与细分'],
  ]],
  ['02-02', '2.2 跳过程的定义及其转移概率', [
    ['12.5'], ['13.1', '从 Q 矩阵还原跳转规则'], ['12.holding', '嵌入链与等待时间'],
    ['13.2', '跳过程的构造与非爆炸条件'],
    ['13.3', '纯生过程、Yule 过程与生灭过程'], ['13.5', '非爆炸判据小结'], ['ch02-02'],
  ]],
  ...continuation.map(([id, label]) => [id, label, [['ch' + id]]]),
];

// 每篇原稿开头的要点按条目归入对应小节。作业、时间通知另放在导读中。
// 每条恰好分配一次，条数变化时停止生成，提醒维护者核对新稿。
const summaryTargets = {
  '01': '00-00 00-00 00-00 00-00 00-05',
  '02': '00-00 00-05 01-01 01-01 01-01',
  '03': '01-01 01-01 01-01 01-01 01-02 01-02 records',
  '04': '01-02 01-02 01-02 01-02 01-02 01-02 records',
  '05': '01-03 01-03 01-04 01-04 01-04 records 01-03',
  '06': '01-04 01-04 01-05 01-05 01-05 records',
  '07': '01-06 01-06 01-06 01-06 01-07 01-07 records',
  '08': '01-07 01-07 01-07 01-07 01-08 01-08 01-08 01-07 records',
  '09': '01-08 01-08 01-08 01-08 01-08 01-08 01-09 records records',
  '10': '01-09 01-09 01-09 01-09 01-09 01-10',
  '11': '01-10 01-11 02-00 02-01 records',
  '12': '02-01 02-01 02-01 02-01 02-01 02-02 02-02',
  '13': '02-02 02-02 02-02 02-02 02-02 02-02 01-12',
};

export const sectionURL = id => '/stochastic/sections/ch' + id + '.html';

function link(id, text, anchor = '') {
  return '[' + text + '](' + sectionURL(id) + anchor + ')';
}

const exercises = [
  ['01-02', '时间反转链与双向平稳链', 'reverse'],
  ['01-05', '有限闭集与常返类', 'closed'],
  ['01-08', '给定模式的出现频率', 'frequency'],
];

function tidy(text) {
  return text.trim().replace(/(?:\n+---\s*)+$/, '').trim();
}

function divide(text, marker) {
  const i = text.indexOf(marker);
  if (i < 0) throw new Error('未找到拆分位置 ' + marker);
  return [tidy(text.slice(0, i)), tidy(text.slice(i))];
}

function sectionText(key, title, text) {
  if (key.startsWith('ch')) return text;
  // 去掉旧讲义内部的 4.1 等小标题序号，保留定理号、题号及教材节号。
  const clean = text.replace(/^(#{2,5}) +(?:\d+\.\d+\.?|\d+\.) +/gm, '$1 ');
  if (title) return '## ' + title + '\n\n' + clean;
  if (key.endsWith('.guide')) return clean;
  return clean.replace(/^###/gm, '##');
}

function pieces(text, pattern) {
  const [preface, ...rest] = text.split(pattern);
  const sections = [];
  for (let i = 0; i < rest.length; i += 2) sections.push([rest[i], tidy(rest[i + 1])]);
  return { preface: tidy(preface), sections };
}

function splitPrerequisites(parts) {
  const { preface, sections } = pieces(parts.get('02.1'), /^### 1\.(\d+) [^\n]+\n/gm);
  if (preface || sections.map(([id]) => id).join('') !== '123456') {
    throw new Error('预备知识的原稿标题有变化');
  }
  parts.delete('02.1');
  const [[, basics], ...rest] = sections;
  const [space, variables] = divide(basics, '- **分布函数**');
  parts.set('02.space', space + '\n\n' +
    '可以把一次试验拆成三个问题。哪些结果可能发生？哪些事件可以讨论？每个事件有多大概率？它们分别对应 $\\Omega$、$\\mathcal F$ 和 $P$。\n\n' +
    '例如连续抛两次硬币，样本点记录两次的先后顺序。“恰有一次正面”是由两个样本点组成的事件。下一节把正面出现的次数记作随机变量。');
  parts.set('02.variables', variables + '\n\n' +
    '## 从单个随机变量到独立性\n\n' +
    '在两次抛硬币的例子中，正面次数把每个样本点映到 0、1 或 2。若两次抛掷相互独立，两次都出现正面的概率等于两次各自出现正面的概率之积。' +
    '对离散随机变量，检验独立性可以逐项比较联合分布列与边缘分布列的乘积。');
  for (const [id, body] of rest) parts.set('02.1.' + id, body);
}

function splitExercises(parts) {
  // 第 13 讲的新课在第二章，习题及证明提示都属于第一章。
  const [notices, tips] = divide(parts.get('13.notice'), '### 🎯');
  parts.set('13.notice', notices);
  let text = parts.get('13.4');
  for (const [index, [id, label, anchor]] of exercises.entries()) {
    const heading = new RegExp('^### 4\\.' + (index + 1) + ' (.+)$', 'm');
    if (!heading.test(text)) throw new Error('习题标题有变化：' + label);
    text = text.replace(heading, '### $1\n{: #' + anchor + '}\n\n' +
      link(id, '回顾 §' + id.split('-').map(Number).join('.') + ' 的相关知识'));
  }
  const row = parts.get('13.5').match(/^\| 作业 \| ([^|]*) \| — \|$/m);
  if (!row) throw new Error('未找到第一章作业小结');
  parts.set('13.5', parts.get('13.5').replace(row[0], ''));
  parts.set('13.4', '本节沿用教材 §1.12 的章末练习位置，收录课堂讲评的三道题。题目分别出自 §1.2、§1.5 和 §1.8，页码和题号沿用原出处。\n\n' +
    text + '\n\n### 证明与答题要点\n\n' + row[1] + '\n\n' + tips.slice(tips.indexOf('\n')).trim());
}

// 复习页从题型直接回到定义或定理，过期的考试安排与课程通知一起保存。
function organizeReview(parts) {
  const [intro, rest] = divide(parts.get('review.guide'), '## 0. 考试信息');
  const [exam, topics] = divide(rest, '## 1. ');
  const references = {
    A: [1], B: [3], C: [2, 8], D: [6, 7], E: [5, 6], F: [5, 8], G: [8, 9], H: [10], I: [11],
  };
  const linked = topics.replace(/^### 题型 ([A-I])　.*$/gm, (heading, code) => {
    const links = references[code].map(n => {
      const id = '01-' + String(n).padStart(2, '0');
      return link(id, '§' + plan.find(([key]) => key === id)[1]);
    });
    return heading + '\n\n' + links.join(' · ');
  });
  parts.set('review.guide', intro + '\n\n' + linked);
  return exam.replace('## 0. 考试信息', '**期中考试信息汇总**');
}

function organizeTransitions(parts) {
  const [rate, cutoff] = divide(parts.get('10.5'), '### 5.4 ');
  parts.set('10.5', rate);
  parts.set('10.cutoff', cutoff.replace(/^### 5\.4 .*\n/, '').trim());
  const [clocks, holding] = divide(parts.get('12.5'), '### 5.3 ');
  parts.set('12.5', clocks);
  parts.set('12.holding', holding.replace(/^### 5\.3 .*\n/, '').trim());

  // 保留原稿按有限访问次数求和的推导，补明常返时怎样处理无穷次访问。
  const supplement = String.raw`> **补注**　上面的按值求和适用于 $V_j$ 几乎处处有限的情形。若可能访问无穷多次，对每个 $m\ge1$ 用同样的强马氏性分解可得 $P_i(V_j\ge m)=P_i(\tau_j<\infty)P_j(V_j\ge m)$。对 $m$ 求和，利用 $E_iV_j=\sum_{m\ge1}P_i(V_j\ge m)$，结论仍成立。若从 $i$ 无法到达 $j$，直接有 $G_{ij}=0$。`;
  const [proof, limits] = divide(parts.get('08.1'), '### 1.3 ');
  parts.set('08.1', proof + '\n\n' + supplement + '\n\n' + limits);
}

function updateReferences(text) {
  return text
    .replace('（第 1–11 讲，第 1 章全部）', '')
    .replace('对应各讲笔记（01–09）', '第一章各小节')
    .replace(/`00_记号与结论总览\.md`/, link('01-13', '记号与结论总览'))
    .replace('见第 0 节', '见“读记号的三条规律”')
    .replaceAll('第 1 讲说', '课程导读中说')
    .replace('第 12 讲布置的', '11 月 5 日布置的')
    .replace('（第 12 讲）', '（见 ' + link('02-01', '§2.1 泊松过程') + '）')
    .replace('🔮 预告：两三节后会证明', link('01-04', '§1.4') + ' 将证明')
    .replace('🔮 预告（下讲）：Kolmogorov 的判据；与', '下文的 Kolmogorov 环条件可以和')
    .replace('的类比（环路积分', '类比（环路积分')
    .replace('第 5 讲的命题', link('01-05', '§1.5 的命题'))
    .replace('先由第 5 讲得', '先由 ' + link('01-05', '§1.5') + ' 得')
    .replace('见第 4 讲', '见 ' + link('01-02', '§1.2'))
    .replace('两者的证明在下一讲。', '两者的证明见下文。')
    .replace('沿用上讲的集合', '沿用指数间隔构造中的集合')
    .replace('🔮 下次接着讲：如何由', '接下来考察如何由')
    .replace('得到 $X_t$，以及转移概率 $P(t)$。', '得到 $X_t$，为讨论转移概率 $P(t)$ 做准备。')
    .replace('## 回顾\n', '## 格林函数与访问次数\n')
    .replace('本讲没有明说', '当时没有明说')
    .replaceAll('本讲作业', '作业')
    .replace(/\[第 12 讲\]\([^)]+\.md\)/g, '[11 月 5 日的课程记录](#record-2026-11-05)');
}

export function assembleSections(sources, supplements) {
  const parts = new Map();
  const recaps = new Map(plan.map(([id]) => [id, []]));
  const dates = [];
  const put = (key, text) => {
    if (!text || parts.has(key)) throw new Error('片段为空或重复：' + key);
    parts.set(key, text);
  };

  for (const [key, source] of sources) {
    if (key === '00' || key === 'review') {
      put(key + '.guide', source.trim());
      continue;
    }
    const { preface, sections } = pieces(source, /^## (.+)\n/gm);
    const date = preface.match(/\d{4}-\d{2}-\d{2}/)?.[0];
    if (!date) throw new Error('未找到课堂日期：' + key);
    for (const [heading, body] of sections) {
      const number = heading.match(/^(\d+)\. /)?.[1];
      const id = number ?? (heading.startsWith('📢 考试与作业') ? 'notice' : null);
      if (!id) throw new Error('未识别的标题：' + heading);
      put(key + '.' + id, body);
    }
    const summary = parts.get(key + '.0').split('\n').filter(Boolean);
    const targets = summaryTargets[key]?.split(' ');
    if (!targets || targets.length !== summary.length) throw new Error('要点数量有变化：' + key);
    const reminders = [];
    summary.forEach((line, i) => {
      if (targets[i] === 'records') reminders.push(line);
      else recaps.get(targets[i]).push(line);
    });
    parts.delete(key + '.0');
    dates.push({ key, date, preface, reminders });
  }

  splitPrerequisites(parts);
  splitExercises(parts);
  organizeTransitions(parts);
  const exam = organizeReview(parts);

  // 原稿在单窗口模型处只有预告。保留思考题，将例子接在这里，再从非爆炸小结转入轨道概率。
  for (const [id, text] of supplements) put('ch' + id, text.trim());
  const [examples, transition] = divide(parts.get('ch02-02'), '## 转移概率与转移速率');
  const [models, queue] = divide(parts.get('13.3'), '### 排队系统');
  const [questions] = divide(queue, '> 🔮 **补充（非课堂内容，供预习）**');
  parts.set('13.3', [models, questions.replace(/^### 排队系统.*\n/, '### 排队系统\n'), examples].join('\n\n'));
  parts.set('13.5', divide(parts.get('13.5'), '🔮 下次课')[0]);
  parts.set('ch02-02', transition);
  recaps.set('02-02', [
    ...recaps.get('02-02').map(line => line.replace('排队系统（只提了一下）', '单窗口与多窗口排队、接触过程')),
    '- **转移概率**　按跳数分解轨道。短时间内至少两跳的概率为 $o(t)$，所以 $P\'(0+)=Q$。',
  ]);

  // 把授课日期、来源和时效性通知与知识点分开，保留作业勘误等原始信息。
  const records = dates.map(({ key, date, preface, reminders }) => {
    const notice = parts.get(key + '.notice');
    parts.delete(key + '.notice');
    return ['<strong id="record-' + date + '">' + date + '</strong>', preface,
      reminders.join('\n'), notice].filter(Boolean).join('\n\n');
  });
  records.push(exam);
  put('records', '<details markdown="1">\n<summary>查看 2026 年秋季的课堂来源、作业与考试通知</summary>\n\n' +
    records.join('\n\n---\n\n') + '\n\n</details>');

  const pages = plan.map(([id, label, blocks]) => {
    const [order, seq] = id.split('-');
    const body = blocks.map(([key, title]) => {
      if (!parts.has(key)) throw new Error('未找到片段或已使用：' + key);
      const text = sectionText(key, title, parts.get(key));
      parts.delete(key);
      return text;
    });
    const recap = recaps.get(id);
    if (recap.length) {
      const summary = '## 要点回顾\n\n' + recap.join('\n');
      if (id === '00-00') body.splice(-1, 0, summary);
      else body.push(summary);
    }
    const exercise = exercises.find(([topic]) => topic === id);
    if (exercise) body.push('**对应练习**　' + link('01-12', exercise[1], '#' + exercise[2]));
    if (id === '01-12') body.push('**复习工具**　' + link('01-13', '记号与结论总览') + ' · ' + link('01-14', '题型与方法速查'));
    if (id === '01-13') body.push('**配套复习**　' + link('01-14', '题型与方法速查'));
    return {
      id, order, seq, label, chapter: chapters[Number(order)], permalink: sectionURL(id),
      sources: id === '00-00' ? [...sources.keys()].filter(key => key !== '00')
        : [...new Set(blocks.map(([name]) => name.split('.')[0]))],
      text: updateReferences(body.join('\n\n')),
    };
  });
  if (parts.size) throw new Error('尚未归入教材小节：' + [...parts.keys()].join('、'));
  return pages;
}
