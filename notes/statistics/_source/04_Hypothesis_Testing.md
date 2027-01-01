---
layout: note
kind: note
title: "第四章　假设检验"
course: statistics
order: 4
date: 2027-01-01
---

## 4.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=4) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<h3 id="L4-1" markdown="span">P1　假设检验（Hypothesis Testing）</h3>

**导言：从“参数是多少”到“证据够不够”**

<p class="muted" markdown="span">Lecture 4 Roadmap &amp; Notation Conventions</p>

同学们好！在 Lecture 3 中，我们学习了 <strong>Point Estimation</strong>（点估计），回答的核心问题是“未知参数 $$\theta$$ 大概是多少”。但现实中很多决策并不是要报一个数字，而是要做一个<strong>“是或否”的判断</strong>：一种新药到底有没有降压效果？这批供应商的次品率有没有达标？两组病人的治疗效果分布是否相同？

这就是 Lecture 4 的主题——<strong>Hypothesis Testing</strong>（假设检验）。由于手头的数据只是有限随机样本，任何基于数据的决策规则都不可能百分之百不犯错。因此，假设检验的核心思想不是“永不犯错”，而是<strong>先把最严重的误判概率（<strong>Type I error</strong>）锁死在预算 $$\alpha$$ 以内，再在这条红线之下，尽最大努力去提高发现真实效应的能力（<strong>power</strong>）</strong>。

整讲 78 页虽然篇幅较长，但逻辑主线非常清楚。下面这张全景知识地图帮你一眼看清 7 大模块之间的关系：

