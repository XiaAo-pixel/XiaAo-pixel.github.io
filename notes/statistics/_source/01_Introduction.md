---
layout: note
kind: note
title: "第一章　统计思维与因果判断"
course: statistics
order: 1
date: 2027-01-01
---

## 1.1 导学与复习提示

<p class="stats-links" markdown="span">[速查与勘误](/statistics/ch01-06.html) · [精选作业](/statistics/ch01-07.html)</p>

<h3 id="L1-1" markdown="span">P1　统计思维与因果判断（Introduction）</h3>

**导言：为什么学习《数理统计》，以及如何用统计思维看世界**

<p class="muted" markdown="span">Lecture 1 Roadmap &amp; Course Orientation（2026 年秋季学期 · 周晓华）</p>

同学们好！欢迎来到北京大学 2026 年秋季学期<strong>《数理统计》（Mathematical Statistics）</strong>的第一堂课：<strong>Lecture 1: Introduction（引言）</strong>。本课程由周晓华讲席教授主讲，上课时间与地点：<strong>2026 年 9 月 7 日（周一）15:10–17:00（理教 309），双周周三 13:00–14:50（理教 309）</strong>。在翻开定理与证明之前，Lecture 1 先用 23 页（P1–P23）带大家回答四个根本问题：

-   <strong>这门课学什么、怎么学？（P2–P5）</strong>：明确考核权重、经典教材、九大板块与批判性三问；
-   <strong>统计学如何在现实中改变世界？（P6–P15）</strong>：剖析临床试验、南丁格尔极区图、<em>Moneyball</em>、零售预测与质量检测五大真实案例；
-   <strong>统计学与纯粹数学有何本质不同？（P16–P18）</strong>：理解统计学度量不确定性的本质与 Wild &amp; Pfannkuch 统计思维四维度；
-   <strong>不懂统计思维会掉进什么陷阱？（P19–P23）</strong>：借助二战战机弹孔（幸存者偏差）与脊髓灰质炎（混杂伪相关）建立因果警惕。

