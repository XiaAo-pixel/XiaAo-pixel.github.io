---
layout: note
kind: note
title: "第三章　点估计"
course: statistics
order: 3
date: 2027-01-01
---

## 3.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=4) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<h3 id="L3-1" markdown="span">P1　点估计（Point Estimation）</h3>

**导言：从构造点估计量到有限样本最优与大样本渐近理论**

<p class="muted" markdown="span">Lecture 3 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 3: Estimation Methods（参数点估计方法与理论）</strong>。

在前面的统计学习中，我们认识了随机样本、充分统计量与完备统计量。从今天这讲开始，我们正式进入统计推断的核心任务：<strong>如何根据观测到的样本 $$X_1,\dots,X_n$$，构造一个“靠谱”的计算规则去猜测未知参数 $$\theta$$（或参数函数 $$\tau(\theta)$$），并从有限样本与大样本两个维度评价它的好坏？</strong>

全讲 105 页逻辑严密、层层递进，可以分为三条主线：

-   <strong>第一条主线：怎么构造估计量？（M1–M3，P2–P40）</strong> 我们先学直观的<strong>矩估计（MOM）</strong>，再深入统计学中最核心的<strong>极大似然估计（MLE）</strong>——不仅会算内部驻点，更要警惕边界极值、参数限制、离散整数最大化、数值平缓引发的稳定性危机，并掌握 MLE 的<strong>同变性（equivariance）</strong>与多维正态全局极大值验证方法。
-   <strong>第二条主线：有限样本下谁是最好的？（M4–M5，P41–P77）</strong> 通过<strong>均方误差（MSE）</strong>把估计误差拆成方差与偏差平方；在无偏估计量族中，一方面用 <strong>Cramér–Rao 不等式</strong>刻画方差的“物理下限”与可达条件，另一方面借助<strong>[充分性（Rao–Blackwell）](/statistics/ch02-02.html#c8)</strong>与<strong>完备性（Lehmann–Scheffé）</strong>一步锁定<strong>一致最小方差无偏估计量（UMVUE）</strong>。
-   <strong>第三条主线：样本量很大时 MLE 凭什么称王？（M6–M7，P78–P105）</strong> 在正则条件下，用 KL 散度与一致大数定律证明 MLE 的<strong>相合性（consistency）</strong>，再用得分函数泰勒展开证明<strong>渐近正态性</strong>与<strong>渐近有效性</strong>；同时借 Neyman–Scott 悖论和正态–柯西混合模型探讨效率（ARE）与<strong>稳健性（robustness）</strong>。

下面这张全景知识地图帮你一眼串联起全讲 105 页、7 大模块的逻辑脉络：

![点估计知识结构图 · 图 1](fig/lecture-03-01.png){: width="1501" height="1042" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与阅读提醒**

本讲融合了 Casella &amp; Berger《<em>Statistical Inference</em>》与 Larry Wasserman《<em>All of Statistics</em>》两本教材的风格，阅读时请注意以下记号对应：

1.  <strong>未知参数与参数真值</strong>：前五模块中总体分布参数常统一记为 $$\theta$$（在具体分布中也用 $$\mu,\sigma^2,k,p$$ 等）；第六、七模块讨论大样本极限时，严格区分任意候选参数 $$\theta\in\Omega$$ 与生成数据的<strong>真实参数值 $$\theta_0$$</strong>。
2.  <strong>参数空间 $$\Omega$$ 与开邻域 $$\omega$$</strong>：全参数空间记为 $$\Omega$$（或 $$\Theta$$）；在 P79 正则条件 (A3) 中，用小写 $$\omega \subset \Omega$$ 表示包含真值 $$\theta_0$$ 作为内点的一个开子集。
3.  <strong>似然函数与对数似然函数</strong>：似然函数记为 $$L(\theta \mid x) = \prod_{i=1}^n f(x_i \mid \theta)$$（或 $$p(x_i;\theta)$$），对数似然函数统一记为 $$\ell(\theta \mid x) = \log L(\theta \mid x)$$（原课件部分页写作斜体 $$l(\theta\mid x)$$），其中 $$\log$$ 一律指自然对数 $$\ln$$。
4.  <strong>单样本与全样本 Fisher 信息</strong>：为避免混淆，本讲义约定用 $$I_1(\theta)$$ 或 $$I(\theta)$$ 表示<strong>单次观测</strong>的 Fisher 信息（或信息矩阵），用 $$I_n(\theta) = nI(\theta)$$ 表示 i.i.d. 全样本 $$(X_1,\dots,X_n)$$ 的总 Fisher 信息（M4 中 $$I(\theta)$$ 有时直接对应联合分布，我们在相应公式中会显式写明维度与 $$n$$）。
5.  <strong>例题编号说明</strong>：原课件 P6 与 P12 均出现了“Example 2”，而 P35、P71、P75、P76 则直接沿用了 Casella &amp; Berger 教材的章节编号（Example 7.2.11 等）。本讲义完整保留所有原编号并在标题中注明分布内容以防混淆。

</div>

<h3 id="L3-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 105 页（<strong>P1–P105</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   <strong>七大核心模块</strong>：全讲梳理为 <strong>7 大核心模块</strong> + <strong>导言路线图</strong> + <strong>期末速查表</strong>，完整覆盖<strong>矩估计（MOM）</strong>（M1）、<strong>极大似然估计（MLE）的求解、边界与数值稳定性</strong>（M2）、<strong>MLE 同变性与双参数正态全局极大值双证</strong>（M3）、<strong>Cramér–Rao 不等式与下界可达性</strong>（M4）、<strong>MSE 分解、Rao–Blackwell 与 Lehmann–Scheffé UMVUE 理论</strong>（M5）、<strong>MLE 一致性理论与 Neyman–Scott 反例</strong>（M6）以及<strong>MLE 渐近正态性、渐近效率（ARE）与稳健性</strong>（M7）。
-   <strong>黑板推导与作业补全</strong>：每道例题的原始设定置于琥珀色题干框内，解答在框外分步展开；完整补齐课堂“见黑板”或留作课后作业的全部核心证明（P58 MSE 偏差–方差分解、P74 Lehmann–Scheffé 定理即 Exercise 7.56、P91 Bonus Homework 紧参数空间下连续对数似然的一致弱大数定律、P99 得分函数泰勒展开推导 MLE 渐近正态性，以及 P105 正态下样本中位数与样本均值 $$\operatorname{ARE} = 2/\pi \approx 0.64$$ 推导）。
-   <strong>严谨自洽与易错点拨</strong>：全篇直接采用严格、统一的数学表述与公式推导，并吸纳原课件全部手写课堂批注精华（如 Fisher 信息与估计量无关、简化二阶导算期望的依据、$$\lim$$ 与 $$\operatorname*{arg\,max}$$ 交换条件等）；原课件中的公式、符号与文字勘误集中附于文末附录。

<h3 id="L3-modules" markdown="span">按课件页码阅读</h3>

-   [P2–6　参数点估计框架与矩估计法（MOM）](/statistics/ch03-02.html)
-   [P7–28　极大似然估计：极值、边界与稳定性](/statistics/ch03-03.html)
-   [P29–40　MLE 的同变性与双参数正态全局极大值验证](/statistics/ch03-04.html)
-   [P41–56　Cramér–Rao 不等式与下界可达性](/statistics/ch03-05.html)
-   [P57–77　估计量评价与最佳无偏估计（UMVUE）](/statistics/ch03-06.html)
-   [P78–92　MLE 的大样本相合性理论与不一致反例](/statistics/ch03-07.html)
-   [P93–105　MLE 渐近正态性、渐近效率与稳健性](/statistics/ch03-08.html)

<h3 id="L3-cards" markdown="span">知识卡索引</h3>

-   [定义　参数点估计、估计量与估计值（P3）](/statistics/ch03-02.html#c23)
-   [定义　矩估计量（MOM Estimator）的一般定义（P4）](/statistics/ch03-02.html#c24)
-   [定义　似然函数、对数似然与极大似然估计量（P7）](/statistics/ch03-03.html#c25)
-   [结论　MLE 的同变性定理（Equivariance Property of MLE，P29–P32）](/statistics/ch03-04.html#c26)
-   [结论　多元参数的 MLE 同变性（Multivariate Equivariance，P34）](/statistics/ch03-04.html#c27)
-   [结论　Theorem 7.3.9：Cramér–Rao 不等式（P41）](/statistics/ch03-05.html#c28)
-   [结论　Corollary 1：i.i.d. 样本下的信息可加性与无偏特例（P45）](/statistics/ch03-05.html#c29)
-   [结论　Corollary 2：简化计算 Fisher 信息的二阶导数恒等式（P46）](/statistics/ch03-05.html#c30)
-   [结论　Leibniz 积分号下求导法则（Leibniz's Rule，P47）](/statistics/ch03-05.html#c31)
-   [结论　多元 Cramér–Rao 不等式（P49–P50）](/statistics/ch03-05.html#c32)
-   [结论　Corollary 7.3.15：Cramér–Rao 下界可达的充要条件（P52）](/statistics/ch03-05.html#c33)
-   [结论　相关系数取 $$\pm 1$$ 的充要条件引理（P53）](/statistics/ch03-05.html#c34)
-   [定义　均方误差（MSE）、偏差（Bias）与方差（Variance）（P57–P58）](/statistics/ch03-06.html#c35)
-   [结论　MSE 偏差–方差分解定理（P58，补全黑板证明）](/statistics/ch03-06.html#c36)
-   [定义　一致最小方差无偏估计量（UMVUE，P59–P60）](/statistics/ch03-06.html#c37)
-   [结论　Rao–Blackwell 定理（充分性与条件期望降方差，P61）](/statistics/ch03-06.html#c38)
-   [结论　最佳无偏估计量（UMVUE）的唯一性定理（P63）](/statistics/ch03-06.html#c39)
-   [结论　UMVUE 与“零的无偏估计”不相关刻画定理（P67）](/statistics/ch03-06.html#c40)
-   [结论　Lehmann–Scheffé 定理（P74，含 Exercise 7.56 证明）](/statistics/ch03-06.html#c41)
-   [定义　MLE 渐近理论的基础正则条件（A0）–（A3）（P79）](/statistics/ch03-07.html#c42)
-   [结论　期望对数似然的真值唯一最大性引理（KL 散度引理，P82–P83）](/statistics/ch03-07.html#c43)
-   [定义　一致依概率收敛（Uniform Convergence in Probability, ULLN，P85）](/statistics/ch03-07.html#c44)
-   [结论　MLE（及一般极大值估计量）相合性定理（P87）](/statistics/ch03-07.html#c45)
-   [结论　Bonus Homework：紧参数空间下连续对数似然的一致弱大数定律（P91 完整补全）](/statistics/ch03-07.html#c46)
-   [定义　得分函数（Score Function）与 Fisher 信息（P93–P94）](/statistics/ch03-08.html#c47)
-   [结论　MLE 的渐近正态性定理（Asymptotic Normality of MLE，P96）](/statistics/ch03-08.html#c48)
-   [结论　Slutsky 定理与多元 Delta 方法（P97–P98）](/statistics/ch03-08.html#c49)
-   [定义　渐近相对效率（Asymptotic Relative Efficiency, ARE，P102）](/statistics/ch03-08.html#c50)

## 3.2 点估计与矩估计法

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=6) · [本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<p id="L3-m1" class="stats-module" markdown="span">模块 1　·　P2–6　·　Parametric Point Estimation &amp; Method of Moments</p>

本模块对应第 2 至 6 页（P2–P6）。我们首先明确点估计问题的核心目标，区分作为随机变量的<strong>估计量（estimator）</strong>与作为具体数值的<strong>估计值（estimate）</strong>，随后系统学习最古老且直观的参数构造法——<strong>矩估计法（Method of Moments, MOM）</strong>，并通过正态分布与双未知参数二项分布两个经典例题，体会矩估计的求解思路与天然局限性。

<h3 id="L3-2" markdown="span">P2–3　全讲提纲与参数点估计的基本概念</h3>

在统计推断中，我们关心两个核心问题：<strong>如何构造估计量</strong>，以及<strong>如何评价估计量</strong>。P2 给出了全讲的整体路线图：

-   <strong>三类点估计构造方法</strong>：矩估计法（Method of Moments, MOM）、极大似然估计法（Maximum Likelihood Estimation, MLE）以及贝叶斯估计法（Bayesian estimators，将在后续专题详述）。
-   <strong>四大估计量评价视角</strong>：偏差与方差（Bias and Variance）、均方误差（Mean Squared Error, MSE）、极小极大理论（Minimax Theory）以及大样本渐近理论（Large-sample theory）。

<div id="c23" class="definition" markdown="1">

<h4 markdown="span">定义　参数点估计、估计量与估计值（P3）</h4>

设 $$X_1, \dots, X_n$$ 是来自总体分布族 $$\{f(x \mid \theta) : \theta \in \Omega\}$$ 的独立同分布随机样本，目标是根据这批样本估计未知参数 $$\theta$$（或其某个函数 $$\tau(\theta)$$）。

1.  <strong>点估计量（point estimator）</strong>：样本的任意可测函数（即任意不依赖于未知参数 $$\theta$$ 的统计量）

    $$
    W(X_1, \dots, X_n)
    $$

    都可称为一个点估计量。因为 $$X_1, \dots, X_n$$ 是随机变量，所以 $$W(X_1, \dots, X_n)$$ 本身也是<strong>随机变量</strong>，具有抽样分布、期望和方差。

2.  <strong>点估计值（point estimate）</strong>：当试验完成、得到具体观测数值 $$x_1, \dots, x_n$$ 后，代入上述规则算出的确定数值 $$W(x_1, \dots, x_n)$$ 称为估计值。

</div>

<div class="supp" markdown="1">

**直觉　“规则”与“数字”的本质区别**

大家在写推导时一定要区分 $$W(X_1, \dots, X_n)$$（大写 $$X$$）和 $$W(x_1, \dots, x_n)$$（小写 $$x$$）：前者代表一套<strong>通用算法规则</strong>，我们可以追问“这个规则平均来看偏不偏？波动大不大？”；后者只是把某次实验数据代进去算出来的一个<strong>死数字</strong>，单个数字本身无所谓“方差”。此外，估计量作为一个可计算的规则，表达式中<strong>绝对不能出现未知参数 $$\theta$$</strong>（例如 $$\bar{X} - \theta$$ 不是估计量）。

</div>

<h3 id="L3-4" markdown="span">P4　矩估计法（Method of Moments, MOM）的原理</h3>

英国统计学家 Karl Pearson 提出的矩估计法思想极其朴素：<strong>既然总体矩由未知参数决定，样本矩又可以从数据直接算出来，那就让样本矩等于总体矩，解方程求出参数！</strong>

<div id="c24" class="definition" markdown="1">

<h4 markdown="span">定义　矩估计量（MOM Estimator）的一般定义（P4）</h4>

设未知参数向量为 $$\theta = (\theta_1, \dots, \theta_k) \in \mathbb{R}^k$$。定义样本的前 $$k$$ 阶原点矩与总体（理论）的前 $$k$$ 阶原点矩分别为：

$$
m_j = \frac{1}{n}\sum_{i=1}^n X_i^j, \qquad \mu_j(\theta) = \mathbb{E}_\theta\!\left(X_i^j\right), \qquad j = 1, \dots, k.
$$

若 $$\hat{\theta}_{\mathrm{MOM}} = (\hat{\theta}_1, \dots, \hat{\theta}_k)$$ 满足以下由 $$k$$ 个方程、$$k$$ 个未知数构成的<strong>矩方程组（moment equations）</strong>：

$$
m_j = \mu_j(\hat{\theta}), \qquad j = 1, \dots, k,
$$

则称 $$\hat{\theta}_{\mathrm{MOM}}$$ 为 $$\theta$$ 的<strong>矩估计量（method of moments estimator）</strong>。

</div>

<div class="supp" markdown="1">

**直觉　矩估计的“大数定律直觉”**

为什么把 $$m_j$$ 和 $$\mu_j(\theta)$$ 画等号是合理的？因为只要总体 $$k$$ 阶矩存在，由弱大数定律（WLLN）就有 $$m_j \xrightarrow{P} \mu_j(\theta)$$。如果映射 $$\theta \mapsto (\mu_1(\theta), \dots, \mu_k(\theta))$$ 连续可逆，那么解出的 $$\hat{\theta}$$ 自动具有相合性（$$\hat{\theta} \xrightarrow{P} \theta$$）。在实际计算中，利用<strong>中心矩</strong>等价代换（即用样本方差 $$\frac{1}{n}\sum (X_i-\bar{X})^2 = m_2 - m_1^2$$ 去匹配总体方差 $$\mu_2(\theta) - \mu_1(\theta)^2$$）往往比直接解二阶原点矩方程更省力。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW4 第 6 题　平移指数分布的边界 MLE](/statistics/ch03-10.html#hw4q6)</p>

<h3 id="L3-5" markdown="span">P5–6　矩估计经典例题：正态分布与双未知参数二项分布</h3>

下面我们看两个代表性例题：第一个例题展示矩估计如何干净利落地给出合理结果；第二个例题则揭示矩估计可能产生“不合法”结果的弱点。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 1：正态分布均值与方差的矩估计（P5）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，未知参数为 $$\theta = (\mu, \sigma^2)$$。试求 $$\theta$$ 的矩估计量（MOM）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由于有两个未知参数，我们计算前两阶理论原点矩：

$$
\mu_1(\theta) = \mathbb{E}(X_i) = \mu, \qquad \mu_2(\theta) = \mathbb{E}(X_i^2) = \operatorname{Var}(X_i) + [\mathbb{E}(X_i)]^2 = \sigma^2 + \mu^2.
$$

令样本矩与理论矩相等：

$$
\begin{cases}
    \hat{\mu} = m_1 = \bar{X}, \\[4pt]
    \hat{\sigma}^2 + \hat{\mu}^2 = m_2 = \dfrac{1}{n}\sum_{i=1}^n X_i^2.
  \end{cases}
$$

将第一式代入第二式，利用 $$\frac{1}{n}\sum_{i=1}^n X_i^2 - \bar{X}^2 = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$$，立即解得：

$$
\hat{\mu}_{\mathrm{MOM}} = \bar{X}, \qquad
  \hat{\sigma}^2_{\mathrm{MOM}} = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2.
$$

注意：正态方差的矩估计量分母是 $$n$$ 而非 $$n-1$$，这说明矩估计量未必是无偏的（事实上 $$\mathbb{E}[\hat{\sigma}^2_{\mathrm{MOM}}] = \frac{n-1}{n}\sigma^2$$）。

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 2：试验次数与成功概率均未知的二项分布矩估计（P6）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Binomial}(k, p)$$，其中试验总次数 $$k \in \mathbb{N}_+$$ 与单次成功概率 $$p \in (0, 1)$$ 均为未知参数，即 $$\theta = (k, p)$$。试求 $$(k, p)$$ 的矩估计量，并评价其合理性。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步：列出前两阶矩方程**

对 $$\mathrm{Binomial}(k, p)$$ 分布，理论均值与方差分别为 $$\mathbb{E}(X_i) = kp$$ 与 $$\operatorname{Var}(X_i) = kp(1-p)$$，因此二阶原点矩为 $$\mathbb{E}(X_i^2) = kp(1-p) + k^2p^2$$。令前两阶样本矩与总体矩相等（等价于令样本均值与样本二阶中心矩分别匹配总体均值与总体方差）：

$$
\begin{cases}
    \hat{k}\hat{p} = \bar{X}, \\[6pt]
    \hat{k}\hat{p}(1 - \hat{p}) = \dfrac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2.
  \end{cases}
$$

**第二步：消元求解 $$\hat{p}$$ 与 $$\hat{k}$$**

假定 $$\bar{X} > 0$$，将第一式 $$\hat{k}\hat{p} = \bar{X}$$ 代入第二式左边，得 $$\bar{X}(1 - \hat{p}) = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2$$。两边除以 $$\bar{X}$$ 并整理：

$$
\hat{p} = 1 - \frac{\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2}{\bar{X}}
  = \frac{\bar{X} - \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2}{\bar{X}}.
$$

再代回 $$\hat{k}\hat{p} = \bar{X}$$，即得 $$k$$ 与 $$p$$ 的矩估计量：

$$
\hat{k} = \frac{\bar{X}^2}{\bar{X} - \dfrac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2}, \qquad
  \hat{p} = \frac{\bar{X}}{\hat{k}}.
$$

</details>

<div class="custom" markdown="1">

**易错　为什么 Example 2 的矩估计量表现很差？（P6）**

上述矩估计存在两个严重缺陷：

1.  <strong>可能违背参数空间约束</strong>：二项分布要求总体方差 $$kp(1-p)$$ 严格小于总体均值 $$kp$$。但在有限样本中，完全可能抽到“样本方差 $$\frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2 > \bar{X}$$”的数据（例如样本 $$(1, 1, 5)$$ 的 $$\bar{X}=7/3 \approx 2.33$$，而二阶中心矩 $$= 32/9 \approx 3.56 > \bar{X}$$），此时分母为负，直接算出<strong>$$\hat{k} < 0$$ 与 $$\hat{p} < 0$$</strong> 的荒谬结果！
2.  <strong>非整数问题与高方差</strong>：即使 $$\hat{k} > 0$$，它一般也不是正整数，甚至可能小于已观测到的最大成功次数 $$\max_i X_i$$（此时观测数据在该 $$\hat{k}$$ 下的概率为 $$0$$！）。这也促使我们寻找更深刻、能自动尊重模型结构与支撑集边界的估计方法——<strong>极大似然估计（MLE）</strong>。

</div>

## 3.3 极大似然估计与边界问题

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=9) · [本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<p id="L3-m2" class="stats-module" markdown="span">模块 2　·　P7–28　·　Maximum Likelihood Estimation: Calculus, Boundaries &amp; Stability</p>

本模块对应第 7 至 28 页（P7–P28），全面展开数理统计中最核心的估计方法——<strong>极大似然估计（Maximum Likelihood Estimation, MLE）</strong>。我们将先理解 MLE 的定义与最优化求解时的两大陷阱（局部驻点与边界极值），随后通过连续分布、边界支撑集、受限参数空间和离散整数参数四大经典算例打通求解技巧，最后通过 Olkin et al. (1981) 的震撼反例认识似然函数平坦性引发的<strong>数值不稳定性（numerical instability）</strong>。

<h3 id="L3-7" markdown="span">P7–11　极大似然估计的定义与全局最优化的理论陷阱</h3>

<div id="c25" class="definition" markdown="1">

<h4 markdown="span">定义　似然函数、对数似然与极大似然估计量（P7）</h4>

设样本 $$X = (X_1, \dots, X_n)$$ 来自参数族 $$\{p(x \mid \theta) : \theta \in \Omega\}$$，观测值为 $$x = (x_1, \dots, x_n)$$。

1.  <strong>[似然函数（likelihood function）](/statistics/ch02-06.html#c18)</strong>：将联合密度（或联合概率质量函数）视为参数 $$\theta$$ 的函数：

    $$
    L(\theta \mid x) = p(x_1, \dots, x_n; \theta) \overset{\text{i.i.d.}}{=} \prod_{i=1}^n p(x_i; \theta).
    $$

2.  <strong>对数似然函数（log-likelihood function）</strong>：由于对数函数严格单调递增，最大化 $$L(\theta \mid x)$$ 等价于最大化

    $$
    \ell(\theta \mid x) = \log L(\theta \mid x) \overset{\text{i.i.d.}}{=} \sum_{i=1}^n \log p(x_i; \theta).
    $$

3.  <strong>极大似然估计量（MLE）</strong>：使似然函数（或对数似然函数）在参数空间 $$\Omega$$ 上达到全局最大值的点，即

    $$
    \hat{\theta}_{\mathrm{MLE}} = \operatorname*{arg\,max}_{\theta \in \Omega} L(\theta \mid x) = \operatorname*{arg\,max}_{\theta \in \Omega} \ell(\theta \mid x).
    $$

</div>

Sir Ronald Fisher 与 Lucien LeCam 证明了：在适当的正则条件下，MLE 在大样本下具有最优性（我们将在 M6–M7 严格证明）。但在具体求解 MLE 时，P8–P11 提醒我们必须正面应对最优化的两大核心问题：

1.  <strong>如何找到并严格验证“全局最大值（global maximum）”？（P8–P11）</strong> 当 $$\theta = (\theta_1, \dots, \theta_k)$$ 属于开区域且 $$\ell(\theta \mid x)$$ 可微时，求解<strong>似然方程组（likelihood equations）</strong>

    $$
    \frac{\partial \ell(\theta \mid x)}{\partial \theta_j} = 0, \qquad j = 1, \dots, k,
    $$

    只是在参数空间<strong>内部（interior）</strong>寻找驻点。一阶偏导数为零既<strong>不是充分条件</strong>（驻点可能是局部/全局极小值、局部极大值、鞍点或拐点），也<strong>不是全部情形</strong>（当最大值落在参数空间<strong>边界 boundary</strong> 上，或参数离散不可微时，导数为零的方程根本找不到它！）。

2.  <strong>数值敏感性（Numerical sensitivity，P8）</strong>：数据发生微小扰动时，算出来的 MLE 会不会发生剧烈跳变？

<h3 id="L3-12" markdown="span">P12–15　验证全局极大值的两大方法（以正态均值为例）</h3>

下面通过正态总体均值的估计，示范如何用微积分法和直接不等式放缩法严格证明驻点就是全局最大值。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 2：正态均值 MLE 的微积分求导与验证法（P12–P13）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$，其中 $$\theta \in \mathbb{R}$$ 未知。利用求导法求 $$\theta$$ 的 MLE $$\hat{\theta} = \bar{X}$$，并严格证明它是全局最大值点。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步：写出对数似然并求内部驻点（Method 1，P12）**

联合似然函数与对数似然函数分别为：

$$
L(\theta \mid x) = (2\pi)^{-n/2} \exp\!\left(-\frac{1}{2}\sum_{i=1}^n (x_i - \theta)^2\right), \qquad
  \ell(\theta \mid x) = -\frac{n}{2}\log(2\pi) - \frac{1}{2}\sum_{i=1}^n (x_i - \theta)^2.
$$

对 $$\theta$$ 求一阶导并令其为 $$0$$（等价于令 $$\frac{\partial L(\theta \mid x)}{\partial \theta} = 0$$，因为 $$L(\theta\mid x) > 0$$）：

$$
\frac{\partial \ell(\theta \mid x)}{\partial \theta} = \sum_{i=1}^n (x_i - \theta) = n(\bar{x} - \theta) = 0
  \implies \hat{\theta} = \bar{x}.
$$

显然 $$\bar{x}$$ 是参数空间内部 $$(-\infty, +\infty)$$ 上<strong>唯一</strong>的驻点。

**第二步：二阶导数判定与边界极限核查（P13）**

计算二阶导数：

$$
\frac{d^2 \ell(\theta \mid x)}{d\theta^2}\Big\vert_{\theta = \bar{x}} = -n < 0,
  \qquad \text{等价地，} \quad
  \frac{d^2 L(\theta \mid x)}{d\theta^2}\Big\vert_{\theta = \bar{x}} = -n\, L(\bar{x} \mid x) < 0.
$$

因此 $$\bar{x}$$ 是唯一的内部极大值点。再检查边界 $$\theta \to \pm\infty$$ 的行为：当 $$\vert\theta\vert \to \infty$$ 时，

$$
\lim_{\theta \to \pm\infty} L(\theta \mid x) = 0 < L(\bar{x} \mid x)
  \qquad (\text{即 } \lim_{\theta \to \pm\infty} \ell(\theta \mid x) = -\infty).
$$

由于 $$\ell(\theta \mid x)$$ 在 $$\mathbb{R}$$ 上连续可微、只有唯一驻点 $$\bar{x}$$ 且为局部极大值（或注意到 $$\ell''(\theta) = -n < 0$$ 说明对数似然全局严格凹），$$\hat{\theta} = \bar{X}$$ 确为唯一的全局最大值点。

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 3：直接利用全局上界求解 MLE（P14–P15）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$（$$\theta \in \mathbb{R}$$）。不使用微积分求导，直接通过构造似然函数的全局上界证明 $$\hat{\theta} = \bar{X}$$ 是 MLE。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

该方法的核心思路（P14）是：<strong>先为似然函数找一个与 $$\theta$$ 无关的全局上界，再证明该上界仅在唯一一点处取到等号。</strong>

由样本均值的最小二乘性质（平方和分解）：

$$
\sum_{i=1}^n (x_i - \theta)^2 = \sum_{i=1}^n (x_i - \bar{x})^2 + n(\bar{x} - \theta)^2 \ge \sum_{i=1}^n (x_i - \bar{x})^2,
$$

当且仅当 $$\theta = \bar{x}$$ 时等号成立。由于指数函数 $$t \mapsto e^{-t/2}$$ 严格单调递减，对一切 $$\theta \in \mathbb{R}$$ 恒有

$$
L(\theta \mid x) = (2\pi)^{-n/2} e^{-\frac{1}{2}\sum_{i=1}^n (x_i - \theta)^2}
  \le (2\pi)^{-n/2} e^{-\frac{1}{2}\sum_{i=1}^n (x_i - \bar{x})^2}
  = L(\bar{x} \mid x),
$$

且等号成立当且仅当 $$\theta = \bar{x}$$。因此 $$\hat{\theta} = \bar{X}$$ 是全局唯一的 MLE！

</details>

<h3 id="L3-16" markdown="span">P16–18　边界极大值、受限参数空间与数值最优化</h3>

当密度函数的支撑集依赖参数 $$\theta$$，或者参数空间带有不等式约束时，“令导数为零”会彻底失效或给出错误答案，必须用单调性与边界分析来处理。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 4：均匀分布 $$\mathrm{Uniform}(0, \theta)$$ 的边界 MLE（P16）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(0, \theta)$$，未知参数 $$\theta > 0$$。试求 $$\theta$$ 的 MLE。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

每个观测的密度函数为 $$f(x_i \mid \theta) = \frac{1}{\theta}\mathbf{1}(0 < x_i < \theta)$$（或取闭支撑 $$[0,\theta]$$ 时的 $$\mathbf{1}(0 \le x_i \le \theta)$$）。令 $$X_{(n)} = \max_{1\le i\le n} X_i$$ 为样本最大值，只要全部观测满足 $$x_i > 0$$，联合似然函数为：

$$
L(\theta \mid x) = \prod_{i=1}^n \left[\frac{1}{\theta}\mathbf{1}(0 < x_i \le \theta)\right]
  = \frac{1}{\theta^n}\,\mathbf{1}\!\left(\theta \ge x_{(n)}\right).
$$

在区间 $$[x_{(n)}, \infty)$$ 上，函数 $$\theta \mapsto \theta^{-n}$$ 严格单调递减（导数为 $$-n\theta^{-n-1} < 0$$，永远不为零！）；而在 $$(0, x_{(n)})$$ 上 $$L(\theta \mid x) = 0$$。因此似然函数在左边界处取到全局最大值：

$$
\hat{\theta}_{\mathrm{MLE}} = X_{(n)} = \max_{1 \le i \le n} X_i.
$$

（注：若严格取开区间支撑 $$(0, \theta)$$，似然为 $$\frac{1}{\theta^n}\mathbf{1}(\theta > x_{(n)})$$，此时上确界在 $$\theta \downarrow x_{(n)}$$ 处逼近，按统计习惯扩展到闭区间支撑即可取到边界极大值 $$X_{(n)}$$。）

</details>

<aside class="stats-lab" id="lab-L3-16" data-lab="L3-16" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>最大值为什么出现在边界？</h4>

固定均匀样本 0.6、1.2、2.0。把 θ 从 2 往两边各移一步。

<div data-experiment hidden>
<div data-control><label>上端点 θ <output for="control-L3-16"></output><input type="range" id="control-L3-16" min="10" max="40" step="1" value="20"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

按题中的闭右端点约定，θ 小于 2 时无法观测到 2。可行域内把似然除以 L(2)，得到 (2/θ)³，随 θ 增大而下降。若密度写成严格的 x &lt; θ，边界空心，只有上确界。

[相关知识卡　似然函数、对数似然与极大似然估计量（P7）](/statistics/ch03-03.html#c25)

</details>

</aside>

<div class="example" markdown="1">

<h4 markdown="span">例题　Restricted MLE：受限参数空间下的正态均值（P17）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$，但先验已知参数受限在 $$\theta \ge 0$$（或 $$\theta > 0$$ 并在边界延拓）。试求受限极大似然估计量（Restricted MLE）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

-   <strong>无约束情形</strong>：如 Example 2 所示，无约束下 $$\ell(\theta \mid x) = -\frac{n}{2}\log(2\pi) - \frac{1}{2}\sum (x_i-\bar{x})^2 - \frac{n}{2}(\theta - \bar{x})^2$$ 在 $$\theta = \bar{x}$$ 处取得全局极大。
-   <strong>情况 1（$$\bar{x} \ge 0$$）</strong>：无约束极大值点 $$\bar{x}$$ 恰好落在受限区域 $$[0, \infty)$$ 内，故受限 MLE 就是 $$\hat{\theta} = \bar{x}$$。
-   <strong>情况 2（$$\bar{x} < 0$$）</strong>：当 $$\theta \ge 0$$ 时，有 $$\theta - \bar{x} > 0$$，故 $$(\theta - \bar{x})^2$$ 关于 $$\theta$$ 严格递增，从而 $$L(\theta \mid x)$$（及 $$\ell(\theta \mid x)$$）在 $$[0, \infty)$$ 上<strong>严格单调递减</strong>！此时内部无驻点，最大值必然发生在左边界 $$\hat{\theta} = 0$$。

综合两种情况，受限 MLE 为：

$$
\hat{\theta} =
  \begin{cases}
    \bar{X}, & \text{若 } \bar{X} \ge 0, \\
    0, & \text{若 } \bar{X} < 0,
  \end{cases}
  \qquad \text{即 } \hat{\theta} = \max(\bar{X}, 0).
$$

（若参数空间严格开集 $$\theta > 0$$ 且 $$\bar{x} \le 0$$，则上确界落在边界 $$0$$ 处，严格来说开集内无极大值点，通常将闭区间 $$[0,\infty)$$ 作为自然参数闭域。）

当似然函数无法用解析式最大化时（P18），我们可以借助计算机进行<strong>数值最优化（numerical maximization）</strong>（如牛顿迭代、BFGS 或 EM 算法）。但千万记住：数值优化算法同样面临“究竟收敛到了局部极大值还是全局极大值”的问题，需要结合多初值搜索或凹性分析来检验。

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW4 第 6 题　平移指数分布的边界 MLE](/statistics/ch03-10.html#hw4q6)</p>

<h3 id="L3-19" markdown="span">P19–24　离散参数的极大似然估计：未知试验次数 $$k$$ 的二项分布</h3>

当未知参数本身只能取整数时，微积分求导完全用不上，我们必须通过比较相邻整数点的<strong>似然比（likelihood ratio）</strong>来确定单峰性与唯一全局极大值！

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 5：已知 $$p$$ 时估计二项分布未知试验次数 $$k$$（P19–P24）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Binomial}(k, p)$$，其中成功概率 $$p \in (0, 1)$$ 已知，而试验总次数 $$k \in \mathbb{N}_+$$ 未知。试求 $$k$$ 的 MLE $$\hat{k}$$，并证明其存在性与唯一性（或至多两相邻整数并列最大）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步：确定 $$k$$ 的可行下界与离散似然比条件（P19–P20）**

样本的似然函数为：

$$
L(k \mid x, p) = \prod_{i=1}^n \binom{k}{x_i} p^{x_i} (1-p)^{k - x_i} \cdot \mathbf{1}\!\left(k \ge x_{(n)}\right),
$$

其中 $$x_{(n)} = \max_{1\le i\le n} x_i$$（若所有 $$x_i = 0$$，则 $$L(k) = (1-p)^{nk}$$ 在允许的最小整数 $$k=0$$ 或 $$k=1$$ 处最大；下面假定 $$x_{(n)} \ge 1$$）。因为当 $$k < x_{(n)}$$ 时至少有一项组合数为零，必有 $$L(k \mid x, p) = 0$$，所以 $$\hat{k}$$ 必满足整数约束 $$k \ge x_{(n)}$$。

对任意整数 $$k > x_{(n)}$$，计算相邻两项的似然比：

$$
\frac{L(k \mid x, p)}{L(k-1 \mid x, p)}
  = \prod_{i=1}^n \frac{\dfrac{k!}{x_i!(k-x_i)!} (1-p)^{k-x_i}}{\dfrac{(k-1)!}{x_i!(k-1-x_i)!} (1-p)^{k-1-x_i}}
  = \frac{\big(k(1-p)\big)^n}{\prod_{i=1}^n (k - x_i)}.
$$

（当 $$k = x_{(n)}$$ 时，分母 $$L(x_{(n)}-1 \mid x,p)=0$$，可视为比值 $$=+\infty \ge 1$$。）于是整数 $$k \ge x_{(n)}$$ 成为离散极大值点的局部条件为：

$$
\frac{L(k \mid x, p)}{L(k-1 \mid x, p)} \ge 1 \quad \text{且} \quad \frac{L(k+1 \mid x, p)}{L(k \mid x, p)} < 1.
$$

等价地，整理不等式两边同除以 $$k^n$$（及 $$(k+1)^n$$），得到（P20）：

$$
(1-p)^n \ge \prod_{i=1}^n \left(1 - \frac{x_i}{k}\right)
  \qquad \text{且} \qquad
  (1-p)^n < \prod_{i=1}^n \left(1 - \frac{x_i}{k+1}\right).
$$

**第二步：换元 $$z = 1/k$$ 证明解的唯一性与全局最优性（P21–P23）**

令连续变量 $$z = 1/k$$，定义函数

$$
h(z) = \prod_{i=1}^n (1 - x_i z), \qquad z \in \left[0,\, \frac{1}{x_{(n)}}\right].
$$

由于每个 $$x_i \ge 0$$ 且至少有一个 $$x_i = x_{(n)} \ge 1$$，在区间 $$[0, 1/x_{(n)}]$$ 上，每个因子 $$1 - x_i z \ge 0$$ 且非增、至少一个严格递减，因此 $$h(z)$$ 是关于 $$z$$ 的<strong>严格单调递减连续函数</strong>，并且满足端点值：

$$
h(0) = 1, \qquad h\!\left(\frac{1}{x_{(n)}}\right) = 0.
$$

由于 $$p \in (0, 1)$$，常数 $$(1-p)^n \in (0, 1)$$。由连续函数的介值定理与严格单调性，方程

$$
(1-p)^n = \prod_{i=1}^n (1 - x_i z)
$$

在 $$(0, 1/x_{(n)})$$ 上<strong>存在唯一实根 $$\hat{z}$$</strong>（等价于解一个 $$n$$ 次多项式方程）。

设对应的连续实数为 $$k_0 = 1/\hat{z} > x_{(n)}$$。因为 $$k \mapsto h(1/k)$$ 在 $$[x_{(n)}, \infty)$$ 上严格递增：

-   对一切整数 $$k \le k_0$$（即 $$1/k \ge \hat{z}$$），有 $$h(1/k) \le h(\hat{z}) = (1-p)^n$$，即 $$L(k)/L(k-1) \ge 1$$，似然函数单调上升；
-   对一切整数 $$k > k_0$$（即 $$1/k < \hat{z}$$），有 $$h(1/k) > (1-p)^n$$，即 $$L(k)/L(k-1) < 1$$，似然函数严格单调下降！

由于 $$1/\hat{z}$$ 一般不是整数，使上述两组不等式同时成立的唯一整数 $$\hat{k}$$（即满足 $$k \le 1/\hat{z} < k+1$$）恰为不超过 $$1/\hat{z}$$ 的最大整数（向下取整）：

$$
\hat{k}_{\mathrm{MLE}} = \left\lfloor \frac{1}{\hat{z}} \right\rfloor.
$$

（特例：若 $$1/\hat{z}$$ 恰好为整数 $$m$$，则 $$L(m) = L(m-1)$$ 并列取得全局最大值，此时 $$\lfloor 1/\hat{z}\rfloor = m$$ 仍为全局 MLE。）

P24 展示了当 $$n=1000$$、真实分布为 $$\mathrm{Binomial}(10, 0.5)$$ 时的模拟对数似然曲线：$$\ell(k \mid x, p)$$ 呈现干净的单峰离散凹形，在 $$k = 10$$ 处清晰达到唯一峰值（约为 $$-1910$$），并在两侧迅速下降。

![离散参数的极大似然估计：未知试验次数 k 的二项分布 · 图 2](fig/lecture-03-02.png){: width="1500" height="800" loading="lazy" decoding="async" }

</details>

<h3 id="L3-25" markdown="span">P25–28　MLE 的数值不稳定性（Stability of MLE）</h3>

即使找到了全局唯一极大值，工程和科学应用中还有一个致命问题：实际数据往往带有测量误差，如果将样本 $$x$$ 微调成 $$x + \epsilon$$，用 $$L(\theta \mid x + \epsilon)$$ 算出的新 MLE 是否一定会紧挨着原来的 $$\hat{\theta}$$？（P25）

答案是：<strong>不一定！当似然函数在最大值附近非常平坦，或者根本没有有限最大值时，微小的样本扰动就能引发估计值的剧烈雪崩！</strong>

<div class="example" markdown="1">

<h4 markdown="span">例题　Olkin et al. (1981)：双参数二项 MLE 不稳定性（P26–P27）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Binomial}(k, p)$$，此时<strong>试验次数 $$k$$ 与成功概率 $$p$$ 均未知</strong>。考虑以下两组几乎完全相同的观测数据（$$n=5$$，仅最后一个数相差 $$1$$）：

-   数据集 A：$$(16, 18, 22, 25, 27)$$；
-   数据集 B：$$(16, 18, 22, 25, 28)$$。

观察两组数据下 $$k$$ 的极大似然估计值 $$\hat{k}$$ 与轮廓对数似然曲线的变化幅度。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

利用轮廓似然 $$\ell_{\mathrm{prof}}(k) = \max_{p \in (0,1)} \ell(k, p \mid x)$$（对每个候选整数 $$k$$，对应的条件 MLE 为 $$\hat{p}(k) = \bar{x}/k$$）进行数值搜索：

-   对数据集 A：$$\bar{x} = 21.6$$，样本二阶中心矩 $$s_n^2 = 17.04 < \bar{x}$$，数值最大化给出 MLE 为 $$\hat{k} = 99$$；但在 $$k \in [90, 110]$$ 这一宽广区间内，对数似然值仅仅在 $$-14.1821$$ 到 $$-14.1811$$ 之间极其微弱地波动（总变化量不到 $$0.001$$！）。
-   对数据集 B：仅仅把最后一个数字从 $$27$$ 改大 $$1$$ 到 $$28$$（$$\bar{x} = 21.8$$，$$s_n^2 = 19.36$$），由于样本方差更接近均值（更趋近 Poisson 极限），轮廓对数似然变得更加平坦（在 $$k \in [180, 200]$$ 上变化量竟小于 $$0.0001$$！），导致精确轮廓似然的全局 MLE 瞬间从 $$\hat{k} = 99$$ 暴跳到 $$\hat{k} = 191$$（$$\ell_{\mathrm{prof}}(191) \approx -14.48633002$$，仅比原课件 P26 沿用 Olkin et al. 1981 所报 $$\hat{k} = 190$$ 处的 $$-14.48633028$$ 高出约 $$2.63\times 10^{-7}$$）——几乎翻倍！

</details>

<div class="supp" markdown="1">

**直觉　为什么会发生这种现象？实践中该怎么办？（P28）**

1.  <strong>物理机理</strong>：$$\mathrm{Binomial}(k, p)$$ 当 $$k \to \infty$$、$$kp \to \lambda$$ 时逼近 $$\mathrm{Poisson}(\lambda)$$，而泊松分布的特征是“均值 $$=$$ 方差”。一旦观测样本的样本均值 $$\bar{x}$$ 与样本方差 $$s_n^2$$ 非常接近，$$k$$ 就变得“几乎不可辨识（nearly unidentifiable）”，似然函数在极大值附近极度平坦；若 $$s_n^2 \ge \bar{x}$$，轮廓似然甚至随 $$k \to \infty$$ 单调上升而<strong>不存在有限 MLE</strong>！
2.  <strong>实战建议</strong>：拿到 MLE 后，绝不能只报一个点估计值就完事，而应当多花一点时间检查似然曲面在峰值附近的曲率（即观察信息量 / 标准误）以及结果对轻微数据扰动的稳定性。

</div>

## 3.4 MLE 的同变性与正态模型

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=16) · [本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<p id="L3-m3" class="stats-module" markdown="span">模块 3　·　P29–40　·　Equivariance of MLE &amp; Global Verification in Two-Parameter Normal</p>

本模块对应第 29 至 40 页（P29–P40），聚焦极大似然估计（MLE）在实际推断中极其好用的两条核心引擎：一是<strong>参数变换同变性（Equivariance of MLE）</strong>——不管目标函数 $$\eta = g(\theta)$$ 是否一对一可逆，直接把 $$\hat{\theta}$$ 代入 $$g(\hat{\theta})$$ 就是 $$\eta$$ 的 MLE；二是通过教材经典的 <strong>Example 7.2.11（二元未知参数的双参数正态分布）</strong>，对比演示<strong>轮廓似然降维法</strong>与<strong>二元 Hessian 矩阵判定法</strong>如何把“内部驻点”严谨升级为“全局唯一最大值”。

<h3 id="L3-29" markdown="span">P29–34　MLE 的参数变换同变性（单值可逆与一般多对一证明）</h3>

在实际应用中，模型往往以参数 $$\theta$$ 建模，但我们真正想估计的可能是 $$\theta$$ 的某个函数 $$\eta = g(\theta)$$（例如二项分布的成功概率 $$p$$ 变成对数几率 $$\log\frac{p}{1-p}$$，或正态方差 $$\sigma^2$$ 变成标准差 $$\sigma$$ 或变异系数 $$\sigma/\mu$$）。如果每次换目标参数都要重新建立似然函数、重新求导，未免太繁琐——幸好 MLE 天生具备<strong>同变性（equivariance）</strong>！

<div id="c26" class="theorem" markdown="1">

<h4 markdown="span">结论　MLE 的同变性定理（Equivariance Property of MLE，P29–P32）</h4>

设 $$\hat{\theta}$$ 是参数 $$\theta \in \Omega$$ 的极大似然估计量（MLE），而 $$\eta = g(\theta)$$ 是定义在 $$\Omega$$ 上的任意函数（取值空间记为 $$\mathcal{H} = g(\Omega)$$）。那么，$$\eta = g(\theta)$$ 的极大似然估计量就是：

$$
\hat{\eta} = g(\hat{\theta}).
$$

即使 $$g$$ <strong>不是一一映射（non-invertible / 多对一）</strong>，在如下诱导似然函数的定义下该结论依然严格成立！

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

我们将证明分为“$$g$$ 可逆”与“$$g$$ 不可逆（一般多对一）”两步展开：

**情形一：$$g$$ 一一可逆（invertible，P29）**

若 $$g : \Omega \to \mathcal{H}$$ 为双射，则对任意 $$\eta \in \mathcal{H}$$，存在唯一的 $$\theta = g^{-1}(\eta)$$。自然定义 $$\eta$$ 的似然函数为 $$L^*(\eta \mid x) = L(g^{-1}(\eta) \mid x)$$。令 $$\hat{\eta} = g(\hat{\theta})$$（即 $$g^{-1}(\hat{\eta}) = \hat{\theta}$$），则对任意 $$\eta \in \mathcal{H}$$（对应 $$\theta = g^{-1}(\eta)$$）都有：

$$
L^*(\hat{\eta} \mid x) = L(\hat{\theta} \mid x) \ge L(\theta \mid x) = L^*(\eta \mid x).
$$

因此 $$\hat{\eta} = g(\hat{\theta})$$ 全局最大化 $$L^*(\eta \mid x)$$。

**情形二：$$g$$ 不可逆（一般多对一映射，P30–P32）**

当 $$g$$ 不是一一映射时，同一个 $$\eta \in \mathcal{H}$$ 可能对应多个原像 $$\theta$$（即集合 $$\{\theta \in \Omega : g(\theta) = \eta\}$$ 不止一个元素），此时无法用 $$g^{-1}(\eta)$$ 直接定义 $$L^*(\eta)$$。为此，先给出<strong>诱导似然函数（induced likelihood function）</strong>（也称轮廓似然 profile likelihood）的定义（P30）：

$$
L^*(\eta \mid x) := \sup_{\theta \in \Omega :\, g(\theta) = \eta} L(\theta \mid x), \qquad \eta \in \mathcal{H}.
$$

设 $$\hat{\eta} = \operatorname*{arg\,max}_{\eta \in \mathcal{H}} L^*(\eta \mid x)$$ 为诱导似然的极大值点（即 $$\eta$$ 的 MLE）。我们只需证明 $$g(\hat{\theta})$$ 也取到了 $$L^*$$ 的同一全局最大值，即 $$L^*(g(\hat{\theta}) \mid x) = L^*(\hat{\eta} \mid x)$$：

1.  一方面，根据诱导似然的定义，先按 $$\eta$$ 归类取上确界、再对所有 $$\eta$$ 取上确界，等价于直接在全参数空间 $$\Omega$$ 上取无条件上确界（P31）：

    $$
    L^*(\hat{\eta} \mid x) = \sup_{\eta \in \mathcal{H}} L^*(\eta \mid x)
        = \sup_{\eta \in \mathcal{H}} \sup_{\theta :\, g(\theta) = \eta} L(\theta \mid x)
        = \sup_{\theta \in \Omega} L(\theta \mid x) = L(\hat{\theta} \mid x).
    $$

2.  另一方面，由于 $$\hat{\theta}$$ 本身就满足约束 $$g(\theta) = g(\hat{\theta})$$，同时集合 $$\{\theta : g(\theta) = g(\hat{\theta})\}$$ 又是 $$\Omega$$ 的子集，因此有夹逼不等式（P32）：

    $$
    L(\hat{\theta} \mid x) \le \sup_{\theta :\, g(\theta) = g(\hat{\theta})} L(\theta \mid x)
        = L^*(g(\hat{\theta}) \mid x)
        \le \sup_{\theta \in \Omega} L(\theta \mid x) = L(\hat{\theta} \mid x).
    $$

两式联立立即得到 $$L^*(g(\hat{\theta}) \mid x) = L(\hat{\theta} \mid x) = L^*(\hat{\eta} \mid x)$$，故 $$g(\hat{\theta})$$ 必是 $$L^*(\eta \mid x)$$ 的极大值点，即 $$\eta = g(\theta)$$ 的 MLE！

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 6：伯努利分布对数几率（Logit）参数的 MLE（P33）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(p)$$（即 $$\mathrm{Binomial}(1, p)$$），已知 $$p$$ 的 MLE 为 $$\hat{p} = \bar{X}$$。若兴趣参数为对数几率 $$\eta = \log\!\left(\frac{p}{1-p}\right)$$，求 $$\eta$$ 的 MLE。（若单次观测为 $$\mathrm{Binomial}(m, p)$$，则 $$\hat{p} = \bar{X}/m$$。）

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由于 $$g(p) = \log\frac{p}{1-p}$$ 是 $$(0,1)$$ 上的函数（且严格递增可逆），根据 [MLE 的同变性定理](/statistics/ch03-04.html#c26)，直接把 $$\hat{p} = \bar{X}$$ 代入即得 $$\eta$$ 的 MLE（当 $$0 < \bar{X} < 1$$ 时）：

$$
\hat{\eta}_{\mathrm{MLE}} = \log\!\left(\frac{\hat{p}}{1 - \hat{p}}\right) = \log\!\left(\frac{\bar{X}}{1 - \bar{X}}\right).
$$

</details>

<div id="c27" class="theorem" markdown="1">

<h4 markdown="span">结论　多元参数的 MLE 同变性（Multivariate Equivariance，P34）</h4>

上述定理与诱导似然证明对多维参数 $$\theta = (\theta_1, \dots, \theta_k) \in \Omega \subset \mathbb{R}^k$$ 完全适用：若 $$(\hat{\theta}_1, \dots, \hat{\theta}_k)$$ 是 $$(\theta_1, \dots, \theta_k)$$ 的联合 MLE，且 $$\tau(\theta_1, \dots, \theta_k)$$ 是参数的任意函数（例如 $$\theta_1/\theta_2$$、$$\theta_1^2 + \theta_2^2$$ 等），则 $$\tau(\theta_1, \dots, \theta_k)$$ 的 MLE 就是

$$
\widehat{\tau(\theta)} = \tau(\hat{\theta}_1, \dots, \hat{\theta}_k).
$$

</div>

<div class="custom" markdown="1">

**易错　只有 MLE 具有一般同变性，MOM 与无偏性均不具有！**

-   <strong>无偏性不同变</strong>：即使 $$\hat{\theta}$$ 是 $$\theta$$ 的无偏估计，对于非线性函数 $$g$$，通常 $$\mathbb{E}[g(\hat{\theta})] \ne g(\mathbb{E}[\hat{\theta}]) = g(\theta)$$（例如 $$S^2$$ 是 $$\sigma^2$$ 的无偏估计，但 $$S = \sqrt{S^2}$$ 并不是 $$\sigma$$ 的无偏估计，由 Jensen 不等式有 $$\mathbb{E}[S] < \sigma$$）。
-   <strong>MLE 的无偏性常因同变性而失效</strong>：正因为 MLE 满足同变性，而无偏性通常不满足同变性，所以 MLE 在有限样本下往往是有偏的（如正态方差的 MLE 分母为 $$n$$），但它的相合性与渐近正态性却能借由连续映射定理与 Delta 方法很好地继承下来。

</div>

<h3 id="L3-35" markdown="span">P35–40　Example 7.2.11：二元未知参数正态分布全局 MLE 的两种严格证法</h3>

下面我们分析全讲中最经典的多维 MLE 算例，它不仅要同时求出两个未知参数的驻点，还要分别用<strong>方法一（轮廓似然降维法）</strong>与<strong>方法二（二元微积分 Hessian 矩阵法）</strong>严格证明它是全局唯一极大值。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 7.2.11：双参数正态全局 MLE 验证（P35–P40）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$（$$n \ge 2$$，且观测值不全相等），其中 $$\mu \in \mathbb{R}$$ 与 $$\sigma^2 > 0$$（或 $$\sigma > 0$$）均为未知参数。试求 $$(\mu, \sigma^2)$$（以及 $$(\mu, \sigma)$$）的 MLE，并用两种方法验证所求驻点确为全局唯一最大值点。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**公共准备：似然方程与唯一内部驻点（P35）**

联合似然函数与对数似然函数（以 $$(\mu, \sigma^2)$$ 为参数，原讲义亦记 $$\ell(\mu, \sigma \mid x)$$）为：

$$
L(\mu, \sigma^2 \mid x) = \frac{1}{(2\pi\sigma^2)^{n/2}} \exp\!\left(-\frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2\right),
$$

$$
\ell(\mu, \sigma^2 \mid x) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2.
$$

分别对 $$\mu$$ 与 $$\sigma^2$$ 求一阶偏导数并令其为零：

$$
\frac{\partial \ell}{\partial \mu} = \frac{1}{\sigma^2}\sum_{i=1}^n (x_i - \mu) = 0, \qquad
  \frac{\partial \ell}{\partial (\sigma^2)} = -\frac{n}{2\sigma^2} + \frac{1}{2\sigma^4}\sum_{i=1}^n (x_i - \mu)^2 = 0.
$$

由第一式立即解出 $$\hat{\mu} = \bar{x}$$；将其代入第二式，得参数空间内部 $$\mathbb{R} \times (0, \infty)$$ 上<strong>唯一</strong>的驻点：

$$
\hat{\mu} = \bar{x}, \qquad \hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2.
$$

**证法一：轮廓似然降维法（Profile Likelihood Reduction，P36）**

核心思想是先固定 $$\sigma^2 > 0$$ 对 $$\mu$$ 全局最大化，再把二维问题彻底压扁成一维问题：

1.  对任意固定的 $$\sigma^2 > 0$$，由于 $$\sum_{i=1}^n (x_i - \mu)^2 = \sum_{i=1}^n (x_i - \bar{x})^2 + n(\bar{x} - \mu)^2 \ge \sum_{i=1}^n (x_i - \bar{x})^2$$，故对一切 $$\mu \in \mathbb{R}$$ 恒有

    $$
    L(\mu, \sigma^2 \mid x) \le L(\bar{x}, \sigma^2 \mid x),
    $$

    且仅当 $$\mu = \bar{x}$$ 时取等。

2.  因此全局最大化 $$L(\mu, \sigma^2 \mid x)$$ 等价于在 $$\sigma^2 \in (0, \infty)$$ 上最大化一元函数（令 $$S := \sum_{i=1}^n (x_i - \bar{x})^2 > 0$$）：

    $$
    g(\sigma^2) := (\sigma^2)^{-n/2} \exp\!\left(-\frac{S}{2\sigma^2}\right).
    $$

    对其对数 $$\log g(\sigma^2) = -\frac{n}{2}\log(\sigma^2) - \frac{S}{2\sigma^2}$$ 求导，得

    $$
    \frac{d}{d(\sigma^2)}\log g(\sigma^2) = \frac{S - n\sigma^2}{2(\sigma^2)^2}.
    $$

    当 $$0 < \sigma^2 < S/n$$ 时导数严格为正（单调递增），当 $$\sigma^2 > S/n$$ 时导数严格为负（单调递减），并且两端边界极限均为 $$\lim_{\sigma^2 \downarrow 0} g(\sigma^2) = 0$$（指数衰减压过幂函数发散）与 $$\lim_{\sigma^2 \to \infty} g(\sigma^2) = 0$$。故 $$g(\sigma^2)$$ 在 $$\hat{\sigma}^2 = S/n$$ 处取得唯一全局最大值！

综上，$$\big(\bar{X},\, n^{-1}\sum_{i=1}^n (X_i - \bar{X})^2\big)$$ 是 $$(\mu, \sigma^2)$$ 的全局唯一 MLE；由同变性，$$\hat{\sigma} = \sqrt{n^{-1}\sum_{i=1}^n (X_i - \bar{X})^2}$$ 也是标准差 $$\sigma$$ 的全局唯一 MLE。

**证法二：二元微积分与 Hessian 矩阵判定法（P37–P40）**

下面系统演示二元函数 $$H(\theta_1, \theta_2)$$（此处取 $$H(\mu, \sigma^2) = \ell(\mu, \sigma^2 \mid x)$$）验证局部极大值并推广至全局极大值的完整步骤：

1.  <strong>一般二元局部极大值的充分条件（P37–P39）</strong>：要验证 $$(\hat{\theta}_1, \hat{\theta}_2)$$ 为开域上二阶连续可微函数 $$H(\theta_1, \theta_2)$$ 的局部严格极大值点，需检查三个条件（等价于 Hessian 矩阵 $$\nabla^2 H(\hat{\theta}_1, \hat{\theta}_2)$$ 严格负定）：

    -   <strong>(1)</strong> 一阶偏导全为零：$$\left.\frac{\partial H}{\partial \theta_1}\right\vert_{(\hat{\theta}_1,\hat{\theta}_2)} = 0$$ 且 $$\left.\frac{\partial H}{\partial \theta_2}\right\vert_{(\hat{\theta}_1,\hat{\theta}_2)} = 0$$；

    -   <strong>(2)</strong> 主对角元二阶偏导至少一个（从而由下式推出两个均）严格为负：

        $$
        \left.\frac{\partial^2 H}{\partial \theta_1^2}\right\vert_{(\hat{\theta}_1,\hat{\theta}_2)} < 0
              \qquad \text{（或 } \left.\frac{\partial^2 H}{\partial \theta_2^2}\right\vert_{(\hat{\theta}_1,\hat{\theta}_2)} < 0\text{）；}
        $$

    -   <strong>(3)</strong> <strong>Hessian 矩阵行列式（Determinant of the Hessian）</strong>严格为正（原课件 P38 称其为二阶偏导的 Jacobian）：

        $$
        \det\!\begin{pmatrix}
                \dfrac{\partial^2 H}{\partial \theta_1^2} & \dfrac{\partial^2 H}{\partial \theta_1 \partial \theta_2} \\[8pt]
                \dfrac{\partial^2 H}{\partial \theta_1 \partial \theta_2} & \dfrac{\partial^2 H}{\partial \theta_2^2}
              \end{pmatrix}\Bigg\vert_{(\hat{\theta}_1,\hat{\theta}_2)}
              = \left.\left[\frac{\partial^2 H}{\partial \theta_1^2}\frac{\partial^2 H}{\partial \theta_2^2} - \left(\frac{\partial^2 H}{\partial \theta_1 \partial \theta_2}\right)^2\right]\right\vert_{(\hat{\theta}_1,\hat{\theta}_2)} > 0.
        $$

    （4）<strong>升级为全局极大值（P39）</strong>：确认满足上述条件后，还必须核查该驻点在参数域内部<strong>唯一</strong>，且在所有无穷远及边界处不存在更大的极限值。

2.  <strong>代入正态对数似然检验（P40）</strong>：计算 $$\ell(\mu, \sigma^2 \mid x)$$ 的全部二阶偏导数：

    $$
    \frac{\partial^2 \ell}{\partial \mu^2} = -\frac{n}{\sigma^2}, \qquad
        \frac{\partial^2 \ell}{\partial (\sigma^2)^2} = \frac{n}{2\sigma^4} - \frac{1}{\sigma^6}\sum_{i=1}^n (x_i - \mu)^2, \qquad
        \frac{\partial^2 \ell}{\partial \mu\,\partial(\sigma^2)} = -\frac{1}{\sigma^4}\sum_{i=1}^n (x_i - \mu).
    $$

    在唯一驻点 $$(\hat{\mu}, \hat{\sigma}^2) = \big(\bar{x},\, \frac{1}{n}\sum_{i=1}^n (x_i-\bar{x})^2\big)$$ 处代入求值（注意 $$\sum_{i=1}^n (x_i - \bar{x}) = 0$$ 且 $$\sum_{i=1}^n (x_i-\bar{x})^2 = n\hat{\sigma}^2$$）：

    $$
    \begin{align*}
        \left.\frac{\partial^2 \ell}{\partial \mu^2}\right\vert_{(\hat{\mu},\hat{\sigma}^2)} &= -\frac{n}{\hat{\sigma}^2} < 0, \qquad
        \left.\frac{\partial^2 \ell}{\partial \mu\,\partial(\sigma^2)}\right\vert_{(\hat{\mu},\hat{\sigma}^2)} = 0, \\
        \left.\frac{\partial^2 \ell}{\partial (\sigma^2)^2}\right\vert_{(\hat{\mu},\hat{\sigma}^2)} &= \frac{n}{2\hat{\sigma}^4} - \frac{n\hat{\sigma}^2}{\hat{\sigma}^6} = -\frac{n}{2\hat{\sigma}^4} < 0.
      \end{align*}
    $$

    于是 Hessian 矩阵行列式为：

    $$
    \det\big(\nabla^2 \ell(\hat{\mu}, \hat{\sigma}^2)\big) = \left(-\frac{n}{\hat{\sigma}^2}\right)\left(-\frac{n}{2\hat{\sigma}^4}\right) - 0^2 = \frac{n^2}{2\hat{\sigma}^6} > 0!
    $$

    最后检查边界与无穷远行为：对任意 $$(\mu, \sigma^2) \in \mathbb{R} \times (0, \infty)$$，若让 $$\sigma^2 \downarrow 0$$（注意 $$\sum (x_i-\mu)^2 \ge S > 0$$）或 $$\sigma^2 \to \infty$$，均有 $$\ell(\mu, \sigma^2) \to -\infty$$；而若 $$\vert\mu - \bar{x}\vert \to \infty$$，即使对每个 $$\mu$$ 取最优方差 $$\sigma^2(\mu) = \frac{1}{n}\sum (x_i-\mu)^2 \ge (\mu-\bar{x})^2$$，仍有 $$\ell(\mu, \sigma^2) \le -\frac{n}{2}\log(2\pi e) - \frac{n}{2}\log(\mu-\bar{x})^2 \to -\infty$$。这排除了在无穷远或边界 $$\sigma^2=0$$ 处存在更大值的可能，从而严格确立 $$(\hat{\mu}, \hat{\sigma}^2)$$ 为全局唯一 MLE。

</details>

<div class="supp" markdown="1">

**直觉　为何二元函数一定要看 $$\frac{\partial^2 H}{\partial\theta_1^2} < 0$$ 和 $$\det(\nabla^2 H) > 0$$？**

多元微积分告诉我们，一个 $$2\times 2$$ 对称矩阵 $$A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$$ 严格负定，等价于其一阶顺序主子式 $$a < 0$$ 且二阶顺序主子式 $$ac - b^2 > 0$$（这也自动强制 $$c < 0$$，因为 $$ac > b^2 \ge 0$$ 说明 $$a$$ 与 $$c$$ 必同号）。此外，顺带一提：在 $$(\hat{\mu},\hat{\sigma}^2)$$ 处混合偏导数为 $$0$$ 并不是巧合——它预示着正态分布中 $$\mu$$ 与 $$\sigma^2$$ 的<strong>Fisher 信息正交</strong>（$$\hat{\mu}=\bar{X}$$ 与 $$\hat{\sigma}^2$$ 相互独立）！

</div>

## 3.5 Cramér–Rao 下界及其可达性

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=21) · [本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<p id="L3-m4" class="stats-module" markdown="span">模块 4　·　P41–56　·　Cramér–Rao Lower Bound &amp; Attainability</p>

本模块对应第 41 至 56 页（P41–P56）。找到了诸如 MOM 或 MLE 之类的估计量之后，我们自然要追问：在所有无偏（或给定期望函数）的估计量中，方差究竟能压到多低？<strong>Cramér–Rao 不等式</strong>给出了任何正则模型下估计量方差的“物理下限”。我们将从单参数定理与 Cauchy–Schwarz 证明讲起，推导两枚实用推论（i.i.d. 分解与二阶导等价式），用 Leibniz 法则剖析 $$\mathrm{Uniform}(0,\theta)$$ 为什么突破下界，推广到多维参数矩阵形式，并最终用相关性引理完全刻画“何时能够取到等号”。

<h3 id="L3-41" markdown="span">P41–46　Cramér–Rao 不等式（Theorem 7.3.9）及其两大推论</h3>

<div id="c28" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem 7.3.9：Cramér–Rao 不等式（P41）</h4>

设随机样本 $$X = (X_1, \dots, X_n)$$ 具有联合密度（或联合概率质量函数）$$f(\mathbf{x} \mid \theta)$$，其中 $$\theta \in \Omega \subset \mathbb{R}$$ 为一维未知参数。设 $$W = W(X_1, \dots, X_n)$$ 为任意满足有限方差 $$\operatorname{Var}_\theta(W(X)) < \infty$$ 且满足积分号下可微条件

$$
\frac{\partial}{\partial \theta} \mathbb{E}_\theta[W(X)]
  = \int \frac{\partial}{\partial \theta}\big[W(\mathbf{x}) f(\mathbf{x} \mid \theta)\big]\,d\mathbf{x}
$$

的估计量（离散情形将积分号换为求和）。则在关于 $$f(\mathbf{x} \mid \theta)$$ 的光滑性（正则）假设下，有：

$$
\operatorname{Var}_\theta(W(X)) \ge \frac{\Big(\dfrac{\partial}{\partial \theta}\mathbb{E}_\theta[W(X)]\Big)^2}{\mathbb{E}_\theta\!\left[\left(\dfrac{\partial}{\partial \theta}\log f(X \mid \theta)\right)^2\right]}
  = \frac{\Big(\dfrac{\partial}{\partial \theta}\mathbb{E}_\theta[W(X)]\Big)^2}{I_n(\theta)},
$$

其中 $$I_n(\theta) := \mathbb{E}_\theta\!\left[\left(\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right)^2\right] = \operatorname{Var}_\theta\!\left(\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right)$$ 称为（一维参数下的全样本）<strong>Fisher 信息量（Fisher information）</strong>。

</div>

<div class="supp" markdown="1">

**直觉　读懂 Cramér–Rao 分式的上下结构（结合 P41 课堂批注）**

-   <strong>分母与估计量 $$W$$ 无关</strong>：$$I_n(\theta)$$ 完全由总体分布族 $$f(\cdot \mid \theta)$$ 自身的光滑度与陡峭度决定，它不依赖于你具体选用哪个估计量 $$W$$！信息量 $$I_n(\theta)$$ 越大，说明分布随 $$\theta$$ 变化越敏感，数据携带的信息越丰富，方差下限就越低。
-   <strong>分子刻画估计目标的斜率</strong>：若记 $$\tau(\theta) = \mathbb{E}_\theta[W(X)]$$，分子就是 $$[\tau'(\theta)]^2$$。特别地，当 $$W$$ 是 $$\theta$$ 的无偏估计时（$$\tau(\theta) = \theta$$），分子直接等于 $$1$$。
-   <strong>一维参数下 $$I_n(\theta)$$ 是标量</strong>：仅当参数 $$\theta$$ 为多维向量时，Fisher 信息才是矩阵（见 P49）。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>Theorem 7.3.9 的 Cauchy–Schwarz 证明（P42–P44）</strong>： 对任意两个有限二阶矩随机变量 $$U$$ 和 $$V$$，Cauchy–Schwarz 不等式给出 $$[\operatorname{Cov}(U, V)]^2 \le \operatorname{Var}(U)\operatorname{Var}(V)$$，整理（当 $$\operatorname{Var}(V)>0$$ 时）即得：

$$
\operatorname{Var}(U) \ge \frac{[\operatorname{Cov}(U, V)]^2}{\operatorname{Var}(V)}.
$$

该证明的巧妙之处在于取 $$U = W(X)$$，并取 $$V = \dfrac{\partial}{\partial \theta}\log f(X \mid \theta)$$（即对数似然的导数，称为得分变量）：

1.  <strong>计算 $$\mathbb{E}_\theta[U V]$$</strong>：利用积分与求导可交换假设及 $$\frac{\partial \log f}{\partial\theta} = \frac{1}{f}\frac{\partial f}{\partial\theta}$$，有（P43）：

    $$
    \begin{align*}
        \frac{\partial}{\partial \theta}\mathbb{E}_\theta[W(X)]
        &= \int W(\mathbf{x})\left[\frac{\partial}{\partial \theta} f(\mathbf{x} \mid \theta)\right] d\mathbf{x} \\
        &= \int W(\mathbf{x})\left[\frac{\partial}{\partial \theta}\log f(\mathbf{x} \mid \theta)\right] f(\mathbf{x} \mid \theta)\,d\mathbf{x}
        = \mathbb{E}_\theta\!\left[W(X)\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right].
      \end{align*}
    $$

2.  <strong>得分变量的期望为零</strong>：在上述等式中取常函数 $$W(X) \equiv 1$$（由正则条件 $$\int f(\mathbf{x}\mid\theta)\,d\mathbf{x} \equiv 1$$ 可在积分号下求导），得：

    $$
    \begin{align*}
        \mathbb{E}_\theta\!\left[\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right]
        &= \int f(\mathbf{x}\mid\theta)\frac{\partial \log f(\mathbf{x}\mid\theta)}{\partial \theta}\,d\mathbf{x} \\
        &= \int \frac{\partial f(\mathbf{x}\mid\theta)}{\partial \theta}\,d\mathbf{x}
        = \frac{\partial}{\partial \theta}\int f(\mathbf{x}\mid\theta)\,d\mathbf{x}
        = \frac{\partial}{\partial \theta}(1) = 0.
      \end{align*}
    $$

3.  <strong>计算协方差与得分方差（P43–P44）</strong>：因为 $$\mathbb{E}_\theta[V] = 0$$，所以

    $$
    \operatorname{Cov}_\theta\!\left(W(X),\,\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right)
        = \mathbb{E}_\theta[W(X)V] - \mathbb{E}_\theta[W(X)]\cdot 0
        = \frac{\partial}{\partial \theta}\mathbb{E}_\theta[W(X)],
    $$

    且

    $$
    \operatorname{Var}_\theta\!\left(\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right)
        = \mathbb{E}_\theta\!\left[\left(\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right)^2\right] - 0^2
        = I_n(\theta).
    $$

    代回 Cauchy–Schwarz 不等式 $$\operatorname{Var}_\theta(W(X)) \ge [\operatorname{Cov}_\theta(W,V)]^2 / \operatorname{Var}_\theta(V)$$，即完成证明。

在此基础上，P45–P46 给出两条在解题与计算中最常用的推论：

</details>

<div id="c29" class="theorem" markdown="1">

<h4 markdown="span">结论　Corollary 1：i.i.d. 样本下的信息可加性与无偏特例（P45）</h4>

若 $$X_1, \dots, X_n$$ 独立同分布于边际密度 $$f(x_1 \mid \theta)$$，且满足 Theorem 7.3.9 的条件，则全样本 Fisher 信息量等于单次观测信息量 $$I_1(\theta) := \mathbb{E}_\theta\!\left[\left(\frac{\partial}{\partial \theta}\log f(X_1\mid\theta)\right)^2\right]$$ 的 $$n$$ 倍：

$$
I_n(\theta) = \mathbb{E}_\theta\!\left[\left(\frac{\partial}{\partial \theta}\log \prod_{i=1}^n f(X_i\mid\theta)\right)^2\right]
  = \sum_{i=1}^n \mathbb{E}_\theta\!\left[\left(\frac{\partial}{\partial \theta}\log f(X_i\mid\theta)\right)^2\right] = n I_1(\theta)
$$

（因为各 i.i.d. 分量均值为 $$0$$ 且相互独立，交叉项期望为零）。从而：

$$
\operatorname{Var}_\theta(W(X)) \ge \frac{\Big(\dfrac{\partial}{\partial \theta}\mathbb{E}_\theta[W(X)]\Big)^2}{n\,\mathbb{E}_\theta\!\left[\left(\dfrac{\partial}{\partial \theta}\log f(X_1 \mid \theta)\right)^2\right]}.
$$

特别地，若 $$W(X)$$ 是 $$\theta$$ 的<strong>无偏估计量</strong>（$$\mathbb{E}_\theta[W(X)] = \theta$$），则：

$$
\operatorname{Var}_\theta(W(X)) \ge \frac{1}{I_n(\theta)} = \frac{1}{n I_1(\theta)}.
$$

</div>

<div id="c30" class="theorem" markdown="1">

<h4 markdown="span">结论　Corollary 2：简化计算 Fisher 信息的二阶导数恒等式（P46）</h4>

若单次观测（或全样本）密度 $$f(x \mid \theta)$$ 满足二次求导与积分可交换条件

$$
\frac{\partial}{\partial \theta}\mathbb{E}_\theta\!\left[\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right]
  = \int \frac{\partial}{\partial \theta}\!\left[\frac{\partial \log f(x \mid \theta)}{\partial \theta} f(x \mid \theta)\right] dx,
$$

则 Fisher 信息量等于对数密度二阶导数的负期望：

$$
\mathbb{E}_\theta\!\left[\left(\frac{\partial}{\partial \theta}\log f(X \mid \theta)\right)^2\right]
  = -\mathbb{E}_\theta\!\left[\frac{\partial^2}{\partial \theta^2}\log f(X \mid \theta)\right].
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

根据商的求导法则计算二阶对数导数：

$$
\begin{align*}
  \frac{\partial^2}{\partial \theta^2}\log f(x \mid \theta)
  &= \frac{\partial}{\partial \theta}\!\left(\frac{\frac{\partial}{\partial \theta}f(x \mid \theta)}{f(x \mid \theta)}\right)
  = \frac{\frac{\partial^2}{\partial \theta^2}f(x \mid \theta)}{f(x \mid \theta)}
  - \left(\frac{\frac{\partial}{\partial \theta}f(x \mid \theta)}{f(x \mid \theta)}\right)^2 \\
  &= \frac{\frac{\partial^2}{\partial \theta^2}f(x \mid \theta)}{f(x \mid \theta)}
  - \left(\frac{\partial}{\partial \theta}\log f(x \mid \theta)\right)^2.
\end{align*}
$$

对两边关于 $$f(x \mid \theta)$$ 取数学期望。第一项的期望在积分号下二次可微条件成立时恰好为零：

$$
\begin{align*}
  \mathbb{E}_\theta\!\left[\frac{\frac{\partial^2}{\partial \theta^2}f(X \mid \theta)}{f(X \mid \theta)}\right]
  &= \int f(x \mid \theta)\cdot \frac{\frac{\partial^2}{\partial \theta^2}f(x \mid \theta)}{f(x \mid \theta)}\,dx \\
  &= \int \frac{\partial^2 f(x \mid \theta)}{\partial \theta^2}\,dx
  = \frac{\partial^2}{\partial \theta^2}\int f(x \mid \theta)\,dx
  = \frac{\partial^2}{\partial \theta^2}(1) = 0.
\end{align*}
$$

移项即得 $$\mathbb{E}_\theta\!\left[\left(\frac{\partial}{\partial \theta}\log f(X\mid\theta)\right)^2\right] = -\mathbb{E}_\theta\!\left[\frac{\partial^2}{\partial \theta^2}\log f(X\mid\theta)\right]$$。考试时算二阶导数的期望往往比算一阶导数平方的期望容易得多！

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW6 第 4 题　寻找能达到方差下界的估计目标](/statistics/ch03-10.html#hw6q4)</p>

<h3 id="L3-47" markdown="span">P47–48　关键假设检验：Leibniz 法则与非正则反例 $$\mathrm{Uniform}(0,\theta)$$</h3>

Cramér–Rao 不等式能成立，最关键的命门在于<strong>“积分与求导可以交换顺序”</strong>。如果分布的支撑集（support）本身随 $$\theta$$ 移动，这一前提就会彻底崩溃！

<div id="c31" class="theorem" markdown="1">

<h4 markdown="span">结论　Leibniz 积分号下求导法则（Leibniz's Rule，P47）</h4>

若函数 $$g(x, \theta)$$ 以及积分限 $$a(\theta), b(\theta)$$ 关于 $$\theta$$ 连续可微，则变限积分的导数多出了两个边界项：

$$
\frac{\partial}{\partial \theta}\int_{a(\theta)}^{b(\theta)} g(x, \theta)\,dx
  = g(b(\theta), \theta)\frac{\partial b(\theta)}{\partial \theta}
  - g(a(\theta), \theta)\frac{\partial a(\theta)}{\partial \theta}
  + \int_{a(\theta)}^{b(\theta)} \frac{\partial}{\partial \theta} g(x, \theta)\,dx.
$$

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　非正则反例：$$\mathrm{Uniform}(0, \theta)$$ 为何不满足 CRLB（P47–P48）</h4>

以 $$n=1$$（同理推广至一般 $$n$$）为例，设 $$X \sim \mathrm{Uniform}(0, \theta)$$，密度为 $$f(x \mid \theta) = \frac{1}{\theta}\mathbf{1}(0 < x < \theta)$$。利用 Leibniz 法则检验 $$\frac{\partial}{\partial \theta}\mathbb{E}_\theta[h(X)]$$ 与 $$\int \frac{\partial}{\partial \theta}[h(x)f(x\mid\theta)]\,dx$$ 是否相等，并说明为什么其无偏估计量 $$\frac{n+1}{n}X_{(n)}$$ 的方差能突破形式上的 Cramér–Rao 下界。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由于密度 $$f(x \mid \theta)$$ 仅在 $$(0, \theta)$$ 上非零，对任意函数 $$h(x)$$，其期望的真实导数为：

$$
\frac{\partial}{\partial \theta}\mathbb{E}_\theta[h(X)]
  = \frac{\partial}{\partial \theta}\int_0^\theta h(x)\frac{1}{\theta}\,dx
  = \frac{h(\theta)}{\theta} + \int_0^\theta h(x)\frac{\partial}{\partial \theta}\!\left(\frac{1}{\theta}\right)dx.
$$

而如果错误地把 $$\frac{\partial}{\partial\theta}$$ 直接塞进固定区间积分里，只能得到第二项 $$\int_0^\theta h(x)\frac{\partial f(x\mid\theta)}{\partial\theta}\,dx$$！除非边界项 $$h(\theta)/\theta = 0$$ 对所有 $$\theta$$ 恒成立，否则两者绝不相等。

-   若直接套用形式公式算 $$\mathrm{Uniform}(0,\theta)$$ 的单观测得分：$$\frac{\partial}{\partial\theta}\log(1/\theta) = -1/\theta$$，形式信息量为 $$n/\theta^2$$，看似给出方差下界 $$\theta^2/n$$。
-   然而，由 Example 4 知样本最大值 $$X_{(n)}$$ 构成的修正统计量 $$W = \frac{n+1}{n}X_{(n)}$$ 是 $$\theta$$ 的无偏估计，其实际方差低至更优的 $$O(n^{-2})$$ 阶：$$\operatorname{Var}_\theta(W) = \frac{\theta^2}{n(n+2)} \ll \frac{\theta^2}{n}$$！这并不与 Theorem 7.3.9 矛盾，因为<strong>支撑集依赖 $$\theta$$ 破坏了积分求导交换前提</strong>（甚至 $$\mathbb{E}_\theta[\frac{\partial}{\partial\theta}\log f] = -1/\theta \ne 0$$）。

</details>

<h3 id="L3-49" markdown="span">P49–50　多元参数版本的 Cramér–Rao 不等式</h3>

当未知参数 $$\theta = (\theta_1, \dots, \theta_m)^\top \in \Omega \subset \mathbb{R}^m$$ 是 $$m$$ 维向量时，方差推广为协方差矩阵，不等号推广为<strong>矩阵的半正定序（Loewner order）</strong>：$$A \ge B$$ 表示 $$A - B$$ 为半正定矩阵（即对任意向量 $$c \in \mathbb{R}^m$$，有 $$c^\top (A-B) c \ge 0$$）。

<div id="c32" class="theorem" markdown="1">

<h4 markdown="span">结论　多元 Cramér–Rao 不等式（P49–P50）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} f(x \mid \theta)$$（记全样本为 $$X$$，联合密度为 $$f(\mathbf{x} \mid \theta)$$），$$\theta \in \Omega \subset \mathbb{R}^m$$。设 $$W(X) \in \mathbb{R}^m$$ 是满足正则（积分号下可微）条件且协方差矩阵有限的向量估计量，令 $$I_n(\theta)$$ 为 $$m \times m$$ 的全样本 Fisher 信息矩阵（假设可逆）：

$$
I_n(\theta) = \mathbb{E}_\theta\!\left[\left(\frac{\partial \log f(X \mid \theta)}{\partial \theta}\right)\left(\frac{\partial \log f(X \mid \theta)}{\partial \theta}\right)^\top\right]
  = \operatorname{Cov}_\theta\!\left(\frac{\partial \log f(X \mid \theta)}{\partial \theta}\right).
$$

（其中 $$\frac{\partial \log f}{\partial\theta}$$ 记为 $$m\times 1$$ 列梯度向量。）设矩阵 $$D(\theta) = \frac{\partial \mathbb{E}_\theta[W(X)]}{\partial \theta^\top}$$ 为 $$\mathbb{E}_\theta[W(X)]$$ 关于 $$\theta$$ 的 $$m \times m$$ Jacobian 矩阵（$$(i,j)$$ 元为 $$\frac{\partial \mathbb{E}_\theta[W_i]}{\partial \theta_j}$$），则如下矩阵不等式在半正定意义下成立：

$$
\operatorname{Cov}_\theta(W(X)) \ge D(\theta)\,[I_n(\theta)]^{-1}\,D(\theta)^\top.
$$

（若沿用列梯度记法将 $$\frac{\partial \mathbb{E}_\theta W}{\partial \theta}$$ 记为 $$D(\theta)^\top$$，则写作 $$\left[\frac{\partial \mathbb{E}_\theta W}{\partial \theta}\right]^\top [I_n(\theta)]^{-1} \left[\frac{\partial \mathbb{E}_\theta W}{\partial \theta}\right]$$，P49。）

特别地，在 i.i.d. 情形下，若 $$\hat{\theta}$$ 是 $$\theta$$ 的<strong>无偏向量估计量</strong>（此时 $$D(\theta) = I_m$$ 为单位矩阵，且 $$I_n(\theta) = n I_1(\theta)$$），则（P50）：

$$
\operatorname{Cov}_\theta(\hat{\theta}) \ge \frac{1}{n}\,[I_1(\theta)]^{-1}
  = \frac{1}{n}\left[\operatorname{Cov}_\theta\!\left(\frac{\partial \log f(X_1 \mid \theta)}{\partial \theta}\right)\right]^{-1},
$$

即 $$\operatorname{Cov}_\theta(\hat{\theta}) - \frac{1}{n}[I_1(\theta)]^{-1}$$ 为半正定矩阵（从而每个分量的方差均满足 $$\operatorname{Var}_\theta(\hat{\theta}_j) \ge \frac{1}{n}([I_1(\theta)]^{-1})_{jj}$$）。

</div>

<h3 id="L3-51" markdown="span">P51–56　Cramér–Rao 下界何时可达？（Corollary 7.3.15 与相关引理）</h3>

Cramér–Rao 不等式的一个著名局限是：<strong>它不保证下界一定能取到（sharpness is not guaranteed）！</strong>（P51）

<div class="example" markdown="1">

<h4 markdown="span">例题　已知均值时正态样本方差 $$S^2$$ 未达 Cramér–Rao 下界（P51）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，假定均值 $$\mu$$ 已知，未知参数为 $$\theta = \sigma^2$$。求 $$\sigma^2$$ 的无偏估计量的 Cramér–Rao 下界，并检验通常的样本方差 $$S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$$ 是否达到该下界。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

先计算单观测对数密度关于 $$\sigma^2$$ 的导数：

$$
\log f(x \mid \sigma^2) = -\frac{1}{2}\log(2\pi) - \frac{1}{2}\log(\sigma^2) - \frac{(x - \mu)^2}{2\sigma^2},
$$

$$
\frac{\partial \log f(x \mid \sigma^2)}{\partial (\sigma^2)} = -\frac{1}{2\sigma^2} + \frac{(x - \mu)^2}{2\sigma^4}, \qquad
  \frac{\partial^2 \log f(x \mid \sigma^2)}{\partial (\sigma^2)^2} = \frac{1}{2\sigma^4} - \frac{(x - \mu)^2}{\sigma^6}.
$$

由 Corollary 2（注意 $$\mathbb{E}[(X-\mu)^2] = \sigma^2$$），二阶导数的期望与单样本 Fisher 信息量分别为：

$$
\mathbb{E}\!\left[\frac{\partial^2 \log f(X \mid \sigma^2)}{\partial (\sigma^2)^2}\right]
  = \frac{1}{2\sigma^4} - \frac{\sigma^2}{\sigma^6} = -\frac{1}{2\sigma^4},
  \qquad
  I_1(\sigma^2) = -\mathbb{E}\!\left[\frac{\partial^2 \log f}{\partial (\sigma^2)^2}\right] = \frac{1}{2\sigma^4}.
$$

因此，当 $$\mu$$ 已知时，任何 $$\sigma^2$$ 的无偏估计量 $$W$$ 满足：

$$
\operatorname{Var}(W \mid \mu, \sigma^2) \ge \frac{1}{n I_1(\sigma^2)} = \frac{2\sigma^4}{n}.
$$

另一方面，无偏样本方差 $$S^2$$ 满足 $$\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$$，因此其实际方差为

$$
\operatorname{Var}(S^2 \mid \mu, \sigma^2) = \frac{2\sigma^4}{n - 1} > \frac{2\sigma^4}{n},
$$

没有达到 $$\frac{2\sigma^4}{n}$$ 的下界！（注：当 $$\mu$$ 已知时，$$\tilde{\sigma}^2 = \frac{1}{n}\sum (X_i-\mu)^2$$ 确能达到 $$\frac{2\sigma^4}{n}$$；而当 $$\mu$$ 未知时，即使二元 CRLB 给出的 $$\sigma^2$$ 边际下界仍是 $$\frac{2\sigma^4}{n}$$，此时 $$S^2$$ 已是所有无偏估计中方差最小的 UMVUE，但没有任何无偏估计量能达到 $$\frac{2\sigma^4}{n}$$！）

那么，一个无偏估计量到底在什么精确条件下才能取到 [Cramér–Rao 下界](/statistics/ch03-05.html#c28)呢？

</details>

<div id="c33" class="theorem" markdown="1">

<h4 markdown="span">结论　Corollary 7.3.15：Cramér–Rao 下界可达的充要条件（P52）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} f(x \mid \theta)$$ 满足 Cramér–Rao 定理（Theorem 7.3.9）的所有正则条件，记联合似然函数为 $$L(\theta \mid x) = \prod_{i=1}^n f(x_i \mid \theta)$$。若 $$W(X) = W(X_1, \dots, X_n)$$ 是参数函数 $$g(\theta)$$ 的无偏估计量（且设 $$I_n(\theta) > 0$$、$$\operatorname{Var}_\theta(W) > 0$$），则 $$W(X)$$ 达到 Cramér–Rao 下界

$$
\operatorname{Var}_\theta(W(X)) = \frac{[g'(\theta)]^2}{I_n(\theta)}
$$

当且仅当存在仅依赖于 $$\theta$$ 的函数 $$a(\theta)$$，使得几乎处处成立：

$$
a(\theta)\big[W(X) - g(\theta)\big] = \frac{\partial}{\partial \theta}\log L(\theta \mid X).
$$

（当 $$g'(\theta) \ne 0$$ 时，两边对 $$W$$ 与得分求协方差即可看出 $$a(\theta) = \frac{I_n(\theta)}{g'(\theta)}$$。）

</div>

为严格证明 Corollary 7.3.15，我们先复习一个经典的概率引理（P53–P55）：

<div id="c34" class="theorem" markdown="1">

<h4 markdown="span">结论　相关系数取 $$\pm 1$$ 的充要条件引理（P53）</h4>

设随机变量 $$U, V$$ 具有有限正方差 $$\sigma_U = \sqrt{\operatorname{Var}(U)} > 0$$，$$\sigma_V = \sqrt{\operatorname{Var}(V)} > 0$$，定义相关系数 $$\rho_{UV} = \frac{\operatorname{Cov}(U, V)}{\sigma_U \sigma_V}$$。则：

1.  $$-1 \le \rho_{UV} \le 1$$；
2.  $$\vert\rho_{UV}\vert = 1$$ 当且仅当存在实数 $$a, b$$ 使得 $$\mathbb{P}(V = aU + b) = 1$$；进一步，若 $$\rho_{UV} = 1$$ 则 $$a > 0$$，若 $$\rho_{UV} = -1$$ 则 $$a < 0$$。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>相关系数引理的证明（P54–P55）</strong>： 构造关于实参数 $$t \in \mathbb{R}$$ 的非负二次函数（记 $$\mu_U = \mathbb{E}[U],\, \mu_V = \mathbb{E}[V]$$）：

$$
h(t) := \mathbb{E}\!\left[\big((U - \mu_U)t + (V - \mu_V)\big)^2\right]
  = \sigma_U^2 t^2 + 2\operatorname{Cov}(U, V) t + \sigma_V^2 \ge 0, \qquad \forall t \in \mathbb{R}.
$$

由于对所有 $$t \in \mathbb{R}$$ 都有 $$h(t) \ge 0$$ 且二次项系数 $$\sigma_U^2 > 0$$（开口向上的抛物线），该二次方程至多有一个实根，故判别式必非正：

$$
\Delta = \big(2\operatorname{Cov}(U, V)\big)^2 - 4\sigma_U^2\sigma_V^2 \le 0
  \iff -\sigma_U\sigma_V \le \operatorname{Cov}(U, V) \le \sigma_U\sigma_V
  \iff -1 \le \rho_{UV} \le 1.
$$

当 $$\vert\rho_{UV}\vert = 1$$ 时，$$\Delta = 0$$，抛物线 $$h(t)$$ 在顶点 $$t_0 = -\frac{\operatorname{Cov}(U,V)}{\sigma_U^2}$$ 处取到唯一零点 $$h(t_0) = 0$$。因为非负随机变量 $$\big[(U-\mu_U)t_0 + (V-\mu_V)\big]^2$$ 的期望为 $$0$$ 当且仅当它以概率 $$1$$ 等于 $$0$$，所以：

$$
\mathbb{P}\!\left((U - \mu_U)t_0 + (V - \mu_V) = 0\right) = 1
  \iff \mathbb{P}(V = aU + b) = 1,
$$

其中 $$a = -t_0 = \frac{\operatorname{Cov}(U,V)}{\sigma_U^2} = \rho_{UV}\frac{\sigma_V}{\sigma_U}$$，$$b = \mu_V + \mu_U t_0$$。显然 $$\rho_{UV} = 1 \implies a > 0$$，$$\rho_{UV} = -1 \implies a < 0$$。反之，若 $$\mathbb{P}(V = aU + b) = 1$$（$$a \ne 0$$），直接计算得 $$\rho_{UV} = \operatorname{sgn}(a) \in \{-1, 1\}$$。

</details>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>Corollary 7.3.15（[Cramér–Rao 下界](/statistics/ch03-05.html#c28)可达性）的证明（P56）</strong>： 由 Theorem 7.3.9 的证明，Cramér–Rao 不等式正是对 $$U = W(X)$$ 与 $$V = \frac{\partial}{\partial\theta}\log L(\theta\mid X)$$ 应用 Cauchy–Schwarz 不等式：

$$
\left[\operatorname{Cov}_\theta\!\left(W(X),\, \frac{\partial}{\partial \theta}\log L(\theta \mid X)\right)\right]^2
  \le \operatorname{Var}_\theta(W(X))\,\operatorname{Var}_\theta\!\left(\frac{\partial}{\partial \theta}\log L(\theta \mid X)\right).
$$

（当 $$\operatorname{Var}_\theta(W)>0$$ 时）等号成立当且仅当相关系数 $$\vert\rho_{UV}\vert = 1$$。由上述引理（由于函数关系依赖参数 $$\theta$$，系数记为 $$a(\theta)$$ 与 $$c(\theta)$$），这等价于以概率 $$1$$ 有线性关系：

$$
\frac{\partial}{\partial \theta}\log L(\theta \mid X) = a(\theta)W(X) + c(\theta).
$$

对等式两边求 $$\mathbb{E}_\theta$$：左边得分函数的期望为 $$0$$，右边由于 $$\mathbb{E}_\theta[W(X)] = g(\theta)$$ 而等于 $$a(\theta)g(\theta) + c(\theta)$$，从而必定有 $$c(\theta) = -a(\theta)g(\theta)$$，即：

$$
\frac{\partial}{\partial \theta}\log L(\theta \mid X) = a(\theta)\big[W(X) - g(\theta)\big].
$$

（反之，若在 $$I_n(\theta)>0$$ 下该式以概率 $$1$$ 成立，则必有 $$a(\theta)\ne 0$$，直接求方差与协方差即可验证 $$\operatorname{Var}_\theta(W) = I_n(\theta)/a(\theta)^2 = [g'(\theta)]^2/I_n(\theta)$$ 成立；若需在 $$I_n(\theta)>0$$ 下同时涵盖 $$\operatorname{Var}_\theta(W)=0$$ 的常值退化情形，应改写为 $$W(X) - g(\theta) = b(\theta)\frac{\partial}{\partial \theta}\log L(\theta \mid X)$$ 并允许 $$b(\theta)=0$$。）

</details>

<div class="supp" markdown="1">

**直觉　这个充要条件和“指数族”有什么关系？**

把上式两边关于 $$\theta$$ 积分一下，你会立刻发现：$$\log L(\theta \mid X) = A(\theta) W(X) + B(\theta) + h(X)$$！也就是说，<strong>存在达到 Cramér–Rao 下界的无偏估计量，实质上意味着总体分布必须属于单参数指数族（exponential family），并且被估计量恰好是自然参数对应的充分统计量 $$W(X)$$ 的期望！</strong> 如果一个分布不是指数族（或者你要估计的不是期望参数，如 $$\mu^2$$ 或 $$\sigma^2$$ 在 $$\mu$$ 未知时），Cramér–Rao 下界就几乎不可能达到——此时必须依靠 Module 5 的 Rao–Blackwell 与 Lehmann–Scheffé 理论去寻找真正的“最佳无偏估计量（UMVUE）”。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW6 第 4 题　寻找能达到方差下界的估计目标](/statistics/ch03-10.html#hw6q4)</p>

## 3.6 最佳无偏估计与 UMVUE

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=28) · [本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<p id="L3-m5" class="stats-module" markdown="span">模块 5　·　P57–77　·　MSE Decomposition, Rao–Blackwell &amp; Lehmann–Scheffé Theorem</p>

本模块对应第 57 至 77 页（P57–P77），回答“有限样本下怎样评价一个估计量，以及如何系统找出最好的无偏估计量”这一核心问题。我们先给出均方误差（MSE）的经典<strong>偏差–方差分解</strong>（补全 P58 黑板证明），引入<strong>一致最小方差无偏估计量（UMVUE）</strong>的定义，然后用<strong>Rao–Blackwell 定理</strong>将搜索范围压缩到充分统计量，借助<strong>零无偏估计不相关定理</strong>看清 UMVUE 的几何本质（并用 $$\mathrm{Uniform}(\theta,\theta+1)$$ 给出反例），最后用<strong>完备性</strong>与 <strong>Lehmann–Scheffé 定理</strong>一锤定音，解决两个经典求解实例。

<h3 id="L3-57" markdown="span">P57–60　均方误差（MSE）、偏差–方差分解与 UMVUE 定义</h3>

<div id="c35" class="definition" markdown="1">

<h4 markdown="span">定义　均方误差（MSE）、偏差（Bias）与方差（Variance）（P57–P58）</h4>

设 $$\hat{\theta} = \hat{\theta}(X_1, \dots, X_n)$$ 是参数 $$\theta$$ 的一个点估计量（对于一般目标函数 $$\tau(\theta)$$，将下式中的 $$\theta$$ 替换为 $$\tau(\theta)$$ 即可）。

1.  <strong>均方误差（Mean Squared Error, MSE）</strong>：

    $$
    \operatorname{MSE}_\theta(\hat{\theta}) = \mathbb{E}_\theta\!\left[(\hat{\theta} - \theta)^2\right]
        = \int \cdots \int \big(\hat{\theta}(x_1, \dots, x_n) - \theta\big)^2 p(x_1;\theta)\cdots p(x_n;\theta)\,dx_1\cdots dx_n.
    $$

2.  <strong>偏差（Bias）</strong>：$$B_\theta(\hat{\theta}) = \mathbb{E}_\theta(\hat{\theta}) - \theta$$。若对一切 $$\theta \in \Omega$$ 均有 $$B_\theta(\hat{\theta}) = 0$$（即 $$\mathbb{E}_\theta(\hat{\theta}) = \theta$$），称 $$\hat{\theta}$$ 为<strong>无偏估计量（unbiased estimator）</strong>。

3.  <strong>方差（Variance）</strong>：$$V_\theta(\hat{\theta}) = \operatorname{Var}_\theta(\hat{\theta}) = \mathbb{E}_\theta\!\left[(\hat{\theta} - \mathbb{E}_\theta(\hat{\theta}))^2\right]$$。

</div>

<div id="c36" class="theorem" markdown="1">

<h4 markdown="span">结论　MSE 偏差–方差分解定理（P58，补全黑板证明）</h4>

对任意具有有限二阶矩的估计量 $$\hat{\theta}$$，其均方误差恒等于偏差的平方加上方差：

$$
\operatorname{MSE}_\theta(\hat{\theta}) = \big[B_\theta(\hat{\theta})\big]^2 + V_\theta(\hat{\theta})
  = \big(\mathbb{E}_\theta(\hat{\theta}) - \theta\big)^2 + \operatorname{Var}_\theta(\hat{\theta}).
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

在 $$(\hat{\theta} - \theta)^2$$ 中添减同一中心化项 $$\mathbb{E}_\theta(\hat{\theta})$$ 再展开求期望（记 $$\mu_{\hat{\theta}} := \mathbb{E}_\theta(\hat{\theta})$$）：

$$
\begin{align*}
  \operatorname{MSE}_\theta(\hat{\theta})
  &= \mathbb{E}_\theta\!\left[\big((\hat{\theta} - \mu_{\hat{\theta}}) + (\mu_{\hat{\theta}} - \theta)\big)^2\right] \\
  &= \mathbb{E}_\theta\!\left[(\hat{\theta} - \mu_{\hat{\theta}})^2\right]
   + 2(\mu_{\hat{\theta}} - \theta)\,\mathbb{E}_\theta\!\left[\hat{\theta} - \mu_{\hat{\theta}}\right]
   + (\mu_{\hat{\theta}} - \theta)^2 \\
  &= \operatorname{Var}_\theta(\hat{\theta}) + 0 + \big[B_\theta(\hat{\theta})\big]^2 = B^2 + V,
\end{align*}
$$

其中交叉项 $$\mathbb{E}_\theta[\hat{\theta} - \mathbb{E}_\theta(\hat{\theta})] = 0$$。

</details>

<aside class="stats-lab" id="lab-L3-57" data-lab="L3-57" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>一点偏差能换来多少方差？</h4>

设真均值为 1，样本均值的方差为 0.25。从无偏的 a = 1 开始，试着降低 aX̄ 的均方误差。

<div data-experiment hidden>
<div data-control><label>收缩系数 a <output for="control-L3-57"></output><input type="range" id="control-L3-57" min="0" max="100" step="1" value="100"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

偏差是 a−1，方差为 0.25a²。相加时要把偏差平方，得到 MSE = (1−a)² + 0.25a² = 1.25(a−0.8)² + 0.2。这个最优值针对当前真均值，换一个真值就可能改变。

[相关知识卡　MSE 偏差–方差分解定理（P58，补全黑板证明）](/statistics/ch03-06.html#c36)

</details>

</aside>

<div class="supp" markdown="1">

**直觉　偏差–方差权衡（Bias–Variance Tradeoff）与 Minimax 准则（P58）**

-   当估计量无偏（$$B = 0$$）时，$$\operatorname{MSE} = \operatorname{Var}$$；然而在更一般的情形下，总误差由 $$B^2 + V$$ 共同决定，二者常常此消彼长（例如适当缩减系数会引入小偏差但大幅降低方差，从而降低整体 MSE）。
-   注意 $$\operatorname{MSE}_\theta(\hat{\theta})$$ 是真实参数 $$\theta$$ 的函数！由于一个估计量在某个 $$\theta_1$$ 处 MSE 更小、另一个可能在 $$\theta_2$$ 处更小，为全局比较不同估计量，一种经典准则是<strong>极小极大（Minimax）准则</strong>：盯着每个估计量在整个参数空间上的最坏风险 $$\sup_{\theta\in\Omega} \operatorname{MSE}_\theta(\hat{\theta})$$，并寻找使该最坏风险最小化的估计量（详见 Lecture 7）。

</div>

另一种经典思路是先将候选范围限定在<strong>全体无偏估计量</strong>中（强迫 $$B \equiv 0$$），然后在其中寻找方差处处最小的估计量（P59–P60）：

<div id="c37" class="definition" markdown="1">

<h4 markdown="span">定义　一致最小方差无偏估计量（UMVUE，P59–P60）</h4>

设 $$\tau(\theta)$$ 是参数 $$\theta \in \Omega$$ 的一个待估函数。若统计量 $$W = W(X_1, \dots, X_n)$$ 满足以下两条：

-   <strong>(i)</strong> <strong>无偏性</strong>：对所有 $$\theta \in \Omega$$，有 $$\mathbb{E}_\theta(W) = \tau(\theta)$$；

-   <strong>(ii)</strong> <strong>一致最小方差性</strong>：对任意其他满足 $$\mathbb{E}_\theta(W') = \tau(\theta)$$（$$\forall \theta \in \Omega$$）的无偏估计量 $$W'$$，均有

    $$
    \operatorname{Var}_\theta(W) \le \operatorname{Var}_\theta(W'), \qquad \forall \theta \in \Omega,
    $$

则称 $$W$$ 为 $$\tau(\theta)$$ 的<strong>一致最小方差无偏估计量（Uniform Minimum Variance Unbiased Estimator, UMVUE）</strong>，也称最佳无偏估计量（best unbiased estimator）。

结合 Module 4 的结果，若满足正则条件，任意无偏估计 $$W$$ 都满足 Cramér–Rao 下界 $$\operatorname{Var}_\theta(W) \ge \frac{[\tau'(\theta)]^2}{I_n(\theta)}$$（P60）。如果某个无偏估计恰好取到该下界，它自动就是 UMVUE；但若达不到下界，我们则需要更强大的代数工具来寻找 UMVUE。

</div>

<h3 id="L3-61" markdown="span">P61–64　Rao–Blackwell 定理与最佳无偏估计的唯一性</h3>

<div id="c38" class="theorem" markdown="1">

<h4 markdown="span">结论　Rao–Blackwell 定理（充分性与条件期望降方差，P61）</h4>

设 $$W$$ 是 $$\tau(\theta)$$ 的任意一个无偏估计量（满足 $$\operatorname{Var}_\theta(W) < \infty$$），而 $$T = T(X_1, \dots, X_n)$$ 是参数 $$\theta$$ 的一个<strong>[充分统计量（sufficient statistic）](/statistics/ch02-02.html#c8)</strong>。定义新统计量：

$$
W' = \phi(T) := \mathbb{E}(W \mid T).
$$

则 $$W'$$ 仍然是 $$\tau(\theta)$$ 的无偏估计量，并且方差一致不大于 $$W$$：

$$
\operatorname{Var}_\theta(W') \le \operatorname{Var}_\theta(W), \qquad \forall \theta \in \Omega.
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>[Rao–Blackwell 定理](/statistics/ch03-06.html#c38)的证明（P62）</strong>：

1.  <strong>验证 $$\phi(T)$$ 确实是合法的估计量（与 $$\theta$$ 无关）</strong>：由充分统计量的定义，给定 $$T$$ 时原样本 $$X = (X_1,\dots,X_n)$$ 的条件分布不依赖于参数 $$\theta$$；而 $$W = W(X)$$ 只是样本的函数，故条件分布 $$W \mid T$$ 也完全不依赖于 $$\theta$$！因此条件期望 $$\phi(T) = \mathbb{E}(W \mid T)$$ 不含未知参数 $$\theta$$，是一个合法统计量。

2.  <strong>验证无偏性</strong>：由全期望公式（迭代期望定律），对一切 $$\theta \in \Omega$$ 有

    $$
    \mathbb{E}_\theta[W'] = \mathbb{E}_\theta[\mathbb{E}(W \mid T)] = \mathbb{E}_\theta[W] = \tau(\theta).
    $$

3.  <strong>验证方差不增</strong>：由全方差公式（Law of Total Variance），

    $$
    \operatorname{Var}_\theta(W) = \operatorname{Var}_\theta\big(\mathbb{E}(W \mid T)\big) + \mathbb{E}_\theta\big(\operatorname{Var}(W \mid T)\big)
        \ge \operatorname{Var}_\theta\big(\mathbb{E}(W \mid T)\big) = \operatorname{Var}_\theta(\phi(T)),
    $$

    且只要 $$W$$ 不是几乎处处等于 $$T$$ 的函数（即 $$\mathbb{P}_\theta(\operatorname{Var}(W \mid T) > 0) > 0$$），严格不等号就会成立！

结合 P61 课堂批注：既然任何不依赖于充分统计量 $$T$$ 的无偏估计都可以被条件期望 $$\mathbb{E}(W\mid T)$$ 改进，再结合下面的唯一性定理，立即推出<strong>最佳无偏估计量（UMVUE）一定只能是充分统计量 $$T$$ 的函数！</strong>

</details>

<div id="c39" class="theorem" markdown="1">

<h4 markdown="span">结论　最佳无偏估计量（UMVUE）的唯一性定理（P63）</h4>

若 $$W$$ 是 $$\tau(\theta)$$ 的一个最佳无偏估计量（UMVUE，且具有有限方差），则 $$W$$ 在几乎处处意义下是<strong>唯一</strong>的（即对任意另一 UMVUE $$W'$$，均有 $$\mathbb{P}_\theta(W = W') = 1$$，$$\forall \theta \in \Omega$$）。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>唯一性定理的证明（P63–P64）</strong>： 设 $$W'$$ 是 $$\tau(\theta)$$ 的另一个 UMVUE，则对一切 $$\theta \in \Omega$$ 必有 $$\operatorname{Var}_\theta(W) = \operatorname{Var}_\theta(W')$$。构造两者的平均估计量

$$
W^* = \frac{W + W'}{2}.
$$

显然 $$\mathbb{E}_\theta(W^*) = \frac{1}{2}\mathbb{E}_\theta(W) + \frac{1}{2}\mathbb{E}_\theta(W') = \tau(\theta)$$，故 $$W^*$$ 也是 $$\tau(\theta)$$ 的无偏估计量。计算其方差并应用 Cauchy–Schwarz 不等式：

$$
\begin{align*}
  \operatorname{Var}_\theta(W^*)
  &= \frac{1}{4}\operatorname{Var}_\theta(W) + \frac{1}{4}\operatorname{Var}_\theta(W') + \frac{1}{2}\operatorname{Cov}_\theta(W, W') \\
  &\le \frac{1}{4}\operatorname{Var}_\theta(W) + \frac{1}{4}\operatorname{Var}_\theta(W') + \frac{1}{2}\sqrt{\operatorname{Var}_\theta(W)\operatorname{Var}_\theta(W')}
  = \operatorname{Var}_\theta(W),
\end{align*}
$$

最后一步用到了 $$\operatorname{Var}_\theta(W) = \operatorname{Var}_\theta(W')$$。如果上述 Cauchy–Schwarz 不等式在某个 $$\theta$$ 处严格成立（$$<$$），那么 $$\operatorname{Var}_\theta(W^*) < \operatorname{Var}_\theta(W)$$，与 $$W$$ 是 UMVUE 矛盾！因此对所有 $$\theta \in \Omega$$ 必须取等号：

$$
\operatorname{Cov}_\theta(W, W') = \operatorname{Var}_\theta(W).
$$

（若 $$\operatorname{Var}_\theta(W)=0$$，则 $$\operatorname{Var}_\theta(W')=0$$ 且两者均几乎处处等于 $$\tau(\theta)$$；若 $$\operatorname{Var}_\theta(W)>0$$，则相关系数 $$\rho_{W,W'} = 1$$。）由 Module 4 相关性引理（P53），必存在实数 $$a(\theta)$$ 与 $$b(\theta)$$ 使 $$\mathbb{P}_\theta(W' = a(\theta)W + b(\theta)) = 1$$。代入协方差与期望：

$$
\operatorname{Cov}_\theta(W, W') = a(\theta)\operatorname{Var}_\theta(W) = \operatorname{Var}_\theta(W) \implies a(\theta) = 1;
$$

再由 $$\mathbb{E}_\theta(W') = \tau(\theta) = \mathbb{E}_\theta(W) + b(\theta) = \tau(\theta) + b(\theta)$$ 得 $$b(\theta) = 0$$。故对一切 $$\theta \in \Omega$$ 均有 $$\mathbb{P}_\theta(W' = W) = 1$$，证明了 UMVUE 的唯一性。

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW6 第 7 题　条件期望构造 UMVUE](/statistics/ch03-10.html#hw6q7)</p>

<h3 id="L3-65" markdown="span">P65–72　零的无偏估计刻画定理与 $$\mathrm{Uniform}(\theta, \theta+1)$$ 反例</h3>

Rao–Blackwell 告诉我们只需在“基于充分统计量 $$T$$ 的无偏估计量”里找 UMVUE。但如何判断手头一个基于 $$T$$ 的无偏估计量 $$W$$ 到底是不是方差最小的呢？P65–P70 用一个极富几何直觉的刻画给出充要判据：

<div id="c40" class="theorem" markdown="1">

<h4 markdown="span">结论　UMVUE 与“零的无偏估计”不相关刻画定理（P67）</h4>

设 $$W$$ 是 $$\tau(\theta)$$ 的无偏估计量（$$\operatorname{Var}_\theta(W) < \infty$$）。则 $$W$$ 是 $$\tau(\theta)$$ 的最佳无偏估计量（UMVUE）<strong>当且仅当</strong> $$W$$ 与<strong>一切零的无偏估计量（all unbiased estimators of $$0$$）</strong>均不相关，即对任意满足 $$\mathbb{E}_\theta(U) \equiv 0$$（$$\forall \theta \in \Omega$$）且 $$\operatorname{Var}_\theta(U) < \infty$$ 的统计量 $$U$$，均有：

$$
\operatorname{Cov}_\theta(W, U) = 0, \qquad \forall \theta \in \Omega.
$$

</div>

<div class="supp" markdown="1">

**直觉　几何直觉：为什么最佳估计量不能“掺进噪声变更好”？（P67）**

一个满足 $$\mathbb{E}_\theta(U) \equiv 0$$ 的统计量 $$U$$ 不含关于参数 $$\tau(\theta)$$ 的任何平均信号，本质上就是纯“随机噪声”。如果把一点点噪声 $$aU$$ 加到 $$W$$ 上形成新估计量 $$\phi_a = W + aU$$，居然能降低方差，那就说明 $$W$$ 自身还混杂着可以被 $$U$$ 抵消掉的多余波动——这样的 $$W$$ 绝不可能是最优的！在希尔伯特空间 $$L^2$$ 的视角下，这正是“最佳估计量必须与零期望子空间正交”。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>零的无偏估计刻画定理的完整证明（P65–P69）</strong>：

**必要性（$$\Longrightarrow$$，P65–P68）**

设 $$W$$ 是 UMVUE，$$U$$ 为任意满足 $$\mathbb{E}_\theta(U) \equiv 0$$ 且 $$\operatorname{Var}_\theta(U) < \infty$$ 的统计量。对任意常数 $$a \in \mathbb{R}$$，构造新估计量 $$\phi_a = W + aU$$，显然 $$\mathbb{E}_\theta(\phi_a) = \mathbb{E}_\theta(W) + a\mathbb{E}_\theta(U) = \tau(\theta)$$（依然无偏），其方差为：

$$
\operatorname{Var}_\theta(\phi_a) = \operatorname{Var}_\theta(W) + 2a\operatorname{Cov}_\theta(W, U) + a^2\operatorname{Var}_\theta(U).
$$

假设存在某个 $$\theta_0 \in \Omega$$ 使 $$\operatorname{Cov}_{\theta_0}(W, U) \ne 0$$（注意此时必有 $$\operatorname{Var}_{\theta_0}(U) > 0$$）：

-   若 $$\operatorname{Cov}_{\theta_0}(W, U) < 0$$，只要选取 $$a \in \left(0,\, -\frac{2\operatorname{Cov}_{\theta_0}(W, U)}{\operatorname{Var}_{\theta_0}(U)}\right)$$，则 $$a > 0$$ 且 $$2\operatorname{Cov}_{\theta_0}(W, U) + a\operatorname{Var}_{\theta_0}(U) < 0$$，从而 $$2a\operatorname{Cov}_{\theta_0}(W, U) + a^2\operatorname{Var}_{\theta_0}(U) < 0$$，导致 $$\operatorname{Var}_{\theta_0}(\phi_a) < \operatorname{Var}_{\theta_0}(W)$$，与 $$W$$ 是 UMVUE 矛盾！
-   同理，若 $$\operatorname{Cov}_{\theta_0}(W, U) > 0$$，只要选取 $$a \in \left(-\frac{2\operatorname{Cov}_{\theta_0}(W, U)}{\operatorname{Var}_{\theta_0}(U)},\, 0\right)$$，同样得到 $$\operatorname{Var}_{\theta_0}(\phi_a) < \operatorname{Var}_{\theta_0}(W)$$，矛盾！

因此对一切 $$\theta \in \Omega$$ 必有 $$\operatorname{Cov}_\theta(W, U) = 0$$。

**充分性（$$\Longleftarrow$$，P69）**

假设 $$W$$ 与一切有限方差的零的无偏估计量都不相关。任取 $$\tau(\theta)$$ 的另一个有限方差无偏估计量 $$W'$$，将其改写为

$$
W' = W + (W' - W).
$$

令 $$U := W' - W$$，则对所有 $$\theta \in \Omega$$ 都有 $$\mathbb{E}_\theta(U) = \tau(\theta) - \tau(\theta) = 0$$，所以 $$U$$ 是零的无偏估计量。由已知条件得 $$\operatorname{Cov}_\theta(W, W' - W) = 0$$。展开 $$W'$$ 的方差：

$$
\begin{align*}
  \operatorname{Var}_\theta(W')
  &= \operatorname{Var}_\theta(W) + \operatorname{Var}_\theta(W' - W) + 2\operatorname{Cov}_\theta(W, W' - W) \\
  &= \operatorname{Var}_\theta(W) + \operatorname{Var}_\theta(W' - W) \ge \operatorname{Var}_\theta(W), \qquad \forall \theta \in \Omega.
\end{align*}
$$

故 $$W$$ 确为 $$\tau(\theta)$$ 的 UMVUE！

正如 P70 指出，在实践中要逐一验证“与<strong>所有</strong>零的无偏估计量不相关”通常很难，因此这个定理最常用于<strong>否定某估计量是 UMVUE</strong>（只要构造出一个与它相关的零的无偏估计量即可“一票否决”）：

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　Ex. 7.3.21：$$\mathrm{Uniform}(\theta, \theta+1)$$ 中的否定判定（P71–P72）</h4>

设单个观测 $$X \sim \mathrm{Uniform}(\theta, \theta + 1)$$（$$\theta \in \mathbb{R}$$）。显然 $$\mathbb{E}_\theta(X) = \theta + \frac{1}{2}$$，故 $$W = X - \frac{1}{2}$$ 是 $$\theta$$ 的无偏估计量且 $$\operatorname{Var}_\theta(W) = \frac{1}{12}$$。试验证 $$W = X - \frac{1}{2}$$ 是否为 $$\theta$$ 的 UMVUE。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

先刻画“零的无偏估计量”在该模型下的形式：若 $$h(X)$$ 是 $$0$$ 的无偏估计量，则对一切 $$\theta \in \mathbb{R}$$ 满足

$$
\mathbb{E}_\theta[h(X)] = \int_\theta^{\theta+1} h(x)\,dx = 0.
$$

对连续函数 $$h$$ 两边关于 $$\theta$$ 求导（微积分基本定理）：

$$
0 = \frac{d}{d\theta}\int_\theta^{\theta+1} h(x)\,dx = h(\theta + 1) - h(\theta), \qquad \forall \theta \in \mathbb{R}.
$$

即 $$h(x)$$ 必须是以 $$1$$ 为周期的函数（且在一个周期上积分为 $$0$$）。为此，取一个具体的周期函数（P72）：

$$
h(x) = \sin(2\pi x).
$$

显然 $$\sin(2\pi(x+1)) - \sin(2\pi x) = 0$$，且 $$\mathbb{E}_\theta[\sin(2\pi X)] = \int_\theta^{\theta+1} \sin(2\pi x)\,dx = 0$$ 对一切 $$\theta$$ 成立，故 $$\sin(2\pi X)$$ 确是零的无偏估计量。现在计算它与 $$W = X - \frac{1}{2}$$ 的协方差（使用分部积分）：

$$
\begin{align*}
  \operatorname{Cov}_\theta\!\big(X - \tfrac{1}{2},\, \sin(2\pi X)\big)
  &= \mathbb{E}_\theta\!\left[(X - \tfrac{1}{2})\sin(2\pi X)\right]
   = \int_\theta^{\theta+1} x\sin(2\pi x)\,dx - \frac{1}{2}\cdot 0 \\
  &= \left[-\frac{x\cos(2\pi x)}{2\pi} + \frac{\sin(2\pi x)}{4\pi^2}\right]_\theta^{\theta+1}
   = -\frac{\cos(2\pi\theta)}{2\pi}.
\end{align*}
$$

由于 $$-\frac{\cos(2\pi\theta)}{2\pi}$$ 并不恒等于 $$0$$（例如在 $$\theta = 0$$ 处等于 $$-\frac{1}{2\pi} \ne 0$$），$$X - \frac{1}{2}$$ 与零的无偏估计量 $$\sin(2\pi X)$$ 相关！由刻画定理立即断定：$$X - \frac{1}{2}$$ <strong>不是</strong> $$\theta$$ 的最佳无偏估计量。（事实上，当 $$n=1$$ 时 $$\mathrm{Uniform}(\theta,\theta+1)$$ 不存在任何 UMVUE。）

</details>

<h3 id="L3-73" markdown="span">P73–77　完备性与 Lehmann–Scheffé 定理及两大求解实例</h3>

既然“找遍所有零的无偏估计”太难，那如果充分统计量 $$T$$ 干脆<strong>不存在任何非平凡的零的无偏估计</strong>（除了几乎处处为零的常数 $$0$$ 自身），搜索不就彻底终结了吗？（P73）这正是我们在 Lecture 2 学过的<strong>完备性（Completeness）</strong>发挥魔力的时刻！

<div id="c41" class="theorem" markdown="1">

<h4 markdown="span">结论　Lehmann–Scheffé 定理（P74，含 Exercise 7.56 证明）</h4>

回顾完备性定义：若对任意可测函数 $$g$$，只要 $$\mathbb{E}_\theta[g(T)] = 0$$ 对所有 $$\theta \in \Omega$$ 成立就有 $$\mathbb{P}_\theta(g(T) = 0) = 1$$（$$\forall \theta \in \Omega$$），则称 $$T$$ 为<strong>完备统计量（complete statistic）</strong>。

-   <strong>(a)</strong> 设 $$T$$ 是 $$\theta$$ 的<strong>完备充分统计量（complete sufficient statistic）</strong>，而 $$\phi(T)$$ 是任意仅基于 $$T$$ 构造且具有有限方差的估计量。则 $$\phi(T)$$ 是其自身期望 $$\tau(\theta) := \mathbb{E}_\theta[\phi(T)]$$ 的<strong>唯一最佳无偏估计量（UMVUE）</strong>。

-   <strong>(b)</strong> （Homework, Exercise 7.56）若 $$T$$ 是 $$\theta$$ 的完备充分统计量，而 $$h(X_1, \dots, X_n)$$ 是目标函数 $$\tau(\theta)$$ 的<strong>任意</strong>一个无偏估计量（具有有限方差），则通过 Rao–Blackwell 化得到的条件期望

    $$
    \phi(T) = \mathbb{E}\big(h(X_1, \dots, X_n) \mid T\big)
    $$

    就是 $$\tau(\theta)$$ 的唯一最佳无偏估计量（UMVUE）。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>[Lehmann–Scheffé 定理](/statistics/ch03-06.html#c41)（a）与（b）的完整证明（补全 P74 Homework Exercise 7.56）</strong>：

-   <strong>证明（a）</strong>：设 $$W'$$ 是 $$\tau(\theta) = \mathbb{E}_\theta[\phi(T)]$$ 的任意其他有限方差无偏估计量。由 [Rao–Blackwell 定理](/statistics/ch03-06.html#c38)（P61），令 $$\tilde{\phi}(T) := \mathbb{E}(W' \mid T)$$，则 $$\tilde{\phi}(T)$$ 也是基于 $$T$$ 的合法估计量，满足 $$\mathbb{E}_\theta[\tilde{\phi}(T)] = \mathbb{E}_\theta[W'] = \tau(\theta)$$ 且 $$\operatorname{Var}_\theta(\tilde{\phi}(T)) \le \operatorname{Var}_\theta(W')$$。 考察差值 $$g(T) := \phi(T) - \tilde{\phi}(T)$$：对所有 $$\theta \in \Omega$$，有

    $$
    \mathbb{E}_\theta[g(T)] = \mathbb{E}_\theta[\phi(T)] - \mathbb{E}_\theta[\tilde{\phi}(T)] = \tau(\theta) - \tau(\theta) = 0.
    $$

    由 $$T$$ 的<strong>完备性</strong>，必有 $$\mathbb{P}_\theta(\phi(T) = \tilde{\phi}(T)) = 1$$（$$\forall \theta \in \Omega$$）！因此对所有 $$\theta \in \Omega$$：

    $$
    \operatorname{Var}_\theta(\phi(T)) = \operatorname{Var}_\theta(\tilde{\phi}(T)) \le \operatorname{Var}_\theta(W').
    $$

    再由[最佳无偏估计量的唯一性定理](/statistics/ch03-06.html#c39)（P63），$$\phi(T)$$ 就是 $$\tau(\theta)$$ 的唯一 UMVUE。

-   <strong>证明（b）</strong>：由 Rao–Blackwell 定理，$$\phi(T) = \mathbb{E}(h(X_1, \dots, X_n) \mid T)$$ 不依赖于 $$\theta$$、仅依赖于 $$T$$，且满足 $$\mathbb{E}_\theta[\phi(T)] = \mathbb{E}_\theta[h(X_1, \dots, X_n)] = \tau(\theta)$$ 与 $$\operatorname{Var}_\theta(\phi(T)) \le \operatorname{Var}_\theta(h) < \infty$$。直接将结论（a）应用于此 $$\phi(T)$$，即证 $$\phi(T)$$ 为 $$\tau(\theta)$$ 的唯一 UMVUE！

</details>

<div class="supp" markdown="1">

**直觉　Lehmann–Scheffé 定理的两种实战用法**

在具体做题时，如果手头有完备充分统计量 $$T$$，求 $$\tau(\theta)$$ 的 UMVUE 有两条捷径：

-   <strong>直接构造法（用定理 (a)）</strong>：直接把任意一个关于 $$T$$ 的简单函数（比如 $$T$$ 本身）的期望算出来，若能直接拼凑出 $$\phi(T)$$ 使得 $$\mathbb{E}_\theta[\phi(T)] = \tau(\theta)$$，立刻完工！（见下面 Example 7.3.22）
-   <strong>条件期望法（用定理 (b)）</strong>：如果 $$\tau(\theta)$$ 很复杂，一眼看不出哪个 $$T$$ 的函数无偏，那就先找一个只用 1 个（或几个）样本拼出的“傻瓜无偏估计（simple-minded unbiased estimator）”$$h(X_1)$$，然后直接算条件期望 $$\mathbb{E}(h(X_1) \mid T)$$！Rao–Blackwell 会自动把它“提纯”成唯一 UMVUE！（见下面 Example 7.3.24）

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 7.3.22：$$\mathrm{Uniform}(0, \theta)$$ 参数 $$\theta$$ 的 UMVUE（P75）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(0, \theta)$$（$$\theta > 0$$），记充分完备统计量为 $$Y = X_{(n)} = \max_{1\le i\le n} X_i$$。求 $$\theta$$ 的 UMVUE，并对比 Cramér–Rao 定理。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由于 $$Y = X_{(n)}$$ 的分布函数为 $$F_Y(y) = (y/\theta)^n$$（$$0 < y < \theta$$），密度为 $$f_Y(y) = \frac{n y^{n-1}}{\theta^n}\mathbf{1}(0 < y < \theta)$$，直接积分得 $$\mathbb{E}_\theta(Y) = \int_0^\theta \frac{n y^n}{\theta^n}\,dy = \frac{n}{n+1}\theta$$。因此

$$
\phi(Y) = \frac{n + 1}{n} Y = \frac{n + 1}{n} X_{(n)}
$$

是 $$\theta$$ 的无偏估计量。正如 Module 4（P47–P48）所见，该模型支撑集依赖 $$\theta$$，Cramér–Rao 定理的条件不成立、根本不能应用；但我们已经知道 $$Y = X_{(n)}$$ 是 $$\mathrm{Uniform}(0,\theta)$$ 的<strong>完备充分统计量</strong>，直接应用 [Lehmann–Scheffé 定理](/statistics/ch03-06.html#c41)（a）部分，即知 $$\frac{n+1}{n}X_{(n)}$$ 就是 $$\theta$$ 的唯一 UMVUE！

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　Ex. 7.3.24：二项分布 $$\mathbb{P}_\theta(X_1=1)$$ 的 UMVUE（P76–P77）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Binomial}(k, \theta)$$，其中 $$k \in \mathbb{N}_+$$ 已知，$$\theta \in (0, 1)$$ 未知。目标函数为单次 $$\mathrm{Binomial}(k, \theta)$$ 试验中恰好成功 $$1$$ 次的概率：

$$
\tau(\theta) = \mathbb{P}_\theta(X_1 = 1) = k\theta(1 - \theta)^{k-1}.
$$

试利用完备充分统计量 $$Y = \sum_{i=1}^n X_i \sim \mathrm{Binomial}(kn, \theta)$$ 求出 $$\tau(\theta)$$ 的 UMVUE。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步：构造最朴素的“傻瓜无偏估计”（P76）**

因为 $$Y = \sum_{i=1}^n X_i \sim \mathrm{Binomial}(kn, \theta)$$ 属于单参数指数族，所以 $$Y$$ 是 $$\theta$$ 的完备充分统计量；然而直接猜出一个关于 $$Y$$ 的函数使其期望刚好等于 $$k\theta(1-\theta)^{k-1}$$ 非常困难。为此，我们先只利用第一个观测 $$X_1$$ 构造示性函数：

$$
h(X_1) = \mathbf{1}(X_1 = 1) =
  \begin{cases}
    1, & \text{若 } X_1 = 1, \\
    0, & \text{否则}.
  \end{cases}
$$

显然 $$\mathbb{E}_\theta[h(X_1)] = \mathbb{P}_\theta(X_1 = 1) = \tau(\theta)$$，故 $$h(X_1)$$ 是 $$\tau(\theta)$$ 的无偏估计量。

**第二步：条件期望提纯 $$\phi(Y) = \mathbb{E}(h(X_1) \mid Y)$$（P77）**

由 [Lehmann–Scheffé 定理](/statistics/ch03-06.html#c41)（b）部分，$$\phi(Y) = \mathbb{E}(h(X_1) \mid Y)$$ 就是 $$\tau(\theta)$$ 的唯一 UMVUE。对任意整数 $$t \in \{0, 1, \dots, kn\}$$，计算条件期望（注意 $$X_1$$ 与 $$\sum_{i=2}^n X_i \sim \mathrm{Binomial}(k(n-1), \theta)$$ 相互独立）：

$$
\begin{align*}
  \phi(t)
  &= \mathbb{E}\big(h(X_1) \mid Y = t\big)
   = \mathbb{P}_\theta(X_1 = 1 \mid Y = t)
   = \frac{\mathbb{P}_\theta(X_1 = 1,\; Y = t)}{\mathbb{P}_\theta(Y = t)} \\
  &= \frac{\mathbb{P}_\theta\!\left(X_1 = 1,\; \sum_{i=2}^n X_i = t - 1\right)}{\mathbb{P}_\theta(Y = t)}
   = \frac{\mathbb{P}_\theta(X_1 = 1)\,\mathbb{P}_\theta\!\left(\sum_{i=2}^n X_i = t - 1\right)}{\mathbb{P}_\theta(Y = t)} \\
  &= \frac{\binom{k}{1}\theta(1-\theta)^{k-1} \cdot \binom{k(n-1)}{t-1}\theta^{t-1}(1-\theta)^{k(n-1)-(t-1)}}{\binom{kn}{t}\theta^t(1-\theta)^{kn-t}} \\
  &= k\,\frac{\binom{k(n-1)}{t-1}}{\binom{kn}{t}}
\end{align*}
$$

（按组合数惯例，当 $$t = 0$$ 或 $$t > k(n-1)+1$$ 时，分子组合数为 $$0$$，故 $$\phi(t) = 0$$）。可见参数 $$\theta$$ 在比值中完全消去！因此 $$\tau(\theta) = k\theta(1-\theta)^{k-1}$$ 的唯一 UMVUE 为：

$$
\phi(Y) = k\,\frac{\binom{k(n-1)}{Y - 1}}{\binom{kn}{Y}}.
$$

妙不可言的是，借助定理我们可以<strong>直接断言 $$\mathbb{E}_\theta[\phi(Y)] = k\theta(1-\theta)^{k-1}$$</strong>，完全不需要硬算这个超几何型表达式的数学期望！

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW6 第 7 题　条件期望构造 UMVUE](/statistics/ch03-10.html#hw6q7)</p>

## 3.7 MLE 的相合性与反例

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=36) · [本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<p id="L3-m6" class="stats-module" markdown="span">模块 6　·　P78–92　·　Asymptotic Consistency of MLE, ULLN &amp; Neyman–Scott Paradox</p>

本模块对应第 78 至 92 页（P78–P92），正式进入 MLE 的<strong>大样本渐近理论（Large-sample theory）</strong>。我们首先列出保证大样本良性的正则条件（A0）–（A3），通过启发式论证与 Jensen 不等式证明真实参数 $$\theta_0$$ 唯一最大化期望对数似然（即 KL 散度原理），随后揭示为什么<strong>一致依概率收敛（ULLN）</strong>才是打通“$$\lim$$ 与 $$\operatorname*{arg\,max}$$ 交换”的关键桥梁，并完整补全 P91 的 Bonus Homework（紧空间连续对数似然的 ULLN 严格证明）；最后用著名的 <strong>Neyman–Scott 悖论</strong>展示当参数个数随样本量 $$n$$ 一起膨胀时，MLE 如何失去相合性。

<h3 id="L3-78" markdown="span">P78–80　MLE 三大渐近性质概览与正则条件（A0）–（A3）</h3>

当样本量 $$n \to \infty$$ 时，在适当的正则条件下，MLE $$\hat{\theta}_n$$ 展现出三大核心大样本优势（P78）：

1.  <strong>相合性（Consistency）</strong>：$$\hat{\theta}_n \xrightarrow{P} \theta_0$$，其中 $$\theta_0$$ 表示生成数据的真实参数值；
2.  <strong>渐近正态性（Asymptotic Normality）</strong>：$$\sqrt{n}(\hat{\theta}_n - \theta_0) \xrightarrow{d} N\big(0,\, I(\theta_0)^{-1}\big)$$，或者写成标准化统计量 $$(\hat{\theta}_n - \theta_0)/\widehat{\mathrm{se}} \xrightarrow{d} N(0,1)$$，其中标准误 $$\widehat{\mathrm{se}} = [n I(\hat{\theta}_n)]^{-1/2}$$（若用 $$\hat{\sigma} = I(\hat{\theta}_n)^{-1/2}$$ 记渐近标准差，则写作 $$\sqrt{n}(\hat{\theta}_n - \theta_0)/\hat{\sigma} \xrightarrow{d} N(0,1)$$）；
3.  <strong>渐近有效性（Asymptotic Efficiency）</strong>：在大样本意义下，在所有表现良好的正则一致估计量中，MLE 具有最小的渐近方差（Module 7 详证）。

为使上述理论严谨成立，P79 给出了四条经典的<strong>正则条件（Regularity Conditions）</strong>：

<div id="c42" class="definition" markdown="1">

<h4 markdown="span">定义　MLE 渐近理论的基础正则条件（A0）–（A3）（P79）</h4>

-   <strong>（A0）可辨识性（Identifiability）</strong>：不同参数对应的总体分布互不相同，即 $$\theta_1 \ne \theta_2 \implies P_{\theta_1} \ne P_{\theta_2}$$（否则无法从数据区分不同参数，不可能存在相合估计量）。
-   <strong>（A1）共同支撑集（Common Support）</strong>：所有分布 $$P_\theta$$ 具有不依赖于参数 $$\theta$$ 的共同支撑集（排除了 $$\mathrm{Uniform}(0, \theta)$$ 这类支撑随 $$\theta$$ 移动的非正则族）。
-   <strong>（A2）i.i.d. 与共同控制测度</strong>：观测数据 $$X = (X_1, \dots, X_n)$$ 为独立同分布随机变量，各 $$X_i$$ 关于某个 $$\sigma$$-有限测度 $$\nu$$（如 Lebesgue 测度或计数测度）具有密度（或概率质量函数）$$f(x \mid \theta)$$（下文也记作 $$p(x;\theta)$$）。
-   <strong>（A3）内点假设</strong>：参数空间 $$\Omega$$ 包含一个开集 $$\omega \subset \Omega$$，使得真实参数值 $$\theta_0$$ 是 $$\omega$$ 的内点（即 $$\theta_0$$ 不落在参数空间边界上，以便在其周围作微积分与泰勒展开）。

</div>

在此基础上，Cramér 风格的局部似然方程相合性定理指出（P80）：在（A0）–（A3）下，若对 $$\nu$$-几乎所有 $$x$$，$$f(x\mid\theta)$$ 关于 $$\theta \in \omega$$ 可微，且似然方程 $$S_n(\theta \mid x) = \sum_{i=1}^n \frac{\partial \log p(x_i;\theta)}{\partial\theta} = 0$$ 对每个 $$n$$ 与 $$x$$ 有唯一解 $$\hat{\theta}_n$$（或在一般情形下以趋于 $$1$$ 的概率存在相合根序列），则 $$\hat{\theta}_n \xrightarrow{P} \theta_0$$。然而，实际问题中似然方程可能有多个根甚至不在内部求导，因此现代统计学更青睐下面这种由 Abraham Wald 创立的<strong>全局极值（$$M$$-估计）证明路线</strong>。

<h3 id="L3-81" markdown="span">P81–84　启发式证明与 KL 散度最大性引理</h3>

将对数似然函数除以样本量 $$n$$，定义为经验平均对数似然（P81）：

$$
Q(\theta; X) := \frac{1}{n}\ell(\theta; X) = \frac{1}{n}\sum_{i=1}^n \log p(X_i; \theta),
  \qquad \hat{\theta}_n = \operatorname*{arg\,max}_{\theta \in \Omega} Q(\theta; X).
$$

由于 $$\frac{1}{n}$$ 是与 $$\theta$$ 无关的正常数，最大化 $$\ell(\theta; X)$$ 与最大化 $$Q(\theta; X)$$ 完全等价。对每个固定的候选参数 $$\theta \in \Omega$$，由弱大数定律（WLLN，假定数学期望绝对可积），当 $$n \to \infty$$ 时，在真实分布 $$P_{\theta_0}$$ 下有逐点收敛：

$$
Q(\theta; X) \xrightarrow{P} Q_0(\theta) := \mathbb{E}_{\theta_0}\!\big[\log p(X_1; \theta)\big].
$$

直觉上（如 P81 课堂批注所写）：如果极值运算 $$\operatorname*{arg\,max}$$ 与极限运算 $$\lim$$ 可以“交换”——即

$$
\lim_{n\to\infty} \hat{\theta}_n = \lim_{n\to\infty} \operatorname*{arg\,max}_{\theta \in \Omega} Q(\theta; X)
  \overset{?}{=} \operatorname*{arg\,max}_{\theta \in \Omega} \lim_{n\to\infty} Q(\theta; X)
  = \operatorname*{arg\,max}_{\theta \in \Omega} Q_0(\theta) = \theta_0,
$$

那么相合性就大功告成了！这个启发式路线需要攻克两道严格关隘：第一，证明极限目标函数 $$Q_0(\theta)$$ 确实在真值 $$\theta_0$$ 处<strong>唯一达到全局最大</strong>；第二，给出能保证“极大值点的极限 $$=$$ 极限的极大值点”的严格条件。先看第一关：

<div id="c43" class="theorem" markdown="1">

<h4 markdown="span">结论　期望对数似然的真值唯一最大性引理（KL 散度引理，P82–P83）</h4>

若真实参数 $$\theta_0$$ 满足可辨识性（A0）（及共同支撑（A1）），且对所有 $$\theta \in \Omega$$ 均有 $$\mathbb{E}_{\theta_0}\vert\log p(X_1; \theta)\vert < \infty$$，则期望对数似然函数 $$Q_0(\theta) = \mathbb{E}_{\theta_0}[\log p(X_1; \theta)]$$ 在 $$\theta = \theta_0$$ 处取得<strong>严格唯一</strong>的全局最大值，即对一切 $$\theta \ne \theta_0$$ 均有：

$$
Q_0(\theta_0) > Q_0(\theta).
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>基于严格 Jensen 不等式的证明（P82–P83）</strong>： 函数 $$g(y) = -\log y$$ 在 $$(0, \infty)$$ 上是<strong>严格凸函数</strong>（$$g''(y) = 1/y^2 > 0$$）。根据严格 Jensen 不等式，对任意非常数（非退化）的正随机变量 $$Y$$，严格不等号 $$\mathbb{E}[g(Y)] > g(\mathbb{E}[Y])$$ 成立。

任取 $$\theta \ne \theta_0$$，考察比值随机变量 $$Y = \frac{p(X_1; \theta)}{p(X_1; \theta_0)}$$。由（A0）可辨识性，$$P_\theta \ne P_{\theta_0}$$，故 $$p(X_1;\theta)$$ 与 $$p(X_1;\theta_0)$$ 不可能以 $$P_{\theta_0}$$-概率 $$1$$ 处处相等，从而 $$Y$$ 在 $$P_{\theta_0}$$ 下不是几乎处处等于常数的退化变量（若在某正测集上 $$p(x;\theta)=0$$ 则 $$Q_0(\theta)=-\infty < Q_0(\theta_0)$$ 结论已显然；在（A1）共同支撑下 $$Y > 0$$ 几乎处处成立）。应用严格 Jensen 不等式：

$$
\mathbb{E}_{\theta_0}\!\left[-\log\!\left(\frac{p(X_1; \theta)}{p(X_1; \theta_0)}\right)\right]
  > -\log\!\left[\mathbb{E}_{\theta_0}\!\left(\frac{p(X_1; \theta)}{p(X_1; \theta_0)}\right)\right].
$$

计算右端对数里面的期望（记 $$S_0 = \{x : p(x;\theta_0) > 0\}$$）：

$$
\mathbb{E}_{\theta_0}\!\left(\frac{p(X_1; \theta)}{p(X_1; \theta_0)}\right)
  = \int_{S_0} \frac{p(x; \theta)}{p(x; \theta_0)}\,p(x; \theta_0)\,d\nu(x)
  = \int_{S_0} p(x; \theta)\,d\nu(x) \le \int p(x; \theta)\,d\nu(x) = 1
$$

（在共同支撑条件（A1）下上式精确等于 $$1$$）。因为 $$-\log(\cdot)$$ 单调递减，所以右端 $$-\log(\le 1) \ge -\log 1 = 0$$。于是：

$$
Q_0(\theta_0) - Q_0(\theta)
  = \mathbb{E}_{\theta_0}\!\big[\log p(X_1; \theta_0) - \log p(X_1; \theta)\big]
  = \mathbb{E}_{\theta_0}\!\left[-\log\!\left(\frac{p(X_1; \theta)}{p(X_1; \theta_0)}\right)\right] > 0,
$$

即对一切 $$\theta \ne \theta_0$$ 都有 $$Q_0(\theta_0) > Q_0(\theta)$$！这从信息论上正好等价于 Kullback–Leibler 散度 $$D_{\mathrm{KL}}(P_{\theta_0} \Vert  P_\theta) > 0$$。

</details>

<h3 id="L3-85" markdown="span">P85–91　一致依概率收敛（ULLN）、MLE 相合性证明与 Bonus 作业补全</h3>

现在攻克第二关：<strong>为什么逐点收敛 $$Q(\theta;X) \xrightarrow{P} Q_0(\theta)$$ 还不够，必须升级为“一致收敛”？</strong>（P85–P86）

<div id="c44" class="definition" markdown="1">

<h4 markdown="span">定义　一致依概率收敛（Uniform Convergence in Probability, ULLN，P85）</h4>

若随机函数 $$Q(\theta; X)$$ 在参数空间 $$\Omega$$ 上满足

$$
\sup_{\theta \in \Omega} \big\vert Q(\theta; X) - Q_0(\theta)\big\vert \xrightarrow{P} 0 \qquad (\text{在 } P_{\theta_0} \text{ 下}),
$$

即对任意 $$\epsilon > 0$$，均有

$$
\lim_{n\to\infty} \mathbb{P}_{\theta_0}\!\left(\sup_{\theta \in \Omega} \big\vert Q(\theta; X) - Q_0(\theta)\big\vert > \epsilon\right) = 0,
$$

则称 $$Q(\theta; X)$$ 在 $$\Omega$$ 上<strong>一致依概率收敛</strong>于 $$Q_0(\theta)$$。

</div>

<div class="supp" markdown="1">

**直觉　为什么逐点收敛保证不了 $$\operatorname*{arg\,max}$$ 收敛？（P85–P86）**

-   <strong>逐点收敛的漏洞</strong>：逐点收敛只保证“对每一个固定 $$\theta$$”，绝大多数样本实现落入 $$Q_0(\theta)\pm\epsilon$$ 的“管状袖套（sleeve）”内；但不同 $$\theta$$ 所对应的好样本集合并不相同！当参数空间有无穷多个 $$\theta$$ 时，可能对每一批样本，曲线都在某个意想不到的远方 $$\theta_n^*$$ 处向上“冒出一根尖刺”突破极限最大值，从而把 $$\hat{\theta}_n = \operatorname*{arg\,max}_\theta Q(\theta; X)$$ 拉离 $$\theta_0$$！
-   <strong>一致收敛的威力</strong>：一致收敛保证了以趋于 $$1$$ 的概率，<strong>整条随机曲线 $$\theta \mapsto Q(\theta; X)$$ 同时全部被锁在极限曲线 $$Q_0(\theta)$$ 上下 $$\epsilon$$ 宽的袖套里</strong>，彻底封杀了远方冒尖刺的可能，从而保证了 $$\lim$$ 与 $$\operatorname*{arg\,max}$$ 的可交换性！

</div>

<div id="c45" class="theorem" markdown="1">

<h4 markdown="span">结论　MLE（及一般极大值估计量）相合性定理（P87）</h4>

设 $$Q(\theta; X) = \frac{1}{n}\ell(\theta \mid X)$$ 关于 $$\theta \in \Omega$$ 连续，且存在确定性函数 $$Q_0(\theta) = \mathbb{E}_{\theta_0}[Q(\theta; X)]$$ 满足以下四条假设：

1.  $$Q_0(\theta)$$ 在真实参数 $$\theta_0$$ 处达到<strong>唯一</strong>全局最大值；
2.  参数空间 $$\Omega$$ 是<strong>紧集（compact）</strong>（如 $$\mathbb{R}^d$$ 中的有界闭集）；
3.  $$Q_0(\theta)$$ 关于 $$\theta$$ 连续；
4.  $$Q(\theta; X)$$ 在 $$\Omega$$ 上一致依概率收敛于 $$Q_0(\theta)$$。

则 MLE $$\hat{\theta}_n = \operatorname*{arg\,max}_{\theta \in \Omega} Q(\theta; X)$$ 依概率收敛于 $$\theta_0$$（即 $$\hat{\theta}_n \xrightarrow{P} \theta_0$$）。

</div>

（注：P84 特别提醒，理论上紧性假定要求我们事先知道 $$\theta_0$$ 的有界范围；在非紧空间中，若对数似然具有凹性或在 $$\Vert \theta\Vert \to\infty$$ 时充分下降，仍可替代紧性条件而使定理成立。）

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>相合性定理的严格证明（P88–P90）</strong>： 任取 $$\epsilon > 0$$，定义 $$\theta_0$$ 在 $$\Omega$$ 中的 $$\epsilon$$-开邻域：

$$
\Omega(\epsilon) := \{\theta \in \Omega : \Vert \theta - \theta_0\Vert  < \epsilon\}
$$

（一维情形下即 $$\vert\theta - \theta_0\vert < \epsilon$$）。我们需要证明当 $$n \to \infty$$ 时 $$\mathbb{P}_{\theta_0}(\hat{\theta}_n \in \Omega(\epsilon)) \to 1$$。

若 $$\Omega \cap \Omega(\epsilon)^c = \emptyset$$，则 $$\hat{\theta}_n \in \Omega(\epsilon)$$ 恒成立，结论平凡。下面设 $$\Omega \cap \Omega(\epsilon)^c \ne \emptyset$$：

1.  <strong>构造分离间隙 $$\delta > 0$$（P88–P89）</strong>：由于 $$\Omega(\epsilon)$$ 是开集、其补集 $$\Omega(\epsilon)^c$$ 是闭集，而 $$\Omega$$ 紧（条件 2），故 $$\Omega \cap \Omega(\epsilon)^c$$ 是紧集的闭子集，从而也是<strong>非空紧集</strong>。又因 $$Q_0(\theta)$$ 连续（条件 3），Weierstrass 极值定理保证 $$\sup_{\theta \in \Omega \cap \Omega(\epsilon)^c} Q_0(\theta)$$ 必在该紧集内某一点 $$\theta^* \in \Omega \cap \Omega(\epsilon)^c$$ 处取到。因 $$\theta^* \ne \theta_0$$ 且 $$\theta_0$$ 是 $$Q_0$$ 的唯一最大值点（条件 1），故有严格正间隙：

    $$
    \delta := Q_0(\theta_0) - Q_0(\theta^*) > 0.
    $$

2.  <strong>划分好事件 $$A_n$$ 与 $$B_n$$（P89–P90）</strong>：定义两个样本事件

    $$
    A_n := \left\{\sup_{\theta \in \Omega \cap \Omega(\epsilon)^c} \vert Q(\theta; X) - Q_0(\theta)\vert < \frac{\delta}{2}\right\},
        \qquad
        B_n := \left\{\sup_{\theta \in \Omega(\epsilon)} \vert Q(\theta; X) - Q_0(\theta)\vert < \frac{\delta}{2}\right\}.
    $$

    -   当 $$A_n$$ 发生时，对一切 $$\theta \in \Omega \cap \Omega(\epsilon)^c$$ 均有：

        $$
        Q(\theta; X) < Q_0(\theta) + \frac{\delta}{2} \le Q_0(\theta^*) + \frac{\delta}{2}
              = Q_0(\theta_0) - \delta + \frac{\delta}{2} = Q_0(\theta_0) - \frac{\delta}{2}.
        $$

    -   当 $$B_n$$ 发生时，对所有 $$\theta \in \Omega(\epsilon)$$ 有 $$Q(\theta; X) > Q_0(\theta) - \frac{\delta}{2}$$，特别取 $$\theta = \theta_0 \in \Omega(\epsilon)$$ 得：

        $$
        Q(\theta_0; X) > Q_0(\theta_0) - \frac{\delta}{2}.
        $$

3.  <strong>事件包含与概率收尾（P90）</strong>：一旦 $$A_n \cap B_n$$ 同时发生，对一切 $$\theta \in \Omega \cap \Omega(\epsilon)^c$$ 均有

    $$
    Q(\theta; X) < Q_0(\theta_0) - \frac{\delta}{2} < Q(\theta_0; X) \le \max_{\vartheta \in \Omega} Q(\vartheta; X) = Q(\hat{\theta}_n; X).
    $$

    这说明极大值点 $$\hat{\theta}_n$$ <strong>绝对不可能</strong>落在 $$\Omega \cap \Omega(\epsilon)^c$$ 中，从而必然满足 $$\hat{\theta}_n \in \Omega(\epsilon)$$！即 $$A_n \cap B_n \subset \{\hat{\theta}_n \in \Omega(\epsilon)\}$$。由一致依概率收敛（条件 4），

    $$
    \mathbb{P}_{\theta_0}(A_n \cap B_n)
        \ge \mathbb{P}_{\theta_0}\!\left(\sup_{\theta\in\Omega} \big\vert Q(\theta; X) - Q_0(\theta)\big\vert < \frac{\delta}{2}\right)
        \xrightarrow{n\to\infty} 1,
    $$

    故 $$\mathbb{P}_{\theta_0}(\hat{\theta}_n \in \Omega(\epsilon)) \to 1$$！

在检验上述定理的四条前提时，最难证明的就是条件 3（$$Q_0$$ 连续）与条件 4（一致依概率收敛）。P91 留了一道非常经典的加分作业（Bonus Homework）给出“紧参数空间 + 连续性 + 可积控制函数”的充分判据，下面我们将其完整证明补齐：

</details>

<div id="c46" class="theorem" markdown="1">

<h4 markdown="span">结论　Bonus Homework：紧参数空间下连续对数似然的一致弱大数定律（P91 完整补全）</h4>

设参数空间 $$\Omega \subset \mathbb{R}^d$$ 为<strong>紧集</strong>，且对每个 $$x$$（或 $$P_{\theta_0}$$-几乎所有 $$x$$），$$\theta \mapsto \log p(x; \theta)$$ 在 $$\Omega$$ 上连续。若存在可积控制函数（envelope function）$$d(x)$$ 使得对一切 $$\theta \in \Omega$$ 与 $$x$$ 均有

$$
\big\vert\log p(x; \theta)\big\vert \le d(x), \qquad \text{且} \qquad \mathbb{E}_{\theta_0}[d(X_1)] < \infty,
$$

则：

-   <strong>(1)</strong> $$Q_0(\theta) = \mathbb{E}_{\theta_0}[\log p(X_1; \theta)]$$ 在 $$\Omega$$ 上连续；
-   <strong>(2)</strong> $$Q(\theta; X) = \frac{1}{n}\sum_{i=1}^n \log p(X_i; \theta)$$ 在 $$\Omega$$ 上一致依概率收敛于 $$Q_0(\theta)$$，即 $$\sup_{\theta \in \Omega} \vert Q(\theta; X) - Q_0(\theta)\vert \xrightarrow{P} 0$$。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**证明（1）：利用控制收敛定理（DCT）证明 $$Q_0(\theta)$$ 的连续性**

任取 $$\theta \in \Omega$$ 及收敛序列 $$\theta_k \to \theta$$（$$\theta_k \in \Omega$$）。由连续性条件，对几乎所有 $$x$$ 有 $$\log p(x; \theta_k) \to \log p(x; \theta)$$；同时控制条件给出 $$\vert\log p(X_1; \theta_k)\vert \le d(X_1)$$ 且 $$\mathbb{E}_{\theta_0}[d(X_1)] < \infty$$。根据 Lebesgue 控制收敛定理（Dominated Convergence Theorem），极限与期望可交换：

$$
\lim_{k\to\infty} Q_0(\theta_k)
  = \lim_{k\to\infty} \mathbb{E}_{\theta_0}\!\big[\log p(X_1; \theta_k)\big]
  = \mathbb{E}_{\theta_0}\!\left[\lim_{k\to\infty} \log p(X_1; \theta_k)\right]
  = \mathbb{E}_{\theta_0}\!\big[\log p(X_1; \theta)\big] = Q_0(\theta).
$$

故 $$Q_0(\theta)$$ 在 $$\Omega$$ 上连续。

**证明（2）：利用紧集有限开覆盖 + 局部振幅控制证明一致依概率收敛（ULLN）**

任给 $$\epsilon > 0$$。我们的核心策略是利用 $$\Omega$$ 的紧致性，把“不可数无穷个参数”的检验化归为“有限个球心”的普通大数定律。

对任意固定 $$\theta \in \Omega$$ 与半径 $$\delta > 0$$，定义随机变量（即 $$\log p(X_1; \cdot)$$ 在闭/开邻域 $$B(\theta, \delta) \cap \Omega$$ 内的局部振幅）：

$$
D(X_1; \theta, \delta) := \sup_{\theta' \in B(\theta, \delta) \cap \Omega} \big\vert\log p(X_1; \theta') - \log p(X_1; \theta)\big\vert,
$$

其中 $$B(\theta, \delta) = \{\theta' \in \mathbb{R}^d : \Vert \theta' - \theta\Vert  < \delta\}$$（由连续性，$$D$$ 可写成可数稠密子集上的上确界，故为良定义的可测随机变量）。

-   由 $$\theta' \mapsto \log p(x; \theta')$$ 在 $$\theta$$ 处连续，当 $$\delta \downarrow 0$$ 时，对几乎所有 $$x$$ 有 $$D(x; \theta, \delta) \downarrow 0$$；
-   由控制函数条件，对一切 $$\delta > 0$$ 均有 $$0 \le D(X_1; \theta, \delta) \le 2d(X_1)$$，且 $$\mathbb{E}_{\theta_0}[2d(X_1)] < \infty$$。

再一次应用 Lebesgue 控制收敛定理，得 $$\lim_{\delta \downarrow 0} \mathbb{E}_{\theta_0}[D(X_1; \theta, \delta)] = 0$$。同时由（1）知 $$Q_0(\theta)$$ 连续。因此，对每个 $$\theta \in \Omega$$，均存在足够小的半径 $$\delta(\theta) > 0$$，使得以下两条同时成立：

$$
\mathbb{E}_{\theta_0}\!\big[D(X_1; \theta, \delta(\theta))\big] < \frac{\epsilon}{4},
  \qquad \text{且} \qquad
  \forall\,\theta' \in B(\theta, \delta(\theta)) \cap \Omega,\quad \vert Q_0(\theta') - Q_0(\theta)\vert < \frac{\epsilon}{4}.
$$

由于 $$\{B(\theta, \delta(\theta)) : \theta \in \Omega\}$$ 构成紧集 $$\Omega$$ 的一个开覆盖，由<strong>有限覆盖定理</strong>，存在有限个球心 $$\theta_1, \dots, \theta_M \in \Omega$$（记 $$\delta_j = \delta(\theta_j)$$），使得 $$\Omega \subset \bigcup_{j=1}^M B(\theta_j, \delta_j)$$。

现在考察任意 $$\theta \in \Omega$$：它必定落在某一个球 $$B(\theta_j, \delta_j)$$ 内（$$1 \le j \le M$$）。利用三角不等式拆解误差：

$$
\begin{align*}
  \vert Q(\theta; X) - Q_0(\theta)\vert
  &\le \vert Q(\theta; X) - Q(\theta_j; X)\vert + \vert Q(\theta_j; X) - Q_0(\theta_j)\vert + \vert Q_0(\theta_j) - Q_0(\theta)\vert \\
  &\le \frac{1}{n}\sum_{i=1}^n \big\vert\log p(X_i; \theta) - \log p(X_i; \theta_j)\big\vert + \vert Q(\theta_j; X) - Q_0(\theta_j)\vert + \frac{\epsilon}{4} \\
  &\le \frac{1}{n}\sum_{i=1}^n D(X_i; \theta_j, \delta_j) + \vert Q(\theta_j; X) - Q_0(\theta_j)\vert + \frac{\epsilon}{4}.
\end{align*}
$$

对左右两端分别取关于 $$\theta \in \Omega$$ 的上确界（右端取 $$j \in \{1,\dots,M\}$$ 的最大值），得到纯有限项控制不等式：

$$
\sup_{\theta \in \Omega} \vert Q(\theta; X) - Q_0(\theta)\vert
  \le \max_{1 \le j \le M} \left[\frac{1}{n}\sum_{i=1}^n D(X_i; \theta_j, \delta_j)\right]
  + \max_{1 \le j \le M} \vert Q(\theta_j; X) - Q_0(\theta_j)\vert + \frac{\epsilon}{4}.
$$

对这有限个（仅 $$M$$ 个！）下标 $$j = 1, \dots, M$$ 逐个应用普通弱大数定律（WLLN）：

-   $$\frac{1}{n}\sum_{i=1}^n D(X_i; \theta_j, \delta_j) \xrightarrow{P} \mathbb{E}_{\theta_0}[D(X_1; \theta_j, \delta_j)] < \frac{\epsilon}{4}$$，故其超过 $$\frac{3\epsilon}{8}$$ 的概率趋于 $$0$$；
-   $$Q(\theta_j; X) \xrightarrow{P} Q_0(\theta_j)$$，故 $$\vert Q(\theta_j; X) - Q_0(\theta_j)\vert > \frac{3\epsilon}{8}$$ 的概率趋于 $$0$$。

注意到 $$\frac{3\epsilon}{8} + \frac{3\epsilon}{8} + \frac{\epsilon}{4} = \epsilon$$，由有限并界（union bound）即得：

$$
\begin{align*}
  \mathbb{P}_{\theta_0}\!\left(\sup_{\theta \in \Omega} \big\vert Q(\theta; X) - Q_0(\theta)\big\vert > \epsilon\right)
  &\le \sum_{j=1}^M \mathbb{P}_{\theta_0}\!\left(\frac{1}{n}\sum_{i=1}^n D(X_i; \theta_j, \delta_j) > \frac{3\epsilon}{8}\right) \\
  &\quad + \sum_{j=1}^M \mathbb{P}_{\theta_0}\!\left(\big\vert Q(\theta_j; X) - Q_0(\theta_j)\big\vert > \frac{3\epsilon}{8}\right)
  \xrightarrow{n\to\infty} 0!
\end{align*}
$$

证毕！

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW5 第 4 题　附带参数模型中的不一致性](/statistics/ch03-10.html#hw5q4)</p>

<h3 id="L3-92" markdown="span">P92　MLE 不一致的反例：Neyman–Scott 悖论</h3>

是不是所有正态模型下 MLE 都一定相合？答案是否定的！当未知参数的个数不再固定、而是随样本量 $$n$$ 同步增长时（称为<strong>冗参数随样本递增问题 / incidental parameters problem</strong>），经典的 <strong>Neyman–Scott (1948) 悖论</strong>表明 MLE 甚至会收敛到一个错误常数！

<div class="example" markdown="1">

<h4 markdown="span">例题　Neyman–Scott 悖论：增长参数维数导致 MLE 不相合（P92）</h4>

设共有 $$n$$ 组独立观测对，每组仅包含两个独立正态观测：

$$
Y_{i1}, Y_{i2} \overset{\mathrm{i.i.d.}}{\sim} N(\mu_i, \sigma^2), \qquad i = 1, \dots, n,
$$

其中 $$\sigma^2 > 0$$ 为所有组共享的方差，但每组各自拥有未知均值 $$\mu_i \in \mathbb{R}$$（未知参数共有 $$n + 1$$ 个：$$\mu_1, \dots, \mu_n, \sigma^2$$）。试求 $$\sigma^2$$ 的 MLE $$\hat{\sigma}^2$$，并分析当 $$n \to \infty$$ 时 $$\hat{\sigma}^2$$ 的依概率极限。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步：求解联合 MLE $$\hat{\mu}_i$$ 与 $$\hat{\sigma}^2$$**

全部 $$2n$$ 个观测的对数似然函数为：

$$
\ell(\mu_1, \dots, \mu_n, \sigma^2 \mid Y)
  = -n\log(2\pi) - n\log(\sigma^2) - \frac{1}{2\sigma^2}\sum_{i=1}^n \sum_{j=1}^2 (Y_{ij} - \mu_i)^2.
$$

对任意固定的 $$\sigma^2 > 0$$，关于每个 $$\mu_i$$ 求偏导并令其为 $$0$$，得 $$\hat{\mu}_i = \bar{Y}_i := \frac{Y_{i1} + Y_{i2}}{2}$$。将其代入对数似然函数后再对 $$\sigma^2$$ 求导令零，即得 $$\sigma^2$$ 的联合 MLE：

$$
\hat{\sigma}^2 = \frac{1}{2n}\sum_{i=1}^n \sum_{j=1}^2 (Y_{ij} - \bar{Y}_i)^2.
$$

**第二步：推导 $$\hat{\sigma}^2 \xrightarrow{P} \sigma^2 / 2$$ 的极限行为**

对每一组 $$i$$，注意到 $$Y_{i1} - \bar{Y}_i = \frac{Y_{i1} - Y_{i2}}{2}$$ 且 $$Y_{i2} - \bar{Y}_i = -\frac{Y_{i1} - Y_{i2}}{2}$$，因此组内平方和为：

$$
\sum_{j=1}^2 (Y_{ij} - \bar{Y}_i)^2 = 2\left(\frac{Y_{i1} - Y_{i2}}{2}\right)^2 = \frac{1}{2}(Y_{i1} - Y_{i2})^2.
$$

因为 $$Y_{i1}, Y_{i2} \overset{\mathrm{i.i.d.}}{\sim} N(\mu_i, \sigma^2)$$，它们的差把 $$\mu_i$$ 消掉了：$$Y_{i1} - Y_{i2} \sim N(0, 2\sigma^2)$$，相互独立！从而

$$
Z_i := \frac{1}{2}(Y_{i1} - Y_{i2})^2 \overset{\mathrm{i.i.d.}}{\sim} \sigma^2 \chi_1^2, \qquad \mathbb{E}[Z_i] = \sigma^2, \quad \operatorname{Var}(Z_i) = 2\sigma^4 < \infty.
$$

于是 $$\hat{\sigma}^2$$ 可以写成独立同分布随机变量的均值再乘以 $$\frac{1}{2}$$：

$$
\hat{\sigma}^2 = \frac{1}{2n}\sum_{i=1}^n Z_i = \frac{1}{2}\cdot\left(\frac{1}{n}\sum_{i=1}^n Z_i\right).
$$

由弱大数定律，当 $$n \to \infty$$ 时 $$\frac{1}{n}\sum_{i=1}^n Z_i \xrightarrow{P} \mathbb{E}[Z_1] = \sigma^2$$，因此：

$$
\hat{\sigma}^2 \xrightarrow{P} \frac{\sigma^2}{2} \ne \sigma^2!
$$

这就是著名的 Neyman–Scott 悖论：由于未知参数的总个数（$$n+1$$）随着样本量 $$n$$ 同步无限增长（违反了固定有限维参数空间的前提），每个 $$\mu_i$$ 只用 $$2$$ 个观测去估计且始终无法估准，其带来的自由度损耗永远得不到稀释，最终使 $$\hat{\sigma}^2$$ 严重低估真实方差达一半之多！（若改用只依赖组内差 $$Y_{i1}-Y_{i2}$$ 的条件/限制似然，去掉因子 $$1/2$$ 即可恢复相合性。）

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW5 第 4 题　附带参数模型中的不一致性](/statistics/ch03-10.html#hw5q4)</p>

## 3.8 渐近正态性、效率与稳健性

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=44) · [本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html) · [精选作业](/statistics/ch03-10.html)</p>

<p id="L3-m7" class="stats-module" markdown="span">模块 7　·　P93–105　·　Asymptotic Normality, Relative Efficiency (ARE) &amp; Robustness</p>

本模块对应第 93 至 105 页（P93–P105），完成大样本理论的最后两块拼图：<strong>渐近正态性（Asymptotic Normality）</strong>与<strong>渐近效率（Asymptotic Efficiency）</strong>。我们将先建立得分函数与 Fisher 信息矩阵的统一语言，补齐 Slutsky 定理与多元 Delta 方法这两大极限工具，随后完整还原 P99 黑板上的<strong>MLE 渐近正态性证明</strong>（含中值点 $$\tilde{\theta}_n$$ 的严格处理），最后通过<strong>渐近相对效率（ARE）</strong>与正态–柯西混合污染模型的对比，深刻领悟“在理想模型效率与真实模型稳健性之间权衡”的统计智慧。

<h3 id="L3-93" markdown="span">P93–96　得分函数、Fisher 信息矩阵与 MLE 渐近正态性定理</h3>

<div id="c47" class="definition" markdown="1">

<h4 markdown="span">定义　得分函数（Score Function）与 Fisher 信息（P93–P94）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} p(x; \theta)$$，对数似然函数记为 $$\ell(\theta) = \log p(X_1, \dots, X_n; \theta) = \sum_{i=1}^n \log p(X_i; \theta)$$。

1.  <strong>单参数情形（$$\theta \in \mathbb{R}$$，P93）</strong>：

    -   <strong>得分函数（Score function）</strong>：$$S_n(\theta) := \ell'(\theta) = \dfrac{\partial \log p(X_1,\dots,X_n;\theta)}{\partial\theta} = \displaystyle\sum_{i=1}^n \dfrac{\partial \log p(X_i; \theta)}{\partial \theta}$$。

    -   <strong>全样本 Fisher 信息</strong>：$$I_n(\theta) := \operatorname{Var}_\theta\big(S_n(\theta)\big) = n I(\theta)$$，其中单次观测信息量为

        $$
        I(\theta) = \mathbb{E}_\theta\!\left[\left(\frac{\partial \log p(X_1; \theta)}{\partial \theta}\right)^2\right]
              = -\mathbb{E}_\theta\!\left[\frac{\partial^2 \log p(X_1; \theta)}{\partial \theta^2}\right].
        $$

2.  <strong>多维参数向量情形（$$\theta = (\theta_1, \dots, \theta_k)^\top \in \mathbb{R}^k$$，P94）</strong>：Fisher 信息推广为 $$k \times k$$ 对称矩阵 $$I_n(\theta) = n I(\theta)$$，其第 $$(r, s)$$ 个元素为

    $$
    I_n(\theta)_{r,s} = -\mathbb{E}_\theta\!\left[\frac{\partial^2 \ell(\theta)}{\partial \theta_r \partial \theta_s}\right],
        \qquad r, s = 1, \dots, k.
    $$

</div>

证明渐近正态性比证明相合性需要更强的正则条件（P95）：

1.  参数空间的维数 $$k$$ 固定，不随样本量 $$n$$ 变化（排除了 Neyman–Scott 类问题）；
2.  密度 $$p(x; \theta)$$ 关于 $$\theta$$ 充分光滑（至少在真值 $$\theta_0$$ 的开邻域内二阶/三阶连续可微，且 $$I(\theta_0) > 0$$ 或正定）；
3.  关于 $$\theta$$ 的求导与关于 $$x$$ 的积分（至多二阶导数）可交换；
4.  $$X$$ 的取值支撑集（range / support）不依赖于 $$\theta$$。

<div id="c48" class="theorem" markdown="1">

<h4 markdown="span">结论　MLE 的渐近正态性定理（Asymptotic Normality of MLE，P96）</h4>

在上述正则条件下（设 $$\theta_0$$ 为参数空间内点且 $$I(\theta_0) > 0$$），相合的极大似然估计量序列 $$\hat{\theta}_n$$ 满足：

$$
\sqrt{n}\,(\hat{\theta}_n - \theta_0) \xrightarrow{d} N\!\left(0,\, \frac{1}{I(\theta_0)}\right)
  \qquad \Big(\text{高维向量情形为 } \sqrt{n}\,(\hat{\theta}_n - \theta_0) \xrightarrow{d} N_k\big(\mathbf{0},\, [I(\theta_0)]^{-1}\big)\Big).
$$

由此立即推出 $$\hat{\theta}_n$$ 具有标准的 $$\sqrt{n}$$ 收敛速率（root-$$n$$ consistency）：

$$
\hat{\theta}_n = \theta_0 + O_P\!\left(\frac{1}{\sqrt{n}}\right).
$$

</div>

<h3 id="L3-97" markdown="span">P97–99　Slutsky 定理、多元 Delta 方法与 MLE 渐近正态性完整证明</h3>

在展开 P99 黑板证明前，先备好两件大样本渐近推理的标准武器：

<div id="c49" class="theorem" markdown="1">

<h4 markdown="span">结论　Slutsky 定理与多元 Delta 方法（P97–P98）</h4>

1.  <strong>Slutsky 定理（Slutsky's Theorem，P97）</strong>：若随机序列满足 $$X_n \xrightarrow{d} X$$ 且 $$Y_n \xrightarrow{P} a$$（$$a$$ 为确定性常数），则：

    $$
    Y_n X_n \xrightarrow{d} a X, \qquad Y_n + X_n \xrightarrow{d} a + X
        \qquad (\text{且当 } a \ne 0 \text{ 时，} X_n / Y_n \xrightarrow{d} X / a).
    $$

2.  <strong>多元 Delta 方法（Multivariate Delta Method，P98）</strong>：设 $$p$$ 维随机向量序列 $$Y_n \in \mathbb{R}^p$$ 满足 $$\sqrt{n}\,(Y_n - \theta) \xrightarrow{d} N_p(\mathbf{0}, \Sigma)$$。若实值函数 $$g : \mathbb{R}^p \to \mathbb{R}$$ 在 $$\theta$$ 处可微且梯度向量 $$\nabla g(\theta) = \frac{\partial g(\theta)}{\partial \theta} \ne \mathbf{0}$$，则：

    $$
    \sqrt{n}\,\big(g(Y_n) - g(\theta)\big)
        \xrightarrow{d} N\!\left(0,\; \left(\frac{\partial g(\theta)}{\partial \theta}\right)^\top \Sigma \left(\frac{\partial g(\theta)}{\partial \theta}\right)\right).
    $$

    （若 $$g : \mathbb{R}^p \to \mathbb{R}^q$$ 为向量值映射，则渐近协方差矩阵相应为 $$J_g(\theta)\,\Sigma\,J_g(\theta)^\top$$，其中 $$J_g(\theta)$$ 为 $$q\times p$$ Jacobian 矩阵。）

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

<strong>[MLE 渐近正态性定理](/statistics/ch03-08.html#c48)的完整证明（补全 P99 黑板推导，以一维参数为例）</strong>：

**第一步：对得分方程在 $$\theta_0$$ 处作中值（Taylor）展开**

由于 $$\hat{\theta}_n \xrightarrow{P} \theta_0$$ 且 $$\theta_0$$ 为参数空间开邻域 $$\omega$$ 的内点，当 $$n$$ 充分大时，$$\hat{\theta}_n$$ 以趋于 $$1$$ 的概率落在 $$\omega$$ 内，从而满足似然（得分）方程 $$S_n(\hat{\theta}_n) = 0$$。对该事件上的 $$S_n(\hat{\theta}_n)$$ 在 $$\theta_0$$ 处应用 Lagrange 中值定理（一阶泰勒展开），存在介于 $$\hat{\theta}_n$$ 与 $$\theta_0$$ 之间的随机中间点 $$\tilde{\theta}_n$$（因而 $$\vert\tilde{\theta}_n - \theta_0\vert \le \vert\hat{\theta}_n - \theta_0\vert \xrightarrow{P} 0$$），使得：

$$
0 = S_n(\hat{\theta}_n) = S_n(\theta_0) + S_n'(\tilde{\theta}_n)\,(\hat{\theta}_n - \theta_0),
$$

其中 $$S_n'(\theta) = \frac{\partial S_n(\theta)}{\partial \theta} = \sum_{i=1}^n \frac{\partial^2}{\partial \theta^2}\log p(X_i; \theta)$$。移项并同乘 $$\sqrt{n}$$，写成便于分别求极限的分式形式（对应 P99 板书）：

$$
\sqrt{n}\,(\hat{\theta}_n - \theta_0)
  = \frac{\dfrac{1}{\sqrt{n}}\,S_n(\theta_0)}{-\dfrac{1}{n}\,S_n'(\tilde{\theta}_n)}.
$$

**第二步：用中心极限定理（CLT）处理分子**

展开分子：

$$
\frac{1}{\sqrt{n}} S_n(\theta_0)
  = \frac{1}{\sqrt{n}}\sum_{i=1}^n \frac{\partial}{\partial \theta}\log p(X_i; \theta_0).
$$

在真实参数 $$\theta_0$$ 下，记 $$U_i := \frac{\partial}{\partial \theta}\log p(X_i; \theta_0)$$，则 $$U_1, \dots, U_n$$ 是 i.i.d. 随机变量。由 Module 4（P43–P46）已知：

$$
\mathbb{E}_{\theta_0}[U_i] = 0, \qquad
  \operatorname{Var}_{\theta_0}(U_i) = \mathbb{E}_{\theta_0}\!\left[\left(\frac{\partial}{\partial \theta}\log p(X_1; \theta_0)\right)^2\right] = I(\theta_0) \in (0, \infty).
$$

直接由经典 Lindeberg–Lévy 中心极限定理，得：

$$
\frac{1}{\sqrt{n}}\,S_n(\theta_0) \xrightarrow{d} N\big(0,\, I(\theta_0)\big).
$$

**第三步：用弱大数定律（WLLN）与中间点一致化处理分母**

先在真值 $$\theta_0$$ 处考察 $$-\frac{1}{n}S_n'(\theta_0) = -\frac{1}{n}\sum_{i=1}^n \frac{\partial^2}{\partial\theta^2}\log p(X_i; \theta_0)$$。由弱大数定律与 Module 4 的 Corollary 2（P46 简化恒等式），有：

$$
-\frac{1}{n}\,S_n'(\theta_0)
  \xrightarrow{P} -\mathbb{E}_{\theta_0}\!\left[\frac{\partial^2}{\partial \theta^2}\log p(X_1; \theta_0)\right]
  = \mathbb{E}_{\theta_0}\!\left[\left(\frac{\partial}{\partial \theta}\log p(X_1; \theta_0)\right)^2\right] = I(\theta_0).
$$

再把真值 $$\theta_0$$ 替换成中间点 $$\tilde{\theta}_n$$：在标准的正则条件下，存在 $$\theta_0$$ 的邻域及可积控制函数 $$M(x)$$ 使得 $$\big\vert\frac{\partial^3}{\partial \theta^3}\log p(x; \theta)\big\vert \le M(x)$$ 且 $$\mathbb{E}_{\theta_0}[M(X_1)] < \infty$$（或由二阶导数的 ULLN 与连续性）。此时

$$
\left\vert-\frac{1}{n}\,S_n'(\tilde{\theta}_n) - \left(-\frac{1}{n}\,S_n'(\theta_0)\right)\right\vert
  \le \vert\tilde{\theta}_n - \theta_0\vert\cdot \frac{1}{n}\sum_{i=1}^n M(X_i) = o_P(1)\cdot O_P(1) \xrightarrow{P} 0.
$$

因此分母满足 $$-\frac{1}{n}\,S_n'(\tilde{\theta}_n) \xrightarrow{P} I(\theta_0) > 0$$。

**第四步：利用 Slutsky 定理合成极限分布**

将分子依分布收敛于 $$N(0, I(\theta_0))$$、分母依概率收敛于非零常数 $$I(\theta_0)$$ 代入 [Slutsky 定理](/statistics/ch03-08.html#c49)（P97）：

$$
\sqrt{n}\,(\hat{\theta}_n - \theta_0)
  = \frac{\dfrac{1}{\sqrt{n}}\,S_n(\theta_0)}{-\dfrac{1}{n}\,S_n'(\tilde{\theta}_n)}
  \xrightarrow{d} \frac{Z}{I(\theta_0)} \sim N\!\left(0,\, \frac{I(\theta_0)}{[I(\theta_0)]^2}\right)
  = N\!\left(0,\, \frac{1}{I(\theta_0)}\right),
$$

其中 $$Z \sim N(0, I(\theta_0))$$。（进一步，由连续映射定理 $$I(\hat{\theta}_n) \xrightarrow{P} I(\theta_0)$$，再用一次 Slutsky 定理即得可实际计算的标准化[枢轴量](/statistics/ch05-05.html#c77) $$\sqrt{n I(\hat{\theta}_n)}\,(\hat{\theta}_n - \theta_0) \xrightarrow{d} N(0, 1)$$。）

</details>

<h3 id="L3-100" markdown="span">P100–102　渐近有效性（Efficiency）与渐近相对效率（ARE）</h3>

我们已经看到 $$\sqrt{n}(\hat{\theta}_n - \theta) \xrightarrow{d} N(0, 1/I(\theta))$$。为什么说在所有“行为良好”的一致估计量里，MLE 的渐近方差 $$1/I(\theta)$$ 是最小的？P100–P101 给出了基于<strong>渐近线性展开（影响函数表示）</strong>的直观解释：

-   在正则条件下，MLE 可以写成一阶渐近线性形式（P100）：

    $$
    \hat{\theta}_n = \theta + \frac{1}{n}\sum_{i=1}^n \psi^*(X_i) + o_P(n^{-1/2}),
        \qquad \text{其中 } \psi^*(X_i) = \frac{1}{I(\theta)}\frac{\partial \log p(X_i; \theta)}{\partial \theta}.
    $$

    显然 $$\mathbb{E}_\theta[\psi^*(X_1)] = 0$$，$$\operatorname{Var}_\theta(\psi^*(X_1)) = \frac{1}{I(\theta)}$$。

-   对任意其他正则（行为良好的）一致估计量 $$\tilde{\theta}_n$$，一般也有渐近线性展开：

    $$
    \tilde{\theta}_n = \theta + \frac{1}{n}\sum_{i=1}^n \psi(X_i) + o_P(n^{-1/2}),
    $$

    其中影响函数 $$\psi$$ 满足 $$\mathbb{E}_\theta[\psi(X_1)] = 0$$（由局部正则性可推知 $$\operatorname{Cov}_\theta\!\left(\psi(X_1), \frac{\partial\log p(X_1;\theta)}{\partial\theta}\right) = 1$$）。于是对 $$\psi(X_1)$$ 与得分变量应用 Cauchy–Schwarz 不等式（类似于 Cramér–Rao 下界），必有

    $$
    \operatorname{Var}_\theta(\psi(X)) \ge \operatorname{Var}_\theta(\psi^*(X)) = \frac{1}{I(\theta)}.
    $$

    因此 $$\sqrt{n}(\tilde{\theta}_n - \theta) \xrightarrow{d} N(0, v(\theta))$$ 的渐近方差恒满足 $$v(\theta) \ge \frac{1}{I(\theta)}$$（P101）！这也表明 MLE 达到了大样本意义下的信息下限（即<strong>渐近有效 / asymptotically efficient</strong>）。

为了定量比较两个都具有 $$\sqrt{n}$$-渐近正态性的估计量谁更“省样本”，我们引入渐近相对效率：

<div id="c50" class="definition" markdown="1">

<h4 markdown="span">定义　渐近相对效率（Asymptotic Relative Efficiency, ARE，P102）</h4>

设两个估计量序列 $$W_n$$ 与 $$V_n$$ 均以 $$\sqrt{n}$$ 速率渐近正态收敛于同一参数 $$\theta$$：

$$
\sqrt{n}\,(W_n - \theta) \xrightarrow{d} N(0, \sigma_W^2), \qquad
  \sqrt{n}\,(V_n - \theta) \xrightarrow{d} N(0, \sigma_V^2).
$$

定义 $$V_n$$ 相对于 $$W_n$$ 的<strong>渐近相对效率（ARE）</strong>为两者渐近方差的倒数比：

$$
\operatorname{ARE}(V_n, W_n) := \frac{\sigma_W^2}{\sigma_V^2}.
$$

</div>

<div class="supp" markdown="1">

**直觉　$$\operatorname{ARE}(V_n, W_n)$$ 的直观样本量解释**

若 $$\operatorname{ARE}(V_n, W_n) = 0.64$$，意味着在大样本下，$$V_n$$ 使用 $$n$$ 个样本所达到的估计精度（渐近方差 $$\sigma_V^2/n$$），$$W_n$$ 只需要约 $$0.64n$$ 个样本就能达到！反之，$$V_n$$ 若想追上 $$W_n$$ 的精度，需要约 $$1/0.64 \approx 1.56$$ 倍的样本量。注意比值分子是第二个参数 $$W_n$$ 的方差 $$\sigma_W^2$$，分母是第一个参数 $$V_n$$ 的方差 $$\sigma_V^2$$——谁的渐近方差更小，谁就更有效率！

</div>

<h3 id="L3-103" markdown="span">P103–105　稳健性（Robustness）与效率权衡：样本中位数 vs. 样本均值</h3>

全讲最后三页（P103–P105）留下了一记发人深省的警钟：<strong>MLE 的最优性高度依赖“模型设定完全正确”这一理想前提！一旦现实数据受到少量异常值（outliers）或重尾（heavy-tailed）分布的污染，MLE 的表现可能会瞬间崩盘！</strong>（P103）

<div class="example" markdown="1">

<h4 markdown="span">例题　正态 vs. 柯西污染模型下 $$\bar{X}_n$$ 与中位数 $$M_n$$ 对比（P104–P105）</h4>

设我们对位置参数 $$\theta \in \mathbb{R}$$ 假定理想正态模型 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, \sigma^2)$$。此时 $$\theta$$ 的 MLE 为样本均值 $$\bar{X}_n$$；另考虑非参数稳健替代估计量——样本中位数：

$$
M_n =
  \begin{cases}
    X_{\left(\frac{n+1}{2}\right)}, & n \text{ 为奇数}, \\[4pt]
    \dfrac{1}{2}\left(X_{\left(\frac{n}{2}\right)} + X_{\left(\frac{n}{2}+1\right)}\right), & n \text{ 为偶数}.
  \end{cases}
$$

试：（1）推导在理想正态模型下 $$\operatorname{ARE}(M_n, \bar{X}_n) = \frac{2}{\pi} \approx 0.64$$；（2）对比当真实数据被小概率 $$\delta > 0$$ 的重尾柯西分布污染时（即 $$X_i$$ 以 $$1-\delta$$ 概率来自 $$N(\theta, \sigma^2)$$、以 $$\delta$$ 概率来自 Cauchy 分布）两者的表现。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**（1）理想正态模型下 $$\operatorname{ARE}(M_n, \mathrm{MLE}) = 2/\pi \approx 0.64$$ 的完整推导（P105）**

-   <strong>样本均值 $$\bar{X}_n$$（即 MLE）</strong>：对一切 $$n$$ 精确满足 $$\sqrt{n}\,(\bar{X}_n - \theta) \sim N(0, \sigma^2)$$，故其渐近方差为 $$\sigma_{\bar{X}}^2 = \sigma^2$$。

-   <strong>样本中位数 $$M_n$$</strong>：由顺序统计量的大样本理论，若总体分布函数 $$F$$ 在唯一总体中位数 $$m$$ 处具有正的连续密度 $$f(m) > 0$$，则样本中位数满足

    $$
    \sqrt{n}\,(M_n - m) \xrightarrow{d} N\!\left(0,\, \frac{1}{4\,[f(m)]^2}\right).
    $$

    （直观理解：经验分布函数 $$F_n(m) \approx \frac{1}{2} + O_P(\frac{1}{\sqrt{n}})$$ 且 $$\sqrt{n}(F_n(m) - \frac{1}{2}) \xrightarrow{d} N(0, \frac{1}{4})$$，而 $$M_n \approx F_n^{-1}(\frac{1}{2})$$，利用 $$F(M_n) - F(m) \approx f(m)(M_n - m)$$ 的逆映射 Delta 展开即得渐近方差 $$\frac{1/4}{f(m)^2}$$。） 代入正态分布 $$N(\theta, \sigma^2)$$：中位数 $$m = \theta$$，密度中心值 $$f(\theta) = \frac{1}{\sqrt{2\pi}\sigma}$$，从而 $$M_n$$ 的渐近方差为

    $$
    \sigma_M^2 = \frac{1}{4\,\left(\dfrac{1}{\sqrt{2\pi}\sigma}\right)^2} = \frac{2\pi\sigma^2}{4} = \frac{\pi}{2}\sigma^2.
    $$

-   <strong>计算 ARE</strong>：根据定义（P102），

    $$
    \operatorname{ARE}(M_n, \mathrm{MLE}) = \frac{\sigma_{\bar{X}}^2}{\sigma_M^2} = \frac{\sigma^2}{\frac{\pi}{2}\sigma^2} = \frac{2}{\pi} \approx 0.6366 \approx 0.64.
    $$

这就是说，当数据果真完美服从正态分布时，中位数 $$M_n$$ 确实比 MLE $$\bar{X}_n$$ 浪费了约 $$36\%$$ 的信息量。

**（2）污染模型下的稳健性反转（P104–P105）**

现在假设真实的数据生成机制遭到微小扰动：每个观测 $$X_i$$ 以 $$1-\delta$$ 的概率来自 $$N(\theta, \sigma^2)$$（注：即使以对称正态为主），却有哪怕极其微小的一点概率 $$\delta > 0$$（例如 $$\delta = 0.01$$）来自<strong>重尾（肥尾）的 Cauchy 分布</strong>（如 $$\mathrm{Cauchy}(\theta, \gamma)$$）。

-   <strong>样本均值 $$\bar{X}_n$$ 彻底崩溃</strong>：由于 Cauchy 分布不存在一阶矩与二阶矩（尾部按 $$1/x^2$$ 缓慢衰减），只要 $$\delta > 0$$，混合分布的理论方差就变成无穷大，从而对任意样本量 $$n$$ 均有 $$\operatorname{Var}(\bar{X}_n) = \infty$$！哪怕只混入极个别极端异常点，也会把 $$\bar{X}_n$$ 拖得面目全非（事实上，即使在同中心对称的 Cauchy 污染下，由特征函数可知只要 $$\delta > 0$$ 就有 $$\bar{X}_n \xrightarrow{d} \mathrm{Cauchy}(\theta, \delta\gamma)$$，均值既不再满足 $$\sqrt{n}$$-渐近正态，也<strong>完全不再相合</strong>）。
-   <strong>样本中位数 $$M_n$$ 稳如泰山</strong>：只要混合密度在中心 $$\theta$$ 处为正（事实上 $$f_{\mathrm{mix}}(\theta) = (1-\delta)\frac{1}{\sqrt{2\pi}\sigma} + \delta f_{\mathrm{Cauchy}}(\theta) > 0$$），无论尾部有多肥：在同中心对称的 Cauchy 污染下，对任意 $$\delta \in [0, 1]$$，中位数 $$M_n$$ 依然对 $$\theta$$ 保持 $$\sqrt{n}$$-相合性与渐近正态性，且渐近方差有限；即使面对一般非对称极端异常值污染，只要 $$\delta < 1/2$$，$$M_n$$ 仍对混合总体中位数 $$m_{\mathrm{mix}}$$ 保持 $$\sqrt{n}$$-相合与渐近正态，且相对 $$\theta$$ 的渐近偏差有界，不会崩溃发散！

</details>

<div class="supp" markdown="1">

**直觉　效率与稳健性的永恒权衡（Efficiency–Robustness Tradeoff，P105）**

Lecture 3 以一句非常深刻的方法论总结全章：<strong>“We can trade efficiency for robustness.”（我们可以用一定的理想模型效率去换取对模型误设的稳健性。）</strong> 样本均值 $$\bar{X}_n$$ 像一辆只能在平整高速路上跑出极致速度的 F1 赛车（理想正态下效率 $$100\%$$，遇到一颗石子就翻车）；而样本中位数 $$M_n$$（以及广义的 $$M$$-估计、Huber 估计、非参数方法）像一辆越野车（高速路上只有 $$64\%$$ 的速度，但面对泥泞与重尾碎石依然稳定抵达终点）。

</div>

## 3.9 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-03.pdf#page=50) · [本讲导学](/statistics/ch03-01.html) · [精选作业](/statistics/ch03-10.html)</p>

<h3 id="L3-summary" markdown="span">全讲速查</h3>

**Lecture 3：Estimation Methods 期末核心速查表**

<h4 markdown="span">速查　一、参数估计方法（MOM / MLE）、Cramér–Rao 下界与 UMVUE</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>矩估计（MOM）</strong> | 令样本矩 $$m_j = \frac{1}{n}\sum_{i=1}^n X_i^j$$ 等于理论矩 $$\mu_j(\theta) = \mathbb{E}_\theta(X_i^j)$$（$$j=1,\dots,k$$）解出 $$\hat{\theta}$$。双未知参数 $$\mathrm{Binomial}(k,p)$$ 的 MOM 可能算出 $$\hat{k}<0$$ 或非整数。 |
| <strong>极大似然（MLE）</strong> | $$\hat{\theta} = \operatorname*{arg\,max}_{\theta\in\Omega} \ell(\theta \mid x)$$。求导 $$\nabla\ell = \mathbf{0}$$ 仅得内部驻点，须用二阶导/Hessian（$$2\times 2$$：$$\partial_1^2\ell<0$$ 且 $$\det\nabla^2\ell > 0$$）及边界（如 $$\mathrm{Uniform}(0,\theta)\to X_{(n)}$$；受限 $$N(\theta,1),\theta\ge 0 \to \max(\bar{X},0)$$）验证全局最大；离散参数 $$k$$ 用相邻似然比 $$L(k)/L(k-1)\ge 1 > L(k+1)/L(k)$$。 |
| <strong>MLE 同变性</strong> | $$\hat{\theta}$$ 为 $$\theta$$ 的 MLE $$\implies \hat{\eta}=g(\hat{\theta})$$ 为 $$\eta=g(\theta)$$ 的 MLE（对多对一映射经诱导似然 $$L^*(\eta)=\sup_{\theta:g(\theta)=\eta} L(\theta)$$ 亦成立；多元同理）。 |
| <strong>Cramér–Rao 不等式</strong> | 正则（支撑无关 $$\theta$$、可交换求导积分）下：$$\operatorname{Var}_\theta(W) \ge \frac{(\frac{\partial}{\partial\theta}\mathbb{E}_\theta W)^2}{I_n(\theta)}$$；i.i.d. 时 $$I_n(\theta)=nI_1(\theta)$$，$$I_1(\theta)=\mathbb{E}_\theta[(\partial_\theta\log f)^2]=-\mathbb{E}_\theta[\partial_\theta^2\log f]$$；多元无偏 $$\operatorname{Cov}_\theta(\hat{\theta}) \ge \frac{1}{n}[I_1(\theta)]^{-1}$$。 |
| <strong>CRLB 可达性</strong> | 无偏估计 $$W$$ 达 CRLB $$\iff a(\theta)[W(X)-g(\theta)] = \frac{\partial}{\partial\theta}\log L(\theta\mid X)$$ a.s.（单参数指数族特征）。$$N(\mu,\sigma^2)$$ 中 $$S^2$$ 方差 $$\frac{2\sigma^4}{n-1} > \frac{2\sigma^4}{n}$$，不达 CRLB。 |
| <strong>MSE 与 Rao–Blackwell</strong> | $$\operatorname{MSE} = \operatorname{Var} + \operatorname{Bias}^2$$；$$T$$ 充分、$$W$$ 无偏 $$\implies W'=\mathbb{E}(W\mid T)$$ 仍无偏且 $$\operatorname{Var}_\theta(W')\le\operatorname{Var}_\theta(W)$$；UMVUE 必几乎处处唯一，且充要条件是与一切零的无偏估计不相关（$$\mathrm{Uniform}(\theta,\theta+1)$$ 中 $$X-1/2$$ 与 $$\sin(2\pi X)$$ 相关，非 UMVUE）。 |
| <strong>Lehmann–Scheffé</strong> | $$T$$ 完备充分，则任何仅基于 $$T$$ 的无偏估计 $$\phi(T)$$（或条件期望 $$\mathbb{E}(h(X)\mid T)$$）是目标函数的<strong>唯一 UMVUE</strong>。例：$$\mathrm{Uniform}(0,\theta)$$ 得 $$\frac{n+1}{n}X_{(n)}$$；$$\mathrm{Binomial}(k,\theta)$$ 估计 $$k\theta(1-\theta)^{k-1}$$ 得 $$k\binom{k(n-1)}{Y-1}/\binom{kn}{Y}$$。 |

<h4 markdown="span">速查　二、MLE 大样本渐近理论、相对效率（ARE）与稳健性</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>相合性核心条件</strong> | 正则条件 (A0) 可辨识、(A1) 共同支撑、(A2) i.i.d. 密度、(A3) 真值 $$\theta_0$$ 为内点。KL 引理（Jensen 不等式）给出 $$\forall\theta\ne\theta_0,\; Q_0(\theta_0)>Q_0(\theta)$$；加上<strong>参数空间 $$\Omega$$ 紧致</strong>与<strong>一致依概率收敛（ULLN）</strong>即证 $$\hat{\theta}_n \xrightarrow{P} \theta_0$$。 |
| <strong>Bonus ULLN 准则</strong> | $$\Omega$$ 紧、$$\log p(x;\theta)$$ 对 $$\theta$$ 连续且 $$\vert\log p(x;\theta)\vert\le d(x)$$（$$\mathbb{E}_{\theta_0}[d(X)]<\infty$$）$$\implies Q_0(\theta)$$ 连续且 $$\sup_{\theta\in\Omega}\vert Q(\theta;X)-Q_0(\theta)\vert\xrightarrow{P} 0$$。 |
| <strong>Neyman–Scott 反例</strong> | $$Y_{i1},Y_{i2}\overset{\mathrm{i.i.d.}}{\sim} N(\mu_i,\sigma^2)$$（$$n+1$$ 个参数随 $$n$$ 增长）$$\implies \hat{\sigma}^2_{\mathrm{MLE}} = \frac{1}{2n}\sum_{i=1}^n\sum_{j=1}^2(Y_{ij}-\bar{Y}_i)^2 \xrightarrow{P} \frac{\sigma^2}{2} \ne \sigma^2$$（不相合）。 |
| <strong>MLE 渐近正态性</strong> | 固定维数正则模型下：$$\sqrt{n}(\hat{\theta}_n-\theta_0) = \frac{n^{-1/2}S_n(\theta_0)}{-n^{-1}S_n'(\tilde{\theta}_n)} \xrightarrow{d} N(0, I(\theta_0)^{-1})$$（或 $$N_k(\mathbf{0}, [I(\theta_0)]^{-1})$$），即 $$\hat{\theta}_n = \theta_0 + O_P(n^{-1/2})$$。推导依赖 Taylor 展开 + CLT + WLLN + Slutsky 定理（另常用多元 Delta 方法）。 |
| <strong>渐近效率与 ARE</strong> | 任意正则估计量 $$\tilde{\theta}_n$$ 渐近方差 $$v(\theta)\ge 1/I(\theta)$$，MLE 达到渐近最优。若 $$\sqrt{n}(W_n-\theta)\xrightarrow{d} N(0,\sigma_W^2)$$、$$\sqrt{n}(V_n-\theta)\xrightarrow{d} N(0,\sigma_V^2)$$，则 $$\operatorname{ARE}(V_n,W_n)=\sigma_W^2/\sigma_V^2$$。 |
| <strong>稳健性与效率权衡</strong> | 理想正态 $$N(\theta,\sigma^2)$$ 下样本中位数 $$M_n$$ 满足 $$\sqrt{n}(M_n-\theta)\xrightarrow{d} N(0,\frac{\pi\sigma^2}{2})$$，故 $$\operatorname{ARE}(M_n,\bar{X}_n)=\frac{2}{\pi}\approx 0.64$$；若数据混入 $$\delta$$ 比例的 Cauchy 重尾污染，则 $$\operatorname{Var}(\bar{X}_n)=\infty$$ 而 $$M_n$$ 仍稳健相合。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>求 MLE 切忌只求导完事</strong>：必须检查三件事——（1）驻点唯一性或二阶导/Hessian 负定性；（2）参数空间边界与无穷远极限（如 $$\mathrm{Uniform}(0,\theta)$$、受限参数 $$\theta\ge 0$$）；（3）离散整数参数（如二项试验次数 $$k$$）需用似然比比较相邻整数。
-   <strong>Cramér–Rao 的两大陷阱</strong>：第一，支撑集依赖 $$\theta$$ 时（如 $$\mathrm{Uniform}(0,\theta)$$），Leibniz 法则产生边界项，CRLB 失效；第二，即使模型正则，无偏估计量也未必能取到 CRLB（必须检查得分函数是否与 $$W-g(\theta)$$ 成正比）。
-   <strong>UMVUE 的判断逻辑链</strong>：$$\text{充分性}\xrightarrow{\text{Rao--Blackwell}}\text{降方差到 }T\text{ 的函数}$$；$$\text{完备充分性}\xrightarrow{\text{Lehmann–Scheffé}}\text{唯一 UMVUE}$$。求复杂函数 $$\tau(\theta)$$ 的 UMVUE 时，优先构造只用 1 个样本的简单示性无偏估计再求条件期望 $$\mathbb{E}(h(X_1)\mid T)$$。
-   <strong>逐点收敛 $$\ne$$ 一致收敛</strong>：证明 $$\operatorname*{arg\,max} Q(\theta;X) \xrightarrow{P} \theta_0$$ 时，必须借助紧集 $$\Omega$$ 与一致收敛（ULLN）或凹性把整条样本对数似然曲线夹在 $$\epsilon$$-袖套中。
-   <strong>ARE 的分子分母顺序</strong>：$$\operatorname{ARE}(V_n, W_n) = \sigma_W^2 / \sigma_V^2$$，分子是基准估计量 $$W_n$$ 的渐近方差，分母是被比较估计量 $$V_n$$ 的渐近方差——数值小于 $$1$$ 说明 $$V_n$$ 效率低于 $$W_n$$。

<h3 id="L3-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-03.pdf#page=52)

**附录：原课件（Lecture 3）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述。为便于需要核对原始课程 Slides（Lecture 3）的读者查阅，现将原课件中的公式、符号与文字错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 3，P1–P105）逐页勘误清单</h4>

-   <strong>P5（正态均值参数记号）</strong>：原课件 Example 1 将正态均值写为 $$\beta$$（$$N(\beta,\sigma^2)$$，估计量为 $$\hat{\beta}=\bar{X}$$）。正文按教材习惯统一记为 $$\mu$$。
-   <strong>P6 与 P12（例题编号重复）</strong>：原课件 P6（双未知参数二项分布矩估计）与 P12（正态均值 MLE）均编号为 “Example 2”。正文保留原序号并在标题中标注具体问题内容以示区分。
-   <strong>P7、P12–P13（估计量帽子、$$L$$ 与 $$\ell$$ 混用及导数下标）</strong>：P7 写 “mle $$\theta$$” 漏写估计量帽子 $$\hat{\theta}$$；P12 似然方程写成对 $$L(\theta\mid x)$$ 求导而下条文字称 “first derivative of the log-likelihood”；P13 二阶导数求值处写为 $$\frac{d^2}{d\theta^2}L(\theta\mid x)\mid \theta=\bar{x}<0$$（未加下标）且末条简写 “$$\bar{x}$$ is a maximum”。正文已统一区分 $$L$$ 与对数似然 $$\ell$$ 并规范书写导数求值记号。
-   <strong>P16（均匀分布似然函数漏写幂次 $$n$$）</strong>：原课件写为 $$L(\theta) = \frac{1}{\theta} I(\theta > X_{(n)})$$，漏写样本量次幂 $$n$$。正文已修正为 $$L(\theta \mid x) = \frac{1}{\theta^n}\mathbf{1}(\theta \ge x_{(n)})$$，并补充开区间与闭区间边界讨论。
-   <strong>P17（标点与受限边界点开闭问题）</strong>：原课件写 $$N(\theta\ 1)$$ 漏写逗号，且参数空间写为开集 $$\theta > 0$$ 却令 $$\hat{\theta}=0$$。正文已补全逗号并说明将参数空间延拓至闭区间 $$\theta \ge 0$$。
-   <strong>P18–P23、P26（拼写与公式细节笔误）</strong>：P18 写 “maximize $$L(\theta\mid x)$$ analytically”（应为 numerically）；P19 似然函数误写作 $$L(k\mid z, p)$$（应为 $$L(k\mid x, p)$$）；P22 乘积项误写作 $$(1 - x_i z_i)$$（应为 $$1 - x_i z$$）；P23 写 “latest integer”（应为 largest integer，$$\lfloor 1/\hat{z}\rfloor$$）及 “polynomial equality”（应为 polynomial equation）；P26 数据集 B 沿用 Olkin et al. (1981) 报出 $$\hat{k}=190$$，而精确离散轮廓似然全局 MLE 为 $$\hat{k}=191$$（两者对数似然相差约 $$2.63\times 10^{-7}$$，P27 右图最高点亦在 $$191$$）。正文均已修正。
-   <strong>P31、P33–P35、P37–P38（同变性与双参数正态细节）</strong>：P31 首行在导出 $$L^*(\hat{\eta})$$ 时误写 “For any $$\eta$$”；P33 Example 6 写 $$X_1,\dots,X_n \sim Binomial(n,p)$$ 且 $$\hat{p}=\bar{X}$$（样本量 $$n$$ 与二项试验次数冲突，且仅当单次为 $$\mathrm{Bernoulli}(p)=\mathrm{Binomial}(1,p)$$ 时 $$\hat{p}=\bar{X}$$）；P34 标题误写作 “Equivalence”（应为 Equivariance）；P35 似然函数写成 $$(\mu,\sigma)$$ 却对 $$\sigma^2$$ 求偏导；P37 写 “three conditionals”（应为 conditions）；P38 将 Hessian 矩阵行列式称为 “Jacobian of the second-order partial derivatives”。正文已全面规范。
-   <strong>P41、P44、P45（一维 Fisher 信息术语与因子 $$n$$）</strong>：P41 与 P44 将一维标量 Fisher 信息 $$I(\theta)$$ 误称为 “Fisher information matrix”（P41 课堂红黑手写批注亦已划去 “matrix”）；P45 末行无偏情形下界分母写为 $$\mathbb{E}_\theta(\frac{\partial}{\partial\theta}\log f(X\mid\theta))^2$$（若 $$X$$ 指单次观测 $$X_1$$ 则漏写因子 $$n$$）。正文统一区分为 $$I_n(\theta) = n I_1(\theta)$$。
-   <strong>P50（多元 Cramér–Rao 公式排版严重错漏）</strong>：原课件写 “If $$\theta$$ is an unbiased estimator” 漏写估计量帽子 $$\hat{\theta}$$，并将逆矩阵错排为标量分式 $$\frac{1}{n}\frac{1}{\operatorname{Cov}(\frac{1}{\partial\theta}\log f(X-[i],\theta),\frac{1}{\partial\theta}\log f(X-[i],\theta))}$$。正文已修正为标准矩阵形式 $$\operatorname{Cov}_\theta(\hat{\theta}) \ge \frac{1}{n}[I_1(\theta)]^{-1}$$。
-   <strong>P51–P53（负号遗漏、方差记号与下标笔误）</strong>：P51 正态方差二阶导数期望写为 $$\frac{1}{2\sigma^4}$$（漏写负号，应为 $$-\frac{1}{2\sigma^4}$$），且将样本方差写作 $$S$$（应为 $$S^2$$）；P52 重复打印 “where $$f(x\mid\theta)$$”；P53 相关性引理将 $$\rho_{XY}$$ 误写作 $$\rho_Y$$。正文已全部修正。
-   <strong>P61、P66–P69、P72–P74（UMVUE 章节文字与公式笔误）</strong>：P61 标题误拼 “Unbiaseness”（应为 Unbiasedness）；P66 区间漏除方差写为 $$(0, -2\operatorname{Cov}_{\theta_0}(W,U))$$（P68 已补出分母 $$\operatorname{Var}(U)$$）；P67 误拼 “tuition”（应为 intuition）；P69 误写 “$$W$$ and $$W'$$ is uncorrelated”（应为 $$W$$ 与 $$W'-W$$ 不相关）；P72 $$\sin(2\pi.x)$$ 多出小数点；P73 标题误拼 “Completedness”（应为 Completeness）；P74 写 “complete and sufficient statistics”（应为单数 statistic）。
-   <strong>P76–P78、P82、P85、P87–P88（相合性章节错漏）</strong>：P76 首行末尾多出句号；P77 分母 $$P(Y=t)$$ 漏下标 $$\theta$$；P78 写 $$\sqrt{n}(\hat{\theta}-\theta)/\widehat{\mathrm{se}}\xrightarrow{d} N(0,1)$$（与标准误 $$\widehat{\mathrm{se}}=[nI(\hat{\theta})]^{-1/2}$$ 多出一个 $$\sqrt{n}$$ 因子）；P82 期望式多出右方括号 “$$]$$” 且积分内误用大写 $$X_i$$；P85 首行 $$P(\theta_0)$$ 未作下标；P87 误拼 “probabiloty” 且末行 $$Q(\theta)$$ 漏下标 $$0$$；P88 写 “is a achieved”。
-   <strong>P98、P103–P105（渐近正态与稳健性章节笔误）</strong>：P98 首行将随机向量序列 $$Y_n$$ 误写为 $$Y_1,\dots,Y_n$$；P104 混合污染模型中正态分布误写作 $$N(0,\sigma^2)$$（应为一般位置参数 $$N(\theta,\sigma^2)$$）；P103–P105 页面左下角均残余孤立句点。

## 3.10 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch03-01.html) · [速查与勘误](/statistics/ch03-09.html)</p>

<h3 id="hw4q6" markdown="span">HW4 第 6 题　平移指数分布的边界 MLE</h3>

设 $$X_1,\ldots,X_n$$ 独立同分布于

$$
f(x\mid\theta)=e^{-(x-\theta)}\mathbf{1}\{x\ge\theta\},\qquad \theta\in\mathbb R.
$$

<ol type="a" markdown="1">
<li markdown="1">

求 $$\theta$$ 的矩估计。

</li>
<li markdown="1">

求 $$\theta$$ 的最大似然估计。

</li>
<li markdown="1">

对给定样本，似然函数在什么参数取值下为正？

</li>
<li markdown="1">

求关于 $$\theta$$ 的一个充分统计量。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

先画出似然非零的区间，再讨论单调性。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**(a)**

由于 $$X_i-\theta$$ 服从均值为 $$1$$ 的指数分布， $$\mathbb{E}_\theta X_i=\theta+1$$。因此

$$
\boxed{\widehat\theta_{\mathrm{MM}}=\bar X-1.}
$$

> **[矩估计（第 3 讲 P4）](/statistics/ch03-02.html#c24)**
>
> 只有一个未知参数，第一阶总体矩 $$\theta+1$$ 就能反解它。矩法没有使用支撑集边界。

**(b、c)**

令 $$m=x_{(1)}$$。保留支撑集限制后，

$$
L(\theta;x)=\exp\!\left(-\sum_i x_i+n\theta\right)\mathbf{1}\{\theta\le m\}.
$$

故 $$L(\theta;x)>0$$ 当且仅当 $$\theta\le x_{(1)}$$。

> **[全局极大值（第 3 讲 P7–11）](/statistics/ch03-03.html#c25)**
>
> 可行域右端点包含在内。若题目把支撑条件换成严格大于，当前这版密度的似然只有上确界。

在 $$(-\infty,m]$$ 上，$$L$$ 关于 $$\theta$$ 严格递增，因而

$$
\boxed{\widehat\theta_{\mathrm{ML}}=X_{(1)}.}
$$

<aside class="stats-lab" id="lab-hw4q6" data-lab="hw4q6" markdown="1">

<p class="lab-label">动手验算</p>
<h4>同样是边界，为什么改取最小值？</h4>

令样本为 1、1.4、2.2。停在 θ = 1，再往右挪一步，对照上面的示性函数。

<div data-experiment hidden>
<div data-control><label>平移参数 θ <output for="control-hw4q6"></output><input type="range" id="control-hw4q6" min="-10" max="20" step="1" value="10"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

这次 θ 是分布的下端点。θ 不能超过最小观测 1。在 θ ≤ 1 时，L(θ)/L(1) = exp[3(θ−1)] 单调递增。θ 一旦大于 1，第一项密度就为零。这里和均匀分布那一例的可行方向正好相反。

[相关知识卡　似然函数、对数似然与极大似然估计量（P7）](/statistics/ch03-03.html#c25)

</details>

</aside>

> **[因子分解（第 2 讲 P16–17）](/statistics/ch02-03.html#c11)**
>
> 最大化和判断充分性都用同一个似然，区别在于后者要分离只含样本的因子。

**(d)**

上式已经给出因子分解

$$
L(\theta;x)=\underbrace{e^{-\sum_i x_i}}_{h(x)}
\underbrace{e^{n\theta}\mathbf{1}\{\theta\le x_{(1)}\}}_{g_\theta(x_{(1)})}.
$$

所以 $$\boxed{X_{(1)}\text{ 是关于 }\theta\text{ 的充分统计量。}}$$

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 3 讲 P16–18](/statistics/ch03-03.html#L3-16) [第 3 讲 P4](/statistics/ch03-02.html#L3-4) [第 2 讲 P16–17](/statistics/ch02-03.html#L2-16)</p>

<h3 id="hw6q4" markdown="span">HW6 第 4 题　寻找能达到方差下界的估计目标</h3>

对以下每个模型，设 $$X_1,\ldots,X_n$$ 为随机样本。 是否存在参数函数 $$g(\theta)$$，使其某个无偏估计的方差达到 Cramér–Rao 下界？ 若存在，求出这样的 $$g(\theta)$$ 及其估计量；否则证明不存在。

<ol type="a" markdown="1">
<li markdown="1">

$$f(x\mid\theta)=\theta x^{\theta-1}$$，$$0<x<1$$，$$\theta>0$$。

</li>
<li markdown="1">

$$f(x\mid\theta)=\dfrac{\log\theta}{\theta-1}\theta^x$$，$$0<x<1$$，$$\theta>1$$。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

把总得分写成某个统计量减去其期望的倍数。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

记总得分为 $$U_\theta=\partial\ell/\partial\theta$$，总 Fisher 信息为 $$I_n(\theta)=\mathbb{E}_\theta U_\theta^2$$。无偏估计量 $$W$$ 的方差下界为 $$[g'(\theta)]^2/I_n(\theta)$$。

> **[信息不等式（第 3 讲 P41–46）](/statistics/ch03-05.html#c28)**
>
> 两个模型的支撑集都与参数无关。在每个内点附近，第一问所需导数可由可积的幂函数乘对数幂控制，第二问在有界区间上可直接控制。

**(a)**

对数似然、得分和信息分别为

$$
\ell(\theta)=n\log\theta+(\theta-1)\sum_i\log X_i,\qquad
U_\theta=\frac n\theta+\sum_i\log X_i,\qquad
I_n(\theta)=\frac n{\theta^2}.
$$

令 $$Y_i=-\log X_i$$，则 $$Y_i$$ 服从速率为 $$\theta$$ 的指数分布， 因而 $$\mathbb{E} Y_i=1/\theta$$、$$\operatorname{Var}(Y_i)=1/\theta^2$$。

> **[等号条件（第 3 讲 P51–56）](/statistics/ch03-05.html#c33)**
>
> 第一问总得分 $$U_\theta=-n(\bar Y-1/\theta)$$。得分已经是中心化统计量的常数倍，这也解释了为什么选 $$-\log X$$。

取

$$
\boxed{g(\theta)=\frac1\theta,\qquad W=-\frac1n\sum_i\log X_i.}
$$

有 $$\mathbb{E}_\theta W=g(\theta)$$，且

$$
\operatorname{Var}_\theta(W)=\frac1{n\theta^2}
=\frac{(-1/\theta^2)^2}{n/\theta^2},
$$

故达到下界。

**(b)**

令 $$\eta=\log\theta$$，密度写为

$$
f(x\mid\eta)=e^{\eta x-A(\eta)},\qquad
A(\eta)=\log\frac{e^\eta-1}{\eta}.
$$

由归一化积分求导，

$$
\begin{align*}
g(\theta)=\mathbb{E}_\theta X_i=A'(\eta)
&=\frac\theta{\theta-1}-\frac1{\log\theta},\\
v(\theta)=\operatorname{Var}_\theta(X_i)=A''(\eta)
&=\frac1{(\log\theta)^2}-\frac\theta{(\theta-1)^2}>0.
\end{align*}
$$

取 $$\boxed{W=\bar X}$$，则它对上述 $$g(\theta)$$ 无偏。并且

$$
U_\theta=\frac{\sum_iX_i-ng(\theta)}\theta,\qquad
I_n(\theta)=\frac{nv(\theta)}{\theta^2},\qquad
g'(\theta)=\frac{v(\theta)}\theta.
$$

> **[等号条件（第 3 讲 P51–56）](/statistics/ch03-05.html#c33)**
>
> 第二问有 $$U_\theta=n(\bar X-g(\theta))/\theta$$。中心化后只差一个非随机倍数，故可达到下界。

因此

$$
\boxed{\operatorname{Var}_\theta(\bar X)=\frac{v(\theta)}n
=\frac{[g'(\theta)]^2}{I_n(\theta)},}
$$

也达到下界。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 3 讲 P51–56](/statistics/ch03-05.html#L3-51) [第 3 讲 P41–46](/statistics/ch03-05.html#L3-41)</p>

<h3 id="hw6q7" markdown="span">HW6 第 7 题　条件期望构造 UMVUE</h3>

设 $$X_1,\ldots,X_{n+1}$$ 独立同分布于 $$\operatorname{Bernoulli}(p)$$，$$n\ge1$$，定义

$$
h(p)=P_p\!\left(\sum_{i=1}^nX_i>X_{n+1}\right),\qquad
T=\mathbf{1}\!\left\{\sum_{i=1}^nX_i>X_{n+1}\right\}.
$$

<ol type="a" markdown="1">
<li markdown="1">

证明 $$T$$ 是 $$h(p)$$ 的无偏估计。

</li>
<li markdown="1">

求 $$h(p)$$ 的最佳无偏估计。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

先把事件变成指示变量，再把最后一次试验看成总成功次数中的一个位置。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**(a)**

由示性函数的期望等于对应事件的概率，

$$
\mathbb{E}_p T=P_p\!\left(\sum_{i=1}^nX_i>X_{n+1}\right)=h(p).
$$

**(b)**

记 $$N=n+1$$，$$Z=\sum_{i=1}^NX_i\sim\operatorname{Binomial}(N,p)$$。 由因子分解定理，$$Z$$ 充分。若 $$\mathbb{E}_p g(Z)=0$$ 对所有 $$0<p<1$$ 成立，则

$$
\sum_{s=0}^Ng(s)\binom Ns\left(\frac p{1-p}\right)^s=0.
$$

这是在 $$(0,\infty)$$ 上恒为零的多项式，故每个系数为零，即 $$g(s)=0$$，$$s=0,\ldots,N$$。 因此 $$Z$$ 完全。

> **[Rao–Blackwell（第 3 讲 P61–64）](/statistics/ch03-06.html#c38)**
>
> 指示变量有界，因而方差有限。对充分统计量 $$Z$$ 条件化后，无偏性保留，方差不会增大。

给定 $$Z=s$$，由可交换性，

$$
P(X_N=1\mid Z=s)=\frac sN,\qquad
P(X_N=0\mid Z=s)=1-\frac sN.
$$

原事件等价于 $$Z-X_N>X_N$$，即 $$s>2X_N$$。所以

$$
\begin{align*}
\mathbb{E}(T\mid Z=s)
&=\left(1-\frac sN\right)\mathbf{1}\{s\ge1\}
+\frac sN\mathbf{1}\{s\ge3\}.
\end{align*}
$$

> **[Lehmann–Scheffé（第 3 讲 P73–77）](/statistics/ch03-06.html#c41)**
>
> 上面的多项式对所有正数恒为零，保证了完备性。条件期望是完备充分统计量的无偏函数，因此在全体无偏估计量中方差最小。

由 Rao–Blackwell 及 Lehmann–Scheffé 定理，所求 UMVUE 为

$$
\boxed{\widehat h(Z)=
\begin{cases}
0,&Z=0,\\
\dfrac{n}{n+1},&Z=1,\\[3pt]
\dfrac{n-1}{n+1},&Z=2,\\[3pt]
1,&3\le Z\le n+1.
\end{cases}}
$$

当 $$n=1$$ 时，最后一种情形为空。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 3 讲 P73–77](/statistics/ch03-06.html#L3-73) [第 3 讲 P61–64](/statistics/ch03-06.html#L3-61) [第 2 讲 P39–41](/statistics/ch02-05.html#L2-39)</p>

<h3 id="hw5q4" markdown="span">HW5 第 4 题　附带参数模型中的不一致性</h3>

设 $$Y_{i1},Y_{i2}\sim N(\mu_i,\sigma^2)$$，$$i=1,\ldots,n$$， 所有 $$2n$$ 个观测相互独立，$$\mu_1,\ldots,\mu_n$$ 及 $$\sigma^2>0$$ 均未知。 记 $$\bar Y_i=(Y_{i1}+Y_{i2})/2$$。

<ol type="a" markdown="1">
<li markdown="1">

证明 $$\sigma^2$$ 的最大似然估计为

$$
\widehat\sigma^2=\frac1{2n}\sum_{i=1}^n\sum_{j=1}^2(Y_{ij}-\bar Y_i)^2.
$$

</li>
<li markdown="1">

证明 $$\widehat\sigma^2\xrightarrow{P}\sigma^2/2$$。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

每组只有两个观测。写出组内差分，数清每组还剩几个独立的随机方向。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**(a)**

令 $$v=\sigma^2$$，对数似然为

$$
\ell(\boldsymbol\mu,v)=-n\log(2\pi v)
-\frac1{2v}\sum_{i=1}^n\sum_{j=1}^2(Y_{ij}-\mu_i)^2.
$$

由平方和分解

$$
\sum_{j=1}^2(Y_{ij}-\mu_i)^2
=\sum_{j=1}^2(Y_{ij}-\bar Y_i)^2+2(\bar Y_i-\mu_i)^2,
$$

固定 $$v$$ 时最大化取 $$\widehat\mu_i=\bar Y_i$$。记 $$Q=\sum_{i,j}(Y_{ij}-\bar Y_i)^2$$，则剖面对数似然满足

$$
\ell_p'(v)=-\frac nv+\frac Q{2v^2}
=\frac{Q-2nv}{2v^2}.
$$

当 $$Q>0$$ 时，导数在 $$Q/(2n)$$ 两侧由正变负，故

$$
\boxed{\widehat\sigma^2=\frac Q{2n}.}
$$

模型下 $$Q>0$$ 几乎必然成立；若 $$Q=0$$，似然在 $$v\downarrow0$$ 时无界。

> **[剖面似然（第 3 讲 P7–11）](/statistics/ch03-03.html#c25)**
>
> 对每个固定的方差先最大化所有均值，再对方差最大化，得到的仍是联合似然的全局最优解。

**(b)**

令 $$D_i=Y_{i1}-Y_{i2}$$，则 $$D_i$$ 独立同分布于 $$N(0,2\sigma^2)$$，且

$$
\sum_{j=1}^2(Y_{ij}-\bar Y_i)^2=\frac{D_i^2}{2},\qquad
\widehat\sigma^2=\frac1{4n}\sum_{i=1}^nD_i^2.
$$

由 $$\mathbb{E} D_i^2=2\sigma^2$$ 和大数定律，

$$
\boxed{\widehat\sigma^2\xrightarrow{P}\frac14\mathbb{E} D_i^2
=\frac{\sigma^2}{2}.}
$$

由于 $$\sigma^2>0$$，其概率极限不等于 $$\sigma^2$$，所以该 MLE 不一致。

> **[相合性条件（第 3 讲 P85–91）](/statistics/ch03-07.html#c45)**
>
> 这里的均值参数随 $$n$$ 一起增多，每组信息量始终只有两个观测，不能直接套固定参数空间的相合性定理。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 3 讲 P92](/statistics/ch03-07.html#L3-92) [第 3 讲 P85–91](/statistics/ch03-07.html#L3-85)</p>
