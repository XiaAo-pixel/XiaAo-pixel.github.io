---
layout: note
kind: note
title: "第八章　方差分析"
course: statistics
order: 8
date: 2027-01-01
---

## 8.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=3) · [速查与勘误](/statistics/ch08-08.html) · [精选作业](/statistics/ch08-09.html)</p>

<h3 id="L8-1" markdown="span">P1　方差分析（Analysis of Variance）</h3>

**导言：从“单一总体的参数推断”走向“多组均值比较与变异分解”**

<p class="muted" markdown="span">Lecture 8 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 8: Analysis of Variance（方差分析，简称 ANOVA）</strong>。

在前面的课程中，我们主要研究如何对单个总体的未知参数进行点估计、假设检验和区间估计。但从本讲开始，现实问题变得更加丰富：观测变量 $$Y$$ 除了依赖未知参数外，还受到<strong>已知协变量（known covariates）</strong>的影响——当协变量是离散的分组标签（比如 $$I$$ 种不同治疗方案或 7 个不同实验室）时，对应 <strong>[ANOVA](/statistics/ch08-02.html#c122)</strong>；当协变量与均值呈参数化线性关系时，则对应下一讲的线性回归分析。

千万记住本讲开宗明义的灵魂金句：<strong>ANOVA 虽然叫“方差分析”，它的核心目标却不是分析方差本身，而是通过把总变异拆解为“组内变异”与“组间变异”，来检验多个总体的均值是否相等！</strong>

下面这张全景知识地图帮你一眼理清全讲 45 页、6 大模块的逻辑脉络：

![方差分析知识结构图 · 图 1](fig/lecture-08-01.png){: width="1501" height="1306" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与分位数记号提示**

本讲融合了 Casella &amp; Berger 与 John Rice 两本教材的体系，因此在以下三个地方存在记号切换，阅读与做题时请留意：

1.  <strong>组数（处理数）的符号在 $$I$$ 与 $$k$$ 之间切换</strong>：P4–P20 与 P38–P40、P42–P43（源自 John Rice 教材）把组数记作 $$I$$（平衡组每组样本量记作 $$J$$，总样本量 $$N = \sum_{i=1}^I n_i$$ 或 $$IJ$$）；而 P21–P27、P36–P37（源自 Casella &amp; Berger 第 11 章）以及 P41 改把组数记作 $$k$$。两者完全指代同一概念。

2.  <strong>组均值的参数符号在 $$\theta_i$$ 与 $$\mu_i$$ 之间切换</strong>：P4–P31 与 P36 用 $$\theta_i$$（或 $$\mu+\tau_i$$）表示第 $$i$$ 组均值，而 P38–P40 讲授 Tukey 法时改用 $$\mu_i$$。

3.  <strong>分位数的上下侧切换（极易踩坑！）</strong>：

    -   <strong>P27、P36、P39–P40 采用上侧分位数</strong>：$$F_{k-1, N-k, \alpha}$$ 与 $$q_{I:I(J-1)}(\alpha)$$ 均指右尾面积为 $$\alpha$$ 的上侧临界值（即 $$P(X > F_{k-1,N-k,\alpha}) = \alpha$$）；
    -   <strong>P44 附表（Table 3）采用下侧累积概率 $$P$$</strong>：图中阴影面积在曲线<strong>左侧</strong>，$$\chi^2_P$$ 表示 $$P(W \le \chi^2_P) = P$$。因此检验拒绝域看右尾 $$p < 0.005$$ 时，要查的是表最右侧的 $$\chi^2_{.995}$$ 列。

</div>

<h3 id="L8-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 45 页（<strong>P1–P45</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   六个模块涵盖单因素模型、平方和与 $$F$$ 检验、对照、实验室实例、多重比较及 Kruskal–Wallis 检验。另附路线图、速查表与勘误。

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW11 Q4–5 手算 ANOVA，HW12 Q1 判断假定与稳健性，HW13 Q1–4 练多重比较。P27 定理需会证明。[HW11 Q6](/statistics/ch08-09.html#hw11q6) 和 HW12 Q8 属 Bonus，推导同样是重点。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 平方和分解与平衡设计下的平方和期望（P10–14）。正态平衡模型下组均值齐性的精确水平 $$\alpha$$ 检验及临界值（P17–21）。</p>

<p class="review teal" markdown="span"><strong>课堂要求</strong> 11 月 30 日课上，老师要求自证 P27 定理 11.2.8，并用实验室数据示范了如何从模型写到 ANOVA 表。考试要带计算器，老师会提供表格。</p>

<p class="review teal" markdown="span"><strong>方法选择</strong> 12 月 7 日课上，老师用同一组实验室数据比较了三种区间。先确定要同时比较哪些对象，再决定用哪一种临界值（P32–40）。</p>

<p class="review crimson" markdown="span"><strong>期末范围</strong> P2–40（Module 1–5）全部可考，包括 Bonferroni、Scheffé 和 Tukey。</p>

<p class="review amber" markdown="span"><strong>期末不考</strong> 仅 P41–45（Module 6）的 Kruskal–Wallis 秩检验及其算例。</p>

<h3 id="L8-modules" markdown="span">按课件页码阅读</h3>

-   [P2–9　单因素方差分析模型、可识别性与分布假定](/statistics/ch08-02.html)
-   [P10–21　平方和分解、期望与精确分布](/statistics/ch08-03.html)
-   [P22–27　对照、并交检验与 $$F$$ 检验等价性](/statistics/ch08-04.html)
-   [P28–31　实战案例（Kirchhoefer 数据）与模型假定稳健性](/statistics/ch08-05.html)
-   [P32–40　多重比较问题与三大校正方法](/statistics/ch08-06.html)
-   [P41–45　非参数替代方法：Kruskal–Wallis 检验](/statistics/ch08-07.html)

<details class="review-list" markdown="1">
<summary>重点页码（17 处）</summary>

-   [P2–4　Oneway ANOVA 引言与单元均值模型（Cell Means Model）](/statistics/ch08-02.html#L8-2)
-   [P5–6　效应模型（Effects Model）与参数可识别性（Identifiability）](/statistics/ch08-02.html#L8-5)
-   [P7–9　模型分布假定、方差齐性假定与 Box–Cox 变换](/statistics/ch08-02.html#L8-7)
-   [P10–11　经典 ANOVA 假设与平方和分解恒等式（$$SS_{\mathrm{TOT}} = SS_W + SS_B$$）](/statistics/ch08-03.html#L8-10)
-   [P12–14　Theorem A：$$SS_W$$ 与 $$SS_B$$ 的期望（含不平衡设计）](/statistics/ch08-03.html#L8-12)
-   [P15–16　方差的合并估计 $$s_p^2$$ 与 $$F$$ 检验的设计直觉](/statistics/ch08-03.html#L8-15)
-   [P17–19　Theorem B：正态误差下 $$SS_W$$ 与 $$SS_B$$ 的卡方分布及独立性](/statistics/ch08-03.html#L8-17)
-   [P20–21　Theorem C：ANOVA $$F$$ 检验、与 LRT 等价性及标准 ANOVA 表](/statistics/ch08-03.html#L8-20)
-   [P22　Contrasts（对照）的定义与均值齐性等价定理](/statistics/ch08-04.html#L8-22)
-   [P23–25　用并交检验（Union–Intersection Test）重新构造 ANOVA 检验](/statistics/ch08-04.html#L8-23)
-   [P26–27　引理 11.2.7 与定理 11.2.8（对照与 F 检验）](/statistics/ch08-04.html#L8-26)
-   [P28–30　Kirchhoefer's Data：7 个实验室测量结果的一元方差分析实证](/statistics/ch08-05.html#L8-28)
-   [P31　ANOVA 模型三大假定的重要性与稳健性总结](/statistics/ch08-05.html#L8-31)
-   [P32–33　Multiple Comparisons Problem：为什么同时做很多检验会出大问题？](/statistics/ch08-06.html#L8-32)
-   [P34–35　Bonferroni Correction（邦费罗尼校正）](/statistics/ch08-06.html#L8-34)
-   [P36–37　Scheffé 法与所有对照的同时区间](/statistics/ch08-06.html#L8-36)
-   [P38–40　Tukey's Method（图基 HSD 法）：专为配对均值比较打造的利器](/statistics/ch08-06.html#L8-38)

</details>

<h3 id="L8-cards" markdown="span">知识卡索引</h3>

-   [定义　单元均值模型（Cell Means Model，P4）](/statistics/ch08-02.html#c122)
-   [定义　参数可识别性（Identifiability，P6）](/statistics/ch08-02.html#c123)
-   [定义　Oneway ANOVA 的两层核心假定（P7）](/statistics/ch08-02.html#c124)
-   [定义　Box–Cox 变换族（Box–Cox Transformation Family，P9）](/statistics/ch08-02.html#c125)
-   [结论　ANOVA 平方和分解恒等式（P10–P11）](/statistics/ch08-03.html#c126)
-   [结论　Theorem A（组内与组间平方和的期望，P12）](/statistics/ch08-03.html#c127)
-   [定义　合并样本方差估计量（Pooled Sample Variance $$s_p^2$$，P15）](/statistics/ch08-03.html#c128)
-   [结论　Theorem B（$$SS_W/\sigma^2$$ 与 $$SS_B/\sigma^2$$ 的精确分布与独立性，P17）](/statistics/ch08-03.html#c129)
-   [结论　Theorem C（ANOVA $$F$$ 检验及其与 LRT 的等价性，P20）](/statistics/ch08-03.html#c130)
-   [定义　对照与对照空间（Contrasts，P22）](/statistics/ch08-04.html#c131)
-   [结论　对照刻画均值全相等定理（P22）](/statistics/ch08-04.html#c132)
-   [结论　Lemma 11.2.7（对照二次比值最大化引理，P26）](/statistics/ch08-04.html#c133)
-   [结论　Bonferroni 不等式与校正方法（P34–P35）](/statistics/ch08-06.html#c134)
-   [结论　Scheffé 同时置信区间定理（P36–P37）](/statistics/ch08-06.html#c135)
-   [定义　学生化极差分布与 Tukey 同时置信区间（P38–P40）](/statistics/ch08-06.html#c136)
-   [定义　Kruskal–Wallis 统计量定义与计算简化式（P42–P43）](/statistics/ch08-07.html#c137)

## 8.2 单因素模型与可识别性

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=5) · [本讲导学](/statistics/ch08-01.html) · [速查与勘误](/statistics/ch08-08.html) · [精选作业](/statistics/ch08-09.html)</p>

<p id="L8-m1" class="stats-module" markdown="span">模块 1　·　P2–9　·　Oneway ANOVA Models, Identifiability &amp; Assumptions</p>

本模块对应第 2 至 9 页（P2–P9）。我们先理清为什么要用单因素方差分析（<strong>Oneway ANOVA</strong>），对比两种最常用的参数化写法（为什么效应模型会遇到“不可识别”麻烦以及如何破解），最后给出方差分析赖以成立的三大核心假定与数据变换补救措施。

<h3 id="L8-2" markdown="span">P2–4　Oneway ANOVA 引言与单元均值模型（Cell Means Model） <small class="priority key">重点</small></h3>

在统计学里，当我们想要研究随机变量 $$Y$$ 如何随着已知协变量（例如病人被分到哪一个治疗组、样品来自哪一个实验室）而变化时，主要有两大家族方法：

-   <strong>Analysis of Variance (ANOVA)</strong>：用于比较若干正态总体的均值，组与组之间只作为离散类别对待，<strong>不预设组均值随某个自变量满足特定的参数函数关系</strong>。
-   <strong><strong>Regression Analysis</strong>（回归分析）</strong>：假设响应变量的均值与连续协变量之间存在某种明确的参数化函数关系（例如线性关系）。

实验设计与方差分析的核心精髓在于（P3）：统计学设计的目标是“如何用最少的观测样本获取关于最多总体的最大信息量”；而 ANOVA 最基本的数学思想，是对<strong>均值之间的变异进行分解（partition of variation in means）</strong>，而并非单纯分析方差。

<div id="c122" class="definition" markdown="1">

<h4 markdown="span">定义　单元均值模型（Cell Means Model，P4）</h4>

在单因素方差分析（<strong>Oneway ANOVA</strong>）中，假设有 $$I$$ 个处理组（populations / treatments），第 $$i$$ 组共有 $$n_i$$ 个观测值 $$Y_{ij}$$，满足如下线性模型：

$$
Y_{ij} = \theta_i + \varepsilon_{ij}, \qquad i = 1, \dots, I, \quad j = 1, \dots, n_i.
$$

其中：

-   $$\theta_i \in \mathbb{R}$$ 是第 $$i$$ 个处理组的未知总体均值参数；
-   $$\varepsilon_{ij}$$ 是随机误差项，不失一般性假设 $$\mathbb{E}(\varepsilon_{ij}) = 0$$，从而 $$\mathbb{E}(Y_{ij}) = \theta_i$$；
-   注意模型<strong>并不要求各组样本量相等</strong>（允许不平衡设计 $$n_i \ne n_{i'}$$）。

</div>

<h3 id="L8-5" markdown="span">P5–6　效应模型（Effects Model）与参数可识别性（Identifiability） <small class="priority key">重点</small></h3>

在应用统计与实验设计教材中，你还会经常见到另一种看起来更直观的写法——<strong>Effects Model（效应模型）</strong>：

$$
Y_{ij} = \mu + \tau_i + \varepsilon_{ij}, \qquad \mathbb{E}(\varepsilon_{ij}) = 0, \quad i = 1, \dots, I, \quad j = 1, \dots, n_i.
$$

在这里，$$\mu$$ 被解释为所有组的<strong>总均值（grand mean）</strong>（公共基线水平），而 $$\tau_i$$ 表示第 $$i$$ 个处理相对于总均值的偏离量，称为第 $$i$$ 组的<strong>处理效应（treatment effect）</strong>。

11 月 25 日课上，老师把这个模型比作“总收入等于基本工资加奖金”。只知道总收入为 $$10000$$ 元，无法区分 $$8000+2000$$ 和 $$9000+1000$$。同样，把基线 $$\mu$$ 增加 $$c$$，再把每个 $$\tau_i$$ 减少 $$c$$，各组均值都不变。即使观测再多，也只能确定和 $$\mu+\tau_i$$。这就是<strong>不可识别性（non-identifiability）</strong>。

<div id="c123" class="definition" markdown="1">

<h4 markdown="span">定义　参数可识别性（Identifiability，P6）</h4>

对于由参数 $$\theta \in \Theta$$ 索引的分布族 $$\{f(x \mid \theta) : \theta \in \Theta\}$$，如果不同的参数值必定对应不同的概率密度函数或概率质量函数，即

$$
\theta \ne \theta' \implies f(\cdot \mid \theta) \not\equiv f(\cdot \mid \theta'),
$$

则称参数 $$\theta$$（或该参数化模型）是<strong>可识别的（identifiable）</strong>。

</div>

如果模型不可识别，就会出现“多个不同的参数向量对应完全相同的数据分布”，此时任何观测数据都无法区分它们，参数估计也失去唯一性。我们来对比上述两个模型：

-   <strong>第一模型（$$Y_{ij} = \theta_i + \varepsilon_{ij}$$）是可识别的</strong>：共有 $$I$$ 个未知均值参数 $$(\theta_1,\dots,\theta_I)$$，恰对应 $$I$$ 个可观测组均值 $$\mathbb{E}(Y_{ij}) = \theta_i$$。两组不同的 $$(\theta_1,\dots,\theta_I)$$ 必然产生不同的联合分布。
-   <strong>第二模型（$$Y_{ij} = \mu + \tau_i + \varepsilon_{ij}$$）是不可识别的</strong>：共有 $$I+1$$ 个未知参数 $$(\mu, \tau_1, \dots, \tau_I)$$，但观测数据的分布只由 $$I$$ 个均值 $$\mu + \tau_i$$ 决定！对任意常数 $$c \ne 0$$，参数向量 $$(\mu + c,\; \tau_1 - c,\; \dots,\; \tau_I - c)$$ 与 $$(\mu, \tau_1, \dots, \tau_I)$$ 会生成<strong>一模一样</strong>的概率分布。

<div class="supp" markdown="1">

**直觉　如何破解不可识别性？——给效应模型“加上一个线性约束”**

要消除那 1 个多余的自由度，只需要人为增加一条线性约束即可恢复可识别性。最常见的三种约束方案如下：

1.  <strong>等权和为零约束（P6 给出）</strong>：$$\sum_{i=1}^I \tau_i = 0$$。此时唯一解出 $$\mu = \frac{1}{I}\sum_{i=1}^I \theta_i$$，$$\tau_i = \theta_i - \mu$$。
2.  <strong>按样本量加权和为零约束</strong>：$$\sum_{i=1}^I n_i \tau_i = 0$$。在不平衡设计中常用于让总均值 $$\mu = \frac{1}{N}\sum_{i=1}^I n_i\theta_i$$ 与样本加权总均值对齐。
3.  <strong>参照组（基准组）约束</strong>：$$\tau_1 = 0$$（R 和 Python 回归软件默认采用的 dummy coding），此时 $$\mu = \theta_1$$ 是对照组均值，$$\tau_i = \theta_i - \theta_1$$ 表示相对对照组的增量。

无论采用哪一种约束，所有关于处理组间差值 $$\theta_i - \theta_{i'} = \tau_i - \tau_{i'}$$ 的推断以及 $$H_0:\theta_1=\dots=\theta_I \iff H_0:\tau_1=\dots=\tau_I=0$$ 的检验结果都<strong>完全不变</strong>！

</div>

<h3 id="L8-7" markdown="span">P7–9　模型分布假定、方差齐性假定与 Box–Cox 变换 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW12 Q1 分别说明独立性、正态性、方差齐性何时成立，违反每条假定会怎样影响 $$F$$ 检验。结合 P31 复习。</p>

为了进一步进行方差估计、区间估计与精确假设检验，我们需要对随机误差项 $$\varepsilon_{ij}$$ 作出明确的概率分布假定。

<div id="c124" class="definition" markdown="1">

<h4 markdown="span">定义　Oneway ANOVA 的两层核心假定（P7）</h4>

在模型 $$Y_{ij} = \theta_i + \varepsilon_{ij}$$（$$i=1,\dots,I,\; j=1,\dots,n_i$$）中，通常依次引入以下两层假定：

1.  <strong>矩与无相关性假定（二阶矩假定）</strong>：

    $$
    \mathbb{E}(\varepsilon_{ij}) = 0, \qquad \operatorname{Var}(\varepsilon_{ij}) = \sigma_i^2 < \infty, \qquad \operatorname{Cov}(\varepsilon_{ij}, \varepsilon_{i'j'}) = 0 \quad (\text{当 } i \ne i' \text{ 或 } j \ne j').
    $$

2.  <strong>独立性、正态性与方差齐性假定</strong>：所有误差 $$\varepsilon_{ij}$$ <strong>相互独立</strong>且均服从正态分布 $$N(0, \sigma^2)$$，即各组误差标准差相等（称为<strong>方差齐性 / homoscedasticity</strong>）：

    $$
    \sigma_1 = \sigma_2 = \dots = \sigma_I = \sigma.
    $$

</div>

<div class="supp" markdown="1">

**直觉　假定 (1) 与假定 (2) 分别决定了我们能走多远？（P8–P9）**

-   如果只保留假定 (1) 而放弃正态性与方差齐性假定 (2)：我们仍然可以做<strong>点估计</strong>（如无偏估计 $$\hat{\theta}_i = \bar{Y}_{i\cdot}$$），甚至在某类线性无偏估计量中寻找最小方差估计（高斯–马尔可夫定理）；但失去了正态分布，就很难推导出精确的小样本置信区间与假设检验临界值（当然，若各组样本量够大且分布不至于极度偏斜，仍可借助中心极限定理 CLT 构造近似推断）。
-   <strong>方差齐性假定尤其关键</strong>：著名统计学家 George Box (1964) 指出，ANOVA 的 $$F$$ 检验对轻微偏离正态性的稳健程度（robustness），高度依赖于各组方差是否相等（方差越接近，对抗非正态的能力越强）。

</div>

当实际数据明显违背正态性或方差齐性（例如数据右偏且方差随均值增大而膨胀）时，我们常先对原始响应变量 $$y > 0$$ 作非线性单调变换，再套用 ANOVA。下面给出最经典的幂变换族（P9）：

<div id="c125" class="definition" markdown="1">

<h4 markdown="span">定义　Box–Cox 变换族（Box–Cox Transformation Family，P9）</h4>

对于严格取正值的观测数据 $$y > 0$$，单参数 <strong>Box–Cox transformation family</strong> 定义为：

$$
g_\lambda(y) =
  \begin{cases}
    \dfrac{y^\lambda - 1}{\lambda}, & \lambda \ne 0, \\[8pt]
    \log(y), & \lambda = 0.
  \end{cases}
$$

</div>

<div class="supp" markdown="1">

**直觉　为什么 $$\lambda=0$$ 时恰好定义成 $$\log(y)$$，而不是 $$y^0=1$$？**

这正是减 1 再除以 $$\lambda$$ 的巧思所在！由洛必达法则（L'Hôpital's rule）：

$$
\lim_{\lambda \to 0} \frac{y^\lambda - 1}{\lambda} = \lim_{\lambda \to 0} \frac{y^\lambda \log y}{1} = \log y.
$$

因此 $$g_\lambda(y)$$ 关于参数 $$\lambda \in \mathbb{R}$$ 处处连续光滑！常见特例也与日常统计直觉完全吻合：$$\lambda=1$$ 对应线性平移（无实质变换）；$$\lambda = 1/2$$ 本质是平方根变换 $$\sqrt{y}$$（常用于方差与均值成正比的泊松型计数数据）；$$\lambda = 0$$ 是对数变换 $$\log y$$（常用于标准差与均值成正比的对数正态或偏态经济数据）；$$\lambda = -1$$ 对应倒数变换。

</div>

## 8.3 平方和分解与 F 检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=9) · [本讲导学](/statistics/ch08-01.html) · [速查与勘误](/statistics/ch08-08.html) · [精选作业](/statistics/ch08-09.html)</p>

<p id="L8-m2" class="stats-module" markdown="span">模块 2　·　P10–21　·　Theorems A / B / C, Sum of Squares &amp; ANOVA F-Test</p>

本模块是全讲最核心的数理推导部分，对应第 10 至 21 页（P10–P21）。我们将把总平方和严密拆解为组内平方和（$$SS_W$$）与组间平方和（$$SS_B$$），依次用 Theorem A 算出期望（涵盖一般不平衡设计情形）、用 Theorem B 证明正态下的卡方分布与独立性、用 Theorem C 导出标准 $$F$$ 检验并补全它与似然比检验（LRT）的等价性证明。

<h3 id="L8-10" markdown="span">P10–11　经典 ANOVA 假设与平方和分解恒等式（$$SS_{\mathrm{TOT}} = SS_W + SS_B$$） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 证明 $$SS_{\mathrm{TOT}}=SS_W+SS_B$$。这里允许各组样本量不同。</p>

11 月 30 日课上，老师把每个观测到总均值的偏差拆成两段。第一段从观测值到本组均值，第二段从本组均值到总均值。分别平方求和就得到 $$SS_W$$ 与 $$SS_B$$，关键是说明交叉项为什么为零。

单因素方差分析最基本的检验问题是：所有处理组的总体均值是否完全相等？

$$
H_0 : \theta_1 = \theta_2 = \dots = \theta_I \qquad \text{versus} \qquad H_1 : \text{至少有两个 }\theta_i\text{ 不相等（即并非全相等）}.
$$

记 $$Y_{ij}$$ 为第 $$i$$ 个处理组中的第 $$j$$ 个观测值（$$i=1,\dots,I,\; j=1,\dots,n_i$$），总样本量为 $$N = \sum_{i=1}^I n_i$$。定义第 $$i$$ 组的组均值与全体观测的总均值为：

$$
\bar{Y}_{i\cdot} = \frac{1}{n_i}\sum_{j=1}^{n_i} Y_{ij}, \qquad
  \bar{Y}_{\cdot\cdot} = \frac{1}{N}\sum_{i=1}^I \sum_{j=1}^{n_i} Y_{ij} = \frac{1}{N}\sum_{i=1}^I n_i \bar{Y}_{i\cdot}.
$$

<div id="c126" class="theorem" markdown="1">

<h4 markdown="span">结论　ANOVA 平方和分解恒等式（P10–P11）</h4>

定义<strong>总平方和（Total Sum of Squares, $$SS_{\mathrm{TOT}}$$）</strong>、<strong>组内平方和（Sum of Squares Within groups, $$SS_W$$）</strong>与<strong>组间平方和（Sum of Squares Between groups, $$SS_B$$）</strong>分别为：

$$
\begin{align*}
  SS_{\mathrm{TOT}} &= \sum_{i=1}^I \sum_{j=1}^{n_i} (Y_{ij} - \bar{Y}_{\cdot\cdot})^2, \\
  SS_W &= \sum_{i=1}^I \sum_{j=1}^{n_i} (Y_{ij} - \bar{Y}_{i\cdot})^2, \qquad
  SS_B = \sum_{i=1}^I n_i (\bar{Y}_{i\cdot} - \bar{Y}_{\cdot\cdot})^2.
\end{align*}
$$

对任意实数观测数组 $$\{Y_{ij}\}$$（不需要任何概率假定！），恒成立：

$$
SS_{\mathrm{TOT}} = SS_W + SS_B.
$$

其中 $$SS_W$$ 刻画了<strong>各处理组内部个体之间的随机波动</strong>（纯误差变异），而 $$SS_B$$ 刻画了<strong>各处理组均值之间的差异</strong>（既包含组间真实处理差异，也包含抽样误差）。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

在 $$(Y_{ij} - \bar{Y}_{\cdot\cdot})$$ 中插入并减去组均值 $$\bar{Y}_{i\cdot}$$，然后展开平方：

$$
\begin{align*}
  SS_{\mathrm{TOT}}
  &= \sum_{i=1}^I \sum_{j=1}^{n_i} \big[(Y_{ij} - \bar{Y}_{i\cdot}) + (\bar{Y}_{i\cdot} - \bar{Y}_{\cdot\cdot})\big]^2 \\
  &= \sum_{i=1}^I \sum_{j=1}^{n_i} (Y_{ij} - \bar{Y}_{i\cdot})^2
   + \sum_{i=1}^I \sum_{j=1}^{n_i} (\bar{Y}_{i\cdot} - \bar{Y}_{\cdot\cdot})^2
   + 2\sum_{i=1}^I (\bar{Y}_{i\cdot} - \bar{Y}_{\cdot\cdot}) \underbrace{\sum_{j=1}^{n_i} (Y_{ij} - \bar{Y}_{i\cdot})}_{=\,0}.
\end{align*}
$$

由于对每个固定的 $$i$$，离差之和 $$\sum_{j=1}^{n_i}(Y_{ij} - \bar{Y}_{i\cdot}) = n_i\bar{Y}_{i\cdot} - n_i\bar{Y}_{i\cdot} = 0$$，交叉项恒为零！而第二项内层对 $$j=1,\dots,n_i$$ 求和恰好就是 $$n_i(\bar{Y}_{i\cdot}-\bar{Y}_{\cdot\cdot})^2$$，故 $$SS_{\mathrm{TOT}} = SS_W + SS_B$$。 $$\blacksquare$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 6 题　为什么 ANOVA 的 F 检验就是 LRT](/statistics/ch08-09.html#hw11q6)</p>

<h3 id="L8-12" markdown="span">P12–14　Theorem A：$$SS_W$$ 与 $$SS_B$$ 的期望（含不平衡设计） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 推导平衡设计下 $$SS_W$$ 与 $$SS_B$$ 的期望。</p>

11 月 30 日课上，老师分别推导两个平方和的期望。组内离差消掉了本组的真实均值，所以 $$\mathbb{E}(SS_W)$$ 只含噪声。组间差异还保留了各组真实均值的差别，只有在原假设下这一项才为零。

下面我们只用二阶矩假定（甚至不需要正态分布！），来计算 $$SS_W$$ 和 $$SS_B$$ 的数学期望。

<div id="c127" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem A（组内与组间平方和的期望，P12）</h4>

在模型 $$Y_{ij} = \theta_i + \varepsilon_{ij}$$ 下，假设误差项 $$\varepsilon_{ij}$$ 相互独立（或两两不相关），满足 $$\mathbb{E}(\varepsilon_{ij}) = 0$$ 与公共方差 $$\operatorname{Var}(\varepsilon_{ij}) = \sigma^2 < \infty$$。记总样本量 $$N = \sum_{i=1}^I n_i$$ 及<strong>按样本量加权的总体均值</strong> $$\bar{\theta}_w = \frac{1}{N}\sum_{i=1}^I n_i \theta_i$$，则：

$$
\mathbb{E}(SS_W) = \sum_{i=1}^I (n_i - 1)\sigma^2 = (N - I)\sigma^2, \qquad
  \mathbb{E}(SS_B) = \sum_{i=1}^I n_i (\theta_i - \bar{\theta}_w)^2 + (I - 1)\sigma^2.
$$

（当且仅当为平衡设计 $$n_1 = \dots = n_I$$ 时，$$\bar{\theta}_w$$ 才退化为等权均值 $$\bar{\theta} = \frac{1}{I}\sum_{i=1}^I \theta_i$$。）

</div>

<div class="supp" markdown="1">

**直觉　不平衡设计中为何必须按样本量加权定义 $$\bar{\theta}_w$$？**

在各组样本量 $$n_i$$ 不等时，样本总均值 $$\bar{Y}_{\cdot\cdot} = \frac{1}{N}\sum_{i=1}^I n_i\bar{Y}_{i\cdot}$$ 的期望恰好是样本量加权均值 $$\bar{\theta}_w = \frac{1}{N}\sum_{i=1}^I n_i\theta_i$$，而非等权平均 $$\frac{1}{I}\sum_{i=1}^I \theta_i$$。同时各组均值 $$\bar{Y}_{i\cdot}$$ 的方差 $$\sigma^2/n_i$$ 并不相等，因此不能直接套用等方差等权引理，而应当在下方 Step 3 中直接按加权中心 $$\bar{\theta}_w$$ 展开计算。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**Step 1：证明 P13 基础引理（等方差情形）**

先证 P13 的引理：若 $$X_1,\dots,X_n$$ 互不相关（或独立），$$\mathbb{E}(X_i) = \mu_i$$，$$\operatorname{Var}(X_i) = \sigma^2$$，且 $$\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$$，$$\bar{\mu} = \frac{1}{n}\sum_{i=1}^n \mu_i$$，则对每个 $$i$$ 有

$$
\mathbb{E}\big[(X_i - \bar{X})^2\big] = (\mu_i - \bar{\mu})^2 + \frac{n-1}{n}\sigma^2.
$$

<em>证明</em>：利用二阶矩分解 $$\mathbb{E}[Z^2] = (\mathbb{E} Z)^2 + \operatorname{Var}(Z)$$，其中 $$\mathbb{E}(X_i - \bar{X}) = \mu_i - \bar{\mu}$$。计算方差时把 $$X_i - \bar{X}$$ 拆成两两互不相关的随机变量线性组合：

$$
\begin{align*}
  X_i - \bar{X} &= \left(1 - \frac{1}{n}\right)X_i - \frac{1}{n}\sum_{k \ne i} X_k \\
  \implies \operatorname{Var}(X_i - \bar{X}) &= \left(1 - \frac{1}{n}\right)^2\sigma^2 + (n-1)\left(\frac{1}{n}\right)^2\sigma^2
  = \frac{(n-1)^2 + (n-1)}{n^2}\sigma^2 = \frac{n-1}{n}\sigma^2.
\end{align*}
$$

两项相加即得引理！

**Step 2：计算 $$\mathbb{E}(SS_W)$$（P13）**

对于第 $$i$$ 组内的 $$n_i$$ 个观测 $$Y_{i1},\dots,Y_{in_i}$$，它们满足 $$\mathbb{E}(Y_{ij})=\theta_i$$ 且等方差 $$\operatorname{Var}(Y_{ij})=\sigma^2$$。直接对每组套用 Step 1 引理：

$$
\begin{align*}
  \mathbb{E}(SS_W) &= \sum_{i=1}^I \sum_{j=1}^{n_i} \mathbb{E}\big[(Y_{ij} - \bar{Y}_{i\cdot})^2\big]
  = \sum_{i=1}^I \sum_{j=1}^{n_i} \left[(\theta_i - \theta_i)^2 + \frac{n_i - 1}{n_i}\sigma^2\right] \\
  &= \sum_{i=1}^I n_i \cdot \frac{n_i - 1}{n_i}\sigma^2 = \sum_{i=1}^I (n_i - 1)\sigma^2 = (N - I)\sigma^2.
\end{align*}
$$

**Step 3：严格计算任意 $$n_i$$ 下的 $$\mathbb{E}(SS_B)$$（P14）**

记 $$\bar{\varepsilon}_{i\cdot} = \frac{1}{n_i}\sum_{j=1}^{n_i}\varepsilon_{ij}$$ 与 $$\bar{\varepsilon}_{\cdot\cdot} = \frac{1}{N}\sum_{i=1}^I n_i\bar{\varepsilon}_{i\cdot}$$。那么 $$\mathbb{E}(\bar{Y}_{i\cdot}) = \theta_i$$，$$\mathbb{E}(\bar{Y}_{\cdot\cdot}) = \frac{1}{N}\sum_{i=1}^I n_i\theta_i = \bar{\theta}_w$$，且

$$
\bar{Y}_{i\cdot} - \bar{Y}_{\cdot\cdot} = (\theta_i - \bar{\theta}_w) + (\bar{\varepsilon}_{i\cdot} - \bar{\varepsilon}_{\cdot\cdot}).
$$

直接求期望 $$\mathbb{E}[(\bar{Y}_{i\cdot}-\bar{Y}_{\cdot\cdot})^2] = (\theta_i - \bar{\theta}_w)^2 + \operatorname{Var}(\bar{\varepsilon}_{i\cdot} - \bar{\varepsilon}_{\cdot\cdot})$$。利用 $$\operatorname{Var}(\bar{\varepsilon}_{i\cdot}) = \frac{\sigma^2}{n_i}$$，$$\operatorname{Var}(\bar{\varepsilon}_{\cdot\cdot}) = \frac{\sigma^2}{N}$$，以及协方差

$$
\operatorname{Cov}(\bar{\varepsilon}_{i\cdot}, \bar{\varepsilon}_{\cdot\cdot}) = \operatorname{Cov}\!\left(\bar{\varepsilon}_{i\cdot},\; \frac{n_i}{N}\bar{\varepsilon}_{i\cdot} + \sum_{r\ne i}\frac{n_r}{N}\bar{\varepsilon}_{r\cdot}\right) = \frac{n_i}{N}\operatorname{Var}(\bar{\varepsilon}_{i\cdot}) = \frac{n_i}{N}\cdot\frac{\sigma^2}{n_i} = \frac{\sigma^2}{N},
$$

得到

$$
\operatorname{Var}(\bar{\varepsilon}_{i\cdot} - \bar{\varepsilon}_{\cdot\cdot}) = \operatorname{Var}(\bar{\varepsilon}_{i\cdot}) + \operatorname{Var}(\bar{\varepsilon}_{\cdot\cdot}) - 2\operatorname{Cov}(\bar{\varepsilon}_{i\cdot}, \bar{\varepsilon}_{\cdot\cdot}) = \frac{\sigma^2}{n_i} + \frac{\sigma^2}{N} - \frac{2\sigma^2}{N} = \sigma^2\left(\frac{1}{n_i} - \frac{1}{N}\right).
$$

乘以 $$n_i$$ 并对 $$i=1,\dots,I$$ 求和：

$$
\begin{align*}
  \mathbb{E}(SS_B) &= \sum_{i=1}^I n_i(\theta_i - \bar{\theta}_w)^2 + \sigma^2 \sum_{i=1}^I n_i\left(\frac{1}{n_i} - \frac{1}{N}\right) \\
  &= \sum_{i=1}^I n_i(\theta_i - \bar{\theta}_w)^2 + \sigma^2\left(I - \frac{\sum_{i=1}^I n_i}{N}\right)
  = \sum_{i=1}^I n_i(\theta_i - \bar{\theta}_w)^2 + (I - 1)\sigma^2. \qquad\blacksquare
\end{align*}
$$

</details>

<h3 id="L8-15" markdown="span">P15–16　方差的合并估计 $$s_p^2$$ 与 $$F$$ 检验的设计直觉 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW5 Q4](/statistics/ch03-10.html#hw5q4) 每组两次观测时，比较组内平方和除以 $$2n$$ 的 MLE 与除以 $$n$$ 的无偏估计。前者随组数增加收敛到 $$\sigma^2/2$$。</p>

<div id="c128" class="definition" markdown="1">

<h4 markdown="span">定义　合并样本方差估计量（Pooled Sample Variance $$s_p^2$$，P15）</h4>

由 Theorem A，无论 $$H_0$$ 是否成立，总有 $$\mathbb{E}(SS_W) = (N-I)\sigma^2$$。因此定义<strong>合并样本方差（pooled variance）</strong>：

$$
s_p^2 = \frac{SS_W}{\sum_{i=1}^I (n_i - 1)} = \frac{SS_W}{N - I} = \frac{\sum_{i=1}^I (n_i - 1) s_i^2}{N - I},
$$

其中 $$s_i^2 = \frac{1}{n_i - 1}\sum_{j=1}^{n_i}(Y_{ij}-\bar{Y}_{i\cdot})^2$$ 是第 $$i$$ 组的样本方差。显然 $$s_p^2$$ 是公共误差方差 $$\sigma^2$$ 的<strong>无偏估计</strong>。

</div>

现在把 $$SS_W$$ 和 $$SS_B$$ 各自除以它们的自由度，组成两个<strong>[均方（Mean Squares）](/statistics/ch08-03.html#c127)</strong>：

$$
MSW = \frac{SS_W}{N - I} = s_p^2, \qquad MSB = \frac{SS_B}{I - 1}.
$$

看看 Theorem A 告诉了我们什么（P16）：

-   $$\mathbb{E}(MSW) = \sigma^2$$ <strong>永远成立</strong>（无论组均值相不相等，它只反映纯随机误差水平）；
-   $$\mathbb{E}(MSB) = \sigma^2 + \frac{1}{I-1}\sum_{i=1}^I n_i(\theta_i - \bar{\theta}_w)^2$$：当 $$H_0:\theta_1=\dots=\theta_I$$ 成立时，$$\mathbb{E}(MSB) = \sigma^2$$，于是 $$MSB$$ 和 $$MSW$$ 应当大致相当；而一旦有些处理效应不相等，$$MSB$$ 就会被非负项 $$\frac{1}{I-1}\sum n_i(\theta_i-\bar{\theta}_w)^2 > 0$$ <strong>显著拉大（inflated）</strong>！

因此，考察比值 $$F = MSB / MSW$$ 并在 $$F$$ 过大时拒绝 $$H_0$$，再自然不过了！为了算出 $$F$$ 的精确抽样分布和 $$p$$-value，我们需要在下一小节启用正态误差假定。

<h3 id="L8-17" markdown="span">P17–19　Theorem B：正态误差下 $$SS_W$$ 与 $$SS_B$$ 的卡方分布及独立性 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 利用 $$H_0$$ 下两个独立的卡方变量推出 $$F$$ 统计量的精确零分布。</p>

11 月 30 日课上，老师用平衡设计区分了两个卡方结论的条件。正态独立、方差相等时，组内平方和除以 $$\sigma^2$$ 总服从中心卡方分布。组间平方和除以 $$\sigma^2$$ 要得到中心卡方分布，还需各组均值相等。需会证明并把自由度推广到不等组容量。

<div id="c129" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem B（$$SS_W/\sigma^2$$ 与 $$SS_B/\sigma^2$$ 的精确分布与独立性，P17）</h4>

在平衡设计 $$n_1 = \dots = n_I = J$$（注：对一般不平衡设计 $$n_i$$，下面自由度相应为 $$N-I$$ 与 $$I-1$$，结论同样严格成立）及误差项 $$\varepsilon_{ij} \overset{\mathrm{i.i.d.}}{\sim} N(0, \sigma^2)$$ 下：

1.  $$\dfrac{SS_W}{\sigma^2} \sim \chi^2_{I(J-1)}$$（一般情形为 $$\chi^2_{N-I}$$）；
2.  若进一步 $$H_0 : \theta_1 = \dots = \theta_I$$ 成立（即所有 $$\tau_i = 0$$），则 $$\dfrac{SS_B}{\sigma^2} \sim \chi^2_{I-1}$$，并且 <strong>$$SS_B$$ 与 $$SS_W$$ 相互独立</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

下面分三步给出 Theorem B 的完整严格证明（涵盖 P18–P19 的 $$SS_W$$ 分布、$$SS_B$$ 分布与正交独立性显式计算）：

**Step 1：证明 $$SS_W/\sigma^2 \sim \chi^2_{I(J-1)}$$**

把 $$SS_W/\sigma^2$$ 按组拆开：

$$
\frac{SS_W}{\sigma^2} = \sum_{i=1}^I \left[\frac{1}{\sigma^2}\sum_{j=1}^J (Y_{ij} - \bar{Y}_{i\cdot})^2\right] = \sum_{i=1}^I \frac{(J-1)S_i^2}{\sigma^2}.
$$

对固定的第 $$i$$ 组，$$Y_{i1},\dots,Y_{iJ} \overset{\mathrm{i.i.d.}}{\sim} N(\theta_i, \sigma^2)$$。由正态单样本核心抽样定理（Lecture 2 / Cochran 定理），$$\frac{(J-1)S_i^2}{\sigma^2} \sim \chi^2_{J-1}$$。由于不同组之间样本相互独立，这 $$I$$ 个独立的 $$\chi^2_{J-1}$$ 随机变量之和服从自由度相加的卡方分布：$$\chi^2_{I(J-1)}$$。（一般不等样本量 $$n_i$$ 时同理得 $$\chi^2_{\sum(n_i-1)} = \chi^2_{N-I}$$。）

**Step 2：证明 $$H_0$$ 成立时 $$SS_B/\sigma^2 \sim \chi^2_{I-1}$$**

在 $$H_0:\theta_1=\dots=\theta_I=\theta$$ 下，各组样本均值满足 $$\bar{Y}_{1\cdot}, \dots, \bar{Y}_{I\cdot} \overset{\mathrm{i.i.d.}}{\sim} N\!\left(\theta,\; \frac{\sigma^2}{J}\right)$$，且它们彼此的算术平均恰好就是总均值 $$\bar{Y}_{\cdot\cdot} = \frac{1}{I}\sum_{i=1}^I \bar{Y}_{i\cdot}$$。因此把 $$\bar{Y}_{1\cdot},\dots,\bar{Y}_{I\cdot}$$ 看作来自方差为 $$\tilde{\sigma}^2 = \sigma^2/J$$ 的正态总体的 $$I$$ 个独立观测，再次套用正态单样本方差分布定理：

$$
\frac{SS_B}{\sigma^2} = \frac{J\sum_{i=1}^I (\bar{Y}_{i\cdot} - \bar{Y}_{\cdot\cdot})^2}{\sigma^2} = \frac{\sum_{i=1}^I (\bar{Y}_{i\cdot} - \bar{Y}_{\cdot\cdot})^2}{\sigma^2 / J} \sim \chi^2_{I-1}.
$$

（注：即使一般不平衡设计 $$n_i$$，仍可通过 Helmert 正交变换或二次型 Cochran 定理严格证得 $$H_0$$ 下 $$SS_B/\sigma^2 \sim \chi^2_{I-1}$$。）

**Step 3：证明 $$SS_W$$ 与 $$SS_B$$ 相互独立（补齐 P19 显式计算与联合正态说明）**

记向量 $$\boldsymbol{U}$$ 的分量为所有组内残差 $$Y_{ij} - \bar{Y}_{i\cdot}$$（$$i=1,\dots,I,\; j=1,\dots,J$$），向量 $$\boldsymbol{V}$$ 的分量为各组均值 $$\bar{Y}_{1\cdot},\dots,\bar{Y}_{I\cdot}$$。因为 $$SS_W$$ 仅是 $$\boldsymbol{U}$$ 的函数，而 $$\bar{Y}_{\cdot\cdot} = \frac{1}{N}\sum n_i\bar{Y}_{i\cdot}$$ 由 $$\boldsymbol{V}$$ 唯一确定，故 $$SS_B$$ 仅是 $$\boldsymbol{V}$$ 的函数。于是只要证向量 $$\boldsymbol{U}$$ 与 $$\boldsymbol{V}$$ 相互独立即可。

关键依据：<strong>$$(\boldsymbol{U}, \boldsymbol{V})$$ 是独立正态随机向量 $$\boldsymbol{Y}$$ 的线性变换，因此必服从联合多元正态分布（jointly multivariate normal）！</strong> 对于联合多元正态随机向量，各分量之间“两两协方差为零”充要等价于“相互独立”。分两种情形验证 $$\operatorname{Cov}(Y_{ij} - \bar{Y}_{i\cdot},\; \bar{Y}_{i'\cdot}) = 0$$：

-   若 $$i \ne i'$$：两项分别来自第 $$i$$ 组与第 $$i'$$ 组的不同观测，由组间独立性立即得协方差为 $$0$$；

-   若 $$i = i'$$：利用双线性性，

    $$
    \begin{align*}
        \operatorname{Cov}(Y_{ij} - \bar{Y}_{i\cdot},\; \bar{Y}_{i\cdot})
        &= \operatorname{Cov}(Y_{ij}, \bar{Y}_{i\cdot}) - \operatorname{Var}(\bar{Y}_{i\cdot})
        = \operatorname{Cov}\!\left(Y_{ij},\; \frac{1}{J}\sum_{m=1}^J Y_{im}\right) - \frac{\sigma^2}{J} \\
        &= \frac{1}{J}\operatorname{Var}(Y_{ij}) - \frac{\sigma^2}{J} = \frac{\sigma^2}{J} - \frac{\sigma^2}{J} = 0.
      \end{align*}
    $$

（一般不等 $$n_i$$ 时把 $$J$$ 换作 $$n_i$$ 同样成立！）故 $$\boldsymbol{U} \perp\!\!\!\perp \boldsymbol{V}$$，从而 $$SS_W$$ 与 $$SS_B$$ 严格独立。 $$\blacksquare$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 6 题　为什么 ANOVA 的 F 检验就是 LRT](/statistics/ch08-09.html#hw11q6)</p>

<h3 id="L8-20" markdown="span">P20–21　Theorem C：ANOVA $$F$$ 检验、与 LRT 等价性及标准 ANOVA 表 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW11 Q4、Q5 一题各组等样本量，一题各组样本量不等。都要计算组间与组内均方、自由度、$$F$$ 值并作结论。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 正态平衡模型下以 $$F=MSB/MSW$$ 检验组均值齐性，并以 $$F_{I-1,I(J-1)}$$ 的右尾 $$\alpha$$ 分位点确定临界值。也可用等价的 LRT。</p>

11 月 30 日课上，老师先由两个独立卡方变量构造 $$F$$ 统计量，再列 ANOVA 表。分子是组间均方，自由度为 $$I-1$$。分母是组内均方，自由度为 $$N-I$$。

<div id="c130" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem C（ANOVA $$F$$ 检验及其与 LRT 的等价性，P20）</h4>

定义 $$F$$ 统计量为组间均方与组内均方之比：

$$
F = \frac{SS_B / (I - 1)}{SS_W / (N - I)} = \frac{MSB}{MSW} \qquad \Big(\text{平衡设计下分母为 } \frac{SS_W}{I(J-1)}\Big).
$$

在正态独立同方差误差假定下，当零假设 $$H_0 : \theta_1 = \dots = \theta_I$$ 成立时，$$F$$ 精确服从自由度为 $$(I-1,\; N-I)$$ 的 $$F$$ 分布：$$F \sim F_{I-1,\, N-I}$$。检验的 $$p$$-value 为

$$
p\text{-value} = P(X > F_{\text{obs}}), \qquad X \sim F_{I-1,\, N-I}.
$$

并且，在正态假定下，这个 $$F$$ 检验<strong>完全等价于似然比检验（Likelihood Ratio Test, LRT）</strong>！

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

先看 $$F$$ 的零分布：由 Theorem B，在 $$H_0$$ 下 $$\frac{SS_B}{\sigma^2}\sim\chi^2_{I-1}$$ 与 $$\frac{SS_W}{\sigma^2}\sim\chi^2_{N-I}$$ 相互独立，各自除以自由度再相除（未知方差 $$\sigma^2$$ 完美消去！）正是 $$F_{I-1, N-I}$$ 分布的定义。

</details>

<aside class="stats-lab" id="lab-L8-20" data-lab="L8-20" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>组内波动固定，拉开均值会怎样？</h4>

三组各有 3 个观测。只移动各组的中心，试着把间距加倍，再看 F。

<div data-experiment hidden>
<div data-control><label>相邻组均值之差 d <output for="control-L8-20"></output><input type="range" id="control-L8-20" min="0" max="40" step="1" value="10"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

三组均值为 −d、0、d，每组内的偏差都是 −1、0、1。组内平方和为 6，自由度为 6。组间平方和为 6d²，自由度为 2。两者化成均方后再相除，得 F = 3d²。

[相关知识卡　Theorem C（ANOVA $$F$$ 检验及其与 LRT 的等价性，P20）](/statistics/ch08-03.html#c130)

</details>

</aside>

<p class="review crimson" markdown="span"><strong>需会证明</strong> [HW11 Q6](/statistics/ch08-09.html#hw11q6)（Bonus）要求证明正态平衡模型下 $$F$$ 检验与 LRT 等价，仍为重点。前面的 $$F$$ 检验计算属于常规作业。</p>

下面补齐<strong>“$$F$$ 检验等价于 LRT”的严格证明</strong>（P20）：

1.  在一般正态模型下，对数似然函数为 $$\ell(\theta_1,\dots,\theta_I,\sigma^2) = -\frac{N}{2}\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^I\sum_{j=1}^{n_i}(Y_{ij}-\theta_i)^2$$。

2.  <strong>全参数空间下的无约束 MLE</strong>：对 $$\theta_i$$ 求偏导令零得 $$\hat{\theta}_i = \bar{Y}_{i\cdot}$$；代回对 $$\sigma^2$$ 求极大得 $$\hat{\sigma}^2 = \frac{1}{N}\sum_{i=1}^I\sum_{j=1}^{n_i}(Y_{ij}-\bar{Y}_{i\cdot})^2 = \frac{SS_W}{N}$$。此时最大似然值为 $$\sup_{\Omega} L = (2\pi \hat{\sigma}^2)^{-N/2} e^{-N/2}$$。

3.  <strong>零假设 $$\theta_1=\dots=\theta_I=\theta_0$$ 下的受限 MLE</strong>：同理得 $$\hat{\theta}_0 = \bar{Y}_{\cdot\cdot}$$，$$\hat{\sigma}_0^2 = \frac{SS_{\mathrm{TOT}}}{N}$$，最大似然值为 $$\sup_{\Omega_0} L = (2\pi \hat{\sigma}_0^2)^{-N/2} e^{-N/2}$$。

4.  <strong>计算似然比统计量 $$\lambda(Y)$$</strong>：

    $$
    \begin{align*}
        \lambda(Y) = \frac{\sup_{\Omega_0} L}{\sup_{\Omega} L}
        &= \left(\frac{\hat{\sigma}^2}{\hat{\sigma}_0^2}\right)^{N/2}
         = \left(\frac{SS_W}{SS_{\mathrm{TOT}}}\right)^{N/2} \\
        &= \left(\frac{SS_W}{SS_W + SS_B}\right)^{N/2}
         = \left(1 + \frac{I-1}{N-I}F\right)^{-N/2}.
      \end{align*}
    $$

由于 $$\lambda(Y)$$ 是 $$F$$ 的严格单调递减函数，LRT 的拒绝域 $$\{\lambda(Y) \le c\}$$ 充要等价于 $$\{F \ge c^*\}$$，两者的检验完全相同！ $$\blacksquare$$

最后，给出工程与论文中最标准的 <strong>Oneway ANOVA Table</strong>（P21；注意：从 P21 起至 P27，记号将组数切换为 $$k$$）：

| 变异来源（Source） | df | 平方和（SS） | 均方（MS） | $$F$$ 统计量 |
| :--- | :--- | :--- | :--- | :--- |
| 组间（Between） | $$k - 1$$ | $$SS_B = \sum_{i=1}^k n_i(\bar{y}_{i\cdot} - \bar{y}_{\cdot\cdot})^2$$ | $$MSB = \dfrac{SS_B}{k - 1}$$ | $$F = \dfrac{MSB}{MSW}$$ |
| 组内（Within） | $$N - k$$ | $$SS_W = \sum_{i=1}^k \sum_{j=1}^{n_i}(y_{ij} - \bar{y}_{i\cdot})^2$$ | $$MSW = \dfrac{SS_W}{N - k}$$ |  |
| 总计（Total） | $$N - 1$$ | $$SS_{\mathrm{TOT}} = \sum_{i=1}^k \sum_{j=1}^{n_i}(y_{ij} - \bar{y}_{\cdot\cdot})^2$$ |  |  |

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 6 题　为什么 ANOVA 的 F 检验就是 LRT](/statistics/ch08-09.html#hw11q6)</p>

## 8.4 对照与并交检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=16) · [本讲导学](/statistics/ch08-01.html) · [速查与勘误](/statistics/ch08-08.html) · [精选作业](/statistics/ch08-09.html)</p>

<p id="L8-m3" class="stats-module" markdown="span">模块 3　·　P22–27　·　Contrasts, Union–Intersection Test (UIT) &amp; Theorem 11.2.8</p>

本模块对应第 22 至 27 页（P22–P27，源自 Casella &amp; Berger 第 11.2 节）。我们刚看到 ANOVA 的 $$F$$ 检验等价于 LRT；而这一模块将展现另一条看似毫不相干的思路——把“$$k$$ 组均值全相等”拆成无穷多个<strong>对照（contrasts）</strong>做<strong>并交检验（Union–Intersection Test, UIT）</strong>，结果兜了一大圈，竟然又精准回到了同一个 $$F$$ 统计量！不仅如此，它还顺便铺平了 Module 5 中 <strong>Scheffé 同时置信区间</strong>的基石。

<h3 id="L8-22" markdown="span">P22　Contrasts（对照）的定义与均值齐性等价定理 <small class="priority key">重点</small></h3>

<div id="c131" class="definition" markdown="1">

<h4 markdown="span">定义　对照与对照空间（Contrasts，P22）</h4>

设 $$\boldsymbol{t} = (t_1, \dots, t_k)$$ 为一组变量（可以是未知参数，也可以是样本统计量），$$\boldsymbol{a} = (a_1, \dots, a_k)$$ 为已知常数向量。若系数之和为零，即 $$\sum_{i=1}^k a_i = 0$$，则称线性组合

$$
\sum_{i=1}^k a_i t_i
$$

为一个<strong>对照（contrast）</strong>。所有 $$k$$ 维对照系数向量构成的线性子空间记为

$$
\mathcal{A} = \left\{\boldsymbol{a} = (a_1, \dots, a_k) \in \mathbb{R}^k : \sum_{i=1}^k a_i = 0\right\}.
$$

</div>

<div id="c132" class="theorem" markdown="1">

<h4 markdown="span">结论　对照刻画均值全相等定理（P22）</h4>

对于参数向量 $$\boldsymbol{\theta} = (\theta_1, \dots, \theta_k) \in \mathbb{R}^k$$，下列充要条件成立：

$$
\theta_1 = \theta_2 = \dots = \theta_k \iff \sum_{i=1}^k a_i \theta_i = 0 \quad \text{对一切满足 } \sum_{i=1}^k a_i = 0 \text{ 的 } \boldsymbol{a} \in \mathcal{A} \text{ 成立}.
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

-   <strong>必要性（$$\Rightarrow$$）</strong>：若 $$\theta_1 = \dots = \theta_k = \theta_0$$，则对任意 $$\boldsymbol{a} \in \mathcal{A}$$，有 $$\sum_{i=1}^k a_i\theta_i = \theta_0 \sum_{i=1}^k a_i = \theta_0 \cdot 0 = 0$$。
-   <strong>充分性（$$\Leftarrow$$）</strong>：只需对任意 $$r \ne s$$，选取仅在第 $$r$$ 位为 $$1$$、第 $$s$$ 位为 $$-1$$、其余全为 $$0$$ 的成对对照向量 $$\boldsymbol{a} \in \mathcal{A}$$，立即由 $$\sum_{i=1}^k a_i\theta_i = 0$$ 得到 $$\theta_r - \theta_s = 0$$，即所有 $$\theta_i$$ 两两相等。 $$\blacksquare$$

</details>

<h3 id="L8-23" markdown="span">P23–25　用并交检验（Union–Intersection Test）重新构造 ANOVA 检验 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW13 Q3](/statistics/ch08-09.html#hw13q3) 从两两均值相等的交集构造并交检验。平衡设计下可用 $$\max_{i<j}\vert t_{ij}\vert$$，临界值为学生化极差上侧 $$\alpha$$ 分位数除以 $$\sqrt{2}$$。</p>

基于上述等价定理，我们可以把原 ANOVA 假设检验改写为一个由无穷多个子假设交集构成的复合问题：

$$
H_0 : \sum_{i=1}^k a_i \theta_i = 0,\; \forall \boldsymbol{a} \in \mathcal{A} \qquad \text{versus} \qquad H_1 : \sum_{i=1}^k a_i \theta_i \ne 0,\; \exists \boldsymbol{a} \in \mathcal{A}.
$$

对每个固定的对照 $$\boldsymbol{a} \in \mathcal{A}$$，定义参数子集 $$\Omega_{\boldsymbol{a}} = \left\{\boldsymbol{\theta} \in \mathbb{R}^k : \sum_{i=1}^k a_i \theta_i = 0\right\}$$ 以及子检验问题 $$H_{0\boldsymbol{a}} : \boldsymbol{\theta} \in \Omega_{\boldsymbol{a}}$$ vs. $$H_{1\boldsymbol{a}} : \boldsymbol{\theta} \notin \Omega_{\boldsymbol{a}}$$。于是总零假设写为交集形式：

$$
H_0 : \boldsymbol{\theta} \in \bigcap_{\boldsymbol{a} \in \mathcal{A}} \Omega_{\boldsymbol{a}}.
$$

回顾 Lecture 4 学过的<strong>并交检验（Union–Intersection Test, UIT）</strong>方法论：如果每一个子检验 $$H_{0\boldsymbol{a}}$$ 的拒绝域为 $$R_{\boldsymbol{a}}$$，则整体零假设 $$H_0$$ 的拒绝域是它们的并集 $$\bigcup_{\boldsymbol{a}\in\mathcal{A}} R_{\boldsymbol{a}}$$——也就是说，<strong>只要存在至少一个（for some）对照 $$\boldsymbol{a} \in \mathcal{A}$$ 拒绝了 $$H_{0\boldsymbol{a}}$$，我们就拒绝总零假设 $$H_0$$！</strong>

现在为单个固定对照 $$\boldsymbol{a} \in \mathcal{A}$$ 构造 $$t$$ 检验统计量（P24–P25）：

1.  在正态假定下 $$\bar{Y}_{i\cdot} \sim N(\theta_i, \sigma^2/n_i)$$ 相互独立，所以对照的线性组合服从正态分布：

    $$
    \sum_{i=1}^k a_i \bar{Y}_{i\cdot} \sim N\!\left(\sum_{i=1}^k a_i \theta_i,\;\; \sigma^2 \sum_{i=1}^k \frac{a_i^2}{n_i}\right)
        \implies \frac{\sum_{i=1}^k a_i \bar{Y}_{i\cdot} - \sum_{i=1}^k a_i \theta_i}{\sqrt{\sigma^2 \sum_{i=1}^k a_i^2 / n_i}} \sim N(0,1).
    $$

2.  用独立合并方差 $$S_p^2 = \frac{1}{N-k}\sum_{i=1}^k (n_i-1)S_i^2$$（满足 $$\frac{(N-k)S_p^2}{\sigma^2} \sim \chi^2_{N-k}$$）替代未知 $$\sigma^2$$，定义绝对值 $$t$$ 枢轴量（当取定 $$H_{0\boldsymbol{a}}:\sum a_i\theta_i = 0$$ 时即为该子检验统计量）：

    $$
    T_{\boldsymbol{a}}(\boldsymbol{\theta}) = \left\vert\frac{\sum_{i=1}^k a_i \bar{Y}_{i\cdot} - \sum_{i=1}^k a_i \theta_i}{\sqrt{S_p^2 \sum_{i=1}^k a_i^2 / n_i}}\right\vert \sim \vert t_{N-k}\vert.
    $$

    （注：在检验 $$H_0: \theta_1=\dots=\theta_k$$ 时，因为任意 $$\boldsymbol{a}\in\mathcal{A}$$ 都满足 $$\sum a_i\theta_i = 0$$，分子中的 $$-\sum a_i\theta_i$$ 自动消去；而把一般 $$\boldsymbol{\theta}$$ 保留在 $$T_{\boldsymbol{a}}(\boldsymbol{\theta})$$ 里，则是为了同时推导出下文的枢轴量最大分布，供 P36 Scheffé 区间使用！）

于是，UIT 对总零假设 $$H_0$$ 的拒绝规则就是：当 $$\sup_{\boldsymbol{a} \in \mathcal{A}} T_{\boldsymbol{a}} > c$$ 时拒绝 $$H_0$$，其中临界值 $$c$$ 满足 $$P_{H_0}\!\left(\sup_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}} > c\right) = \alpha$$。

<p class="related" markdown="span"><span>关联作业</span> [HW13 第 3 题　基于两两比较的 union–intersection test](/statistics/ch08-09.html#hw13q3)</p>

<h3 id="L8-26" markdown="span">P26–27　引理 11.2.7 与定理 11.2.8（对照与 F 检验） <small class="priority key">重点</small></h3>

<p class="review teal" markdown="span"><strong>课堂回顾</strong> 11 月 30 日课上，老师直接用了 P26 的引理 11.2.7，引理证明留作自读。</p>

为了算出 $$\sup_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2$$ 的显式表达式，我们需要一条漂亮的纯代数极值引理（P26）：

<div id="c133" class="theorem" markdown="1">

<h4 markdown="span">结论　Lemma 11.2.7（对照二次比值最大化引理，P26）</h4>

设 $$(v_1, \dots, v_k)$$ 为任意实常数，$$(c_1, \dots, c_k)$$ 为严格正常数（$$c_i > 0$$），记对照空间 $$\mathcal{A} = \{\boldsymbol{a}=(a_1,\dots,a_k) : \sum_{i=1}^k a_i = 0\}$$。则：

$$
\max_{\boldsymbol{a} \in \mathcal{A}} \frac{\left(\sum_{i=1}^k a_i v_i\right)^2}{\sum_{i=1}^k a_i^2 / c_i} = \sum_{i=1}^k c_i (v_i - \bar{v}_c)^2,
  \qquad \text{其中 } \bar{v}_c = \frac{\sum_{i=1}^k c_i v_i}{\sum_{i=1}^k c_i}.
$$

并且最大值在一切形如 $$a_i = K c_i (v_i - \bar{v}_c)$$（$$K \ne 0$$ 为任意非零常数）的对照向量处取到。（注：严格来说最大化是对非零向量 $$\boldsymbol{a}\in\mathcal{A}\setminus\{\boldsymbol{0}\}$$ 进行；若所有 $$v_i$$ 全相等则分子恒为 $$0$$，左右两边同为 $$0$$。）

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

课堂省略了该引理的证明，其实只需三行 Cauchy–Schwarz 不等式！ 因为对任意 $$\boldsymbol{a} \in \mathcal{A}$$ 都有 $$\sum_{i=1}^k a_i = 0$$，所以把每项减去常数 $$\bar{v}_c$$ 毫不改变分子：

$$
\sum_{i=1}^k a_i v_i = \sum_{i=1}^k a_i (v_i - \bar{v}_c) = \sum_{i=1}^k \left(\frac{a_i}{\sqrt{c_i}}\right)\Big(\sqrt{c_i}(v_i - \bar{v}_c)\Big).
$$

直接对右端应用 Cauchy–Schwarz 不等式：

$$
\left(\sum_{i=1}^k a_i v_i\right)^2 \le \left(\sum_{i=1}^k \frac{a_i^2}{c_i}\right)\left(\sum_{i=1}^k c_i (v_i - \bar{v}_c)^2\right)
  \implies \frac{\left(\sum_{i=1}^k a_i v_i\right)^2}{\sum_{i=1}^k a_i^2 / c_i} \le \sum_{i=1}^k c_i (v_i - \bar{v}_c)^2.
$$

最后检验等号能否在 $$\mathcal{A}$$ 内取到：取 $$a_i^* = K c_i (v_i - \bar{v}_c)$$（$$K\ne 0$$），则两边向量成比例，Cauchy–Schwarz 精确取等；且验证求和：

$$
\sum_{i=1}^k a_i^* = K\left(\sum_{i=1}^k c_i v_i - \bar{v}_c \sum_{i=1}^k c_i\right) = K\left(\sum_{i=1}^k c_i v_i - \sum_{i=1}^k c_i v_i\right) = 0,
$$

所以 $$\boldsymbol{a}^* \in \mathcal{A}$$ 确实是一个合法对照！ $$\blacksquare$$

</details>

<p class="review crimson" markdown="span"><strong>需会证明</strong> 11 月 30 日课上，老师要求自证 P27 定理 11.2.8。先求所有非零对照的标准化误差平方的最大值，再从它的分布推出 $$F$$ 检验。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　P27 Homework：证明 Theorem 11.2.8</h4>

沿用本模块定义，令 $$\bar{U}_i = \bar{Y}_{i\cdot} - \theta_i$$，从而 $$T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) = \dfrac{\left(\sum_{i=1}^k a_i \bar{U}_i\right)^2}{S_p^2 \sum_{i=1}^k a_i^2 / n_i}$$。证明 Theorem 11.2.8：

1.  $$\displaystyle\max_{\boldsymbol{a} \in \mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) = \frac{1}{S_p^2} \sum_{i=1}^k n_i\big[(\bar{Y}_{i\cdot} - \bar{\bar{Y}}) - (\theta_i - \bar{\theta})\big]^2$$，其中 $$\bar{\bar{Y}} = \frac{\sum_{i=1}^k n_i \bar{Y}_{i\cdot}}{\sum_{i=1}^k n_i}$$，$$\bar{\theta} = \frac{\sum_{i=1}^k n_i \theta_i}{\sum_{i=1}^k n_i}$$；
2.  不仅在 $$H_0:\theta_1=\dots=\theta_k$$ 下成立，实际上对任意真实参数 $$\boldsymbol{\theta}$$ 都成立：$$\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) \sim (k - 1) F_{k-1,\, N-k}$$；特别地，在 $$H_0$$ 下它退化为 $$(k-1)$$ 倍的经典 ANOVA $$F$$ 统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：套用 Lemma 11.2.7 求出最大值**

注意分母中的 $$S_p^2 > 0$$ 不依赖对照向量 $$\boldsymbol{a}$$，可以直接提到 $$\max$$ 外面。在 Lemma 11.2.7 中取 $$v_i = \bar{U}_i = \bar{Y}_{i\cdot} - \theta_i$$ 与 $$c_i = n_i > 0$$，加权平均为

$$
\bar{v}_c = \frac{\sum_{i=1}^k n_i(\bar{Y}_{i\cdot} - \theta_i)}{\sum_{i=1}^k n_i} = \bar{\bar{Y}} - \bar{\theta}.
$$

因此 $$v_i - \bar{v}_c = (\bar{Y}_{i\cdot} - \bar{\bar{Y}}) - (\theta_i - \bar{\theta})$$。直接代入 Lemma 11.2.7 即得第一条结论：

$$
\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) = \frac{1}{S_p^2} \max_{\boldsymbol{a}\in\mathcal{A}} \frac{\left(\sum_{i=1}^k a_i \bar{U}_i\right)^2}{\sum_{i=1}^k a_i^2 / n_i}
  = \frac{1}{S_p^2}\sum_{i=1}^k n_i\big[(\bar{Y}_{i\cdot} - \bar{\bar{Y}}) - (\theta_i - \bar{\theta})\big]^2.
$$

**Step 2：证明 $$\frac{1}{k-1}\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) \sim F_{k-1,\,N-k}$$**

注意 $$\bar{U}_i = \bar{Y}_{i\cdot} - \theta_i \sim N\!\left(0,\; \frac{\sigma^2}{n_i}\right)$$ 相互独立，相当于各组以 $$n_i$$ 个均值都为 $$0$$ 的独立正态样本构造出来的组间平方和！因此（利用正态投影 / Cochran 定理：将正交子空间 $$\mathrm{span}\{\boldsymbol{1}\}$$ 的 1 维投影去掉，剩余 $$k-1$$ 维正交投影平方和除以 $$\sigma^2$$ 仍服从 $$\chi^2_{k-1}$$）：

$$
Q_1 = \frac{1}{\sigma^2}\sum_{i=1}^k n_i(\bar{U}_i - \bar{U}_w)^2 = \frac{1}{\sigma^2}\sum_{i=1}^k n_i\big[(\bar{Y}_{i\cdot} - \bar{\bar{Y}}) - (\theta_i - \bar{\theta})\big]^2 \sim \chi^2_{k-1}.
$$

同时由 Theorem B，组内合并方差满足 $$Q_2 = \frac{(N-k)S_p^2}{\sigma^2} = \frac{SS_W}{\sigma^2} \sim \chi^2_{N-k}$$，且因 $$\bar{Y}_{i\cdot}$$ 与所有组内残差 $$(Y_{ij}-\bar{Y}_{i\cdot})$$ 联合正态且不相关，故 $$Q_1$$ 与 $$Q_2$$ 相互独立！将二者各自除以自由度相除：

$$
\frac{\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta})}{k - 1} = \frac{Q_1 / (k - 1)}{Q_2 / (N - k)} \sim F_{k-1,\, N-k} \implies \max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) \sim (k-1)F_{k-1,\,N-k}.
$$

**Step 3：验证 $$H_0$$ 下的 UIT 与经典 ANOVA $$F$$ 检验完全等价**

当 $$H_0 : \theta_1 = \dots = \theta_k$$ 成立时，每个 $$\theta_i - \bar{\theta} = 0$$，分子退化为 $$\sum_{i=1}^k n_i(\bar{Y}_{i\cdot} - \bar{\bar{Y}})^2 = SS_B$$，于是

$$
\frac{1}{k-1}\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2 = \frac{SS_B / (k - 1)}{S_p^2} = \frac{MSB}{MSW} = F.
$$

因此在水平 $$\alpha$$ 下，UIT 拒绝 $$H_0$$ 的条件是 $$\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2 > (k-1)F_{k-1,\,N-k,\,\alpha}$$（等价于 $$F > F_{k-1,\,N-k,\,\alpha}$$）。至此我们证明了一个极漂亮的<strong>三位一体等价定理</strong>：<strong>正态假设下的 LRT、方差分解 $$F$$ 检验、以及全体对照上的 UIT 检验，最终导向了完全相同的拒绝域！</strong> $$\blacksquare$$

</details>

## 8.5 七个实验室的测量数据与稳健性

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=20) · [本讲导学](/statistics/ch08-01.html) · [速查与勘误](/statistics/ch08-08.html) · [精选作业](/statistics/ch08-09.html)</p>

<p id="L8-m4" class="stats-module" markdown="span">模块 4　·　P28–31　·　Kirchhoefer's Data Example &amp; ANOVA Assumptions Summary</p>

本模块对应第 28 至 31 页（P28–P31）。我们先用一组真实的药检实验数据把刚刚推导出来的 ANOVA 表格完整手算、可视化一遍，再停下来系统复盘单因素方差分析三大假定的“抗压能力（稳健性）”。

<h3 id="L8-28" markdown="span">P28–30　Kirchhoefer's Data：7 个实验室测量结果的一元方差分析实证 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW11 Q4、Q5 参照本例列 ANOVA 表。四组对照数据用自由度 $$(3,16)$$，三种秒表用 $$(2,17)$$，后者总均值须按组容量加权。</p>

11 月 30 日课上，老师要求先定义 $$Y_{ij}$$ 的实际含义，再写模型、假设、ANOVA 表及右尾拒绝规则。本题中 $$Y_{ij}$$ 表示第 $$i$$ 个实验室第 $$j$$ 次测得的药物含量，单位为 mg。

<p class="review crimson" markdown="span"><strong>考试提醒</strong> 11 月 30 日课上，老师提醒考试要带计算器，并说明会提供表格。要能手算 $$F$$ 值，再按分子、分母自由度查临界值。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　Kirchhoefer (1979) 氯苯那敏片剂含量多实验室对比实验（P28–30）</h4>

Kirchhoefer (1979) 研究了药片中马来酸氯苯那敏（chlorpheniramine maleate）含量的测定稳定性。7 个独立实验室分别对标称剂量为 $$4\text{ mg}$$ 的同一批复方片剂进行了 $$J = 10$$ 次重复测定（共 $$N = 70$$ 个数据），原始测定数据（单位：$$\text{mg}$$）如下表所示：

| 实验室 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| <strong>Lab 1</strong> | 4.13 | 4.07 | 4.04 | 4.07 | 4.05 | 4.04 | 4.02 | 4.06 | 4.10 | 4.04 |
| <strong>Lab 2</strong> | 3.86 | 3.85 | 4.08 | 4.11 | 4.08 | 4.01 | 4.02 | 4.04 | 3.97 | 3.95 |
| <strong>Lab 3</strong> | 4.00 | 4.02 | 4.01 | 4.01 | 4.04 | 3.99 | 4.03 | 3.97 | 3.98 | 3.98 |
| <strong>Lab 4</strong> | 3.88 | 3.88 | 3.91 | 3.95 | 3.92 | 3.97 | 3.92 | 3.90 | 3.97 | 3.90 |
| <strong>Lab 5</strong> | 4.02 | 3.95 | 4.02 | 3.89 | 3.91 | 4.01 | 3.89 | 3.89 | 3.99 | 4.00 |
| <strong>Lab 6</strong> | 4.02 | 3.86 | 3.96 | 3.97 | 4.00 | 3.82 | 3.98 | 3.99 | 4.02 | 3.93 |
| <strong>Lab 7</strong> | 4.00 | 4.02 | 4.03 | 4.04 | 4.10 | 3.81 | 3.91 | 3.96 | 4.05 | 4.06 |

请列出方差分析表（ANOVA Table），检验 7 个实验室的真实测量均值是否存在系统性差异（$$H_0: \theta_1 = \dots = \theta_7$$）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：计算各实验室样本均值与总均值**

数据存在两种变异来源：每个实验室内部 10 次测量的随机误差（within labs），以及 7 个实验室之间的系统偏差（between labs）。逐行求平均得：

$$
\begin{align*}
  \bar{y}_{1\cdot} = 4.062,\quad \bar{y}_{2\cdot} = 3.997,\quad \bar{y}_{3\cdot} = 4.003,\quad \bar{y}_{4\cdot} = 3.920, \\
  \bar{y}_{5\cdot} = 3.957,\quad \bar{y}_{6\cdot} = 3.955,\quad \bar{y}_{7\cdot} = 3.998,
\end{align*}
$$

全体 $$N=70$$ 个观测的总均值为 $$\bar{y}_{\cdot\cdot} = \frac{1}{7}\sum_{i=1}^7 \bar{y}_{i\cdot} \approx 3.9846\text{ mg}$$。下图直观展示了 7 个实验室均值的分布情况：

![Kirchhoefer's Data：7 个实验室测量结果的一元方差分析实证 · 图 2](fig/lecture-08-02.png){: width="1500" height="647" loading="lazy" decoding="async" }

**Step 2：计算自由度、平方和、均方与 $$F$$ 统计量（核对 P30 ANOVA 表）**

-   <strong>自由度</strong>：组数 $$I = 7$$，总样本量 $$N = 70$$，故组间 $$\mathrm{df}_B = 7 - 1 = 6$$，组内（误差）$$\mathrm{df}_W = 70 - 7 = 63$$，总自由度 $$\mathrm{df}_{\mathrm{TOT}} = 69$$。

-   <strong>平方和</strong>：

    $$
    \begin{align*}
        SS_B &= 10\sum_{i=1}^7 (\bar{y}_{i\cdot} - 3.9846)^2 \approx 0.1247 \approx 0.125,\\
        SS_W &= \sum_{i=1}^7\sum_{j=1}^{10}(y_{ij}-\bar{y}_{i\cdot})^2 \approx 0.2314 \approx 0.231,
      \end{align*}
    $$

    总平方和 $$SS_{\mathrm{TOT}} = SS_B + SS_W \approx 0.3561 \approx 0.356$$。

-   <strong>均方与 $$F$$ 值</strong>：$$MSB = \frac{0.1247}{6} \approx 0.0208 \approx 0.021$$，$$MSW = \frac{0.2314}{63} \approx 0.00367 \approx 0.0037$$，于是

    $$
    F = \frac{MSB}{MSW} = \frac{0.02079}{0.003673} \approx 5.66.
    $$

| Source | df | SS | MS | $$F$$ |
| :--- | :--- | :--- | :--- | :--- |
| Labs（组间） | 6 | 0.125 | 0.021 | <strong>5.66</strong> |
| Error（组内） | 63 | 0.231 | 0.0037 |  |
| Total | 69 | 0.356 |  |  |

**Step 3：统计判决与结论**

在 $$H_0$$ 成立时，$$F \sim F_{6,\, 63}$$。查 $$F$$ 分布表可知 $$F_{6, 63, 0.01} \approx 3.10$$（$$F_{6,63,0.001} \approx 4.34$$），观测到的 $$F = 5.66$$ 远远超过临界值（精确 $$p$$-value $$< 0.0001$$）。因此我们强烈拒绝原假设 $$H_0$$，得出结论：<strong>这 7 个实验室的测量均值之间存在显著的系统性差异！</strong>（但到底哪几对实验室不一样？这正是下一模块多重比较要回答的问题。）

</details>

<h3 id="L8-31" markdown="span">P31　ANOVA 模型三大假定的重要性与稳健性总结 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW12 Q1 要求分析假定失效的后果。11 月 30 日课上，老师讲了三条基本假定，未逐项展开 P31 的稳健性结论。</p>

<h4 markdown="span">速查　ANOVA 三大核心假定的稳健性（Robustness）评估（P31）</h4>

| 模型假定 | 违背时的后果与实战稳健性结论 |
| :--- | :--- |
| <strong>1. 正态性（Normality）</strong> | $$\varepsilon_{ij}$$ 服从正态分布。和单/双样本 $$t$$ 检验类似，当各组样本量中等或较大且分布不是极端偏斜时，受中心极限定理保护，<strong>$$F$$ 检验依然近似有效（较稳健）</strong>。 |
| <strong>2. 方差齐性（Constant Variance）</strong> | 各组误差有共同方差 $$\sigma^2$$。平衡设计下，$$F$$ 检验对轻度方差不齐通常较稳健。若样本量相差很大，合并方差会偏向样本量大的组，此时要特别小心。 |
| <strong>3. 独立性（Independence）</strong> | 同一对象的重复测量或同一群组内的观测可能相关。把它们当作独立样本会算错标准误。普通 $$F$$ 检验和 Kruskal–Wallis 检验都要求观测独立。 |

<div class="supp" markdown="1">

**直觉　方差不齐和观测相关分别怎样处理？**

12 月 7 日课上讨论了方差明显不同的情形。若响应为正且标准差随均值增大，可尝试 P9 的 Box–Cox 变换。例如标准差近似与均值成正比时，Delta 方法给出 $$\operatorname{Var}(\log Y)\approx\operatorname{Var}(Y)/[\mathbb{E}(Y)]^2$$，取对数有助于稳定方差。变换后比较的是新尺度上的均值。

若仍希望比较原尺度的均值，可考虑 Welch 单因素方差分析。每组均值的估计方差为 $$S_i^2/n_i$$，所以用 $$n_i/S_i^2$$ 加权，观测越精确的组权重越大。Welch 法允许各组方差不同，但仍要求观测独立。若同一对象测了多次，必须在模型中处理这种相关性。

</div>

## 8.6 多重比较与校正方法

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=23) · [本讲导学](/statistics/ch08-01.html) · [速查与勘误](/statistics/ch08-08.html) · [精选作业](/statistics/ch08-09.html)</p>

<p id="L8-m5" class="stats-module" markdown="span">模块 5　·　P32–40　·　Multiple Comparisons: Bonferroni, Scheffé &amp; Tukey</p>

刚才 Kirchhoefer 数据做完 $$F$$ 检验后，我们只知道“7 个实验室均值不全相等”，却完全不知道是 Lab 1 和 Lab 4 不同，还是 Lab 2 和 Lab 5 不同。如果为了查清楚每对实验室的差异，就朴素地对 $$\binom{7}{2}=21$$ 对实验室各自做一个水平为 $$\alpha = 0.05$$ 的两样本 $$t$$ 检验，会发生什么可怕的事情？本模块（P32–P40）系统讲解<strong>多重比较陷阱</strong>以及解决它的三大经典方法：<strong>Bonferroni</strong>、<strong>Scheffé</strong> 与 <strong>Tukey</strong>。

<h3 id="L8-32" markdown="span">P32–33　Multiple Comparisons Problem：为什么同时做很多检验会出大问题？ <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW13 Q1](/statistics/ch08-09.html#hw13q1) 证明总体原假设为真时多次两两 $$t$$ 检验至少误拒一次的概率可超过 $$\alpha$$。组均值与组内均方被重复使用，不能直接套独立公式。</p>

把要同时作结论的一组假设称为一个检验族。其<strong>族错误率（family-wise error rate，FWER）</strong>是至少错误拒绝一个真实零假设的概率。每项检验各自的误拒概率都不超过 $$\alpha$$，还不足以保证整个检验族的 FWER 不超过 $$\alpha$$。

<div class="example" markdown="1">

<h4 markdown="span">例题　P33 例题：20 个独立假设同时检验时的第一类错误膨胀</h4>

假设你手头同时要检验 $$20$$ 个彼此独立的零假设 $$H_{0i}$$（$$i = 1, \dots, 20$$），每一个检验都设定在显著性水平 $$\alpha = 0.05$$。假如实际上这 $$20$$ 个零假设<strong>全部为真</strong>（没有任何真实差异），请问“仅仅因为随机运气，至少观察到 1 个显著结果（误拒绝至少 1 个 $$H_{0i}$$）”的概率是多少？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

因为这 20 个检验相互独立且所有零假设 $$H_{0i}$$ 均成立，记事件 $$E_i$$ 表示“第 $$i$$ 个检验得出显著结论（拒绝 $$H_{0i}$$）”。于是 $$P(E_i \mid H_{0i}) = 0.05$$，$$P(E_i^c \mid H_{0i}) = 0.95$$。使用补事件技巧：

$$
\begin{align*}
  P(\text{至少 1 个检验显著} \mid H_{01},\dots,H_{0,20})
  &= 1 - P(\text{20 个检验全都不显著} \mid H_{01},\dots,H_{0,20}) \\
  &= 1 - \prod_{i=1}^{20} P(E_i^c \mid H_{0i}) \\
  &= 1 - (1 - 0.05)^{20} \approx 1 - 0.3585 = 0.6415 \approx 64\%.
\end{align*}
$$

12 月 7 日课上，老师把这个问题带回七个实验室。共有 $$\binom72=21$$ 对。假如这 $$21$$ 次检验独立、所有均值相同、每次误拒率恰为 $$0.05$$，那么至少误拒一次的概率为 $$1-0.95^{21}\approx0.659$$。

<strong>真实数据中为什么不能直接用这个数？</strong> 比较实验室 1 与 2、1 与 3 时，两个差都用到了 $$\bar Y_{1\cdot}$$。即使各组独立，两差的协方差也为

$$
\operatorname{Cov}(\bar Y_{1\cdot}-\bar Y_{2\cdot},\bar Y_{1\cdot}-\bar Y_{3\cdot})
 =\operatorname{Var}(\bar Y_{1\cdot})=\sigma^2/10.
$$

这些检验还共用组内均方，$$0.659$$ 只是独立情形的示意值。

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW13 第 1 题　未经校正的多重检验](/statistics/ch08-09.html#hw13q1)</p>

<h3 id="L8-34" markdown="span">P34–35　Bonferroni Correction（邦费罗尼校正） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW13 Q4(a) 对四组的六个均值差构造同时覆盖率 $$95\%$$ 的 Bonferroni 区间。每个双侧区间的单尾概率为 $$0.05/12$$。</p>

最简单、最通用（完全不需要知道各检验之间是否独立）的多重比较防线，就是利用概率论第一课学过的 <strong>Bonferroni Inequality</strong>。

<div id="c134" class="theorem" markdown="1">

<h4 markdown="span">结论　Bonferroni 不等式与校正方法（P34–P35）</h4>

对任意 $$k$$ 个事件 $$A_1, \dots, A_k$$（<strong>无需任何独立性假定</strong>！），成立 <strong>Bonferroni inequality</strong>：

$$
P\!\left(\bigcap_{i=1}^k A_i\right) \ge 1 - \sum_{i=1}^k \big(1 - P(A_i)\big),
  \qquad \text{等价于} \qquad
  P\!\left(\bigcup_{i=1}^k B_i\right) \le \sum_{i=1}^k P(B_i) \;\;(\text{令 } B_i = A_i^c).
$$

<strong>Bonferroni 校正法则</strong>：若要同时进行 $$k$$ 个假设检验（或同时构造 $$k$$ 个置信区间），只需把每个单独检验的显著性水平收紧为 $$\alpha / k$$（或每个区间的置信水平提高到 $$1 - \alpha/k$$），即可严格保证：

-   <strong>整体族错误率（FWER）</strong>：$$P(\text{在 } H_0 \text{ 下至少}\text{错误拒绝一个假设}) \le \sum_{i=1}^k \frac{\alpha}{k} = \alpha$$；
-   <strong>同时置信水平（Simultaneous Confidence Level）</strong>：<br />$$P(\text{所有 } k \text{ 个区间}\text{同时覆盖各自真值}) \ge 1 - k\cdot\frac{\alpha}{k} = 1 - \alpha$$。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

令 $$B_i = A_i^c$$，由 De Morgan 对偶律与概率次可加性（Boole 不等式）：

$$
P\!\left(\bigcap_{i=1}^k A_i\right) = 1 - P\!\left(\bigcup_{i=1}^k A_i^c\right) \ge 1 - \sum_{i=1}^k P(A_i^c) = 1 - \sum_{i=1}^k \big(1 - P(A_i)\big).
$$

12 月 7 日课上，老师指出，即使检验之间相关，并集上界仍成立。为避免把组数和检验数混淆，下文用 $$m$$ 表示比较次数。令 $$I_0$$ 表示实际为真的零假设下标集合，$$R_i$$ 表示拒绝第 $$i$$ 个假设的事件。若事先分配水平 $$\alpha_i$$，满足 $$\sum_i\alpha_i\le\alpha$$，则

$$
\mathrm{FWER}=P\!\left(\bigcup_{i\in I_0} R_i\right)
 \le \sum_{i\in I_0}P(R_i)
 \le \sum_{i\in I_0}\alpha_i\le\alpha.
$$

这里仅把误拒真实零假设计为错误，因此即使有些组的均值确实不同，结论也成立。 $$\blacksquare$$

</details>

<aside class="stats-lab" id="lab-L8-34" data-lab="L8-34" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>做 20 次检验，误报会有多常见？</h4>

回到 P33 的例子。假设各检验独立、所有零假设为真，比较每次用 5% 和用 5% / m 两种做法。

<div data-experiment hidden>
<div data-control><label>检验次数 m <output for="control-L8-34"></output><input type="range" id="control-L8-34" min="1" max="60" step="1" value="20"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

独立且每次误拒概率恰为 a 时，至少一次误拒的概率是 1−(1−a)ᵐ。Bonferroni 将 a 改成 0.05/m。即使检验相关，由并集上界仍能保证族错误率不超过 5%。七个实验室的 21 对比较共享数据，不能直接套独立公式。

[相关知识卡　Bonferroni 不等式与校正方法（P34–P35）](/statistics/ch08-06.html#c134)

</details>

</aside>

<div class="example" markdown="1">

<h4 markdown="span">例题　原始 $$p$$ 值为 $$0.01$$ 的一对实验室，差异显著吗？</h4>

在七个实验室的全部 $$21$$ 对比较中，要求 $$\mathrm{FWER}\le0.05$$。按 Bonferroni 等分水平，如何判断这一对？相应的每个双侧区间需要多高的置信水平？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

<strong>方法一，调整阈值。</strong>每次检验用 $$\alpha/m=0.05/21\approx0.00238$$。由于 $$0.01>0.00238$$，这对实验室的差异未达到校正后的显著性标准。

<strong>方法二，调整 $$p$$ 值。</strong>将 $$p_i\le\alpha/m$$ 两边乘 $$m$$，等价于比较 $$p_i^{\mathrm{adj}}=\min(1,mp_i)$$ 与 $$\alpha$$。本题 $$p_i^{\mathrm{adj}}=21\times0.01=0.21>0.05$$。两种方法任选其一，不要对调整后的 $$p$$ 值再用 $$\alpha/m$$。

每个区间的置信水平为 $$1-0.05/21\approx99.762\%$$，每尾概率为 $$0.05/42$$。所有区间同时覆盖各自真值的概率至少为 $$95\%$$。

</details>

<div class="supp" markdown="1">

**直觉　Bonferroni 校正为何偏保守？（概念辨析）**

Bonferroni 校正<strong>并不假定各检验相互独立</strong>。恰恰相反，正是因为它需要兜住“各检验之间任意相关结构下的最坏情形”，用简单相加 $$\sum_{i=1}^k P(B_i)$$ 放缩并集概率 $$P(\bigcup_{i=1}^k B_i)$$、忽略了事件之间的重叠交集部分，所以当检验个数 $$k$$ 很大（尤其是各检验高度正相关）时，它才会显得<strong>偏保守（too conservative）</strong>、功效偏低。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW13 第 1 题　未经校正的多重检验](/statistics/ch08-09.html#hw13q1)</p>

<h3 id="L8-36" markdown="span">P36–37　Scheffé 法与所有对照的同时区间 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>期末范围</strong> Bonferroni、Scheffé 与 Tukey 都在考试范围内。HW12 Q8（Bonus）的两种同时区间均为重点，需会推导。HW13 Q2–4 的临界值比较、检验与区间计算是作业重点。</p>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW13 Q2 证明固定对照的双侧 $$t$$ 临界值不超过 Scheffé 临界值。可从一个标准化对照的平方不超过全部对照的最大值出发。</p>

Bonferroni 只适合预先定好有限个（$$k$$ 个）比较。如果你做完 ANOVA 发现 $$F$$ 显著，然后<strong>看着数据临时挑出</strong>某个奇怪的线性对比（比如 Lab 1 和 Lab 3 的平均去比 Lab 4 和 Lab 6 的平均），这种“数据窥探（data snooping）”怎么控制假阳性？答案是利用 Module 3 的 Theorem 11.2.8——这就是著名的 <strong>Scheffé Method（S 法）</strong>！

<div id="c135" class="theorem" markdown="1">

<h4 markdown="span">结论　Scheffé 同时置信区间定理（P36–P37）</h4>

在单因素 ANOVA 模型与正态同方差假定下，记 $$M = \sqrt{(k - 1) F_{k-1,\, N-k,\, \alpha}}$$（这里 $$F_{k-1, N-k, \alpha}$$ 为上侧 $$\alpha$$ 分位数），且合并样本方差为 $$S_p^2 = \frac{1}{N-k}\sum_{i=1}^k (n_i - 1) S_i^2$$。那么以精确的 $$1 - \alpha$$ 概率，下面这族不等式<strong>对一切无穷多个对照 $$\boldsymbol{a} = (a_1,\dots,a_k) \in \mathcal{A}$$（$$\sum_{i=1}^k a_i = 0$$）同时成立</strong>：

$$
\sum_{i=1}^k a_i \bar{Y}_{i\cdot} - M\sqrt{s_p^2 \sum_{i=1}^k \frac{a_i^2}{n_i}}
  \;\le\; \sum_{i=1}^k a_i \theta_i \;\le\;
  \sum_{i=1}^k a_i \bar{Y}_{i\cdot} + M\sqrt{s_p^2 \sum_{i=1}^k \frac{a_i^2}{n_i}}.
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

其实证明就是 Theorem 11.2.8 的一行反演！由 Theorem 11.2.8，对任意真实参数 $$\boldsymbol{\theta}$$，都有 $$\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) \sim (k-1)F_{k-1,N-k}$$。因此

$$
P_{\boldsymbol{\theta}}\!\left(\forall \boldsymbol{a}\in\mathcal{A},\;\; T_{\boldsymbol{a}}(\boldsymbol{\theta}) \le M\right)
  = P_{\boldsymbol{\theta}}\!\left(\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2(\boldsymbol{\theta}) \le (k-1)F_{k-1,\,N-k,\,\alpha}\right) = 1 - \alpha.
$$

把 $$T_{\boldsymbol{a}}(\boldsymbol{\theta}) \le M$$ 中的分母 $$\sqrt{s_p^2 \sum_{i=1}^k a_i^2 / n_i}$$ 乘到不等号右边并展开绝对值，立刻得到上式！ $$\blacksquare$$

</details>

<div class="supp" markdown="1">

**直觉　Scheffé 法的优势与代价（P37）**

Scheffé 法极其大气：它允许样本量 $$n_i$$ 不相等，而且同时保护了<strong>整个线性空间 $$\mathcal{A}$$ 里所有无穷多个对照</strong>（哪怕是你看到数据后才临时想到的复杂对比，也能保证总体一类错误 $$\le \alpha$$，甚至严格与整体 $$F$$ 检验同步——当 $$F$$ 检验拒绝 $$H_0$$ 时，必存在至少一个对照的 Scheffé 区间不含 $$0$$）。但“天下没有免费的午餐”：因为要撑起无穷多个对照的保护伞，它的乘子 $$\sqrt{(k-1)F_{k-1,N-k,\alpha}}$$ 往往比单独对照的 $$t_{N-k, \alpha/2}$$ 宽出一大截！

</div>

<h3 id="L8-38" markdown="span">P38–40　Tukey's Method（图基 HSD 法）：专为配对均值比较打造的利器 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW13 Q4(b) 不等组容量用 Tukey–Kramer。半宽为 $$q\sqrt{\mathrm{MSW}(1/n_i+1/n_j)/2}$$，逐对比较两法的区间是否含零。</p>

如果我们不像 Scheffé 那样贪心地覆盖“一切任意对照”，而仅仅关心<strong>所有两两配对之差 $$\mu_{i_1} - \mu_{i_2}$$</strong>（共有 $$\binom{I}{2}$$ 对），在各组样本量相等的平衡设计下，John Tukey 给出了一种基于<strong>学生化极差分布（Studentized Range Distribution）</strong>的精确方法——它既能保证全体配对比较的同时置信水平恰好为 $$1-\alpha$$，在本例全部配对比较中，区间也比 Scheffé 与 Bonferroni 更窄。

<div id="c136" class="definition" markdown="1">

<h4 markdown="span">定义　学生化极差分布与 Tukey 同时置信区间（P38–P40）</h4>

设在平衡设计下，各组样本量相等（$$n_1 = \dots = n_I = J$$，注意这里改用 $$I$$ 表示组数、$$J$$ 表示每组样本量，组内自由度为 $$I(J-1)$$），误差独立同分布于 $$N(0,\sigma^2)$$。记第 $$i$$ 组的真实均值为 $$\mu_i$$（前面记作 $$\theta_i$$），则中心化样本均值 $$\bar{Y}_{i\cdot} - \mu_i \overset{\mathrm{i.i.d.}}{\sim} N(0, \sigma^2 / J)$$，且方差 $$\sigma^2$$ 的独立合并无偏估计为 $$s_p^2$$（自由度 $$I(J-1)$$）。

1.  <strong>学生化极差统计量（<strong>Studentized Range Statistic</strong>）</strong>：

    $$
    Q = \max_{1 \le i_1, i_2 \le I} \frac{\big\vert(\bar{Y}_{i_1\cdot} - \mu_{i_1}) - (\bar{Y}_{i_2\cdot} - \mu_{i_2})\big\vert}{s_p / \sqrt{J}},
    $$

    它服从参数为 $$I$$（组数）和 $$I(J-1)$$（$$s_p^2$$ 自由度）的<strong>学生化极差分布</strong>，记其上侧 $$\alpha$$ 分位数为 $$q_{I:\,I(J-1)}(\alpha)$$。

2.  <strong>Tukey 同时 $$100(1-\alpha)\%$$ 置信区间（P39）</strong>：对所有配对均值差 $$\mu_{i_1} - \mu_{i_2}$$，同时以精确概率 $$1-\alpha$$ 成立：

    $$
    (\bar{Y}_{i_1\cdot} - \bar{Y}_{i_2\cdot}) \pm q_{I:\,I(J-1)}(\alpha) \frac{s_p}{\sqrt{J}}.
    $$

3.  <strong>对偶检验规则（P40）</strong>：若某对 $$(i_1, i_2)$$ 的 Tukey 置信区间不包含 $$0$$，即

    $$
    \vert\bar{Y}_{i_1\cdot} - \bar{Y}_{i_2\cdot}\vert > q_{I:\,I(J-1)}(\alpha) \frac{s_p}{\sqrt{J}},
    $$

    则拒绝 $$H_0:\mu_{i_1} = \mu_{i_2}$$。全体配对检验的族错误率不超过 $$\alpha$$，在上述平衡正态模型且所有均值相等时恰好为 $$\alpha$$。

</div>

$$Q$$ 取的是所有配对误差的最大值，所以查学生化极差表时直接用整体水平 $$\alpha$$，无需再除以配对数。反过来，这个分布也能算出前面未校正时的族错误率。在平衡正态模型且所有均值相等时，$$\max_{i<j}\vert t_{ij}\vert=Q/\sqrt2$$。对七个实验室逐对用普通双侧 $$5\%$$ 检验，共用组内均方，则

$$
\mathrm{FWER}=P\!\left(Q>\sqrt2\,t_{63,\,0.025}\right)\approx0.426 .
$$

这里 $$t_{63,\,0.025}$$ 是上侧分位数。这个值超过 $$0.05$$，也与假想独立时的 $$0.659$$ 不同。

<div class="example" markdown="1">

<h4 markdown="span">例题　七个实验室的同时区间，怎样从半宽判断哪几组不同？</h4>

沿用 P28–30 的数据。七个实验室各测量 $$10$$ 次，组内自由度为 $$63$$，$$s_p^2=\mathrm{MSW}=0.2314/63$$。在整体水平 $$0.05$$ 下，用 Bonferroni、Tukey 和 Scheffé 比较所有两两均值差，并解释三种方法的结论。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步，区分单个均值的标准误和两个均值之差的标准误。**

七组容量相同，故区间半宽与选哪一对无关。设

$$
s_{\bar Y}=\frac{s_p}{\sqrt{10}}\approx0.01917,\qquad
 s_D=s_p\sqrt{\frac1{10}+\frac1{10}}\approx0.02710\quad(\mathrm{mg}).
$$

Tukey 的 $$Q$$ 已用单个均值的标准误作分母。另三行以均值差为对象，乘 $$s_D$$。

**第二步，查上侧分位数，计算半宽。**

12 月 7 日课上，老师用同一组实验室数据比较四种区间。表中保留课堂近似值，最后一列用未提前舍入的分位数复算。半宽单位均为 mg。

| 方法 | 半宽的计算式 | 课堂近似值 | 复算值 |
| :--- | :--- | :--- | :--- |
| 单对 $$t$$ 区间 | $$t_{63,\,0.025}\,s_D$$ | $$0.054$$ | $$0.05416$$ |
| Bonferroni | $$t_{63,\,0.05/42}\,s_D$$ | $$0.086$$ | $$0.08581$$ |
| Tukey | $$q_{7:\,63}(0.05)\,s_{\bar Y}$$ | $$0.082$$ | $$0.08255$$ |
| Scheffé | $$\sqrt{6F_{6,\,63,\,0.05}}\,s_D$$ | $$0.100$$ | $$0.09951$$ |

普通 $$t$$ 区间只保证事先指定的一对达到 $$95\%$$ 覆盖率。其余三行都能同时保护全部 $$21$$ 对，Scheffé 还能保护任意线性对照。

**第三步，把均值差与半宽比较。**

设半宽为 $$h$$。当 $$\vert\bar y_{i\cdot}-\bar y_{j\cdot}\vert>h$$ 时，区间不含零。先看一对最接近临界值的实验室，$$\bar y_{3\cdot}-\bar y_{4\cdot}=4.003-3.920=0.083$$。Tukey 区间为

$$
0.083\pm0.08255=[0.00045,0.16555]\ \mathrm{mg}.
$$

它刚好排除了零。Bonferroni 区间下端为 $$0.083-0.08581=-0.00281$$，Scheffé 区间也包含零。若过早把 Tukey 半宽舍入成 $$0.083$$，就会改变判断。

逐对检查，三种方法都检出实验室 1 与 4、1 与 5、1 与 6 的差异，均值差分别为 $$0.142,0.105,0.107$$ mg。Tukey 还检出 3 与 4。其余各对均值差的绝对值至多为 $$0.078$$ mg，三种方法都没有检出差异。

</details>

<div class="custom" markdown="1">

**易错　选比较对象和解释结果时的三个常见错误**

12 月 7 日课上，老师特别提醒，不能做完许多比较后只报告显著的几项。

1.  若在 $$21$$ 对中挑出最显著的 $$3$$ 对，Bonferroni 仍须计入所有可能被选中的 $$21$$ 对。
2.  总体 $$F$$ 检验只检验一次“七个均值是否全相等”。这里的多重校正用于后续比较，不能再把该总体检验的水平除以 $$21$$。
3.  区间包含零说明证据不足以断定有差异。例如实验室 2 与 7 相差 $$-0.001$$ mg，Tukey 区间约为 $$[-0.08355,0.08155]$$ mg。许多非零差值仍与数据相容，不能据此断定两组相等。

</div>

12 月 7 日课上，老师按研究问题选择方法。只预先指定少数几项比较，优先考虑 Bonferroni。需要全部两两比较，用 Tukey。若看过数据后还想探索任意线性对照，用 Scheffé。

<h4 markdown="span">速查　多重比较三大方法横向对比决策表</h4>

| 方法 | 保护的比较族 | 样本量要求 | 特点与区间宽度评价 |
| :--- | :--- | :--- | :--- |
| <strong>Bonferroni</strong> | 事先确定的 $$m$$ 项比较 | 允许不等组容量 | 每项检验本身须有效。校正不要求检验之间独立，适合少量预设比较。 |
| <strong>Scheffé</strong> | 所有线性对照 | 允许不等组容量 | 可在观察数据后选对照。本例中同时保护的范围最广，半宽也最大。 |
| <strong>Tukey</strong> | 所有两两均值差 | 等组容量时精确 | 本例中三种同时区间里半宽最小。组容量不等时用 Tukey–Kramer。 |

<p class="related" markdown="span"><span>关联作业</span> [HW13 第 3 题　基于两两比较的 union–intersection test](/statistics/ch08-09.html#hw13q3)</p>

## 8.7 Kruskal–Wallis 检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=29) · [本讲导学](/statistics/ch08-01.html) · [速查与勘误](/statistics/ch08-08.html) · [精选作业](/statistics/ch08-09.html)</p>

<p id="L8-m6" class="stats-module" markdown="span">模块 6　·　P41–45　·　Non-Parametric Alternative: The Kruskal–Wallis Test</p>

如果箱线图或残差检验告诉你，数据存在严重偏态或极端离群值，正态分布假定彻底站不住脚，又找不到合适的 Box–Cox 变换，该怎么办？本模块（P41–P45）给出单因素 ANOVA 最经典的<strong>非参数替代方案——Kruskal–Wallis 检验</strong>。

<h3 id="L8-41" markdown="span">P41–43　Kruskal–Wallis 检验：从数值变异转向“秩次变异” <small class="priority">不考/没多讲</small></h3>

<p class="review amber" markdown="span"><strong>期末不考</strong> 本模块 P41–45 全部不考，包括 Kruskal–Wallis 的排秩、统计量、近似分布与例题。前面 P2–40 的方差分析与多重比较均在考试范围内。</p>

<strong>Kruskal–Wallis test</strong> 本质上是两样本非参数 <strong>Mann–Whitney</strong>（Wilcoxon 秩和）检验向 $$I$$ 个独立组（注：P41 写 $$k$$ 个总体，P42–43 写 $$I$$ 组）的推广。它不需要任何正态分布假定，所检验的零假设与备择假设为：

$$
H_0:\ F_1=\dots=F_I\quad\text{（各组分布相同）}
  \qquad\text{vs.}\qquad
  H_1:\ \exists\,i,j,\ F_i\ne F_j .
$$

若各组只发生位置平移，即 $$F_i(y)=F(y-\mu_i)$$，各组形状、尺度相同，且共同分布有唯一中位数 $$m$$，则第 $$i$$ 组中位数为 $$m+\mu_i$$。此时分布相同等价于各组中位数相同。若形状或尺度也可能不同，拒绝 $$H_0$$ 只能说明有分布差异，单凭检验结果无法断定中位数不同。

<div id="c137" class="definition" markdown="1">

<h4 markdown="span">定义　Kruskal–Wallis 统计量定义与计算简化式（P42–P43）</h4>

将所有 $$I$$ 组共 $$N = \sum_{i=1}^I n_i$$ 个观测数据合并到一起从小到大排秩（如有相同数值即结/ties，取平均秩）。记 $$R_{ij}$$ 为观测 $$Y_{ij}$$ 在合并总样本中的秩（rank），定义：

1.  <strong>第 $$i$$ 组平均秩</strong>：$$\bar{R}_{i\cdot} = \dfrac{1}{n_i}\sum_{j=1}^{n_i} R_{ij}$$；

2.  <strong>全体观测总平均秩</strong>：$$\bar{R}_{\cdot\cdot} = \dfrac{1}{N}\sum_{i=1}^I \sum_{j=1}^{n_i} R_{ij} = \dfrac{1}{N}\sum_{i=1}^I n_i \bar{R}_{i\cdot} = \dfrac{N + 1}{2}$$；

3.  <strong>秩的组间平方和</strong>：$$SS_B^{(\mathrm{rank})} = \sum_{i=1}^I n_i(\bar{R}_{i\cdot} - \bar{R}_{\cdot\cdot})^2$$（该值越大，说明各组秩的位置越分化，反对 $$H_0$$ 的证据越强）；

4.  <strong>Kruskal–Wallis $$K$$ 统计量</strong>：

    $$
    K = \frac{12}{N(N+1)}SS_B^{(\mathrm{rank})} = \frac{12}{N(N+1)}\left(\sum_{i=1}^I n_i \bar{R}_{i\cdot}^2\right) - 3(N + 1).
    $$

    在 $$H_0$$ 成立（$$I$$ 组分布完全相同）且各组样本量不太小时，$$K$$ 近似服从自由度为 $$I - 1$$ 的卡方分布 $$\chi^2_{I-1}$$，因此近似 $$p$$-value 为

    $$
    p\text{-value} = P(\chi^2_{I-1} > K).
    $$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

下面三行给出 $$K$$ 统计量计算化简公式（P43）的严格证明： 利用 $$\sum_{i=1}^I n_i = N$$ 以及 $$\sum_{i=1}^I n_i\bar{R}_{i\cdot} = \sum_{r=1}^N r = \frac{N(N+1)}{2} = N\bar{R}_{\cdot\cdot}$$，直接展开 $$SS_B^{(\mathrm{rank})}$$：

$$
\begin{align*}
  SS_B^{(\mathrm{rank})}
  &= \sum_{i=1}^I n_i \left(\bar{R}_{i\cdot} - \frac{N+1}{2}\right)^2 \\
  &= \sum_{i=1}^I n_i \bar{R}_{i\cdot}^2 - (N+1)\underbrace{\sum_{i=1}^I n_i\bar{R}_{i\cdot}}_{=\,\frac{N(N+1)}{2}} + \left(\frac{N+1}{2}\right)^2 \underbrace{\sum_{i=1}^I n_i}_{=\,N} \\
  &= \sum_{i=1}^I n_i \bar{R}_{i\cdot}^2 - \frac{N(N+1)^2}{2} + \frac{N(N+1)^2}{4} = \sum_{i=1}^I n_i \bar{R}_{i\cdot}^2 - \frac{N(N+1)^2}{4}.
\end{align*}
$$

两边同乘以 $$\frac{12}{N(N+1)}$$，立刻化简出第二项 $$\frac{12}{N(N+1)}\cdot\frac{N(N+1)^2}{4} = 3(N+1)$$，从而

$$
K = \frac{12}{N(N+1)}\left(\sum_{i=1}^I n_i \bar{R}_{i\cdot}^2\right) - 3(N+1). \qquad\blacksquare
$$

</details>

<div class="supp" markdown="1">

**直觉　揭秘神秘常数 $$\frac{12}{N(N+1)}$$ 从何而来？**

为什么公式前面偏偏乘了一个看起来很奇怪的 $$\frac{12}{N(N+1)}$$？其实它就是<strong>把原始观测值 $$Y_{ij}$$ 替换成秩次 $$R_{ij}$$ 后，“用总体已知方差代替 $$s_p^2$$”的标准化 $$SS_B$$！</strong>

-   在无结的离散均匀分布 $$\{1, 2, \dots, N\}$$ 上抽样，总体方差精确已知为 $$\sigma_R^2 = \frac{N^2 - 1}{12}$$（回顾概率论中均匀分布方差公式）；
-   因为是从有限总体 $$\{1,\dots,N\}$$ 做<strong>无放回</strong>分配给 $$I$$ 个组，再乘以有限总体修正因子 $$\frac{N}{N-1}$$，组均值的有效方差因子就是 $$\frac{N}{N-1}\cdot\frac{N^2-1}{12} = \frac{N(N+1)}{12}$$！
-   用 $$SS_B^{(\mathrm{rank})}$$ 除以这个理论方差因子 $$\frac{N(N+1)}{12}$$，就得到近似 $$\chi^2_{I-1}$$ 分布的 $$K = \frac{12}{N(N+1)}SS_B^{(\mathrm{rank})}$$！

</div>

<h3 id="L8-44" markdown="span">P44–45　$$\chi^2$$ 分位数表读法与 Kirchhoefer 数据的非参数检验 <small class="priority">不考/没多讲</small></h3>

第 44 页（P44）附带了一张经典的 <strong>Table 3: Percentiles of the $$\chi^2$$ Distribution</strong>。使用这张表时请特别注意它的表头图例：阴影面积 $$P$$ 画在密度曲线的<strong>左侧</strong>，即表内数值 $$\chi^2_P$$ 满足的是<strong>下侧累积概率</strong> $$P(W \le \chi^2_P) = P$$！下表摘录与本例相关（$$\mathrm{df} = 6$$）的关键临界值：

| $$\mathrm{df}$$ | $$\chi^2_{0.05}$$ | $$\chi^2_{0.10}$$ | $$\chi^2_{0.90}$$ | $$\chi^2_{0.95}$$ | $$\chi^2_{0.975}$$ | $$\chi^2_{0.99}$$ | $$\chi^2_{0.995}$$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 6 | 1.64 | 2.20 | 10.64 | 12.59 | 14.45 | 16.81 | <strong>18.55</strong> |

<div class="example" markdown="1">

<h4 markdown="span">例题　P45 例题：用 Kruskal–Wallis 检验重新分析 Kirchhoefer 药片数据</h4>

针对 Module 4 中的 Kirchhoefer (1979) 7 个实验室（每组 $$n_i = 10$$，总计 $$N = 70$$）数据，请在不依赖正态性假定的前提下，用 <strong>Kruskal–Wallis test</strong> 检验 7 个实验室的测量分布是否完全相同（已知合并排序后算得 $$K \approx 29.51$$，这里我们补全各组平均秩的中间过程并查表给出 $$p$$-value 范围与结论）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：合并排秩并核对各实验室平均秩**

将 70 个氯苯那敏含量数据合在一起从小到大排序（对相同数值取平均秩，如最小值为 $$3.81$$ 排第 1，最大值为 $$4.13$$ 排第 70），总平均秩为 $$\bar{R}_{\cdot\cdot} = \frac{70+1}{2} = 35.5$$。7 个实验室的组平均秩依次为：$$\bar{R}_{1\cdot} = 59.85$$，$$\bar{R}_{2\cdot} = 39.60$$，$$\bar{R}_{3\cdot} = 39.00$$，$$\bar{R}_{4\cdot} = 15.50$$，$$\bar{R}_{5\cdot} = 26.40$$，$$\bar{R}_{6\cdot} = 26.55$$，$$\bar{R}_{7\cdot} = 41.60$$。可以看到与均值排序几乎如出一辙：Lab 1 的平均秩最高（接近 60），而 Lab 4 的平均秩最低（仅 15.5）！

**Step 2：代入公式验证 Kruskal–Wallis 统计量 $$K$$**

利用计算简化式（$$N=70,\; n_i=10$$），先算加权平均秩平方和： $$\sum_{i=1}^7 10\,\bar{R}_{i\cdot}^2 = 10(59.85^2 + 39.60^2 + 39.00^2 + 15.50^2 + 26.40^2 + 26.55^2 + 41.60^2) = 100438.55$$，代回得

$$
K = \frac{12}{70 \times 71}\times 100438.55 - 3 \times 71 = 242.5076 - 213 = 29.5076 \approx 29.51,
$$

与 P45 给出的 $$K = 29.51$$ 完全一致！（注：本数据存在少量结/ties，未作结修正的近似 $$K$$ 已足够说明问题；若作结修正只会让 $$K$$ 略微更大。）

**Step 3：查 $$\chi^2_6$$ 分位数表作出统计结论**

在 $$H_0$$ 下，$$K$$ 近似服从 $$\chi^2_{7-1} = \chi^2_6$$ 分布。查 P44 卡方表 $$\mathrm{df} = 6$$ 一行最右侧一列：$$\chi^2_{6,\, 0.995} = 18.55$$。因为观测值 $$K = 29.51 > 18.55$$，所以右尾 $$p$$-value 满足

$$
p\text{-value} = P(\chi^2_6 > 29.51) < P(\chi^2_6 > 18.55) = 1 - 0.995 = 0.005.
$$

因此，即使完全放弃正态分布假定，非参数分析依然得出与 ANOVA $$F$$ 检验完全一致的强烈结论：<strong>7 个实验室的测量分布之间确实存在显著的系统性差异！</strong>

</details>

## 8.8 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-08.pdf#page=32) · [本讲导学](/statistics/ch08-01.html) · [精选作业](/statistics/ch08-09.html)</p>

<h3 id="L8-summary" markdown="span">全讲速查</h3>

**Lecture 8：Analysis of Variance 期末核心速查表**

<h4 markdown="span">速查　一、单因素 ANOVA 模型、平方和分解与精确检验</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>两类等价模型</strong> | <strong>单元均值模型</strong>：$$Y_{ij}=\theta_i+\varepsilon_{ij}$$（可识别）；<strong>效应模型</strong>：$$Y_{ij}=\mu+\tau_i+\varepsilon_{ij}$$（不可识别，需加约束如 $$\sum_{i=1}^I \tau_i=0$$）。 |
| <strong>平方和分解恒等式</strong> | $$SS_{\mathrm{TOT}} = SS_W + SS_B$$，其中 $$SS_W=\sum_i\sum_j(Y_{ij}-\bar{Y}_{i\cdot})^2$$，$$SS_B=\sum_i n_i(\bar{Y}_{i\cdot}-\bar{Y}_{\cdot\cdot})^2$$。 |
| <strong>Theorem A（期望）</strong> | 仅需独立、零均值、同方差 $$\sigma^2$$：$$\mathbb{E}(SS_W)=(N-I)\sigma^2$$；$$\mathbb{E}(SS_B)=\sum_{i=1}^I n_i(\theta_i-\bar{\theta}_w)^2+(I-1)\sigma^2$$，其中 $$\bar{\theta}_w = \frac{1}{N}\sum n_i\theta_i$$；合并方差 $$s_p^2 = \frac{SS_W}{N-I}=\frac{\sum(n_i-1)s_i^2}{N-I}$$ 无偏估计 $$\sigma^2$$。 |
| <strong>Theorem B &amp; C</strong> | 正态误差下：$$SS_W/\sigma^2\sim\chi^2_{N-I}$$；$$H_0$$ 下 $$SS_B/\sigma^2\sim\chi^2_{I-1}$$ 且 $$SS_B\perp\!\!\!\perp SS_W$$，故 $$F=\frac{MSB}{MSW}=\frac{SS_B/(I-1)}{SS_W/(N-I)} \overset{H_0}{\sim} F_{I-1,N-I}$$。 |
| <strong>三位一体等价检验</strong> | 正态单因素下，<strong>ANOVA $$F$$ 检验</strong> $$\equiv$$ <strong>LRT</strong>（$$\lambda=(1+\frac{I-1}{N-I}F)^{-N/2}$$）$$\equiv$$ <strong>全体对照上的 UIT</strong>（$$\frac{1}{k-1}\max_{\boldsymbol{a}\in\mathcal{A}}T_{\boldsymbol{a}}^2 = F$$）。 |
| <strong>Box–Cox 与稳健性</strong> | $$g_\lambda(y)=(y^\lambda-1)/\lambda$$（$$\lambda\ne 0$$），$$\log y$$（$$\lambda=0$$）；<strong>独立性</strong>最不可违背，<strong>平衡设计</strong>抗方差不齐，大样本抗轻微非正态。 |

<h4 markdown="span">速查　二、多重比较三法（可考）与 Kruskal–Wallis 检验（不考）</h4>

| 方法 | 检验统计量 / 同时置信区间 / 适用场景 |
| :--- | :--- |
| <strong>Bonferroni 校正</strong> | $$m$$ 次比较每次取水平 $$\alpha/m$$（置信度 $$1-\alpha/m$$），无需独立性假定即保 FWER $$\le\alpha$$；比较数大时偏保守。 |
| <strong>Scheffé (S 法)</strong> | 全体无穷多个对照 $$\sum a_i\theta_i \in \sum a_i\bar{Y}_{i\cdot} \pm \sqrt{(k-1)F_{k-1,N-k,\alpha}}\sqrt{s_p^2\sum a_i^2/n_i}$$；允许不等 $$n_i$$，实验室例中半宽最大。 |
| <strong>Tukey (HSD 法)</strong> | 平衡设计（$$n_i\equiv J$$）全体配对差 $$\mu_{i_1}-\mu_{i_2} \in (\bar{Y}_{i_1\cdot}-\bar{Y}_{i_2\cdot}) \pm q_{I:I(J-1)}(\alpha)\frac{s_p}{\sqrt{J}}$$；实验室例中半宽最小。 |
| <strong>Kruskal–Wallis</strong> | <strong>【不考】</strong>$$K = \frac{12}{N(N+1)}\sum_{i=1}^I n_i(\bar{R}_{i\cdot}-\frac{N+1}{2})^2 = \frac{12}{N(N+1)}\sum_{i=1}^I n_i\bar{R}_{i\cdot}^2 - 3(N+1) \overset{H_0}{\dot{\sim}} \chi^2_{I-1}$$；$$p\text{-value}=P(\chi^2_{I-1}>K)$$。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>不平衡设计的加权均值</strong>：各组样本量 $$n_i$$ 不等时，$$\mathbb{E}(SS_B)$$ 中的总体中心是样本量加权均值 $$\bar{\theta}_w = \frac{1}{N}\sum_{i=1}^I n_i\theta_i$$，Kruskal–Wallis（不考）的总平均秩也是加权平均 $$\bar{R}_{\cdot\cdot} = \frac{1}{N}\sum_{i=1}^I n_i\bar{R}_{i\cdot} = \frac{N+1}{2}$$，不可用等权平均替代。
-   <strong>并交检验（UIT）的逻辑与 $$(k-1)$$ 因子</strong>：总零假设是交集 $$\bigcap_{\boldsymbol{a}\in\mathcal{A}}\Omega_{\boldsymbol{a}}$$，拒绝域是并集（存在<strong>至少一个</strong>对照拒绝即拒绝 $$H_0$$）；且 $$\max_{\boldsymbol{a}\in\mathcal{A}} T_{\boldsymbol{a}}^2 \sim (k-1)F_{k-1,N-k}$$，拒绝域临界值切勿漏乘 $$(k-1)$$。
-   <strong>Bonferroni 保守性的本质</strong>：Bonferroni 校正<strong>不要求</strong>各检验相互独立；其偏保守是因为用并集和 $$\sum P(B_i)$$ 放缩忽略了事件重叠。
-   <strong>多重比较的适用范围。</strong>预设少数比较可用 Bonferroni。所有两两比较在平衡设计下用 Tukey，不等组容量用 Tukey–Kramer。探索任意线性对照可用 Scheffé。
-   <strong>分布表分位数方向</strong>：$$F_{k-1,N-k,\alpha}$$ 与 $$q_{I:I(J-1)}(\alpha)$$ 为<strong>上侧</strong>分位数，而 $$\chi^2$$ 附表（Table 3）给出的是<strong>下侧</strong>累积概率 $$\chi^2_P$$（求右尾 $$p$$-value 需用 $$1 - P$$）。

<h3 id="L8-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-08.pdf#page=34)

**附录：原课件（Lecture 8）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述（涵盖一般不平衡设计）。为便于需要核对原始课程 Slides（Lecture 8）的读者查阅，现将原课件中的公式、符号与文字错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 8，P1–P45）逐页勘误清单</h4>

-   <strong>P6（拼写笔误）</strong>：原课件写为 “more than more set of $$(\mu,\tau_1,\dots,\tau_I)$$”，应为 “more than one set”。
-   <strong>P10（备择假设与组均值公式错误）</strong>：原课件将 $$H_1$$ 误写为 “one of $$\theta_i$$'s is not different”；将 identity 拼作 “identify”；且组均值误写为 $$\bar{Y}_{i\cdot}=\frac{1}{I}\sum_{j=1}^{n_i}Y_{ij}$$（分母误用组数 $$I$$）。正文已修正为“至少有两个 $$\theta_i$$ 不相等”与 $$\bar{Y}_{i\cdot}=\frac{1}{n_i}\sum_{j=1}^{n_i}Y_{ij}$$。
-   <strong>P12, P14（不平衡设计下 Theorem A 的加权均值与证明）</strong>：原课件在一般不平衡样本量 $$n_i$$ 下仍定义等权均值 $$\bar{\theta}=\sum_i\theta_i/I$$，并对不等方差的 $$\bar{Y}_{i\cdot}$$ 直接套用等方差引理证明 $$\mathbb{E}(SS_B)$$。正文已修正为样本量加权均值 $$\bar{\theta}_w=\frac{1}{N}\sum_{i=1}^I n_i\theta_i$$，并按 $$\operatorname{Var}(\bar{\varepsilon}_{i\cdot}-\bar{\varepsilon}_{\cdot\cdot})=\sigma^2(\frac{1}{n_i}-\frac{1}{N})$$ 给出一般 $$n_i$$ 的严格证明。
-   <strong>P15（$$SS_W$$ 漏乘自由度与重复词）</strong>：原课件重复 “which is is unbiased”；且公式误写为 $$SS_W = \sum_{i=1}^I s_i^2$$（漏乘 $$(n_i-1)$$）。正文已修正为 $$SS_W = \sum_{i=1}^I (n_i - 1) s_i^2$$。
-   <strong>P20–P21（语法与 ANOVA 表求和号疏漏）</strong>：P20 语法笔误 “It can show that”（应为 “It can be shown that”）；P21 ANOVA 表中 $$SS_W$$ 漏写双重求和号，总均值简记为 $$\bar{y}$$。正文已补全 $$SS_W=\sum_{i=1}^k\sum_{j=1}^{n_i}(y_{ij}-\bar{y}_{i\cdot})^2$$ 与 $$\bar{y}_{\cdot\cdot}$$。
-   <strong>P23（UIT 拒绝域逻辑反转）</strong>：原课件零假设写为 $$H_0:\theta\in\bigcap_{a\in\mathcal{A}}$$（漏写集合 $$\Omega_a$$），且将 UIT 拒绝规则误写为 “reject $$H_{0a}$$ <strong>for all</strong> $$a\in\mathcal{A}$$”。正文已补全 $$H_0:\boldsymbol{\theta}\in\bigcap_{\boldsymbol{a}\in\mathcal{A}}\Omega_{\boldsymbol{a}}$$，并修正为“存在<strong>至少一个（for some）</strong>对照拒绝 $$H_{0\boldsymbol{a}}$$ 即拒绝 $$H_0$$”。
-   <strong>P24–P26（方差乘除倒置与符号冲突）</strong>：P24 误写 $$(n_i-1)S_i^2\sigma^2\sim\chi^2_{n_i-1}$$（把除以 $$\sigma^2$$ 写成乘以 $$\sigma^2$$）；P25 临界值复用字母 $$k$$ 与组数 $$k$$ 冲突；P26 写 “Note that the we can rewrite $$T_a$$”。正文已修正为 $$\frac{(n_i-1)S_i^2}{\sigma^2}\sim\chi^2_{n_i-1}$$、临界值改记为 $$c$$，并规范改写 $$T_{\boldsymbol{a}}^2$$。
-   <strong>P27（Theorem 11.2.8 临界值漏乘 $$(k-1)$$ 因子）</strong>：原课件 $$\bar{\bar{Y}}$$ 求和上限大写 $$K$$；先写 $$F=\max_{a\in\mathcal{A}} T_a^2\sim (k-1)F_{k-1,N-k}$$，紧接着又写 “reject $$H_0$$ if $$F > F_{k-1,N-k,\alpha}$$”。正文已统一上限为 $$k$$，并明确 $$\frac{1}{k-1}\max_{\boldsymbol{a}\in\mathcal{A}}T_{\boldsymbol{a}}^2 = F \sim F_{k-1,N-k}$$，即 $$\max_{\boldsymbol{a}\in\mathcal{A}}T_{\boldsymbol{a}}^2$$ 的拒绝临界值为 $$(k-1)F_{k-1,N-k,\alpha}$$。
-   <strong>P33（连乘符号与语法笔误）</strong>：原课件第 4 条将各检验未显著的概率连乘误写为集合交集符号 $$1 - \bigcap_{i=1}^{20} P(\dots)$$，且语法误写 “is no significant”。正文已修正为 $$1 - \prod_{i=1}^{20} P(E_i^c \mid H_{0i}) \approx 0.64$$。
-   <strong>P35（Bonferroni 保守性原因误述与符号切换）</strong>：第一条写 $$\alpha/n$$ 而后文写 $$k$$ 个检验（$$\alpha/k$$）；第四条将 Bonferroni 保守的原因误归结为“假定所有检验相互独立”。正文已统一为 $$\alpha/k$$，并阐明 Bonferroni <strong>不要求</strong>独立性，偏保守源于并集和 $$\sum P(B_i)$$ 放缩忽略了事件重叠。
-   <strong>P36（合并方差漏写平方）</strong>：原课件最后一行写为 $$s_p = \frac{1}{N-k}\sum_{i=1}^k(n_i-1)S_i^2$$。正文已修正为 $$s_p^2 = \frac{1}{N-k}\sum_{i=1}^k(n_i-1)S_i^2$$。
-   <strong>P38–P39（Tukey 符号切换与排版笔误）</strong>：P38 前半句用 $$\theta_i$$ 与方差 $$\sigma^2/k$$、公式中切换为 $$\mu_{i_1},\mu_{i_2}$$ 与 $$s_p/\sqrt{J}$$；P39 出现 “of the the”、漏写 “confidence intervals” 以及 “$$(1-\alpha)\%$$” 漏写 $$100$$。正文已统一每组样本量为 $$J$$（方差 $$\sigma^2/J$$），明确 $$\mu_i$$ 即 $$\theta_i$$，置信水平规范写为 $$100(1-\alpha)\%$$。
-   <strong>P42（Kruskal–Wallis 下标与总平均秩错误）</strong>：原课件写 $$\bar{R}_{i\cdot}=\frac{1}{n_i}\sum_{j=1}^{J_i}R_{ij}$$（混用 $$n_i$$ 与 $$J_i$$），并将总平均秩误写为等权平均 $$\bar{R}_{\cdot\cdot}=\sum_{i=1}^I\bar{R}_{i\cdot}/I$$。正文已统一组样本量为 $$n_i$$，并将总平均秩修正为样本量加权平均 $$\bar{R}_{\cdot\cdot}=\frac{1}{N}\sum_{i=1}^I n_i\bar{R}_{i\cdot}=\frac{N+1}{2}$$。

## 8.9 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch08-01.html) · [速查与勘误](/statistics/ch08-08.html)</p>

<h3 id="hw11q6" markdown="span">HW11 第 6 题　为什么 ANOVA 的 F 检验就是 LRT</h3>

在平衡单因素模型 $$Y_{ij}=\theta_i+\epsilon_{ij}$$ 中，$$i=1,\dots,I$$，$$j=1,\dots,J$$，$$I,J\ge2$$，误差独立同分布于 $$N(0,\sigma^2)$$，方差未知。证明检验 $$H_0:\theta_1=\cdots=\theta_I$$ 的 ANOVA $$F$$ 检验与似然比检验等价。以下 $$F_{a,b,\alpha}$$ 表示上尾概率为 $$\alpha$$ 的临界值。

<details class="hint" markdown="1">
<summary>查看提示</summary>

两种模型的方差估计都来自残差平方和。先问约束前后各自拟合几个均值。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

记总样本量 $$N = IJ$$，$$\bar Y_{i\cdot} = \frac{1}{J}\sum_{j=1}^J Y_{ij}$$，$$\bar Y_{\cdot\cdot} = \frac{1}{IJ}\sum_{i=1}^I\sum_{j=1}^J Y_{ij}$$。在正态假设 $$Y_{ij} \sim N(\theta_i,\sigma^2)$$ 独立下，对数似然函数为

$$
\ell(\theta_1,\dots,\theta_I,\sigma^2) = -\frac{N}{2}\log(2\pi) - \frac{N}{2}\log\sigma^2 - \frac{1}{2\sigma^2}\sum_{i=1}^I\sum_{j=1}^J (Y_{ij} - \theta_i)^2.
$$

> **[似然比检验（第 4 讲 P11–12）](/statistics/ch04-03.html#c54)**
>
> 分母允许每组各拟合一个均值，分子强制所有组共用一个均值。两边都要重新最大化方差参数。

<strong>1) 无约束 MLE（全参数空间 $$\Omega$$）</strong>：令 $$\frac{\partial\ell}{\partial\theta_i} = 0$$ 得 $$\hat\theta_i = \bar Y_{i\cdot}$$；代入后令 $$\frac{\partial\ell}{\partial\sigma^2} = 0$$ 得

$$
\hat\sigma^2 = \frac{1}{N}\sum_{i=1}^I\sum_{j=1}^J (Y_{ij} - \bar Y_{i\cdot})^2 = \frac{SS_W}{N} \;\Rightarrow\; \sup_{\Omega} L = (2\pi e\hat\sigma^2)^{-N/2} = \left(\frac{2\pi e}{N}SS_W\right)^{-N/2}.
$$

<strong>2) 约束 MLE（$$H_0 : \theta_1 = \dots = \theta_I = \theta$$，参数空间 $$\Omega_0$$）</strong>：令 $$\frac{\partial\ell}{\partial\theta} = 0$$ 得 $$\hat\theta_0 = \bar Y_{\cdot\cdot}$$；令 $$\frac{\partial\ell}{\partial\sigma^2} = 0$$ 得

$$
\hat\sigma_0^2 = \frac{1}{N}\sum_{i=1}^I\sum_{j=1}^J (Y_{ij} - \bar Y_{\cdot\cdot})^2 = \frac{SS_{\mathrm{TOT}}}{N} \;\Rightarrow\; \sup_{\Omega_0} L = (2\pi e\hat\sigma_0^2)^{-N/2} = \left(\frac{2\pi e}{N}SS_{\mathrm{TOT}}\right)^{-N/2}.
$$

> **[平方和分解（第 8 讲 P10–11）](/statistics/ch08-03.html#c126)**
>
> 组内离差在各组内和为零，展开时的交叉项消失。约束造成的额外残差平方和就是组间平方和。

<strong>3) 似然比与 $$F$$ 统计量的等价性</strong>：由交叉项 $$\sum_{i=1}^I (\bar Y_{i\cdot}-\bar Y_{\cdot\cdot})\sum_{j=1}^J (Y_{ij}-\bar Y_{i\cdot}) = 0$$，有平方和分解 $$SS_{\mathrm{TOT}} = SS_W + SS_B$$，其中 $$SS_B = J\sum_{i=1}^I (\bar Y_{i\cdot} - \bar Y_{\cdot\cdot})^2$$。于是似然比统计量为

$$
\lambda(Y) = \frac{\sup_{\Omega_0} L}{\sup_{\Omega} L} = \left(\frac{SS_W}{SS_{\mathrm{TOT}}}\right)^{N/2} = \left(\frac{SS_W}{SS_W + SS_B}\right)^{N/2} = \left(1 + \frac{SS_B}{SS_W}\right)^{-N/2}.
$$

又 ANOVA $$F$$ 统计量定义为 $$F = \frac{SS_B/(I-1)}{SS_W/(N-I)}$$，故 $$\frac{SS_B}{SS_W} = \frac{I-1}{N-I}F$$，代入得

$$
\lambda(Y) = \left(1 + \frac{I-1}{N-I}F\right)^{-N/2}.
$$

> **[正态投影与独立性（第 8 讲 P17–19）](/statistics/ch08-03.html#c129)**
>
> 在原假设下，组间、组内平方和分别除以 $$\sigma^2$$ 后服从独立卡方分布，自由度为 $$I-1$$ 和 $$N-I$$。这一步使单调等价的两个拒绝域能够精确定标。

因 $$\frac{I-1}{N-I} > 0$$ 且 $$-N/2 < 0$$，$$\lambda(Y)$$ 是 $$F \in [0,\infty)$$ 的严格递减函数。$$\therefore$$ LRT 拒绝域 $$\{\lambda(Y) \le c\}$$ 等价于 $$\{F \ge c'\}$$（$$c' = \frac{N-I}{I-1}(c^{-2/N}-1)$$）。在相同水平 $$\alpha$$ 下，由 $$H_0$$ 下 $$F \sim F_{I-1,N-I}$$，两者具有完全相同的拒绝域 $$\{F \ge F_{I-1,N-I,\alpha}\}$$，故 $$F$$ 检验与 LRT 等价。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 8 讲 P20–21](/statistics/ch08-03.html#L8-20) [第 8 讲 P10–11](/statistics/ch08-03.html#L8-10) [第 8 讲 P17–19](/statistics/ch08-03.html#L8-17) [第 4 讲 P11–12](/statistics/ch04-03.html#L4-11)</p>

<h3 id="hw13q1" markdown="span">HW13 第 1 题　未经校正的多重检验</h3>

One-way ANOVA 模型 $$Y_{ij}=\theta_i+\epsilon_{ij}$$，$$i=1,\dots,k$$，$$j=1,\dots,n_i$$，误差相互独立且服从 $$N(0,\sigma^2)$$。组均值 $$\bar Y_i=n_i^{-1}\sum_j Y_{ij}$$，$$\mathrm{SSE}=\sum_{i,j}(Y_{ij}-\bar Y_i)^2$$，误差自由度 $$\nu=\sum_i n_i-k$$，组内均方 $$s^2=\mathrm{MSE}=\mathrm{SSE}/\nu$$。平衡设计指 $$n_i=J$$。$$t_{\nu,p},F_{d,\nu;p}$$ 分别为 $$t_\nu,F_{d,\nu}$$ 的下侧 $$p$$ 分位数。

考虑一个平衡的一元方差分析模型，至少有三组、每组至少有两个观测，误差独立正态同方差。用组内均方作为方差估计，对每一对组均值分别进行显著性水平 $$\alpha$$ 的双侧 $$t$$ 检验（$$0<\alpha<1$$）。证明当所有总体均值相同时，至少一次拒绝原假设的概率可以超过 $$\alpha$$。

<details class="hint" markdown="1">
<summary>查看提示</summary>

只比较两件拒绝事件。设法证明第二件在第一件之外仍然有正概率。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**解题思路**

Family-wise Error Rate (FWER) 是一组检验中至少错误拒绝一个真原假设的概率。单次检验的 size 等于 $$\alpha$$ 并不保证全家族错误率为 $$\alpha$$。这里各个 $$t$$ 统计量共享分母和部分组均值，不可假设它们独立。

> **[家族错误率（第 8 讲 P34–35）](/statistics/ch08-06.html#c134)**
>
> 控制并集概率需要考虑所有检验。这里共享组均值和方差估计量，不能直接使用独立检验的乘法公式。

**推导**

在整体原假设 $$\theta_1=\cdots=\theta_k$$ 下，记

$$
T_{ij}=\frac{\bar Y_i-\bar Y_j}{s\sqrt{2/J}}\sim t_\nu,
\qquad c=t_{\nu,1-\alpha/2},\qquad A_{ij}=\{\vert T_{ij}\vert>c\}.
$$

故 $$\mathbb{P}(A_{ij})=\alpha$$。至少考察 $$(1,2)$$ 与 $$(1,3)$$ 两个检验：

$$
\mathbb{P}\left(\bigcup_{i<j}A_{ij}\right)\ge\mathbb{P}(A_{12}\cup A_{13})
=\alpha+\mathbb{P}(A_{13}\setminus A_{12}).
$$

只需证明右边第二项严格为正。由于各组均值独立正态，向量 $$(\bar Y_1-\bar Y_2,\bar Y_1-\bar Y_3)$$ 为非退化二维正态，其协方差矩阵为

$$
\frac{\sigma^2}{J}\begin{pmatrix}2&1\\1&2\end{pmatrix},
$$

行列式大于零，因此密度在整个二维平面严格为正。组均值与组内均方 $$s^2$$ 独立且 $$s>0$$ a.s.。

> **[为何可以固定分母（第 8 讲 P17–19）](/statistics/ch08-03.html#c129)**
>
> 在正态模型下，各组样本均值向量与组内残差独立，故条件于 $$s$$ 后，均值差的非退化联合分布不变。

<aside class="stats-lab" id="lab-hw13q1" data-lab="hw13q1" markdown="1">

<p class="lab-label">动手验算</p>
<h4>第二次检验多出了哪块拒绝域？</h4>

给定 s，把两组均值差都除以 cs√(2/J)。固定 u = 0.5，移动 v，找出 A₁₃ 发生而 A₁₂ 不发生的区域。

<div data-experiment hidden>
<div data-control><label>标准化后的第二个差值 v <output for="control-hw13q1"></output><input type="range" id="control-hw13q1" min="-20" max="20" step="1" value="5"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

横坐标 u 对应第 1、2 组之差，纵坐标 v 对应第 1、3 组之差。金色区域满足 &#124;u&#124; ≤ 1 且 &#124;v&#124; &gt; 1。其内部含有开集，条件联合正态密度处处为正，所以它有正概率。色块只标事件范围，面积本身不等于概率。

[相关知识卡　Theorem B（$$SS_W/\sigma^2$$ 与 $$SS_B/\sigma^2$$ 的精确分布与独立性，P17）](/statistics/ch08-03.html#c129)

</details>

</aside>

给定任意 $$s>0$$，事件 $$\vert\bar Y_1-\bar Y_2\vert\le cs\sqrt{2/J}$$ 且 $$\vert\bar Y_1-\bar Y_3\vert>cs\sqrt{2/J}$$ 含有非空开集，条件概率严格为正。对 $$s$$ 积分得 $$\mathbb{P}(A_{13}\setminus A_{12})>0$$。因此 FWER 严格大于 $$\alpha$$。 $$\square$$

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 8 讲 P32–33](/statistics/ch08-06.html#L8-32) [第 8 讲 P34–35](/statistics/ch08-06.html#L8-34)</p>

<h3 id="hw13q3" markdown="span">HW13 第 3 题　基于两两比较的 union–intersection test</h3>

One-way ANOVA 模型 $$Y_{ij}=\theta_i+\epsilon_{ij}$$，$$i=1,\dots,k$$，$$j=1,\dots,n_i$$，误差相互独立且服从 $$N(0,\sigma^2)$$。组均值 $$\bar Y_i=n_i^{-1}\sum_j Y_{ij}$$，$$\mathrm{SSE}=\sum_{i,j}(Y_{ij}-\bar Y_i)^2$$，误差自由度 $$\nu=\sum_i n_i-k$$，组内均方 $$s^2=\mathrm{MSE}=\mathrm{SSE}/\nu$$。平衡设计指 $$n_i=J$$。$$t_{\nu,p},F_{d,\nu;p}$$ 分别为 $$t_\nu,F_{d,\nu}$$ 的下侧 $$p$$ 分位数。

考虑平衡的一元 ANOVA：$$k\ge2$$ 组，每组 $$J\ge2$$ 个观测。整体原假设可以写成

$$
H_0=\bigcap_{i<j}\{\theta_i-\theta_j=0\}.
$$

利用这一表示，构造一个基于两两比较、显著性水平为 $$\alpha$$ 的并交检验（union–intersection test），写出检验统计量和临界值。

<details class="hint" markdown="1">
<summary>查看提示</summary>

把两两差的最大绝对值写成最大组均值减最小组均值。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**解题思路**

Union–intersection test (UIT) 将整体 $$H_0$$ 写成多个子原假设的交集，拒绝域是各子检验拒绝域的并集。必须校准最大统计量的联合分布，而不能直接沿用每个子检验的普通 $$t$$ 临界值。Studentized range 分布 $$Q_{k,\nu}$$ 定义为 $$(\max_i Z_i-\min_i Z_i)/\sqrt{W/\nu}$$，其中 $$Z_i$$ 独立标准正态，$$W\sim\chi^2_\nu$$ 独立于所有 $$Z_i$$。

> **[并交检验（第 4 讲 P57–59）](/statistics/ch04-06.html#c67)**
>
> 整体零假设要求所有等式都成立。只要某一对差异足够大就拒绝，因此考察绝对统计量的最大值。

**推导**

对每对组均值使用标准化差

$$
T_{ij}=\frac{\bar Y_i-\bar Y_j}{s\sqrt{2/J}}.
$$

定义整体统计量 $$T_{\max}=\max_{i<j}\vert T_{ij}\vert$$。由于实数序列的最大绝对两两差等于最大值减最小值，

$$
Q=\sqrt2\,T_{\max}=\frac{\max_i\bar Y_i-\min_i\bar Y_i}{s/\sqrt J}.
$$

在 $$H_0$$ 下，$$Z_i=(\bar Y_i-\theta)/ (\sigma/\sqrt J)$$ 独立标准正态，且 $$W=\nu s^2/\sigma^2\sim\chi^2_\nu$$ 独立于所有 $$Z_i$$；$$\nu=k(J-1)$$。因此 $$Q\sim Q_{k,\nu}$$。

> **[学生化极差分布（第 8 讲 P38–40）](/statistics/ch08-06.html#c136)**
>
> 平衡设计使每个组均值具有相同方差。极差的分母是 $$s/\sqrt J$$，两均值差的分母是它的 $$\sqrt2$$ 倍。

记 $$q_{k,\nu;1-\alpha}$$ 为 studentized range 分布的 $$1-\alpha$$ 分位数。拒绝域为

$$
\boxed{Q>q_{k,\nu;1-\alpha}}\quad\Longleftrightarrow\quad
\boxed{T_{\max}>q_{k,\nu;1-\alpha}/\sqrt2}.
$$

该拒绝域在整体原假设下的概率恰为 $$\alpha$$。等价地，只要存在一对均值使 $$\vert T_{ij}\vert>q/\sqrt2$$ 就拒绝整体假设。这正是平衡设计中 Tukey 方法的 UIT 形式。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 8 讲 P38–40](/statistics/ch08-06.html#L8-38) [第 4 讲 P57–59](/statistics/ch04-06.html#L4-57) [第 8 讲 P23–25](/statistics/ch08-04.html#L8-23)</p>