![假设检验知识结构图 · 图 1](fig/lecture-04-01.png){: width="1391" height="1500" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与分位数记号提示**

本讲融合了 Casella &amp; Berger 与 Wasserman 两本教材的体系，因此有两处记号在前后页之间存在切换，阅读与做题时请留意对应：

1.  <strong>参数空间记号</strong>：有时记作 $$\Omega$$ 与 $$\Omega_0$$（如 P2, P8, P44, P66），有时记作 $$\Theta$$ 与 $$\Theta_0$$（如 P11, P23, P57），两者完全指代同一参数空间。

2.  <strong>分位数（Quantile）的上下侧切换</strong>：

    -   <strong>下侧分位数记号</strong>（P9, P13, P44–45）：$$z_q = \Phi^{-1}(q)$$ 表示左侧面积为 $$q$$，故正的临界值写作 $$z_{1-\alpha}$$、$$z_{1-\alpha/2}$$、$$\chi^2_{r,1-\alpha}$$。
    -   <strong>上侧分位数记号</strong>（P22, P38–42, P51–55）：$$z_\alpha$$ 表示右侧面积为 $$\alpha$$（即 $$P(Z > z_\alpha) = \alpha$$），此时正的临界值写作 $$z_\alpha$$、$$z_{\alpha/2}$$、$$t_{n-1,\alpha}$$、$$\chi^2_{3,\alpha}$$。

    <strong>实用判别法</strong>：当 $$\alpha = 0.05$$ 时，$$z_{0.95} \approx 1.645$$（下侧记号）和上侧记号的 $$z_{0.05} \approx 1.645$$ 指的是<strong>同一个正数</strong>！凡是前后页切换分位数记号的地方，我们均已在对应页码处明确标注。

</div>

<h3 id="L4-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 78 页（<strong>P1–P78</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   模块四先讲[<strong>渐近分布基本定理</strong>（原 L3 P93–101）](/statistics/ch04-05.html#L4-asym)，再接 P44–56 的三种检验。MLE 渐近正态性作为已知结论使用。

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW7 Q1–7 的检验基础、似然比和拟合优度，HW8 Q1–6 的最强检验与单调似然比。P35 习题 8.34 需会证明。另练 HW9 Q1–2、Q5 与 HW10 Q2、Q4 的检验部分及 [HW13 Q3](/statistics/ch08-09.html#hw13q3) 的并交检验。</p>

<p class="review crimson" markdown="span"><strong>期末范围</strong> 12 月 14 日课上，老师说期末以期中后的内容为主，期中前的内容也可能出一道题，难度与期中相近。</p>

<p class="review teal" markdown="span"><strong>课堂例题</strong> 10 月 28 日课上，老师用充分统计量化简似然比，说明离散检验的可达水平。</p>

<p class="review teal" markdown="span"><strong>复习范围</strong> HW9 Q2(a) 用到 Wilks 近似，[HW13 Q3](/statistics/ch08-09.html#hw13q3) 考并交检验。P52–56 的 Wald、Score 检验和 P60–63 的交并检验作课堂回顾。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> Fisher 信息矩阵，NP 引理与第二类错误。UMP 的构造与不存在性，单侧 LRT 与 $$p$$ 值。</p>

<p class="review amber" markdown="span"><strong>期末不考</strong> Module 7（P71–78）非参数置换检验，包括标签置换、Monte Carlo 近似和 Fisher 品茶实验。P64–70 的有效 $$p$$ 值与条件检验仍需掌握。</p>

<h3 id="L4-modules" markdown="span">按课件页码阅读</h3>

-   [P2–10　假设检验的基本框架与功效函数](/statistics/ch04-02.html)
-   [P11–22　似然比检验](/statistics/ch04-03.html)
-   [P23–43　最优检验理论：Neyman–Pearson 与 Karlin–Rubin](/statistics/ch04-04.html)
-   [P44–56　大样本检验三巨头：LRT、Wald 与 Score](/statistics/ch04-05.html)
-   [P57–63　交并复合检验：UIT 与 IUT](/statistics/ch04-06.html)
-   [P64–70　P-value 的严格定义、有效性定理与条件计算](/statistics/ch04-07.html)
-   [P71–78　非参数置换检验与品茶女士实验](/statistics/ch04-08.html)

<details class="review-list" markdown="1">
<summary>重点页码（18 处）</summary>

-   [P2　统计假设、零假设与备择假设（Hypotheses）](/statistics/ch04-02.html#L4-2)
-   [P3　如何把实际问题翻译成 $$H_0$$ 与 $$H_1$$？](/statistics/ch04-02.html#L4-3)
-   [P4–6　检验规则、两类错误与构造步骤（Rejection Region &amp; Errors）](/statistics/ch04-02.html#L4-4)
-   [P7–8　Power Function、Size、Level 与 Unbiased Test](/statistics/ch04-02.html#L4-7)
-   [P9　例题：已知方差的正态单侧检验与功效曲线](/statistics/ch04-02.html#L4-9)
-   [P11–12　LRT 的定义与直观解释（Definition &amp; Rationale）](/statistics/ch04-03.html#L4-11)
-   [P13　例题：已知方差正态均值的双侧 LRT](/statistics/ch04-03.html#L4-13)
-   [P20–22　干扰参数与 Example 8.2.6：单侧 Student's $$t$$-Test](/statistics/ch04-03.html#L4-20)
-   [P23　一致最强检验（Uniformly Most Powerful, UMP Test）](/statistics/ch04-04.html#L4-23)
-   [P24–27　Neyman–Pearson Lemma：定理与完整证明](/statistics/ch04-04.html#L4-24)
-   [P33–37　单调似然比（MLR）与 Karlin–Rubin Theorem](/statistics/ch04-04.html#L4-33)
-   [P38　Example 8.3.18：单侧正态均值检验是 UMP](/statistics/ch04-04.html#L4-38)
-   [P39–43　UMP 的不存在性：Example 8.3.19（双侧正态检验反证法）](/statistics/ch04-04.html#L4-39)
-   [原 L3 P93–101　渐近分布基本定理与应用](/statistics/ch04-05.html#L4-asym)
-   [P44–45　LRT 的渐近分布：Wilks' Theorem](/statistics/ch04-05.html#L4-44)
-   [P49–51　Example 10.3.4：多项分布的大样本 LRT（Goodness-of-Fit）](/statistics/ch04-05.html#L4-49)
-   [P57–59　Union–Intersection Tests (UIT) 与 Example 8.2.8](/statistics/ch04-06.html#L4-57)
-   [P64–65　P-value 的定义与两种等价视角](/statistics/ch04-07.html#L4-64)

</details>

<h3 id="L4-cards" markdown="span">知识卡索引</h3>

-   [定义　Definition：Hypothesis, Null Hypothesis &amp; Alternative Hypothesis](/statistics/ch04-02.html#c51)
-   [定义　Definition：Hypothesis Test, Rejection Region &amp; Acceptance Region](/statistics/ch04-02.html#c52)
-   [定义　Definition：Power Function, Size, Level &amp; Unbiased Test](/statistics/ch04-02.html#c53)
-   [定义　Definition：Likelihood Ratio Test (LRT) Statistic](/statistics/ch04-03.html#c54)
-   [结论　Theorem：LRT Invariance under Sufficiency（P16）](/statistics/ch04-03.html#c55)
-   [定义　Definition：Uniformly Most Powerful (UMP) Level-$$\alpha$$ Test](/statistics/ch04-04.html#c56)
-   [结论　Theorem：Neyman–Pearson Lemma（P24）](/statistics/ch04-04.html#c57)
-   [结论　Corollary 8.3.13：Neyman–Pearson Lemma via Sufficient Statistic（P28）](/statistics/ch04-04.html#c58)
-   [定义　Definition：Monotone Likelihood Ratio (MLR)（P33）](/statistics/ch04-04.html#c59)
-   [结论　Theorem 8.3.17：Karlin–Rubin Theorem（P34 &amp; P37）](/statistics/ch04-04.html#c60)
-   [定义　得分函数与 Fisher 信息 Score and Fisher Information](/statistics/ch04-05.html#c61)
-   [结论　已知结论 MLE 的渐近正态性](/statistics/ch04-05.html#c62)
-   [结论　二、变换参数 Multivariate Delta Method](/statistics/ch04-05.html#c63)
-   [结论　Theorem：Wilks' Theorem（Asymptotic Distribution of LRT，P44–45）](/statistics/ch04-05.html#c64)
-   [定义　Definition：Wald Test（P52）](/statistics/ch04-05.html#c65)
-   [定义　Definition：Score Test（P54 与 Rao's 一般形式对照）](/statistics/ch04-05.html#c66)
-   [定义　Definition：Union–Intersection Test (UIT)（P57–58）](/statistics/ch04-06.html#c67)
-   [定义　Definition：Intersection–Union Test (IUT)（P60–61）](/statistics/ch04-06.html#c68)
-   [定义　Definition：Valid p-value（P65）](/statistics/ch04-07.html#c69)
-   [结论　Theorem 8.3.27：Tail-Probability Construction of Valid P-value（P66）](/statistics/ch04-07.html#c70)
-   [结论　Proposition：Validity of Conditional P-value Given a Sufficient Statistic（P69–70）](/statistics/ch04-07.html#c71)
-   [定义　Framework：The Two-Sample Permutation Test（P71–72）](/statistics/ch04-08.html#c72)

## 4.2 检验框架与功效函数

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=6) · [本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<p id="L4-m1" class="stats-module" markdown="span">模块 1　·　P2–10　·　Foundations of Hypothesis Testing &amp; Power Function</p>

本模块为整讲奠定语言与评价标准。我们将搞清楚四个最基本的问题：（1）什么是 <strong>null hypothesis</strong> 与 <strong>alternative hypothesis</strong>？（2）怎么把实际问题翻译成数学假设？（3）什么叫 <strong>Type I error</strong>、<strong>Type II error</strong> 与 <strong>power function</strong>？（4）什么是 <strong>size</strong>、<strong>level</strong> 与 <strong>unbiased test</strong>？

<h3 id="L4-2" markdown="span">P2　统计假设、零假设与备择假设（Hypotheses） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW7 Q2 判断原假设是否唯一确定分布。正态模型只指定均值或只限制方差，通常仍是复合假设。</p>

<div id="c51" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Hypothesis, Null Hypothesis &amp; Alternative Hypothesis</h4>

设总体分布族由未知参数 $$\theta \in \Omega$$（参数空间，<strong>parameter space</strong>）索引：

-   <strong>Hypothesis</strong>（统计假设）：关于总体参数 $$\theta$$ 的一个陈述。

-   <strong>Null Hypothesis</strong>（零假设，$$H_0$$）与 <strong>Alternative Hypothesis</strong>（备择假设，$$H_1$$）：假设检验中的一对互补陈述。取参数空间的一个子集 $$\Omega_0 \subset \Omega$$，令 $$\Omega_1 = \Omega_0^c = \Omega \setminus \Omega_0$$，则一般形式写为

    $$
    H_0 : \theta \in \Omega_0 \qquad \text{versus} \qquad H_1 : \theta \in \Omega_0^c.
    $$

</div>

<div class="supp" markdown="1">

**直觉　两个必须分清的底层概念**

<strong>第一，不要把“简单假设”理解成“带等号的假设”。</strong>如果 $$H_0$$ 唯一确定了数据的完整分布，我们称之为 <strong>simple hypothesis</strong>（例如已知 $$\sigma^2 = 1$$ 的 $$N(\mu,1)$$ 模型中 $$H_0:\mu=0$$）；只要 $$H_0$$ 下面还包含不止一个可能分布，就叫 <strong>composite hypothesis</strong>（例如 $$\sigma^2$$ 未知时，$$H_0:\mu=0$$ 依然允许无数种不同的方差，因此是复合假设！）。这个区别在后面使用 <strong>Neyman–Pearson Lemma</strong> 时非常关键。

<strong>第二，$$\Omega_0$$ 是参数集合，不是随机事件。</strong>在频率学派（<strong>frequentist inference</strong>）视角下，真实参数 $$\theta$$ 是一个固定但未知的常数，随机的是抽样数据 $$X$$。所以我们只谈“假定真参数为 $$\theta$$ 时，数据落入拒绝域的概率 $$P_\theta(\cdot)$$”，而不谈“$$H_0$$ 为真的概率”。

</div>

<h3 id="L4-3" markdown="span">P3　如何把实际问题翻译成 $$H_0$$ 与 $$H_1$$？ <small class="priority key">重点</small></h3>

<div class="example" markdown="1">

<h4 markdown="span">例题　两个经典建模场景（P3）</h4>

请根据实际决策目标，写出下列两个问题的 $$H_0$$ 与 $$H_1$$：

1.  <strong>药物降压实验</strong>：令 $$\theta$$ 表示患者服药后血压的平均变化量，我们想检验“这种药物是否具有某种效果”（暂不限定升高或降低）。
2.  <strong>供应商质量控制</strong>：令 $$\theta$$ 表示某供应商产品的次品率，$$\theta_0$$ 是允许的最大次品率红线。我们想判断供应商是否通过质检（只有证据足够强时，才放行通过）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**场景 1（双侧检验，Two-sided Test）：**

$$
H_0 : \theta = 0 \qquad \text{versus} \qquad H_1 : \theta \ne 0.
$$

这里把“药物无效（平均变化为 0）”放在 $$H_0$$。只有当样本中观察到的血压变化足够显著时，我们才推翻 $$H_0$$、宣布药物有效。

**场景 2（单侧检验，One-sided Test）：**

$$
H_0 : \theta \ge \theta_0 \qquad \text{versus} \qquad H_1 : \theta < \theta_0.
$$

注意这里的方向！因为我们想严格控制“把不合格的次品放行”的风险，所以把“次品率不达标（$$\theta \ge \theta_0$$）”放在 $$H_0$$，把“确实合格（$$\theta < \theta_0$$）”放在 $$H_1$$。

</details>

<div class="supp" markdown="1">

**直觉　老师教你一招定 $$H_0$$ 和 $$H_1$$ 的“举证责任法则”**

很多同学一看到文字题就纠结：到底谁放 $$H_0$$，谁放 $$H_1$$？记住一句话：<strong>你想用数据“证明”或“宣布”的新结论，放进 $$H_1$$；你最害怕错误宣布、因此必须死守错误率上限 $$\alpha$$ 的保守立场，放进 $$H_0$$。</strong>

-   在质检问题里，错误拒绝 $$H_0$$ 意味着“次品率其实 $$\ge \theta_0$$，却宣布达标”——这是最危险的事故，所以 $$\theta \ge \theta_0$$ 必须放在 $$H_0$$ 接受保护。
-   等号一般归在 $$H_0$$ 一侧，这样边界点 $$\theta = \theta_0$$ 也被纳入了第一类错误的控制范围。

</div>

<h3 id="L4-4" markdown="span">P4–6　检验规则、两类错误与构造步骤（Rejection Region &amp; Errors） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW7 Q3 逐项判断一、二类错误、拒绝域、显著性水平、功效及似然比的含义。先写清概率在哪个参数下计算。</p>

<div id="c52" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Hypothesis Test, Rejection Region &amp; Acceptance Region</h4>

一个 <strong>hypothesis test</strong>（假设检验规则）把样本空间 $$\mathcal{X}$$ 划分为两个互补区域：

-   <strong>Rejection Region / Critical Region</strong>（拒绝域，$$R$$）：当观测样本 $$x \in R$$ 时，我们<strong>拒绝 $$H_0$$</strong>（reject $$H_0$$）。
-   <strong>Acceptance Region</strong>（接受域 / 不拒绝域，$$R^c$$）：当 $$x \in R^c$$ 时，我们<strong>保留 / 不拒绝 $$H_0$$</strong>（retain / fail to reject $$H_0$$）。

</div>

在实践中，我们通常按以下三步构造一个检验（P6）：设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} f(x\mid\theta)$$，

1.  选择一个合适的 <strong>test statistic</strong>（检验统计量）$$T_n = T_n(X_1,\dots,X_n)$$；
2.  确定对应的 <strong>rejection region</strong> $$R$$；
3.  拿到观测数据后，若 $$T_n \in R$$ 则拒绝 $$H_0$$，否则保留 $$H_0$$。

<strong>法庭类比与两类错误（P4–5）：</strong>假设检验就像一场<strong>刑事审判</strong>。被告先被推定无罪（相当于 $$H_0$$），陪审团的问题并不是“被告客观上到底有没有罪”，而是“现有证据是否足够充分以推翻无罪推定”。证据不足时宣判“无罪释放”（retain $$H_0$$），并不等于证明了被告绝对清白；同样，<strong>“不拒绝 $$H_0$$”不等于“证明 $$H_0$$ 为真”</strong>，而<strong>“拒绝 $$H_0$$”也只是说数据与 $$H_0$$ 冲突，并不直接等同于无条件接受某种具体机制</strong>。

把“客观真相”和“我们的决策”排成一张 $$2\times 2$$ 表格，就得到了两类错误：

| 客观真相（Truth） | 决策：Retain $$H_0$$（不拒绝） | 决策：Reject $$H_0$$（拒绝） |
| :--- | :--- | :--- |
| $$H_0$$ 为真（$$\theta \in \Omega_0$$） | 正确决策（$$\checkmark$$） | <strong>Type I error</strong><br />第一类错误 / False Positive |
| $$H_1$$ 为真（$$\theta \in \Omega_1$$） | <strong>Type II error</strong><br />第二类错误 / False Negative | 正确决策（$$\checkmark$$） |

<p class="related" markdown="span"><span>关联作业</span> [HW7 第 1 题　二项检验的水平与功效](/statistics/ch04-10.html#hw7q1)</p>

<h3 id="L4-7" markdown="span">P7–8　Power Function、Size、Level 与 Unbiased Test <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW7 Q1](/statistics/ch04-10.html#hw7q1)、Q3 由拒绝域写出功效函数。十次抛币只在全正或全反时拒绝，拒绝概率为 $$p^{10}+(1-p)^{10}$$，分别代入 $$0.5$$ 和 $$0.1$$。</p>

为了定量评价一条检验规则在“反复抽样”下的表现，我们引入整个假设检验中最核心的函数——<strong>power function</strong>。

<div id="c53" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Power Function, Size, Level &amp; Unbiased Test</h4>

设检验规则在 $$T_n(X_1,\dots,X_n) \in R$$ 时拒绝 $$H_0$$：

1.  <strong>Power Function</strong>（功效函数）：对每一个可能的参数 $$\theta \in \Omega$$，定义为该参数下拒绝 $$H_0$$ 的概率

    $$
    \beta(\theta) = P_\theta\big(T_n(X_1,\dots,X_n) \in R\big).
    $$

    -   当 $$\theta \in \Omega_0$$ 时，$$\beta(\theta)$$ 是该点处的 <strong>Type I error probability</strong>（我们希望它尽量小）；
    -   当 $$\theta \in \Omega_1$$ 时，$$\beta(\theta)$$ 是正确发现真实效应的概率，即 <strong>power</strong>（我们希望它尽量大），而 $$1 - \beta(\theta)$$ 则是 <strong>Type II error probability</strong>。

2.  <strong>Size-$$\alpha$$ Test</strong> 与 <strong>Level-$$\alpha$$ Test</strong>：给定预设的 <strong>significance level</strong> $$\alpha \in (0,1)$$（如 $$0.05$$），

    $$
    \textbf{size-}\alpha\textbf{ test:}\quad \sup_{\theta \in \Omega_0} \beta(\theta) = \alpha;
        \qquad\qquad
        \textbf{level-}\alpha\textbf{ test:}\quad \sup_{\theta \in \Omega_0} \beta(\theta) \le \alpha.
    $$

3.  <strong>Unbiased Test</strong>（无偏检验）：若对所有 $$\theta' \in \Omega_1$$ 和所有 $$\theta'' \in \Omega_0$$ 都有

    $$
    \beta(\theta') \ge \beta(\theta''),
    $$

    则称该检验是无偏的。换言之，在任何备择真相下拒绝 $$H_0$$ 的倾向，都不能低于在任何零假设真相下误拒的倾向。

</div>

<div class="supp" markdown="1">

**直觉　为什么一定要取上确界 $$\sup_{\theta \in \Omega_0}$$？以及 Size vs. Level 的区别**

<strong>第一，为什么是 $$\sup$$ 而不是某个点？</strong>当 $$H_0$$ 是复合假设（例如 $$H_0:\theta \le \theta_0$$）时，我们并不知道真实参数到底是 $$\Omega_0$$ 里的哪一个。取 $$\sup_{\theta \in \Omega_0}\beta(\theta) \le \alpha$$ 是一种<strong>最坏情况保护（worst-case guarantee）</strong>：无论真实的零假设参数藏在 $$\Omega_0$$ 的哪个角落，犯第一类错误的概率都不会突破红线 $$\alpha$$。

<strong>第二，区分 <strong>size</strong> 和 <strong>level</strong>：</strong>

-   <strong>size</strong> 是检验的“真实最大误报率”（恰好等于 $$\sup_{\Omega_0}\beta(\theta)$$）；
-   <strong>level</strong> 是你对它的“预算上限要求”（只要 $$\sup_{\Omega_0}\beta(\theta) \le \alpha$$ 就合格）。

例如某个离散检验的最大误报率其实是 $$0.03125$$，那么它是一个 <strong>size-$$0.03125$$ test</strong>，同时也是一个 <strong>level-$$0.05$$ test</strong>（但不是 size-$$0.05$$ test！）。

<strong>第三，检验设计的总战略（P8）：</strong>两类错误存在天然权衡（把拒绝域变大，power 上升，但 Type I error 也上升）。Neyman–Pearson 框架的解法是：<strong>先固定 $$\alpha$$，锁死 $$\sup_{\theta \in \Omega_0}\beta(\theta) \le \alpha$$；再在所有合格的 level-$$\alpha$$ test 中，去最大化 $$\theta \in \Omega_1$$ 处的 $$\beta(\theta)$$。</strong>

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW7 第 1 题　二项检验的水平与功效](/statistics/ch04-10.html#hw7q1) [HW7 第 6 题　由分布函数构造检验并计算功效](/statistics/ch04-10.html#hw7q6)</p>

<h3 id="L4-9" markdown="span">P9　例题：已知方差的正态单侧检验与功效曲线 <small class="priority key">重点</small></h3>

<div class="example" markdown="1">

<h4 markdown="span">例题　已知方差的单侧正态检验（P9）</h4>

设随机样本 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, \sigma^2)$$，其中 $$\sigma^2 > 0$$ 已知，$$\theta$$ 未知。考虑单侧假设检验：

$$
H_0 : \theta = \theta_0 \qquad \text{versus} \qquad H_1 : \theta > \theta_0
$$

（若参数空间为整个 $$\mathbb{R}$$，自然地也可考虑复合零假设 $$H_0:\theta \le \theta_0$$）。采用拒绝规则 $$T_n > c$$，其中检验统计量为

$$
T_n = \frac{\bar{X}_n - \theta_0}{\sigma / \sqrt{n}}.
$$

<strong>求</strong>：（1）该检验的 <strong>power function</strong> $$\beta(\theta)$$；（2）如何选取临界值 $$c$$ 使其成为一个 <strong>size-$$\alpha$$ test</strong>？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：通过标准化求 $$\beta(\theta)$$。**

当真实均值为 $$\theta$$ 时，$$\bar{X}_n \sim N(\theta, \sigma^2/n)$$，所以真正的标准正态变量是 $$Z = \frac{\bar{X}_n - \theta}{\sigma/\sqrt{n}} \sim N(0,1)$$。注意 $$T_n$$ 减去的是 $$\theta_0$$ 而不是 $$\theta$$，我们把它拆开（加一个 $$\theta$$ 再减一个 $$\theta$$）：

$$
\begin{align*}
  \beta(\theta)
  &= P_\theta\left(\frac{\bar{X}_n - \theta_0}{\sigma / \sqrt{n}} > c\right)
   = P_\theta\left(\frac{\bar{X}_n - \theta}{\sigma / \sqrt{n}} + \frac{\theta - \theta_0}{\sigma / \sqrt{n}} > c\right) \\
  &= P_\theta\left(Z > c + \frac{\theta_0 - \theta}{\sigma / \sqrt{n}}\right)
   = 1 - \Phi\!\left(c + \frac{\theta_0 - \theta}{\sigma / \sqrt{n}}\right),
\end{align*}
$$

其中 $$\Phi(\cdot)$$ 是标准正态分布的 <strong>cdf</strong>。

**Step 2：求最坏第一类错误率并定临界值 $$c$$。**

因为 $$\Phi$$ 严格递增，当 $$\theta$$ 增大时，$$c + \frac{\theta_0 - \theta}{\sigma/\sqrt{n}}$$ 严格递减，于是 $$\beta(\theta)$$ 是关于 $$\theta$$ 的<strong>严格递增函数</strong>！

-   对 $$H_0:\theta = \theta_0$$（甚至对复合零假设 $$H_0:\theta \le \theta_0$$），零假设内的上确界都在边界 $$\theta = \theta_0$$ 处达到：

    $$
    \sup_{\theta \in \Omega_0} \beta(\theta) = \beta(\theta_0) = 1 - \Phi(c).
    $$

-   令 $$1 - \Phi(c) = \alpha$$，即 $$\Phi(c) = 1 - \alpha$$。按本页采用的<strong>下侧分位数记号</strong> $$z_q = \Phi^{-1}(q)$$，解得

    $$
    \boxed{c = z_{1-\alpha}, \qquad \text{拒绝 } H_0 \iff \frac{\bar{X}_n - \theta_0}{\sigma / \sqrt{n}} > z_{1-\alpha}.}
    $$

下面我们画出这条 <strong>power function</strong> 随 $$\theta$$ 变化的图像，直观感受“零假设区域控制在 $$\alpha$$ 以下、备择区域迅速爬升趋近于 1”的理想形态：

![例题：已知方差的正态单侧检验与功效曲线 · 图 2](fig/lecture-04-02.png){: width="1500" height="828" loading="lazy" decoding="async" }

</details>

<div class="supp" markdown="1">

**直觉　看图体会两个直观性质**

1.  <strong>样本量 $$n$$ 越大，曲线在 $$\theta_0$$ 右侧爬升得越陡峭</strong>：对任何固定的真实效应 $$\theta > \theta_0$$，只要 $$n \to \infty$$，就有 $$\beta(\theta) \to 1$$（检验具有相合性，<strong>consistency</strong>）。
2.  <strong>在门槛 $$\theta = \theta_0$$ 处，函数值永远钉死在 $$\alpha$$</strong>：增大 $$n$$ 并不会让 $$\beta(\theta_0)$$ 趋于 0，因为我们人为地把 $$\alpha$$ 固定为了误报预算。

</div>

<aside class="stats-lab" id="lab-L4-9" data-lab="L4-9" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>拒绝域固定，功效为什么还会变？</h4>

取 θ₀ = 0，标准误为 1。先看零假设边界，再向右移真实均值。

<div data-experiment hidden>
<div data-control><label>真实均值 θ <output for="control-L4-9"></output><input type="range" id="control-L4-9" min="-20" max="50" step="1" value="0"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

检验 θ ≤ 0 对 θ &gt; 0。给定显著性水平 5%，右尾临界值固定为 1.645。当 X̄ 服从 N(θ,1) 时，拒绝概率为 Φ(θ−1.645)。把每个 θ 对应的金色面积画成一个点，就得到上面的功效曲线。

[相关知识卡　Definition：Power Function, Size, Level &amp; Unbiased Test](/statistics/ch04-02.html#c53)

</details>

</aside>

<h3 id="L4-10" markdown="span">P10　六大检验构造方法总览（Methods for Constructing Tests）</h3>

10 月 28 日课上，老师先回顾了检验步骤。写出 $$H_0,H_1$$，选统计量和拒绝方向，再在 $$H_0$$ 下确定临界值。最后把观测值代入，判断是否拒绝 $$H_0$$。

在 P10，本讲梳理了统计学中最核心的六类假设检验构造工具，它们构成了后续所有模块的方法骨架：

| 方法名称 | 核心思路与适用场景 | 本讲位置 |
| :--- | :--- | :--- |
| <strong>Likelihood Ratio Test (LRT)</strong> | 比较 $$H_0$$ 内与全空间的最大似然；最通用，能处理 nuisance parameters | Module 2 &amp; 4 |
| <strong>Neyman–Pearson Test</strong> | 简单零假设对简单备择的最优功效（UMP）；经 MLR 推广至单侧复合检验 | Module 3 |
| <strong>Wald Test</strong> &amp; <strong>Score Test</strong> | 基于 MLE 渐近正态性与似然斜率的大样本检验，与 LRT 构成大样本三巨头 | Module 4 |
| <strong>UIT</strong> &amp; <strong>IUT</strong> | 利用交集/并集结构，把复杂多维假设拆解为多个简单子检验再组合 | Module 5 |
| <strong>Permutation Test</strong> | 非参数方法，利用 $$H_0$$ 下标签的可交换性直接给出有限样本精确 p-value | Module 7（不考） |
| <strong>Bayesian Tests</strong> | 结合先验分布与后验概率/贝叶斯因子作决策（本讲仅作方法列举，不展开） | 仅概念提及 |

## 4.3 似然比检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=12) · [本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<p id="L4-m2" class="stats-module" markdown="span">模块 2　·　P11–22　·　Likelihood Ratio Tests (LRT)</p>

在 Lecture 3 中，<strong>Maximum Likelihood Estimation (MLE)</strong> 教会了我们用似然函数去衡量“哪个参数最能解释当前数据”。现在我们把同一个直觉搬到假设检验里：如果 $$H_0$$ 所允许的参数里，哪怕挑出“表现最好”的那一个，解释数据的能力都远远比不上整个参数空间里的最佳表现，那我们就有充分理由怀疑 $$H_0$$ 是错的！这就是 <strong>Likelihood Ratio Test (LRT)</strong>。

<h3 id="L4-11" markdown="span">P11–12　LRT 的定义与直观解释（Definition &amp; Rationale） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW7 Q4–6 从密度比确定拒绝方向。正态尺度题分 $$\sigma_1$$ 较大和较小两种情形，双指数题看 $$\sum \vert X_i\vert$$，给出分布函数时先求导，再定临界值和功效。</p>

<div id="c54" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Likelihood Ratio Test (LRT) Statistic</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} f(x\mid\theta)$$，参数 $$\theta \in \Theta \subset \mathbb{R}^k$$，联合似然函数为 $$L(\theta\mid x) = \prod_{i=1}^n f(x_i\mid\theta)$$。为检验 $$H_0:\theta \in \Theta_0$$ vs. $$H_1:\theta \in \Theta_1$$（$$\Theta_1 = \Theta \setminus \Theta_0$$），定义 <strong>likelihood ratio test statistic</strong> 为

$$
\lambda(x) = \frac{\sup_{\theta \in \Theta_0} L(\theta \mid x)}{\sup_{\theta \in \Theta} L(\theta \mid x)}.
$$

任何具有如下拒绝域形式的检验都称为一个 <strong>Likelihood Ratio Test (LRT)</strong>：

$$
\text{拒绝 } H_0 \iff \lambda(x) \le c, \qquad \text{其中 } c \in [0, 1] \text{ 为临界常数。}
$$

</div>

<div class="supp" markdown="1">

**直觉　读懂 $$\lambda(x)$$ 的三个关键细节（P12）**

1.  <strong>为什么分母是对整个 $$\Theta$$ 取上确界，而不是只在 $$\Theta_1$$ 上？</strong>因为 $$\Theta_0 \subset \Theta$$，所以分子一定不超过分母，自动保证了 $$0 \le \lambda(x) \le 1$$！而且一旦全局最优拟合（无约束 MLE $$\widehat\theta$$）本来就落在 $$\Theta_0$$ 里，分子就等于分母，$$\lambda(x) = 1$$——说明数据完全站在 $$H_0$$ 这边，绝不应该拒绝。
2.  <strong>离散情形下的最直观理解（P12）</strong>：当 $$f(x\mid\theta)$$ 是离散 <strong>pmf</strong> 时，分子是“在 $$H_0$$ 范围内，当前样本能达到的最大出现概率”，分母是“在整个模型范围内，当前样本能达到的最大出现概率”。如果比值 $$\lambda(x)$$ 非常接近 0，就说明 $$H_1$$ 中存在某个参数，让这批数据出现的可能性远远高于 $$H_0$$ 里的任何参数——此时就该拒绝 $$H_0$$！
3.  <strong>如何选临界值 $$c$$？</strong>LRT 本身只帮你定下了“统计量长什么样”以及“越小越拒绝”的方向；真正决定 $$c$$ 取多少，还得把 $$\lambda(x) \le c$$ 化简成一个我们知道分布的统计量，再按 $$\sup_{\theta\in\Theta_0}P_\theta(\lambda(X)\le c) \le \alpha$$ 去校准。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW7 第 6 题　由分布函数构造检验并计算功效](/statistics/ch04-10.html#hw7q6) [HW11 第 6 题　为什么 ANOVA 的 F 检验就是 LRT](/statistics/ch08-09.html#hw11q6)</p>

<h3 id="L4-13" markdown="span">P13　例题：已知方差正态均值的双侧 LRT <small class="priority key">重点</small></h3>

<p class="review teal" markdown="span"><strong>课堂答疑</strong> 10 月 28 日课上，老师解释了“在 $$H_0$$ 下”如何计算概率。先固定一个满足 $$H_0$$ 的参数值求拒绝概率。若有多个可能值，就要控制这些概率的上确界。</p>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW9 Q5](/statistics/ch05-09.html#hw9q5) 已知方差时，分别写出双侧、左尾和右尾检验的接受域，再反演区间（L5 P11–14）。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　正态分布双侧均值的 LRT（P13）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$（方差已知为 $$1$$，未知均值为 $$\theta$$）。检验双侧假设：

$$
H_0 : \theta = \theta_0 \qquad \text{versus} \qquad H_1 : \theta \ne \theta_0.
$$

<strong>求</strong>：似然比统计量 $$\lambda(X)$$，并给出精确的 <strong>level-$$\alpha$$ LRT</strong> 拒绝域。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出似然函数并求两个极大值。**

联合似然函数为

$$
L(\theta \mid x) = (2\pi)^{-n/2} \exp\!\left(-\frac{1}{2}\sum_{i=1}^n (x_i - \theta)^2\right).
$$

在全空间 $$\Theta = \mathbb{R}$$ 上，无约束 MLE 是 $$\widehat\theta = \bar{x}$$；在零假设 $$\Theta_0 = \{\theta_0\}$$ 上，只有一个点 $$\theta_0$$ 可选。

**Step 2：用经典的平方和分解化简 $$\lambda(x)$$。**

把 $$x_i - \theta_0$$ 拆成 $$(x_i - \bar{x}) + (\bar{x} - \theta_0)$$ 再平方求和，交叉项 $$2(\bar{x}-\theta_0)\sum_{i=1}^n(x_i-\bar{x}) = 0$$ 刚好消掉，得到

$$
\sum_{i=1}^n (x_i - \theta_0)^2 = \sum_{i=1}^n (x_i - \bar{x})^2 + n(\bar{x} - \theta_0)^2.
$$

代入分子分母，$$\sum(x_i-\bar{x})^2$$ 这一项和常数 $$(2\pi)^{-n/2}$$ 全部约分消去，留下极其干净的结果：

$$
\lambda(x) = \frac{L(\theta_0 \mid x)}{L(\bar{x} \mid x)} = \exp\!\left(-\frac{n}{2}(\bar{x} - \theta_0)^2\right).
$$

**Step 3：等价变形并校准显著性水平 $$\alpha$$。**

对 $$\lambda(x) \le c$$（$$0 < c < 1$$）两边取对数：

$$
\lambda(x) \le c \iff -\frac{n}{2}(\bar{x} - \theta_0)^2 \le \log c \iff \vert\bar{x} - \theta_0\vert \ge \sqrt{\frac{-2\log c}{n}} \triangleq c'.
$$

注意我们根本不需要真的去解 $$c$$ 是多少！直接令 $$T_n = \sqrt{n}(\bar{X} - \theta_0)$$，在 $$H_0$$ 下精确有 $$T_n \sim N(0, 1)$$。为了使 $$P_{\theta_0}(\vert T_n\vert > c'') = \alpha$$，两侧尾部各分 $$\alpha/2$$，于是按<strong>下侧分位数记号</strong>得到最终检验规则：

$$
\boxed{\text{拒绝 } H_0 \iff \vert T_n\vert = \sqrt{n}\,\vert\bar{X} - \theta_0\vert > z_{1-\alpha/2}.}
$$

</details>

<h3 id="L4-14" markdown="span">P14–15　例题 8.2.3：平移指数分布的单侧 LRT（支撑集依赖参数）</h3>

10 月 28 日课上，老师先用样本最小值确定参数的可行范围，再在 $$H_0$$ 下求最大似然。下面接着用最小值的分布算出精确临界值。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 8.2.3：位置参数指数分布的单侧 LRT（P14–15）</h4>

设 $$X_1,\dots,X_n$$ 是来自平移指数分布（<strong>shifted exponential distribution</strong>）的随机样本，其 <strong>pdf</strong> 为

$$
f(x \mid \theta) = \begin{cases} e^{-(x-\theta)}, & x \ge \theta, \\ 0, & x < \theta, \end{cases}
  \qquad -\infty < \theta < \infty.
$$

考虑单侧检验：$$H_0 : \theta \le \theta_0$$ vs. $$H_1 : \theta > \theta_0$$。

<strong>求</strong>：似然比统计量 $$\lambda(x)$$ 以及对应的拒绝域形式（并补充说明如何精确确定临界值 $$c$$）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出含示性条件的似然函数。**

所有观测都必须满足 $$x_i \ge \theta$$，这等价于最小次序统计量 $$x_{(1)} = \min_{1\le i\le n} x_i \ge \theta$$。因此

$$
L(\theta \mid x) = \begin{cases} e^{-\sum_{i=1}^n x_i + n\theta}, & \theta \le x_{(1)}, \\ 0, & \theta > x_{(1)}. \end{cases}
$$

**Step 2：求分母（无约束最大值）与分子（$$H_0$$ 内最大值）。**

在可行区间 $$(-\infty, x_{(1)}]$$ 上，$$L(\theta\mid x)$$ 关于 $$\theta$$ 严格单调递增（斜率为正，没有驻点！），所以最大值一定取在可行区间的<strong>右端点</strong>：

-   <strong>分母（全空间 $$\theta \in \mathbb{R}$$）</strong>：右端点就是 $$x_{(1)}$$，所以无约束最大值为 $$L(x_{(1)} \mid x) = e^{-\sum x_i + n x_{(1)}}$$。

-   <strong>分子（受限于 $$\theta \le \theta_0$$）</strong>：可行区间变成 $$\theta \le \min(x_{(1)}, \theta_0)$$，因此必须<strong>分情况讨论</strong>：

    -   若 $$x_{(1)} \le \theta_0$$，全局最优点 $$x_{(1)}$$ 已经落在 $$H_0$$ 内，分子等于分母，故 $$\lambda(x) = 1$$；
    -   若 $$x_{(1)} > \theta_0$$，$$H_0$$ 内能取到的最大可行点是边界 $$\theta_0$$，分子为 $$L(\theta_0\mid x)$$。

两式相除，公共因子 $$e^{-\sum x_i}$$ 消去，得到：

$$
\lambda(x) = \begin{cases} e^{-n(x_{(1)} - \theta_0)}, & x_{(1)} > \theta_0, \\ 1, & x_{(1)} \le \theta_0. \end{cases}
$$

**Step 3：化简拒绝域并补充精确水平校准。**

对任意 $$0 < c < 1$$，$$\lambda(x) \le c$$ 只有在 $$x_{(1)} > \theta_0$$ 时才可能成立，解不等式 $$e^{-n(x_{(1)} - \theta_0)} \le c$$ 即得：

$$
\boxed{R = \left\{x : x_{(1)} \ge \theta_0 - \frac{\log c}{n}\right\}.}
$$

<strong>补充校准（怎么选 $$c$$ 使 size 恰为 $$\alpha$$？）：</strong>对任意 $$t \ge \theta$$，由独立性有 $$P_\theta(X_{(1)} \ge t) = \prod_{i=1}^n P_\theta(X_i \ge t) = e^{-n(t-\theta)}$$。代入 $$t = \theta_0 - \frac{\log c}{n} > \theta_0$$，对所有 $$\theta \le \theta_0$$：

$$
\beta(\theta) = e^{-n(\theta_0 - \frac{\log c}{n} - \theta)} = c\,e^{-n(\theta_0 - \theta)} \le c = \beta(\theta_0).
$$

因此 $$\sup_{\theta\le\theta_0}\beta(\theta) = c$$！也就是说，这里<strong>直接取 $$c = \alpha$$</strong>，就能得到精确的 size-$$\alpha$$ 拒绝域 $$X_{(1)} \ge \theta_0 - \frac{\log\alpha}{n}$$！

</details>

<h3 id="L4-16" markdown="span">P16–19　LRT 与充分统计量（LRTs and Sufficiency）</h3>

10 月 28 日课上，老师提醒先写因子分解。只要含参数的那一项仅通过 $$T(x)$$ 依赖样本，分子和分母中相同的无关因子就能约去。

回头看刚才的 Example 8.2.3，有没有发现一个巧合：虽然数据有 $$n$$ 个数，但最后算出来的 $$\lambda(x)$$ 里只出现了最小次序统计量 $$x_{(1)}$$？这绝非巧合——因为 $$X_{(1)}$$ 是 $$\theta$$ 的 <strong>sufficient statistic</strong>（充分统计量）！

<div id="c55" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem：LRT Invariance under Sufficiency（P16）</h4>

设 $$T(X)$$ 是参数 $$\theta$$ 的一个 <strong>sufficient statistic</strong>，其 <strong>pdf / pmf</strong> 为 $$g(t\mid\theta)$$。记基于原始样本 $$X$$ 的似然比统计量为 $$\lambda(x)$$，基于充分统计量 $$T$$ 及其似然 $$L^*(\theta\mid t) = g(t\mid\theta)$$ 构造的似然比统计量为 $$\lambda^*(t)$$，则对样本空间中的每个 $$x$$（在满足 $$h(x)>0$$ 的有效样本点上），都有

$$
\lambda^*(T(x)) = \lambda(x).
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

由 <strong>Factorization Theorem</strong>（[因子分解定理](/statistics/ch02-03.html#c11)），存在与 $$\theta$$ 无关的非负函数 $$h(x)$$，使得联合密度满足 $$f(x\mid\theta) = g(T(x)\mid\theta)\,h(x)$$。把 $$h(x)$$ 从关于 $$\theta$$ 的上确界里直接提出来并约掉：

$$
\begin{align*}
  \lambda(x)
  &= \frac{\sup_{\theta \in \Omega_0} f(x \mid \theta)}{\sup_{\theta \in \Omega} f(x \mid \theta)}
   = \frac{\sup_{\theta \in \Omega_0} g(T(x) \mid \theta)\,h(x)}{\sup_{\theta \in \Omega} g(T(x) \mid \theta)\,h(x)} \\
  &= \frac{\sup_{\theta \in \Omega_0} g(T(x) \mid \theta)}{\sup_{\theta \in \Omega} g(T(x) \mid \theta)}
   = \frac{\sup_{\theta \in \Omega_0} L^*(\theta \mid T(x))}{\sup_{\theta \in \Omega} L^*(\theta \mid T(x))}
   = \lambda^*(T(x)). \qquad \square
\end{align*}
$$

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 8.2.5：直接用充分统计量 $$X_{(1)}$$ 构造 LRT（P18–19）</h4>

回到 Example 8.2.3 的平移指数分布模型 $$f(x\mid\theta) = e^{-(x-\theta)}\mathbf{1}\{x\ge\theta\}$$。利用 $$X_{(1)}$$ 的充分性，直接从 $$X_{(1)}$$ 的分布出发推导 $$H_0:\theta \le \theta_0$$ vs. $$H_1:\theta > \theta_0$$ 的 LRT。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：确认充分性并写出 $$X_{(1)}$$ 的密度。**

因为 $$L(\theta\mid x) = e^{n\theta}\mathbf{1}\{x_{(1)}\ge\theta\} \cdot e^{-\sum x_i}$$，由 <strong>Factorization Theorem</strong>，$$T = X_{(1)}$$ 是 $$\theta$$ 的充分统计量。由 $$P_\theta(X_{(1)} > y) = e^{-n(y-\theta)}$$（$$y \ge \theta$$）求导，立即得到 $$X_{(1)}$$ 的密度即似然函数：

$$
L^*(\theta \mid x_{(1)}) = g(x_{(1)} \mid \theta) = \begin{cases} n e^{-n(x_{(1)} - \theta)}, & \theta \le x_{(1)}, \\ 0, & \theta > x_{(1)}. \end{cases}
$$

**Step 2：直接求比值。**

当 $$x_{(1)} > \theta_0$$ 时，分母取 $$\theta = x_{(1)}$$ 得 $$n$$，分子取 $$\theta = \theta_0$$ 得 $$n e^{-n(x_{(1)}-\theta_0)}$$，比值立即就是 $$e^{-n(x_{(1)}-\theta_0)}$$；当 $$x_{(1)} \le \theta_0$$ 时比值为 $$1$$。与之前对整个样本求似然比得到的结果<strong>完全一致</strong>，而且计算轻松得多！

</details>

<h3 id="L4-20" markdown="span">P20–22　干扰参数与 Example 8.2.6：单侧 Student's $$t$$-Test <small class="priority key">重点</small></h3>

<p class="review teal" markdown="span"><strong>课堂勘误</strong> 10 月 28 日课上，老师更正了 P22 的记号。离差平方和除以 $$n-1$$ 得到样本方差 $$S^2$$，再开方才得到 $$S$$。所以 $$t$$ 统计量的分母为 $$S/\sqrt n$$。从似然比化到 $$t$$ 的推导见下文。</p>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW9 Q1、Q2(a) 固定方差比或 $$a$$ 后仍须求受限极大似然。HW10 Q2、Q4 分别用 $$t$$ 和 $$F$$ 分布构造单、双侧检验。</p>

现实模型里经常包含我们并不关心、却又不知道其真值的参数，称为 <strong>nuisance parameters</strong>（干扰参数，例如检验正态均值 $$\mu$$ 时未知的方差 $$\sigma^2$$）。LRT 的一大威力在于：<strong>不需要任何额外规则，只要在分子分母里顺便把干扰参数也一并最大化掉（即 profile likelihood 思想），就能自动导出大名鼎鼎的 $$t$$-test！</strong>

<div class="example" markdown="1">

<h4 markdown="span">例题　Ex. 8.2.6：未知方差正态均值单侧 LRT（$$t$$-Test，P21–22）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中均值 $$\mu \in \mathbb{R}$$ 与方差 $$\sigma^2 > 0$$ <strong>均未知</strong>。检验单侧假设：

$$
H_0 : \mu \le \mu_0 \qquad \text{versus} \qquad H_1 : \mu > \mu_0.
$$

<strong>求</strong>：似然比统计量 $$\lambda(x_1,\dots,x_n)$$，证明拒绝条件 $$\lambda(x) < c$$ 等价于 $$T_n > k$$，并给出最终的精确 <strong>size-$$\alpha$$ Student's $$t$$-test</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：求无约束 MLE $$(\widehat\mu, \widehat\sigma^2)$$ 与受约束 MLE $$(\widehat\mu_0, \widehat\sigma_0^2)$$。**

对数似然函数为

$$
\ell(\mu, \sigma^2) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log\sigma^2 - \frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2.
$$

-   <strong>无约束（全空间）</strong>：熟知 $$\widehat\mu = \bar{x}$$，$$\widehat\sigma^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2$$。代入后最大似然为

    $$
    L(\widehat\mu, \widehat\sigma) = (2\pi e\,\widehat\sigma^2)^{-n/2}.
    $$

-   <strong>受约束（$$H_0:\mu \le \mu_0$$）</strong>：固定任意 $$\mu$$，对 $$\sigma^2$$ 求导令其为 0，最优方差恒为 $$\widehat\sigma^2(\mu) = \frac{1}{n}\sum_{i=1}^n (x_i - \mu)^2$$，此时 $$L(\mu, \widehat\sigma(\mu)) \propto \left[\sum_{i=1}^n (x_i - \mu)^2\right]^{-n/2}$$。因此最大化似然等价于最小化 $$\sum_{i=1}^n (x_i - \mu)^2 = \sum(x_i-\bar{x})^2 + n(\bar{x}-\mu)^2$$：

    -   若 $$\bar{x} \le \mu_0$$，最优解就在 $$\widehat\mu_0 = \bar{x} \in H_0$$ 处达到，故 $$\widehat\sigma_0^2 = \widehat\sigma^2$$，$$\lambda(x) = 1$$；
    -   若 $$\bar{x} > \mu_0$$，在 $$\mu \le \mu_0$$ 范围内离 $$\bar{x}$$ 最近的边界点是 $$\widehat\mu_0 = \mu_0$$，对应 $$\widehat\sigma_0^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \mu_0)^2$$。

**Step 2：完成关键代数化简（$$\lambda \leftrightarrow T_n$$）。**

当 $$\bar{x} > \mu_0$$ 时（注意只有这时 $$\lambda(x) < 1$$），把两个最大似然相除，常数 $$(2\pi e)^{-n/2}$$ 与 $$n^{-n/2}$$ 全部约掉：

$$
\lambda(x) = \frac{L(\mu_0, \widehat\sigma_0)}{L(\widehat\mu, \widehat\sigma)}
  = \left(\frac{\widehat\sigma^2}{\widehat\sigma_0^2}\right)^{n/2}
  = \left(\frac{\sum_{i=1}^n (x_i - \bar{x})^2}{\sum_{i=1}^n (x_i - \mu_0)^2}\right)^{n/2}.
$$

再次用平方和分解 $$\sum (x_i - \mu_0)^2 = \sum (x_i - \bar{x})^2 + n(\bar{x} - \mu_0)^2$$，分子分母同除以 $$\sum_{i=1}^n (x_i - \bar{x})^2 = (n-1)S^2$$（其中 $$S^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2$$ 为无偏样本方差，$$S = \sqrt{S^2}$$ 为样本标准差）：

$$
\lambda(x) = \left(\frac{1}{1 + \dfrac{n(\bar{x} - \mu_0)^2}{(n-1)S^2}}\right)^{n/2}
  = \left(\frac{1}{1 + \dfrac{T_n^2}{n-1}}\right)^{n/2},
  \qquad \text{其中 } T_n = \frac{\bar{X} - \mu_0}{S / \sqrt{n}}.
$$

注意！因为我们处于 $$\bar{x} > \mu_0$$ 的分支，此时 $$T_n > 0$$。在这个分支上，$$\lambda(x)$$ 是关于 $$T_n > 0$$ 的<strong>严格递减函数</strong>！因此对任何 $$0 < c < 1$$：

$$
\lambda(x) < c \iff \left(T_n > 0 \;\text{ 且 }\; 1 + \frac{T_n^2}{n-1} > c^{-2/n}\right)
  \iff T_n > \sqrt{(n-1)(c^{-2/n} - 1)} \triangleq k > 0.
$$

**Step 3：确定精确临界值（Student's $$t$$-test）。**

在边界 $$\mu = \mu_0$$ 处，由正态抽样分布理论，$$\frac{\bar{X}-\mu_0}{\sigma/\sqrt{n}} \sim N(0,1)$$ 与 $$\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$$ 相互独立，因此 $$T_n \sim t_{n-1}$$。而当 $$\mu < \mu_0$$ 时，$$T_n = \frac{\bar{X}-\mu}{S/\sqrt{n}} + \frac{\mu-\mu_0}{S/\sqrt{n}} < \frac{\bar{X}-\mu}{S/\sqrt{n}}$$，故拒绝概率严格更小，从而 $$\sup_{\mu\le\mu_0}\beta(\mu) = \beta(\mu_0) = P(t_{n-1} > k)$$。令其等于 $$\alpha$$，得到精确的 <strong>size-$$\alpha$$ Student's $$t$$-test</strong>：

$$
\boxed{\text{拒绝 } H_0 \iff T_n = \frac{\bar{X} - \mu_0}{S / \sqrt{n}} > t_{n-1,\alpha}^{\text{(上侧)}} = t_{n-1, 1-\alpha}^{\text{(下侧)}}.}
$$

</details>

<div class="custom" markdown="1">

**易错　单侧与双侧 $$t$$-test 的临界值及样本标准差记号提醒**

1.  <strong>单侧检验临界值不要误用 $$\alpha/2$$</strong>：本题是<strong>单侧检验</strong> $$H_0:\mu \le \mu_0$$ vs. $$H_1:\mu > \mu_0$$，应把全部拒绝概率 $$\alpha$$ 放在右尾，临界值为上侧分位数 $$t_{n-1,\alpha}$$（若用下侧分位数记号则是 $$t_{n-1,1-\alpha}$$）；而 $$t_{n-1,\alpha/2}$$ 仅用于<strong>双侧检验</strong> $$\vert T_n\vert > t_{n-1,\alpha/2}$$。
2.  <strong>区分样本标准差 $$S$$ 与样本方差 $$S^2$$</strong>：统计量 $$T_n$$ 分母中出现的是开根号后的样本标准差 $$S = \sqrt{\frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2}$$，而非样本方差 $$S^2 = \frac{1}{n-1}\sum_{i=1}^n(X_i-\bar{X})^2$$。

</div>

## 4.4 最优检验与一致最强检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=18) · [本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<p id="L4-m3" class="stats-module" markdown="span">模块 3　·　P23–43　·　Optimal Tests: UMP, Neyman–Pearson Lemma &amp; MLR</p>

到目前为止，我们学会了用 LRT 构造一个合理的检验。但你可能会追问一个更深刻的问题：<strong>在所有满足第一类错误率不超过 $$\alpha$$ 的检验规则里，有没有一个“绝对王者”，在每一个备择参数 $$\theta \in \Theta_1$$ 处都拥有最高的 power？</strong>

本模块回答的就是这个最优性问题：先定义这种“绝对王者”（<strong>UMP test</strong>），再通过 <strong>Neyman–Pearson Lemma</strong> 解决“简单 vs. 简单”问题，接着用 <strong>Monotone Likelihood Ratio (MLR)</strong> 与 <strong>Karlin–Rubin Theorem</strong> 将它推广到单侧复合检验，最后用一个反例看清为什么在双侧检验里 UMP 通常根本不存在。

<h3 id="L4-23" markdown="span">P23　一致最强检验（Uniformly Most Powerful, UMP Test） <small class="priority key">重点</small></h3>

10 月 28 日课上，老师区分了两个条件。第一类错误概率的上确界不超过 $$\alpha$$ 就满足 level $$\alpha$$，恰等于 $$\alpha$$ 才称为 size $$\alpha$$。比较 UMP 时要逐个备择参数点比较功效。

<div id="c56" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Uniformly Most Powerful (UMP) Level-$$\alpha$$ Test</h4>

记 $$\mathcal{C}_\alpha$$ 为所有 <strong>level-$$\alpha$$ tests</strong>（即满足 $$\sup_{\theta\in\Theta_0}\beta(\theta) \le \alpha$$）构成的集合。若某个检验 $$\phi \in \mathcal{C}_\alpha$$ 及其功效函数 $$\beta(\cdot)$$ 满足：对任意其他检验 $$\phi' \in \mathcal{C}_\alpha$$（功效函数记为 $$\beta'(\cdot)$$），都有

$$
\beta'(\theta) \le \beta(\theta) \qquad \text{对所有 } \theta \in \Theta_1 \text{ 一致成立},
$$

则称该检验为 <strong>Uniformly Most Powerful (UMP) level-$$\alpha$$ test</strong>。

</div>

<div class="supp" markdown="1">

**直觉　“Uniformly（一致地）”这三个字有多苛刻？**

如果 $$\Theta_1$$ 里只有一个点 $$\theta_1$$（简单备择），那么只需在一个点上比谁的 $$\beta(\theta_1)$$ 最大，这一定存在最优解。可一旦 $$\Theta_1$$ 里有无穷多个点，<strong>UMP</strong> 要求的是：<strong>同一条拒绝域规则，必须同时在 $$\Theta_1$$ 里的每一个点上都打败所有对手！</strong>不能在 $$\theta = 1$$ 赢了对手 A，却在 $$\theta = -1$$ 输给对手 B。这正是为什么单侧问题常有 UMP，而双侧问题往往没有 UMP。

</div>

<h3 id="L4-24" markdown="span">P24–27　Neyman–Pearson Lemma：定理与完整证明 <small class="priority key">重点</small></h3>

10 月 28 日课上，老师用两个简单假设说明如何选拒绝域。先按 $$f_1/f_0$$ 从大到小挑选样本点，再用 $$H_0$$ 下的概率定阈值 $$k$$。证明的关键是先得到逐点非负的乘积，再积分比较功效。

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW8 Q2、Q3 用 Neyman–Pearson 引理。零均值正态方差题用 $$\sum X_i^2$$ 和卡方分位数。观测 $$Y=X^\theta$$ 时先求变换密度，再确定水平 $$0.10$$ 的最强检验及第二类错误概率。</p>

我们先解决最纯粹的情形：零假设和备择假设都只含单个完整分布（<strong>simple vs. simple</strong>）：

$$
H_0 : \theta = \theta_0 \qquad \text{versus} \qquad H_1 : \theta = \theta_1.
$$

此时 $$\beta(\theta_0)$$ 就是 Type I error，而 $$\beta(\theta_1)$$ 就是 power。就像背包问题一样：你只有 $$\alpha$$ 这么多的“预算（$$f(x\mid\theta_0)$$ 的积分）”，你想买到尽可能多的“收益（$$f(x\mid\theta_1)$$ 的积分）”。该先挑哪些样本点 $$x$$ 放进拒绝域 $$R$$？答案显而易见——<strong>按“性价比” $$f(x\mid\theta_1) / f(x\mid\theta_0)$$ 从高到低挑！</strong>

<div id="c57" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem：Neyman–Pearson Lemma（P24）</h4>

设 $$f(x\mid\theta)$$ 是样本 $$X = (X_1,\dots,X_n)$$ 的联合 <strong>pdf</strong> 或 <strong>pmf</strong>，检验 $$H_0:\theta=\theta_0$$ vs. $$H_1:\theta=\theta_1$$。考虑拒绝域 $$R$$，若存在常数 $$k \ge 0$$ 使得：

$$
\begin{align}
  x \in R \;\;&\text{if }\; f(x\mid\theta_1) > k\,f(x\mid\theta_0), \qquad
  x \in R^c \;\;\text{if }\; f(x\mid\theta_1) < k\,f(x\mid\theta_0), \tag{8.3.1} \\
  \alpha &= P_{\theta_0}(X \in R), \tag{8.3.2}
\end{align}
$$

则以下两条成立：

<ol type="a" markdown="1">
<li markdown="1">

<strong>Sufficiency（充分性）</strong>：任何满足 (8.3.1) 与 (8.3.2) 的检验都是 <strong>UMP level-$$\alpha$$ test</strong>。

</li>
<li markdown="1">

<strong>Necessity（必要性）</strong>：如果存在一个满足 (8.3.1) 与 (8.3.2) 且 $$k > 0$$ 的检验，那么<strong>每一个</strong> UMP level-$$\alpha$$ test 都必是 <strong>size-$$\alpha$$ test</strong>（满足 (8.3.2)），并且除了至多一个在 $$P_{\theta_0}$$ 与 $$P_{\theta_1}$$ 下概率皆为零的集合 $$A$$（即 $$P_{\theta_0}(X\in A) = P_{\theta_1}(X\in A) = 0$$）之外，都必须满足 (8.3.1)。

</li>
</ol>

</div>

<div class="custom" markdown="1">

**易错　应用 Neyman–Pearson Lemma 条件的两个关键细节**

1.  <strong>为什么充分性要求 $$k \ge 0$$？</strong>在核心不等式 (8.3.3) 中，需要利用 $$k \ge 0$$ 与 $$\alpha - \beta'(\theta_0) \ge 0$$ 推出 $$k(\alpha - \beta'(\theta_0)) \ge 0$$，从而得到 $$\beta(\theta_1) \ge \beta'(\theta_1)$$。
2.  <strong>为什么必要性 Part (b) 需要更强的 $$k > 0$$？</strong>只有严格大于零（$$k > 0$$），才能在证明中从 $$-k(\alpha - \beta'(\theta_0)) \ge 0$$ 两边除以 $$k$$ 推出 $$\beta'(\theta_0) = \alpha$$；随后积分相等才能保证被积函数在两个测度下几乎处处为零（例外集满足 $$P_{\theta_0}(X\in A) = P_{\theta_1}(X\in A) = 0$$）。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

下面按连续型情形（离散型只需把积分换作求和）分步证明（P25–27）：

**Step 1：引入检验函数 $$\phi(x)$$ 并构造核心非负乘积。**

定义 <strong>test function</strong> $$\phi(x) = \mathbf{1}\{x\in R\}$$，满足 (8.3.1) 与 (8.3.2)；任取另一个 level-$$\alpha$$ test，其检验函数为 $$\phi'(x) \in [0, 1]$$，对应功效函数为 $$\beta'(\theta)$$。我们检查乘积

$$
\big(\phi(x) - \phi'(x)\big)\big(f(x\mid\theta_1) - k\,f(x\mid\theta_0)\big)
$$

在每一点 $$x$$ 的符号：

-   若 $$f(x\mid\theta_1) > k\,f(x\mid\theta_0)$$，则由 (8.3.1) 有 $$\phi(x) = 1 \ge \phi'(x)$$，两括号均为非负，乘积 $$\ge 0$$；
-   若 $$f(x\mid\theta_1) < k\,f(x\mid\theta_0)$$，则由 (8.3.1) 有 $$\phi(x) = 0 \le \phi'(x)$$，两括号均为非正，乘积仍 $$\ge 0$$；
-   若 $$f(x\mid\theta_1) = k\,f(x\mid\theta_0)$$，第二个括号直接为 $$0$$，乘积 $$= 0$$。

因此对<strong>每一个 $$x$$</strong>，被积函数都恒 $$\ge 0$$！对全空间积分立即得到核心不等式 (8.3.3)：

$$
\begin{equation}
  0 \le \int \big(\phi(x) - \phi'(x)\big)\big(f(x\mid\theta_1) - k\,f(x\mid\theta_0)\big)\,dx
  = \big[\beta(\theta_1) - \beta'(\theta_1)\big] - k\big[\beta(\theta_0) - \beta'(\theta_0)\big]. \tag{8.3.3}
\end{equation}
$$

**Step 2：证明 (a) 充分性。**

因为 $$\phi$$ 是 size-$$\alpha$$ test，所以 $$\beta(\theta_0) = \alpha$$；因为 $$\phi'$$ 是 level-$$\alpha$$ test，所以 $$\beta'(\theta_0) \le \alpha$$，从而 $$\beta(\theta_0) - \beta'(\theta_0) = \alpha - \beta'(\theta_0) \ge 0$$。又因为 $$k \ge 0$$，移项得：

$$
\beta(\theta_1) - \beta'(\theta_1) \ge k\big(\alpha - \beta'(\theta_0)\big) \ge 0 \implies \beta(\theta_1) \ge \beta'(\theta_1).
$$

这说明 $$\phi$$ 的功效不低于任何其他 level-$$\alpha$$ test，故 $$\phi$$ 是 UMP level-$$\alpha$$ test！

**Step 3：证明 (b) 必要性（当 $$k > 0$$ 时）。**

设 $$\phi'$$ 是任意一个 UMP level-$$\alpha$$ test。既然 $$\phi$$ 也是 UMP，二者的最大功效必然相等：$$\beta(\theta_1) = \beta'(\theta_1)$$。代入 (8.3.3) 得：

$$
0 \le -k\big(\alpha - \beta'(\theta_0)\big).
$$

因为 $$k > 0$$，两边除以 $$k$$ 得 $$\alpha - \beta'(\theta_0) \le 0$$，即 $$\beta'(\theta_0) \ge \alpha$$。结合 $$\phi'$$ 自己是 level-$$\alpha$$（$$\beta'(\theta_0) \le \alpha$$），夹逼得出 $$\beta'(\theta_0) = \alpha$$（即 $$\phi'$$ 必是 size-$$\alpha$$ test）！

进一步，将 $$\beta(\theta_1) = \beta'(\theta_1)$$ 与 $$\beta(\theta_0) = \beta'(\theta_0)$$ 代回 (8.3.3)，右边恰好等于 $$0$$！一个<strong>处处非负的函数</strong>积分等于 $$0$$，它必然几乎处处为 $$0$$。也就是说，在集合 $$\{x : f(x\mid\theta_1) \ne k\,f(x\mid\theta_0)\}$$ 上，除非在一个勒贝格测度为零（从而在 $$P_{\theta_0}$$ 与 $$P_{\theta_1}$$ 下概率均为 $$0$$）的例外集 $$A$$ 上，必须有 $$\phi'(x) = \phi(x)$$。这就证毕了必要性！ $$\square$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW7 第 6 题　由分布函数构造检验并计算功效](/statistics/ch04-10.html#hw7q6) [HW8 第 5 题　单侧 UMP 与双侧反例](/statistics/ch04-10.html#hw8q5)</p>

<h3 id="L4-28" markdown="span">P28–30　Corollary 8.3.13：充分统计量版本的 Neyman–Pearson Lemma <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 10 月 28 日课上，老师简述了 P28 的充分统计量推论，略过了 P29–30 的证明。P25–27 的 Neyman–Pearson 引理仍是作业考点。</p>

<div id="c58" class="theorem" markdown="1">

<h4 markdown="span">结论　Corollary 8.3.13：Neyman–Pearson Lemma via Sufficient Statistic（P28）</h4>

设 $$T(X)$$ 是 $$\theta$$ 的 <strong>sufficient statistic</strong>，其在 $$\theta_i$$ 下的 <strong>pdf / pmf</strong> 记为 $$g(t\mid\theta_i)$$（$$i=0,1$$）。若任何基于 $$T$$、拒绝域为 $$S$$ 的检验满足：存在 $$k \ge 0$$ 使得

$$
\begin{align}
  t \in S \;\;&\text{if }\; g(t\mid\theta_1) > k\,g(t\mid\theta_0), \qquad
  t \in S^c \;\;\text{if }\; g(t\mid\theta_1) < k\,g(t\mid\theta_0), \tag{8.3.4} \\
  \alpha &= P_{\theta_0}(T \in S), \tag{8.3.5}
\end{align}
$$

则该检验是 <strong>UMP level-$$\alpha$$ test</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

令原样本空间的拒绝域为 $$R = \{x : T(x) \in S\}$$。由 <strong>Factorization Theorem</strong>，$$f(x\mid\theta_i) = g(T(x)\mid\theta_i)\,h(x)$$，其中 $$h(x) \ge 0$$ 不依赖 $$\theta$$。把 (8.3.4) 两边同乘非负函数 $$h(x)$$（对 $$h(x)=0$$ 的点两密度同为 0，不影响概率），立即得到原样本空间上的 Neyman–Pearson 条件 (8.3.1)；同时由 (8.3.5) 有 $$P_{\theta_0}(X\in R) = P_{\theta_0}(T(X)\in S) = \alpha$$。由 <strong>Neyman–Pearson Lemma</strong> 的充分性，该基于 $$T$$ 的检验是全样本空间上的 UMP level-$$\alpha$$ test。 $$\square$$

</details>

<h3 id="L4-31" markdown="span">P31–32　例题：离散分布的 UMP Binomial Test</h3>

<p class="review teal" markdown="span"><strong>课堂勘误</strong> 10 月 28 日课上，老师更正了似然比表。每一行都要在同一个 $$x$$ 上计算 $$f_1(x)/f_0(x)$$。拒绝条件是比值大于 $$k$$，所以提高 $$k$$ 会缩小拒绝域。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　UMP Binomial Test：离散分布下“可达水平”的微妙现象（P31–32）</h4>

设单个观测 $$X \sim \operatorname{Binomial}(2, \theta)$$，检验简单假设：

$$
H_0 : \theta = \frac{1}{2} \qquad \text{versus} \qquad H_1 : \theta = \frac{3}{4}.
$$

<strong>求</strong>：计算所有样本点 $$x \in \{0, 1, 2\}$$ 处的似然比 $$f(x\mid 3/4) / f(x\mid 1/2)$$，并讨论不同阈值 $$k$$ 对应的非随机化 UMP 检验及其显著性水平 $$\alpha$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：逐点列表计算两个分布的 pmf 与似然比。**

由 $$f(x\mid\theta) = \binom{2}{x}\theta^x(1-\theta)^{2-x}$$，整理成清晰表格：

| 样本观测 $$x$$ | $$f(x \mid \theta = 1/2)$$ | $$f(x \mid \theta = 3/4)$$ | 似然比 $$\dfrac{f(x\mid 3/4)}{f(x\mid 1/2)}$$ | 排序（优先拒绝） |
| :--- | :--- | :--- | :--- | :--- |
| $$x = 0$$ | $$1/4$$ | $$1/16$$ | $$1/4$$ | 第 3（最不该拒） |
| $$x = 1$$ | $$2/4 = 1/2$$ | $$6/16 = 3/8$$ | $$3/4$$ | 第 2 |
| $$x = 2$$ | $$1/4$$ | $$9/16$$ | $$9/4$$ | 第 1（最优先拒） |

**Step 2：按阈值 $$k$$ 划分区间，得到所有非随机化 UMP 检验。**

-   取 $$k > 9/4$$：拒绝域 $$R = \varnothing$$，对应 UMP level $$\alpha = 0$$；
-   取 $$3/4 < k < 9/4$$：仅当 $$X = 2$$ 时似然比 $$> k$$，故 $$R = \{2\}$$，对应 UMP level $$\alpha = P_{1/2}(X=2) = 1/4$$（功效为 $$9/16$$）；
-   取 $$1/4 < k < 3/4$$：当 $$X \in \{1, 2\}$$ 时似然比 $$> k$$，故 $$R = \{1, 2\}$$，对应 UMP level $$\alpha = P_{1/2}(X\in\{1,2\}) = 3/4$$（功效为 $$15/16$$）；
-   取 $$k < 1/4$$：拒绝域 $$R = \{0, 1, 2\}$$，对应 UMP level $$\alpha = 1$$；
-   若恰取边界 $$k = 3/4$$：此时 $$x=2$$ 必拒、$$x=0$$ 必收，而 $$x=1$$ 处恰好等号成立，NP 条件不强制决定 $$x=1$$ 的归属（不拒 $$x=1$$ 得 $$\alpha=1/4$$，拒 $$x=1$$ 得 $$\alpha=3/4$$）。

10 月 28 日课上，老师指出，按似然比设阈值时，离散样本点必须整个纳入或整个舍去，所以拒绝概率会跳跃。下面的边界随机化计算为非重点。

</details>

<div class="supp" markdown="1">

**直觉　离散分布下“可达水平”的台阶现象与随机化检验**

本题依次纳入 $$x=2,1,0$$ 时，拒绝概率从 $$0$$ 跳到 $$1/4,3/4,1$$。若要求 $$\alpha=1/2$$，可在 $$x=2$$ 时必拒，在 $$x=1$$ 时以概率 $$\gamma$$ 拒绝，在 $$x=0$$ 时不拒绝。由 $$1/4+\gamma/2=1/2$$ 得 $$\gamma=1/2$$。这样既用足了水平，又优先选择了似然比大的点。

</div>

<h3 id="L4-33" markdown="span">P33–37　单调似然比（MLR）与 Karlin–Rubin Theorem <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW8 Q1、Q4、Q6。P35 习题 8.34 需会证明，即位置族或 MLR 族的右尾概率随参数不减。会验证 Logistic、正态、Poisson 和二项族的 MLR，并在 Logistic 例中由 MP 推至单侧 UMP、计算第二类错误概率。</p>

11 月 9 日课上，老师用习题 8.34 解释了为什么只要在边界 $$\theta_0$$ 定水平。右尾拒绝概率随 $$\theta$$ 不减，故在 $$\theta\leq\theta_0$$ 内，误拒概率最大的位置就是 $$\theta_0$$。

<p class="review crimson" markdown="span"><strong>知识联系</strong> 两个简单假设间的最强检验及第二类错误，直接用 P23–27。这里还要说明同一拒绝域对每个单侧备择都最优。</p>

Neyman–Pearson Lemma 只处理了“简单 vs. 简单”。怎么把它推广到现实中最常见的<strong>单侧复合检验</strong> $$H_0:\theta \le \theta_0$$ vs. $$H_1:\theta > \theta_0$$ 呢？

想象一下：如果你固定零假设边界 $$\theta_0$$，然后随便挑一个备择点 $$\theta' > \theta_0$$，用 NP Lemma 得到“对付 $$\theta'$$ 的最优拒绝域”是 $$f_{\theta'}(x)/f_{\theta_0}(x) > k$$。通常来说，这个拒绝域的形状会随着 $$\theta'$$ 的变化而变化——那就不存在统一的 UMP！<strong>但假如不管 $$\theta' > \theta_0$$ 挑哪一个，似然比 $$f_{\theta'}(x)/f_{\theta_0}(x)$$ 永远都是某个充分统计量 $$T(x)$$ 的单调不减函数呢？</strong>那不管 $$\theta'$$ 是谁，“似然比大”永远等价于“$$T(x) > t_0$$”！于是同一个拒绝域 $$T > t_0$$ 就同时对<strong>所有</strong> $$\theta' > \theta_0$$ 都是最优的！

这就是 <strong>Monotone Likelihood Ratio (MLR)</strong> 与 <strong>Karlin–Rubin Theorem</strong> 的灵魂！

<div id="c59" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Monotone Likelihood Ratio (MLR)（P33）</h4>

设分布族 $$\mathcal{P} = \{P_\theta : \theta \in \Omega\}$$（$$\theta \in \mathbb{R}$$ 为一维实参数）被某个 $$\sigma$$-有限测度 $$\nu$$ 控制，密度记为 $$f_\theta = dP_\theta/d\nu$$。若对任意 $$\theta_1 < \theta_2$$，似然比

$$
\frac{f_{\theta_2}(x)}{f_{\theta_1}(x)}
$$

在满足 $$f_{\theta_1}(x)>0$$ 或 $$f_{\theta_2}(x)>0$$ 的点集上是实值统计量 $$T(x)$$ 的<strong>单调不减函数</strong>（约定 $$c > 0$$ 时 $$c/0 = +\infty$$），则称分布族 $$\mathcal{P}$$ 关于 $$T(X)$$ 具有 <strong>Monotone Likelihood Ratio (MLR)</strong> 性质。

</div>

<div class="supp" markdown="1">

**直觉　常见分布族如何秒判 MLR？（单参数指数族秒杀法）**

凡是标准单参数指数族 $$f(x\mid\theta) = h(x)c(\theta)\exp\!\big(w(\theta)T(x)\big)$$，只要 $$w(\theta)$$ 关于 $$\theta$$ 单调递增，那么对 $$\theta_1 < \theta_2$$：

$$
\frac{f(x\mid\theta_2)}{f(x\mid\theta_1)} = \frac{c(\theta_2)}{c(\theta_1)} \exp\!\Big(\underbrace{[w(\theta_2) - w(\theta_1)]}_{> 0}\,T(x)\Big),
$$

显然是 $$T(x)$$ 的严格递增函数！因此正态（已知方差）、二项、泊松、指数、Gamma（已知形状参数）全都有 MLR！

</div>

<div id="c60" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem 8.3.17：Karlin–Rubin Theorem（P34 &amp; P37）</h4>

设 $$T(X)$$ 是 $$\theta$$ 的 <strong>sufficient statistic</strong>，且分布族 $$\mathcal{P} = \{P_\theta : \theta \in \Omega\}$$ 关于 $$T(X)$$ 具有 <strong>MLR</strong> 性质：

1.  <strong>右单侧检验（P34）</strong>：检验 $$H_0:\theta \le \theta_0$$ vs. $$H_1:\theta > \theta_0$$。对任意常数 $$t_0$$，拒绝规则

    $$
    \text{拒绝 } H_0 \iff T > t_0
    $$

    是 <strong>UMP level-$$\alpha$$ test</strong>，其中 $$\alpha = P_{\theta_0}(T > t_0)$$。

2.  <strong>左单侧检验（P37）</strong>：同理，检验 $$H_0:\theta \ge \theta_0$$ vs. $$H_1:\theta < \theta_0$$ 时，拒绝规则 $$T < t_0$$ 是 <strong>UMP level-$$\alpha$$ test</strong>，其中 $$\alpha = P_{\theta_0}(T < t_0)$$。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**前置引理（P35，习题 8.34）**

对固定阈值 $$t_0$$，证明 $$\beta(\theta)=P_\theta(T>t_0)$$ 在以下两种情形都随 $$\theta$$ 单调不减。

<strong>位置族。</strong>若 $$T$$ 与 $$Z+\theta$$ 同分布，且 $$Z$$ 的分布函数 $$F$$ 不依赖 $$\theta$$，则 $$\beta(\theta)=1-F(t_0-\theta)$$。增大 $$\theta$$ 会降低阈值 $$t_0-\theta$$，所以概率不减。

<strong>[单调似然比](/statistics/ch04-04.html#c59)族。</strong>任取 $$\theta_2>\theta_1$$，记对应密度或概率质量函数为 $$g_2,g_1$$。对 $$s\le t_0<t$$，由单调似然比性质，

$$
g_2(t)g_1(s)\ge g_1(t)g_2(s).
$$

在 $$t>t_0$$ 和 $$s\le t_0$$ 上分别积分（离散时求和），两边的乘积各自分开，得到

$$
\beta(\theta_2)[1-\beta(\theta_1)]
  \ge \beta(\theta_1)[1-\beta(\theta_2)].
$$

消去相同的乘积项即得 $$\beta(\theta_2)\ge\beta(\theta_1)$$。这一步既适用于连续型统计量，也允许阈值处有正概率。

**Step 1：证明该检验对复合零假设 $$H_0:\theta \le \theta_0$$ 是 size-$$\alpha$$ test。**

由前置引理，$$\beta(\theta) = P_\theta(T > t_0)$$ 关于 $$\theta$$ 单调不减，所以零假设上的上确界在右边界达到：

$$
\sup_{\theta \le \theta_0} \beta(\theta) = \beta(\theta_0) = \alpha.
$$

**Step 2：任取一个备择点 $$\theta' > \theta_0$$，化归为简单 vs. 简单问题。**

固定任意 $$\theta' > \theta_0$$，考察辅助简单检验 $$H'_0:\theta = \theta_0$$ vs. $$H'_1:\theta = \theta'$$。定义常数

$$
k' = \inf_{t \in \mathcal{T}} \frac{g(t\mid\theta')}{g(t\mid\theta_0)}, \qquad
  \mathcal{T} = \{t : t > t_0,\; g(t\mid\theta') > 0 \text{ 或 } g(t\mid\theta_0) > 0\}.
$$

由 MLR 单调性：当 $$t > t_0$$ 时，$$g(t\mid\theta')/g(t\mid\theta_0) \ge k'$$；而当 $$t \le t_0$$ 时，$$g(t\mid\theta')/g(t\mid\theta_0) \le k'$$。等于阈值时，NP 条件允许拒绝或不拒绝。于是 $$T > t_0$$ 恰好满足 <strong>Corollary 8.3.13</strong> 中的 Neyman–Pearson 似然比条件！因此对任意满足 $$\beta^*(\theta_0) \le \alpha$$ 的检验（即 $$H'_0$$ 的任何 level-$$\alpha$$ test），都有

$$
\beta(\theta') \ge \beta^*(\theta').
$$

**Step 3：回到原复合问题，完成“一致最强”论证。**

原复合检验 $$H_0:\theta \le \theta_0$$ 的任何 level-$$\alpha$$ test（功效函数记为 $$\beta^*$$）必然满足 $$\beta^*(\theta_0) \le \sup_{\theta\le\theta_0}\beta^*(\theta) \le \alpha$$，因此它自动也是 $$H'_0:\theta=\theta_0$$ 的 level-$$\alpha$$ test！由 Step 2，立得 $$\beta(\theta') \ge \beta^*(\theta')$$。由于 $$\theta' > \theta_0$$ 是任意选取的，而且检验规则 $$T > t_0$$ 本身<strong>完全不依赖 $$\theta'$$</strong>，故它就是 <strong>UMP level-$$\alpha$$ test</strong>！ $$\square$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW8 第 5 题　单侧 UMP 与双侧反例](/statistics/ch04-10.html#hw8q5)</p>

<h3 id="L4-38" markdown="span">P38　Example 8.3.18：单侧正态均值检验是 UMP <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW8 Q5](/statistics/ch04-10.html#hw8q5)(a) 的备择是 $$\theta<\theta_0$$，在下例中取 $$\sigma=1$$，用左尾拒绝域，并在 $$\theta_0$$ 处定水平。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 8.3.18：验证单侧正态检验的 UMP 性质（P38）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, \sigma^2)$$，$$\sigma > 0$$ 已知，$$\theta \in \mathbb{R}$$ 未知。考虑左单侧检验：

$$
H_0 : \theta \ge \theta_0 \qquad \text{versus} \qquad H_1 : \theta < \theta_0.
$$

证明拒绝规则 $$\bar{X} < \theta_0 - \dfrac{\sigma z_\alpha}{\sqrt{n}}$$（<strong>注意：本页起改用上侧分位数记号</strong> $$P(Z > z_\alpha) = \alpha$$）是 <strong>UMP level-$$\alpha$$ test</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：验证充分性与 MLR。**

$$\bar{X} \sim N(\theta, \sigma^2/n)$$ 是 $$\theta$$ 的充分统计量。对任意 $$\theta_1 < \theta_2$$，其密度比为

$$
\frac{g(\bar{x}\mid\theta_2)}{g(\bar{x}\mid\theta_1)}
  = \exp\!\left(\frac{n(\theta_2 - \theta_1)}{\sigma^2}\,\bar{x} - \frac{n(\theta_2^2 - \theta_1^2)}{2\sigma^2}\right),
$$

因为 $$\frac{n(\theta_2-\theta_1)}{\sigma^2} > 0$$，它关于 $$\bar{x}$$ 严格递增，故具有 <strong>MLR</strong> 性质！

**Step 2：应用 Karlin–Rubin Theorem（左单侧版本）。**

由 <strong>Theorem 8.3.17</strong>，形如 $$\bar{X} < t_0$$ 的检验即为 UMP level-$$\alpha$$ test，其中 $$\alpha = \sup_{\theta\ge\theta_0}\beta(\theta) = \beta(\theta_0)$$（因 $$\beta(\theta) = P_\theta(\bar{X} < t_0)$$ 关于 $$\theta$$ 单调递减）。取 $$t_0 = \theta_0 - \frac{\sigma z_\alpha}{\sqrt{n}}$$，则

$$
\beta(\theta_0) = P_{\theta_0}\!\left(\frac{\bar{X}-\theta_0}{\sigma/\sqrt{n}} < -z_\alpha\right) = P(Z < -z_\alpha) = P(Z > z_\alpha) = \alpha.
$$

故该左单侧检验是精确的 <strong>UMP size-$$\alpha$$ test</strong>。

</details>

<h3 id="L4-39" markdown="span">P39–43　UMP 的不存在性：Example 8.3.19（双侧正态检验反证法） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW8 Q5](/statistics/ch04-10.html#hw8q5)(b) 用两个方向的最强拒绝域不能同时成立，证明正态均值双侧检验不存在 UMP。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 在混合分布模型下要求构造单侧 UMP，并证明另一组假设下 UMP 不存在。正态均值的两侧反例对应 [HW8 Q5](/statistics/ch04-10.html#hw8q5)(b)。</p>

既然单侧检验有 UMP，那最常见的双侧检验 $$H_0:\theta = \theta_0$$ vs. $$H_1:\theta \ne \theta_0$$ 也有 UMP 吗？答案是：<strong>没有！</strong>（P39）因为 $$\mathcal{C}_\alpha$$ 太大，没有任何一个检验能在 $$\theta_0$$ 左右两侧同时称霸；解决之道是把搜索范围缩小到 <strong>unbiased tests</strong>，从而寻找 <strong>UMPU test</strong>（一致最强无偏检验）。

<div class="example" markdown="1">

<h4 markdown="span">例题　Ex. 8.3.19：证明双侧正态检验不存在 UMP level-$$\alpha$$ test（P40–43）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, \sigma^2)$$，$$\sigma > 0$$ 已知。证明：对于双侧假设检验

$$
H_0 : \theta = \theta_0 \qquad \text{versus} \qquad H_1 : \theta \ne \theta_0,
$$

在 $$0 < \alpha < 1$$ 时，<strong>不存在</strong>任何 <strong>UMP level-$$\alpha$$ test</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

使用极其经典的<strong>反证法</strong>（P40–43，沿用上侧分位数 $$P(Z > z_\alpha) = \alpha$$）：

**Step 1：假设存在 UMP，它在任意左侧点 $$\theta_1 < \theta_0$$ 必须是最强的。**

任取一个 $$\theta_1 < \theta_0$$。对于只要求满足 $$P_{\theta_0}(\text{reject } H_0) \le \alpha$$ 的所有检验，由 Example 8.3.18（或直接用 NP Lemma），在 $$\theta_1$$ 处功效最高的是左单侧检验：

$$
\text{Test 1：拒绝 } H_0 \iff \bar{X} < \theta_0 - \frac{\sigma z_\alpha}{\sqrt{n}}.
$$

更重要的是，因为正态密度的似然比阈值 $$k > 0$$，由 <strong>Neyman–Pearson Lemma Part (b)（必要性）</strong>，任何其他在 $$\theta_1$$ 处达到同样最高功效的 level-$$\alpha$$ test，几乎处处都必须与 Test 1 拥有<strong>完全相同的拒绝域</strong>！因此，<strong>假如存在 UMP level-$$\alpha$$ test，它唯一可能的候选者就只能是 Test 1！</strong>

**Step 2：构造右单侧检验 Test 2，并在右侧点 $$\theta_2 > \theta_0$$ 处击溃 Test 1。**

现在考虑另一个合法的 level-$$\alpha$$ test——右单侧检验：

$$
\text{Test 2：拒绝 } H_0 \iff \bar{X} > \theta_0 + \frac{\sigma z_\alpha}{\sqrt{n}}.
$$

任取一个右侧备择点 $$\theta_2 > \theta_0$$（故 $$\theta_0 - \theta_2 < 0$$），分别计算 Test 2 与 Test 1 在 $$\theta_2$$ 处的功效：

$$
\begin{align*}
  \beta_2(\theta_2)
  &= P_{\theta_2}\!\left(\bar{X} > \theta_0 + \frac{\sigma z_\alpha}{\sqrt{n}}\right)
   = P_{\theta_2}\!\left(\frac{\bar{X}-\theta_2}{\sigma/\sqrt{n}} > z_\alpha + \underbrace{\frac{\theta_0 - \theta_2}{\sigma/\sqrt{n}}}_{< 0}\right) \\
  &> P(Z > z_\alpha) = \alpha = P(Z < -z_\alpha) \\
  &> P_{\theta_2}\!\left(\frac{\bar{X}-\theta_2}{\sigma/\sqrt{n}} < -z_\alpha + \underbrace{\frac{\theta_0 - \theta_2}{\sigma/\sqrt{n}}}_{< 0}\right)
   = P_{\theta_2}\!\left(\bar{X} < \theta_0 - \frac{\sigma z_\alpha}{\sqrt{n}}\right) = \beta_1(\theta_2).
\end{align*}
$$

**Step 3：得出矛盾！**

在 $$\theta_2 > \theta_0$$ 处，竟然有 $$\beta_2(\theta_2) > \beta_1(\theta_2)$$，说明 Test 1 不是 UMP！但 Step 1 又证明了如果 UMP 存在就必须是 Test 1——矛盾！因此双侧正态检验不存在 UMP level-$$\alpha$$ test。 $$\square$$

下面这张图把 Test 1、Test 2 和常规双侧检验的功效曲线画在同一张坐标系里，一目了然：

![UMP 的不存在性：Example 8.3.19（双侧正态检验反证法） · 图 3](fig/lecture-04-03.png){: width="1500" height="919" loading="lazy" decoding="async" }

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW8 第 5 题　单侧 UMP 与双侧反例](/statistics/ch04-10.html#hw8q5)</p>

## 4.5 大样本检验：LRT、Wald 与 Score

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=27) · [本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<p id="L4-m4" class="stats-module" markdown="span">模块 4　·　P44–56　·　Large-Sample Likelihood Tests: Wilks' Theorem, Wald &amp; Score</p>

<h3 id="L4-asym" markdown="span">原 L3 P93–101　渐近分布基本定理与应用 <small class="priority key">重点</small></h3>

<strong>渐近分布基本定理</strong> 原 L3 P93–96

检验 $$H_0:\theta=\theta_0$$ 时，观察到 $$\widehat\theta$$ 偏离 $$\theta_0$$，怎样判断这个差距有多大？ 先用 Fisher 信息算出估计量的标准误，再看两者相差几个标准误。这个量可以直接用于 Wald 检验，平方后也会出现在似然比检验中。

<div id="c61" class="definition" markdown="1">

<h4 markdown="span">定义　得分函数与 Fisher 信息 Score and Fisher Information</h4>

设 $$X_1,\ldots,X_n$$ 独立同分布，密度或概率质量函数为 $$f(x\mid\theta)$$。记总对数似然为 $$\ell_n(\theta)=\sum_{i=1}^n\log f(X_i\mid\theta)$$。一维参数下，单个观测与全样本的得分分别为

$$
u(X_i,\theta)=\frac{\partial}{\partial\theta}\log f(X_i\mid\theta),\qquad
 U_n(\theta)=\ell_n'(\theta)=\sum_{i=1}^n u(X_i,\theta).
$$

在下述正则条件下，$$\mathbb{E}_\theta u(X_i,\theta)=0$$，且

$$
I_1(\theta)=\operatorname{Var}_\theta u(X_i,\theta)
 =-\mathbb{E}_\theta\!\left[\frac{\partial^2}{\partial\theta^2}\log f(X_i\mid\theta)\right],
 \qquad I_n(\theta)=\operatorname{Var}_\theta U_n(\theta)=nI_1(\theta).
$$

若 $$\theta$$ 为 $$k$$ 维向量，得分改用梯度，信息矩阵为 $$I_n(\theta)=\operatorname{Cov}_\theta(\nabla\ell_n(\theta))=-\mathbb{E}_\theta[\nabla^2\ell_n(\theta)]$$。其第 $$(r,s)$$ 个元素取对应二阶偏导的负期望。

</div>

<strong>适用条件</strong> 参数维数固定，真值 $$\theta_0$$ 是内点，MLE 一致。样本支撑集不随参数改变，真值附近对数似然足够光滑，允许求导与积分交换，导数受可积函数控制，单个观测的信息矩阵有限且正定。支撑集随参数移动时，应先检查能否使用下列结论。

<div id="c62" class="theorem" markdown="1">

<h4 markdown="span">结论　已知结论 MLE 的渐近正态性</h4>

在上述条件下，$$\widehat\theta-\theta_0=O_P(n^{-1/2})$$。一维情形下，

$$
\sqrt n\,(\widehat\theta-\theta_0)\xrightarrow{d} N\!\left(0,\frac{1}{I_1(\theta_0)}\right),
 \qquad
 \boxed{\sqrt{I_n(\theta_0)}\,(\widehat\theta-\theta_0)\xrightarrow{d} N(0,1).}
$$

多维情形下，$$\sqrt n\,(\widehat\theta-\theta_0)\xrightarrow{d} N_k(0,I_1(\theta_0)^{-1})$$，这里取矩阵的逆。

</div>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 要求计算正态模型的 Fisher 信息矩阵。按题设取参数 $$(\mu,v)$$，其中 $$v=\sigma^2$$。对 $$\mu$$ 和 $$v$$ 分别求导可得 $$I_1(\mu,v)=\operatorname{diag}(1/v,1/(2v^2))$$，全样本信息为 $$nI_1(\mu,v)$$。注意第二个参数是方差。</p>

<p class="review teal" markdown="span"><strong>使用要点</strong> 原 L3 的 $$I(\theta)$$ 表示单个观测的信息。P52 起用全样本信息 $$I_n(\theta)$$，一维 MLE 的渐近标准误为 $$1/\sqrt{I_n(\theta)}$$。若已用 $$I_n$$，就不要再除一次 $$\sqrt n$$。</p>

<strong>怎样用渐近分布做检验</strong> 原 L3 P97–98、P100–101

**一、替换未知参数与平方 Slutsky's Theorem**

若 $$A_n\xrightarrow{d} A$$ 且 $$B_n\xrightarrow{P} b$$，其中 $$b$$ 为常数，则

$$
A_n+B_n\xrightarrow{d} A+b,\quad A_n B_n\xrightarrow{d} bA,\quad
 A_n/B_n\xrightarrow{d} A/b\quad (b\ne0).
$$

这里不要求 $$A_n$$ 与 $$B_n$$ 独立。由 MLE 的一致性和信息函数的连续性， $$I_1(\widehat\theta)/I_1(\theta_0)\xrightarrow{P} 1$$。因此，检验一维简单零假设时，在 $$H_0$$ 下有

$$
\underbrace{\sqrt{I_n(\widehat\theta)}(\widehat\theta-\theta_0)}_{\text{Wald 统计量}}
 =
 \underbrace{\sqrt{\frac{I_1(\widehat\theta)}{I_1(\theta_0)}}}_{\xrightarrow{P} 1}\,
 \underbrace{\sqrt{I_n(\theta_0)}(\widehat\theta-\theta_0)}_{\xrightarrow{d} N(0,1)}
 \xrightarrow{d} N(0,1).
$$

再由连续映射定理，标准正态极限的平方服从 $$\chi^2_1$$。P46–48 的关键就是把 $$-2\log\lambda$$ 写成这个平方乘以一个依概率趋于 1 的因子。

<div id="c63" class="theorem" markdown="1">

<h4 markdown="span">结论　二、变换参数 Multivariate Delta Method</h4>

设 $$\sqrt n(Y_n-\eta)\xrightarrow{d} N_p(0,\Sigma)$$。若标量函数 $$g$$ 在 $$\eta$$ 处可微，梯度非零，则

$$
\sqrt n\{g(Y_n)-g(\eta)\}\xrightarrow{d}
 N\!\left(0,\nabla g(\eta)^\top\Sigma\,\nabla g(\eta)\right).
$$

若 $$g$$ 为向量函数，协方差改为 $$J_g\Sigma J_g^\top$$，其中 $$J_g$$ 为在 $$\eta$$ 处的 Jacobian。若梯度为零，一阶展开只能得到退化极限，此时需另找合适的尺度。

</div>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW9 Q2(b) 中 $$X_i\sim N(\theta,a\theta^2)$$，$$a>0$$ 且 $$\theta\ne0$$。求 $$\widehat a=S^2/\bar X^2$$ 的渐近分布时，取 $$Y_n=(\bar X,S^2)^\top$$ 和 $$\eta=(\theta,a\theta^2)^\top$$。正态样本均值与样本方差独立，故 $$\Sigma=\operatorname{diag}(a\theta^2,2a^2\theta^4)$$。对 $$g(x,v)=v/x^2$$，有 $$\nabla g(\eta)=(-2a/\theta,1/\theta^2)^\top$$。</p>

$$
\nabla g(\eta)^\top\Sigma\nabla g(\eta)
 =\frac{4a^2}{\theta^2}\,a\theta^2+\frac{2a^2\theta^4}{\theta^4}
 =4a^3+2a^2,\qquad
 \sqrt n\,(\widehat a-a)\xrightarrow{d} N(0,4a^3+2a^2).
$$

**三、怎样理解 MLE 的渐近有效性 Efficiency**

对一维正则渐近线性估计量，写成

$$
\widetilde\theta-\theta_0
 =\frac1n\sum_{i=1}^n\psi(X_i)+o_P(n^{-1/2}),\qquad
 \mathbb{E}_{\theta_0}\psi(X)=0.
$$

$$\sqrt n(\widetilde\theta-\theta_0)$$ 的极限方差为 $$\operatorname{Var}_{\theta_0}(\psi(X))\ge 1/I_1(\theta_0)$$。MLE 的一阶项取 $$\psi^*(X)=u(X,\theta_0)/I_1(\theta_0)$$，达到这个下界。这个比较限于正则估计量的渐近方差，不能据此断言每个样本量下 MLE 的方差都最小。

<p class="review teal" markdown="span"><strong>课堂回顾</strong> 11 月 9 日课上，老师从 MLE 的渐近有效性讲到大样本检验。HW9 Q2(a) 的渐近解用到 P44–45 的 Wilks 定理，P46–48 的完整证明不单列重点。</p>

<h3 id="L4-44" markdown="span">P44–45　LRT 的渐近分布：Wilks' Theorem <small class="priority key">重点</small></h3>

11 月 9 日课上，老师特别强调怎样数自由度 $$r$$。数独立约束，或用完整模型的自由维数减去原假设下的自由维数。P49–51 的五分类例中，两边都满足概率和为 1，故 $$r=4-1=3$$。

<div id="c64" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem：Wilks' Theorem（Asymptotic Distribution of LRT，P44–45）</h4>

假设满足[本模块开头的正则条件](/statistics/ch04-05.html#L4-asym)，且零假设在真值附近可由 $$r$$ 个光滑等式约束表示，约束的 Jacobian 在真值处满行秩。考虑检验 $$H_0:\theta \in \Omega_0$$ vs. $$H_1:\theta \in \Omega \setminus \Omega_0$$，记

$$
T_n = -2\log\lambda(X_1,\dots,X_n) = 2\Big\{\sup_{\theta \in \Omega}\ell(\theta) - \sup_{\theta \in \Omega_0}\ell(\theta)\Big\}.
$$

则在 $$H_0$$ 成立时，当样本量 $$n \to \infty$$，

$$
T_n = -2\log\lambda(X_1,\dots,X_n) \xrightarrow{d} \chi^2_r,
$$

其中自由度 $$r = \dim(\Omega) - \dim(\Omega_0)$$ 是全模型自由参数个数与零假设模型自由参数个数之差。

因此，<strong>渐近 level-$$\alpha$$ 检验规则</strong>为（P44–45 采用下侧分位数记号 $$P(W < \chi^2_{r,q}) = q$$）：

$$
\boxed{\text{拒绝 } H_0 \iff T_n = -2\log\lambda(X_1,\dots,X_n) > \chi^2_{r, 1-\alpha}.}
$$

</div>

<div class="supp" markdown="1">

**直觉　怎么秒算自由度 $$r$$？以及为什么要乘 $$-2$$？**

-   <strong>算自由度 $$r$$ 的万能口诀</strong>：看看 $$H_0$$ 一共施加了多少条<strong>独立的等式约束</strong>！例如 5 维参数 $$\theta=(\theta_1,\dots,\theta_5)$$ 若检验 $$H_0:\theta_1=\theta_2=\theta_3$$ 且 $$\theta_4=\theta_5$$，一共施加了 $$2+1=3$$ 个独立等式约束，所以 $$r = 3$$。
-   <strong>为什么偏偏要乘 $$-2$$？</strong>因为 $$\log\lambda \le 0$$，加负号使其变正；至于系数 $$2$$，正好抵消二阶 <strong>Taylor expansion</strong> 里冒出来的那个 $$\frac{1}{2}$$！下面一页的证明会让你亲眼看到这个 $$2$$ 和 $$\frac{1}{2}$$ 是如何严丝合缝消掉的。
-   <strong>注意正规条件！</strong>像 Module 2 的平移指数分布（支撑集依赖参数 $$\theta$$）不满足正规条件，所以不能套用 Wilks' Theorem！

</div>

<h3 id="L4-46" markdown="span">P46–48　一维简单零假设下 Wilks' Theorem 的证明（完整推导）</h3>

下面我们针对最基础的一维简单零假设 $$H_0:\theta = \theta_0$$ vs. $$H_1:\theta \ne \theta_0$$（此时 $$r = 1 - 0 = 1$$）严格证明 $$W(X) = -2\log\lambda(X) = 2\big[\ell(\widehat\theta) - \ell(\theta_0)\big] \xrightarrow{d} \chi^2_1$$。

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

记总对数似然 $$\ell(\theta) = \sum_{i=1}^n \log f(X_i\mid\theta)$$，无约束 MLE $$\widehat\theta$$ 满足一阶条件 $$\ell'(\widehat\theta) = 0$$，单次观测的 <strong>Fisher Information</strong> 记为 $$I_1(\theta_0) = -\mathbb{E}_{\theta_0}[\frac{\partial^2}{\partial\theta^2}\log f(X_1\mid\theta_0)] > 0$$（在不致混淆时亦简记为 $$I(\theta_0)$$）。

**Step 1：对 $$\ell'(\widehat\theta) = 0$$ 在 $$\theta_0$$ 处做一阶 Taylor 展开（P46）。**

利用 $$\widehat\theta \xrightarrow{P} \theta_0$$ 以及得分方程 $$\ell'(\widehat\theta) = 0$$：

$$
0 - \ell'(\theta_0) = \ell'(\widehat\theta) - \ell'(\theta_0) = (\widehat\theta - \theta_0)\big(\ell''(\theta_0) + o_P(n)\big),
$$

即 $$-\ell'(\theta_0) = (\widehat\theta - \theta_0)\big(\ell''(\theta_0) + o_P(n)\big)$$，换言之 $$\ell'(\theta_0) = -(\widehat\theta - \theta_0)\ell''(\theta_0) + o_P(n(\widehat\theta-\theta_0))$$。

**Step 2：对 $$\ell(\widehat\theta)$$ 在 $$\theta_0$$ 处做二阶 Taylor 展开并代入 Step 1（P46–47）。**

$$
\ell(\widehat\theta) - \ell(\theta_0)
  = (\widehat\theta - \theta_0)\ell'(\theta_0) + \frac{1}{2}(\widehat\theta - \theta_0)^2\ell''(\theta_0) + o_P\!\big(n(\widehat\theta - \theta_0)^2\big).
$$

把 Step 1 的 $$\ell'(\theta_0)$$ 代入第一项，第一项变成 $$-(\widehat\theta-\theta_0)^2\ell''(\theta_0)$$，与第二项 $$+\frac{1}{2}(\widehat\theta-\theta_0)^2\ell''(\theta_0)$$ 合并：

$$
\ell(\widehat\theta) - \ell(\theta_0)
  = -\frac{1}{2}(\widehat\theta - \theta_0)^2\ell''(\theta_0) + o_P\!\big(n(\widehat\theta-\theta_0)^2\big)
  = n(\widehat\theta - \theta_0)^2 \left\{-\frac{1}{2n}\ell''(\theta_0) + o_P(1)\right\}.
$$

两边同乘以 $$2$$，系数 $$2$$ 和 $$\frac{1}{2}$$ 完美抵消！得到核心分解：

$$
W(X) = 2\big[\ell(\widehat\theta) - \ell(\theta_0)\big]
  = \Big[\sqrt{n}(\widehat\theta - \theta_0)\Big]^2 \cdot \left\{-\frac{1}{n}\ell''(\theta_0) + o_P(1)\right\}.
$$

**Step 3：代入已知的 MLE 渐近正态性和大数定律。**

在 $$H_0$$ 下，直接用[渐近分布基本定理](/statistics/ch04-05.html#L4-asym)处理估计误差，再由大数定律处理 Step 2 中的负平均二阶导：

$$
\sqrt{nI_1(\theta_0)}\,(\widehat\theta-\theta_0)\xrightarrow{d} N(0,1),
  \qquad
  -\frac{1}{n}\ell''(\theta_0)\xrightarrow{P} I_1(\theta_0).
$$

11 月 9 日课上，老师在这一步直接用了 MLE 的渐近正态性。将极限正态变量标准化后平方，就得到一维情形的卡方极限。

**Step 4：由 Continuous Mapping Theorem 与 Slutsky's Theorem 收官（P48）。**

由连续映射定理，平方后得 $$n I_1(\theta_0)(\widehat\theta - \theta_0)^2 \xrightarrow{d} Z^2 \sim \chi^2_1$$。再把 Step 2 改写为

$$
W(X) = \underbrace{n I_1(\theta_0)(\widehat\theta - \theta_0)^2}_{\xrightarrow{d} \chi^2_1} \cdot \underbrace{\frac{-\frac{1}{n}\ell''(\theta_0) + o_P(1)}{I_1(\theta_0)}}_{\xrightarrow{P} 1},
$$

再次套用 <strong>Slutsky's Theorem</strong>，即证 $$W(X) \xrightarrow{d} \chi^2_1$$！ $$\square$$

</details>

<div class="custom" markdown="1">

**易错　对数似然二阶导符号与 Taylor 余项阶数提醒**

1.  <strong>勿漏掉负号</strong>：因为对数似然在极大值点附近上凸（向下弯曲），二阶导数的期望为<strong>负</strong>，因此 Fisher 信息对应的是<strong>负</strong>平均二阶导的极限：$$-\frac{1}{n}\ell''(\theta_0) \xrightarrow{P} I_1(\theta_0)$$（即 $$\frac{1}{n}\ell''(\theta_0) \xrightarrow{P} -I_1(\theta_0)$$）。
2.  <strong>注意余项随 $$n$$ 同阶放大</strong>：由于总对数似然 $$\ell(\theta) = \sum_{i=1}^n \log f(X_i\mid\theta)$$ 是 $$n$$ 项之和，Taylor 展开的余项严格写作 $$o_P(n)$$ 与 $$o_P(n(\widehat\theta-\theta_0)^2)$$，除完 $$n$$ 后才是 $$o_P(1)$$。

</div>

<h3 id="L4-49" markdown="span">P49–51　Example 10.3.4：多项分布的大样本 LRT（Goodness-of-Fit） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW7 Q7 先检验总正面比例，再用每组五枚硬币的六类频数做拟合优度检验。$$p=1/2$$ 固定时自由度为 5，估计共同的 $$p$$ 后为 4。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 10.3.4：5 类多项分布的对称性检验（P49–51）</h4>

设 $$X_1,\dots,X_n$$ 独立同分布，取值为 $$1,2,3,4,5$$，概率为 $$P_\theta(X_i = j) = p_j$$（$$j=1,\dots,5$$，满足 $$\sum_{j=1}^5 p_j = 1$$）。记 $$y_j$$ 为样本中等于 $$j$$ 的观测频数（故 $$\sum_{j=1}^5 y_j = n$$）。考虑检验：

$$
H_0 : p_1 = p_2 = p_3 \;\text{ 且 }\; p_4 = p_5 \qquad \text{versus} \qquad H_1 : H_0 \text{ 不成立。}
$$

<strong>求</strong>：自由度 $$r$$、无约束与受约束 MLE、大样本 LRT 统计量 $$W(x) = -2\log\lambda(x)$$ 及渐近拒绝域。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：数清自由参数个数，确定卡方自由度 $$r$$。**

-   <strong>全空间 $$\Omega$$</strong>：虽然写了 5 个概率 $$(p_1,\dots,p_5)$$，但有和为 1 的约束 $$p_5 = 1 - p_1 - p_2 - p_3 - p_4$$，所以只有 $$\dim(\Omega) = 4$$ 个自由参数。
-   <strong>零假设 $$\Omega_0$$</strong>：在 $$p_1 = p_2 = p_3$$ 且 $$p_4 = p_5$$ 下，一旦定了 $$p_1$$，其余全被唯一决定：$$p_2 = p_3 = p_1$$，$$p_4 = p_5 = \frac{1-3p_1}{2}$$！所以只有 $$\dim(\Omega_0) = 1$$ 个自由参数。
-   故自由度 $$r = 4 - 1 = 3$$。

**Step 2：求无约束 MLE 与受约束 MLE。**

（注：有序样本似然为 $$\prod_{j=1}^5 p_j^{y_j}$$，若用频数 $$(y_1,\dots,y_5)$$ 写多项分布则多一个与参数无关的常数 $$\frac{n!}{y_1!\cdots y_5!}$$，在似然比中完全约掉。）

-   <strong>无约束 MLE</strong>：经典结论 $$\widehat{p}_j = \dfrac{y_j}{n}$$（$$j = 1,\dots,5$$）。

-   <strong>受约束 MLE（在 $$H_0$$ 下）</strong>：将 $$p_2=p_3=p_1$$、$$p_4=p_5=\frac{1-3p_1}{2}$$ 代入似然函数：

    $$
    L(\theta \mid x) = p_1^{y_1+y_2+y_3}\left(\frac{1-3p_1}{2}\right)^{y_4+y_5}.
    $$

    取对数并对 $$p_1$$ 求导令为 $$0$$：

    $$
    \begin{align*}
        \frac{y_1+y_2+y_3}{p_1} - \frac{3(y_4+y_5)}{1 - 3p_1} = 0
        &\implies (y_1+y_2+y_3)(1 - 3p_1) = 3p_1(n - y_1 - y_2 - y_3) \\
        &\implies \widehat{p}_{10} = \frac{y_1+y_2+y_3}{3n}.
      \end{align*}
    $$

    直觉上太好懂了！把前 3 类的总频数均分给 3 个格子，后 2 类的总频数均分给 2 个格子：

    $$
    \widehat{p}_{10} = \widehat{p}_{20} = \widehat{p}_{30} = \frac{y_1+y_2+y_3}{3n},
        \qquad
        \widehat{p}_{40} = \widehat{p}_{50} = \frac{1 - 3\widehat{p}_{10}}{2} = \frac{y_4+y_5}{2n}.
    $$

**Step 3：整理似然比统计量 $$W(x) = -2\log\lambda(x)$$。**

定义 $$H_0$$ 下的“期望频数” $$m_i = n\widehat{p}_{i0}$$，即

$$
m_1 = m_2 = m_3 = \frac{y_1+y_2+y_3}{3}, \qquad m_4 = m_5 = \frac{y_4+y_5}{2}.
$$

于是 $$\dfrac{\widehat{p}_{i0}}{\widehat{p}_i} = \dfrac{m_i/n}{y_i/n} = \dfrac{m_i}{y_i}$$，代入 $$\lambda(x)$$：

$$
\lambda(x) = \prod_{i=1}^5 \left(\frac{\widehat{p}_{i0}}{\widehat{p}_i}\right)^{y_i} = \prod_{i=1}^5 \left(\frac{m_i}{y_i}\right)^{y_i}
  \implies
  W(x) = -2\log\lambda(x) = 2\sum_{i=1}^5 y_i \log\!\left(\frac{y_i}{m_i}\right).
$$

（这就是大名鼎鼎的 $$G$$-test / 偏差统计量形式：$$2\sum O_i \log(O_i/E_i)$$！）

由 <strong>[Wilks' Theorem](/statistics/ch04-05.html#c64)</strong>，在 $$H_0$$ 下 $$W(X) \xrightarrow{d} \chi^2_3$$。渐近 size-$$\alpha$$ 检验拒绝 $$H_0$$ 当且仅当（注意 P51 此处切回了<strong>上侧分位数</strong>记号 $$\chi^2_{3,\alpha}$$，下侧记号为 $$\chi^2_{3,1-\alpha}$$）：

$$
\boxed{W(x) = 2\sum_{i=1}^5 y_i \log\!\left(\frac{y_i}{m_i}\right) \ge \chi^2_{3,\alpha}\;\text{（上侧分位数，即下侧 }\chi^2_{3,1-\alpha}\text{）}.}
$$

</details>

<h3 id="L4-52" markdown="span">P52–53　Wald Test 与 Example 10.3.5（Bernoulli）</h3>

11 月 9 日课上，老师用二项比例检验比较三种方法。Wald 用 $$\hat p$$ 估算标准误，Score 在 $$p_0$$ 处计算标准误，LRT 比较受限与非受限两次拟合。

除了用似然比，还能怎样基于 MLE 做大样本检验？最直接的想法就是：<strong>直接量一量无约束 MLE $$\widehat\theta$$ 离零假设值 $$\theta_0$$ 有多远，再除以 $$\widehat\theta$$ 的估计标准误！</strong>这就是 <strong>Wald Test</strong>。

<div id="c65" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Wald Test（P52）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} f(\cdot\mid\theta)$$，无约束 MLE 为 $$\widehat\theta$$，全样本 $$X=(X_1,\dots,X_n)$$ 的 <strong>Fisher Information</strong> 记为 $$I(\theta) = I_n(\theta)$$（渐近方差为 $$1/I(\theta)$$）。检验 $$H_0:\theta = \theta_0$$ vs. $$H_1:\theta \ne \theta_0$$，定义 <strong>Wald Test Statistic</strong> 为

$$
W_n = \sqrt{I(\widehat\theta)}\,(\widehat\theta - \theta_0) \xrightarrow{d} N(0, 1) \quad (\text{在 } H_0 \text{ 下}).
$$

<strong>大样本 Wald 拒绝域</strong>（P52–55 采用<strong>上侧分位数</strong> $$z_{\alpha/2}$$，即下侧 $$z_{1-\alpha/2}$$）：

$$
\text{拒绝 } H_0 \iff \vert W_n\vert \ge z_{\alpha/2} \quad \big(\text{等价于 } W_n^2 \ge \chi^2_{1,\alpha}\text{，即下侧 }\chi^2_{1,1-\alpha}\big).
$$

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 10.3.5（上）：Bernoulli 分布的 Wald Test（P53）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} \operatorname{Bernoulli}(p)$$，检验 $$H_0: p = p_0$$ vs. $$H_1: p \ne p_0$$。求全样本 Fisher 信息 $$I_n(p)$$ 与大样本 <strong>Wald Test</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：求 MLE 与全样本 Fisher Information。**

对数似然函数为 $$\ell(p) = \left(\sum_{i=1}^n X_i\right)\log p + \left(n - \sum_{i=1}^n X_i\right)\log(1-p)$$。 求一阶导令为 $$0$$ 得 MLE $$\widehat{p}_n = \frac{1}{n}\sum_{i=1}^n X_i$$；再求二阶导：

$$
\ell''(p) = -\frac{\sum_{i=1}^n X_i}{p^2} - \frac{n - \sum_{i=1}^n X_i}{(1-p)^2}.
$$

取负期望（利用 $$\mathbb{E}_p[\sum X_i] = np$$）：

$$
I_n(p) = -\mathbb{E}_p[\ell''(p)] = \frac{np}{p^2} + \frac{n(1-p)}{(1-p)^2} = \frac{n}{p} + \frac{n}{1-p} = \frac{n}{p(1-p)}.
$$

**Step 2：把 $$\widehat{p}_n$$ 代入 $$I_n(\cdot)$$ 得到 Wald 统计量。**

Wald 检验的核心特征是<strong>用 $$\widehat{p}_n$$ 评估信息量</strong>：$$I_n(\widehat{p}_n) = \frac{n}{\widehat{p}_n(1-\widehat{p}_n)}$$，代入定义得

$$
\boxed{W_n = \frac{\widehat{p}_n - p_0}{\sqrt{\widehat{p}_n(1-\widehat{p}_n)/n}} \xrightarrow{d} N(0, 1),
  \qquad \text{拒绝 } H_0 \iff \vert W_n\vert > z_{\alpha/2}.}
$$

</details>

<h3 id="L4-54" markdown="span">P54–56　Score Test 与“大样本三巨头”深度对比</h3>

<div id="c66" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Score Test（P54 与 Rao's 一般形式对照）</h4>

检验 $$H_0:\theta = \theta_0$$ vs. $$H_1:\theta \ne \theta_0$$：

-   <strong>Rao's 一般 Score Test 统计量</strong>（也是 Lecture 5 P22 用的标准定义）：完全不需要算无约束 MLE $$\widehat\theta$$，直接看对数似然在 $$\theta_0$$ 处的“斜率”（<strong>score function</strong> $$\ell'(\theta_0)$$）偏离 $$0$$ 有多远：

    $$
    S_n = \frac{\ell'(\theta_0)}{\sqrt{I_n(\theta_0)}} \xrightarrow{d} N(0, 1) \quad (\text{在 } H_0 \text{ 下}).
    $$

-   <strong>等价渐近形式（以 $$\widehat\theta - \theta_0$$ 表达）</strong>：在局部正则条件下，由一阶展开 $$\ell'(\theta_0) \approx I_n(\theta_0)(\widehat\theta - \theta_0)$$，用 $$I_n(\theta_0)$$ 标准化 $$\widehat\theta - \theta_0$$ 可得（P54）：

    $$
    R_n = \sqrt{I_n(\theta_0)}\,(\widehat\theta - \theta_0) \xrightarrow{d} N(0, 1),
        \qquad \text{拒绝 } H_0 \iff \vert R_n\vert \ge z_{\alpha/2}.
    $$

</div>

<div class="custom" markdown="1">

**易错　重要概念澄清：Rao's Score Test 一般形式与 Bernoulli 特例**

为什么 Score Test 统计量有时直接写成含有 $$\widehat\theta$$ 的 $$\sqrt{I_n(\theta_0)}(\widehat\theta-\theta_0)$$，但方法对比又强调它“只需拟合受限模型”？核心原因在于：

-   <strong>真正的 Score Test（Rao's Score Test）</strong>定义是 $$S_n = \ell'(\theta_0)/\sqrt{I_n(\theta_0)}$$，里面<strong>根本没有 $$\widehat\theta$$</strong>，因此它只需在 $$H_0$$（受限模型）下求导与计算信息量，完全无需求解无约束 MLE。

-   但在 <strong>Example 10.3.5（Bernoulli 模型，P55）</strong>里，$$\ell'(p_0) = \frac{n(\widehat{p}_n - p_0)}{p_0(1-p_0)}$$ 而 $$I_n(p_0) = \frac{n}{p_0(1-p_0)}$$，两者相除恰好严丝合缝地得到：

    $$
    S_n = \frac{\ell'(p_0)}{\sqrt{I_n(p_0)}} = \frac{\widehat{p}_n - p_0}{\sqrt{p_0(1-p_0)/n}} = \sqrt{I_n(p_0)}(\widehat{p}_n - p_0) = R_n!
    $$

    所以对 Bernoulli 而言，这两种写法<strong>完全相等</strong>；但在一般非线性模型中，真正只需拟合受限模型的是 $$S_n = \ell'(\theta_0)/\sqrt{I_n(\theta_0)}$$。

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 10.3.5（下）：Bernoulli 分布的 Score Test（P55）</h4>

在 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} \operatorname{Bernoulli}(p)$$ 中检验 $$H_0:p = p_0$$ vs. $$H_1:p \ne p_0$$，给出大样本 <strong>Score Test</strong>，并与 Wald Test 比较。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

在 $$H_0:p=p_0$$ 下，样本均值 $$\widehat{p}_n$$ 的精确方差为 $$p_0(1-p_0)/n$$（等价于 $$1/I_n(p_0)$$）。因此 Score 统计量直接用<strong>零假设下的 $$p_0$$</strong> 计算分母：

$$
\boxed{R_n = \frac{\widehat{p}_n - p_0}{\sqrt{p_0(1-p_0)/n}} \xrightarrow{d} N(0, 1),
  \qquad \text{拒绝 } H_0 \iff \vert R_n\vert > z_{\alpha/2}.}
$$

<strong>对比 Wald 与 Score 的分母</strong>：Wald 分母用的是 $$\widehat{p}_n(1-\widehat{p}_n)$$，一旦抽到全 $$0$$ 或全 $$1$$ 样本（$$\widehat{p}_n = 0$$ 或 $$1$$），Wald 分母直接变成 $$0$$ 崩溃；而 Score 分母用的是已知的 $$p_0(1-p_0)$$，永远稳定可靠！

</details>

<p class="review slate" markdown="span"><strong>精读补充</strong> 11 月 9 日课上，老师比较了三种检验各需哪些拟合。下图的几何解释和表中的参数化不变性未单独展开。</p>

<strong>一图看穿“大样本三巨头”的几何本质（P56）：</strong>

![Score Test 与“大样本三巨头”深度对比 · 图 4](fig/lecture-04-04.png){: width="1500" height="922" loading="lazy" decoding="async" }

| 检验方法 | 需拟合模型（P56） | 几何量度 | 参数化不变性 | 核心优缺点 |
| :--- | :--- | :--- | :--- | :--- |
| <strong>Score Test</strong> | <strong>只拟合受限模型</strong> | $$\theta_0$$ 处斜率 | 有 | 无需算无约束 MLE，在 $$H_0$$ 处算方差更稳健 |
| <strong>Wald Test</strong> | <strong>只拟合无约束模型</strong> | 水平距离 $$\vert\widehat\theta-\theta_0\vert$$ | <strong>无</strong> | 算一次 MLE 即可检验多个 $$\theta_0$$；对非线性变换敏感 |
| <strong>LRT</strong> | <strong>两个模型都拟合</strong> | 垂直高度差 | 有 | 小样本表现通常最佳，但需解两个优化问题 |

## 4.6 并交检验与交并检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=35) · [本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<p id="L4-m5" class="stats-module" markdown="span">模块 5　·　P57–63　·　Union–Intersection Tests &amp; Intersection–Union Tests</p>

当假设检验面对的不再是单一条件，而是“<strong>多个条件必须同时成立</strong>”或者“<strong>只要有一个不达标就算不合格</strong>”的复合结构时，直接写 LRT 往往很繁琐。这时候，<strong>Union–Intersection Test (UIT)</strong> 和 <strong>Intersection–Union Test (IUT)</strong> 为我们提供了“<strong>化整为零、逐个击破、再按集合逻辑拼装</strong>”的优雅方法。

<div class="supp" markdown="1">

**直觉　一秒钟分清 UIT 与 IUT（以拒绝域的集合逻辑命名）**

-   <strong>UIT（并–交检验）</strong>：拒绝域是各分量拒绝域的<strong>并（Union）</strong> $$\bigcup_{\gamma\in\Gamma} R_\gamma$$（统计量常取 $$\sup_\gamma T_\gamma$$），因为零假设 $$H_0$$ 是参数集合的<strong>交（Intersection）</strong> $$\bigcap_{\gamma\in\Gamma}\Theta_\gamma$$；
-   <strong>IUT（交–并检验）</strong>：拒绝域是各分量拒绝域的<strong>交（Intersection）</strong> $$\bigcap_{\gamma\in\Gamma} R_\gamma$$（统计量常取 $$\inf_\gamma T_\gamma$$），因为零假设 $$H_0$$ 是参数集合的<strong>并（Union）</strong> $$\bigcup_{\gamma\in\Gamma}\Theta_\gamma$$！

</div>

<h3 id="L4-57" markdown="span">P57–59　Union–Intersection Tests (UIT) 与 Example 8.2.8 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW13 Q3](/statistics/ch08-09.html#hw13q3) 把所有组均值相等写为两两相等的交集，用两两统计量绝对值的最大值定整体拒绝域（L8 P23–25）。</p>

<div id="c67" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Union–Intersection Test (UIT)（P57–58）</h4>

假设零假设可以写成一族集合的<strong>交集</strong>：

$$
H_0 : \theta \in \bigcap_{\gamma \in \Gamma} \Theta_\gamma
  \qquad \text{versus} \qquad
  H_1 : \theta \in \bigcup_{\gamma \in \Gamma} \Theta_\gamma^c,
$$

其中 $$\Gamma$$ 是任意指标集。假设对每一个分量问题 $$H_{0\gamma} : \theta \in \Theta_\gamma$$ vs. $$H_{1\gamma} : \theta \in \Theta_\gamma^c$$，我们已经有了一个拒绝域 $$\{x : T_\gamma(x) \in R_\gamma\}$$。那么 UIT 对总假设 $$H_0$$ 的拒绝域定义为所有子拒绝域的<strong>并集</strong>：

$$
R_{\text{UIT}} = \bigcup_{\gamma \in \Gamma} \{x : T_\gamma(x) \in R_\gamma\}.
$$

<strong>特别地（P58）</strong>：若所有子拒绝域形如 $$\{x : T_\gamma(x) > c\}$$（临界值 $$c$$ 不依赖 $$\gamma$$），则对任意指标集 $$\Gamma$$ 恒有

$$
R_{\text{UIT}} = \bigcup_{\gamma \in \Gamma} \{x : T_\gamma(x) > c\}
  = \Big\{x : \sup_{\gamma \in \Gamma} T_\gamma(x) > c\Big\}
$$

（若子拒绝域取非严格不等号 $$\ge c$$，则当 $$\Gamma$$ 有限或上确界可达时等号 $$\bigcup_{\gamma\in\Gamma}\{T_\gamma\ge c\} = \{\sup_{\gamma\in\Gamma} T_\gamma \ge c\}$$ 成立），对应的总检验统计量就是 $$T(x) = \sup_{\gamma \in \Gamma} T_\gamma(x)$$（只要最大的那个越线，就拒绝 $$H_0$$！）。

</div>

<strong>背后的日常逻辑：</strong>零假设说“所有条件 $$\Theta_\gamma$$ 必须<strong>同时</strong>成立”。想推翻它，只需要<strong>任意抓到一个</strong>条件 $$H_{0\gamma}$$ 被数据推翻即可！只有当每一个分量 $$H_{0\gamma}$$ 都未被拒绝时，我们才保留总假设 $$H_0$$。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 8.2.8：把双侧 $$t$$-test 拆解为一个 UIT（P59）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$（$$\mu,\sigma^2$$ 均未知），检验双侧假设：

$$
H_0 : \mu = \mu_0 \qquad \text{versus} \qquad H_1 : \mu \ne \mu_0.
$$

利用 <strong>UIT</strong> 思想，将 $$H_0$$ 写成两个单侧零假设的交集，并由两个单侧 LRT 拼出双侧 $$t$$-test。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：把等式零假设写成两个不等式的交集。**

$$
H_0 : \{\mu = \mu_0\} = \{\mu \le \mu_0\} \cap \{\mu \ge \mu_0\} \triangleq H_{0L} \cap H_{0U}.
$$

**Step 2：分别写出两个单侧子检验的 LRT 拒绝域。**

由 Module 2 的 Example 8.2.6：

-   检验 $$H_{0L}:\mu \le \mu_0$$ vs. $$H_{1L}:\mu > \mu_0$$，LRT 拒绝域为 $$\dfrac{\bar{X}-\mu_0}{S/\sqrt{n}} \ge t_L$$；
-   检验 $$H_{0U}:\mu \ge \mu_0$$ vs. $$H_{1U}:\mu < \mu_0$$，LRT 拒绝域为 $$\dfrac{\bar{X}-\mu_0}{S/\sqrt{n}} \le t_U$$。

**Step 3：取两个拒绝域的并集，并注意水平校准！**

按 UIT 规则取并集，总拒绝域为

$$
\text{拒绝 } H_0 \iff \frac{\bar{X}-\mu_0}{S/\sqrt{n}} \ge t_L \quad \text{或} \quad \frac{\bar{X}-\mu_0}{S/\sqrt{n}} \le t_U.
$$

<strong>水平提醒</strong>：取并集会把两个单侧检验的误报概率加起来！因此若取对称临界值 $$t_L = -t_U = t$$，要使总检验成为 size-$$\alpha$$ test，每一侧只能分 $$\alpha/2$$，即取 $$t = t_{n-1, \alpha/2}$$（上侧分位数），这就重新得到了经典的对称双侧 $$t$$-test：$$\vert T_n\vert \ge t_{n-1,\alpha/2}$$！

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW13 第 3 题　基于两两比较的 union–intersection test](/statistics/ch08-09.html#hw13q3)</p>

<h3 id="L4-60" markdown="span">P60–63　Intersection–Union Tests (IUT) 与 Example 8.2.9</h3>

11 月 11 日课上，老师先把研究目标写成备择。强度与防火合格率都要达标，因此原假设为至少一项不达标。只有两个分检验都拒绝，才能拒绝总体原假设。

<div id="c68" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Intersection–Union Test (IUT)（P60–61）</h4>

假设零假设可以写成一族集合的<strong>并集</strong>：

$$
H_0 : \theta \in \bigcup_{\gamma \in \Gamma} \Theta_\gamma
  \qquad \text{versus} \qquad
  H_1 : \theta \in \bigcap_{\gamma \in \Gamma} \Theta_\gamma^c.
$$

给定每个分量 $$H_{0\gamma} : \theta \in \Theta_\gamma$$ 的拒绝域 $$R_\gamma = \{x : T_\gamma(x) \in C_\gamma\}$$（其中 $$C_\gamma$$ 为统计量 $$T_\gamma$$ 的临界集），IUT 对总假设 $$H_0$$ 的拒绝域定义为所有子拒绝域的<strong>交集</strong>：

$$
R_{\text{IUT}} = \bigcap_{\gamma \in \Gamma} R_\gamma = \bigcap_{\gamma \in \Gamma} \{x : T_\gamma(x) \in C_\gamma\}.
$$

<strong>特别地（P61）</strong>：若各子拒绝域均为 $$\{x : T_\gamma(x) \ge c\}$$，则

$$
R_{\text{IUT}} = \bigcap_{\gamma \in \Gamma} \{x : T_\gamma(x) \ge c\}
  = \Big\{x : \inf_{\gamma \in \Gamma} T_\gamma(x) \ge c\Big\},
$$

对应的总统计量为 $$\inf_{\gamma\in\Gamma} T_\gamma(x)$$（只有连<strong>最弱</strong>的那个指标都过线，才整体拒绝 $$H_0$$！）。

</div>

<div class="supp" markdown="1">

**直觉　IUT 一个极其美妙的免费福利：自动保持 level-$$\alpha$$，无需 Bonferroni 校正！**

假设每个分量检验 $$R_\gamma$$ 本身都是 level-$$\alpha$$ test（即对任意 $$\theta \in \Theta_\gamma$$ 有 $$P_\theta(X\in R_\gamma) \le \alpha$$）。那么对任意 $$\theta \in \bigcup_{\gamma\in\Gamma}\Theta_\gamma$$，必存在某个 $$\gamma_0$$ 使 $$\theta \in \Theta_{\gamma_0}$$，从而因为交集比单个集合更小：

$$
P_\theta(X \in R_{\text{IUT}})
  = P_\theta\!\left(X \in \bigcap_{\gamma\in\Gamma} R_\gamma\right)
  \le P_\theta(X \in R_{\gamma_0}) \le \alpha!
$$

<strong>对比 UIT 与 IUT 的多重检验难度</strong>：UIT 取并集会导致第一类错误膨胀，必须收紧每个子检验的阈值（如 $$\alpha/2$$）；而 IUT 取交集天然压低了拒绝概率，只要每个子检验都是 level-$$\alpha$$，整体 IUT <strong>直接自动就是 level-$$\alpha$$</strong>！

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 8.2.9：面料质检的双指标 IUT（P62–63）</h4>

评估某种家具装饰面料的质量需要看两个指标：

-   $$\theta_1$$：平均抗撕裂强度（breaking strength），标准要求 $$\theta_1 > 50$$ 磅；
-   $$\theta_2$$：阻燃测试通过率（probability of passing flammability test），标准要求 $$\theta_2 > 0.95$$。

只有当<strong>两项指标同时达标</strong>时，才宣布这批面料合格。现独立抽样测得：

$$
\begin{align*}
  X_1,\dots,X_n &\overset{\mathrm{i.i.d.}}{\sim} N(\theta_1, \sigma^2)\quad\text{（抗撕裂强度读数）}, \\
  Y_1,\dots,Y_m &\overset{\mathrm{i.i.d.}}{\sim} \operatorname{Bernoulli}(\theta_2)\quad\text{（阻燃测试结果）}.
\end{align*}
$$

<strong>求</strong>：写出 $$H_0$$ 与 $$H_1$$，并用 <strong>IUT</strong> 构造 level-$$\alpha$$ 检验的拒绝域。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：确定 $$H_0$$ 与 $$H_1$$ 的并交结构。**

根据“举证责任法则”，想宣布合格（两项同时达标）放进 $$H_1$$，它的反面（至少有一项不达标）放进 $$H_0$$：

$$
H_0 : \{\theta_1 \le 50 \;\text{ or }\; \theta_2 \le 0.95\} = \Theta_1 \cup \Theta_2
  \qquad \text{versus} \qquad
  H_1 : \{\theta_1 > 50 \;\text{ and }\; \theta_2 > 0.95\}.
$$

零假设是两个集合的<strong>并集</strong>，完美契合 <strong>IUT</strong>！

**Step 2：分别构造两个分量的单侧 level-$$\alpha$$ LRT。**

-   对 $$H_{01}:\theta_1 \le 50$$ vs. $$H_{11}:\theta_1 > 50$$：单侧 $$t$$-test 在 $$\dfrac{\bar{X} - 50}{S/\sqrt{n}} > t$$ 时拒绝（取上侧分位数 $$t = t_{n-1,\alpha}$$，即水平 $$\alpha$$）。
-   对 $$H_{02}:\theta_2 \le 0.95$$ vs. $$H_{12}:\theta_2 > 0.95$$：$$\sum_{i=1}^m Y_i \sim \operatorname{Bin}(m, \theta_2)$$ 具 MLR，LRT 在 $$\sum_{i=1}^m Y_i > b$$ 时拒绝（取最小整数 $$b$$ 使 $$P_{0.95}(\sum Y_i > b) \le \alpha$$）。

**Step 3：取两个拒绝域的交集，得到最终 IUT。**

$$
\boxed{R_{\text{IUT}} = \left\{(x, y) : \frac{\bar{x} - 50}{s / \sqrt{n}} > t \quad\text{and}\quad \sum_{i=1}^m y_i > b\right\}.}
$$

由上面刚证的 IUT 性质，只要 $$t$$ 与 $$b$$ 各自使两个分检验达到 level-$$\alpha$$，整体 $$R_{\text{IUT}}$$ 自动是 level-$$\alpha$$ test！

</details>

## 4.7 p 值的有效性与条件检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=39) · [本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<p id="L4-m6" class="stats-module" markdown="span">模块 6　·　P64–70　·　P-values, Theorem 8.3.27 &amp; Conditional P-values</p>

做完假设检验，如果只向读者报告一句“在 $$\alpha = 0.05$$ 下拒绝 $$H_0$$”，其实丢掉了大量信息：你到底是勉强擦边拒绝（换成 $$\alpha = 0.04$$ 就不拒了），还是证据强到连 $$\alpha = 0.0001$$ 都能轻松拒绝？<strong>[p-value](/statistics/ch04-07.html#c69)</strong> 正是为了把“证据强度”定量地报告给每一个使用不同 $$\alpha$$ 门槛的读者。

<h3 id="L4-64" markdown="span">P64–65　P-value 的定义与两种等价视角 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 要求计算未知方差正态均值单侧 LRT 的 $$p$$ 值。备择为 $$\mu>\mu_0$$，在边界 $$\mu=\mu_0$$ 下取 $$t_{n-1}$$ 的右尾概率。P66–70 的均匀性证明、双侧例题和条件化另作回顾。</p>

<div id="c69" class="definition" markdown="1">

<h4 markdown="span">定义　Definition：Valid p-value（P65）</h4>

一个 <strong>p-value</strong> $$p(X)$$ 是满足 $$0 \le p(x) \le 1$$（对所有样本点 $$x$$）的统计量，其<strong>越小表示反对 $$H_0$$、支持 $$H_1$$ 的证据越强</strong>。若对所有 $$\theta \in \Omega_0$$ 与所有 $$\alpha \in [0, 1]$$，都有

$$
P_\theta\big(p(X) \le \alpha\big) \le \alpha,
$$

则称 $$p(X)$$ 为一个 <strong>valid p-value</strong>（有效 p 值）。

</div>

<strong>如何用 valid p-value 直接做检验？（P65）</strong>

-   <strong>构造 level-$$\alpha$$ test</strong>：只要 $$p(X)$$ 是 valid p-value，规则“<strong>当且仅当 $$p(X) \le \alpha$$ 时拒绝 $$H_0$$</strong>”自动满足 $$\sup_{\theta\in\Omega_0}P_\theta(p(X)\le\alpha) \le \alpha$$，因此立即可用！
-   <strong>最直观的解释</strong>：$$p(x)$$ 是<strong>使得当前数据 $$x$$ 刚好能够拒绝 $$H_0$$ 的最小显著性水平 $$\alpha$$</strong>。例如算出 $$p(x) = 0.02$$，那么任何取 $$\alpha \ge 0.02$$（如 $$0.05$$）的读者都会拒绝 $$H_0$$，而取 $$\alpha = 0.01$$ 的读者则不会拒绝。

<h3 id="L4-66" markdown="span">P66–67　Theorem 8.3.27：构造 Valid P-value 与均匀性定理</h3>

在实践中，我们手里往往已经有一个检验统计量 $$W(X)$$（约定 $$W$$ 越大越支持 $$H_1$$）。怎么把 $$W(X)$$ 变成一个 valid p-value 呢？

<div id="c70" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem 8.3.27：Tail-Probability Construction of Valid P-value（P66）</h4>

设 $$W(X)$$ 是一个“越大越支持 $$H_1$$”的检验统计量。对每个观测样本 $$x$$，定义

$$
p(x) = \sup_{\theta \in \Omega_0} P_\theta\big(W(X) \ge W(x)\big)
$$

（注意大小写！大 $$X \sim P_\theta$$ 是想象中重新抽样的随机样本，小 $$x$$ 是已经拿到手、固定不变的真实观测数据！）。则 $$p(X)$$ 是一个 <strong>valid p-value</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

按 P66 的思路（以 $$W(X)$$ 为连续型随机变量为例），分三步给出干净完整的证明（并补全 <strong>Probability Integral Transformation (PIT)</strong> 证明）：

**Step 1：把右尾概率转化为 $$-W(X)$$ 的 cdf。**

固定任意 $$\theta \in \Omega_0$$，记 $$F_\theta(w) = P_\theta(-W(X) \le w)$$ 为随机变量 $$-W(X)$$ 的 <strong>cdf</strong>。对固定观测 $$x$$，定义该参数处的尾概率

$$
p_\theta(x) \triangleq P_\theta\big(W(X) \ge W(x)\big) = P_\theta\big(-W(X) \le -W(x)\big) = F_\theta\big(-W(x)\big).
$$

**Step 2：回忆并证明 Probability Integral Transformation (PIT)。**

若随机变量 $$Y$$ 具有连续的 cdf $$F_Y$$，令 $$U = F_Y(Y)$$。对任意 $$u \in (0, 1)$$（以 $$F_Y$$ 严格递增为例）：

$$
P(U \le u) = P\big(F_Y(Y) \le u\big) = P\big(Y \le F_Y^{-1}(u)\big) = F_Y\big(F_Y^{-1}(u)\big) = u.
$$

因此 $$U = F_Y(Y) \sim \operatorname{Uniform}(0, 1)$$！令 $$Y = -W(X)$$，则随机变量 $$p_\theta(X) = F_\theta(-W(X)) \sim \operatorname{Uniform}(0, 1)$$，从而对所有 $$\alpha \in [0, 1]$$ 有 $$P_\theta(p_\theta(X) \le \alpha) = \alpha$$。（<em>注：若 $$W(X)$$ 为离散型，同样的思路可证 $$P_\theta(p_\theta(X) \le \alpha) \le \alpha$$，结论依然成立！</em>）

**Step 3：利用上确界放大不等式完成证明。**

由于 $$p(x) = \sup_{\theta' \in \Omega_0} p_{\theta'}(x) \ge p_\theta(x)$$ 对每个 $$x$$ 都成立，事件 $$\{p(X) \le \alpha\}$$ 必然蕴含事件 $$\{p_\theta(X) \le \alpha\}$$！因此

$$
P_\theta\big(p(X) \le \alpha\big) \le P_\theta\big(p_\theta(X) \le \alpha\big) = \alpha.
$$

由于 $$\theta \in \Omega_0$$ 与 $$\alpha \in [0,1]$$ 皆任意，故 $$p(X)$$ 是 <strong>valid p-value</strong>！ $$\square$$

</details>

<div class="custom" markdown="1">

**易错　关于 P-value 的两条铁律（考试与科研最高频误区！P67）**

1.  <strong>$$p(X)$$ 绝对不等于 $$P(H_0 \mid X_1,\dots,X_n)$$！</strong> $$p$$-value 计算的是“<strong>假如 $$H_0$$ 为真</strong>，出现像当前数据这么极端（或更极端）结果的概率”，而不是“拿到数据后 $$H_0$$ 为真的后验概率”！前者是频率学派的抽样尾概率，后者需要贝叶斯先验才能定义。
2.  <strong>什么时候 $$p(X) \sim \operatorname{Uniform}(0,1)$$ 精确成立？</strong> 必须牢记 $$p(X) \sim \operatorname{Uniform}(0,1)$$ 成立的精确前提：<strong>当且仅当 $$H_0$$ 是简单零假设（或统计量 $$W$$ 在 $$H_0$$ 下是枢轴量、分布不依赖 $$\theta$$），且 $$W(X)$$ 为连续型随机变量时</strong>，$$p(X)$$ 在 $$H_0$$ 下才精确服从 $$\operatorname{Uniform}(0,1)$$。若是复合零假设（非边界点）或离散分布，则只满足次均匀性 $$P_\theta(p(X) \le \alpha) \le \alpha$$。

</div>

<h3 id="L4-68" markdown="span">P68　Example 8.3.28：双侧正态检验的 P-value</h3>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 8.3.28：未知方差正态均值的双侧 p-value（P68）</h4>

设 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$（$$\mu,\sigma^2$$ 均未知），检验双侧假设 $$H_0:\mu = \mu_0$$ vs. $$H_1:\mu \ne \mu_0$$。求基于 LRT 统计量的精确 <strong>[p-value](/statistics/ch04-07.html#c69)</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

双侧 LRT 等价于当 $$W(X) = \dfrac{\vert\bar{X} - \mu_0\vert}{S/\sqrt{n}}$$ 很大时拒绝 $$H_0$$。在 $$H_0:\mu=\mu_0$$ 下，注意 $$\sigma^2$$ 虽然未知，但 $$T_{n-1} \triangleq \dfrac{\bar{X}-\mu_0}{S/\sqrt{n}} \sim t_{n-1}$$ 的分布<strong>完全不依赖干扰参数 $$\sigma^2$$</strong>！因此上确界 $$\sup_{\sigma^2 > 0}$$ 直接消失，且由 $$t_{n-1}$$ 分布关于 $$0$$ 对称：

$$
\begin{aligned}
  p(x) &= \sup_{\sigma^2 > 0} P_{\mu_0,\sigma^2}\!\left(\left\vert\frac{\bar{X}-\mu_0}{S/\sqrt{n}}\right\vert \ge \frac{\vert\bar{x}-\mu_0\vert}{s/\sqrt{n}}\right) \\
  &= P\!\left(\vert T_{n-1}\vert \ge \frac{\vert\bar{x}-\mu_0\vert}{s/\sqrt{n}}\right) \\
  &= \boxed{2\,P\!\left(T_{n-1} \ge \frac{\vert\bar{x}-\mu_0\vert}{s/\sqrt{n}}\right).}
\end{aligned}
$$

（<em>注：去掉绝对值后的 $$T_{n-1} = \frac{\bar{X}-\mu_0}{S/\sqrt{n}} \sim t_{n-1}$$，而 $$W(X) = \vert T_{n-1}\vert$$ 是其绝对值，因此双侧右尾概率等于单侧右尾概率的 $$2$$ 倍。</em>）

</details>

<h3 id="L4-69" markdown="span">P69–70　消除干扰参数的妙招：条件 P-value（Conditional P-value）</h3>

当 $$H_0$$ 含有干扰参数、又找不到像 $$t$$ 统计量那样分布无关的枢轴量时，还有另一条极其强大的路线——<strong>给定零假设下的充分统计量 $$S(X)$$ 做条件化！</strong>

<div id="c71" class="theorem" markdown="1">

<h4 markdown="span">结论　Proposition：Validity of Conditional P-value Given a Sufficient Statistic（P69–70）</h4>

设 $$S(X)$$ 是零假设模型族 $$\{f(x\mid\theta) : \theta \in \Theta_0\}$$ 的一个 <strong>sufficient statistic</strong>，$$W(X)$$ 为“越大越支持 $$H_1$$”的检验统计量。对每个样本点 $$x$$，定义<strong>条件 p-value</strong>：

$$
p(x) = P\big(W(X) \ge W(x) \mid S(X) = S(x)\big).
$$

（由于 $$S(X)$$ 在 $$H_0$$ 下充分，给定 $$S(X)=s$$ 后 $$X$$ 的条件分布<strong>完全不依赖未知参数 $$\theta \in \Theta_0$$</strong>，所以这个条件概率是可以精确算出来的！）则 $$p(X)$$ 是无条件意义下的 <strong>valid p-value</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**Step 1：先证条件有效性。**

固定任意 $$S = s$$。把 Theorem 8.3.27 的论证原封不动地套用在条件分布 $$P(\cdot \mid S = s)$$ 上，因为该条件分布不依赖任何未知参数，立得对所有 $$\alpha \in [0, 1]$$：

$$
P\big(p(X) \le \alpha \mid S = s\big) \le \alpha.
$$

**Step 2：用全期望公式（Law of Total Probability）积分掉 $$S$$。**

对任意 $$\theta \in \Theta_0$$（以离散型 $$S$$ 为例，连续型把求和换为积分）：

$$
\begin{align*}
  P_\theta\big(p(X) \le \alpha\big)
  &= \sum_{s} P\big(p(X) \le \alpha \mid S = s\big)\,P_\theta(S = s) \\
  &\le \sum_{s} \alpha\,P_\theta(S = s) = \alpha \sum_{s} P_\theta(S = s) = \alpha. \qquad \square
\end{align*}
$$

</details>

<div class="custom" markdown="1">

**易错　条件 P-value 在离散分布下必须使用 $$\ge$$ 而非 $$>$$**

在构造条件 p-value 时，对连续分布而言 $$>$$ 与 $$\ge$$ 概率相同，但条件检验最常用于<strong>离散分布</strong>（如 $$2\times 2$$ 列联表的 Fisher's Exact Test，即下个模块的品茶女士实验）。对离散分布，若定义为严格不等号 $$P(W(X) > W(x) \mid S = S(x))$$，则当统计量取到最大值时 p-value 会变成 $$0$$，从而可能导致 $$P(p(X)\le 0) > 0$$，破坏有效性！因此严格定义必须采用<strong>非严格不等号 $$\ge$$</strong>：$$P(W(X) \ge W(x) \mid S = S(x))$$。

</div>

## 4.8 置换检验与品茶实验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=43) · [本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html) · [精选作业](/statistics/ch04-10.html)</p>

<p id="L4-m7" class="stats-module" markdown="span">模块 7　·　P71–78　·　The Permutation Test &amp; Fisher's Lady Tasting Tea</p>

前面六个模块几乎都在假定数据服从某个参数分布（正态、指数、二项、多项……），或者依赖 $$n \to \infty$$ 的大样本近似。现在我们问一个彻底跳出参数框架的问题：<strong>如果我们完全不假设数据服从正态或任何已知分布，且样本量很小（不能用 CLT），还能做出有限样本精确有效的假设检验吗？</strong>

答案是肯定的！这就是统计学中最优雅的非参数方法之一——<strong>Permutation Test</strong>（置换检验，对应 Wasserman Sec. 11.5），而它的历史起点，正是统计大师 R. A. Fisher 著名的<strong>品茶女士实验（Lady Tasting Tea）</strong>！

<h3 id="L4-71" markdown="span">P71–72　两样本非参数问题与置换检验的基本原理 <small class="priority">不考/没多讲</small></h3>

<p class="review amber" markdown="span"><strong>期末不考</strong> 本模块 P71–78 全部不考。11 月 11 日课上，老师讲了标签可交换性、置换计数与品茶实验，以下内容保留供查阅。</p>

<div id="c72" class="definition" markdown="1">

<h4 markdown="span">定义　Framework：The Two-Sample Permutation Test（P71–72）</h4>

设我们有两组独立样本，分别来自未知分布 $$F$$ 与 $$G$$：

$$
X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} F, \qquad Y_1,\dots,Y_m \overset{\mathrm{i.i.d.}}{\sim} G.
$$

我们要检验两个总体分布是否完全相同（不假设 $$F,G$$ 是正态或任何参数族！）：

$$
H_0 : F = G \qquad \text{versus} \qquad H_1 : F \ne G.
$$

<strong>构造步骤：</strong>

1.  <strong>合并数据并打标签</strong>：令总样本量 $$N = n + m$$，把数据合并为向量 $$Z = (X_1,\dots,X_n, Y_1,\dots,Y_m)$$，并配以分组标签向量 $$L = (\underbrace{1,\dots,1}_{n\text{ 个}},\, \underbrace{2,\dots,2}_{m\text{ 个}})$$。

2.  <strong>选定检验统计量 $$T = g(L, Z)$$</strong>：例如两组均值差的绝对值

    $$
    T = \left\vert\frac{\sum_{i=1}^N Z_i \mathbf{1}(L_i = 1)}{\sum_{i=1}^N \mathbf{1}(L_i = 1)} - \frac{\sum_{i=1}^N Z_i \mathbf{1}(L_i = 2)}{\sum_{i=1}^N \mathbf{1}(L_i = 2)}\right\vert = \vert\bar{X}_n - \bar{Y}_m\vert,
    $$

    记实际观测到的统计量值为 $$t_{\text{obs}} = g(L, Z)$$。

3.  <strong>遍历所有置换</strong>：把这 $$N$$ 个观测值固定不变，对标签向量 $$L$$（或等价地对 $$Z$$ 的顺序）做全部 $$N!$$ 种置换，算出每一个置换 $$\pi$$ 对应的统计量值 $$T_1,\dots,T_{N!}$$。

</div>

<div class="supp" markdown="1">

**直觉　为什么置换检验在有限样本下是“精确”的？（可交换性的魔力）**

关键就在 $$H_0 : F = G$$！如果两组数据其实来自<strong>同一个分布</strong>，那么“第 $$i$$ 个数字头上贴的标签是 1 还是 2”对数据的联合分布毫无影响（<strong>exchangeability</strong>，可交换性）。换句话说，给定合并后的观测集合（这正是 $$H_0$$ 下的顺序充分统计量！），全部 $$N!$$ 种标签排列出现的条件概率<strong>完全相等</strong>，每种都是 $$\dfrac{1}{N!}$$！这其实正是 Module 6 的<strong>条件 p-value</strong>思想在非参数领域的完美化身！

</div>

假定 $$T$$ 越大越反对 $$H_0$$，则严格保证有限样本有效性的精确置换 <strong>[p-value](/statistics/ch04-07.html#c69)</strong> 为（包含等号，对应“至少与观测结果同样极端”）：

$$
p = P_0(T \ge t_{\text{obs}}) = \frac{1}{N!}\sum_{j=1}^{N!} \mathbf{1}(T_j \ge t_{\text{obs}}) = \frac{1}{N!}\sum_{\pi} \mathbf{1}\big(g(L_\pi, Z) \ge g(L, Z)\big).
$$

（注：对于离散置换分布，严格包含等号 $$\ge$$ 是满足 $$P_0(p \le \alpha) \le \alpha$$ 的必要条件；若遗漏等号只计入 $$> t_{\text{obs}}$$，则会低估 p-value。）

<h3 id="L4-73" markdown="span">P73–74　Toy Example 与 Monte Carlo 随机置换近似 <small class="priority">不考/没多讲</small></h3>

<p class="review teal" markdown="span"><strong>如何处理并列</strong> 11 月 11 日课上，老师按 $$T>2$$ 数得 $$4/6$$。通常的非随机化精确检验用 $$T\geq 2$$，还要计入两次并列，得到 $$6/6$$。后面品茶例的 $$17/70$$ 也包含并列。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　Toy Example：手算全排列置换检验（P73）</h4>

设两组小样本观测为 $$X = (X_1, X_2) = (1, 9)$$（$$n=2$$），$$Y = (Y_1) = (3)$$（$$m=1$$），合并为 $$Z = (1, 9, 3)$$，总样本量 $$N = 3$$。取检验统计量 $$T = \vert\bar{X} - \bar{Y}\vert$$，列出全部 $$3! = 6$$ 种排列的 $$T$$ 值并计算 <strong>[p-value](/statistics/ch04-07.html#c69)</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

实际观测下，$$\bar{x} = \frac{1+9}{2} = 5$$，$$\bar{y} = 3$$，故 $$t_{\text{obs}} = \vert5 - 3\vert = 2$$。列出全部 $$3! = 6$$ 种排列（前两个元素归入 $$X$$ 组，第三个元素归入 $$Y$$ 组）：

| 排列 $$(X_1, X_2 \mid Y_1)$$ | $$\bar{X}$$ 与 $$\bar{Y}$$ | 统计量 $$T = \vert\bar{X} - \bar{Y}\vert$$ | $$H_0$$ 下条件概率 |
| :--- | :--- | :--- | :--- |
| $$(1, 9 \mid 3)$$（原观测） | $$\bar{X}=5,\;\bar{Y}=3$$ | $$2$$ | $$1/6$$ |
| $$(9, 1 \mid 3)$$ | $$\bar{X}=5,\;\bar{Y}=3$$ | $$2$$ | $$1/6$$ |
| $$(1, 3 \mid 9)$$ | $$\bar{X}=2,\;\bar{Y}=9$$ | $$7$$ | $$1/6$$ |
| $$(3, 1 \mid 9)$$ | $$\bar{X}=2,\;\bar{Y}=9$$ | $$7$$ | $$1/6$$ |
| $$(3, 9 \mid 1)$$ | $$\bar{X}=6,\;\bar{Y}=1$$ | $$5$$ | $$1/6$$ |
| $$(9, 3 \mid 1)$$ | $$\bar{X}=6,\;\bar{Y}=1$$ | $$5$$ | $$1/6$$ |

由上表可见，全部 $$6$$ 种排列均满足 $$T \ge t_{\text{obs}} = 2$$，因此严格有效的置换 p-value 为 $$p = P_0(T \ge 2) = 6/6 = 1$$（说明观测到的差异 $$2$$ 其实是所有可能分组里最小的，毫无拒绝 $$H_0$$ 的证据；若仅统计严格大于 $$2$$ 的排列，则得到 $$4/6 = 2/3$$，遗漏了与原观测同等极端的 tie 情形）。

<strong>当 $$N$$ 很大时怎么办？—— Monte Carlo 随机置换（P74）：</strong> 哪怕只有 $$n = m = 10$$，$$N! = 20! \approx 2.4 \times 10^{18}$$，计算机根本不可能穷举完！解决办法极其简单（P74）：

1.  随机独立地生成 $$K$$ 次标签置换（如 $$K = 10{,}000$$），分别计算检验统计量 $$T_{(1)}, \dots, T_{(K)}$$；

2.  用模拟频率近似精确置换 p-value：

    $$
    \widehat{p}_{\text{MC}} = \frac{1}{K}\sum_{j=1}^K \mathbf{1}(T_{(j)} \ge t_{\text{obs}}).
    $$

    （实务中为保证有限 $$K$$ 下仍严格有效，常把原观测本身算进去，写作 $$\big(1 + \sum_{j=1}^K \mathbf{1}(T_{(j)} \ge t_{\text{obs}})\big)/(K + 1)$$。）

</details>

<h3 id="L4-75" markdown="span">P75–78　统计学史上第一次置换检验：Fisher's Lady Tasting Tea <small class="priority">不考/没多讲</small></h3>

20 世纪 20 年代剑桥的一个夏日午后，一位女士在下午茶聚会上坚持说，她能尝出一杯奶茶是“先倒茶后加奶（Tea First）”还是“先倒奶后加茶（Milk First）”。在场的 R. A. Fisher 立刻现场设计了一个随机化实验，并将该实验设计与精确解法写入其 1935 年奠基名著《<em>The Design of Experiments</em>》第二章。

<div class="example" markdown="1">

<h4 markdown="span">例题　经典案例：Lady Tasting Tea 实验与精确 p-value 计算（P76–78）</h4>

<strong>实验设计（P76）：</strong>

-   准备 $$8$$ 杯奶茶：其中 $$4$$ 杯是 <em>Milk First</em>，$$4$$ 杯是 <em>Tea First</em>；
-   以完全随机的顺序逐杯呈给女士品尝并判断；
-   女士提前知道其中恰好各有 $$4$$ 杯，因此她也恰好把 $$4$$ 杯猜作 <em>Tea First</em>、$$4$$ 杯猜作 <em>Milk First</em>。

<strong>观测结果（P77）：</strong>女士一共猜对了 $$6$$ 杯（把 $$4$$ 杯真 Tea First 中的 $$3$$ 杯猜对了，另 $$1$$ 杯猜错），$$2\times 2$$ 列联表如下：

|  | 猜测的顺序 | 实际先加茶（Tea First） | 实际先加奶（Milk First） | 合计（Total） |
| :--- | :--- | :--- | :--- | :--- |
| <strong>Lady's guesses</strong> | Tea First | <strong>3</strong> | 1 | 4 |
|  | Milk First | 1 | <strong>3</strong> | 4 |
| <strong>Total</strong> |  | 4 | 4 | 8 |

<strong>求</strong>：在零假设 $$H_0$$“女士完全没有分辨能力（纯属瞎猜）”下，计算该实验的精确 <strong>[p-value](/statistics/ch04-07.html#c69)</strong>，并给出统计结论。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：数清所有等可能的猜测组合总数（样本空间大小）。**

女士只需从 $$8$$ 杯茶里选出她认为是 <em>Tea First</em> 的 $$4$$ 杯，剩下 $$4$$ 杯自然归为 <em>Milk First</em>。在 $$H_0$$（完全瞎猜）下，所有选法等可能，总共有

$$
\binom{8}{4} = \frac{8!}{4!\,4!} = 70 \text{ 种等可能结果。}
$$

**Step 2：按超几何分布（Hypergeometric）数出“至少猜对 6 杯”的结果数。**

设 $$K$$ 为女士在 $$4$$ 杯真 Tea First 中猜对的杯数（$$K \in \{0,1,2,3,4\}$$）。因为行列边缘和都固定为 $$4$$，一旦确定 $$K$$，整个 $$2\times 2$$ 表的四个格子就完全锁死了：

-   猜对的 Tea First $$= K$$，猜错的 Tea First $$= 4 - K$$；
-   猜对的 Milk First $$= K$$（总数 $$4 - (4-K) = K$$），故<strong>总猜对杯数 $$= 2K$$</strong>！（注意：她只能猜对 $$0, 2, 4, 6, 8$$ 杯，不可能猜对奇数杯！）

因此，“总猜对杯数 $$\ge 6$$（at least as extreme as observed）”等价于 $$K \ge 3$$，即 $$K = 3$$ 或 $$K = 4$$：

-   $$K = 3$$（猜对 6 杯）：从 $$4$$ 杯真 Tea First 中选 $$3$$ 杯，再从 $$4$$ 杯真 Milk First 中选 $$1$$ 杯，方法数为

    $$
    \binom{4}{3}\binom{4}{1} = 4 \times 4 = 16;
    $$

-   $$K = 4$$（全部 8 杯全对）：从 $$4$$ 杯真 Tea First 中选 $$4$$ 杯，方法数为

    $$
    \binom{4}{4}\binom{4}{0} = 1 \times 1 = 1.
    $$

合计共有 $$16 + 1 = 17$$ 种结果至少像观测结果一样极端！

**Step 3：得出精确 p-value 与结论。**

$$
\boxed{p\text{-value} = \frac{16 + 1}{70} = \frac{17}{70} \approx 0.24286.}
$$

<strong>结论</strong>：即使女士完全没有品鉴能力，纯粹靠运气瞎猜也有高达 $$24.3\%$$ 的机会猜对至少 $$6$$ 杯！因此我们<strong>没有足够证据拒绝 $$H_0$$</strong>（只有当她 $$8$$ 杯全猜对时，$$p = 1/70 \approx 0.0143 < 0.05$$，才会在 $$5\%$$ 显著性水平下令人信服！）。

</details>

<div class="supp" markdown="1">

**直觉　画龙点睛：从品茶女士回头串联整讲**

-   <strong>置换检验</strong>固定 8 杯茶的属性，等可能地分配 4 个“Tea First”标签，其余为“Milk First”。共 $$\binom{8}{4}=70$$ 种分配，可直接计算精确 $$p$$ 值。
-   <strong>条件检验</strong>固定行列边缘和 $$(4,4;4,4)$$，由超几何分布计算尾概率，即 <strong>Fisher's Exact Test</strong>。

</div>

## 4.9 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-04.pdf#page=47) · [本讲导学](/statistics/ch04-01.html) · [精选作业](/statistics/ch04-10.html)</p>

<h3 id="L4-summary" markdown="span">全讲速查</h3>

**Lecture 4：Hypothesis Testing 期末核心速查表**

<h4 markdown="span">速查　一、核心概念与定理速览</h4>

| 概念 / 定理 | 核心公式与判定要点 |
| :--- | :--- |
| <strong>Power Function</strong> | $$\beta(\theta) = P_\theta(X \in R)$$；$$\theta\in\Omega_0$$ 为 Type I error，$$\theta\in\Omega_1$$ 为 Power，$$1-\beta(\theta)$$ 为 Type II error。 |
| <strong>Size</strong> vs. <strong>Level</strong> | <strong>Size-$$\alpha$$</strong>：$$\sup_{\theta\in\Omega_0}\beta(\theta) = \alpha$$； <strong>Level-$$\alpha$$</strong>：$$\sup_{\theta\in\Omega_0}\beta(\theta) \le \alpha$$。 |
| <strong>Unbiased Test</strong> | 对所有 $$\theta'\in\Omega_1,\;\theta''\in\Omega_0$$，皆有 $$\beta(\theta') \ge \beta(\theta'')$$。 |
| <strong>LRT</strong> | $$\lambda(x) = \dfrac{\sup_{\theta\in\Theta_0}L(\theta\mid x)}{\sup_{\theta\in\Theta}L(\theta\mid x)} \in [0,1]$$，当 $$\lambda(x) \le c$$ 时拒绝 $$H_0$$；对充分统计量 $$T$$ 保持不变（$$\lambda^*(T(x))=\lambda(x)$$）。 |
| <strong>Neyman–Pearson Lemma</strong> | 简单 $$H_0:\theta_0$$ vs. 简单 $$H_1:\theta_1$$：存在 $$k\ge 0$$ 使 $$f(x\mid\theta_1) > k f(x\mid\theta_0)\Rightarrow x\in R$$，$$<$$ 则 $$x\in R^c$$，且 $$P_{\theta_0}(R)=\alpha \implies$$ <strong>UMP level-$$\alpha$$</strong>（$$k>0$$ 时几乎处处唯一）。 |
| <strong>Karlin–Rubin Theorem</strong> | 分布族关于充分统计量 $$T$$ 具 <strong>MLR</strong>（$$f_{\theta_2}/f_{\theta_1}$$ 关于 $$T$$ 单调不减）：检验 $$H_0:\theta\le\theta_0$$ vs. $$H_1:\theta>\theta_0$$ 时，$$T > t_0$$ 为 <strong>UMP level-$$\alpha$$</strong>（$$\alpha=P_{\theta_0}(T>t_0)$$）；反向同理。 |
| <strong>UMP 不存在性</strong> | 双侧检验 $$H_0:\theta=\theta_0$$ vs. $$H_1:\theta\ne\theta_0$$（如正态均值）通常无 UMP（用 NP 必要性 + 左右单侧竞争反证），可退而求 <strong>UMPU</strong>。 |

<h4 markdown="span">速查　二、大样本三巨头、交并检验、P-value 与置换检验（置换检验不考）</h4>

| 方法 | 统计量 / 拒绝域 / 渐近或精确分布 |
| :--- | :--- |
| <strong>MLE 渐近正态性</strong> | 正则条件下，$$I_n=nI_1$$。一维情形 $$\sqrt{I_n(\theta_0)}(\widehat\theta-\theta_0)\xrightarrow{d} N(0,1)$$。由 Slutsky 定理可将信息中的 $$\theta_0$$ 换成 $$\widehat\theta$$。 |
| <strong>[Wilks' Theorem (LRT)](/statistics/ch04-05.html#c64)</strong> | $$T_n = -2\log\lambda(X) \xrightarrow{d} \chi^2_r$$，其中 $$r = \dim(\Omega) - \dim(\Omega_0)$$；大时拒绝（需拟合全模型与受限模型）。 |
| <strong>Wald Test</strong> | $$W_n = \sqrt{I_n(\widehat\theta)}(\widehat\theta - \theta_0) \xrightarrow{d} N(0,1)$$；$$\vert W_n\vert$$ 大时拒绝（仅需无约束 MLE，<strong>不具</strong>参数化不变性）。 |
| <strong>Score Test</strong> | 一般形式 $$S_n = \dfrac{\ell'(\theta_0)}{\sqrt{I_n(\theta_0)}} \xrightarrow{d} N(0,1)$$（仅需拟合 $$H_0$$ 受限模型；Bernoulli 下与 $$\sqrt{I_n(p_0)}(\widehat{p}_n-p_0)$$ 完全一致）。 |
| <strong>UIT</strong>（并–交） | $$H_0:\theta\in\bigcap_\gamma \Theta_\gamma \implies R = \bigcup_\gamma R_\gamma$$（严格不等号下等价于 $$\sup_\gamma T_\gamma > c$$；$$\Gamma$$ 有限或上确界可达时 $$\ge c$$ 亦同）；需注意重新控制总水平。 |
| <strong>IUT</strong>（交–并） | $$H_0:\theta\in\bigcup_\gamma \Theta_\gamma \implies R = \bigcap_\gamma R_\gamma$$（等价于 $$\inf_\gamma T_\gamma \ge c$$）；各分量 level-$$\alpha \implies$$ 整体自动 level-$$\alpha$$！ |
| <strong>Valid p-value</strong> | $$P_\theta(p(X)\le\alpha)\le\alpha\;(\forall \theta\in\Omega_0)$$；构造法：$$p(x)=\sup_{\theta\in\Omega_0}P_\theta(W(X)\ge W(x))$$ 或条件化 $$P(W(X)\ge W(x)\mid S=S(x))$$。<strong>切记 $$p(X)\ne P(H_0\mid X)$$！</strong> |
| <strong>Permutation Test</strong> | <strong>【不考】</strong> $$H_0:F=G$$ 下所有 $$N!$$ 种标签排列等可能；$$p = \frac{1}{N!}\sum_\pi \mathbf{1}(T_\pi \ge t_{\text{obs}})$$（大 $$N$$ 用 Monte Carlo 抽样 $$K$$ 次近似）；品茶女士 $$p = 17/70$$。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>分位数记号与单双侧尾部</strong>：注意下侧记号（$$z_{1-\alpha},\,\chi^2_{r,1-\alpha}$$）与上侧记号（$$z_\alpha,\,t_{n-1,\alpha},\,\chi^2_{r,\alpha}$$）的切换；单侧检验将全部 $$\alpha$$ 放在单尾（$$t_{n-1,\alpha}$$），双侧检验才平分给两尾（$$t_{n-1,\alpha/2}$$），且 $$t$$ 统计量分母为样本标准差 $$S$$（带根号）而非 $$S^2$$。
-   <strong>Neyman–Pearson 引理的阈值要求</strong>：充分性只需 $$k \ge 0$$；必要性（导出 size-$$\alpha$$ 与几乎处处唯一性）必须具备 $$k > 0$$，例外集满足 $$P_{\theta_0}(A)=P_{\theta_1}(A)=0$$。
-   <strong>Wilks 定理正规条件与符号细节</strong>：支撑集依赖参数的模型（如平移指数分布）不适用 Wilks 定理；二阶导极限切勿漏负号（$$-\frac{1}{n}\ell''(\theta_0)\xrightarrow{P} I_1(\theta_0)$$）；Score 检验一般只拟合受限模型，而 Wald 检验对非线性参数变换不具不变性且在 $$\widehat{p}_n\in\{0,1\}$$ 等边界易退化。
-   <strong>UIT 与 IUT 的水平控制差异</strong>：UIT（交零假设、并拒绝域）会累积第一类错误，需重新调小临界水平；IUT（并零假设、交拒绝域）只要各分量检验为 level-$$\alpha$$，整体自动保持 level-$$\alpha$$。
-   <strong>P-value 两大误区与离散等号原则</strong>：$$p(X)$$ 绝不是后验概率 $$P(H_0\mid X)$$；$$p(X)\sim\operatorname{Unif}(0,1)$$ 仅在简单零假设（或连续枢轴统计量）下精确成立；离散分布下的条件 p-value 在计算尾概率时应包含等号（$$\ge$$），否则会破坏有效性 $$P_\theta(p(X)\le\alpha)\le\alpha$$。

<h3 id="L4-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-04.pdf#page=49)

**附录：原课件（Lecture 4）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述。为便于核对原始课程 Slides（Lecture 4），现将原课件中的公式、符号与文字错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 4，P1–P78）逐页勘误清单</h4>

-   <strong>P2（拼写与语法笔误）</strong>：原课件第一条将 parameter 拼作 “paraemter”，第四条出现 “hypotheses is” 与 “is a some subset”。正文已规范表述。
-   <strong>P9 &amp; P13（参数符号切换与语法笔误）</strong>：P9 首行正态总体写为 $$N(\mu,\sigma^2)$$、次行检验假设切换为 $$\theta=\theta_0$$（且记号 $$Z_\alpha$$ 与 $$z_{1-\alpha}$$ 大小写混用）；P13 首行写为 $$N(\mu,1)$$、次行假设写为 $$\theta=\theta_0$$（末尾出现 “to makes”）。正文统一记作 $$\theta$$。
-   <strong>P12 &amp; P68（LRT 缩写拼写笔误）</strong>：P12 出现 “The rational behind LTRs” 与 “parameters points”，P68 出现 “The LTR rejects $$H_0$$”。正文均已修正为 <em>LRT</em>。
-   <strong>P17（似然函数符号与括号遗漏）</strong>：证明中间项误将 $$f(x\mid\theta)$$ 写为 $$f(\theta\mid x)$$，且次行 $$L^*(\theta\mid T(x)$$ 漏写右括号。正文已修正为 $$f(x\mid\theta)$$ 与 $$L^*(\theta\mid T(x))$$。
-   <strong>P22（单侧 $$t$$ 检验临界值错误与 $$S$$ 漏根号）</strong>：本例为单侧检验 $$H_0:\mu\le\mu_0$$ vs. $$H_1:\mu>\mu_0$$，原课件拒绝规则误写为 $$T_n > t_{n-1,\alpha/2}$$（混用双侧分位数），且将样本标准差误写为方差公式 $$S = \frac{1}{n-1}\sum_{i=1}^n(X_i-\bar{X})^2$$（另 Guinness 拼作 “Guiness”）。正文已修正为上侧分位数 $$t_{n-1,\alpha}$$（即下侧 $$t_{n-1,1-\alpha}$$）与开根号后的 $$S$$。
-   <strong>P24、P27–P28（Neyman–Pearson 引理与推论条件疏漏）</strong>：P24 (8.3.1) 误写为 “for some $$k\le 0$$”（应为 $$k\ge 0$$），Part (b) 末尾将 $$P_{\theta_0}(X\in A)=P_{\theta_1}(X\in A)=0$$ 误写为 $$P_{\theta_0}(X\in A)-P_{\theta_1}(X\in A)=0$$（并拼作 “everyone UMP”）；P27 必要性推导写 “$$k\ge 0$$ implies $$\alpha-\beta'(\theta_0)\le 0$$”（实际需依赖 Part (b) 条件 $$k>0$$）；P28 Corollary 8.3.13 误将充分性写为无条件的 “if and only if”（离散非随机化、支集分离或删去零测点时必要性不成立）。正文已全部修正。
-   <strong>P30（证明条目重复粘贴）</strong>：后两条 bullet 与前两条完全重复，且拼作 “based on $$T$$is”。正文已合并整理。
-   <strong>P31（二项分布似然比分子分母下标错误）</strong>：第二个与第三个概率比的分母均误印为 $$f(0\mid\theta=1/2)$$，按对应观测点应分别为 $$f(1\mid\theta=1/2)$$ 与 $$f(2\mid\theta=1/2)$$（其后比值按正确分母算出）。正文已修正。
-   <strong>P35–P36（Karlin–Rubin 证明双箭头与星号位置笔误）</strong>：P35 末行对一般单调不减 MLR 写作 $$T>t_0 \iff g(t\mid\theta')/g(t\mid\theta_0)>k'$$（混用随机变量 $$T$$ 与取值 $$t$$，且非严格单调时反向不必然严格成立）；P36 将 $$\beta^*(\theta_0)$$ 与 $$\beta^*(\theta')$$ 误排为 $$\beta(\theta_0)^*$$ 与 $$\beta(\theta')^*$$。正文已改写为严格推导。
-   <strong>P39–P42（术语错用、错印 $$H_0$$ 及标准误分母笔误）</strong>：P39 将 “unbiased tests” 误写为 “unbiased estimators”；P40 备择假设误印为 “$$H_0:\theta\ne\theta_0$$”（应为 $$H_1$$）且出现 “testis”；P42 推导 $$\beta_2(\theta_2)$$ 与 $$\beta_1(\theta_2)$$ 时将标准误 $$\sigma/\sqrt{n}$$ 误印为 $$\sigma\sqrt{n}$$。正文已全部纠正。
-   <strong>P44–P48（Wilks 定理自由度与证明负号/余项疏漏）</strong>：P44 将自由度记为 $$p$$ 而 P45 改记为 $$r$$，且 P45 文字将自由度差表述为 “$$\theta\in\Omega_0$$ 与 $$\theta\in\Omega$$ 自由参数个数之差”（应为 $$\dim(\Omega)-\dim(\Omega_0)$$）；P46–47 对未除 $$n$$ 的总对数似然使用余项 $$o_P(1)$$ 与 $$o_P((\widehat\theta-\theta_0)^2)$$（严格应随 $$n$$ 放缩为 $$o_P(n)$$ 与 $$o_P(n(\widehat\theta-\theta_0)^2)$$）；P48 将 $$-\frac{1}{n}\ell''(\theta_0)\xrightarrow{P} I(\theta_0)$$ 漏写负号写作 $$\frac{1}{n}\ell''(\theta_0)\xrightarrow{P} I(\theta_0)$$。正文已统一记为 $$r$$ 并补全严格证明。
-   <strong>P49–P50（重复排印与术语混用）</strong>：P49 重复排印两次 $$\theta=(p_1,\dots,p_5)$$；P50 称 $$\lambda(x)$$ 为 “log-likelihood ratio test statistic”（实为 likelihood ratio 统计量）。正文已修正。
-   <strong>P52 &amp; P54（Score 统计量形式与一维“矩阵”措辞）</strong>：一维参数情形下仍称 $$I(\theta)$$ 为 “Fisher information matrix”；P54 将 Score 统计量写作含有无约束 MLE 的 $$R_n=\sqrt{I(\theta_0)}(\widehat\theta-\theta_0)$$，而 P56 强调 Score 检验只拟合受限模型（对应 Rao's Score 统计量 $$S_n=\ell'(\theta_0)/\sqrt{I_n(\theta_0)}$$）。正文已给出一般 Rao 形式并阐明其在 Bernoulli 特例下与 $$R_n$$ 的等价性。
-   <strong>P58 &amp; P61（UIT 与 IUT 页面大标题对调）</strong>：P58 讲授并集拒绝域与 $$\sup_\gamma T_\gamma$$（属 UIT），顶部标题却误作 “Intersection-Union Tests”；P61 讲授交集拒绝域与 $$\inf_\gamma T_\gamma$$（属 IUT），顶部标题却误作 “Union-Intersection Tests”（P57、P60 亦漏写并/交号下标 $$\gamma\in\Gamma$$）。正文已直接采用正确标题与完整记号。
-   <strong>P63、P67–P69（括号歧义、均匀性前提与严格不等号 $$>$$）</strong>：P63 写作 $$(\bar{X}-50)/S/\sqrt{n}$$（易生歧义）；P67 未标明 $$p(X)\sim\operatorname{Unif}(0,1)$$ 仅对简单零假设或连续枢轴统计量成立；P68 称 $$W(X)=\vert\bar{X}-\mu_0\vert/(S/\sqrt{n})$$ 服从 $$t_{n-1}$$ 分布（实为去掉绝对值前的 $$T_{n-1}\sim t_{n-1}$$）；P69 式 (8.3.10) 条件 p-value 使用严格不等号 $$>$$（对离散分布会破坏有效性，须用 $$\ge$$）。正文已全部修正。
-   <strong>P72–P75 &amp; P78（严格不等号、文献出处与组合数倒置）</strong>：P72–74 置换 p-value 均用严格 $$>$$（致 P73 Toy Example 得 $$4/6$$ 而非 $$6/6=1$$，P73 亦漏 $$g(L_\pi,Z)$$ 中之 $$Z$$ 并拼作 “permuation”）；P75 将品茶女士出处归为《<em>Statistical Methods for Research Workers</em>》第二章（实为 Fisher 1935 年《<em>The Design of Experiments</em>》第二章）；P78 将 $$\binom{8}{4}$$ 阶乘分式倒置写为 $$\frac{4!4!}{8!}=70$$（应为 $$\frac{8!}{4!4!}=70$$）。正文已全面修正。

## 4.10 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch04-01.html) · [速查与勘误](/statistics/ch04-09.html)</p>

<h3 id="hw7q1" markdown="span">HW7 第 1 题　二项检验的水平与功效</h3>

独立抛掷一枚硬币 $$10$$ 次，检验正面概率 $$p$$ 是否等于 $$0.5$$， 备择假设为 $$p\ne0.5$$。当正面次数为 $$0$$ 或 $$10$$ 时拒绝零假设。

<ol type="a" markdown="1">
<li markdown="1">

求检验的显著性水平。

</li>
<li markdown="1">

若实际 $$p=0.1$$，求检验的功效。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

保持拒绝域不变，只更换计算概率时的正面概率。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

令 $$K$$ 为正面次数，则 $$K\sim\operatorname{Binomial}(10,p)$$，拒绝域为 $$\{K=0\}\cup\{K=10\}$$。

> **[水平与功效（第 4 讲 P7–8）](/statistics/ch04-02.html#c53)**
>
> 对任意 $$p$$，拒绝概率均为 $$(1-p)^{10}+p^{10}$$。零假设只有一个参数值，代入它就得到实际大小。

**(a)**

零假设下 $$p=1/2$$，所以显著性水平为

$$
\boxed{\alpha=P_{1/2}(K=0)+P_{1/2}(K=10)
=2\left(\frac12\right)^{10}
=\frac1{512}=0.001953125.}
$$

**(b)**

当 $$p=0.1$$ 时，功效为

$$
\boxed{\pi(0.1)=P_{0.1}(K=0)+P_{0.1}(K=10)
=0.9^{10}+0.1^{10}=0.3486784402.}
$$

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 4 讲 P7–8](/statistics/ch04-02.html#L4-7) [第 4 讲 P4–6](/statistics/ch04-02.html#L4-4)</p>

<h3 id="hw7q6" markdown="span">HW7 第 6 题　由分布函数构造检验并计算功效</h3>

对单个观测 $$X$$，在 $$H_0$$ 下的分布函数为 $$F_0(x)=x^2$$， 在 $$H_1$$ 下为 $$F_1(x)=x^3$$，其中 $$0\le x\le1$$。

<ol type="a" markdown="1">
<li markdown="1">

求 $$H_0$$ 对 $$H_1$$ 的似然比检验的形式。

</li>
<li markdown="1">

求水平为 $$\alpha$$（$$0<\alpha<1$$）的拒绝域。

</li>
<li markdown="1">

求该检验的功效。

</li>
</ol>

<details class="hint" markdown="1">
<summary>查看提示</summary>

先对分布函数求导，再判断哪一端的观测更支持备择。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**(a)**

在 $$(0,1)$$ 上，密度为 $$f_0(x)=2x$$、$$f_1(x)=3x^2$$，因此

$$
\frac{f_1(x)}{f_0(x)}=\frac32x.
$$

> **[Neyman–Pearson 引理（第 4 讲 P24–27）](/statistics/ch04-04.html#c57)**
>
> 两边都是简单假设，且用的是 $$f_1/f_0$$。比值越大越支持备择，所以把拒绝概率分配在右尾。

该比值随 $$x$$ 严格递增，所以检验在 $$X>c$$ 时拒绝 $$H_0$$。

**(b)**

由 $$P_0(X>c)=1-c^2=\alpha$$，得到

$$
c=\sqrt{1-\alpha},\qquad
\boxed{\mathcal R_\alpha=\{X>\sqrt{1-\alpha}\}.}
$$

> **[功效函数（第 4 讲 P7–8）](/statistics/ch04-02.html#c53)**
>
> 阈值由原假设的分布确定。算功效时保持阈值不动，改用备择下的分布。

**(c)**

在 $$H_1$$ 下拒绝的概率为

$$
\boxed{P_1(X>\sqrt{1-\alpha})
=1-(\sqrt{1-\alpha})^3
=1-(1-\alpha)^{3/2}.}
$$

<aside class="stats-lab" id="lab-hw7q6" data-lab="hw7q6" markdown="1">

<p class="lab-label">动手验算</p>
<h4>用同一个门槛，读出两个尾概率</h4>

从 α = 5% 开始。调高水平，观察临界值和两块右尾面积如何变化。

<div data-experiment hidden>
<div data-control><label>检验水平 α <output for="control-hw7q6"></output><input type="range" id="control-hw7q6" min="1" max="50" step="1" value="5"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

先用绿色密度 f₀(x) = 2x 确定 c = √(1−α)，再用金色密度 f₁(x) = 3x² 计算功效。两块阴影有相同的左端点。功效为 1−c³，大于水平 1−c²，因为 0 &lt; c &lt; 1。

[相关知识卡　Definition：Power Function, Size, Level &amp; Unbiased Test](/statistics/ch04-02.html#c53)

</details>

</aside>

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 4 讲 P24–27](/statistics/ch04-04.html#L4-24) [第 4 讲 P11–12](/statistics/ch04-03.html#L4-11) [第 4 讲 P7–8](/statistics/ch04-02.html#L4-7)</p>

<h3 id="hw8q5" markdown="span">HW8 第 5 题　单侧 UMP 与双侧反例</h3>

设 $$X_1,\ldots,X_n$$ 独立同分布于 $$N(\theta,1)$$，给定 $$\theta_0$$ 和 $$0<\alpha<1$$。

**(a)**

求 $$H_0:\theta\ge\theta_0$$ 对 $$H_1:\theta<\theta_0$$ 的大小为 $$\alpha$$ 的 UMP 检验。

**(b)**

证明 $$H_0:\theta=\theta_0$$ 对 $$H_1:\theta\ne\theta_0$$ 不存在大小为 $$\alpha$$ 的 UMP 检验。

<details class="hint" markdown="1">
<summary>查看提示</summary>

把两侧备择拆成左右各一个固定参数，分别问最强拒绝域在哪里。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**一、判断似然比方向**

联合密度可写成 $$h(x)\exp(n\theta\bar x-n\theta^2/2)$$，故 $$\bar X$$ 充分。若 $$\theta_2>\theta_1$$，则

$$
\frac{L(\theta_2)}{L(\theta_1)}
=\exp\{n(\theta_2-\theta_1)\bar x-n(\theta_2^2-\theta_1^2)/2\}
$$

随 $$\bar x$$ 严格递增。备择在左侧，因此取左尾拒绝域。

> **[Karlin–Rubin 定理（第 4 讲 P33–37）](/statistics/ch04-04.html#c60)**
>
> 充分性与单调似然比已经验证。对左侧备择，可同时改变统计量和参数的符号，使用右尾版本。

**二、在边界处定阈值**

令 $$z_q=\Phi^{-1}(q)$$。边界上 $$\sqrt n(\bar X-\theta_0)\sim N(0,1)$$，故取

$$
\phi_-=\mathbf{1}\{\bar X<\theta_0+z_\alpha/\sqrt n\}.
$$

功效 $$\Phi(z_\alpha+\sqrt n(\theta_0-\theta))$$ 随 $$\theta$$ 递减，零假设下的最大拒绝概率恰好在 $$\theta_0$$ 处取到，等于 $$\alpha$$。

**三、假设双侧 UMP 存在**

固定 $$\theta_-<\theta_0$$，最强检验必须是上述左尾检验。固定 $$\theta_+>\theta_0$$，最强检验必须是 $$\phi_+=\mathbf{1}\{\bar X>\theta_0+z_{1-\alpha}/\sqrt n\}$$。

> **[最强检验的唯一性（第 4 讲 P24–27）](/statistics/ch04-04.html#c57)**
>
> 每次只固定一个备择值。严格单调和连续分布保证恰好落在边界的概率为零，因此最强检验在零概率集之外唯一。

两者的拒绝域在零假设下以正概率不同。具体地，令 $$d=\sqrt n(\theta_+-\theta_0)>0$$，右尾检验在 $$\theta_+$$ 处功效为 $$\Phi(z_\alpha+d)$$，严格大于左尾检验的 $$\Phi(z_\alpha-d)$$。同一检验无法同时对两个方向最强，矛盾。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 4 讲 P33–37](/statistics/ch04-04.html#L4-33) [第 4 讲 P39–43](/statistics/ch04-04.html#L4-39) [第 4 讲 P24–27](/statistics/ch04-04.html#L4-24)</p>

<h3 id="L4-more" markdown="span">其他讲次的关联作业</h3>

-   [HW11 第 6 题　为什么 ANOVA 的 F 检验就是 LRT](/statistics/ch08-09.html#hw11q6)
-   [HW13 第 3 题　基于两两比较的 union–intersection test](/statistics/ch08-09.html#hw13q3)
