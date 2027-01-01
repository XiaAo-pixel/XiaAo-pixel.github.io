---
layout: note
kind: note
title: "第二章　数据降维原理"
course: statistics
order: 2
date: 2027-01-01
---

## 2.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=3) · [速查与勘误](/statistics/ch02-08.html) · [精选作业](/statistics/ch02-09.html)</p>

<h3 id="L2-1" markdown="span">P1　数据降维原理（Principles of Data Reduction）</h3>

**导言：数据降维三大原则如何“提纯信息”并“规范推断”**

<p class="muted" markdown="span">Lecture 2 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 2: Principles of Data Reduction（数据降维原理）</strong>。

当我们走进实验室或面对工业界的海量数据时，手头拿到的是一整组高维原始观测 $$X = (X_1, \dots, X_n)$$。然而，我们的统计推断目标通常是有限维的未知参数 $$\theta \in \Theta$$（或整个分布族中的关键特征）。当样本量 $$n$$ 很大时，直接盯着 $$n$$ 个原始数字既难以直观理解，也不便于构造最优的估计量或检验统计量。

因此，数理统计的第一个基本科学问题是：<strong>如何在不丢失关于未知参数 $$\theta$$ 的有效信息的前提下，把高维原始数据“压缩”或“约束”到更简洁的形式？</strong>本讲围绕三大经典的数据降维原则（Data Reduction Principles）展开：