![统计思维与因果判断知识结构图 · 图 1](fig/lecture-01-01.png){: width="1500" height="854" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错预警：全讲阅读与概念衔接提醒**

本讲重在建立统计直觉与问题意识，阅读时请注意区分三组贯穿全学期的基础概念：

1.  <strong>样本（Sample）vs. 总体（Population）</strong>：观测到的只是有限、可能带偏倚的样本（如抽检产品、返航战机），统计推断旨在还原未知总体规律或参数 $$\theta$$。
2.  <strong>关联/预测（Association / Prediction）vs. 因果（Causation）</strong>：沃尔玛靠预测关联即可科学备货，但新药审批、公共卫生干预与军机加固必须依赖因果机制。
3.  <strong>随机化实验（RCT）vs. 观测性数据（Observational Data）</strong>：新药试验通过随机分配切断混杂路径，而流行病学历史记录天然潜伏着混杂因子。

</div>

<h3 id="L1-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 23 页（<strong>P1–P23</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   <strong>四大核心模块</strong>：全讲梳理为 <strong>4 大核心模块</strong> + <strong>导言路线图</strong> + <strong>全讲速查表</strong>，系统涵盖<strong>教学大纲、课程九大板块与批判性思维</strong>（M1）、<strong>现实世界中的统计学五大经典案例</strong>（M2）、<strong>统计学本质、与数学之别及统计思维四维度</strong>（M3）以及<strong>统计学的误用：幸存者偏差与伪相关陷阱</strong>（M4）。
-   <strong>案例剖析与图表重绘</strong>：五大真实案例及两大经典认知陷阱均置于琥珀色案例框内，统计机制与方法论剖析在框外分步展开；将原幻灯片中的南丁格尔极区图、质量控制图、Wild–Pfannkuch 统计思维四维度架构图、二战战机幸存者偏差模型与脊髓灰质炎混杂因果 DAG 图全部以高清矢量 TikZ 图形重构。
-   <strong>严谨自洽与易错点拨</strong>：全篇兼顾直觉启发与数理统计的严谨表述（如面积编码与半径编码的几何陷阱、$$p$$ 值语义、条件独立性与混杂偏倚、条件概率视角下的幸存者偏差），可独立作为课程导学与复习讲义使用；原课件中的公式、符号与文字勘误集中附于文末附录。

<h3 id="L1-modules" markdown="span">按课件页码阅读</h3>

-   [P2–5　课程大纲、九大板块与批判性思维](/statistics/ch01-02.html)
-   [P6–15　现实世界中的统计学五大经典案例](/statistics/ch01-03.html)
-   [P16–18　统计学的本质、与数学之别及统计思维四维度](/statistics/ch01-04.html)
-   [P19–23　统计学的误用：幸存者偏差与因果伪相关陷阱](/statistics/ch01-05.html)

<h3 id="L1-cards" markdown="span">知识卡索引</h3>

-   [定义　教材与参考书体系（P2）](/statistics/ch01-02.html#c0)
-   [定义　批判性思维的定义与核心三问（P5）](/statistics/ch01-02.html#c1)
-   [定义　统计学的现代定义（Davidian &amp; Louis, 2012, Science，P16）](/statistics/ch01-04.html#c2)
-   [结论　数学与统计学的本质区别（Cobb, 1997，P17）](/statistics/ch01-04.html#c3)
-   [定义　维度 2：思维方式（Types of Thinking）与维度 4：性格特质（P18）](/statistics/ch01-04.html#c4)
-   [结论　核心金律：相关不等于因果（Correlation Does Not Imply Causation，P23）](/statistics/ch01-05.html#c5)

## 1.2 课程大纲与批判性思维

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch01-01.html) · [速查与勘误](/statistics/ch01-06.html) · [精选作业](/statistics/ch01-07.html)</p>

<p id="L1-m1" class="stats-module" markdown="span">模块 1　·　P2–5　·　Course Syllabus, Curriculum &amp; Critical Thinking</p>

本模块对应第 2 至 5 页（P2–P5）。我们先明确 2026 年秋季学期的授课团队、成绩考核与经典教材体系，随后鸟瞰整个学期九大知识板块的内在逻辑脉络，最后落脚到学习统计学的三大现实目标以及一切科学推断的起点——<strong>批判性思维（critical thinking）</strong>。

<h3 id="L1-2" markdown="span">P2–3　2026 年秋季学期教学大纲与课程九大板块</h3>

在正式进入概念与案例前，先来看本门课的基本教学安排（P2）：

-   <strong>主讲人</strong>：周晓华（`azhou@math.pku.edu.cn`），北京大学讲席教授。
-   <strong>成绩构成</strong>：期末考试（<strong>50%</strong>）、期中考试（<strong>30%</strong>）、平时作业（<strong>20%</strong>）。

![2026 年秋季学期教学大纲与课程九大板块 · 图 2](fig/lecture-01-02.png){: width="1500" height="133" loading="lazy" decoding="async" }

本课程选用的<strong>两本核心教材</strong>与<strong>两本经典参考书</strong>各自承担了鲜明的角色分工（P2）：

<div id="c0" class="definition" markdown="1">

<h4 markdown="span">定义　教材与参考书体系（P2）</h4>

1.  <strong>主教材一（经典数理统计理论）</strong>：G. Casella &amp; R. L. Berger，《统计推断》（<em>Statistical Inference</em>），第二版，Thomson Learning，2002 年。本书是国际数理统计研究生与高年级本科生的“圣经级”教材，重点支撑充分性、点估计、假设检验、置信区间、方差分析与线性回归等核心理论。
2.  <strong>主教材二（现代因果推断）</strong>：G. W. Imbens &amp; D. R. Rubin，《统计学、社会科学及生物医学中的因果推断》（<em>Causal Inference for Statistics, Social, and Biomedical Sciences</em>），剑桥大学出版社（2015）。由诺贝尔经济学奖得主 Imbens 与潜在结果框架奠基人 Rubin 合著，引领同学们从“相关性推断”迈向“因果效应估计”。
3.  <strong>参考书一（数据分析与直觉桥梁）</strong>：J. Rice，《数理统计与数据分析》（<em>Mathematical Statistics and Data Analysis</em>），第 3 版，Duxbury Advance Series，Thomson Learning，2007 年。长于结合真实数据集阐明统计思想。
4.  <strong>参考书二（现代统计与决策全景）</strong>：L. Wasserman，《统计学全览：统计推断简明教程》（<em>All of Statistics: A Concise Course in Statistical Inference</em>），Springer，2004 年。精炼现代，极有助于串联概率极限、非参数方法、贝叶斯统计与统计决策论。

</div>

基于上述书目，整个学期的<strong>课程内容（P3）</strong>由浅入深划分为九大板块：

| 阶段 | 课程板块（P3） | 核心回答的科学问题 |
| :--- | :--- | :--- |
| <strong>启蒙与降维</strong> | 1. 数理统计导论 <br /> 2. 数据降维原理 | 如何用充分、完备统计量无损压缩样本信息？ |
| <strong>经典推断三部曲</strong> | 3. 估计理论 4. 假设检验 <br /> 5. 置信集（区间） | 如何由样本构造最优估计、控制错误率并量化不确定性？ |
| <strong>多组与线性结构</strong> | 6. 方差分析 <br /> 7. 线性模型与回归 | 如何分解多因素变异并建模变量之间的定量关系？ |
| <strong>现代拓展与前沿</strong> | 8. 统计决策与贝叶斯统计 <br /> 9. 因果推断 | 如何在损失函数与先验下最优决策，并识别真实因果效应？ |

<div class="supp" markdown="1">

**直觉　为什么一门《数理统计》课要把“因果推断”纳入主教材？**

传统数理统计课程往往止步于线性回归与决策论，但周晓华教授将 Imbens &amp; Rubin（因果推断）直接列为教材并在最后收官，体现了现代统计学的核心共识：<strong>纯粹基于概率分布的关联分析，无法回答“如果采取某种干预会怎样”的反事实问题</strong>。今天我们在引言第 10 页（南丁格尔极区图）与第 19–23 页（幸存者偏差与脊髓灰质炎混杂案例）中埋下的伏笔，正会在期末因果推断专题中得到完整理论解答！

</div>

<h3 id="L1-4" markdown="span">P4–5　学习统计学的三大目标与批判性思维</h3>

很多同学初学数理统计时，容易陷入“只会背公式、算积分”的误区。事实上，无论你未来从事理论研究、金融量化、生物医药还是日常生活决策，学习统计学都有三个递进的根本目标（P4）：

1.  <strong>理解日常数字</strong>：在信息爆炸的时代，数字无处不在、无时不在（民意调查、GDP 增速、临床有效率、模型准确率），统计学教会我们读懂数字背后的分布与变异性；
2.  <strong>做出明智决策</strong>：在不确定条件下做出更理性的选择（例如选择新手机、选择大学专业、决定观看哪部电影，乃至商业投资与医疗方案选择）；
3.  <strong>培养<strong>批判性思维技能（critical thinking skills）</strong></strong>：养成清晰思考并主动质疑所获信息可靠性的习惯，不被表面数据牵着鼻子走。

<div id="c1" class="definition" markdown="1">

<h4 markdown="span">定义　批判性思维的定义与核心三问（P5）</h4>

按照 Scriven 和 Paul（2003）的经典界定：<strong>批判性思维（critical thinking）</strong>是<strong>主动且熟练地对所收集信息进行概念化、应用、分析、综合和评估的智力过程</strong>。

面对任何一条带有数字或统计结论的新闻、论文或商业报告，具备统计批判性思维的读者应当第一时间提出以下三个核心问题：

1.  <strong>这些数字从何而来？</strong>（数据生成机制与来源可靠性：是随机抽样、受控实验，还是自愿填报的问卷或商业营销口径？）
2.  <strong>他们询问或测量了多少人？</strong>（样本量 $$n$$ 有多大？小样本下的极端百分比极易由随机波动造成，缺乏统计显著性。）
3.  <strong>数据是否存在偏差的可能？</strong>（抽样框架是否遗漏关键群体？是否存在幸存者偏差、无应答偏差、测量误差或利益相关方的选择性报告？）

</div>

<div class="custom" markdown="1">

**易错　这“批判性三问”恰好对应数理统计的三大理论支柱！**

千万别把 P5 的三个问题仅仅看作口号，它们在后续理论课上都有严格的数学对应：

-   <strong>“从何而来”</strong> $$\longrightarrow$$ 独立同分布（i.i.d.）抽样假设、随机化试验设计（RCT）与因果识别前提；
-   <strong>“测量了多少人”</strong> $$\longrightarrow$$ 估计量方差 $$\operatorname{Var}(\hat{\theta}) = O(n^{-1})$$、大数定律、中心极限定理与假设检验功效（Power）；
-   <strong>“是否存在偏差”</strong> $$\longrightarrow$$ 估计量的期望偏差 $$\operatorname{Bias}(\hat{\theta}) = \mathbb{E}[\hat{\theta}] - \theta$$、选择偏差（Selection Bias）与混杂偏差（Confounding Bias）。

</div>

## 1.3 现实世界中的五个统计案例

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch01-01.html) · [速查与勘误](/statistics/ch01-06.html) · [精选作业](/statistics/ch01-07.html)</p>

<p id="L1-m2" class="stats-module" markdown="span">模块 2　·　P6–15　·　Statistics in the Real World: Five Classic Cases</p>

本模块对应第 6 至 15 页（P6–P15）。统计理论从来不是象牙塔里的纯符号游戏，而是从人类解决生死攸关与复杂决策问题的需求中生长出来的。我们先通过 P6 的十二大领域全景图确立视野，再深入剖析医学临床试验、南丁格尔护理改革、棒球统计学 <em>Moneyball</em>、沃尔玛零售预测与工业质量控制五大真实案例。

<h3 id="L1-6" markdown="span">P6–7　全景应用图谱与生物医学临床试验</h3>

第 6 页（P6）展示了一幅经典的<strong>统计学应用全景图</strong>：以数据分析与不确定性探索为核心，统计学辐射至社会运行的<strong>十二大领域</strong>：

-   <strong>生命健康与社会治理</strong>：医疗卫生与医学（临床试验、流行病学、遗传学、公共卫生）、政府与公共政策（人口普查分析、环境政策、犯罪统计）、教育（教育研究、政策评估、标准化测试）、社会科学（社会学、心理学、政治学）；
-   <strong>科学与工程前沿</strong>：科学与技术（天文学、气候科学、机器学习与人工智能）、工程（产品设计与开发、可靠性工程、过程优化）、信息技术与网络安全（网络流量分析、软件测试、用户行为分析）、环境科学（野生动物保护、污染监测与控制、气候建模）；
-   <strong>商业、金融与文体</strong>：商业与经济学（市场研究、质量控制、风险管理、预测）、金融（投资分析、信用评分）、交通运输与物流（交通流分析、供应链管理、路径优化）、体育（运动表现分析、伤病预测与预防）。

在所有应用领域中，<strong>生物医学（Biostatistics）</strong>是对统计严谨性要求最高、也与人类生命最息息相关的领域之一：

<div class="example" markdown="1">

<h4 markdown="span">例题　新药审批与医学研究中的统计验证（P7）</h4>

几乎每一项现代医学研究背后都离不开统计学：从发现疾病的危险因素，到验证新药的安全性和有效性。在一种新药获得美国食品药品监督管理局（FDA）或中国国家药品监督管理局（原 CFDA / 现 NMPA）批准上市之前，研发团队必须提交严格的统计学证据证明该药物确实安全有效。临床上是如何设计并分析这类试验的？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

现代临床试验依靠<strong>试验设计</strong>与<strong>假设检验</strong>两大支柱来隔离主观偏见与随机噪声：

1.  <strong>随机对照试验（Randomized Controlled Trial, RCT）</strong>： 将符合入组标准的患者<strong>随机分配</strong>到<strong>治疗组（Treatment Group，接受新药）</strong>或<strong>安慰剂组/对照组（Placebo / Control Group）</strong>。之所以必须强调“随机分配”，是因为唯有随机化才能在概率意义上保证两组患者在年龄、性别、基础病情、生活习惯等已知及未知的潜在混杂因素上达到均衡，从而把“组间疗效差异”干净地归因于新药本身。
2.  <strong>统计分析与 <strong>$$p$$ 值（p-value）</strong></strong>： 研究人员在比较两组康复率（或生存率）时，先设立原假设 $$H_0$$：“新药与安慰剂疗效无差异（观测到的差异完全由随机抽样误差导致）”。随后计算 $$p$$ 值——即在 $$H_0$$ 成立（结果仅由偶然因素导致）的前提下，观测到当前这样大甚至更极端疗效差异的概率。当 $$p$$ 值小于预设显著性水平（例如 $$\alpha = 0.05$$）时，我们就认为“若新药真的无效，如此显著的改善几乎不可能仅凭运气发生”，从而拒绝 $$H_0$$，支持新药有效。

</details>

<div class="custom" markdown="1">

**易错　千万别把 $$p$$ 值理解反了！**

P7 将 $$p$$ 值通俗解释为“结果由偶然因素导致的概率”，在严谨的频率学派假设检验（Lecture 4）中，这一表述的准确含义是<strong>条件概率</strong>：

$$
p\text{-value} = \mathbb{P}_{H_0}\!\left(\text{出现当前样本或更极端结果} \mid H_0 \text{ 为真}\right).
$$

它<strong>不是</strong> $$\mathbb{P}(H_0 \text{ 为真} \mid \text{当前数据})$$！把条件方向弄反（即所谓“检察官谬误”）是医学与社会科学论文中最常见的统计错误之一。

</div>

<h3 id="L1-8" markdown="span">P8–10　弗洛伦斯·南丁格尔与克里米亚极区图（Coxcomb Chart）</h3>

统计学家不仅在实验室里演算公式，有时一张极具冲击力的统计图表就能挽救成千上万条生命。弗洛伦斯·南丁格尔（Florence Nightingale, 1820–1910）在大众眼中是“提灯女神”与现代护理学创始人，但她同时也是英国皇家统计学会历史上第一位女性会员、杰出的应用统计学家。

<div class="example" markdown="1">

<h4 markdown="span">例题　克里米亚战争中的医院死亡率改革与极区图（P8–P10）</h4>

1854–1856 年克里米亚战争期间，前线英军医院伤亡惨重。南丁格尔带领护理团队进驻战地医院后，敏锐地怀疑士兵大量死亡并非主要源于战场枪炮创伤，而是源自医院内部恶劣的卫生条件（污水、通风不良、未洗手消毒引发的传染病）。为了推动保守的英国军政高层改革医院规程，她需要搜集无可辩驳的实证数据，并找到一种让非专业官员一眼看懂的可视化表达。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

南丁格尔的统计实践堪称“数据收集 $$\to$$ 干预改革 $$\to$$ 因果可视化”的典范：

1.  <strong>系统性数据收集与医疗改革（P8–P9）</strong>： 她像生物学家在野外采集蝴蝶和化石标本一样，在克里米亚建立起专门的数据收集团队，逐月登记伤亡与患病士兵人数，并推行洗手、清洁水源、改善通风与下水道等现代医院卫生规程。这一基于证据的卫生干预使战地医院的士兵死亡率从惊人的 <strong>42% 骤降至 2%</strong>。

2.  <strong>用于因果对比的<strong>极区图（Polar Area Diagram / Coxcomb Chart）</strong>（P10）</strong>： 南丁格尔在 1858 年绘制了著名的两幅对比玫瑰图（亦称鸡冠图 Coxcomb）：<strong>右侧圆盘</strong>代表第一年（1854 年 4 月–1855 年 3 月，即她刚抵达并尚未全面推行卫生干预前）；<strong>左侧圆盘</strong>代表第二年（1855 年 4 月–1856 年 3 月，即卫生干预实施之后）。每个圆盘被等分为 $$12$$ 个中心角为 $$30^\circ$$ 的扇形楔（wedge），每个楔形对应一个月，<strong>楔形的面积</strong>严格正比于该月死亡人数，并用三种颜色区分死因：

    -   <strong>蓝色区域</strong>：因克里米亚恶劣卫生条件导致的<strong>可预防传染病</strong>（preventable zymotic diseases）死亡——在第一年占据压倒性面积，远超战场阵亡；
    -   <strong>红色区域</strong>：战场创伤（wounds）导致的直接死亡；
    -   <strong>黑色/深灰区域</strong>：其他原因（other causes）导致的死亡。

下图按南丁格尔极区图的视觉原理重构了干预前后两年的对比示意图（以面积比例直观展现疾病死亡的断崖式下降）：

![弗洛伦斯·南丁格尔与克里米亚极区图（Coxcomb Chart） · 图 3](fig/lecture-01-03.png){: width="1500" height="618" loading="lazy" decoding="async" }

</details>

<div class="custom" markdown="1">

**易错　极区图绘制的几何陷阱：面积比例 vs. 半径比例**

在中心角固定为 $$\theta = 2\pi/12 = \pi/6$$ 的扇形中，面积公式为 $$A = \frac{1}{2}r^2\theta$$。若有人误将<strong>半径 $$r$$</strong> 直接取为死亡人数 $$N$$，扇形面积会按 $$N^2$$ 平方级暴涨，从而在视觉上严重失真！南丁格尔严谨地令<strong>面积 $$A \propto N$$</strong>，即半径必须取平方根比例 $$r \propto \sqrt{N}$$。此外，将前后两年的同口径月份并列比较，本质上构成了因果推断中<strong>前后对比设计（Before–After Comparison）</strong>的雏形。

</div>

<h3 id="L1-11" markdown="span">P11–12　体育分析革命：《点球成金》（Moneyball）与棒球统计学</h3>

统计学在商业与竞技体育中最著名的破圈案例，莫过于 2011 年改编成奥斯卡提名传记电影《点球成金》（<em>Moneyball</em>）的真实故事。

<div class="example" markdown="1">

<h4 markdown="span">例题　以低预算击败豪门的奥克兰运动家队（P11–P12）</h4>

2002 年美国职棒大联盟（MLB）赛季，奥克兰运动家队（Oakland Athletics）总经理比利·比恩（Billy Beane）面临严峻的资源约束：球队薪资预算只有纽约扬基等传统豪门的一半甚至三分之一，且刚失去了多名核心明星球员。按照传统球探看重身体天赋、打击率与明星光环的做法，球队绝无可能买得起一流阵容。比恩该如何突破资金瓶颈、组建一支具备争冠竞争力的球队？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

比恩彻底颠覆了“凭直觉选人”的传统球探模式，转而采用源于数据分析先驱比尔·詹姆斯（Bill James）的<strong>棒球统计学（Sabermetrics）</strong>方法：

1.  <strong>批判传统主观指标，重建胜场预测模型（P12）</strong>： 传统球探严重依赖对球员身体特质和所谓“无形品质”的主观评估，通常只盯住<strong>击球率（Batting Average）</strong>、<strong>打点（RBI）</strong>，以及投手的<strong>胜场数（Wins）</strong>和<strong>自责分率（ERA）</strong>。比恩团队则运用<strong>线性回归（Linear Regression）</strong>对海量历史比赛数据建模，追问一个根本的统计问题：<strong>究竟哪些可测量的技术统计真正能预测球队得分与获胜？</strong>

2.  <strong>发现市场定价偏差（每美元胜场最大化）</strong>： 回归分析表明，传统球市严重低估了<strong>保送与上垒率（OBP）</strong>、长打能力等真正贡献得分的技能，同时对防守和运气成分掺杂严重的“胜场数”等指标给出了虚高溢价。于是比恩专挑“真实胜场贡献高但被市场低估”的球员，实现<strong>“每美元购买的胜场数（wins per dollar）最大化”</strong>。

3.  <strong>三大现代棒球统计学核心指标（P12）</strong>：

    -   <strong>加权上垒率（wOBA, Weighted On-Base Average）</strong>：按不同进攻结果（四坏保送、一垒打、二垒打、三垒打、本垒打）对真实得分的线性回归权重加权计算，比简单算术平均的打击率精确得多；
    -   <strong>独立投手指标（FIP, Fielding Independent Pitching）</strong>：剥离队友守备好坏与球场运气，仅基于投手自身完全能控制的三振、保送、触身球与被本垒打数量评估投球实力；
    -   <strong>胜场贡献值（WAR, Wins Above Replacement）</strong>：综合打击、跑垒、守备与投球，衡量一名球员相比同位置“可轻易替代的替补球员”能为球队多赢多少场比赛。

</details>

<h3 id="L1-13" markdown="span">P13–15　消费品零售预测与工业抽样质量检测</h3>

最后两个现实案例分别来自大型连锁零售业与现代制造业，它们直观展现了统计学在<strong>预测决策</strong>与<strong>抽样推断</strong>中的日常威力。

<div class="example" markdown="1">

<h4 markdown="span">例题　沃尔玛的飓风备货与工业大批量产品质检（P13–P15）</h4>

1.  <strong>消费品零售（P13–P14）</strong>：沃尔玛（Walmart）每天在全球门店产生海量交易与气象关联数据。管理层需要决定：在不同的时间节点，应当向哪一家门店配发、上架哪一种商品？例如，当气象部门向美国佛罗里达州发布飓风预警时，后台数据库显示当地顾客对<strong>草莓味 Pop-Tarts（蛋挞饼干）</strong>的购买需求出现显著激增。
2.  <strong>工业质量检测（P15）</strong>：一家制造企业每天生产成千上万件产品，必须确保整批产品质量合格。然而由于成本与破坏性检测（如材料断裂载荷 Break load）的限制，工厂不可能逐一全检。企业该如何基于有限检测作出整批放行或拒收的决策？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

这两个案例分别对应统计学的两大基础职能——<strong>数据挖掘预测</strong>与<strong>抽样质检控制</strong>：

1.  <strong>基于预测关联的精准供应链调度（P13–P14）</strong>： 沃尔玛发现“飓风预报 $$\longleftrightarrow$$ 草莓味 Pop-Tarts 销量暴涨”的强关联模式后，便依天气预报提前将该商品调运至佛罗里达门店。

    <div class="custom" markdown="1">

    **老师点拨（Intuition）：预测问题 vs. 因果问题的边界**

    对于“提前备货卖零食”这类<strong>预测问题（Prediction）</strong>，只需稳定相关性即可盈利；但“服药治病”或“改革医院卫生”属于干预，必须依赖<strong>因果推断（Causation）</strong>！

    </div>

2.  <strong>抽样推断与统计质量控制图（P15）</strong>： 面对海量产品，工厂抽取一小部分<strong>样本（sample）</strong>进行测试。若样本均值与波动落在设定控制界限（$$\text{Mean} \pm 3\,\mathrm{SD}$$ 及上下验收界限 UAL/LAL）内，则推断该批次满足质量验收标准并放行。

    ![消费品零售预测与工业抽样质量检测 · 图 4](fig/lecture-01-04.png){: width="1500" height="508" loading="lazy" decoding="async" }

</details>

<div class="custom" markdown="1">

**易错　样本合格 $$\neq$$ 批次内 100% 每件都绝对合格**

通俗地说“样本通过测试即假定整批产品合格”，在验收抽样中必须牢记<strong>抽样伴随着两类风险</strong>——生产者风险（好批被误拒）与消费者风险（含超标次品的批次被误放行）。样本合格意味着<strong>没有充分证据拒绝“该批合格率达标”的原假设</strong>，而非保证绝对零次品。

</div>

## 1.4 统计思维的四个维度

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch01-01.html) · [速查与勘误](/statistics/ch01-06.html) · [精选作业](/statistics/ch01-07.html)</p>

<p id="L1-m3" class="stats-module" markdown="span">模块 3　·　P16–18　·　Nature of Statistics, vs. Mathematics &amp; Four Dimensions</p>

本模块对应第 16 至 18 页（P16–P18）。看过了众多生动的现实案例之后，我们上升到学科方法论的高度，追问三个核心问题：究竟什么是统计学？它与纯粹数学在研究目标和思维方式上有何本质差异？一位成熟统计学家大脑中的“统计思维”究竟由哪四个维度构成？

<h3 id="L1-16" markdown="span">P16–17　什么是统计学？它与纯粹数学有何本质区别？</h3>

首先，让我们来看现代统计学界最常引用的权威定义之一——由时任美国统计学会（ASA）主席 Marie Davidian 与前任主席 Thomas A. Louis 于 2012 年联合发表在《科学》（<em>Science</em>）杂志上的经典阐述（P16）：

<div id="c2" class="definition" markdown="1">

<h4 markdown="span">定义　统计学的现代定义（Davidian &amp; Louis, 2012, <em>Science</em>，P16）</h4>

<strong>统计学（Statistics）</strong>是一门<strong>从数据中学习、测量、控制和沟通不确定性（learning from data, measuring, controlling, and communicating uncertainty）</strong>的科学；它因此提供了驾驭科学和社会进步所必需的导航。

随着学术界、企业和政府日益依赖<strong>数据驱动的决策（data-driven decision-making）</strong>，统计学在科学发现、商业智能与公共政策中的枢纽地位将愈加关键，社会对高水平统计专业人才的需求也持续扩大。

</div>

很多数学系出身的同学在初学《数理统计》时，常常疑惑：“既然我们每天也在证定理、算分布、求极大似然和极限分布，那统计学不就是概率论或应用数学的一个分支吗？”第 17 页（P17）引用统计教育大家 George Cobb（1997）的深刻洞见，给出了最精辟的区分：

<div id="c3" class="theorem" markdown="1">

<h4 markdown="span">结论　数学与统计学的本质区别（Cobb, 1997，P17）</h4>

1.  <strong>学科定位不同</strong>：尽管统计学源于数学，但它是一门独立的<strong>方法论学科（methodological discipline）</strong>；它不局限于发展自身的形式体系，而是致力于为其他学科提供一套连贯的思想和工具来处理真实数据。

2.  <strong>数学的角色不同</strong>：在纯数学中，研究者关注<strong>数学结构本身</strong>（公理、推导与内在和谐）；而在统计学中，数学结构仅仅是发展统计理论以<strong>解决实际问题</strong>的工具。

3.  <strong>核心对比格言</strong>：

    <strong>数学家</strong>倾向于获得<strong>“近似问题的精确答案”</strong> ｜ <strong>应用统计学家</strong>倾向于获得<strong>“精确问题的近似答案”</strong>。

</div>

<div class="supp" markdown="1">

**直觉　如何深刻理解“近似问题的精确答案 vs. 精确问题的近似答案”？**

-   <strong>为什么数学追求“近似问题的精确答案”？</strong> 面对复杂混乱的物理或社会现实，纯粹数学往往先剥离噪声、做出高度理想化的公理假设（从而把真实世界“近似”为一个干净的抽象模型），然后在这个理想模型里推导出毫无误差、绝对精确的闭式解或定理。
-   <strong>为什么统计学追求“精确问题的近似答案”？</strong> 统计学家必须直面医疗临床、经济波动或工业生产中那个“真实、精确但充满随机性与测量误差的问题”本身，无法为了求闭式解而篡改现实数据；因此，我们借助抽样分布、置信区间、大样本渐近逼近等数学工具，给出带有不确定性度量（如标准误、$$p$$ 值）的可靠近似答案！

</div>

<h3 id="L1-18" markdown="span">P18　统计思维的四个维度（Wild &amp; Pfannkuch 框架）</h3>

既然统计思维不等同于纯数学演绎，那么它包含哪些可拆解、可训练的要素？第 18 页（P18）展示了著名统计教育学家 Chris Wild 与 Maxine Pfannkuch 提出的<strong>统计思维四维度经典模型（Four Dimensions of Statistical Thinking）</strong>：研究周期（维度 1）、思维方式（维度 2）、疑问周期（维度 3）与性格特质（维度 4）。

下面我们先用矢量循环图清晰重构<strong>维度 1（研究周期 PPDAC）</strong>与<strong>维度 3（疑问周期）</strong>两大动态闭环：

![统计思维的四个维度（Wild & Pfannkuch 框架） · 图 5](fig/lecture-01-05.png){: width="1500" height="1188" loading="lazy" decoding="async" }

在两大周期运转的背后，支撑研究者思维深度与科研品格的正是<strong>维度 2（思维方式）</strong>与<strong>维度 4（性格特质）</strong>（P18 右栏）：

<div id="c4" class="definition" markdown="1">

<h4 markdown="span">定义　维度 2：思维方式（Types of Thinking）与维度 4：性格特质（P18）</h4>

1.  <strong>维度 2：思维方式——一般类型（General）</strong>：

    -   <strong>策略性</strong>：提前计划、预知问题、充分认识现实约束条件；
    -   <strong>寻求解释</strong>与<strong>建立模型</strong>（先建立后使用）；
    -   <strong>应用方法</strong>：遵循先例、问题原型的识别和使用、使用解决问题的工具。

2.  <strong>维度 2：思维方式——统计思维的基本类型 / 基础（Fundamental）</strong>：

    -   <strong>认识到需要数据</strong>（用实证代替拍脑袋）；
    -   <strong>数据分析（改变表现形式以促进理解）</strong>：从真实系统中捕捉“测度”、改变数据表现形式（如图表变换）、从数据中传递信息；
    -   <strong>考虑变异（Variation）</strong>：发现和确认变异；为了预测、解释和控制而进行测量和建模；解释和处理变异；制定研究策略；
    -   <strong>用统计模型推理</strong>（基于聚合的推理）以及<strong>将统计与实际情境相联系</strong>（融合信息、专业知识与概念）。

3.  <strong>维度 4：性格特质（Dispositions）</strong>： 优秀统计学家与数据分析师需具备八项关键科学气质：<strong>怀疑精神</strong>、<strong>想象力</strong>、<strong>好奇心和觉察力</strong>（善于观察与注意细节）、<strong>接受力强</strong>（勇于接纳与既往观念冲突的新想法）、<strong>探究深层意义的倾向</strong>、<strong>逻辑性</strong>、<strong>参与度</strong>以及<strong>毅力</strong>。

</div>

## 1.5 幸存者偏差与混杂因素

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch01-01.html) · [速查与勘误](/statistics/ch01-06.html) · [精选作业](/statistics/ch01-07.html)</p>

<p id="L1-m4" class="stats-module" markdown="span">模块 4　·　P19–23　·　Misuses of Statistics: Survivorship Bias &amp; Spurious Correlation</p>

本模块对应第 19 至 23 页（P19–P23），是全讲最发人深省的高潮。统计方法如果用对了，能以少胜多、救死扶伤；但如果忽视了数据背后的生成机制与潜伏变量，看似客观的数据反而会把决策者引向南辕北辙的结论。我们将剖析统计学史上最负盛名的两大认知陷阱：<strong>二战战机幸存者偏差（Abraham Wald, 1943）</strong>与<strong>1952 年脊髓灰质炎与冰淇淋伪相关事件</strong>。

<h3 id="L1-19" markdown="span">P19–20　二战飞机弹孔与幸存者偏差（Abraham Wald, 1943）</h3>

统计学家 Abraham Wald 不仅是后期 Lecture 7 统计决策论的奠基人，在二战期间他还在哥伦比亚大学统计研究小组（SRG）留下了一个价值连城的实战分析案例：

<div class="example" markdown="1">

<h4 markdown="span">例题　二战美军战机装甲加固难题（P19–P20）</h4>

第二次世界大战期间（1943 年），美军希望为轰炸机增加更多装甲以降低被防空火力击落的概率，但受限于飞机的最大起飞重量限制，不可能把全身涂满厚钢板，因此必须精准判断：<strong>飞机上的哪些部位最需要加装装甲？</strong>

军方收集了所有执行任务后<strong>安全返航</strong>的飞机，仔细统计弹孔在各个部位（机翼、机身、尾部、引擎与油箱等）出现的频率。结果发现：返航飞机的机翼和机身上弹孔密密麻麻，而<strong>油箱和引擎部位几乎找不到任何弹孔</strong>。若仅观察这些返航样本，决策者应当在哪些部位加装装甲？为什么？

</div>

<aside class="stats-lab" id="lab-L1-19" data-lab="L1-19" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>换一批飞机，判断会变吗？</h4>

先根据返航样本判断该加固哪里，再切换到未能返航的飞机。

<div data-experiment hidden>
<div data-control><button type="button" data-case="0" aria-pressed="true">只看返航</button><button type="button" data-case="1" aria-pressed="false">所有出击</button><button type="button" data-case="2" aria-pressed="false">未能返航</button></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

设 200 架飞机各中一弹，机翼、引擎各中 100 架。前者有 90 架返航，后者只有 10 架。这组模拟数字让我们能直接算出中弹后的坠毁率。现实中还要考虑不同部位本来的中弹概率。

</details>

</aside>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

这个问题的核心突破口，在于看穿返航样本背后隐藏的<strong>幸存者偏差（Survivorship Bias）</strong>：

1.  <strong>直观错觉 vs. Wald 的反向洞察（P20）</strong>： 表面上看，返航飞机中弹最多的是机翼和机身，最容易让人产生“机翼最易受攻击、应优先加固机翼”的错觉。但 Abraham Wald 敏锐地反问：<strong>“那些从未在返航飞机上看到弹孔的油箱，难道真的是因为德军炮手瞄不准吗？”</strong> 恰恰相反——几乎所有有弹孔的部位（机翼、尾部），正说明飞机<strong>即便在这些部位被击中依然能够安全飞行并返航</strong>；而<strong>从未有任何返航飞机在油箱部位有弹孔，是因为油箱被击中的飞机当场爆炸坠毁，根本无法返航</strong>！
2.  <strong>因此，装甲应当加在返航样本中“弹孔最少”的部位（油箱与引擎）！</strong>

下面这张战机弹孔分布示意图直观对比了“我们能观测到的返航样本”与“被坠毁过程抹去的失踪样本”：

![二战飞机弹孔与幸存者偏差（Abraham Wald, 1943） · 图 6](fig/lecture-01-06.png){: width="1500" height="684" loading="lazy" decoding="async" }

</details>

<div class="supp" markdown="1">

**直觉　用条件概率一句话讲透幸存者偏差**

设事件 $$H$$ 表示“部位 $$R$$ 被敌方火力击中”，事件 $$S$$ 表示“战机成功返航（幸存）”。军方想要评估的是<strong>击中部位 $$R$$ 后的坠毁致死率</strong> $$\mathbb{P}(S^c \mid H)$$，但返航数据直接呈现的却是<strong>条件在幸存者上的被击中频率</strong> $$\mathbb{P}(H \mid S)$$！由贝叶斯公式：

$$
\mathbb{P}(S^c \mid H) = 1 - \mathbb{P}(S \mid H) = 1 - \frac{\mathbb{P}(H \mid S)\,\mathbb{P}(S)}{\mathbb{P}(H)}.
$$

若防空火力在各单位面积上的命中概率 $$\mathbb{P}(H)$$ 大致相当，那么返航样本中观测到的 $$\mathbb{P}(H \mid S)$$ 越低（甚至为 $$0$$），恰恰说明 $$\mathbb{P}(S \mid H)$$ 越低、即该部位中弹后的致命率 $$\mathbb{P}(S^c \mid H)$$ 越高！忽略数据缺失机制（非随机缺失，Missing Not at Random）就会掉进<strong>有偏样本（biased sample）</strong>的陷阱。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW1 第 1 题　返航样本与因果判断](/statistics/ch01-07.html#hw1q1)</p>

<h3 id="L1-21" markdown="span">P21–23　1952 年脊髓灰质炎与冰淇淋：混杂因子与“相关不等于因果”</h3>

除了抽样偏差之外，统计应用中最常见的另一类错误，是将两个变量在观测数据中的同步变化直接误判为因果关系。第 21 至 23 页讲述了一个载入流行病学史册的公共卫生真实插曲：

<div class="example" markdown="1">

<h4 markdown="span">例题　1952 年脊髓灰质炎流行期间的“冰淇淋禁令”（P21–P22）</h4>

1952 年美国爆发严重脊髓灰质炎（Polio，小儿麻痹症）大流行：当年约有 <strong>58,000 名</strong>美国儿童感染，超过 <strong>3,000 人</strong>死亡，两万余人留下终身瘫痪（P21）。在脊髓灰质炎疫苗尚未成功研制之前，各地卫生部门想方设法遏制疫情传播。

在此期间，流行病学监测数据呈现出一条惊人的规律：<strong>每当冰淇淋消费量增加时，脊髓灰质炎的新增病例数也随之同步增加</strong>。据此，北卡罗来纳州公共卫生办公室及奥廷退伍军人医院的营养专家本杰明·桑德勒博士（Dr. Benjamin Sandler）公开发出卫生警告，呼吁民众减少甚至禁止食用冰淇淋（P22）。这项基于真实数据的政策建议合理吗？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

事后的科学归因证明：这项“禁吃冰淇淋”的政策完全找错了对象（P23）。真正导致两者同涨同落的幕后推手是一个共同的原因——<strong>炎热天气</strong>：

1.  <strong>真实路径一</strong>：脊髓灰质炎病毒在夏季炎热天气中更为活跃（且高温促使儿童聚集游泳、戏水等增加粪口/接触传播机会），直接推高了发病率；
2.  <strong>真实路径二</strong>：同样的炎热天气也直接刺激了公众对冰淇淋的消费需求；
3.  <strong>虚假关联</strong>：冰淇淋本身既<strong>没有导致</strong>脊髓灰质炎，也<strong>没有促进</strong>病毒传播！人为禁止吃冰淇淋，丝毫不能改变炎热天气对病毒传播的影响，自然也无法遏制疫情。

在现代因果推断（课程第 9 板块 / Imbens &amp; Rubin 体系）的语言里，<strong>炎热天气</strong>扮演的正是<strong>混杂因子（Confounder / 混淆变量）</strong>的角色，它与两个观测变量构成了典型的“分叉结构”（Fork）因果有向无环图（DAG）：

![1952 年脊髓灰质炎与冰淇淋：混杂因子与“相关不等于因果” · 图 7](fig/lecture-01-07.png){: width="1500" height="453" loading="lazy" decoding="async" }

</details>

<div id="c5" class="theorem" markdown="1">

<h4 markdown="span">结论　核心金律：相关不等于因果（Correlation Does Not Imply Causation，P23）</h4>

用概率统计的语言精确刻画上述现象：设 $$Z$$ 表示气温，$$X$$ 表示冰淇淋销量，$$Y$$ 表示脊髓灰质炎发病率。在固定同一天气条件 $$Z$$ 时，吃不吃冰淇淋与是否患病是<strong>条件独立</strong>的，即 $$X \perp\!\!\!\perp Y \mid Z$$。但忽略 $$Z$$ 只看边缘联合分布时，由全协方差公式可得：

$$
\begin{align*}
  \operatorname{Cov}(X, Y)
  &= \mathbb{E}\!\big[\operatorname{Cov}(X, Y \mid Z)\big] + \operatorname{Cov}\!\big(\mathbb{E}[X\mid Z],\, \mathbb{E}[Y\mid Z]\big) \\
  &= \operatorname{Cov}\!\big(\mathbb{E}[X\mid Z],\, \mathbb{E}[Y\mid Z]\big) > 0,
\end{align*}
$$

因为 $$\mathbb{E}[X\mid Z]$$ 与 $$\mathbb{E}[Y\mid Z]$$ 均随气温 $$Z$$ 单调递增！由此产生了强烈的边缘正相关，即<strong>伪相关（spurious correlation）</strong>。

</div>

<div class="custom" markdown="1">

**易错　识别伪相关的三重思维防线（首尾呼应全讲）**

将 Module 1 的批判性三问、Module 2 的 RCT 试验与 Module 4 的两大陷阱串联起来，每当听到“$$A$$ 与 $$B$$ 高度相关，因此应当干预 $$A$$ 来改变 $$B$$”时，请立刻检查：

1.  <strong>是否存在混杂因子 $$Z$$？</strong>（如炎热天气同时驱动 $$X$$ 和 $$Y$$；唯有通过 RCT 随机化切断 $$Z \to X$$，或在观测数据中正确控制混杂，才能识别因果。）
2.  <strong>是否存在选择偏差 / 幸存者偏差？</strong>（如只观测返航战机 $$S=1$$ 的条件下统计弹孔，实质是在共同结果上做了条件化。）
3.  <strong>是否存在反向因果？</strong>（究竟是 $$X$$ 导致 $$Y$$，还是 $$Y$$ 反过来影响了 $$X$$？）

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW1 第 1 题　返航样本与因果判断](/statistics/ch01-07.html#hw1q1)</p>

## 1.6 速查与勘误

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch01-01.html) · [精选作业](/statistics/ch01-07.html)</p>

<h3 id="L1-summary" markdown="span">全讲速查</h3>

**Lecture 1：Introduction 全讲核心概念与思维速查表**

<h4 markdown="span">速查　一、课程框架、统计学本质与统计思维四维度</h4>

| 板块 / 概念 | 核心要点与经典表述 |
| :--- | :--- |
| <strong>教学大纲与考核（P2）</strong> | 期末考试 $$50\%$$、期中考试 $$30\%$$、作业 $$20\%$$；教材：Casella &amp; Berger（经典推断）、Imbens &amp; Rubin（因果推断）；参考书：Rice、Wasserman。 |
| <strong>课程九大板块（P3）</strong> | 导论 $$\to$$ 数据降维 $$\to$$ 估计理论 $$\to$$ 假设检验 $$\to$$ 置信区间 $$\to$$ 方差分析 $$\to$$ 线性模型与回归 $$\to$$ 统计决策与贝叶斯 $$\to$$ 因果推断。 |
| <strong>三大目标与批判三问（P4–5）</strong> | 目标：理解日常数字、做出明智决策、培养批判性思维（Scriven &amp; Paul, 2003）。三问：数字从何而来？测量了多少人？是否存在偏差？ |
| <strong>统计学定义（P16）</strong> | Davidian &amp; Louis (2012, <em>Science</em>)：从数据中学习、测量、控制和沟通不确定性的科学，为科学与社会进步提供导航。 |
| <strong>数学 vs. 统计学（P17）</strong> | Cobb (1997)：统计是方法论学科，数学结构仅是工具；<strong>数学家求近似问题的精确答案，统计学家求精确问题的近似答案</strong>。 |
| <strong>统计思维四维度（P18）</strong> | Wild &amp; Pfannkuch：1. 研究周期（PPDAC：问题–计划–数据–分析–结论）；2. 思维方式（一般类型 + 考虑变异、模型推理等基础统计思维）；3. 疑问周期（产生–寻找–解释–批判–决策）；4. 性格特质（怀疑、想象、好奇、接受力、探究、逻辑、参与、毅力）。 |

<h4 markdown="span">速查　二、五大现实案例与两大认知陷阱速查</h4>

| 案例 / 陷阱 | 统计方法核心与结论启示 |
| :--- | :--- |
| <strong>生物医学与 RCT（P7）</strong> | 新药审批（FDA/CFDA）需通过随机对照试验（RCT，治疗组 vs. 安慰剂组）并用 $$p$$ 值检验显著性，排除偶然波动与混杂。 |
| <strong>南丁格尔极区图（P8–10）</strong> | 克里米亚战争数据采集 + 卫生改革使死亡率从 $$42\%$$ 降至 $$2\%$$；极区图用<strong>扇形面积</strong>（$$r \propto \sqrt{N}$$）直观展示可预防疾病占死因主导。 |
| <strong>点球成金 Moneyball（P11–12）</strong> | Bill James / Billy Beane 用棒球统计学（线性回归）评估胜场贡献，最大化“每美元胜场”；核心指标：<strong>wOBA、FIP、WAR</strong>。 |
| <strong>沃尔玛预测与质检（P13–15）</strong> | 零售备货利用“飓风预报 $$\leftrightarrow$$ 草莓味 Pop-Tarts”预测关联；工业质检通过抽样与控制图（$$\mathrm{Mean}\pm 3\,\mathrm{SD}$$）推断整批合格性。 |
| <strong>二战战机幸存者偏差（P19–20）</strong> | Abraham Wald (1943)：返航样本是有偏样本，油箱零弹孔恰因中弹即坠毁（$$\mathbb{P}(H\mid S)\approx 0 \implies \mathbb{P}(S^c\mid H)$$ 极高），应加固弹孔最少部位。 |
| <strong>脊髓灰质炎伪相关（P21–23）</strong> | 1952 年冰淇淋与病例同增源于共同混杂因子“炎热天气”（$$X \leftarrow Z \to Y$$），条件独立 $$X \perp\!\!\!\perp Y \mid Z$$，<strong>相关不等于因果</strong>。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>$$p$$ 值的条件概率方向</strong>：$$p\text{-value} = \mathbb{P}_{H_0}(\text{当前或更极端结果} \mid H_0 \text{ 为真})$$，绝不可误解为“原假设为真的后验概率”。
-   <strong>极区图几何编码陷阱</strong>：固定圆心角时面积 $$A \propto r^2$$，绘图时必须令半径 $$r \propto \sqrt{\text{频数}}$$，切勿直接令 $$r \propto \text{频数}$$ 造成平方级视觉夸大。
-   <strong>预测关联与因果干预的界限</strong>：商业库存预测只需稳定相关性，但医疗治疗、政策禁令与装甲加固涉及干预，必须区分真实因果效应与伪相关。
-   <strong>抽样偏差 vs. 混杂偏差</strong>：幸存者偏差源于只观察到 $$S=1$$ 子集导致的<strong>选择偏差</strong>；冰淇淋案例源于未控制共同前因 $$Z$$ 导致的<strong>混杂偏差</strong>。两者都会扭曲统计结论，且不能靠单纯增大样本量 $$n$$ 来消除！

<h3 id="L1-errata" markdown="span">勘误与符号对照</h3>

**附录：原课件（Lecture 1）排版与表述汇总**

本讲义正文已采用严谨、清晰且高清重绘的矢量图表与表述。为便于需要对照原始课程 Slides（Lecture 1）的读者查阅，现将原课件中的页码、排版与表述细节按页集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 1，P1–P23）逐页排查清单</h4>

-   <strong>P1–P23（页脚总页数分母未更新）</strong>：本讲精简版实际共有 $$23$$ 页幻灯片，但每一页右下角页码分母仍统一显示为 `1 / 72` 至 `23 / 72`（沿用了完整版模板的页数分母）。
-   <strong>P2（末行底边裁切与中英文格式细节）</strong>：最底部参考书条目“`Inference），Springer，2004 年。`”紧贴页面下边缘，末行字符底部略有裁切；教材首条书名“《统计推断》”后半角间距略显突兀，次条作者缩写 `D.R. Rubin` 中 `D.` 与 `R.` 之间缺少空格。
-   <strong>P10、P15（历史插图与控制图清晰度）</strong>：P10 南丁格尔手绘极区图与 P15 质量控制图（`Upper/Lower acceptance limit`、Mean $$\pm$$ 3 SD 等标注）原位图分辨率偏低、局部英文标注模糊；P15 末句“假定该批次中的所有产品都是合格的”在统计验收抽样中更严谨的含义是“推断该批次满足质量验收标准”。本讲义正文已用矢量 TikZ 重绘两图并补充严谨说明。
-   <strong>P18（统计思维四维度插图清晰度与标点空格）</strong>：整页嵌入的位图字号极小且存在轻微锯齿；图中“维度2 ：思维方式”与“维度4 ：性格特质”在全角冒号前均多出一格空格，且顶层术语中英文顺序混排（如 `Conclusions 结论` 与 `问题 Problem` 混用）。本讲义正文已拆分为高清矢量 TikZ 循环图与结构化要点框。
-   <strong>P20（叙事逻辑衔接跳脱）</strong>：首条写“统计弹孔在哪些部位出现的频率，然后在弹孔最少的部位加装装甲”，次条紧接“这是因为他们假设，任何有弹孔的部位都是飞机即便被击中仍能飞行的部位”，第三条又以“问题：……”引出返航油箱无弹孔的幸存者偏差，中间略去了“常人直觉容易偏向加固弹孔最多处，而 Wald 指出返航样本存在偏差”的对比过渡。正文已按严密逻辑补全并给出贝叶斯条件概率推演。
-   <strong>P23（术语惯用译法）</strong>：末行“相关不意味着因果”对应英文 <em>Correlation does not imply causation</em>，中文统计学教学与教材中亦常表述为“相关不等于因果”。

## 1.7 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch01-01.html) · [速查与勘误](/statistics/ch01-06.html)</p>

<h3 id="hw1q1" markdown="span">HW1 第 1 题　返航样本与因果判断</h3>

结合课上的案例，用中文或英文写一段约 100 字的短文，说明你从中学到了什么因果思维，以及在日常生活或现实问题中会怎样应用。

<details class="hint" markdown="1">
<summary>查看提示</summary>

先问一个问题，哪些人或物根本没有机会进入样本？

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**先找出筛选条件**

战机只有返航，弹孔才能被记录。观察到的是“已返航时某处中弹”的概率，加固决策关心的却是“某处中弹时未能返航”的概率。还需了解各部位暴露于火力的机会，才能作比较。

> **[相关与因果（第 1 讲 P21–23）](/statistics/ch01-05.html#c5)**
>
> 回帖和录取都可能与准备方式有关。补齐未录取者能缓解选择偏差，估计因果效果仍需处理起点差异等混杂因素。

**参考短文**

返航战机的机翼上弹孔多，可能恰好因为机翼中弹后仍能飞回来。我看求职经验帖时也会问，谁没有机会出现在样本里？只看拿到录用通知的人，很难知道某种准备方法是否有效。我会把未录取的人也纳入比较，并考虑起点和投入时间的差异。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 1 讲 P19–20](/statistics/ch01-05.html#L1-19) [第 1 讲 P21–23](/statistics/ch01-05.html#L1-21)</p>