-   <strong>充分性原则（Sufficiency Principle，M1–M4）</strong>：寻找统计量 $$T(X)$$ 压缩样本空间，把与 $$\theta$$ 无关的噪声彻底滤除（条件分布 $$X \mid T$$ 不含 $$\theta$$），并进一步追求压缩到极限的<strong>极小充分统计量</strong>、只含纯噪声的<strong>辅助统计量</strong>，以及用<strong>完备性</strong>与 <strong>Basu 定理</strong>切断信息与纯噪声之间的联系；
-   <strong>似然原则（Likelihood Principle，M5）</strong>：在数据已经观测到的条件下，放弃样本空间中未发生的其他组合，宣称关于 $$\theta$$ 的一切实验信息完全封装在<strong>[似然函数](/statistics/ch02-06.html#c18)</strong> $$L(\theta \mid x)$$ 的等价类（相差正比例常数）之中；
-   <strong>等变性原则（Equivariance Principle，M6）</strong>：利用度量尺度变换下的对称群结构，要求统计推断规则随着数据的对称变换做可预测的协变，从而大幅压缩候选估计量空间——这一经典思想如今正是指引<strong>群等变神经网络（CNN、置换不变网络等）</strong>设计的核心数学原理。

下面这张全景知识地图帮你一眼串起全讲 75 页、6 大模块的逻辑脉络：

![数据降维原理知识结构图 · 图 1](fig/lecture-02-01.png){: width="1500" height="1119" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与阅读提醒**

本讲依据 George Casella 与 Roger L. Berger《<em>Statistical Inference</em>》第 6 章及课程讲义展开，前后页存在若干经典记号的交替使用，阅读时请注意对照：

1.  <strong>参数空间记号</strong>：P2、P52 等页面记参数空间为 $$\Theta$$，而 P40、P50、P61、P67 等页面沿用 Casella &amp; Berger 的传统写法记作 $$\Omega$$；两者在本讲义中均指代同一未知参数集合。
2.  <strong>随机变量与实现值</strong>：大写字母 $$X = (X_1, \dots, X_n)$$、$$T = T(X)$$ 表示随机样本与随机统计量；对应的小写字母 $$x = (x_1, \dots, x_n)$$、$$t = T(x)$$ 表示观测到的具体样本实现值。样本空间记为 $$\mathcal{X}$$，统计量的值域记为 $$\mathcal{T} = \{t : \exists\, x \in \mathcal{X},\; T(x) = t\}$$。
3.  <strong>联合分布函数记号</strong>：为兼顾离散与连续模型，讲义在不同页面中用 $$p(x \mid \theta)$$、$$p(x; \theta)$$ 或 $$f(x \mid \theta)$$ 统一表示样本 $$X$$ 的联合概率质量函数（pmf）或联合概率密度函数（pdf）；$$P_\theta(\cdot)$$ 与 $$\mathbb{E}_\theta[\cdot]$$ 分别表示在参数真值为 $$\theta$$ 下的概率与数学期望。
4.  <strong>“几乎必然”的等价理解</strong>：在充分性、完备性与极小充分性理论中，等式“$$g(T) = 0$$ 几乎必然成立”即指 $$\mathbb{P}_\theta(g(T) = 0) = 1$$（$$\forall\,\theta \in \Theta$$），允许函数 $$g$$ 在一个概率为零的集合上取非零值。

</div>

<h3 id="L2-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 75 页（<strong>P1–P75</strong>），主讲：周晓华（Xiao-Hua Zhou），2025 年 9 月 17 日理教 407。
-   <strong>六大核心模块</strong>：全讲梳理为 <strong>6 大核心模块</strong> + <strong>导言路线图</strong> + <strong>期末速查表</strong>，系统呈现<strong>统计模型、充分统计量与充分划分</strong>（M1）、<strong>因子分解定理及其严格证明</strong>（M2）、<strong>极小充分统计量与 Lehmann–Scheffé 判定定理</strong>（M3）、<strong>辅助统计量、完备性、Basu 定理与指数族</strong>（M4）、<strong>似然函数与似然原则</strong>（M5）以及<strong>等变性原则与机器学习中的群等变结构</strong>（M6）。
-   <strong>证明补全与题解分离</strong>：每道例题的原始设定置于琥珀色题干框内，解答在框外分步展开；完整补齐课堂省略或简写的严格推导（包括连续分布因子分解与正则条件分布思路、Lehmann–Scheffé 判定定理对支撑集随参数变化时的严谨处理、$$\mathrm{Uniform}(\theta,\theta+1)$$ 极差辅助统计量的 Jacobian 变换与边际 Beta 密度完整积分、Basu 定理与完备性在一般情形下的解析要点、以及正态位置不变性与等变神经网络交换图）。
-   <strong>严谨自洽与易错点拨</strong>：全篇直接采用严格、统一的数学表述与符号体系，并在关键位置厘清高频误区（如充分与极小充分的差异、完备性对分布族与开集条件的依赖、支撑边界比值写法以及停止规则悖论），可独立作为复习主讲义使用；原课件中的公式、符号与排版勘误集中附于文末附录。

<h3 id="L2-modules" markdown="span">按课件页码阅读</h3>

-   [P2–15　统计模型、数据降维与充分统计量](/statistics/ch02-02.html)
-   [P16–21　Neyman–Fisher 因子分解定理](/statistics/ch02-03.html)
-   [P22–34　极小充分统计量与 Lehmann–Scheffé 判定定理](/statistics/ch02-04.html)
-   [P35–51　辅助统计量、完备性、Basu 定理与指数族](/statistics/ch02-05.html)
-   [P52–58　似然函数与似然原则](/statistics/ch02-06.html)
-   [P59–75　等变性原则及其现代机器学习应用](/statistics/ch02-07.html)

<h3 id="L2-cards" markdown="span">知识卡索引</h3>

-   [定义　统计模型：非参数模型与参数模型（P2）](/statistics/ch02-02.html#c6)
-   [定义　统计量与样本空间的纤维划分（P3–P4）](/statistics/ch02-02.html#c7)
-   [定义　充分性原则与充分统计量（P6–P7）](/statistics/ch02-02.html#c8)
-   [结论　充分性的比值判定定理（P10）](/statistics/ch02-02.html#c9)
-   [定义　充分划分及其与充分统计量的等价性（P14）](/statistics/ch02-02.html#c10)
-   [结论　因子分解定理（Neyman–Fisher / Halmos–Savage，P17，式 6.2.3）](/statistics/ch02-03.html#c11)
-   [定义　极小充分统计量（Minimal Sufficient Statistic，P22–P23）](/statistics/ch02-04.html#c12)
-   [结论　Lehmann–Scheffé 极小充分性比值判定定理（P26）](/statistics/ch02-04.html#c13)
-   [定义　辅助统计量（Ancillary Statistic，P35）](/statistics/ch02-05.html#c14)
-   [定义　完备分布族与完备统计量（Complete Statistics，P40）](/statistics/ch02-05.html#c15)
-   [结论　Basu 定理及推论（Basu's Theorem，P47）](/statistics/ch02-05.html#c16)
-   [结论　指数族的自然充分统计量与开集条件（Open Set Condition, OSC，P50–P51）](/statistics/ch02-05.html#c17)
-   [定义　似然函数与对数似然函数（P52–P53）](/statistics/ch02-06.html#c18)
-   [定义　似然原则与形式似然原则（Likelihood Principle，P54–P55）](/statistics/ch02-06.html#c19)
-   [定义　度量等变性与形式不变性（P60–P61）](/statistics/ch02-07.html#c20)
-   [定义　变换群与分布族不变性（Def. 6.4.2 &amp; Def. 6.4.4，P65–P67）](/statistics/ch02-07.html#c21)
-   [定义　机器学习中的等变性与不变性（P72）](/statistics/ch02-07.html#c22)

## 2.2 统计模型与充分统计量

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=5) · [本讲导学](/statistics/ch02-01.html) · [速查与勘误](/statistics/ch02-08.html) · [精选作业](/statistics/ch02-09.html)</p>

<p id="L2-m1" class="stats-module" markdown="span">模块 1　·　P2–15　·　Statistical Models, Data Reduction &amp; Sufficient Statistics</p>

本模块对应原课件第 2 至 15 页（P2–P15）。我们先明确统计学研究的对象——<strong>统计模型（statistical model）</strong>，理解为什么“用统计量 $$T(X)$$ 压缩数据”等价于“对样本空间做划分”，随后引出全讲统领全局的三大数据降维原则，并建立<strong>[充分统计量（sufficient statistic）](/statistics/ch02-02.html#c8)</strong>的条件分布定义、比值判定定理以及划分视角。

<h3 id="L2-2" markdown="span">P2　统计模型（Statistical Models）：参数族与非参数族</h3>

进行任何统计推断之前，我们必须先写清楚数据来自哪一个“候选分布集合”，这就是统计模型。

<div id="c6" class="definition" markdown="1">

<h4 markdown="span">定义　统计模型：非参数模型与参数模型（P2）</h4>

一个<strong>统计模型（statistical model）</strong> $$\mathcal{P}$$ 是定义在同一样本空间上的一族概率分布（或密度函数/概率质量函数的集合）。依据参数维数是否有限，可分为两类：

1.  <strong>非参数模型（nonparametric models）</strong>：分布族不能由有限维实参数完全刻画，例如：

    -   光滑密度函数族（要求密度函数非负、积分为 $$1$$，且二阶导数平方可积以限制弯曲程度）：

        $$
        \mathcal{P} = \left\{ p : p \ge 0,\; \int_{-\infty}^{\infty} p(x)\,dx = 1,\; \int_{-\infty}^{\infty} \big(p''(x)\big)^2\,dx < \infty \right\};
        $$

    -   空间上的全部分布族：$$\mathcal{P} = \{ \mathbb{R}^2 \text{ 上的所有概率分布} \}$$。

2.  <strong>参数模型（parametric models）</strong>：分布族由有限维未知参数 $$\theta \in \Theta$$ 唯一指标化，形式为

    $$
    \mathcal{P} = \big\{ p(x;\theta) : \theta \in \Theta \big\}.
    $$

    典型例子是一维正态分布族，其中 $$\theta = (\mu, \sigma) \in \mathbb{R} \times (0, \infty)$$：

    $$
    p(x;\theta) = \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right).
    $$

</div>

<div class="supp" markdown="1">

**直觉　为什么先讲模型？充分性是“分布族”的相对性质**

单个分布 $$p(x;\theta_0)$$ 只描述参数取特定值 $$\theta_0$$ 时的数据规律，而统计推断面对的是整个分布族 $$\mathcal{P}$$。同一个统计量在较窄的参数族（例如正态分布族）中可能完美保留所有参数信息；一旦把模型放宽到非参数光滑密度族，它往往就不再充分了。

</div>

<h3 id="L2-3" markdown="span">P3–4　数据降维、样本空间划分与常见统计量</h3>

实验者从总体中抽取样本 $$X = (X_1, \dots, X_n)$$ 来推断未知参数 $$\theta$$。当样本量 $$n$$ 很大时，直接审视 $$n$$ 个原始观测值往往既杂乱又难以解释。如果我们能用少数几个关键特征概括样本中的信息，就能实现<strong>数据降维（data reduction）</strong>或数据摘要（data summary）。

<div id="c7" class="definition" markdown="1">

<h4 markdown="span">定义　统计量与样本空间的纤维划分（P3–P4）</h4>

设 $$X_1, \dots, X_n \sim p(x;\theta)$$，样本向量记为 $$X = (X_1, \dots, X_n)$$，取值于样本空间 $$\mathcal{X}$$。

1.  <strong>统计量（statistic）</strong>：任何仅依赖于样本（不依赖于未知参数 $$\theta$$）的可测函数 $$T = T(X_1, \dots, X_n)$$，它本身也是一个随机变量。常见例子包括（P4）：

    -   <strong>次序统计量（order statistics）</strong>：$$X_{(1)} \le X_{(2)} \le \cdots \le X_{(n)}$$；
    -   <strong>样本均值（sample mean）</strong>：$$\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$$；
    -   <strong>样本方差（sample variance）</strong>：$$S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$$（$$n \ge 2$$）；
    -   <strong>样本最大值（sample maximum）</strong>：$$X_{(n)}$$。

2.  <strong>划分视角（partition view）</strong>：记统计量 $$T$$ 的值域为 $$\mathcal{T} = \{ t : t = T(x) \text{ 对某个 } x \in \mathcal{X} \}$$。对每个 $$t \in \mathcal{T}$$，定义集合

    $$
    A_t = \{ x \in \mathcal{X} : T(x) = t \}.
    $$

    则族 $$\{ A_t : t \in \mathcal{T} \}$$ 构成了样本空间 $$\mathcal{X}$$ 的一个互不相交的<strong>划分（partition）</strong>：任意两个 $$t \ne t'$$ 满足 $$A_t \cap A_{t'} = \emptyset$$，且 $$\bigcup_{t\in\mathcal{T}} A_t = \mathcal{X}$$。

</div>

一旦决定只记录 $$T(x)$$ 而丢弃原始样本 $$x$$，就等于把同一个集合 $$A_t$$ 中的所有样本点“捆绑”成同一个等价类——你只知道真实样本落入了哪一块区域 $$A_t$$，却再也无法区分 $$A_t$$ 内部究竟发生了哪一个具体的 $$x$$。下面的示意图直观展示了这一过程：

![数据降维、样本空间划分与常见统计量 · 图 2](fig/lecture-02-02.png){: width="1500" height="533" loading="lazy" decoding="async" }

<h3 id="L2-5" markdown="span">P5–7　三大降维原则、充分性原则与充分统计量定义</h3>

数据降维的目标非常明确：丢掉与探索 $$\theta$$ 无关的“纯噪声”，同时完整保留关于 $$\theta$$ 的全部关键信息。围绕这一目标，数理统计确立了三大降维原则（P5）：

1.  <strong>充分性原则（Sufficiency Principle）</strong>：寻找一种在浓缩数据的同时不丢失任何关于 $$\theta$$ 的信息的方法（M1–M4 的核心）；
2.  <strong>[似然原则（Likelihood Principle）](/statistics/ch02-06.html#c19)</strong>：在样本已经观测到的条件下，用关于 $$\theta$$ 的函数（似然函数）概括样本所能提供的全部实验信息（M5 的核心）；
3.  <strong>等变性原则（Equivariance Principle）</strong>：在模型变换对称性下，要求统计推断随度量变化保持一致结构，从而缩减合理估计量的搜寻空间（M6 的核心）。

现在聚焦第一大原则——充分性原则（P6–P7）：

<div id="c8" class="definition" markdown="1">

<h4 markdown="span">定义　充分性原则与充分统计量（P6–P7）</h4>

1.  <strong>充分性原则（Sufficiency Principle）</strong>：若 $$T(X)$$ 是关于参数 $$\theta$$ 的充分统计量，则任何关于 $$\theta$$ 的统计推断都应<strong>仅仅通过 $$T(X)$$ 的取值</strong>来依赖样本 $$X$$。换言之，若两个样本点 $$x, y \in \mathcal{X}$$ 满足 $$T(x) = T(y)$$，那么无论观测到 $$X = x$$ 还是 $$X = y$$，我们对 $$\theta$$ 做出的推断应当完全相同。

2.  <strong>充分统计量的定义（Sufficient Statistic）</strong>：设 $$X_1, \dots, X_n \sim p(x \mid \theta)$$。若给定 $$T(X) = t$$ 后，原始样本 $$(X_1, \dots, X_n)$$ 的<strong>条件分布不依赖于未知参数 $$\theta$$</strong>，即对所有样本点与参数值均满足

    $$
    p(x_1, \dots, x_n \mid T(X) = t;\, \theta) = p(x_1, \dots, x_n \mid T(X) = t),
    $$

    则称 $$T(X)$$ 为参数 $$\theta$$ 的一个<strong>充分统计量</strong>。

</div>

<div class="supp" markdown="1">

**直觉　如何用“重构数据”的直觉理解充分性？**

想象甲、乙两位统计学家面对同一份数据 $$X$$：甲拿到了全部原始观测 $$x_1, \dots, x_n$$，而乙只拿到了汇总后的 $$t = T(x)$$。既然在给定 $$T(X) = t$$ 后，条件分布 $$p(x \mid T(X) = t)$$ 完全不含有未知参数 $$\theta$$，那么乙只需知道这个与 $$\theta$$ 无关的条件分布，就可以自己用随机数生成器按 $$p(\cdot \mid T = t)$$ 抽出一组“伪样本” $$\tilde{X}$$。这组伪样本与真实样本 $$X$$ 在任何 $$\theta$$ 下都具有完全相同的联合分布！既然乙不借助任何未知参数信息就能在分布意义上等价地“还原”样本，这就说明 $$T(X)$$ 确实已经把样本中关于 $$\theta$$ 的信息榨取殆尽、一滴不剩。

</div>

<h3 id="L2-8" markdown="span">P8–9　泊松分布总和的充分性与充分统计量的不唯一性</h3>

下面我们直接从条件分布定义出发，检验泊松分布样本总和的充分性。

<div class="example" markdown="1">

<h4 markdown="span">例题　泊松分布样本总和的充分性（P8–P9）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Poisson}(\theta)$$（$$\theta > 0$$），令 $$T = \sum_{i=1}^n X_i$$。请直接利用充分统计量的定义验证 $$T$$ 是 $$\theta$$ 的充分统计量，并列举其他等价或冗余的充分统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 1 步：写出边缘分布与联合分布**

由独立泊松分布的可加性，统计量 $$T = \sum_{i=1}^n X_i$$ 服从 $$\mathrm{Poisson}(n\theta)$$。记样本向量为 $$X = (X_1, \dots, X_n)$$，实现值为 $$x = (x_1, \dots, x_n) \in \mathbb{Z}_{\ge 0}^n$$。样本的联合概率质量函数为：

$$
P_\theta(X = x) = \prod_{i=1}^n \frac{e^{-\theta}\theta^{x_i}}{x_i!} = \frac{e^{-n\theta}\theta^{\sum_{i=1}^n x_i}}{\prod_{i=1}^n x_i!}.
$$

**第 2 步：计算条件概率 $$P_\theta(X = x \mid T(X) = t)$$**

根据条件概率公式，

$$
P_\theta(X = x \mid T(X) = t) = \frac{P_\theta(X = x,\; T(X) = t)}{P_\theta(T(X) = t)}.
$$

注意事件包含关系：若 $$T(x) = \sum_{i=1}^n x_i \ne t$$，则事件 $$\{X = x\}$$ 与 $$\{T(X) = t\}$$ 互斥，故 $$P_\theta(X = x, T(X) = t) = 0$$，条件概率为 $$0$$（显然与 $$\theta$$ 无关）。若 $$T(x) = t$$，则 $$\{X = x\} \subset \{T(X) = t\}$$，分子就等于 $$P_\theta(X = x)$$，于是：

$$
P_\theta(X = x \mid T(X) = t)
  = \frac{P_\theta(X = x)}{P_\theta(T(X) = t)}
  = \frac{\dfrac{e^{-n\theta}\theta^t}{\prod_{i=1}^n x_i!}}{\dfrac{e^{-n\theta}(n\theta)^t}{t!}}
  = \frac{t!}{\big(\prod_{i=1}^n x_i!\big)\,n^t}.
$$

（当 $$t=0$$ 时，$$x = (0,\dots,0)$$，上式退化为 $$1$$，同样不含 $$\theta$$。）可以看到，$$e^{-n\theta}$$ 与 $$\theta^t$$ 在分子分母中全部约掉，最终得到一个多项分布（$$\mathrm{Multinomial}(t;\; 1/n,\dots,1/n)$$）的概率质量函数，完全不依赖于 $$\theta$$！因此 $$T = \sum_{i=1}^n X_i$$ 是 $$\theta$$ 的充分统计量。

**第 3 步：充分统计量并不唯一（P9）**

一旦找到一个充分统计量，我们立刻可以构造出无数个其他的充分统计量，例如：

$$
T_1 = 3.5\sum_{i=1}^n X_i, \qquad
  T_2 = \left(\sum_{i=1}^n X_i,\; X_4\right), \qquad
  T_3 = (X_1, \dots, X_n).
$$

其中 $$T_1$$ 与 $$\sum X_i$$ 是一一对应关系，压缩程度完全相同；$$T_2$$ 多保留了第 $$4$$ 个样本值 $$X_4$$，依然充分但压缩得不够彻底；而原始样本 $$T_3 = X$$ 永远是“平凡的充分统计量”，因为它根本没有做任何数据压缩！

</details>

<h3 id="L2-10" markdown="span">P10–12　充分性的比值判定定理与大小降维对比</h3>

直接用条件概率的定义去验证充分性，核心其实就是检查“样本联合分布”与“统计量边缘分布”之比是否消去了 $$\theta$$。这一思想可以提炼成如下判定定理（对应 Casella &amp; Berger 定理 6.2.2）：

<div id="c9" class="theorem" markdown="1">

<h4 markdown="span">结论　充分性的比值判定定理（P10）</h4>

设 $$p(x \mid \theta)$$ 为样本 $$X$$ 的联合概率密度函数（pdf）或联合概率质量函数（pmf），$$q(t \mid \theta)$$ 为统计量 $$T(X)$$ 的边缘 pdf 或 pmf。若对样本空间中的每一个 $$x$$，比值

$$
\frac{p(x \mid \theta)}{q(T(x) \mid \theta)}
$$

作为 $$\theta$$ 的函数是一个常数（即不依赖于 $$\theta$$），则 $$T(X)$$ 是 $$\theta$$ 的充分统计量。（注：在连续情形下，若对 $$T(x)=t$$ 对应的纤维成立该条件，且满足常规的正则可微与非零条件，结论同样成立。）

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**离散情形**

注意到事件 $$\{X = x\}$$ 是 $$\{T(X) = T(x)\}$$ 的子集，因此 $$\{X = x\} \cap \{T(X) = T(x)\} = \{X = x\}$$。当 $$q(T(x)\mid\theta) > 0$$ 时，由条件概率定义直接得

$$
P_\theta\big(X = x \mid T(X) = T(x)\big)
  = \frac{P_\theta(X = x)}{P_\theta(T(X) = T(x))}
  = \frac{p(x \mid \theta)}{q(T(x) \mid \theta)}.
$$

若 $$T(x) \ne t$$，条件概率恒为 $$0$$。可见，只要对每个 $$x$$ 比值 $$p(x \mid \theta)/q(T(x) \mid \theta)$$ 不依赖 $$\theta$$，给定 $$T(X) = t$$ 后 $$X$$ 的条件分布就与 $$\theta$$ 无关，即 $$T(X)$$ 充分。

**连续情形补充说明**

对于连续随机向量 $$X \in \mathbb{R}^n$$，不能再用单点概率 $$P(X=x)$$。但若通过可微一一变换把 $$X$$ 映射到 $$(T(X), U(X))$$（其中 $$U(X)$$ 为补足维数的辅助坐标，Jacobian 行列式 $$J(t,u)$$ 不含 $$\theta$$），则 $$(T, U)$$ 的联合密度为 $$p(x(t,u)\mid\theta)\vert J(t,u)\vert$$，从而给定 $$T = t$$ 时 $$U$$ 的条件密度恰为

$$
f_{U \mid T}(u \mid t;\, \theta) = \frac{p(x(t,u)\mid\theta)}{q(t \mid \theta)} \cdot \vert J(t,u)\vert.
$$

由此可见，比值 $$p(x \mid \theta)/q(T(x) \mid \theta)$$ 与 $$\theta$$ 无关，等价于给定 $$T=t$$ 后其余全部坐标 $$U$$（从而整个 $$X$$）的条件分布不依赖 $$\theta$$！

借助这一定理，我们来看两个数据压缩幅度截然不同的典型例子（P11–P12）：

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　大压缩 vs. 小压缩：泊松总和与次序统计量（P11–P12）</h4>

1.  <strong>大压缩（Example 1，P11）</strong>：设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Poisson}(\theta)$$，利用比值定理验证 $$T = \sum_{i=1}^n X_i$$ 的充分性，并说明其数据压缩意义。
2.  <strong>小压缩（Example 2，P12）</strong>：设 $$X_1, \dots, X_n$$ 为来自连续分布密度 $$f(x;\theta)$$ 的 i.i.d. 样本，证明次序统计量 $$T(X) = (X_{(1)}, \dots, X_{(n)})$$ 是充分统计量，并评估其压缩效果。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

1.  <strong>Example 1（大压缩）</strong>：在前例中我们已经算出 $$p(x\mid\theta)/q(T(x)\mid\theta) = \frac{t!}{(\prod x_i!) n^t}$$（其中 $$t=\sum x_i$$），与 $$\theta$$ 无关，故 $$T = \sum_{i=1}^n X_i$$ 充分。它将 $$n$$ 维离散样本压缩为<strong>单个标量</strong>（$$1$$ 维数据），而诸如单独关注单个分量 $$X_1$$ 的细节则不包含关于 $$\theta$$ 的任何额外信息。

2.  <strong>Example 2（小压缩）</strong>：对连续 i.i.d. 样本，样本有 $$n!$$ 种排列都会产生同一组排序结果 $$x_{(1)} \le \cdots \le x_{(n)}$$。因此次序统计量的联合密度为

    $$
    q(x_{(1)}, \dots, x_{(n)} \mid \theta) = n!\prod_{i=1}^n f(x_{(i)};\theta)\,\mathbf{1}(x_{(1)} \le \cdots \le x_{(n)}) = n!\,p(x;\theta)\,\mathbf{1}(x_{(1)} \le \cdots \le x_{(n)}).
    $$

    在有效排序区域内，联合密度与次序统计量联合密度之比恒为

    $$
    \frac{p(x;\theta)}{q(x_{(1)}, \dots, x_{(n)} \mid \theta)} = \frac{1}{n!},
    $$

    完全不依赖 $$\theta$$！因此次序统计量永远是任意 i.i.d. 模型的充分统计量。然而，它仅仅丢弃了观测值的“出场顺序”（下标信息），维数依然高达 $$n$$，并没有实现真正意义上的大幅降维。

</details>

<h3 id="L2-13" markdown="span">P13–15　充分划分（Sufficient Partitions）与正反两例</h3>

既然每个统计量 $$T$$ 都在样本空间 $$\mathcal{X}$$ 上诱导了一个划分，我们就可以抛开统计量具体的函数表达式（比如 $$\sum X_i$$ 还是 $$3\sum X_i$$），直接从“集合划分”的几何视角刻画充分性（P13–P15）。

<div id="c10" class="definition" markdown="1">

<h4 markdown="span">定义　充分划分及其与充分统计量的等价性（P14）</h4>

1.  <strong>充分划分（sufficient partition）</strong>：样本空间 $$\mathcal{X}$$ 的一个划分 $$\{B_i\}_{i\in I}$$ 称为充分划分，如果对划分中的每一块 $$B_i$$，条件分布 $$p(x \mid X \in B_i)$$ 不依赖于参数 $$\theta$$。

2.  <strong>与充分统计量的等价性</strong>：统计量 $$T$$ 诱导划分 $$\{A_t : t \in \mathcal{T}\}$$，其中 $$A_t = \{x : T(x) = t\}$$。$$T$$ 是充分统计量，<strong>当且仅当</strong>它诱导的划分是充分划分。

3.  <strong>等价生成与细分性质</strong>：

    -   不同的统计量可以生成完全相同的划分，例如 $$\sum_i X_i$$ 与 $$3\sum_i X_i$$；
    -   如果把充分划分中的任意一块 $$B_i$$ 继续切分成更细的子块，得到的新划分<strong>仍然是充分划分</strong>（把小块再细分不会丢失任何参数信息，只是降低了压缩率）。

</div>

下面通过三枚硬币的伯努利试验，对比一个“充分划分”与一个“非充分划分”（P13、P15）：

<div class="example" markdown="1">

<h4 markdown="span">例题　伯努利试验中的充分划分与非充分划分（P13、P15）</h4>

设 $$X_1, X_2, X_3 \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(\theta)$$（$$0 < \theta < 1$$），样本向量 $$X = (X_1, X_2, X_3)$$ 共有 $$2^3 = 8$$ 个可能样本点。分别考察：

1.  统计量 $$T(X) = \sum_{i=1}^3 X_i$$（P13）；
2.  统计量 $$T(X) = X_1$$（P15）。

列出各自诱导的划分及条件分布 $$p(x \mid t)$$，并判断其充分性。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

样本 $$x = (x_1, x_2, x_3)$$ 的联合概率质量函数为 $$P_\theta(X = x) = \theta^{\sum x_i}(1-\theta)^{3-\sum x_i}$$。下面并排对比两种统计量的压缩结果：

<strong>情形 (1)：$$T = X_1 + X_2 + X_3$$（8 元素 $$\to$$ 4 块）</strong><br />

| 样本 $$x$$ | 汇总值 $$t$$ | $$p(x \mid t)$$ |
| :--- | :--- | :--- |
| $$(0,0,0)$$ | $$t=0$$ | $$1$$ |
| $$(0,0,1)$$ | $$t=1$$ | $$1/3$$ |
| $$(0,1,0)$$ | $$t=1$$ | $$1/3$$ |
| $$(1,0,0)$$ | $$t=1$$ | $$1/3$$ |
| $$(0,1,1)$$ | $$t=2$$ | $$1/3$$ |
| $$(1,0,1)$$ | $$t=2$$ | $$1/3$$ |
| $$(1,1,0)$$ | $$t=2$$ | $$1/3$$ |
| $$(1,1,1)$$ | $$t=3$$ | $$1$$ |

<strong>情形 (2)：$$T = X_1$$（8 元素 $$\to$$ 2 块）</strong><br />

| 样本 $$x$$ | 汇总值 $$t$$ | $$p(x \mid t)$$ |
| :--- | :--- | :--- |
| $$(0,0,0)$$ | $$t=0$$ | $$(1-\theta)^2$$ |
| $$(0,0,1)$$ | $$t=0$$ | $$\theta(1-\theta)$$ |
| $$(0,1,0)$$ | $$t=0$$ | $$\theta(1-\theta)$$ |
| $$(0,1,1)$$ | $$t=0$$ | $$\theta^2$$ |
| $$(1,0,0)$$ | $$t=1$$ | $$(1-\theta)^2$$ |
| $$(1,0,1)$$ | $$t=1$$ | $$\theta(1-\theta)$$ |
| $$(1,1,0)$$ | $$t=1$$ | $$\theta(1-\theta)$$ |
| $$(1,1,1)$$ | $$t=1$$ | $$\theta^2$$ |

-   在情形 (1) 中，$$T = \sum_{i=1}^3 X_i$$ 把 $$8$$ 个样本点合并为 $$4$$ 个划分块 $$A_0, A_1, A_2, A_3$$。给定 $$T=t$$ 后，比如 $$t=1$$ 对应的三个点概率均为 $$\theta(1-\theta)^2$$，故条件概率均为 $$\frac{\theta(1-\theta)^2}{3\theta(1-\theta)^2} = \frac{1}{3}$$，与 $$\theta$$ 无关，因此 $$T = \sum_{i=1}^3 X_i$$ <strong>是充分统计量</strong>。
-   在情形 (2) 中，$$T = X_1$$ 虽然把 $$8$$ 个样本点更激进地压缩成 $$2$$ 块，但给定 $$X_1 = t$$ 时，$$p(x \mid t) = P_\theta(X_2=x_2, X_3=x_3) = \theta^{x_2+x_3}(1-\theta)^{2-x_2-x_3}$$ 依然显式依赖于 $$\theta$$——也就是说，后两次抛硬币中蕴含的 $$\theta$$ 信息被彻底丢弃了！因此 $$T = X_1$$ <strong>不是充分统计量</strong>。

</details>

<aside class="stats-lab" id="lab-L2-13" data-lab="L2-13" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>只记第一次，丢掉了什么？</h4>

盯住同一个序列 101。改变 θ，比较两种分组下它在组内的概率。

<div data-experiment hidden>
<div data-control><label>正面概率 θ <output for="control-L2-13"></output><input type="range" id="control-L2-13" min="5" max="95" step="5" value="30"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

给定总数为 2，101、110、011 等可能，条件概率各为 1/3。只给定第一位是 1，后两位仍是独立的伯努利试验，101 的条件概率为 (1−θ)θ。这一个反例就足以否定充分性。推广到 6 次中有 4 次成功，15 种排列各占 1/15，合并后的概率只是指定序列概率的 15 倍。

[相关知识卡　充分划分及其与充分统计量的等价性（P14）](/statistics/ch02-02.html#c10)

</details>

</aside>

## 2.3 Neyman–Fisher 因子分解定理

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=12) · [本讲导学](/statistics/ch02-01.html) · [速查与勘误](/statistics/ch02-08.html) · [精选作业](/statistics/ch02-09.html)</p>

<p id="L2-m2" class="stats-module" markdown="span">模块 2　·　P16–21　·　The Factorization Theorem &amp; Vector Sufficiency</p>

本模块对应第 16 至 21 页（P16–P21）。上一模块中的比值判定定理有一个明显的不便之处：我们必须先猜出一个统计量 $$T(X)$$，再费力求出它的边缘分布 $$q(t\mid\theta)$$，然后才能检查比值是否消去 $$\theta$$。为此，本模块引入数理统计中最实用的工具之一——<strong>因子分解定理（The Factorization Theorem）</strong>，给出严格证明，并将其应用于带参数边界的均匀分布与双参数正态分布。

<h3 id="L2-16" markdown="span">P16–17　因子分解定理（The Factorization Theorem）</h3>

无需计算统计量 $$T(X)$$ 自身的分布，只需把样本联合分布 $$p(x\mid\theta)$$ 做一次代数拆分，就能直接“一眼认出”充分统计量（P16–P17）。这一结果在离散与连续典型情形下称为 Neyman–Fisher 因子分解定理，在一般受控测度族上由 Halmos 与 Savage（1949）给出完整测度论证明。

<div id="c11" class="theorem" markdown="1">

<h4 markdown="span">结论　因子分解定理（Neyman–Fisher / Halmos–Savage，P17，式 6.2.3）</h4>

设样本 $$X$$ 的联合概率密度函数（pdf）或联合概率质量函数（pmf）为 $$p(x \mid \theta)$$。统计量 $$T(X)$$ 是参数 $$\theta$$ 的<strong>[充分统计量](/statistics/ch02-02.html#c8)</strong>，<strong>当且仅当</strong>存在两个非负可测函数 $$g(t \mid \theta)$$（依赖于 $$t$$ 与 $$\theta$$）和 $$h(x)$$（仅依赖于样本 $$x$$，与 $$\theta$$ 无关），使得对所有样本点 $$x \in \mathcal{X}$$ 与所有参数 $$\theta \in \Theta$$ 均有分解：

$$
p(x \mid \theta) = h(x) \, g\big(T(x) \mid \theta\big). \tag{6.2.3}
$$

</div>

<div class="supp" markdown="1">

**直觉　拆分口诀：把“只含 $$x$$ 的纯背景”与“参数和数据的耦合项”分家**

使用式 (6.2.3) 寻找充分统计量非常机械高效：你只需要把联合分布 $$p(x\mid\theta)$$ 写出来，然后像整理代数式一样，把所有<strong>完全不出现 $$\theta$$ 的因子</strong>（哪怕形式很复杂，包括示性函数里与 $$\theta$$ 无关的约束）通通归进 $$h(x)$$；剩下的必须有 $$\theta$$ 参与的因子，如果只通过某个统计量 $$T(x)$$ 与样本 $$x$$ 发生联系，那么这个 $$T(X)$$ 就立刻是一个充分统计量！

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW2 第 1 题　位置与尺度参数的充分统计量](/statistics/ch02-09.html#hw2q1) [HW4 第 2 题　完备充分统计量与独立性](/statistics/ch02-09.html#hw4q2) [HW4 第 6 题　平移指数分布的边界 MLE](/statistics/ch03-10.html#hw4q6)</p>

<h3 id="L2-18" markdown="span">P18–19　因子分解定理的严格证明（离散情形与连续情形补全）</h3>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

我们先给出离散分布情形下两个方向的完整证明（P18–P19），再补充一般连续与受控分布族下的严格证明思路。

**一、离散分布情形：充分性 $$\implies$$ 因子分解（P18）**

假设 $$T(X)$$ 是 $$\theta$$ 的充分统计量，记样本联合 pmf 为 $$f(x \mid \theta) = P_\theta(X = x)$$。根据充分性的定义，条件概率 $$P_\theta(X = x \mid T(X) = t)$$ 不依赖于 $$\theta$$。由此构造两个函数：

$$
g(t \mid \theta) = P_\theta\big(T(X) = t\big), \qquad
  h(x) = P\big(X = x \mid T(X) = T(x)\big).
$$

由于 $$T(X)$$ 充分，$$h(x)$$ 确实不依赖于 $$\theta$$（且由概率非负性知 $$g \ge 0, h \ge 0$$）。注意 $$\{X = x\} \subset \{T(X) = T(x)\}$$，故对任意 $$x \in \mathcal{X}$$：

$$
\begin{align*}
  f(x \mid \theta)
  &= P_\theta(X = x) = P_\theta\big(X = x,\; T(X) = T(x)\big) \\
  &= P_\theta\big(T(X) = T(x)\big)\,P\big(X = x \mid T(X) = T(x)\big) \\
  &= g\big(T(x) \mid \theta\big)\,h(x).
\end{align*}
$$

（注：若对某些 $$\theta$$ 有 $$P_\theta(T(X)=T(x)) = 0$$，则必有 $$f(x\mid\theta)=0$$，此时只需将 $$h(x)$$ 在无法由任何 $$\theta$$ 赋正概率的零测点上取为 $$0$$，上式依然成立。）这样就完成了式 (6.2.3) 的构造，而且 $$g(t\mid\theta)$$ 恰好就是 $$T(X)$$ 的边缘 pmf。

**二、离散分布情形：因子分解 $$\implies$$ 充分性（P19）**

反之，假设分解式 $$f(x\mid\theta) = g(T(x)\mid\theta)h(x)$$ 成立。设 $$q(t\mid\theta)$$ 为 $$T(X)$$ 的边缘 pmf。对任意固定样本点 $$x$$（考虑使 $$q(T(x)\mid\theta) > 0$$ 的 $$\theta$$），定义 $$T$$ 诱导的等价类（划分块）：

$$
A_{T(x)} = \{ y \in \mathcal{X} : T(y) = T(x) \}.
$$

根据边缘 pmf 的定义，对所有落入 $$A_{T(x)}$$ 的样本点 $$y$$ 求和，并利用 $$y \in A_{T(x)}$$ 时 $$T(y) = T(x)$$ 为常数的性质，可得：

$$
\begin{align*}
  q\big(T(x) \mid \theta\big)
  &= P_\theta\big(T(X) = T(x)\big)
   = \sum_{y \in A_{T(x)}} f(y \mid \theta) \\
  &= \sum_{y \in A_{T(x)}} g\big(T(y) \mid \theta\big) h(y)
   = g\big(T(x) \mid \theta\big) \sum_{y \in A_{T(x)}} h(y).
\end{align*}
$$

注意由于 $$q(T(x)\mid\theta) > 0$$，必有 $$g(T(x)\mid\theta) > 0$$ 且 $$\sum_{y\in A_{T(x)}} h(y) > 0$$。于是比值定理中的核心比值化简为：

$$
\frac{f(x \mid \theta)}{q\big(T(x) \mid \theta\big)}
  = \frac{g\big(T(x) \mid \theta\big)\,h(x)}{g\big(T(x) \mid \theta\big) \sum_{y \in A_{T(x)}} h(y)}
  = \frac{h(x)}{\sum_{y \in A_{T(x)}} h(y)},
$$

可见该比值完全不依赖于 $$\theta$$！由[充分性的比值判定定理](/statistics/ch02-02.html#c9)（P10）即证 $$T(X)$$ 是充分统计量。

**三、连续分布与一般测度情形的证明思路补充**

对于连续型分布（甚至更一般地，被同一个 $$\sigma$$-有限测度 $$\mu$$ 所控制的分布族 $$\{P_\theta : \theta \in \Theta\}$$），由于单点概率恒为 $$0$$，离散加法需替换为积分与测度论工具，具体有两种经典证法：

1.  <strong>可微坐标变换法（适用于光滑连续族）</strong>：若存在辅助函数 $$U(x)$$ 使得映射 $$x \mapsto (t, u) = (T(x), U(x))$$ 为可微一一变换，其逆变换为 $$x = \psi(t,u)$$，Jacobian 行列式记为 $$J(t,u)$$（不含 $$\theta$$）。当分解 $$f(x\mid\theta)=g(T(x)\mid\theta)h(x)$$ 成立时，$$(T, U)$$ 的联合密度为

    $$
    f_{T,U}(t,u\mid\theta) = g(t\mid\theta)\, h(\psi(t,u))\, \vert J(t,u)\vert.
    $$

    对 $$u$$ 积分即得 $$T$$ 的边缘密度 $$q(t\mid\theta) = g(t\mid\theta) \int h(\psi(t,u))\vert J(t,u)\vert\,du$$。只要分母非零，两式相除立刻消去 $$g(t\mid\theta)$$，得到 $$f_{U\mid T}(u\mid t;\theta) = \frac{h(\psi(t,u))\vert J(t,u)\vert}{\int h(\psi(t,u'))\vert J(t,u')\vert\,du'}$$ 与 $$\theta$$ 无关，故给定 $$T$$ 时 $$U$$（从而 $$X=\psi(T,U)$$）的条件分布不含 $$\theta$$。

2.  <strong>Halmos–Savage 测度论方法（1949，最一般情形）</strong>：在任意受控分布族 $$\{P_\theta\}$$ 中，必存在一个可数子集 $$\{\theta_m\}_{m=1}^\infty$$ 与正权重 $$\{c_m\}$$（$$\sum c_m = 1$$），使概率测度 $$P_0 = \sum_{m=1}^\infty c_m P_{\theta_m}$$ 与整个族等价（即对任意可测集 $$B$$，$$P_0(B)=0 \iff \forall\,\theta,\; P_\theta(B)=0$$）。若分解 $$p(x\mid\theta) = g(T(x)\mid\theta)h(x)$$ 成立，可证对任何事件 $$B$$ 与关于 $$T$$ 可测的条件期望，利用 Radon–Nikodym 导数 $$\frac{dP_\theta}{dP_0}(x) = \frac{g(T(x)\mid\theta)}{\sum_m c_m g(T(x)\mid\theta_m)}$$ 只通过 $$T(x)$$ 依赖 $$x$$，从而 $$\mathbb{E}_\theta[\mathbf{1}_B(X) \mid T] = \mathbb{E}_{P_0}[\mathbf{1}_B(X) \mid T]$$ 与 $$\theta$$ 无关。

</details>

<h3 id="L2-20" markdown="span">P20–21　因子分解定理的典型应用：均匀分布与向量充分统计量</h3>

<div class="example" markdown="1">

<h4 markdown="span">例题　离散均匀分布族的充分统计量（P20）</h4>

设 $$X_1, \dots, X_n$$ 是来自离散均匀分布 $$\mathrm{Uniform}\{1, 2, \dots, \theta\}$$ 的 i.i.d. 样本，其中未知参数 $$\theta \in \mathbb{Z}_+$$（即 $$X_i$$ 的 pmf 为 $$f(x_i\mid\theta)=1/\theta$$ 若 $$x_i \in \{1,\dots,\theta\}$$，否则为 $$0$$）。试用因子分解定理求 $$\theta$$ 的一个充分统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

写出样本 $$x = (x_1, \dots, x_n)$$ 的联合概率质量函数：

$$
f(x \mid \theta) =
  \begin{cases}
    \theta^{-n}, & \text{若对所有 } i=1,\dots,n \text{ 均有 } x_i \in \{1, \dots, \theta\}, \\
    0, & \text{其他情形}.
  \end{cases}
$$

这是最容易出错的一步！很多同学直接把“$$x_i \in \{1,\dots,\theta\}$$”留在外部当作指示条件，却忘了里面藏着未知参数 $$\theta$$。正确的处理方式是<strong>把依赖于 $$\theta$$ 的约束与纯样本支集约束彻底拆开</strong>：

$$
\Big(\forall\, i=1,\dots,n,\; x_i \in \{1, \dots, \theta\}\Big)
  \;\Longleftrightarrow\;
  \Big(\forall\, i=1,\dots,n,\; x_i \in \mathbb{Z}_+\Big)
  \;\text{ 且 }\;
  \Big(\max_{1\le i\le n} x_i \le \theta\Big).
$$

注意前半部分 $$x_i \in \mathbb{Z}_+ = \{1, 2, \dots\}$$ 完全不含 $$\theta$$，后半部分只通过统计量 $$T(x) = \max_{1\le i\le n} x_i$$ 与 $$\theta$$ 发生关系！由此令：

$$
T(x) = \max_{1\le i\le n} x_i, \qquad
  h(x) = \prod_{i=1}^n \mathbf{1}_{\mathbb{Z}_+}(x_i), \qquad
  g(t \mid \theta) =
  \begin{cases}
    \theta^{-n}, & \text{若 } 1 \le t \le \theta, \\
    0, & \text{其他情形}.
  \end{cases}
$$

显然对一切 $$x$$ 和 $$\theta$$ 均有 $$f(x\mid\theta) = h(x)\,g(T(x)\mid\theta)$$。由[因子分解定理](/statistics/ch02-03.html#c11)可知，$$T(X) = \max_{1\le i\le n} X_i$$ 是 $$\theta$$ 的充分统计量。

</details>

<div class="custom" markdown="1">

**易错　涉及参数依赖支撑集（Parameter-Dependent Support）时的拆解铁律**

无论是离散分布 $$\mathrm{Uniform}\{1,\dots,\theta\}$$ 还是连续分布 $$\mathrm{Uniform}(0,\theta)$$，每当样本取值范围的上下界含有未知参数 $$\theta$$ 时，<strong>绝对不能省略联合密度/pmf 中的示性函数 $$\mathbf{1}(\cdot)$$</strong>！必须借助样本极值 $$\max_i x_i$$ 或 $$\min_i x_i$$ 把含有 $$\theta$$ 的不等式单独改写进 $$g(T(x)\mid\theta)$$，而把纯粹约束样本合法域（不含 $$\theta$$）的示性函数归入 $$h(x)$$。

</div>

当未知参数 $$\theta$$ 为高维向量时，充分统计量通常取向量形式 $$\boldsymbol{T}(X) = (T_1(X), \dots, T_r(X))$$（P21）。

<div class="example" markdown="1">

<h4 markdown="span">例题　双参数正态分布的联合充分统计量向量（P21）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$（$$n \ge 2$$），其中均值 $$\mu \in \mathbb{R}$$ 与方差 $$\sigma^2 > 0$$ 均未知，即二维参数向量 $$\theta = (\mu, \sigma^2)$$。利用因子分解定理求 $$\theta$$ 的二维充分统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

样本 $$X = (X_1, \dots, X_n)$$ 的联合概率密度函数为：

$$
f(x \mid \theta) = (2\pi\sigma^2)^{-n/2} \exp\!\left( -\frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2 \right).
$$

在指数部分插入并减去样本均值 $$\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$$，利用交叉项 $$\sum_{i=1}^n (x_i - \bar{x})(\bar{x} - \mu) = 0$$，得到经典的离差平方和分解：

$$
\sum_{i=1}^n (x_i - \mu)^2
  = \sum_{i=1}^n \big[(x_i - \bar{x}) + (\bar{x} - \mu)\big]^2
  = \sum_{i=1}^n (x_i - \bar{x})^2 + n(\bar{x} - \mu)^2
  = (n-1)s^2 + n(\bar{x} - \mu)^2,
$$

其中样本均值为 $$T_1(x) = \bar{x}$$，样本方差为 $$T_2(x) = s^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2$$。代回联合密度：

$$
f(x \mid \theta)
  = \underbrace{1}_{h(x)} \cdot \underbrace{(2\pi\sigma^2)^{-n/2}\exp\!\left( -\frac{n(T_1(x) - \mu)^2 + (n-1)T_2(x)}{2\sigma^2} \right)}_{g(T_1(x),\, T_2(x) \mid \theta)}.
$$

注意前面的系数 $$(2\pi\sigma^2)^{-n/2}$$ 含有未知参数 $$\sigma^2$$，因此它属于 $$g(\cdot\mid\theta)$$ 而非 $$h(x)$$；此处可简单取 $$h(x) \equiv 1$$。由[因子分解定理](/statistics/ch02-03.html#c11)，$$\boldsymbol{T}(X) = (\bar{X}, S^2)$$ 是二维参数 $$\theta = (\mu, \sigma^2)$$ 的联合充分统计量。（同理，由 $$\sum x_i^2 = (n-1)s^2 + n\bar{x}^2$$ 知 $$(\sum_{i=1}^n X_i, \sum_{i=1}^n X_i^2)$$ 也是等价的联合充分统计量。）

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW2 第 1 题　位置与尺度参数的充分统计量](/statistics/ch02-09.html#hw2q1)</p>

## 2.4 极小充分统计量与判定定理

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=16) · [本讲导学](/statistics/ch02-01.html) · [速查与勘误](/statistics/ch02-08.html) · [精选作业](/statistics/ch02-09.html)</p>

<p id="L2-m3" class="stats-module" markdown="span">模块 3　·　P22–34　·　Minimal Sufficient Statistics</p>

本模块对应第 22 至 34 页（P22–P34）。充分统计量保证了“不丢信息”，但前面我们看到 $$(X_1, \dots, X_n)$$ 本身也是充分统计量，它根本没有压缩数据。因此自然的问题是：<strong>在所有充分统计量中，哪一个实现了最大程度的数据压缩？</strong>这就是本模块的核心概念——<strong>极小充分统计量（Minimal Sufficient Statistic, MSS）</strong>。

<h3 id="L2-22" markdown="span">P22–25　极小充分统计量的定义、划分视角与压缩层级</h3>

既然充分统计量的使命是在不丢失 $$\theta$$ 信息的前提下压缩数据，那么“压缩得最狠、最精炼”的充分统计量就应当能被所有其他充分统计量还原出来（P22–P25）。

<div id="c12" class="definition" markdown="1">

<h4 markdown="span">定义　极小充分统计量（Minimal Sufficient Statistic，P22–P23）</h4>

统计量 $$T(X)$$ 称为参数 $$\theta$$ 的<strong>极小充分统计量（MSS）</strong>，如果同时满足以下两个条件：

1.  $$T(X)$$ 是 $$\theta$$ 的充分统计量；
2.  对任意其他充分统计量 $$U(X)$$，都存在某个函数 $$g$$ 使得 $$T(X) = g(U(X))$$（即只要 $$U(x) = U(y)$$，必有 $$T(x) = T(y)$$）。

<strong>划分视角（P23）</strong>：设 $$\{B_{t'} : t' \in \mathcal{U}\}$$ 是 $$U$$ 诱导的划分，$$\{A_t : t \in \mathcal{T}\}$$ 是 $$T$$ 诱导的划分。条件 (2) 等价于每一个划分块 $$B_{t'}$$ 都是某个 $$A_t$$ 的子集。因此，极小充分统计量对应着<strong>最粗的充分划分（coarsest sufficient partition）</strong>，实现了极限程度的数据降维。

</div>

为什么“$$T = g(U)$$”就代表 $$T$$ 比 $$U$$ 压缩得更彻底？因为知道了 $$U$$ 就能算出 $$T$$，而知道 $$T$$ 却未必能反推出 $$U$$——也就是说 $$T$$ 丢弃了 $$U$$ 中尚存的与 $$\theta$$ 无关的冗余细节。这一压缩层级（P24）可以用正态样本清楚地展现出来：

![极小充分统计量的定义、划分视角与压缩层级 · 图 3](fig/lecture-02-03.png){: width="1500" height="565" loading="lazy" decoding="async" }

图示：$$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$ 下充分统计量的压缩层级（P24）。越往下压缩程度越高，$$\sum X_i$$ 与 $$\bar{X}$$ 之间仅差乘以 $$n$$ 的一一双射，均为极小充分统计量。

关于极小充分统计量的存在性与唯一性，有以下关键性质（P25、P33）：

-   <strong>何时真正压缩</strong>：若 $$U$$ 充分且 $$T = H(U)$$ 也充分，则 $$T$$ 比 $$U$$ 实现了更强的压缩，除非 $$H$$ 是一个<strong>一一映射（1-to-1 transformation）</strong>——此时 $$T$$ 与 $$U$$ 携带完全相同的信息，在统计意义上等价。
-   <strong>统计量不唯一，但划分唯一</strong>：如果 $$T$$ 是极小充分统计量，那么任何一一函数 $$H(T)$$（如 $$2T+1$$ 或 $$e^T$$）同样是极小充分统计量，因此极小充分统计量本身并不唯一；然而它们诱导的<strong>极小充分划分（minimal sufficient partition）是唯一的</strong>。

<p class="related" markdown="span"><span>关联作业</span> [HW3 第 2 题　均值与方差关联的正态模型](/statistics/ch02-09.html#hw3q2)</p>

<h3 id="L2-26" markdown="span">P26–29　Lehmann–Scheffé 极小充分性比值判定定理及严格证明</h3>

按照定义，要证明 $$T$$ 是极小充分的，难道要穷举宇宙中“所有其他充分统计量 $$U$$”去验证 $$T=g(U)$$ 吗？显然不可能。Lehmann 与 Scheffé（1950）给出了一个只需计算密度比值即可一步到位证明极小充分性的神级定理（P26，对应 Casella &amp; Berger 定理 6.2.13）。

<div id="c13" class="theorem" markdown="1">

<h4 markdown="span">结论　Lehmann–Scheffé 极小充分性比值判定定理（P26）</h4>

设 $$p(x;\theta)$$ 为样本 $$X$$ 的联合 pmf 或 pdf，令 $$T(X)$$ 为一个统计量。构造两个样本点 $$x, y \in \mathcal{X}$$ 的似然比：

$$
R(x, y; \theta) = \frac{p(y;\theta)}{p(x;\theta)}.
$$

如果以下充要条件成立（更严谨地，包含支撑集随 $$\theta$$ 变化的情形：存在不依赖于 $$\theta$$ 的常数 $$c(x,y) > 0$$ 使 $$p(y;\theta) = c(x,y)p(x;\theta)$$ 对所有 $$\theta \in \Theta$$ 成立）：

$$
\text{比值 } R(x, y; \theta) \text{ 不依赖于 } \theta \quad \Longleftrightarrow \quad T(y) = T(x),
$$

那么 $$T(X)$$ 就是参数 $$\theta$$ 的一个<strong>极小充分统计量（MSS）</strong>。

</div>

<div class="supp" markdown="1">

**直觉　双箭头各自承担了什么证明任务？（对应 P26 课堂板书）**

千万不要把定理中的“当且仅当（iff）”看轻了，左右两个方向分别负责证明不同的结论：

-   <strong>充分性（$$\Longleftarrow$$ 方向）</strong>：“$$T(x) = T(y) \implies R(x,y;\theta)$$ 与 $$\theta$$ 无关”保证了同一划分块内的样本点对 $$\theta$$ 的推断权重完全成固定比例，这正是证明 $$T(X)$$ 是<strong>充分统计量</strong>所需的核心条件；
-   <strong>极小性（$$\Longrightarrow$$ 方向）</strong>：“$$R(x,y;\theta)$$ 与 $$\theta$$ 无关 $$\implies T(x) = T(y)$$”保证了只要两个样本点在似然结构上完全等价，它们就已经被 $$T$$ 合并到同一块里、绝不留下多余的精细分裂，这正是证明 $$T(X)$$ <strong>极小性</strong>的关键！

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

先按课程主线在正支撑假设 $$p(x;\theta) > 0$$（$$\forall\, x \in \mathcal{X},\; \theta \in \Theta$$）下给出完整证明（P27–P29），随后补充支撑集依赖 $$\theta$$ 时如何处理 $$0/0$$ 的严谨注记。

**第 1 步：证明 $$T(X)$$ 是充分统计量（P27–P28）**

记 $$T$$ 的值域为 $$\mathcal{T} = \{ t : t = T(x),\; x \in \mathcal{X} \}$$。对每个 $$t \in \mathcal{T}$$，记其纤维划分块为 $$A_t = \{ x \in \mathcal{X} : T(x) = t \}$$，并在每个非空集合 $$A_t$$ 中固定选取一个代表元素 $$x_t \in A_t$$。

对样本空间中任意一个 $$x \in \mathcal{X}$$，点 $$x_{T(x)}$$ 就是与 $$x$$ 同处于划分块 $$A_{T(x)}$$ 中的那个固定代表元，因此必然有

$$
T(x) = T(x_{T(x)}).
$$

由定理的“$$\Longleftarrow$$”方向条件可知，比值

$$
h(x) \triangleq \frac{p(x;\theta)}{p(x_{T(x)};\theta)}
$$

作为 $$\theta$$ 的函数是常数（即不依赖于 $$\theta$$）。由此将联合分布 $$p(x;\theta)$$ 改写为：

$$
p(x;\theta) = \frac{p(x_{T(x)};\theta)\,p(x;\theta)}{p(x_{T(x)};\theta)}
  = p(x_{T(x)};\theta)\,h(x)
  = g\big(T(x);\theta\big)\,h(x),
$$

其中 $$g(t;\theta) \triangleq p(x_t;\theta)$$ 仅通过 $$t = T(x)$$ 和 $$\theta$$ 产生依赖，而 $$h(x)$$ 不含 $$\theta$$。由[因子分解定理](/statistics/ch02-03.html#c11)（Module 2），$$T(X)$$ 是 $$\theta$$ 的充分统计量。

**第 2 步：证明 $$T(X)$$ 是极小的（P29）**

设 $$T'(X)$$ 是 $$\theta$$ 的<strong>任意另一个</strong>充分统计量。由因子分解定理，必然存在非负函数 $$g'$$ 与 $$h'$$，使得对所有 $$x$$ 和 $$\theta$$ 均有

$$
p(x;\theta) = g'\big(T'(x);\theta\big)\,h'(x).
$$

任取两个满足 $$T'(x) = T'(y)$$ 的样本点 $$x, y \in \mathcal{X}$$。在正支撑前提下，计算两者的密度之比：

$$
\frac{p(y;\theta)}{p(x;\theta)}
  = \frac{g'\big(T'(y);\theta\big)\,h'(y)}{g'\big(T'(x);\theta\big)\,h'(x)}
  = \frac{h'(y)}{h'(x)},
$$

其中由于 $$T'(x) = T'(y)$$，含有 $$\theta$$ 的公共因子 $$g'(T'(x);\theta)$$ 恰好全部约掉！因此 $$R(x,y;\theta) = p(y;\theta)/p(x;\theta)$$ 不依赖于 $$\theta$$。由定理的“$$\Longrightarrow$$”方向条件，立刻推出

$$
T(y) = T(x).
$$

这表明无论何时只要 $$T'(x) = T'(y)$$ 就必有 $$T(x) = T(y)$$，即 $$T(x)$$ 必然是 $$T'(x)$$ 的确定性函数（$$T = g(T')$$）。由定义，$$T(X)$$ 是极小充分统计量。

**第 3 步：支撑集随 $$\theta$$ 变化时的严谨补充**

在实际考题（例如下一节的 $$\mathrm{Uniform}(\theta,\theta+1)$$）中，往往会出现某些 $$\theta$$ 下 $$p(x;\theta)=0$$ 的情形。此时分母可能为零，如何正确应用比值定理？

-   将“$$R(x,y;\theta)$$ 不依赖于 $$\theta$$”严格替换为等价的乘积形式：<strong>存在与 $$\theta$$ 无关的正常数 $$c(x,y) > 0$$，使得对所有 $$\theta \in \Theta$$ 均有 $$p(y;\theta) = c(x,y)p(x;\theta)$$</strong>。
-   该乘积形式自动蕴含两件事：（1）$$x$$ 与 $$y$$ 的正参数支撑集完全相同，即 $$\{\theta \in \Theta : p(x;\theta) > 0\} = \{\theta \in \Theta : p(y;\theta) > 0\}$$；（2）在该公共正参数支撑集上，比值 $$p(y;\theta)/p(x;\theta)$$ 为不含 $$\theta$$ 的正常数 $$c(x,y)$$。在此表述下，上面第 1、2 步的证明（只需在公共非零处相除，零处自动等式 $$0=0$$ 成立）便无条件地推广到了包含参数依赖支撑集在内的所有模型！

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW3 第 2 题　均值与方差关联的正态模型](/statistics/ch02-09.html#hw3q2)</p>

<h3 id="L2-30" markdown="span">P30–32　应用比值判定定理：泊松族与平移均匀分布族</h3>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 4：泊松分布的极小充分统计量（P30）</h4>

设 $$Y_1, \dots, Y_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Poisson}(\theta)$$（$$\theta > 0$$），样本向量 $$Y = (Y_1, \dots, Y_n)$$。证明 $$T(Y) = \sum_{i=1}^n Y_i$$ 是 $$\theta$$ 的极小充分统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

对任意两个样本点 $$y = (y_1, \dots, y_n), x = (x_1, \dots, x_n) \in \mathbb{Z}_{\ge 0}^n$$，其联合 pmf 分别为

$$
p(y;\theta) = \frac{e^{-n\theta}\theta^{\sum_{i=1}^n y_i}}{\prod_{i=1}^n y_i!}, \qquad
  p(x;\theta) = \frac{e^{-n\theta}\theta^{\sum_{i=1}^n x_i}}{\prod_{i=1}^n x_i!}.
$$

两者均对所有 $$\theta > 0$$ 严格大于零。计算比值：

$$
\frac{p(y;\theta)}{p(x;\theta)}
  = \frac{\prod_{i=1}^n x_i!}{\prod_{i=1}^n y_i!} \cdot \theta^{\sum_{i=1}^n y_i - \sum_{i=1}^n x_i}.
$$

因为 $$\theta$$ 可以在 $$(0, \infty)$$ 上自由变动，幂函数 $$\theta^k$$ 不依赖于 $$\theta$$（为常数）当且仅当指数 $$k = 0$$。故上述比值与 $$\theta$$ 无关，<strong>当且仅当</strong>

$$
\sum_{i=1}^n y_i = \sum_{i=1}^n x_i, \qquad\text{即}\qquad T(y) = T(x).
$$

由 Lehmann–Scheffé 极小充分性判定定理，$$T(Y) = \sum_{i=1}^n Y_i$$ 是 $$\theta$$ 的极小充分统计量。

下面这个经典的反直觉例子告诉我们：<strong>极小充分统计量的维数未必等于未知参数的维数！</strong>

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 5：平移均匀分布的二维极小充分统计量（P31–P32）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(\theta, \theta+1)$$，其中未知位置参数 $$\theta \in (-\infty, \infty)$$（仅有一维参数）。证明 $$T(X) = (\min_i X_i,\; \max_i X_i) = (X_{(1)}, X_{(n)})$$ 是 $$\theta$$ 的极小充分统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 1 步：把联合密度的支撑条件改写为 $$\theta$$ 的区间**

样本向量 $$x = (x_1, \dots, x_n)$$ 的联合密度为：

$$
p(x;\theta) =
  \begin{cases}
    1, & \text{若 } \theta < x_i < \theta + 1 \text{ 对所有 } i=1,\dots,n \text{ 成立}, \\
    0, & \text{其他情形}.
  \end{cases}
$$

注意不等式组 $$\theta < x_i < \theta + 1$$（$$\forall\, i$$）等价于样本最小值也大于 $$\theta$$ 且样本最大值也小于 $$\theta + 1$$，即

$$
\theta < \min_{1\le i\le n} x_i \quad\text{且}\quad \max_{1\le i\le n} x_i < \theta + 1
  \;\Longleftrightarrow\;
  \max_{1\le i\le n} x_i - 1 < \theta < \min_{1\le i\le n} x_i.
$$

（隐含合法样本约束 $$\max_i x_i - \min_i x_i < 1$$。）于是联合密度可以改写为：

$$
p(x;\theta) =
  \begin{cases}
    1, & \text{若 } \max_i x_i - 1 < \theta < \min_i x_i, \\
    0, & \text{其他情形}.
  \end{cases}
$$

**第 2 步：比较两个合法样本点 $$x$$ 与 $$y$$ 的密度关系**

对任意两个合法样本点 $$x, y$$（满足极差小于 $$1$$），根据前面补充的严谨比值判定条件，存在与 $$\theta$$ 无关的正常数 $$c(x,y) > 0$$ 使 $$p(x;\theta) = c(x,y)p(y;\theta)$$ 对一切 $$\theta \in \mathbb{R}$$ 成立，要求两者的正支撑参数区间必须完全重合（此时常数 $$c(x,y) = 1$$）：

$$
\Big(\max_i x_i - 1,\; \min_i x_i\Big) = \Big(\max_i y_i - 1,\; \min_i y_i\Big).
$$

两个非空开区间相等当且仅当它们的左右端点分别相等，即

$$
\min_i x_i = \min_i y_i \quad\text{且}\quad \max_i x_i = \max_i y_i.
$$

令 $$X_{(1)} = \min_i X_i$$ 且 $$X_{(n)} = \max_i X_i$$，这恰等价于 $$T(x) = T(y)$$。由 Lehmann–Scheffé 定理可知，$$T(X) = (X_{(1)}, X_{(n)})$$ 是 $$\theta$$ 的极小充分统计量。

</details>

<div class="custom" markdown="1">

**易错　参数只有一维，为何极小充分统计量却要二维？**

很多初学者误以为“参数有几个，极小充分统计量就应该有几维”。$$\mathrm{Uniform}(\theta, \theta+1)$$ 直接打破了这个直觉：因为这组均匀分布不是指数族（支撑边界依赖参数 $$\theta$$），仅仅知道样本中点 $$\frac{X_{(1)}+X_{(n)}}{2}$$ 并不能告诉你 $$\theta$$ 允许取值的区间宽度（区间长为 $$1 - (X_{(n)} - X_{(1)})$$）！我们必须同时保留最小值 $$X_{(1)}$$ 和最大值 $$X_{(n)}$$ 两个数值，才能完整确定似然函数 $$L(\theta\mid x) = \mathbf{1}(\max x_i - 1 < \theta < \min x_i)$$。

</div>

<h3 id="L2-33" markdown="span">P33–34　充分性的本质：似然信息的全部 vs. 数据的全部</h3>

在进入下一模块之前，我们先停下来总结极小充分性的两句核心结论（P33–P34）：

1.  <strong>极小充分统计量的等价类（P33）</strong>：极小充分统计量不是唯一的，它的任何一一双射函数也都是极小充分统计量；但它们共同生成的<strong>极小充分划分是唯一的</strong>。例如对 $$\mathrm{Uniform}(\theta,\theta+1)$$，$$(X_{(1)}, X_{(n)})$$ 与 $$\big(X_{(n)}-X_{(1)},\; \frac{X_{(1)}+X_{(n)}}{2}\big)$$ 之间是一一线性可逆变换，因此后者也是极小充分统计量。
2.  <strong>充分性究竟意味着什么（P34）</strong>：如果 $$T$$ 是充分统计量，那么<strong>$$T$$ 包含了从数据中计算似然函数 $$L(\theta\mid x)$$ 所需要的一切信息</strong>（因为 $$p(x\mid\theta) = h(x)g(T(x)\mid\theta)$$，忽略不含 $$\theta$$ 的常数因子 $$h(x)$$ 后，似然函数完全由 $$T(x)$$ 决定）。<strong>然而，充分统计量并不包含数据中的所有信息！</strong>比如，检验模型设定本身是否正确（如残差分析、正态性检验、离群点诊断），恰恰需要用到被充分统计量丢弃掉的那些“与 $$\theta$$ 无关的信息”。这自然引出了下一模块的孪生概念——<strong>辅助统计量</strong>。

## 2.5 辅助统计量、完备性与 Basu 定理

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=21) · [本讲导学](/statistics/ch02-01.html) · [速查与勘误](/statistics/ch02-08.html) · [精选作业](/statistics/ch02-09.html)</p>

<p id="L2-m4" class="stats-module" markdown="span">模块 4　·　P35–51　·　Ancillary Statistics, Completeness, Basu's Theorem &amp; Exponential Family</p>

本模块对应第 35 至 51 页（P35–P51），是充分性理论中最深刻、也最常在考题中联袂登场的精华部分。充分统计量浓缩了关于 $$\theta$$ 的全部信息，那么那些分布完全不含 $$\theta$$ 的统计量（<strong>辅助统计量</strong>）是否就一定与充分统计量互相独立？我们会先通过均匀分布的极差给出一个“否定反例”，然后引入排除纯噪声干扰的强大工具——<strong>完备性（Completeness）</strong>，进而证明著名的 <strong>[Basu 定理](/statistics/ch02-05.html#c16)</strong>，并在最后给出检验指数族完备性的<strong>开集条件（OSC）</strong>。

<h3 id="L2-35" markdown="span">P35–38　辅助统计量（Ancillary Statistics）与极小充分的纠缠</h3>

<div id="c14" class="definition" markdown="1">

<h4 markdown="span">定义　辅助统计量（Ancillary Statistic，P35）</h4>

如果一个统计量 $$S(X)$$ 的抽样分布<strong>完全不依赖于未知参数 $$\theta$$</strong>，则称 $$S(X)$$ 为参数 $$\theta$$ 的一个<strong>辅助统计量（ancillary statistic）</strong>。

</div>

从字面看，辅助统计量 $$S(X)$$ 自身对 $$\theta$$ 一无所知（无论真值 $$\theta$$ 是多少，$$S(X)$$ 的分布都一模一样）。下面通过 $$\mathrm{Uniform}(\theta, \theta+1)$$ 的样本极差验证这一点，并完整补全联合密度的变量替换推导（P36–P37）：

<div class="example" markdown="1">

<h4 markdown="span">例题　平移均匀分布的极差是辅助统计量（P36–P37）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(\theta, \theta+1)$$（$$n \ge 2$$，$$-\infty < \theta < \infty$$），次序统计量为 $$X_{(1)} < \cdots < X_{(n)}$$。证明样本极差 $$R = X_{(n)} - X_{(1)}$$ 是一个辅助统计量，并求出其精确分布。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 1 步：写出 $$(X_{(1)}, X_{(n)})$$ 的联合密度（P36）**

设 $$x_{(1)} < x_{(n)}$$ 均落入区间 $$(\theta, \theta+1)$$。先从 $$n$$ 个样本中选出充当最小值和最大值的两个样本（共 $$n(n-1)$$ 种选法），其余 $$n-2$$ 个样本必须全部独立落入区间 $$(x_{(1)}, x_{(n)})$$ 内，单个样本落入该区间的概率为 $$x_{(n)} - x_{(1)}$$。由此即得 $$(X_{(1)}, X_{(n)})$$ 的联合密度函数：

$$
g(x_{(1)}, x_{(n)} \mid \theta) =
  \begin{cases}
    n(n-1)(x_{(n)} - x_{(1)})^{n-2}, & \theta < x_{(1)} < x_{(n)} < \theta + 1, \\
    0, & \text{其他情形}.
  \end{cases}
$$

**第 2 步：作极差–中点变量替换并计算 Jacobian（P37 补全）**

作线性一一变换（极差 $$R$$ 与样本中点 $$M$$）：

$$
R = X_{(n)} - X_{(1)}, \qquad M = \frac{X_{(1)} + X_{(n)}}{2}.
$$

反解出原始变量：

$$
X_{(1)} = M - \frac{R}{2}, \qquad X_{(n)} = M + \frac{R}{2}.
$$

计算变换的 Jacobian 行列式绝对值：

$$
\vert J\vert = \left\vert\det \frac{\partial (x_{(1)}, x_{(n)})}{\partial (r, m)}\right\vert
  = \left\vert\det \begin{pmatrix} -1/2 & 1 \\ 1/2 & 1 \end{pmatrix}\right\vert
  = \left\vert-\frac{1}{2} - \frac{1}{2}\right\vert = 1.
$$

再把原来的支撑区域 $$\theta < x_{(1)} < x_{(n)} < \theta + 1$$ 翻译为 $$(r, m)$$ 的约束：

-   $$x_{(1)} < x_{(n)} \iff r > 0$$；
-   $$\theta < m - \frac{r}{2}$$ 且 $$m + \frac{r}{2} < \theta + 1 \iff \theta + \frac{r}{2} < m < \theta + 1 - \frac{r}{2}$$；
-   区间非空要求 $$\theta + \frac{r}{2} < \theta + 1 - \frac{r}{2} \iff r < 1$$。

因此 $$(R, M)$$ 的联合密度为：

$$
h(r, m \mid \theta) =
  \begin{cases}
    n(n-1)\,r^{n-2}, & 0 < r < 1,\;\; \theta + \frac{r}{2} < m < \theta + 1 - \frac{r}{2}, \\
    0, & \text{其他情形}.
  \end{cases}
$$

**第 3 步：对中点 $$m$$ 积分求出 $$R$$ 的边缘密度**

对 $$0 < r < 1$$，将 $$h(r, m \mid \theta)$$ 关于 $$m$$ 积分（被积函数与 $$m$$ 无关，积分区间长度为 $$(\theta + 1 - \frac{r}{2}) - (\theta + \frac{r}{2}) = 1 - r$$）：

$$
h(r \mid \theta)
  = \int_{\theta + r/2}^{\theta + 1 - r/2} n(n-1)\,r^{n-2}\,dm
  = n(n-1)\,r^{n-2}(1 - r), \qquad 0 < r < 1.
$$

注意到 $$\frac{\Gamma((n-1)+2)}{\Gamma(n-1)\Gamma(2)} = \frac{n!}{(n-2)!\,1!} = n(n-1)$$，这正是参数为 $$\alpha = n - 1,\; \beta = 2$$ 的 $$\mathrm{Beta}(n-1, 2)$$ 概率密度函数！该密度函数中没有任何 $$\theta$$ 的踪影，因此极差 $$R = X_{(n)} - X_{(1)}$$ 是一个辅助统计量。

</details>

<div class="supp" markdown="1">

**直觉　直觉陷阱：为什么极小充分统计量与辅助统计量居然“不独立”？（P38）**

直觉上，既然极小充分统计量浓缩了关于 $$\theta$$ 的全部信息，而辅助统计量本身不含任何关于 $$\theta$$ 的信息，人们很容易猜测“极小充分统计量应当独立于任何辅助统计量”。

<strong>然而这是错的！</strong>在刚刚的 $$\mathrm{Uniform}(\theta, \theta+1)$$ 例子中：

-   我们在 Module 3 已经证明 $$(X_{(1)}, X_{(n)})$$ 是极小充分统计量，而 $$(R, M) = \big(X_{(n)}-X_{(1)},\; \frac{X_{(1)}+X_{(n)}}{2}\big)$$ 与之一一对应，因此<strong>$$(R, M)$$ 也是极小充分统计量</strong>；
-   与此同时，极差 $$R = X_{(n)} - X_{(1)}$$ 又是<strong>辅助统计量</strong>！

一个随机向量显然不可能独立于它自己的非退化分量 $$R$$！事实上，从统计推理的角度看，极差 $$R$$ 虽然自身不含 $$\theta$$，但当已知中点 $$M$$ 时，越大（越接近 $$1$$）的极差 $$R$$ 把 $$\theta$$ 的可能区间 $$(M - 1 + R/2,\; M - R/2)$$ 挤压得越窄，从而极大提升了推断精度！这正是统计中著名的<strong>辅助条件化（ancillary conditioning）</strong>现象。

</div>

<h3 id="L2-39" markdown="span">P39–41　完备统计量（Complete Statistics）的定义与基本反例</h3>

既然仅仅“极小充分”还不足以让统计量与所有辅助统计量独立，我们还需要加上一个更强的代数性质——<strong>完备性（Completeness）</strong>（P39–P40）。

<div id="c15" class="definition" markdown="1">

<h4 markdown="span">定义　完备分布族与完备统计量（Complete Statistics，P40）</h4>

设 $$f(t \mid \theta)$$（$$\theta \in \Omega$$）为统计量 $$T = T(X)$$ 的概率密度函数族或概率质量函数族。若对任意使得期望有定义的实值可测函数 $$g(\cdot)$$，都有

$$
\mathbb{E}_\theta\big[g(T)\big] = 0 \;\;\text{对所有 } \theta \in \Omega \text{ 成立}
  \quad\Longrightarrow\quad
  \mathbb{P}_\theta\big(g(T) = 0\big) = 1 \;\;\text{对所有 } \theta \in \Omega \text{ 成立},
$$

则称该分布族 $$\{f(t\mid\theta) : \theta \in \Omega\}$$ 是<strong>完备的（complete）</strong>，并称 $$T(X)$$ 为<strong>完备统计量（complete statistic）</strong>。

</div>

<div class="supp" markdown="1">

**直觉　完备性的本质：分布族性质与“排除辅助统计量函数”**

1.  <strong>完备性是“分布族”的性质，而非单个分布的性质（P40）</strong>：上面要求对所有 $$\theta \in \Omega$$ 同时满足 $$\mathbb{E}_\theta[g(T)]=0$$ 才能推出 $$g(T)=0$$ 几乎必然。参数空间 $$\Omega$$ 越大（约束方程越多），分布族就越容易完备；如果把 $$\Omega$$ 缩减到只剩一个单点 $$\theta_0$$，几乎任何非退化分布都不会完备。
2.  <strong>为何完备性能“排除一切非平凡辅助统计量”（对应 P40 板书批注）</strong>：假设基于 $$T$$ 构造了一个函数 $$S = h(T)$$ 是辅助统计量，则它的期望 $$\mathbb{E}_\theta[h(T)] \equiv c$$ 是一个与 $$\theta$$ 无关的常数。令 $$g(T) = h(T) - c$$，便有 $$\mathbb{E}_\theta[g(T)] = 0$$ 对所有 $$\theta$$ 成立；若 $$T$$ 完备，则立刻强制 $$h(T) \equiv c$$（几乎必然为常数）！换言之，完备充分统计量内部<strong>绝对藏不住任何非退化的辅助成分</strong>。

</div>

并非所有充分统计量都完备。哪怕是简单的正态模型，只要压缩得不够充分，就会破坏完备性（P41）：

<div class="example" markdown="1">

<h4 markdown="span">例题　两个独立正态观测的原始向量不完备（P41）</h4>

设 $$X_1, X_2 \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$（$$-\infty < \theta < \infty$$）。证明充分统计量 $$T(X) = (X_1, X_2)$$ 不是完备统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

取函数 $$g(x_1, x_2) = x_1 - x_2$$。由于 $$X_1$$ 与 $$X_2$$ 均以 $$\theta$$ 为均值，对所有 $$\theta \in \mathbb{R}$$ 均有

$$
\mathbb{E}_\theta\big[g(T(X))\big] = \mathbb{E}_\theta[X_1 - X_2] = \theta - \theta = 0.
$$

另一方面，$$X_1 - X_2 \sim N(0, 2)$$ 是一个连续型随机变量，其在单点 $$0$$ 处的概率为

$$
\mathbb{P}_\theta\big(g(T(X)) = 0\big) = \mathbb{P}_\theta(X_1 - X_2 = 0) = 0 \ne 1.
$$

因此找到了一个非几乎必然为零的无偏零估计函数 $$g$$，这说明 $$T(X) = (X_1, X_2)$$ 不是[完备统计量](/statistics/ch02-05.html#c15)。（而若压缩为极小充分统计量 $$\bar{X} = (X_1+X_2)/2 \sim N(\theta, 1/2)$$，则它是完备的。）

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW4 第 2 题　完备充分统计量与独立性](/statistics/ch02-09.html#hw4q2) [HW6 第 7 题　条件期望构造 UMVUE](/statistics/ch03-10.html#hw6q7)</p>

<h3 id="L2-42" markdown="span">P42–46　三大经典模型完备性的正反判定（Binomial 与两类 Uniform）</h3>

证明完备性的核心逻辑是：把积分/求和方程 $$\mathbb{E}_\theta[g(T)] = 0$$（$$\forall\,\theta \in \Omega$$）视作关于 $$g$$ 的无穷多个正交约束，用多项式唯一性或微积分求导逼出 $$g \equiv 0$$。下面依次剖析课程给出的三个经典例题（P42–P46）。

<div class="example" markdown="1">

<h4 markdown="span">例题　二项分布充分统计量的完备性（P42–P43）</h4>

设 $$T \sim \mathrm{Bin}(n, p)$$，参数空间为 $$0 < p < 1$$。证明 $$T$$ 是完备统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

设函数 $$g$$ 满足 $$\mathbb{E}_p[g(T)] = 0$$ 对所有 $$p \in (0, 1)$$ 成立。写出期望的展开式并提出 $$(1-p)^n$$：

$$
0 = \sum_{t=0}^n g(t)\binom{n}{t} p^t (1-p)^{n-t}
  = (1-p)^n \sum_{t=0}^n g(t)\binom{n}{t} \left(\frac{p}{1-p}\right)^t, \qquad \forall\, p \in (0, 1).
$$

由于 $$0 < p < 1$$ 时 $$(1-p)^n > 0$$，作参数重整化 $$r = \frac{p}{1-p}$$。当 $$p$$ 跑遍开区间 $$(0, 1)$$ 时，$$r$$ 恰好跑遍整个正半轴 $$(0, \infty)$$。于是上式等价于

$$
\sum_{t=0}^n g(t)\binom{n}{t} r^t = 0, \qquad \forall\, r \in (0, \infty).
$$

左端是关于实变量 $$r$$ 的一个 $$n$$ 次多项式，而一个非零 $$n$$ 次多项式至多只有 $$n$$ 个实根，不可能在整个开区间 $$(0, \infty)$$ 上恒等于 $$0$$！因此该多项式的每一项系数都必须为 $$0$$，即

$$
g(t)\binom{n}{t} = 0, \qquad t = 0, 1, \dots, n.
$$

因为组合数 $$\binom{n}{t} \ge 1 \ne 0$$，故必有 $$g(t) = 0$$ 对全部 $$t = 0, 1, \dots, n$$ 成立。又因为 $$T$$ 以概率 $$1$$ 取值于 $$\{0, 1, \dots, n\}$$，所以 $$\mathbb{P}_p(g(T) = 0) = 1$$ 对所有 $$p \in (0, 1)$$ 成立，证明完毕。

接下来对比两组表面相似、完备性却截然相反的均匀分布（P44 vs. P45–P46）：

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　平移均匀分布的极小充分统计量不完备（P44）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(\theta, \theta+1)$$（$$n \ge 2$$，$$\theta \in \mathbb{R}$$）。已知 $$T(X) = (X_{(1)}, X_{(n)})$$ 是极小充分统计量，证明 $$T$$ <strong>不是</strong>完备统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由 P36–P37 的结论可知，极差 $$R = X_{(n)} - X_{(1)}$$（显然是 $$T = (X_{(1)}, X_{(n)})$$ 的函数）服从 $$\mathrm{Beta}(n-1, 2)$$ 分布，是一个辅助统计量。于是其数学期望是一个与 $$\theta$$ 无关的固定常数：

$$
c \triangleq \mathbb{E}_\theta[X_{(n)} - X_{(1)}] = \frac{n-1}{(n-1)+2} = \frac{n-1}{n+1}.
$$

构造函数 $$g(T) = X_{(n)} - X_{(1)} - c$$。显然对所有 $$\theta \in \mathbb{R}$$ 均有 $$\mathbb{E}_\theta[g(T)] = 0$$。然而由于 $$R$$ 是 $$(0,1)$$ 上的连续型随机变量，单点概率满足

$$
\mathbb{P}_\theta\big(g(T) = 0\big) = \mathbb{P}_\theta(X_{(n)} - X_{(1)} = c) = 0 \ne 1.
$$

因此 $$T(X) = (X_{(1)}, X_{(n)})$$ 不是[完备统计量](/statistics/ch02-05.html#c15)。从更一般视角看，位置族 $$f(x-\theta)$$ 若同时依赖未知的左、右两个端点，样本极差总是辅助统计量，因此二维极小充分统计量 $$(X_{(1)}, X_{(n)})$$ 必然不完备。

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　单侧均匀分布最大值的完备性（P45–P46）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(0, \theta)$$，其中 $$0 < \theta < \infty$$。验证 $$T(X) = \max_{1\le i\le n} X_i$$ 是充分统计量，并证明它是完备统计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 1 步：验证充分性并求出 $$T$$ 的概率密度（P45）**

联合密度 $$f(x\mid\theta) = \theta^{-n}\mathbf{1}(0 < x_{(1)})\mathbf{1}(x_{(n)} < \theta)$$，由[因子分解定理](/statistics/ch02-03.html#c11)立即知 $$T = X_{(n)} = \max_i X_i$$ 是充分统计量。对于 $$0 < t < \theta$$，分布函数为

$$
F_T(t\mid\theta) = \mathbb{P}_\theta(X_{(n)} \le t) = \prod_{i=1}^n \mathbb{P}_\theta(X_i \le t) = \left(\frac{t}{\theta}\right)^n,
$$

对 $$t$$ 求导即得 $$T(X)$$ 的概率密度函数：

$$
f(t \mid \theta) =
  \begin{cases}
    n t^{n-1} \theta^{-n}, & 0 < t < \theta, \\
    0, & \text{其他情形}.
  \end{cases}
$$

**第 2 步：利用微积分基本定理证明完备性（P46）**

设可测函数 $$g(t)$$ 满足 $$\mathbb{E}_\theta[g(T)] = 0$$ 对所有 $$\theta > 0$$ 成立，即

$$
\int_0^\theta g(t)\,n t^{n-1}\,\theta^{-n}\,dt = 0, \qquad \forall\,\theta > 0.
$$

两边乘以非零因子 $$\theta^n$$（或如 P46 直接用乘法求导法则对变上限积分求导），先把不含 $$t$$ 的 $$\theta^{-n}$$ 提到积分号外：

$$
\int_0^\theta g(t)\,n t^{n-1}\,dt = 0, \qquad \forall\,\theta > 0.
$$

若按 P46 使用乘积求导法则验证，也有：

$$
\begin{align*}
  0 = \frac{d}{d\theta}\mathbb{E}_\theta[g(T)]
  &= \theta^{-n} \frac{d}{d\theta}\int_0^\theta g(t)\,n t^{n-1}\,dt
  + \left(\frac{d}{d\theta}\theta^{-n}\right)\underbrace{\int_0^\theta g(t)\,n t^{n-1}\,dt}_{=\,\theta^n\mathbb{E}_\theta[g(T)]\,=\,0} \\
  &= \theta^{-n}\cdot n g(\theta)\theta^{n-1} + 0 = \frac{n g(\theta)}{\theta}.
\end{align*}
$$

因为 $$\frac{n}{\theta} \ne 0$$，当 $$g$$ 连续时直接由微积分基本定理得 $$g(\theta) = 0$$ 对所有 $$\theta > 0$$ 成立；对一般 Lebesgue 可积函数 $$g$$，由 <strong>Lebesgue 微分定理</strong>可知 $$g(\theta) = 0$$ 对 Lebesgue 几乎所有 $$\theta > 0$$ 成立（a.e.）。由于均匀分布族的每个分布都关于 $$(0, \theta)$$ 上的 Lebesgue 测度绝对连续，零测集概率为零，从而 $$\mathbb{P}_\theta(g(T) = 0) = 1$$ 对一切 $$\theta > 0$$ 成立。故 $$T = \max_i X_i$$ 是完备充分统计量。

</details>

<h3 id="L2-47" markdown="span">P47–49　Basu 定理（Basu's Theorem）及其完整证明</h3>

有了完备性这把钥匙，我们在 P38 留下的核心问题就迎刃而解了——这就是数理统计中最优雅、最实用的独立性判定定理之一（P47–P49）：

<div id="c16" class="theorem" markdown="1">

<h4 markdown="span">结论　Basu 定理及推论（Basu's Theorem，P47）</h4>

1.  <strong>核心定理</strong>：如果 $$T(X)$$ 是一个<strong>完备充分统计量（complete sufficient statistic）</strong>，那么 $$T(X)$$ <strong>独立于</strong>任意一个<strong>辅助统计量</strong> $$S(X)$$。
2.  <strong>与极小充分性的关系</strong>：如果极小充分统计量存在，那么<strong>任意一个完备充分统计量也必然是极小充分统计量</strong>。（反之不成立！$$\mathrm{Uniform}(\theta,\theta+1)$$ 中的 $$(X_{(1)}, X_{(n)})$$ 就是极小充分但不完备的经典反例。）

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

我们先给出离散分布情形下 [Basu 定理](/statistics/ch02-05.html#c16)的严格证明（P48–P49），再补充一般分布情形与第二条“完备充分 $$\implies$$ 极小充分”的完整证明。

**一、离散分布下 Basu 定理的证明（P48–P49）**

设 $$T(X)$$ 为完备充分统计量，值域为 $$\mathcal{T}$$；$$S(X)$$ 为任意辅助统计量。要证明 $$T(X)$$ 与 $$S(X)$$ 互相独立，只需证明对任意可能的取值 $$s$$ 与任意 $$t \in \mathcal{T}$$（且存在 $$\theta$$ 使 $$P_\theta(T(X)=t)>0$$），条件概率等于边缘概率：

$$
P\big(S(X) = s \mid T(X) = t\big) = P\big(S(X) = s\big).
$$

（注意两点：<strong>第一</strong>，因为 $$S(X)$$ 是辅助统计量，边缘概率 $$P(S(X) = s)$$ 不依赖于 $$\theta$$；<strong>第二</strong>，因为 $$T(X)$$ 是充分统计量，条件概率 $$P(S(X) = s \mid T(X) = t)$$ 也完全不依赖于 $$\theta$$。）

由全概率公式，对任意 $$\theta \in \Omega$$ 均有：

$$
P\big(S(X) = s\big) = \sum_{t\in\mathcal{T}} P\big(S(X) = s \mid T(X) = t\big)\,P_\theta\big(T(X) = t\big).
$$

同时因为 $$\sum_{t\in\mathcal{T}} P_\theta(T(X) = t) = 1$$，把常数 $$P(S(X) = s)$$ 写进和式内部：

$$
P\big(S(X) = s\big) = \sum_{t\in\mathcal{T}} P\big(S(X) = s\big)\,P_\theta\big(T(X) = t\big).
$$

两式相减，并定义只依赖于 $$t$$（不依赖 $$\theta$$）的统计量函数：

$$
g(t) \triangleq P\big(S(X) = s \mid T(X) = t\big) - P\big(S(X) = s\big).
$$

上两式相减即表明对所有 $$\theta \in \Omega$$ 均有：

$$
\mathbb{E}_\theta\big[g(T)\big] = \sum_{t\in\mathcal{T}} g(t)\,P_\theta\big(T(X) = t\big) = 0.
$$

由于 $$T(X)$$ 是[完备统计量](/statistics/ch02-05.html#c15)，这迫使 $$P_\theta(g(T) = 0) = 1$$ 对一切 $$\theta \in \Omega$$ 成立，即对所有满足 $$P_\theta(T(X)=t) > 0$$ 的 $$t \in \mathcal{T}$$ 都有 $$g(t) = 0$$，从而 $$P(S(X)=s \mid T(X)=t) = P(S(X)=s)$$。这就证明了 $$T(X)$$ 与 $$S(X)$$ 独立。

**二、一般（含连续）分布下的推广证明补充**

对于任意连续或混合分布，上述证明完全可以平行照搬，只需把单点事件 $$\{S(X)=s\}$$ 替换为任意 Borel 可测集 $$\{S(X) \in B\}$$：

-   由 $$S$$ 的辅助性，$$p_B \triangleq \mathbb{P}_\theta(S(X) \in B)$$ 与 $$\theta$$ 无关；
-   由 $$T$$ 的充分性，条件期望 $$\psi_B(T) \triangleq \mathbb{E}_\theta[\mathbf{1}_B(S(X)) \mid T]$$ 存在一个不依赖于 $$\theta$$ 的共同版本；
-   令 $$g_B(T) = \psi_B(T) - p_B$$，由重期望公式 $$\mathbb{E}_\theta[g_B(T)] = \mathbb{P}_\theta(S(X)\in B) - p_B = 0$$ 对一切 $$\theta$$ 成立；
-   由完备性得 $$\mathbb{P}_\theta(\psi_B(T) = p_B) = 1$$。因此对任意关于 $$T$$ 可测的事件 $$A = \{T \in C\}$$，均有 $$\mathbb{P}_\theta(S \in B,\; T \in C) = \mathbb{E}_\theta[\mathbf{1}_C(T)\psi_B(T)] = p_B\,\mathbb{P}_\theta(T \in C) = \mathbb{P}_\theta(S\in B)\mathbb{P}_\theta(T\in C)$$，即 $$S$$ 与 $$T$$ 独立！

**三、“完备充分统计量必极小充分（若极小充分存在）”的证明补充（P47）**

设 $$T(X)$$ 是完备充分统计量，$$U(X)$$ 是极小充分统计量。根据极小充分性定义，存在函数 $$h$$ 使 $$U = h(T)$$。我们需要反过来证明 $$T$$ 几乎必然也是 $$U$$ 的函数（从而两者等价）。任取 $$T$$ 值域中的一个可测集 $$B$$，考虑示性随机变量 $$\mathbf{1}_B(T)$$：

-   由于 $$U$$ 是充分统计量，条件概率 $$r_B(U) \triangleq \mathbb{P}_\theta(T \in B \mid U)$$ 不依赖于 $$\theta$$；又 $$U = h(T)$$，故 $$r_B(U) = r_B(h(T))$$ 仅是 $$T$$ 的函数；
-   由重期望公式，对所有 $$\theta \in \Omega$$ 有 $$\mathbb{E}_\theta[\mathbf{1}_B(T) - r_B(h(T))] = \mathbb{P}_\theta(T \in B) - \mathbb{E}_\theta[\mathbb{E}_\theta(\mathbf{1}_B(T)\mid U)] = 0$$；
-   由 $$T$$ 的完备性，必有 $$\mathbb{P}_\theta(\mathbf{1}_B(T) = r_B(h(T))) = 1$$（$$\forall\,\theta$$）。因示性函数只取 $$0$$ 或 $$1$$，这说明条件概率 $$r_B(U)$$ 只能几乎必然取 $$0$$ 或 $$1$$，进而可证 $$T$$ 几乎必然可由 $$U$$ 唯一确定（若存在两点使 $$U(x)=U(y)$$ 而 $$T(x)\ne T(y)$$，在可数生成可测空间上取分离集合 $$B$$ 立即产生矛盾）。因此 $$T$$ 也是极小充分统计量。

</details>

<div class="supp" markdown="1">

**直觉　Basu 定理的秒杀级实战威力（P47）**

为什么课本和考试如此偏爱 Basu 定理？因为它能<strong>彻底绕开求解联合分布或繁琐的 Jacobian 变换</strong>，一句话秒杀两个统计量的独立性！

-   <strong>经典应用（正态分布 $$\bar{X} \perp S^2$$ 的一行证明）</strong>：设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$。先把方差 $$\sigma^2$$ 视作固定已知常数，只把 $$\mu$$ 当作唯一未知参数。此时 $$\bar{X}$$ 是关于 $$\mu$$ 的完备充分统计量（见下一节指数族定理）；而样本方差 $$S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2 = \frac{1}{n-1}\sum_{i=1}^n \big((X_i-\mu) - (\bar{X}-\mu)\big)^2$$ 可以完全写成 $$Z_i = X_i - \mu \overset{\mathrm{i.i.d.}}{\sim} N(0, \sigma^2)$$ 的函数，分布根本不含 $$\mu$$，因而是关于 $$\mu$$ 的辅助统计量！由 Basu 定理立刻得出：对任何固定的 $$\sigma^2$$，$$\bar{X}$$ 与 $$S^2$$ 互相独立！

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW4 第 2 题　完备充分统计量与独立性](/statistics/ch02-09.html#hw4q2)</p>

<h3 id="L2-50" markdown="span">P50–51　指数族（Exponential Family）的完备性与开集条件（OSC）</h3>

正如 P47 所指出的，直接从定义验证一个统计量的完备性通常非常棘手。幸运的是，统计中最常见的正态、二项、泊松、指数、伽马、贝塔分布都属于<strong>指数族（Exponential Family）</strong>。对于指数族，只要验证一个简单的几何条件，就能直接判定其自然充分统计量的完备性（P50–P51）。

<div id="c17" class="theorem" markdown="1">

<h4 markdown="span">结论　指数族的自然充分统计量与开集条件（Open Set Condition, OSC，P50–P51）</h4>

设 $$X_1, \dots, X_n$$ 是来自 $$k$$ 参数指数族的 i.i.d. 样本，其单样本 pdf 或 pmf 具有标准形式：

$$
f(x \mid \theta) = h(x)\,c(\theta)\exp\!\left(\sum_{j=1}^k w_j(\theta)\,t_j(x)\right),
$$

其中未知参数 $$\theta = (\theta_1, \dots, \theta_d) \in \Omega$$（常有 $$d=k$$）。则样本向量 $$X = (X_1, \dots, X_n)$$ 的联合密度（或 pmf）为：

$$
p(x \mid \theta)
  = \left(\prod_{i=1}^n h(x_i)\right)\![c(\theta)]^n \exp\!\left(\sum_{j=1}^k w_j(\theta) \sum_{i=1}^n t_j(x_i)\right).
$$

由因子分解定理可知，自然充分统计量向量为：

$$
\boldsymbol{T}(X) = \left(\sum_{i=1}^n t_1(X_i),\; \dots,\; \sum_{i=1}^n t_k(X_i)\right).
$$

<strong>完备性定理（OSC）</strong>：如果自然参数向量像集

$$
\mathcal{W} = \big\{ \big(w_1(\theta), \dots, w_k(\theta)\big) : \theta \in \Omega \big\} \subset \mathbb{R}^k
$$

包含 $$\mathbb{R}^k$$ 中的一个非空开集（等价地，包含一个 $$k$$ 维开球，即不退化为低维曲面），则统计量 $$\boldsymbol{T}(X)$$ 是<strong>完备且极小充分统计量</strong>。（注意：并非仅仅要求 $$\Omega$$ 包含开集，而是要求映射 $$\theta \mapsto (w_1(\theta),\dots,w_k(\theta))$$ 的值域 $$\mathcal{W}$$ 在 $$\mathbb{R}^k$$ 中包含一个 $$k$$ 维开球！）

</div>

<div class="custom" markdown="1">

**易错　开集条件（OSC）的经典反例：曲指数族（Curved Exponential Family）**

为什么 P51 特别强调“更精确地说，是像集 $$\{(w_1(\theta),\dots,w_k(\theta)) : \theta \in \Omega\}$$ 在 $$\mathbb{R}^k$$ 中包含开集”，并提示“不退化”？

-   <strong>正常情形（满秩指数族）</strong>：对于双参数正态族 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$（$$n \ge 2$$，$$(\mu,\sigma^2)\in\mathbb{R}\times(0,\infty)$$），自然参数为 $$w_1 = \frac{\mu}{\sigma^2},\; w_2 = -\frac{1}{2\sigma^2}$$，其像集是整个下半平面 $$\mathbb{R} \times (-\infty, 0) \subset \mathbb{R}^2$$，显然包含二维开球，故 $$\big(\sum X_i, \sum X_i^2\big)$$（或其双射 $$(\bar{X}, S^2)$$）完备且极小充分！
-   <strong>退化情形（曲指数族）</strong>：考虑单参数正态族 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, \theta^2)$$（$$n \ge 2$$，$$\theta > 0$$）。此时参数 $$\theta \in (0,\infty)$$ 虽然在 $$\mathbb{R}^1$$ 中包含开集，但密度中仍出现两个充分统计量分量 $$t_1(x) = x$$ 与 $$t_2(x) = x^2$$（$$k=2$$），对应的自然参数为 $$\big(w_1(\theta), w_2(\theta)\big) = \big(\frac{1}{\theta},\; -\frac{1}{2\theta^2}\big)$$。随着 $$\theta$$ 变化，$$(w_1, w_2)$$ 在 $$\mathbb{R}^2$$ 中只画出了一条一维抛物线 $$w_2 = -\frac{1}{2}w_1^2$$，<strong>绝不包含任何二维开球</strong>！事实上此时易构造非零函数 $$g(\boldsymbol{T}) = 2\bar{X}^2 - \frac{n+1}{n}\cdot \frac{1}{n}\sum X_i^2$$ 满足 $$\mathbb{E}_\theta[g(\boldsymbol{T})] = 2(\theta^2 + \frac{\theta^2}{n}) - \frac{n+1}{n}(2\theta^2) \equiv 0$$（核对：$$\mathbb{E}[\bar{X}^2] = \theta^2(1 + \frac{1}{n})$$，而 $$\mathbb{E}[\frac{1}{n}\sum X_i^2] = 2\theta^2$$，故 $$\mathbb{E}[\bar{X}^2 - \frac{n+1}{2n}\cdot \frac{1}{n}\sum X_i^2] = 0$$），从而 $$\boldsymbol{T}$$ 虽极小充分却<strong>不完备</strong>！

</div>

## 2.6 似然函数与似然原则

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=30) · [本讲导学](/statistics/ch02-01.html) · [速查与勘误](/statistics/ch02-08.html) · [精选作业](/statistics/ch02-09.html)</p>

<p id="L2-m5" class="stats-module" markdown="span">模块 5　·　P52–58　·　Likelihood Function &amp; Likelihood Principle</p>

本模块对应第 52 至 58 页（P52–P58），讨论三大数据降维原则中的第二大原则——<strong>[似然原则（Likelihood Principle）](/statistics/ch02-06.html#c19)</strong>。如果说充分性原则是在“采样前”通过压缩样本空间实现降维，那么似然原则就是站在“数据已经拿到手”的条件视角下，宣告关于参数 $$\theta$$ 的一切实验证据只取决于观测样本处的似然函数曲线形状。

<h3 id="L2-52" markdown="span">P52–53　似然函数（Likelihood Function）与对数似然</h3>

在 Module 3 结尾（P34）我们提到：充分统计量保留了计算似然函数所需的全部数据信息。现在给出似然函数的正式定义（P52–P53）：

<div id="c18" class="definition" markdown="1">

<h4 markdown="span">定义　似然函数与对数似然函数（P52–P53）</h4>

设样本 $$X^n = (X_1, \dots, X_n)$$ 具有联合概率密度函数（或联合 pmf）$$p(x^n;\theta) = p(x_1, \dots, x_n;\theta)$$，其中未知参数 $$\theta \in \Theta$$。

1.  <strong>似然函数（likelihood function）</strong>：映射 $$L : \Theta \to [0, \infty)$$ 定义为

    $$
    L(\theta) \equiv L(\theta \mid x^n) = p(x^n;\theta),
    $$

    其中观测样本 $$x^n$$ 固定不变，而自变量 $$\theta$$ 在参数空间 $$\Theta$$ 内变化。若样本 $$X_1, \dots, X_n$$ 独立同分布，则

    $$
    L(\theta) = \prod_{i=1}^n p(x_i;\theta).
    $$

2.  <strong>对数似然函数（log-likelihood function）</strong>：

    $$
    \ell(\theta) = \log L(\theta).
    $$

</div>

<div class="custom" markdown="1">

**易错　关于似然函数必须牢记的两条根本属性（P53）**

1.  <strong>似然函数不是关于 $$\theta$$ 的概率密度函数</strong>：虽然 $$p(x^n;\theta)$$ 作为 $$x^n$$ 的函数积分为 $$1$$，但当把 $$x^n$$ 固定、将其视作 $$\theta$$ 的函数 $$L(\theta)$$ 时，积分 $$\int_\Theta L(\theta)\,d\theta$$ <strong>一般不等于 $$1$$</strong>，甚至可能发散！因此不能直接对 $$L(\theta)$$ 谈论“$$\theta$$ 落在某区间的概率”（那是乘上先验分布之后贝叶斯后验的任务）。
2.  <strong>似然只定义到正比例常数（等价类）</strong>：由于我们只关心不同参数 $$\theta_1$$ 与 $$\theta_2$$ 的相对支持度比值 $$L(\theta_1)/L(\theta_2)$$，若 $$L_1(\theta) = C\cdot L_2(\theta)$$（其中 $$C > 0$$ 为不依赖于 $$\theta$$ 的常数），则两者携带着完全相同的似然信息。数学上，似然函数本质上是“彼此相差一个正常数倍的函数等价类”。

</div>

<h3 id="L2-54" markdown="span">P54–57　似然原则、形式似然原则与两大边界说明</h3>

把“似然函数等价类”上升为一条统计推断公理，就得到了著名的似然原则（P54–P57）。

<div id="c19" class="definition" markdown="1">

<h4 markdown="span">定义　似然原则与形式似然原则（Likelihood Principle，P54–P55）</h4>

1.  <strong>似然原则（Likelihood Principle，P54）</strong>：在观测到样本 $$Y = y$$ 之后，为了对参数 $$\theta$$ 进行统计推断或决策，样本中包含的所有相关实验信息都完全包含在观测样本 $$y$$ 所对应的似然函数之中。具体而言，如果两个样本点 $$x$$ 和 $$y$$ 满足 $$L(\theta\mid x)$$ 与 $$L(\theta\mid y)$$ 成正比，即存在与 $$\theta$$ 无关的常数 $$C(x,y) > 0$$ 使

    $$
    L(\theta \mid x) = C(x, y)\,L(\theta \mid y) \qquad (\forall\,\theta \in \Theta),
    $$

    则由观测到 $$x$$ 与观测到 $$y$$ 所引出的关于 $$\theta$$ 的推断结论应当完全一致。

2.  <strong>形式似然原则（Formal Likelihood Principle，P55）</strong>：定义一个<strong>实验（experiment）</strong>为三元组 $$E = (X, \Theta, \{f(x\mid\theta)\})$$，其中 $$X$$ 为具有密度/pmf $$f(x\mid\theta)$$ 的随机向量；记 $$\mathrm{Ev}(E, x)$$ 为由实验 $$E$$ 与观测数据 $$x$$ 所提供的关于 $$\theta$$ 的统计证据。

    假设有两个不同的实验 $$E_1 = (X_1, \Theta, \{f_1(x_1\mid\theta)\})$$ 与 $$E_2 = (X_2, \Theta, \{f_2(x_2\mid\theta)\})$$，它们共享同一个未知参数 $$\theta \in \Theta$$。如果两个实验各自观测到的样本点 $$x_1^*$$ 与 $$x_2^*$$ 满足

    $$
    L(\theta \mid x_2^*) = C\,L(\theta \mid x_1^*) \qquad (\forall\,\theta \in \Theta),
    $$

    其中 $$C > 0$$ 为不依赖于 $$\theta$$ 的常数，那么两个实验提供的证据完全等价：

    $$
    \mathrm{Ev}(E_1, x_1^*) = \mathrm{Ev}(E_2, x_2^*).
    $$

</div>

<div class="supp" markdown="1">

**直觉　似然原则的深层含义与两条重要限定（P56–P57）**

-   <strong>条件化哲学（P56）</strong>：似然原则凸显了“条件化（conditionality）”思想——一旦数据 $$y$$ 已经真实发生，统计结论应当只依赖于这个<strong>实际观测到的 $$y$$</strong>，而不应当被那些“本来可能发生、但实际并未发生”的样本点概率所左右。
-   <strong>限定 1：必须是同一个参数 $$\theta$$（P57）</strong>：两个成比例的似然函数只有在对应<strong>同一个未知参数 $$\theta$$</strong>（或者一一对应再参数化的同一模型意义下）时，才具有等价证据的推论。
-   <strong>限定 2：实验信息 $$\ne$$ 全部信息（P57）</strong>：似然原则并没有说“关于 $$\theta$$ 的所有信息都只在 $$L(\theta)$$（或 $$\ell(\theta)$$）里”，它只断言“所有<strong>来自实验样本的信息</strong>都在似然函数里”。在完整的统计分析与决策中，除了样本证据外，完全可以（也常常必须）引入<strong>先验分布信息</strong>或<strong>损失函数</strong>等非实验因素。

</div>

<h3 id="L2-58" markdown="span">P58　停止规则悖论：二项实验 vs. 负二项实验</h3>

形式似然原则最震撼人心、也最引发频率学派与贝叶斯学派激烈碰撞的案例，就是下面的“停止规则无关性”（Example 6，P58）：

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 6：二项实验与负二项实验的似然等价性（P58）</h4>

两位统计学家分别用同一枚未知正面概率为 $$p \in (0,1)$$ 的硬币独立进行如下两个实验：

-   <strong>实验 $$E_1$$（二项实验）</strong>：事先规定抛硬币总次数 $$n = 20$$，记录正面朝上的次数 $$X_1 \sim \mathrm{Binomial}(20, p)$$，实际观测到 $$x_1 = 7$$（即 $$20$$ 次中出现 $$7$$ 次正面）。
-   <strong>实验 $$E_2$$（负二项实验）</strong>：事先规定一直抛到第 $$r = 7$$ 次正面出现时停止，记录在此之前出现反面的次数 $$X_2 \sim \mathrm{NegativeBinomial}(7, p)$$，实际观测到 $$x_2 = 13$$（即第 $$7$$ 次正面恰好发生在第 $$20$$ 次抛掷时）。

写出两个实验对应的似然函数，并说明根据形式似然原则应当如何下结论。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 1 步：写出两个实验的似然函数**

-   在实验 $$E_1$$ 中，$$X_1$$ 的 pmf 为 $$f_1(x_1\mid p) = \binom{20}{x_1} p^{x_1}(1-p)^{20-x_1}$$。代入观测值 $$x_1 = 7$$，得似然函数：

    $$
    L(p \mid x_1 = 7) = \binom{20}{7} p^7 (1-p)^{13}.
    $$

-   在实验 $$E_2$$ 中，第 $$20$$ 次抛掷是第 $$7$$ 次正面，前 $$19$$ 次抛掷中恰有 $$6$$ 次正面与 $$13$$ 次反面，故 $$X_2$$ 的 pmf 为 $$f_2(x_2\mid p) = \binom{7 + x_2 - 1}{7 - 1} p^7 (1-p)^{x_2}$$。代入观测值 $$x_2 = 13$$，得似然函数：

    $$
    L(p \mid x_2 = 13) = \binom{19}{6} p^7 (1-p)^{13}.
    $$

**第 2 步：比较似然函数并应用形式似然原则**

注意到两个似然函数对所有 $$p \in (0, 1)$$ 均严格成比例：

$$
L(p \mid x_1 = 7) = \frac{\binom{20}{7}}{\binom{19}{6}}\,L(p \mid x_2 = 13) = \frac{20}{7}\,L(p \mid x_2 = 13),
$$

比例常数 $$20/7$$ 完全不依赖于未知参数 $$p$$。因此，根据<strong>形式似然原则</strong>，无论是对 $$p$$ 做点估计还是假设检验，两个实验提供的证据完全相同：

$$
\mathrm{Ev}(E_1, x_1 = 7) = \mathrm{Ev}(E_2, x_2 = 13),
$$

即我们对 $$p$$ 应当做出完全一致的统计结论！

</details>

<div class="supp" markdown="1">

**直觉　停止规则（Stopping Rule）冲突：为什么经典 $$p$$ 值会违反似然原则？**

设想我们要检验原假设 $$H_0 : p = 0.5$$ 对备择假设 $$H_1 : p < 0.5$$：

-   无论是贝叶斯后验分布 $$\pi(p\mid x) \propto \pi(p)L(p\mid x)$$，还是最大似然估计 $$\hat{p}_{\mathrm{MLE}} = 7/20 = 0.35$$，乃至似然比检验统计量，在 $$E_1$$ 和 $$E_2$$ 中都<strong>一模一样</strong>——它们不依赖于实验者当初脑海里想的是“抛满 $$20$$ 次停”还是“抛够 $$7$$ 个正面停”（即满足<strong>停止规则无关性</strong>）。
-   反之，传统频率学派的 $$p$$ 值计算必须对样本空间中“比观测值更极端但实际没发生的样本”求和：在 $$E_1$$ 下单侧 $$p$$ 值为 $$\mathbb{P}_{0.5}(X_1 \le 7) = \sum_{k=0}^7 \binom{20}{k}0.5^{20} \approx 0.13159$$；而在 $$E_2$$ 下单侧 $$p$$ 值为 $$\mathbb{P}_{0.5}(X_2 \ge 13) = \sum_{k=13}^\infty \binom{6+k}{6}0.5^{7+k} \approx 0.08353$$！两者居然给出了不同的 $$p$$ 值——仅仅因为实验者的“停机念头”不同！这正是似然原则与经典频率学派采样分布思想最深刻的哲学分歧。

</div>

## 2.7 等变性原则与机器学习

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=34) · [本讲导学](/statistics/ch02-01.html) · [速查与勘误](/statistics/ch02-08.html) · [精选作业](/statistics/ch02-09.html)</p>

<p id="L2-m6" class="stats-module" markdown="span">模块 6　·　P59–75　·　Equivariance Principle &amp; Applications in Machine Learning</p>

本模块对应第 59 至 75 页（P59–P75），介绍三大数据降维原则中的最后一位成员——<strong>等变性原则（Equivariance Principle）</strong>。与充分性原则、似然原则追求“两个样本点给出完全相同的推断”不同，等变性原则允许当数据经过对称变换后，统计推断结果也随之做可预测的同步变换；在结尾（P72–P75），我们将看到这一经典数理统计思想如何在现代深度学习（如 CNN 平移等变性、几何与置换不变网络）中焕发强大的生命力。

<h3 id="L2-59" markdown="span">P59–61　等变性原则的两种支柱：度量等变性与形式不变性</h3>

我们先对比三大数据降维原则的共同结构与本质差异（P59）：

-   在<strong>充分性原则</strong>下，我们指定充分统计量 $$T(x)$$；在<strong>似然原则</strong>下，我们将 $$T(x)$$ 视作“与 $$L(\theta\mid x)$$ 成正比的所有似然函数构成的等价类”。这两大原则都规定：只要 $$T(x) = T(y)$$，那么观测到 $$x$$ 与 $$y$$ 时必须给出<strong>完全相同的推断</strong>。
-   而在<strong>等变性原则（Equivariance Principle）</strong>中，即使 $$x$$ 与 $$y$$ 通过某种尺度或对称变换联系起来（从而它们的推断未必相同），两者做出的推断之间也应当遵循一种<strong>确定的协变对应关系</strong>。

等变性原则建立在以下两大基石之上（P60–P61）：

<div id="c20" class="definition" markdown="1">

<h4 markdown="span">定义　度量等变性与形式不变性（P60–P61）</h4>

1.  <strong>第一类原则：度量等变性（Measurement Equivariance，P60）</strong>：统计推断的结果不应依赖于所选用的度量单位或测量尺度。

    <strong>直观实例</strong>：两位气象预测员都要预测明天的气温（且最终都要求用摄氏度 $$\mathrm{^\circ C}$$ 报告结果）。第一位预测员拿到的是以摄氏度记录的历史气温，第二位拿到的是以华氏度 $$\mathrm{^\circ F}$$ 记录的同一份历史数据。度量等变性要求：无论原始数据用 $$\mathrm{^\circ C}$$ 还是 $$\mathrm{^\circ F}$$ 录入，只要采用等价的统计规则并在输出端换算到统一单位，两人最终给出的摄氏度预测值必须完全一致。

2.  <strong>第二类原则：形式不变性（Formal Invariance，P61）</strong>：如果两个统计推断问题在数学模型上具有完全相同的形式结构——即具有相同的参数空间 $$\Omega$$、相同的分布族 $$\{f(x\mid\theta) : \theta \in \Omega\}$$、以及相同的允许推断行动集与误差代价结构（此处设推断空间即为 $$\Omega$$，即选取 $$\Omega$$ 中一个元素作为 $$\theta$$ 的点估计）——那么在两个问题中应当采用<strong>同一个推断规则</strong>（即估计量的函数形式相同）。

<strong>等变性原则的综合陈述（P61）</strong>：若尺度变换 $$Y = g(X)$$ 使得随机变量 $$Y$$ 的统计模型与原变量 $$X$$ 具有完全相同的形式结构，则合理的统计推断程序应当满足度量等变性。

</div>

<h3 id="L2-62" markdown="span">P62–64　经典范例：二项分布硬币翻转对称下的估计量压缩</h3>

下面看度量等变性与形式不变性如何强强联合，把一个看似毫无头绪的离散估计量空间直接压缩掉一半自由度（P62–P64）。

<div class="example" markdown="1">

<h4 markdown="span">例题　二项分布参数估计的等变性压缩（P62–P64）</h4>

设 $$X \sim \mathrm{Binomial}(n, p)$$（$$p \in [0, 1]$$），表示 $$n$$ 次独立试验中的“成功次数”。当观测到 $$X = x$$ 时，记我们用以估计 $$p$$ 的估计量为 $$T(x)$$。如果改用“失败次数” $$Y = n - X$$ 来记录数据，则 $$Y \sim \mathrm{Binomial}(n, q)$$，其中 $$q = 1 - p$$。当观测到 $$Y = y$$ 时，记用以估计其成功概率参数 $$q$$ 的估计量为 $$T^*(y)$$。

1.  结合度量等变性与形式不变性，推导估计量 $$T(\cdot)$$ 必须满足的方程；
2.  说明该方程实现了多少自由度的缩减，并检验 $$T_1(x)=\frac{x}{n}$$、$$T_2(x)=0.9\cdot\frac{x}{n}+0.1\cdot 0.5$$ 以及 $$T_3(x)=0.8\cdot\frac{x}{n}+0.2\cdot 1.0$$ 是否满足等变性。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 1 步：导出等变方程 (6.4.1)（P62–P63）**

-   <strong>度量等变性（P62）</strong>：观测到 $$x$$ 次成功，完全等价于观测到 $$y = n - x$$ 次失败。前者直接给出 $$p$$ 的估计值为 $$T(x)$$；后者先给出失败概率 $$q = 1 - p$$ 的估计值 $$T^*(y)$$，从而自然导出对原参数 $$p = 1 - q$$ 的估计值为 $$1 - T^*(y) = 1 - T^*(n - x)$$。仅仅把“数正面”改换为“数反面”只是一种计数方式的改变，度量等变性要求两者对 $$p$$ 的估计必须相等：

    $$
    T(x) = 1 - T^*(n - x).
    $$

-   <strong>形式不变性（P63）</strong>：注意到 $$X \sim \mathrm{Binomial}(n, \theta)$$ 与 $$Y \sim \mathrm{Binomial}(n, \theta')$$（$$\theta, \theta' \in [0,1]$$）拥有完全相同的参数空间 $$\Omega = [0,1]$$、完全相同的二项分布族和对称的点估计目标。因此形式不变性要求两套规则的函数本身必须一模一样：

    $$
    T(z) = T^*(z), \qquad z = 0, 1, \dots, n.
    $$

-   <strong>联立得到等变约束</strong>：将 $$T^* = T$$ 代入上式，得到所有等变估计量必须满足的对称方程：

    $$
    T(x) = 1 - T(n - x), \qquad x = 0, 1, \dots, n. \tag{6.4.1}
    $$

**第 2 步：数据/模型自由度降维与候选估计量检验（P64）**

-   <strong>自由度减半</strong>：原本任意构造一个估计量 $$T$$，必须逐一指定 $$n+1$$ 个数值 $$T(0), T(1), \dots, T(n)$$。一旦施加了等变条件 (6.4.1)，后半段取值完全由前半段对称决定，我们只需要指定

    $$
    T(0),\; T(1),\; \dots,\; T(\lfloor n/2 \rfloor)
    $$

    （其中 $$\lfloor n/2 \rfloor$$ 为不超过 $$n/2$$ 的最大整数；且当 $$n$$ 为偶数时，$$T(n/2) = 1 - T(n/2)$$ 甚至直接强制 $$T(n/2) = 1/2$$！）。这种把候选估计量集合缩减一半的约束效果，正是等变性原则实现“降维”的方式。

-   <strong>逐一检验三个估计量</strong>：

    1.  $$T_1(x) = x/n$$（MLE）：$$1 - T_1(n-x) = 1 - \frac{n-x}{n} = \frac{x}{n} = T_1(x)$$，<strong>是等变估计量</strong>；

    2.  $$T_2(x) = 0.9\cdot\frac{x}{n} + 0.1\cdot 0.5$$（向 $$0.5$$ 收缩的估计量）：

        $$
        1 - T_2(n-x) = 1 - 0.9\cdot\frac{n-x}{n} - 0.05 = 0.95 - 0.9 + 0.9\cdot\frac{x}{n} = 0.9\cdot\frac{x}{n} + 0.05 = T_2(x),
        $$

        <strong>是等变估计量</strong>（当先验怀疑 $$p$$ 靠近 $$0.5$$ 时非常合理）；

    3.  $$T_3(x) = 0.8\cdot\frac{x}{n} + 0.2\cdot 1.0$$（偏向 $$1.0$$ 的非对称收缩）：检验边界点 $$x = 0$$，有 $$T_3(0) = 0.2$$，而 $$1 - T_3(n - 0) = 1 - (0.8\cdot 1 + 0.2) = 0$$，显然 $$0.2 \ne 0$$，故 <strong>不是等变估计量</strong>。

</details>

<h3 id="L2-65" markdown="span">P65–71　变换群、分布族不变性与正态位置不变性</h3>

为了把等变性原则推广到任意连续变换（如平移、缩放、旋转），我们需要借助抽象代数中的<strong>变换群（Group of Transformations）</strong>语言（P65–P70，对应 Casella &amp; Berger 第 6.4 节）。

<div id="c21" class="definition" markdown="1">

<h4 markdown="span">定义　变换群与分布族不变性（Def. 6.4.2 &amp; Def. 6.4.4，P65–P67）</h4>

1.  <strong>变换群（Group of Transformations，Def. 6.4.2，P65）</strong>：设 $$\mathcal{G} = \{g : \mathcal{X} \to \mathcal{X}\}$$ 是样本空间 $$\mathcal{X}$$ 到自身的非空变换集合。称 $$\mathcal{G}$$ 为 $$\mathcal{X}$$ 上的一个<strong>变换群</strong>，如果满足：

    -   <strong>(1)</strong> <strong>逆元存在性（Inverse）</strong>：对每个 $$g \in \mathcal{G}$$，存在 $$g' \in \mathcal{G}$$ 使得 $$g'(g(x)) = x$$ 对所有 $$x \in \mathcal{X}$$ 成立；
    -   <strong>(2)</strong> <strong>复合封闭性（Composition）</strong>：对任意 $$g, g' \in \mathcal{G}$$，存在 $$g'' \in \mathcal{G}$$ 使得 $$g'(g(x)) = g''(x)$$ 对所有 $$x \in \mathcal{X}$$ 成立。

    由非空性与条件 (1)、(2) 可立即推出第 (3) 条性质——<strong>恒等变换存在性（Identity）</strong>：取任意 $$g\in\mathcal{G}$$ 及其逆元 $$g'\in\mathcal{G}$$，则复合映射 $$e(x) \triangleq g'(g(x)) = x$$ 必然也属于 $$\mathcal{G}$$。

2.  <strong>分布族的不变性（Invariant Model Family，Def. 6.4.4，P67）</strong>：设 $$\mathcal{F} = \{ f(x\mid\theta) : \theta \in \Omega \}$$ 为 $$X$$ 的概率密度或概率质量函数族，$$\mathcal{G}$$ 为样本空间 $$\mathcal{X}$$ 上的一个变换群。称分布族 $$\mathcal{F}$$ 在变换群 $$\mathcal{G}$$ 下是<strong>不变的（invariant）</strong>，如果对每一个参数 $$\theta \in \Omega$$ 以及每一个变换 $$g \in \mathcal{G}$$，都存在一个 $$\theta' \in \Omega$$，使得当 $$X \sim f(x\mid\theta)$$ 时，变换后的随机变量 $$Y = g(X)$$ 依然服从该分布族中的某个分布 $$f(y\mid\theta') \in \mathcal{F}$$。（在参数可识别情形下，$$\theta'$$ 由 $$\theta$$ 与 $$g$$ 唯一确定，常记作 $$\theta' = \bar{g}(\theta)$$。）

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　二项与正态位置群不变性（Ex. 6.4.5–6.4.6，P66–70）</h4>

1.  <strong>二项模型（P66、P68）</strong>：在硬币翻转对称例中，令 $$g_1(x) = n - x$$，$$g_2(x) = x$$，验证 $$\mathcal{G} = \{g_1, g_2\}$$ 成群，且二项分布族 $$\mathcal{F} = \{\mathrm{Binomial}(n,p) : 0 \le p \le 1\}$$ 在 $$\mathcal{G}$$ 下不变。

2.  <strong>正态位置族（Example 6.4.6，P69–P70）</strong>：设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中 $$\mu \in \mathbb{R}$$ 与 $$\sigma^2 > 0$$ 均未知。考虑全体平移变换族 $$\mathcal{G} = \{g_a : -\infty < a < \infty\}$$，定义为

    $$
    g_a(x_1, \dots, x_n) = (x_1 + a, \dots, x_n + a).
    $$

    证明 $$\mathcal{G}$$ 是变换群，验证正态位置–尺度模型族在 $$\mathcal{G}$$ 下不变，并写出估计 $$\mu$$ 时的等变估计量条件。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

1.  <strong>二项分布族验证（P66、P68）</strong>：注意到 $$g_1(g_1(x)) = n - (n-x) = x = g_2(x)$$，且 $$g_2 = e$$ 为恒等元，故 $$\mathcal{G} = \{g_1, g_2\}$$ 对逆元与复合封闭，构成二阶变换群。当 $$X \sim \mathrm{Binomial}(n, p)$$ 时，$$g_1(X) = n - X \sim \mathrm{Binomial}(n, 1-p)$$（对应新参数 $$p' = 1-p \in [0,1]$$），$$g_2(X) = X \sim \mathrm{Binomial}(n, p)$$（对应 $$p' = p \in [0,1]$$），故二项 pmf 族在 $$\mathcal{G}$$ 下不变。

2.  <strong>正态平移变换族验证（P69–P70 及补全）</strong>：

    -   <strong>验证条件 (i) 逆元</strong>：对任意 $$g = g_a \in \mathcal{G}$$，取 $$g' = g_{-a} \in \mathcal{G}$$，则

        $$
        g_{-a}\big(g_a(x_1, \dots, x_n)\big) = (x_1 + a - a, \dots, x_n + a - a) = (x_1, \dots, x_n),
        $$

        满足逆元条件。

    -   <strong>验证条件 (ii) 复合</strong>：对任意 $$g = g_{a_1},\; g' = g_{a_2} \in \mathcal{G}$$，取 $$g'' = g_{a_1+a_2} \in \mathcal{G}$$，则

        $$
        g_{a_2}\big(g_{a_1}(x_1, \dots, x_n)\big) = (x_1 + a_1 + a_2, \dots, x_n + a_1 + a_2) = g_{a_1+a_2}(x_1, \dots, x_n),
        $$

        满足复合封闭性。因此 $$\mathcal{G}$$ 构成样本空间 $$\mathbb{R}^n$$ 上的平移变换群。

    -   <strong>模型族不变性与位置等变估计量（补全）</strong>：若 $$X_i \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，则平移后各分量独立且 $$X_i + a \sim N(\mu + a, \sigma^2)$$，对应参数 $$\theta' = (\mu+a, \sigma^2) \in \mathbb{R} \times (0,\infty)$$ 仍在原参数空间 $$\Omega$$ 内，故正态分布族在 $$\mathcal{G}$$ 下不变。由此，估计位置参数 $$\mu$$ 的规则 $$T(x_1,\dots,x_n)$$ 应满足<strong>位置等变性（location equivariance）</strong>：

        $$
        T(x_1 + a, \dots, x_n + a) = T(x_1, \dots, x_n) + a, \qquad \forall\, a \in \mathbb{R}.
        $$

        （例如样本均值 $$\bar{X}$$ 与样本中位数均满足此条件；若固定 $$a = -x_n$$，任意位置等变估计量必具有 $$T(x_1,\dots,x_n) = x_n + T(x_1-x_n, \dots, x_{n-1}-x_n, 0)$$ 的结构，成功把 $$n$$ 元函数压缩为 $$n-1$$ 个差值的函数！）

至此，我们完成了三大古典数据降维原则的全景学习（P71）：无论是<strong>充分性原则</strong>、<strong>似然原则</strong>还是<strong>等变性原则</strong>，它们本质上都是在不同的样本点之间建立推断约束关系（相等关系或协变关系），以此来缩减允许的推断规则集合，从而化繁为简。

</details>

<h3 id="L2-72" markdown="span">P72–75　等变性原则在现代机器学习中的核心应用</h3>

经典统计学中关于“群变换与不变性”的严谨语言，如今已成为<strong>几何深度学习（Geometric Deep Learning）</strong>与结构化神经网络设计的核心支柱（P72–P75）。

<div id="c22" class="definition" markdown="1">

<h4 markdown="span">定义　机器学习中的等变性与不变性（P72）</h4>

设 $$x$$ 为输入数据，$$f$$ 为神经网络或预测模型，$$g$$ 为作用在输入空间上的变换，$$g'$$ 为输出空间中与之对应的可预测变换。

1.  <strong>等变性（Equivariance）</strong>：如果输入先经过变换 $$g$$ 再送入模型，等价于先过模型再在输出空间施加对应变换 $$g'$$，即满足交换等式：

    $$
    f\big(g(x)\big) = g'\big(f(x)\big).
    $$

2.  <strong>不变性（Invariance）</strong>：作为等变性的特例，当输出空间的对应变换 $$g' = \mathrm{id}$$ 为恒等映射时，输入经过变换后模型的输出完全保持不变，即

    $$
    f\big(g(x)\big) = f(x).
    $$

</div>

下面通过一组直观的交换图（P72–P75），展示机器学习中最具代表性的群对称架构：

![等变性原则在现代机器学习中的核心应用 · 图 4](fig/lecture-02-04.png){: width="1500" height="474" loading="lazy" decoding="async" }

结合原课件 P73–P75 的具体工程场景，这三类架构的统计与计算优势尤为清晰：

1.  <strong>几何变换不变性（P73）</strong>：在图像分类任务中，将一张猫咪照片做水平或垂直镜像反射（$$g = \mathrm{reflect}$$）后，图像中依然是一只猫，分类器的输出应当完全不变，即 $$f(\mathrm{reflect}(x)) = f(x) = \texttt{"cat"}$$。

2.  <strong>置换不变性（Permutation Invariance，P74）</strong>：在机场行李安检的危险品检测任务中，行李箱内物品（例如短裤、泰迪熊、刀具）的任意重新排列或集合置换（$$g = \mathrm{permute}$$）不改变危险品是否存在的事实，因此分类器必须对输入元素的顺序置换保持不变（如 DeepSets、PointNet 与自注意力网络中的集合编码）。

3.  <strong>卷积神经网络（CNN）的平移等变性（Translation Equivariance，P75）</strong>：在目标检测或图像分割中，如果把输入图像中的物体向右平移几个像素（$$g = \mathrm{Shift}_a$$），CNN 卷积层输出的激活特征图（activation maps）也会跟着精准平移相同的像素量（$$g' = \mathrm{Shift}_a$$），即 $$f(\mathrm{Shift}_a(x)) = \mathrm{Shift}_a(f(x))$$，表明网络能在新位置稳健地提取出完全相同的局部特征。

    <strong>三大核心工程红利（P75）</strong>：把先验已知的数据对称性直接嵌入网络结构（权重共享，如卷积核在全图滑动），能够（1）大幅减少可训练参数量（自由度降维！），（2）显著提升样本利用效率（无需靠海量数据增强去死记硬背每个位置的同一特征），并（3）赋予模型强大的分布外泛化能力。

## 2.8 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-02.pdf#page=40) · [本讲导学](/statistics/ch02-01.html) · [精选作业](/statistics/ch02-09.html)</p>

<h3 id="L2-summary" markdown="span">全讲速查</h3>

**Lecture 2：Principles of Data Reduction 期末核心速查表**

<h4 markdown="span">速查　一、充分性、极小充分性、完备性与 Basu 定理（M1–M4）</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>充分统计量与比值定理</strong> | $$X \mid T(X)=t$$ 的条件分布不含 $$\theta$$；等价于划分 $$\{A_t=\{x:T(x)=t\}\}$$ 充分，或对一切 $$x$$，比值 $$p(x\mid\theta)/q(T(x)\mid\theta)$$ 不依赖 $$\theta$$。 |
| <strong>因子分解定理</strong> | $$T(X)$$ 充分 $$\iff p(x\mid\theta) = h(x)\,g(T(x)\mid\theta)$$（$$h\ge 0$$ 不含 $$\theta$$，$$g\ge 0$$ 只通过 $$T(x)$$ 依赖 $$x$$）。参数依赖支撑集须拆进 $$g$$！ |
| <strong>极小充分统计量（MSS）</strong> | 最粗充分划分（对任意充分 $$U$$，均有 $$T=g(U)$$）。MSS 至多差一一双射，但极小充分划分唯一。 |
| <strong>Lehmann–Scheffé 判定</strong> | $$p(y;\theta) = c(x,y)p(x;\theta)$$（$$c(x,y)>0$$ 不含 $$\theta$$，$$\forall\theta$$）$$\iff T(y)=T(x)$$，则 $$T(X)$$ 为 MSS（$$\Longleftarrow$$ 证充分，$$\Longrightarrow$$ 证极小）。 |
| <strong>辅助统计量与完备性</strong> | 辅助统计量 $$S(X)$$：分布不含 $$\theta$$。完备统计量 $$T$$：$$\mathbb{E}_\theta[g(T)]=0\;(\forall\theta) \implies \mathbb{P}_\theta(g(T)=0)=1\;(\forall\theta)$$。 |
| <strong>Basu 定理及推论</strong> | 完备充分统计量 $$T(X)$$ 必独立于任意辅助统计量 $$S(X)$$；若 MSS 存在，则任何完备充分统计量必为 MSS（反之不真，如 $$\mathrm{Uniform}(\theta,\theta+1)$$ 中 $$(X_{(1)},X_{(n)})$$）。 |
| <strong>指数族与开集条件</strong> | $$f(x\mid\theta)=h(x)c(\theta)\exp(\sum_{j=1}^k w_j(\theta)t_j(x))$$，自然充分统计量 $$\boldsymbol{T}=(\sum_{i=1}^n t_1(X_i),\dots,\sum_{i=1}^n t_k(X_i))$$；若像集 $$\{(w_1(\theta),\dots,w_k(\theta)):\theta\in\Omega\}$$ 在 $$\mathbb{R}^k$$ 中包含开集（开球），则 $$\boldsymbol{T}$$ 完备且 MSS。 |

<h4 markdown="span">速查　二、似然原则、等变性原则与现代机器学习应用（M5–M6）</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>似然函数与等价类</strong> | $$L(\theta\mid x^n) = p(x^n;\theta)$$（$$\theta\in\Theta$$），$$\ell(\theta)=\log L(\theta)$$；$$L(\theta)$$ 是 $$\theta$$ 的函数（非密度，积分不必为 $$1$$），仅定义到正比例常数倍等价类。 |
| <strong>形式似然原则</strong> | 同一参数 $$\theta$$ 的两实验 $$E_1, E_2$$ 若满足 $$L(\theta\mid x_2^*) = C\,L(\theta\mid x_1^*)$$（$$C>0$$ 不含 $$\theta$$），则证据完全相同 $$\mathrm{Ev}(E_1,x_1^*)=\mathrm{Ev}(E_2,x_2^*)$$。 |
| <strong>停止规则无关性</strong> | 二项（$$20$$ 次中 $$7$$ 正面）与负二项（第 $$20$$ 次出现第 $$7$$ 正面）似然成比例 $$\binom{20}{7}/\binom{19}{6}$$，似然原则要求同结论，但频率派 $$p$$ 值不同。 |
| <strong>等变性原则与变换群</strong> | 度量等变性（结果不随单位变化）+ 形式不变性（同结构模型用同规则）。变换群 $$\mathcal{G}$$ 满足逆元与复合封闭；模型族不变性：$$\forall \theta\in\Omega,g\in\mathcal{G},\;\exists\theta'\in\Omega$$ 使 $$g(X)\sim f(\cdot\mid\theta')$$。 |
| <strong>两大经典等变结构</strong> | 二项对称群 $$\{x, n-x\} \implies T(x)=1-T(n-x)$$（自由度减半）；正态平移群 $$g_a(x)=x+a \implies T(x+a)=T(x)+a$$（位置等变）。 |
| <strong>ML 等变与不变网络</strong> | 等变性 $$f(g(x)) = g'(f(x))$$；不变性（$$g'=\mathrm{id}$$）$$f(g(x))=f(x)$$。典型代表：图像反射不变、集合置换不变（DeepSets）、CNN 平移等变（参数共享、高样本效率）。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>写全示性函数是参数依赖支撑集问题的生死线</strong>：遇到 $$\mathrm{Uniform}\{1,\dots,\theta\}$$、$$\mathrm{Uniform}(0,\theta)$$、$$\mathrm{Uniform}(\theta,\theta+1)$$ 或平移指数分布 $$\mathrm{Exp}(\theta, 1)$$ 时，务必先写出 $$\mathbf{1}(\cdot)$$ 再改写为 $$\min_i x_i$$ 与 $$\max_i x_i$$ 对 $$\theta$$ 的不等式；应用 Lehmann–Scheffé 比值定理时也要先核对正支撑集 $$\{ \theta : p(x;\theta)>0 \}$$ 是否完全重合！
-   <strong>“极小充分 $$\ne$$ 完备”与“参数维数 $$\ne$$ MSS 维数”</strong>：$$\mathrm{Uniform}(\theta,\theta+1)$$ 是一维参数模型，但极小充分统计量 $$(X_{(1)}, X_{(n)})$$ 是二维的；因其中包含非退化辅助统计量 $$R=X_{(n)}-X_{(1)}$$，它<strong>不完备</strong>（但 $$\mathrm{Uniform}(0,\theta)$$ 的 $$\max_i X_i$$ 既极小充分又完备）。
-   <strong>核对指数族 OSC 时盯紧自然参数 $$w(\theta)$$，而非原始参数 $$\theta$$</strong>：对于曲指数族（如 $$N(\theta,\theta^2)$$），即使 $$\theta\in(0,\infty)$$ 包含一维开集，$$(w_1,w_2)=(\frac{1}{\theta}, -\frac{1}{2\theta^2})$$ 在 $$\mathbb{R}^2$$ 中只是一条一维曲线、不含二维开球，故自然充分统计量不完备。
-   <strong>Basu 定理证明独立性的标准四步套路</strong>：（1）锁定固定辅助参数，仅留目标参数 $$\theta$$；（2）用因子分解或指数族 OSC 证 $$T$$ 完备充分；（3）利用“分布不含 $$\theta$$”证 $$S$$ 为辅助统计量（常见法宝：位置族差值/方差、尺度族比值）；（4）调用 Basu 定理直接得出 $$T \perp S$$。
-   <strong>三大数据降维原则一句话区分</strong>：充分性“按同统计量合并样本点”；似然原则“按比例似然函数等价类合并跨实验证据”；等变性原则“按变换群对称性强制推断随数据协变”。

<h3 id="L2-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-02.pdf#page=42)

**附录：原课件（Lecture 2）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述，并补全了课堂省略或截断的证明。为便于需要核对原始课程 Slides（Lecture 2）的读者查阅，现将原课件中的公式、符号、语法及排版错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 2，P1–P75）逐页勘误清单</h4>

-   <strong>P2（集合记号与密度条件省略）</strong>：实数平面误排为花体 $$\mathcal{R}^2$$（正文统一写作 $$\mathbb{R}^2$$），且第一个非参数光滑密度族未写出 $$p\ge 0$$ 与 $$\int p(x)\,dx = 1$$ 的基本条件。
-   <strong>P3（拼写与单复数）</strong>：“experimente” 应为 experimenter；“into set $$A_t$$” 应为 sets $$A_t$$。
-   <strong>P4（样本方差漏写求和号）</strong>：第 3 条样本方差公式误写为 $$S^2 = \frac{1}{n-1}(X_i - \bar{X})^2$$，漏写求和符号 $$\sum_{i=1}^n$$。正文已补全为 $$S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$$。
-   <strong>P5（术语命名不一致）</strong>：第三条原理写作 “The Equivalence Principle”，而 P65、P71–P72 与教材统一称为 Equivariance Principle（等变性原则）。
-   <strong>P6、P9、P10、P18、P20、P32、P40、P41、P49（英文拼写与单复数疏漏）</strong>：多处出现 “a sufficient statistics”、“In the other word”（应为 In other words）以及 “contant”（漏写字母 s，应为 constant）。
-   <strong>P8（过渡句不完整）</strong>：末段写为 “Now, if $$T(x)=t$$, then we”，遗漏谓语动词。
-   <strong>P9（求和上限遗漏）</strong>：第二个充分统计量写为 $$T = (\sum_{i=1} X_i, X_4)$$，漏写求和上限 $$n$$。
-   <strong>P10（概率符号混用）</strong>：定理首句把联合密度写作 $$P(x\mid\theta)$$，后文比值又写作 $$p(x\mid\theta)/q(T(x)\mid\theta)$$；证明仅展开了离散情形，未补充连续情形正则条件分布说明。
-   <strong>P12（密度误写为概率及示性条件遗漏）</strong>：连续分布次序统计量联合密度误写为点概率记号 $$P(X_{(1)}=x_{(1)},\dots,X_{(n)}=x_{(n)}) = n!\prod_{i=1}^n f(x_i) = n!f(x)$$，且未标明排序约束 $$\mathbf{1}(x_{(1)}\le\cdots\le x_{(n)})$$；末句 “this it not much” 应为 “this is not much”。
-   <strong>P13（例题编号重复与列标题笔误）</strong>：本页仍标为 “Example 2.”，与 P12 的 “Example 2” 重复；表头第一列误标为 $$x^n$$（本例为三维向量 $$x=(x_1,x_2,x_3)$$）。
-   <strong>P14（下标缺失）</strong>：条件分布记为 $$f(x \mid X \in B)$$，漏写划分块下标 $$i$$。
-   <strong>P17（条件方向与变量记号疏漏）</strong>：因子分解定理仅写出充分方向 “if”（实际为充要条件 “if and only if”），且式 (6.2.3) 写作 $$g(t\mid\theta)$$ 而未注明 $$t = T(x)$$（原课件亦在旁作红笔批注）。
-   <strong>P20（支撑集重印与遗漏）</strong>：离散正整数约束误印为 “$$x_i \in\in \{1, \dots, \}$$”（重印 $$\in$$ 且漏写 $$\infty$$）；$$\max_i X_i$$ 排成斜体；$$g(t\mid\theta)=\theta^{-n}$$ 未注明下界 $$t \ge 1$$。
-   <strong>P26（语法疏漏）</strong>：“does not depends $$\theta$$” 应为 “does not depend on $$\theta$$”。
-   <strong>P28（函数漏写参数 $$\theta$$）</strong>：推导等式 $$p(x;\theta) = p(x_{T(x)};\theta)h(x) = g(T(x))h(x)$$ 中，$$g(T(x))$$ 漏写参数 $$\theta$$（应为 $$g(T(x);\theta)$$，原课件亦有红笔标注）。
-   <strong>P29（句子重复与漏词）</strong>：首句 “is a minimal” 漏写 statistic；“assumption ... imply” 应为 implies；结论句 “Thus, $$T(x)$$ is a function of $$T'(x)$$.” 重复出现两次。
-   <strong>P31–P32（排版与支撑边界严谨性）</strong>：负无穷符号 `-` 排为连字符；$$\min_i, \max_i$$ 排为斜体；P32 重复词 “if and and only if”；正文已补充使用共同正支撑与乘积形式 $$p(x;\theta)=c(x,y)p(y;\theta)$$ 避免 $$0/0$$ 歧义。
-   <strong>P37（积分结果漏乘区间长度 $$(1-r)$$）</strong>：计算极差 $$R$$ 的边缘密度时，原课件写为 $$\int_{\theta+(r/2)}^{\theta+1-(r/2)} n(n-1)r^{n-2}\,dm = n(n-1)r^{n-2}$$，<strong>漏写了积分区间长度因子 $$(1-r)$$</strong>。正文已修正为 $$\mathrm{Beta}(n-1, 2)$$ 密度 $$n(n-1)r^{n-2}(1-r)$$，并补全变量替换的 Jacobian 行列式推导。
-   <strong>P40（随机变量主语误植）</strong>：首句将 $$f(t\mid\theta)$$ 称为 $$X=(X_1,\dots,X_n)$$ 的分布族（实为统计量 $$T(X)$$ 的分布族）；第二条首句漏写句号。
-   <strong>P41（反例概率等式错误）</strong>：对于正态样本 $$X_1, X_2 \overset{\mathrm{i.i.d.}}{\sim} N(\theta,1)$$ 与 $$g(X)=X_1-X_2$$，原课件误写为 $$P(g(X)=0) = P(X_1-X_2=0) \ne 0$$。事实上因 $$X_1-X_2$$ 连续，该概率恒为 $$0$$，真正破坏完备性的是 $$P(g(X)=0) = 0 \ne 1$$。正文已修正。
-   <strong>P45（标点错位）</strong>：“is a sufficient statistic. and the pdf...” 句号误置。
-   <strong>P49（求和变量笔误）</strong>：期望和式误将 $$g(t)$$ 写为 $$g(T)$$：$$\sum_{t\in\mathcal{T}} g(T) P_\theta(T(X)=t)=0$$。
-   <strong>P50–P51（求和上限错误与集合记号错用）</strong>：P50 联合密度 $$[c(\theta)]^n$$ 混写于连乘号内，且自然充分统计量向量末项（第 $$k$$ 项）求和上限误印为 $$k$$（$$\sum_{i=1}^k t_k(X_i)$$，应为 $$\sum_{i=1}^n t_k(X_i)$$）；P51 像集参数域误写为 $$\theta \in R^k$$（应为 $$\theta \in \Omega$$），且子集关系误写为 $$A \in R^k$$（应为 $$A \subset \mathbb{R}^k$$）。
-   <strong>P52–P53（映射定义域缺失）</strong>：P52 似然函数定义漏写定义域 $$\Theta$$（误排为 $$L : \to [0,\infty)$$）；P53 对数符号 `log` 未用正体 `\log`。
-   <strong>P55（下标笔误）</strong>：第二个实验密度族 $$\{f_2(x_1\mid\theta)\}$$ 中样本下标误印为 $$x_1$$（应为 $$x_2$$）。
-   <strong>P59（逻辑连词误用）</strong>：“whether $$x$$ and $$y$$ is observed” 应为 “whether $$x$$ or $$y$$ is observed”。
-   <strong>P62–P64（估计量定义自相矛盾与标题拼写错误）</strong>：P62 先定义 $$T^*(y)$$ 为观测到失败次数 $$Y=y$$ 时对 $$p$$ 的估计量，随后又写 $$1-T^*(y)$$ 也是对 $$p$$ 的估计量，导致 P63 出现疑问（$$T^*(y)$$ 实为对失败概率 $$q=1-p$$ 的估计量）；P63、P64、P66 标题误将 “continued” 写为 “continuous”；P64 “shrinkes” 应为 shrinks。
-   <strong>P65–P66（英文拼写与标点）</strong>：P65 “Identify/identify” 应为 Identity/identity，“transformation use” 应为 used；P66 “involved. so thar” 应为 involved, so that。
-   <strong>P67（字体损坏且定义截断）</strong>：Definition 6.4.4 公式字体损坏为 $$\mathcal{F} = \{\{(\text{§}\mid\theta) : \theta \in \otimes\}$$（实为 $$\{f(x\mid\theta):\theta\in\Omega\}$$），且最末一句 “Then, $$\mathcal{F}$$ is invariant under the group $$\mathcal{G}$$ if for every $$\theta \in \Omega$$” 被截断，缺失后半句条件。正文已完整修复并补全。
-   <strong>P69–P70（整页重复及拼写错误）</strong>：P69 与 P70 内容几乎完全重复（P69 标题缺失右括号，P70 补回括号但正文误印 “$$\mu\text{ ad }\sigma^2$$”，两页均将 “satisfies” 误拼为 “satisifes”），且均未补写正态分布族不变性的验证。正文已合并两页并补全完整推导。
-   <strong>P71（语法错误）</strong>：“must made” 应为 must be made；“in order to simplifying” 应为 in order to simplify。

## 2.9 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch02-01.html) · [速查与勘误](/statistics/ch02-08.html)</p>

<h3 id="hw2q1" markdown="span">HW2 第 1 题　位置与尺度参数的充分统计量</h3>

设 $$X_1,\ldots,X_n$$ 为来自下列密度的随机样本：

$$
f(x\mid\mu,\sigma)=\frac1\sigma e^{-(x-\mu)/\sigma},
\qquad \mu<x<\infty,\quad \mu\in\mathbb R,\ \sigma>0.
$$

求关于 $$(\mu,\sigma)$$ 的一个二维充分统计量。

<details class="hint" markdown="1">
<summary>查看提示</summary>

把所有样本同时满足的支撑条件写成一个不等式。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

记 $$M=X_{(1)}=\min_iX_i$$，$$A=\sum_{i=1}^nX_i$$。联合密度为

$$
f_{\mu,\sigma}(\boldsymbol x)
=\sigma^{-n}\exp\!\left\{-\frac{\sum_i x_i-n\mu}{\sigma}\right\}
\mathbf{1}\{\mu<x_{(1)}\}.
$$

> **[因子分解（第 2 讲 P16–17）](/statistics/ch02-03.html#c11)**
>
> 同一勒贝格测度下，所有含 $$\mu,\sigma$$ 的因子只要知道最小值与总和就能算出。漏掉指标函数会把最小值丢掉。

样本对参数的影响仅通过 $$x_{(1)}$$ 和 $$\sum_i x_i$$ 表现。由因子分解定理，

$$
\boxed{T(\boldsymbol X)=\left(X_{(1)},\sum_{i=1}^nX_i\right)}
$$

是 $$(\mu,\sigma)$$ 的充分统计量。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 2 讲 P16–17](/statistics/ch02-03.html#L2-16) [第 2 讲 P20–21](/statistics/ch02-03.html#L2-20)</p>

<h3 id="hw3q2" markdown="span">HW3 第 2 题　均值与方差关联的正态模型</h3>

以下各小题中，$$X_1,\ldots,X_n$$ 独立同分布，$$N(m,v)$$ 的第二个参数表示方差。证明：

<ol type="a" markdown="1">
<li markdown="1">

若 $$X_i\sim N(\mu,\mu)$$，$$\mu>0$$，则 $$\bigl(\sum_iX_i,\sum_iX_i^2\bigr)$$ 充分但不是最小充分统计量。

</li>
<li markdown="1">

在 (a) 的模型中，$$\sum_iX_i^2$$ 是最小充分统计量。

</li>
<li markdown="1">

若 $$X_i\sim N(\mu,\mu^2)$$，$$\mu\ne0$$，则 $$\bigl(\sum_iX_i,\sum_iX_i^2\bigr)$$ 是最小充分统计量。

</li>
<li markdown="1">

若 $$X_i\sim N(\mu,\sigma^2)$$，$$\mu\in\mathbb R$$、$$\sigma^2>0$$ 均未知， 则 $$\bigl(\sum_iX_i,\sum_iX_i^2\bigr)$$ 是 $$(\mu,\sigma^2)$$ 的最小充分统计量。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

对两组样本取对数似然之差，检查哪些系数必须同时为零。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

记 $$A(x)=\sum_i x_i$$，$$B(x)=\sum_i x_i^2$$， $$\Delta A=A(x)-A(y)$$，$$\Delta B=B(x)-B(y)$$。 各模型的密度在 $$\mathbb R^n$$ 上严格为正，可用似然比判别最小充分性。

> **[极小充分性（第 2 讲 P26–29）](/statistics/ch02-04.html#c13)**
>
> 这些正态密度都处处为正。要证明极小充分，须验证比值与参数无关和统计量取值相同互相推出。

**(a、b)**

当 $$X_i\sim N(\mu,\mu)$$ 时，

$$
f_\mu(x)=(2\pi)^{-n/2}e^{A(x)}\mu^{-n/2}
\exp\!\left\{-\frac{B(x)}{2\mu}-\frac{n\mu}{2}\right\}.
$$

由因子分解定理，$$B$$ 充分，因而 $$(A,B)$$ 也充分。又有

$$
\log\frac{f_\mu(x)}{f_\mu(y)}=\Delta A-\frac{\Delta B}{2\mu}.
$$

该式与 $$\mu$$ 无关当且仅当 $$\Delta B=0$$，所以 $$B$$ 最小充分。

若 $$(A,B)$$ 也最小充分，则 $$A=r(B)$$ 几乎处处成立。 固定 $$\mu=1$$，由于密度处处为正，该等式也在 Lebesgue 意义下几乎处处成立。 将 $$x$$ 换成 $$-x$$，得到 $$-A(x)=r(B(x))=A(x)$$ 几乎处处， 这将迫使 $$A(x)=0$$ 几乎处处，与 $$\{x:\sum_i x_i=0\}$$ 是零测集矛盾。 因此 $$(A,B)$$ 不是最小充分统计量。

> **[充分与极小充分（第 2 讲 P16–17）](/statistics/ch02-03.html#c11)**
>
> 第一种模型中，$$\sum x_i$$ 只出现在与参数无关的因子中。多报一个量仍然充分，但会区分一些本来可以合并的样本。

**(c)**

当 $$X_i\sim N(\mu,\mu^2)$$ 时，

$$
f_\mu(x)=(2\pi)^{-n/2}\vert\mu\vert^{-n}
\exp\!\left\{-\frac{B(x)}{2\mu^2}+\frac{A(x)}\mu-\frac n2\right\}.
$$

因子分解定理给出 $$(A,B)$$ 的充分性，并且

$$
\log\frac{f_\mu(x)}{f_\mu(y)}
=-\frac{\Delta B}{2\mu^2}+\frac{\Delta A}\mu.
$$

令 $$t=1/\mu$$。多项式 $$-\Delta B\,t^2/2+\Delta A\,t$$ 在 $$t\ne0$$ 上为常数，当且仅当 $$\Delta A=\Delta B=0$$，故 $$(A,B)$$ 最小充分。

**(d)**

一般正态模型中，联合密度通过 $$(A,B)$$ 因子分解，且

$$
\log\frac{f_{\mu,\sigma^2}(x)}{f_{\mu,\sigma^2}(y)}
=-\frac{\Delta B}{2\sigma^2}+\frac{\mu\Delta A}{\sigma^2}.
$$

若该式不依赖 $$(\mu,\sigma^2)$$，先固定 $$\sigma^2$$ 改变 $$\mu$$，得 $$\Delta A=0$$； 再改变 $$\sigma^2$$，得 $$\Delta B=0$$。反向结论显然，故 $$(A,B)$$ 最小充分。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 2 讲 P26–29](/statistics/ch02-04.html#L2-26) [第 2 讲 P22–25](/statistics/ch02-04.html#L2-22)</p>

<h3 id="hw4q2" markdown="span">HW4 第 2 题　完备充分统计量与独立性</h3>

设 $$n\ge2$$，$$X_1,\ldots,X_n$$ 为来自密度

$$
f(x\mid\mu)=e^{-(x-\mu)}\mathbf{1}\{x>\mu\},\qquad \mu\in\mathbb R
$$

的随机样本，$$S^2=(n-1)^{-1}\sum_i(X_i-\bar X)^2$$。

<ol type="a" markdown="1">
<li markdown="1">

证明 $$X_{(1)}=\min_iX_i$$ 是完全充分统计量。

</li>
<li markdown="1">

用 Basu 定理证明 $$X_{(1)}$$ 与 $$S^2$$ 独立。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

把独立性拆成两个问题，最小值是否完备充分，样本方差的分布是否随位置移动？

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**(a)**

记 $$M=X_{(1)}$$。联合密度为

$$
f_\mu(x)=e^{-\sum_i x_i}e^{n\mu}\mathbf{1}\{\mu<x_{(1)}\},
$$

> **[先证充分（第 2 讲 P16–17）](/statistics/ch02-03.html#c11)**
>
> 可提出 $$h(x)=e^{-\sum x_i}$$，余下的参数相关部分只通过 $$M$$ 依赖样本。

由因子分解定理，$$M$$ 充分。对于 $$t>\mu$$，

$$
P_\mu(M>t)=e^{-n(t-\mu)},\qquad
f_M(t\mid\mu)=ne^{-n(t-\mu)}\mathbf{1}\{t>\mu\}.
$$

设 $$\mathbb{E}_\mu\vert g(M)\vert<\infty$$ 且对所有 $$\mu$$ 都有 $$\mathbb{E}_\mu g(M)=0$$，则

$$
\int_\mu^\infty g(t)e^{-nt}\,dt=0\qquad(\mu\in\mathbb R).
$$

> **[再证完备（第 2 讲 P39–41）](/statistics/ch02-05.html#c15)**
>
> 起点是对每个 $$\mu$$ 的期望恒为零。把它变成变下限积分后，才可推出被积函数几乎处处为零。

左侧关于 $$\mu$$ 局部绝对连续，求导得 $$-g(\mu)e^{-n\mu}=0$$ 对几乎所有 $$\mu$$ 成立。 因此 $$g(t)=0$$ 对 Lebesgue 几乎所有 $$t$$ 成立。 由于 $$M$$ 有密度，$$P_\mu(g(M)=0)=1$$ 对所有 $$\mu$$ 成立，故 $$M$$ 完全。

**(b)**

写成 $$X_i=\mu+Y_i$$，其中 $$Y_i$$ 独立同分布于速率为 $$1$$ 的指数分布。 于是

$$
S^2=\frac1{n-1}\sum_i(Y_i-\bar Y)^2,
$$

其分布与 $$\mu$$ 无关，因而 $$S^2$$ 是辅助统计量。

> **[Basu 定理（第 2 讲 P47–49）](/statistics/ch02-05.html#c16)**
>
> 前一问给出 $$M$$ 完备且充分。减去样本均值后位置 $$\mu$$ 被抵消，故 $$S^2$$ 是辅助统计量，两项条件都已验证。

由 Basu 定理，完全充分统计量 $$M$$ 与辅助统计量 $$S^2$$ 独立，即

$$
\boxed{X_{(1)}\ \perp\!\!\!\perp\ S^2.}
$$

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 2 讲 P47–49](/statistics/ch02-05.html#L2-47) [第 2 讲 P39–41](/statistics/ch02-05.html#L2-39) [第 2 讲 P16–17](/statistics/ch02-03.html#L2-16)</p>

<h3 id="L2-more" markdown="span">其他讲次的关联作业</h3>

-   [HW4 第 6 题　平移指数分布的边界 MLE](/statistics/ch03-10.html#hw4q6)
-   [HW6 第 7 题　条件期望构造 UMVUE](/statistics/ch03-10.html#hw6q7)
