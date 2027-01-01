---
layout: note
kind: note
title: "第六章　贝叶斯方法"
course: statistics
order: 6
date: 2027-01-01
---

## 6.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=3) · [速查与勘误](/statistics/ch06-08.html) · [精选作业](/statistics/ch06-09.html)</p>

<h3 id="L6-1" markdown="span">P1　贝叶斯方法（Bayesian Methods）</h3>

**导言：从“固定参数的频率程序”走向“后验分布的统一推断”**

<p class="muted" markdown="span">Lecture 6 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 6: Bayesian Method（贝叶斯方法）</strong>。

在前面三讲中，我们一直站在<strong>频率学派（Frequentist）</strong>的立场上看待统计推断：Lecture 3 用点估计量 $$\hat{\theta}(X)$$ 去逼近一个固定不变的未知常数 $$\theta$$；Lecture 4 构造假设检验以控制最坏情况下的第一类错误；Lecture 5 构造随机区间以保证对一切 $$\theta$$ 都有至少 $$1-\alpha$$ 的长期覆盖率。

而今天的 Lecture 6，我们将经历一次彻底的<strong>统计哲学范式转换</strong>：在贝叶斯框架下，未知参数 $$\theta$$ 本身也被视为一个<strong>随机变量</strong>。我们用先验分布 $$p(\theta)$$ 表达看到数据前的认知，再通过 <strong>Bayes' theorem</strong> 把它和样本似然融合为<strong>后验分布（posterior distribution）</strong> $$p(\theta\mid x)$$。一旦拥有了后验分布，点估计、假设检验、区间估计全都能在同一个后验框架下自然导出；当高维后验积分无法解析求解时，Monte Carlo 与 MCMC 方法则为我们提供了强大的计算引擎。

下面这张全景路线图帮你一眼串联起全讲 44 页的 6 大模块：

![贝叶斯方法知识结构图 · 图 1](fig/lecture-06-01.png){: width="1501" height="1210" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与阅读提醒**

本讲融合了多本统计教材的记号体系，以下几处符号约定在阅读与做题时请提前留意：

1.  <strong>正比关系记号 $$\propto$$</strong>：本讲义统一用 $$\propto$$（proportional to）表示“省略与参数无关的归一化常数后的正比关系”，如 $$p(\theta\mid x)\propto L(\theta)\,p(\theta)$$。

2.  <strong>先验密度与正态参数的记号切换</strong>：

    -   先验密度的函数名在 P5–P9 记作 $$p(\theta)$$，在 P11–P12 及 P22–P23 记作 $$f(\theta)$$，在 P13–P18 及 P31–P37 记作 $$\pi(\theta)$$，它们在本讲中均表示同一对象的概率密度函数。
    -   正态模型的参数在 Example 8（P20）中把未知总体均值记为 $$\mu$$、先验均值记为 $$m$$；在 P27 中把未知总体均值记为 $$\theta$$、先验均值取为 $$0$$；而在 P32–P36 中把未知总体均值记为 $$\theta$$、先验均值记为 $$\mu$$。本讲义会在每一道例题的开头明确写出模型设定，避免混淆。

3.  <strong>分位数记号</strong>：本讲义延续 Lecture 4 与 Lecture 5 的统一约定，全程采用<strong>下侧分位数记号</strong>：$$z_q = \Phi^{-1}(q)$$（即 $$P(Z \le z_q)=q$$，如 $$z_{0.975}\approx 1.96$$），与 P27、P36 中的 $$z_{1-\alpha/2}$$ 保持一致。

</div>

<h3 id="L6-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 44 页（<strong>P1–P44</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   内容包括后验更新、先验、共轭模型、覆盖率、检验、区间与抽样。
-   例题与推导分列。原课件的公式与符号勘误见附录。

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW10 Q5](/statistics/ch07-08.html#hw10q5)、[HW11 Q1](/statistics/ch06-09.html#hw11q1) 练三组共轭更新、后验均值及贝叶斯风险（与 L7 联读）。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 后验均值与相合性（P5–8）， Beta–Bernoulli 更新（P8–9）。</p>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW11 Q7 涉及 P13–14 的 Jeffreys 先验和 P18 的一维等价性。</p>

<p class="review crimson" markdown="span"><strong>需会证明</strong> 11 月 23 日课上，老师要求自证 P18 的一维等价性。正则条件下，参考先验等于 Jeffreys 先验（HW11 Q7，Bonus）。</p>

<p class="review teal" markdown="span"><strong>课堂提醒</strong> 11 月 25 日课上，老师要求分清置信区间的覆盖率与可信区间的后验概率（P24–26、P34–36）。P37–42 要理解抽样原理，尤其是 Gibbs 的更新顺序。</p>

<p class="review slate" markdown="span"><strong>非重点</strong> 11 月 23 日课上，老师跳过了概率匹配。11 月 25 日课上，老师略过了 P43–44 的 Metropolis、MH 算法及细致平衡证明。</p>

<h3 id="L6-modules" markdown="span">按课件页码阅读</h3>

-   [P2–9　贝叶斯范式、后验更新与点估计基础](/statistics/ch06-02.html)
-   [P10–18　先验选择理论：无信息先验、Jeffreys 与参考先验](/statistics/ch06-03.html)
-   [P19–23　共轭先验族与经典后验推导](/statistics/ch06-04.html)
-   [P24–30　频率学派 vs. 贝叶斯覆盖率深度碰撞](/statistics/ch06-05.html)
-   [P31–36　贝叶斯假设检验与贝叶斯可信区间](/statistics/ch06-06.html)
-   [P37–44　贝叶斯计算与蒙特卡洛抽样算法](/statistics/ch06-07.html)

<details class="review-list" markdown="1">
<summary>重点页码（7 处）</summary>

-   [P5–7　Bayesian Inference 与 Bayes Theorem 的后验更新形式](/statistics/ch06-02.html#L6-5)
-   [P8　Bayes Estimator：后验均值及其决策论依据](/statistics/ch06-02.html#L6-8)
-   [P9　Example 7：Beta–Bernoulli 共轭模型](/statistics/ch06-02.html#L6-9)
-   [P13–14　Jeffreys' Priors：具参数变换不变性的无信息先验](/statistics/ch06-03.html#L6-13)
-   [P15–18　Jeffreys 先验的多维局限与参考先验（P18 Bonus）](/statistics/ch06-03.html#L6-15)
-   [P19　Conjugate Prior（共轭先验）的定义与高频共轭族速查](/statistics/ch06-04.html#L6-19)
-   [P20–21　Example 8：正态–正态共轭模型与精度加权律](/statistics/ch06-04.html#L6-20)

</details>

<h3 id="L6-cards" markdown="span">知识卡索引</h3>

-   [定义　频率学派 vs. 贝叶斯学派的核心立场](/statistics/ch06-02.html#c83)
-   [定义　贝叶斯推断三大核心要素与后验分布公式（P5–P7）](/statistics/ch06-02.html#c84)
-   [定义　贝叶斯点估计量（Bayes Estimator / 后验均值）](/statistics/ch06-02.html#c85)
-   [结论　补充定理：后验均值是平方误差损失下的唯一最优贝叶斯估计量](/statistics/ch06-02.html#c86)
-   [定义　平坦先验（Flat Prior）与非正常先验（Improper Prior）](/statistics/ch06-03.html#c87)
-   [定义　【新增】位置与尺度的 Haar 先验（Haar prior）](/statistics/ch06-03.html#c88)
-   [定义　Jeffreys' Prior（杰弗里斯先验，P13）](/statistics/ch06-03.html#c89)
-   [结论　定理：Jeffreys 先验的参数变换不变性（Reparameterization Invariance）](/statistics/ch06-03.html#c90)
-   [定义　Reference Priors（参考先验，P16–P17）](/statistics/ch06-03.html#c91)
-   [定义　【新增】有干扰参数时，怎样分步求参考先验？](/statistics/ch06-03.html#c92)
-   [结论　P18 Bonus Problem：一维情形下 Reference Prior 等价于 Jeffreys 先验](/statistics/ch06-03.html#c93)
-   [定义　共轭先验族（Conjugate Family / Conjugate Prior，P19）](/statistics/ch06-04.html#c94)
-   [定义　两种“$$1-\alpha$$”在概率空间上的本质区别（P24）](/statistics/ch06-05.html#c95)
-   [定义　贝叶斯假设检验框架（Bayesian Hypothesis Testing，P31）](/statistics/ch06-06.html#c96)
-   [定义　可信集与可信区间（Credible Set / Credible Interval，P34）](/statistics/ch06-06.html#c97)
-   [定义　基本 Monte Carlo 积分思想与核心瓶颈（P37–P38）](/statistics/ch06-07.html#c98)
-   [定义　Rejection Sampling 算法流程（P39）](/statistics/ch06-07.html#c99)
-   [结论　补充证明：Rejection Sampling 被接受样本的分布严格等于 $$p(\theta\mid y)$$](/statistics/ch06-07.html#c100)
-   [定义　自归一化重要性抽样（Self-Normalized Importance Sampling，P40）](/statistics/ch06-07.html#c101)
-   [定义　【新增】重要性抽样的有效样本量（effective sample size，ESS）](/statistics/ch06-07.html#c102)
-   [定义　MCMC 与 Gibbs Sampler（吉布斯抽样，P41–P42）](/statistics/ch06-07.html#c103)
-   [定义　Metropolis 算法与 Metropolis–Hastings 算法（P43–P44）](/statistics/ch06-07.html#c104)
-   [结论　补充证明：Metropolis–Hastings 满足细致平衡条件（Detailed Balance）](/statistics/ch06-07.html#c105)

## 6.2 后验分布与点估计

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=5) · [本讲导学](/statistics/ch06-01.html) · [速查与勘误](/statistics/ch06-08.html) · [精选作业](/statistics/ch06-09.html)</p>

<p id="L6-m1" class="stats-module" markdown="span">模块 1　·　P2–9　·　Frequentist vs. Bayesian, Posterior &amp; Bayes Estimator</p>

本模块对应第 2 至 9 页（P2–P9）。我们先从哲学高度对比频率学派与贝叶斯学派的根本分歧，再正式写出贝叶斯定理的连续/一般参数形式，最后通过经典的 Beta–Bernoulli 模型完成第一次手算后验更新。

<h3 id="L6-2" markdown="span">P2–4　Frequentist versus Bayesian Inference：两大学派的根本分野</h3>

在统计学的百年发展史中，围绕“<strong>概率究竟是什么</strong>”以及“<strong>未知参数 $$\theta$$ 能不能赋予概率分布</strong>”，形成了两大主流思想阵营：

<div id="c83" class="definition" markdown="1">

<h4 markdown="span">定义　频率学派 vs. 贝叶斯学派的核心立场</h4>

1.  <strong>频率学派（<strong>Frequentist / Classical Inference</strong>）</strong>，又称 <strong>procedural inference</strong>（程序推断）：

    -   将概率解释为在无限次重复试验中事件发生的<strong>长期频率（long-run / limiting frequency）</strong>。
    -   未知参数 $$\theta$$ 是<strong>固定但未知的常数</strong>，只有抽样数据 $$X$$ 与基于数据构造的推断程序（如估计量、检验拒绝域、置信区间）才是随机的。
    -   推断目标是设计出具有<strong>长期频率保证（long-run guarantees）</strong>的程序，并且尽可能让这种保证对所有参数 $$\theta \in \Theta$$ <strong>一致成立</strong>（例如：无论真值 $$\theta$$ 在哪里，$$1-\alpha$$ 置信区间在重复抽样中至少以 $$1-\alpha$$ 的频率盖住 $$\theta$$）。

2.  <strong>贝叶斯学派（<strong>Bayesian Inference</strong>）</strong>：

    -   将概率视为测量个人对不确定事物信任程度的<strong>主观信念度（<strong>subjective degree of belief</strong>）</strong>。
    -   在这个框架下，<strong>一切未知量（包括参数 $$\theta$$ 和数据 $$X$$）都被视为随机变量</strong>，且框架本身不追求也不保证重复抽样下的长期频率性质。

</div>

下表（P4）从五个核心维度高度凝练地对比了两大学派的差异：

| 比较维度 | Bayesian（贝叶斯学派） | Frequentist（频率学派） |
| :--- | :--- | :--- |
| <strong>概率的含义（Probability）</strong> | 主观信念度（subjective degree of belief） | 极限频率（limiting frequency） |
| <strong>推断目标（Goal）</strong> | 根据数据更新并分析信念（analyze beliefs） | 构造具有长期频率保证的统计程序 |
| <strong>参数 $$\theta$$</strong> | <strong>随机变量</strong>（random variable） | <strong>固定未知常数</strong>（fixed） |
| <strong>样本 $$X$$</strong> | 随机变量（random variable） | 随机变量（random variable） |
| <strong>使用贝叶斯定理？</strong> | <strong>是</strong>，用来把先验信念更新为后验信念。 | <strong>有条件地用</strong>：仅当它能导出具有优良频率性质的程序时使用，否则不用。 |

<div class="supp" markdown="1">

**直觉　为什么频率学派最后一行写着“有时也用 Bayes 定理”？**

同学们千万别以为“用了 Bayes 公式就一定是贝叶斯学派”！在现代数理统计（决策论）中，频率学派也经常把 Bayes 估计量当作一个<strong>“数学生成器”</strong>：通过给 $$\theta$$ 虚构一个最坏情形下的先验（least favorable prior），算出的 Bayes 规则往往恰恰就是频率学派追求的<strong>极大极小（minimax）估计量</strong>或<strong>容许（admissible）估计量</strong>。区别不在于你用没用贝叶斯公式做代数运算，而在于你用什么准则去评价最终程序的优劣。

</div>

<h3 id="L6-5" markdown="span">P5–7　Bayesian Inference 与 Bayes Theorem 的后验更新形式 <small class="priority key">重点</small></h3>

一旦承认参数 $$\theta$$ 是一个随机变量，整个概率建模就变成了一个“两步生成故事”：大自然先从某个先验分布中抽取出参数 $$\theta$$，再在给定 $$\theta$$ 的条件下生成样本 $$X_1,\dots,X_n$$。

<div id="c84" class="definition" markdown="1">

<h4 markdown="span">定义　贝叶斯推断三大核心要素与后验分布公式（P5–P7）</h4>

设样本 $$X_1, \dots, X_n$$ 在给定参数 $$\theta$$ 下的条件分布密度（或概率质量函数）为 $$p(x_1,\dots,x_n \mid \theta)$$（即似然函数 $$L(\theta)$$），且我们在看到数据之前对 $$\theta$$ 赋予<strong>先验分布（prior distribution）</strong> $$p(\theta)$$：

1.  <strong>联合分布（Joint Distribution）</strong>：

    $$
    p(x_1,\dots,x_n,\theta) = p(x_1,\dots,x_n \mid \theta)\,p(\theta).
    $$

2.  <strong>边缘似然（Marginal Likelihood / Evidence）</strong>：把 $$\theta$$ 积分掉，得到数据的边缘分布密度：

    $$
    p(x_1,\dots,x_n) = \int p(x_1,\dots,x_n \mid \theta)\,p(\theta)\,d\theta.
    $$

    （若 $$\theta$$ 为离散变量，积分号替换为求和号 $$\sum_\theta$$。）

3.  <strong>后验分布（<strong>Posterior Distribution</strong>）</strong>：由条件概率定义与 Bayes 定理，观测到数据 $$x_1,\dots,x_n$$ 后关于 $$\theta$$ 的条件分布为

    $$
    p(\theta \mid x_1,\dots,x_n) = \frac{p(x_1,\dots,x_n \mid \theta)\,p(\theta)}{p(x_1,\dots,x_n)} = \frac{p(x_1,\dots,x_n \mid \theta)\,p(\theta)}{\int p(x_1,\dots,x_n \mid \tilde{\theta})\,p(\tilde{\theta})\,d\tilde{\theta}}.
    $$

    由于分母 $$p(x_1,\dots,x_n)$$ <strong>完全不依赖 $$\theta$$</strong>，上式通常简记为贝叶斯推断的黄金公式：

    $$
    p(\theta \mid x_1,\dots,x_n) \propto L(\theta)\,p(\theta) \qquad \Big(\text{即 } \text{Posterior} \propto \text{Likelihood} \times \text{Prior}\Big).
    $$

</div>

<div class="supp" markdown="1">

**直觉　“丢掉归一化常数只认核函数”——手算后验的第一大法宝**

做贝叶斯计算题时，最忌讳一上来就去硬算分母那个积分 $$\int L(\theta)p(\theta)\,d\theta$$！因为对于单峰或标准参数族而言，只要你把分子 $$L(\theta)p(\theta)$$ 中所有<strong>不含 $$\theta$$ 的因子</strong>统统丢掉，只保留包含 $$\theta$$ 的<strong>核（kernel）</strong>，往往一眼就能认出它长成某个常见分布（如 Beta、Normal、Gamma）的核。一旦认出分布族，归一化常数直接按公式写出来即可，连一丁点积分都不用算！

</div>

<h3 id="L6-8" markdown="span">P8　Bayes Estimator：后验均值及其决策论依据 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 要求写出均匀位置模型的后验均值，并用后验支撑区间收缩证明相合性。</p>

拿到后验分布 $$p(\theta\mid x_1,\dots,x_n)$$ 之后，如果题目要求我们给出一个单点数值作为对 $$\theta$$ 的估计，应该怎么选？最经典的选择就是<strong>后验均值（posterior mean）</strong>（P8）：

<div id="c85" class="definition" markdown="1">

<h4 markdown="span">定义　贝叶斯点估计量（Bayes Estimator / 后验均值）</h4>

基于后验分布构造的估计量统称为 <strong>Bayes estimator</strong>。其中最常用的是后验分布的数学期望（posterior mean）：

$$
\begin{align*}
  \hat{\theta}_B(x_1,\dots,x_n) = \mathbb{E}(\theta \mid x_1,\dots,x_n)
  &= \int \theta\,p(\theta \mid x_1,\dots,x_n)\,d\theta \\
  &= \frac{\int \theta\,p(x_1,\dots,x_n \mid \theta)\,p(\theta)\,d\theta}{\int p(x_1,\dots,x_n \mid \theta)\,p(\theta)\,d\theta}.
\end{align*}
$$

</div>

课堂上直接把后验均值当成了“一种特别的 Bayes 估计量”，但考试时常会问：<strong>为什么偏偏选后验均值，而不是后验中位数或众数？</strong> 这背后其实有一个非常优雅的最优性定理（对应决策论）：

<div id="c86" class="theorem" markdown="1">

<h4 markdown="span">结论　补充定理：后验均值是平方误差损失下的唯一最优贝叶斯估计量</h4>

在<strong>平方误差损失（squared error loss）</strong> $$L(\theta, a) = (\theta - a)^2$$ 下，使给定样本后的<strong>后验期望损失（posterior expected loss）</strong> $$\mathbb{E}\!\left[(\theta - a)^2 \mid x_1,\dots,x_n\right]$$ 达到最小的决策 $$a^*(x)$$，恰好就是后验均值 $$\mathbb{E}(\theta \mid x_1,\dots,x_n)$$。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

记当前数据下 $$\theta$$ 的后验均值为 $$\mu_{\text{post}} = \mathbb{E}(\theta \mid X=x)$$。对任意估计值 $$a \in \mathbb{R}$$，使用“加减 $$\mu_{\text{post}}$$”的经典拆项技巧：

$$
\begin{align*}
  \mathbb{E}\!\left[(\theta - a)^2 \mid X=x\right]
  &= \mathbb{E}\!\left[\big((\theta - \mu_{\text{post}}) + (\mu_{\text{post}} - a)\big)^2 \,\Big\vert\, X=x\right] \\
  &= \mathbb{E}\!\left[(\theta - \mu_{\text{post}})^2 \mid X=x\right] + 2(\mu_{\text{post}} - a)\underbrace{\mathbb{E}[\theta - \mu_{\text{post}} \mid X=x]}_{=\,0} + (\mu_{\text{post}} - a)^2 \\
  &= \operatorname{Var}(\theta \mid X=x) + (\mu_{\text{post}} - a)^2.
\end{align*}
$$

由于第一项 $$\operatorname{Var}(\theta \mid X=x)$$ 与选择 $$a$$ 无关，第二项 $$(\mu_{\text{post}} - a)^2 \ge 0$$ 当且仅当 $$a = \mu_{\text{post}}$$ 时取到最小值 $$0$$。这就严格证明了后验均值是平方误差损失下的最优估计量！ $$\blacksquare$$

（顺带一提：若把损失函数换成绝对误差 $$L(\theta,a)=\vert\theta-a\vert$$，最优解就是<strong>后验中位数</strong>；若取 0–1 损失的极限，最优解则是<strong>最大后验估计（MAP，后验众数）</strong>。）

</details>

<h3 id="L6-9" markdown="span">P9　Example 7：Beta–Bernoulli 共轭模型 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW11 Q1](/statistics/ch06-09.html#hw11q1)(a) 由二项似然和 Beta 先验更新两个形状参数，取后验均值并计算贝叶斯风险。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 要求写出 Beta 后验的两个形状参数并取后验均值。</p>

下面看全讲第一道例题（编号为 Example 7，P9，接续前几讲例题编号）。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 7（Beta–Bernoulli 模型，P9）</h4>

设 $$X_1, \dots, X_n \mid \theta \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(\theta)$$，其中参数 $$\theta \in (0,1)$$ 未知，且在 $$\theta$$ 上赋予先验分布 $$\theta \sim \mathrm{Beta}(\alpha, \beta)$$（超参数 $$\alpha > 0, \beta > 0$$ 已知），其密度函数为

$$
p(\theta) = \frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\,\theta^{\alpha-1}(1-\theta)^{\beta-1}, \qquad 0 < \theta < 1,
$$

其中伽马函数定义为 $$\Gamma(\alpha) = \int_0^\infty t^{\alpha-1}e^{-t}\,dt$$。令 $$Y = \sum_{i=1}^n X_i$$。请写出 $$\theta$$ 的后验分布，并求后验均值贝叶斯估计量 $$\hat{\theta}_B$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出似然函数与先验分布，提取含 $$\theta$$ 的核**

因为 $$X_i \in \{0,1\}$$ 独立同分布于 $$\mathrm{Bernoulli}(\theta)$$，观测样本 $$x_1,\dots,x_n$$ 的似然函数（记 $$y = \sum_{i=1}^n x_i$$）为

$$
L(\theta) = \prod_{i=1}^n \theta^{x_i}(1-\theta)^{1-x_i} = \theta^{y}(1-\theta)^{n-y}.
$$

先验 $$\mathrm{Beta}(\alpha,\beta)$$ 的密度函数为 $$p(\theta) = \frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\theta^{\alpha-1}(1-\theta)^{\beta-1}\mathbf{1}_{(0,1)}(\theta)$$。

**Step 2：应用“Posterior $$\propto$$ Likelihood $$\times$$ Prior”识别后验分布**

丢掉与 $$\theta$$ 无关的常数 $$\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}$$，将两个幂函数直接相乘合并指数：

$$
p(\theta \mid x_1,\dots,x_n) \propto \underbrace{\theta^{y}(1-\theta)^{n-y}}_{\text{Likelihood}} \times \underbrace{\theta^{\alpha-1}(1-\theta)^{\beta-1}}_{\text{Prior}} = \theta^{(y+\alpha)-1}(1-\theta)^{(n-y+\beta)-1}, \qquad 0 < \theta < 1.
$$

对照 $$\mathrm{Beta}(a,b)$$ 的密度核 $$\theta^{a-1}(1-\theta)^{b-1}$$，立刻认出这就是一个参数更新后的 Beta 分布：

$$
\theta \mid X_1,\dots,X_n \sim \mathrm{Beta}(Y + \alpha,\; n - Y + \beta).
$$

如果把归一化常数补回去，也可立即写出完整后验密度：

$$
p(\theta\mid x) = \frac{\Gamma(n+\alpha+\beta)}{\Gamma(y+\alpha)\Gamma(n-y+\beta)}\,\theta^{y+\alpha-1}(1-\theta)^{n-y+\beta-1}.
$$

**Step 3：计算后验均值估计量（补齐 P9 后续结论）**

回顾 $$\mathrm{Beta}(a,b)$$ 分布的期望公式为 $$\frac{a}{a+b}$$，因此直接代换 $$a = Y+\alpha,\; b = n-Y+\beta$$，即可零积分地写出后验均值估计量：

$$
\hat{\theta}_B = \mathbb{E}(\theta \mid X_1,\dots,X_n) = \frac{Y + \alpha}{n + \alpha + \beta}.
$$

把它拆成“样本均值 $$\bar{X} = Y/n$$”与“先验均值 $$\mu_0 = \frac{\alpha}{\alpha+\beta}$$”的凸组合：

$$
\hat{\theta}_B = \frac{n}{n + \alpha + \beta}\,\bar{X} + \frac{\alpha + \beta}{n + \alpha + \beta}\left(\frac{\alpha}{\alpha + \beta}\right).
$$

</details>

<div class="supp" markdown="1">

**直觉　先验“伪计数（Pseudo-counts）”与拉普拉斯平滑**

这个公式的统计直觉简直美妙到极致：

-   超参数 $$\alpha$$ 和 $$\beta$$ 可以看作你在做实验之前，脑子里预设的<strong>“$$\alpha$$ 次虚拟成功”和“$$\beta$$ 次虚拟失败”</strong>，总虚拟样本量为 $$\alpha + \beta$$。每当真实数据进来 $$Y$$ 次成功、$$n-Y$$ 次失败，后验参数就简单地把真实计数加到虚拟计数上：$$(\alpha+Y,\; \beta+n-Y)$$！
-   当取 $$\alpha=\beta=1$$（即 $$[0,1]$$ 上的均匀先验）时，得到著名的<strong>拉普拉斯（Laplace）继承法则</strong>：$$\hat{\theta}_B = \frac{Y+1}{n+2}$$。即使抛了 3 次硬币全正面（$$\bar{X}=1$$），它也不会极端地预测下次必正面，而是给出 $$4/5$$。
-   当真实样本量 $$n \to \infty$$ 时，先验权重 $$\frac{\alpha+\beta}{n+\alpha+\beta} \to 0$$，数据声音彻底压倒先验偏见，$$\hat{\theta}_B \to \bar{X}$$。

</div>

<aside class="stats-lab" id="lab-L6-9" data-lab="L6-9" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>同样成功 8 次，先验能拉回多少？</h4>

令 n = 10，Y = 8。固定先验均值 0.5，增大先验强度，观察后验均值离 0.8 有多远。

<div data-experiment hidden>
<div data-control><label>先验强度 κ = α + β <output for="control-L6-9"></output><input type="range" id="control-L6-9" min="2" max="60" step="2" value="10"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

先验为 Beta(κ/2, κ/2)，后验为 Beta(κ/2+8, κ/2+2)。后验均值是 0.5 与 0.8 的加权平均，两者的权重之比为 κ∶10。曲线分别按峰高归一，只用来比较形状。

[相关知识卡　补充定理：后验均值是平方误差损失下的唯一最优贝叶斯估计量](/statistics/ch06-02.html#c86)

</details>

</aside>

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 1 题　三种共轭模型的 Bayes 风险](/statistics/ch06-09.html#hw11q1) [HW11 第 3 题　伯努利参数的极小极大估计](/statistics/ch07-08.html#hw11q3)</p>

## 6.3 无信息先验与参考先验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=10) · [本讲导学](/statistics/ch06-01.html) · [速查与勘误](/statistics/ch06-08.html) · [精选作业](/statistics/ch06-09.html)</p>

<p id="L6-m2" class="stats-module" markdown="span">模块 2　·　P10–18　·　Objective Priors, Jeffreys' Prior &amp; Reference Priors</p>

在 P9 的抛硬币例子中，同样的数据配上不同的先验，后验均值就会改变。P10–18 要回答两个问题。怎样把已有信息写进先验？缺乏这样的信息时，怎样选取默认先验？最后再证明 P18 留下的一维等价性。

<h3 id="L6-10" markdown="span">P10–12　先验的两种流派、Flat Prior 与参数变换的非不变性</h3>

先验可以表达已有知识，也能表达对称性、平滑性等结构假设。例如把硬币正面概率记为 $$\theta$$，选 $$\mathrm{Beta}(a,a)$$ 体现正反对称。投掷 $$n$$ 次出现 $$y$$ 次正面，后验均值为

$$
\frac{y+a}{n+2a}=\frac{n}{n+2a}\frac{y}{n}+\frac{2a}{n+2a}\frac12 .
$$

只掷两次且两次都是正面时，若 $$a=1$$，估计从 $$1$$ 收缩到 $$3/4$$。这就是数据稀少时先验的<strong>正则化</strong>作用。弱信息先验会适当限制极端值，同时让数据有较大影响。

<div class="supp" markdown="1">

**直觉　样本量很大时，先验的影响一定会消失吗？**

11 月 23 日课上，老师特别强调真值必须在先验的<strong>支撑集（support）</strong>内。对连续参数，这意味着真值的每个邻域都有正的先验概率。若先验只允许 $$\theta\le0.6$$，即使观察到 100 次中有 90 次正面，后验在 $$\theta>0.6$$ 上仍为零。原因是贝叶斯公式的分子始终含有先验这一因子。

在可识别、光滑、真值为内点且信息非奇异等正则条件下，若先验密度在真值附近连续且为正，后验通常在 $$n^{-1/2}$$ 的尺度上集中，呈现渐近正态形状（Bernstein–von Mises 现象）。单有支撑条件还不够。

</div>

关于如何确定先验，贝叶斯内部存在着两大思想流派：

-   <strong>主观贝叶斯（<strong>Subjective Bayesian</strong>）</strong>：认为先验就是研究者在观测数据前对参数持有的真实主观信念汇总。例如在抛硬币问题中，基于生活经验，我们有理由把先验 $$\theta$$ 的密度高度集中在 $$1/2$$ 附近。
-   <strong>客观贝叶斯（<strong>Objective Bayesian</strong>）</strong>：为了回应科学界对“主观偏见不该进入科学结论”的批评，主张在缺乏强先验知识时，应当以某种数学上“客观、无偏、不携带额外信息”的方式自动生成<strong>无信息先验（uninformative prior）</strong>（例如硬币问题中在 $$[0,1]$$ 上取均匀分布）。

最朴素的“客观”想法，就是假设参数空间上处处等可能——这就是 <strong>Flat Prior</strong>（平坦先验）：

<div id="c87" class="definition" markdown="1">

<h4 markdown="span">定义　平坦先验（Flat Prior）与非正常先验（Improper Prior）</h4>

1.  <strong>Flat Prior</strong>：在参数空间 $$\Theta$$ 上取常值密度 $$f(\theta) = c > 0$$（常记为 $$f(\theta) \propto 1$$）。

2.  <strong><strong>Improper Prior</strong>（非正常/非正规先验）</strong>：当参数空间无界（如 $$\Theta = \mathbb{R}$$ 或 $$(0,\infty)$$）时，平坦先验满足 $$\int_\Theta c\,d\theta = \infty$$，因此它<strong>自身并不是一个合法的概率分布</strong>（积分为无穷大）。但是，只要它与样本似然 $$L(\theta)$$ 相乘后积分有限：

    $$
    \int_\Theta L(\theta) \cdot 1\,d\theta < \infty,
    $$

    那么归一化后依然能得到一个完全合法的正规后验分布 $$p(\theta\mid x) = \frac{L(\theta)}{\int L(\tilde{\theta})\,d\tilde{\theta}}$$！

3.  <strong>与 MLE 的联系</strong>：使用平坦先验时，后验密度正比于似然函数 $$L(\theta)$$，因此后验众数（MAP）与频率学派的极大似然估计（MLE）完全重合（P11），这常被用来说明“贝叶斯方法至少能包含频率学派 MLE 作为无信息特例”。

</div>

然而，平坦先验隐藏着一个致命的数学漏洞：如果你在参数 $$\theta$$ 上觉得“我一无所知，应该取均匀平坦”，那么换一个等价的尺子（例如 $$\eta = \theta^3$$ 或 $$\phi = e^\theta$$）去量同一个问题，诱导出来的先验却不再平坦！

<div class="example" markdown="1">

<h4 markdown="span">例题　P12 反例：平坦先验在参数非线性变换下的失效</h4>

设 $$X \sim N(\mu, \sigma^2)$$（$$\sigma^2$$ 已知），若我们在位置参数 $$\mu \in \mathbb{R}$$ 上赋予平坦先验 $$f_\mu(\mu) = 1$$（或 $$f_\mu(\mu) \propto 1$$）。如果改用新参数 $$\eta = \mu^3$$ 重新参数化该模型，诱导出的 $$\eta$$ 的先验密度 $$f_\eta(\eta)$$ 是多少？它还是平坦的吗？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：建立参数变换关系并求雅可比导数**

变换 $$\eta = g(\mu) = \mu^3$$ 在 $$\mathbb{R}$$ 上是严格单调递增的双射（除零点外处处可微），其反函数为 $$\mu = g^{-1}(\eta) = \eta^{1/3}$$（取实立方根）。计算反函数对 $$\eta$$ 的导数绝对值（即一维雅可比因子）：

$$
\left\vert\frac{d\mu}{d\eta}\right\vert = \left\vert\frac{d}{d\eta}\left(\eta^{1/3}\right)\right\vert = \frac{1}{3}\,\eta^{-2/3} = \frac{1}{3\mu^2}, \qquad (\mu \ne 0).
$$

**Step 2：代入随机变量变换密度公式**

由单调变换的密度换元法则，诱导到 $$\eta = \mu^3$$ 上的先验密度为

$$
f_\eta(\eta) = f_\mu\!\big(\mu(\eta)\big)\left\vert\frac{d\mu}{d\eta}\right\vert = 1 \cdot \frac{1}{3\mu^2} = \frac{1}{3\eta^{2/3}}.
$$

（注：即使写成不规范记号 $$f(\mu^3) = f(\mu)/(3\mu^2)$$，含义正是用 $$\eta=\mu^3$$ 处的雅可比系数 $$1/(3\mu^2)$$ 进行密度换算。）

**Step 3：得出结论**

在 $$\eta\ne0$$ 处，诱导密度正比于 $$\vert\eta\vert^{-2/3}$$，不再是常数。原因是等长的 $$\eta$$ 区间在 $$\mu$$ 轴上对应的长度不同。于是“平坦”取决于用哪个参数来描述模型。

</details>

<div id="c88" class="definition" markdown="1">

<h4 markdown="span">定义　【新增】位置与尺度的 Haar 先验（Haar prior）</h4>

11 月 23 日课上讨论了两种改变计量方式的操作。若希望变换前后对应区间的先验质量相同，就要让<strong>密度乘上区间长度</strong>保持不变。

-   <strong>位置参数。</strong>把原点平移 $$c$$，有 $$\pi(\mu+c)d(\mu+c)=\pi(\mu)d\mu$$。因为 $$d(\mu+c)=d\mu$$，对所有 $$c$$ 都成立就要求 $$\pi(\mu)\propto 1$$。
-   <strong>尺度参数。</strong>换单位使 $$\sigma$$ 变成 $$c\sigma$$，其中 $$c>0$$。要求 $$\pi(c\sigma)c\,d\sigma=\pi(\sigma)d\sigma$$。令 $$\sigma=1$$ 得 $$\pi(c)=\pi(1)/c$$，所以 $$\pi(\sigma)\propto 1/\sigma$$。

</div>

例如尺度从 $$1$$ 到 $$2$$ 和从 $$10$$ 到 $$20$$ 都是翻倍。用 $$d\sigma/\sigma$$ 度量，两个区间的质量都是 $$\log 2$$。写成 $$\eta=\log\sigma$$ 就是 $$d\eta=d\sigma/\sigma$$，所以这种先验在对数尺度上平坦。两个规则在各自的完整参数空间上都是非正规先验，使用前要检查后验能否归一化。

<p class="review slate" markdown="span"><strong>课堂范围</strong> 11 月 23 日课上，老师简要提到最大熵，跳过了概率匹配。</p>

<strong>最大熵</strong>在给定约束下最大化 $$-\int\pi(\theta)\log\pi(\theta)\,d\theta$$。例如只知 $$\theta\in[0,1]$$，若以长度为基准，均匀密度使熵最大，因为此时熵等于相对于均匀分布的 KL 散度的相反数。

<strong>概率匹配</strong>关心后验概率为 $$1-\alpha$$ 的区间 $$C(X)$$ 在重复抽样时能否以接近 $$1-\alpha$$ 的概率包含真值。这里的近似要求写作 $$P_\theta\{\theta\in C(X)\}=1-\alpha+o(n^{-1/2})$$（即一阶概率匹配将覆盖误差降为 $$O(n^{-1})$$）。下面的正态例子能做到精确匹配。

<h3 id="L6-13" markdown="span">P13–14　Jeffreys' Priors：具参数变换不变性的无信息先验 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> 11 月 23 日课上，老师强调了 Jeffreys 先验。HW11 Q7 用到 $$\pi_J(\theta)\propto\sqrt{I(\theta)}$$，P18 的一维等价性证明需会写。</p>

1946 年，英国统计学家 Harold Jeffreys 提出了一种极其巧妙的构造方法，完美解决了“换个参数表示法先验就变样”的尴尬。

<div id="c89" class="definition" markdown="1">

<h4 markdown="span">定义　Jeffreys' Prior（杰弗里斯先验，P13）</h4>

对于由参数 $$\theta \in \Theta \subset \mathbb{R}^d$$ 索引的参数分布族 $$p(x \mid \theta)$$，<strong>Jeffreys' prior</strong> 定义为正比于 <strong>Fisher information matrix</strong> 行列式的<strong>平方根</strong>：

$$
\pi_J(\theta) \propto \big\vert\det(I(\theta))\big\vert^{1/2},
$$

其中 $$I(\theta)$$ 为单次抽样（或当前模型 $$X$$）的 Fisher 信息矩阵，第 $$(j,k)$$ 个元素（在满足正则交换求导与积分条件下）为

$$
I_{jk}(\theta) = -\mathbb{E}_\theta\!\left[\frac{\partial^2 \log p(X \mid \theta)}{\partial \theta_j \,\partial \theta_k}\right] = \mathbb{E}_\theta\!\left[\frac{\partial \log p(X \mid \theta)}{\partial \theta_j}\cdot\frac{\partial \log p(X \mid \theta)}{\partial \theta_k}\right].
$$

当 $$\theta$$ 为一维标量时，公式退化为 $$\pi_J(\theta) \propto \sqrt{I(\theta)}$$。

</div>

<div class="supp" markdown="1">

**直觉　直觉理解：为何先验密度成正比于 $$\sqrt{I(\theta)}$$ 而非倒数？**

Fisher 信息 $$I(\theta)$$ 越大，说明数据在 $$\theta$$ 附近分辨能力越强（等价于参数尺子在该处被拉伸得更密、信息量更集中），因此为了在参数重新缩放时不产生人为偏好，先验密度反而要给得<strong>更高（成正比于行列式的平方根 $$\vert\det I(\theta)\vert^{1/2}$$）</strong>，才能与密度换元中的雅可比因子精准抵消。

</div>

下面我们严格补齐课堂略去的核心定理证明：<strong>为什么 Jeffreys 先验在任意光滑双射参数变换下保持形式完全不变？</strong>

<div id="c90" class="theorem" markdown="1">

<h4 markdown="span">结论　定理：Jeffreys 先验的参数变换不变性（Reparameterization Invariance）</h4>

设 $$\phi = g(\theta)$$ 是参数空间上的任意光滑双射变换（记反函数为 $$\theta = h(\phi)$$，且雅可比矩阵 $$J = \frac{\partial \theta}{\partial \phi}$$ 可逆）。若在 $$\theta$$ 参数化下采用 Jeffreys 先验 $$\pi_J^{(\theta)}(\theta) \propto \vert\det I_\theta(\theta)\vert^{1/2}$$，则通过概率密度换元公式诱导到 $$\phi$$ 上的先验，恰好等于直接在 $$\phi$$ 参数化下计算出的 Jeffreys 先验 $$\pi_J^{(\phi)}(\phi) \propto \vert\det I_\phi(\phi)\vert^{1/2}$$。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

我们先证一维情况（多维仅需把导数换成矩阵转置乘积）：

1.  <strong>计算新参数 $$\phi$$ 的 Fisher 信息</strong>：记对数似然 $$\tilde{\ell}(\phi) = \log p(X \mid \theta=h(\phi))$$。利用链式法则求一阶导：

    $$
    \frac{\partial \tilde{\ell}(\phi)}{\partial \phi} = \frac{\partial \log p(X \mid \theta)}{\partial \theta}\,\frac{d\theta}{d\phi}.
    $$

    利用 Fisher 信息等于得分函数（score function）的方差（二阶矩）：

    $$
    I_\phi(\phi) = \mathbb{E}\!\left[\left(\frac{\partial \tilde{\ell}(\phi)}{\partial \phi}\right)^2\right] = \left(\frac{d\theta}{d\phi}\right)^2 \mathbb{E}\!\left[\left(\frac{\partial \log p(X\mid\theta)}{\partial \theta}\right)^2\right] = I_\theta(\theta)\left(\frac{d\theta}{d\phi}\right)^2.
    $$

    两边开平方根（注意 $$I_\theta(\theta) \ge 0$$），得

    $$
    \sqrt{I_\phi(\phi)} = \sqrt{I_\theta(\theta)}\left\vert\frac{d\theta}{d\phi}\right\vert.
    $$

2.  <strong>对比密度换元公式</strong>：把 $$\pi_J^{(\theta)}(\theta) \propto \sqrt{I_\theta(\theta)}$$ 通过换元公式变换到 $$\phi$$ 上：

    $$
    \pi_{\text{induced}}(\phi) = \pi_J^{(\theta)}\!\big(h(\phi)\big)\left\vert\frac{d\theta}{d\phi}\right\vert \propto \sqrt{I_\theta(\theta)}\left\vert\frac{d\theta}{d\phi}\right\vert = \sqrt{I_\phi(\phi)} \propto \pi_J^{(\phi)}(\phi).
    $$

    多维情形下完全平行：$$\nabla_\phi \tilde{\ell} = J^\top \nabla_\theta \ell \implies I_\phi(\phi) = J^\top I_\theta(\theta) J \implies \vert\det I_\phi(\phi)\vert^{1/2} = \vert\det I_\theta(\theta)\vert^{1/2}\,\vert\det J\vert$$，与多维密度换元雅可比因子 $$\vert\det J\vert$$ 精准匹配！ $$\blacksquare$$

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　P14 例题：二项分布 $$X \sim \mathrm{Binomial}(n,\theta)$$ 的 Jeffreys 先验</h4>

设单次观测 $$X \sim \mathrm{Binomial}(n, \theta)$$，其中成功概率参数 $$\theta \in (0,1)$$ 未知。请计算 Fisher 信息 $$I(\theta)$$ 并求出相应的 Jeffreys 先验 $$\pi_J(\theta)$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出对数似然函数并对 $$\theta$$ 求一阶、二阶导数**

二项分布的概率质量函数为 $$p(x\mid\theta) = \binom{n}{x}\theta^x(1-\theta)^{n-x}$$，取对数得

$$
\log p(x\mid\theta) = \log\binom{n}{x} + x\log\theta + (n-x)\log(1-\theta).
$$

对 $$\theta$$ 连续求两次偏导：

$$
\frac{\partial \log p(x\mid\theta)}{\partial\theta} = \frac{x}{\theta} - \frac{n-x}{1-\theta}, \qquad
  \frac{\partial^2 \log p(x\mid\theta)}{\partial\theta^2} = -\frac{x}{\theta^2} - \frac{n-x}{(1-\theta)^2}.
$$

**Step 2：求负期望得到 Fisher 信息 $$I(\theta)$$**

因为 $$X \sim \mathrm{Binomial}(n,\theta)$$，有 $$\mathbb{E}_\theta[X] = n\theta$$ 与 $$\mathbb{E}_\theta[n-X] = n(1-\theta)$$，代入得

$$
\begin{aligned}
  I(\theta) &= -\mathbb{E}_\theta\!\left[\frac{\partial^2 \log p(X\mid\theta)}{\partial\theta^2}\right] \\
  &= \frac{\mathbb{E}_\theta[X]}{\theta^2} + \frac{\mathbb{E}_\theta[n-X]}{(1-\theta)^2} \\
  &= \frac{n\theta}{\theta^2} + \frac{n(1-\theta)}{(1-\theta)^2} \\
  &= \frac{n}{\theta} + \frac{n}{1-\theta} \\
  &= \frac{n}{\theta(1-\theta)}.
\end{aligned}
$$

**Step 3：开平方根并识别归一化分布**

由于 $$n$$ 是与 $$\theta$$ 无关的已知常数，[Jeffreys 先验](/statistics/ch06-03.html#c89)为

$$
\pi_J(\theta) \propto \sqrt{I(\theta)} = \sqrt{\frac{n}{\theta(1-\theta)}} \propto \theta^{-1/2}(1-\theta)^{-1/2} = \theta^{1/2-1}(1-\theta)^{1/2-1}, \qquad 0 < \theta < 1.
$$

识别核函数可知，它正好是一个<strong>正规（proper）的 $$\mathrm{Beta}\!\left(\frac{1}{2}, \frac{1}{2}\right)$$ 分布</strong>（密度函数为 $$\frac{1}{\pi\sqrt{\theta(1-\theta)}}$$，也称反正弦分布）。即使把原问题换用赔率比（odds）$$\psi = \frac{\theta}{1-\theta}$$ 或对数赔率（logit）$$\eta = \log\frac{\theta}{1-\theta}$$ 来参数化，用 Jeffreys 规则算出的先验诱导回 $$\theta$$ 上依然是这个 $$\mathrm{Beta}(1/2,1/2)$$！

</details>

<h3 id="L6-15" markdown="span">P15–18　Jeffreys 先验的多维局限与参考先验（P18 Bonus） <small class="priority key">重点</small></h3>

11 月 23 日课上，老师问，若关心正态均值 $$\mu$$，而 $$\sigma$$ 只是干扰参数，能否直接对两者一起用 Jeffreys 规则？先算出联合先验，再看它对均值区间的影响。

尽管 Jeffreys 先验在一维参数情形下几乎无懈可击，但当参数 $$\theta$$ 变成二维或高维向量时，事情开始变得棘手。下面通过正态双参数模型（P15，引用 Robert 与 Michael Jordan 讲义）严格推导其 Fisher 信息矩阵与联合 Jeffreys 先验，并剖析它在多维情形下的局限性。

<div class="example" markdown="1">

<h4 markdown="span">例题　P15 例题：正态双参数模型的 Fisher 信息矩阵与联合 Jeffreys 先验</h4>

设单次观测 $$X \sim N(\mu, \sigma^2)$$，未知二维参数取为 $$\theta = (\mu, \sigma^2)$$（也可与另一种参数化 $$\tilde{\theta} = (\mu, \sigma)$$ 对照）。请严格计算 Fisher 信息矩阵 $$I(\theta)$$ 与联合 Jeffreys 先验 $$\pi_J(\theta)$$，并说明它在多维参数下的局限性。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：在 $$\theta = (\mu, v)$$ 参数化下（记 $$v = \sigma^2 > 0$$）计算二阶偏导**

单次正态样本的对数似然函数为

$$
\ell(\mu, v) = \log p(x\mid\mu,v) = -\frac{1}{2}\log(2\pi) - \frac{1}{2}\log v - \frac{(x-\mu)^2}{2v}.
$$

分别对 $$\mu$$ 和 $$v$$ 求一阶偏导：

$$
\frac{\partial\ell}{\partial\mu} = \frac{x-\mu}{v}, \qquad \frac{\partial\ell}{\partial v} = -\frac{1}{2v} + \frac{(x-\mu)^2}{2v^2}.
$$

继续求全部二阶偏导：

$$
\frac{\partial^2\ell}{\partial\mu^2} = -\frac{1}{v}, \qquad
  \frac{\partial^2\ell}{\partial\mu\,\partial v} = -\frac{x-\mu}{v^2}, \qquad
  \frac{\partial^2\ell}{\partial v^2} = \frac{1}{2v^2} - \frac{(x-\mu)^2}{v^3}.
$$

**Step 2：取负期望得到 $$I(\mu, \sigma^2)$$ 与 $$\pi_J(\mu, \sigma^2)$$**

在真值 $$(\mu, v=\sigma^2)$$ 下，利用 $$\mathbb{E}[X-\mu] = 0$$ 与 $$\mathbb{E}[(X-\mu)^2] = v = \sigma^2$$：

-   $$I_{11} = -\mathbb{E}\!\left[-\frac{1}{v}\right] = \frac{1}{v} = \frac{1}{\sigma^2}$$；
-   $$I_{12} = I_{21} = -\mathbb{E}\!\left[-\frac{X-\mu}{v^2}\right] = 0$$；
-   $$I_{22} = -\mathbb{E}\!\left[\frac{1}{2v^2} - \frac{(X-\mu)^2}{v^3}\right] = -\frac{1}{2v^2} + \frac{v}{v^3} = \frac{1}{2v^2} = \frac{1}{2\sigma^4}$$。

因此正确的 Fisher 信息矩阵与联合 [Jeffreys 先验](/statistics/ch06-03.html#c89)为：

$$
I(\mu,\sigma^2) = \begin{pmatrix} \dfrac{1}{\sigma^2} & 0 \\[6pt] 0 & \dfrac{1}{2\sigma^4} \end{pmatrix}
  \implies \pi_J(\mu,\sigma^2) \propto \vert\det I(\mu,\sigma^2)\vert^{1/2} = \sqrt{\frac{1}{2\sigma^6}} \propto \frac{1}{\sigma^3} = \frac{1}{(\sigma^2)^{3/2}}.
$$

**Step 3：顺带核对 $$\tilde{\theta} = (\mu, \sigma)$$ 参数化下的结果（验证变换不变性）**

如果把参数写成 $$(\mu, \sigma)$$，同理对 $$\sigma$$ 求导：$$\frac{\partial\ell}{\partial\sigma} = -\frac{1}{\sigma} + \frac{(x-\mu)^2}{\sigma^3}$$，$$\frac{\partial^2\ell}{\partial\sigma^2} = \frac{1}{\sigma^2} - \frac{3(x-\mu)^2}{\sigma^4}$$，取负期望得 $$I_{22}^{(\sigma)} = -\frac{1}{\sigma^2} + \frac{3\sigma^2}{\sigma^4} = \frac{2}{\sigma^2}$$，于是

$$
I(\mu,\sigma) = \begin{pmatrix} \dfrac{1}{\sigma^2} & 0 \\[6pt] 0 & \dfrac{2}{\sigma^2} \end{pmatrix}
  \implies \pi_J(\mu,\sigma) \propto \frac{\sqrt{2}}{\sigma^2} \propto \frac{1}{\sigma^2}.
$$

验证换元公式：$$\pi_J(\mu,\sigma)\,d\mu\,d\sigma \propto \frac{1}{\sigma^2}\cdot \frac{d(\sigma^2)}{2\sigma}\,d\mu \propto \frac{1}{\sigma^3}\,d\mu\,d(\sigma^2)$$，两者完全自洽！

由此得到的联合先验对换元是一致的。但<strong>更换参数的写法</strong>和<strong>改变要推断的对象</strong>是两个问题。若只关心 $$\mu$$，还要把 $$\sigma$$ 积分掉。若 $$\sigma$$ 已知，对 $$\mu$$ 单独用 Jeffreys 规则得到常数密度。若 $$\sigma$$ 未知，直接把联合先验 $$1/\sigma^2$$ 对 $$\sigma$$ 积分，得到的却是发散积分。

这也解释了为什么不能随意删去干扰参数。先用联合模型求出正规后验，再取边缘分布，是合法的。但对非正规先验先做形式上的边缘化，再用简化模型推断，可能得到不同答案。这类现象称为<strong>边际化悖论（marginalization paradox）</strong>。另一个风险是当干扰参数个数随样本量增长时，联合 Jeffreys 先验还可能导致不相合的估计（Neyman–Scott 问题）。

参考先验先指定关心的参数，再看样本能为这个参数提供多少信息。

</details>

<div id="c91" class="definition" markdown="1">

<h4 markdown="span">定义　Reference Priors（参考先验，P16–P17）</h4>

设 $$T$$ 是样本的充分统计量，$$\pi$$ 为正规先验。用 KL 散度衡量观察 $$T=t$$ 后，后验和先验相差多少，再对所有可能的 $$t$$ 取平均。参考先验以<strong>最大化期望信息增益</strong>为准则。用课件的简写，

$$
\pi^*(\theta) = \operatorname*{arg\,max}_{\pi(\theta)} I(\theta; T),
$$

其中 $$I(\theta; T)$$ 是后验分布 $$p(\theta\mid t)$$ 与先验 $$\pi(\theta)$$ 之间的期望 <strong>Kullback–Leibler (KL) divergence</strong>（即信息论中的<strong>互信息 mutual information</strong>）：

$$
I(\theta; T) = \mathbb{E}_T\big[\operatorname{KL}\big(p(\theta\mid T)\,\Vert \,\pi(\theta)\big)\big] = \int p(t)\left(\int p(\theta\mid t)\log\frac{p(\theta\mid t)}{\pi(\theta)}\,d\theta\right)dt,
$$

其中边缘密度为 $$p(t) = \int p(t\mid\theta)\pi(\theta)\,d\theta$$。等价地，利用联合密度 $$p(\theta,t) = p(t)p(\theta\mid t) = \pi(\theta)p(t\mid\theta)$$，也可写作 $$I(\theta; T) = \iint \pi(\theta)\,p(t\mid\theta)\log\frac{p(\theta\mid t)}{\pi(\theta)}\,dt\,d\theta$$（若改用 Hellinger 距离也可构造类似准则）。 严格构造时要考察重复抽样次数趋于无穷时的信息增益。P18 用的正是这一渐近准则，不能将有限样本互信息的最大化直接等同于 Jeffreys 规则。

</div>

<div id="c92" class="definition" markdown="1">

<h4 markdown="span">定义　【新增】有干扰参数时，怎样分步求参考先验？</h4>

11 月 23 日课上，老师把两个参数分成目标参数 $$\theta_1$$ 与干扰参数 $$\theta_2$$。在正则模型中，设 Fisher 信息矩阵 $$I=(I_{ij})$$ 正定。

1.  <strong>固定目标参数。</strong>把 $$\theta_1$$ 当成已知常数，对剩下的一维模型用 Jeffreys 规则，得 $$\pi_R(\theta_2\mid\theta_1)\propto\sqrt{I_{22}}$$。

2.  <strong>计算目标参数的有效信息。</strong>未知的 $$\theta_2$$ 也要估计，所以用

    $$
    I_{1\mid2}=\frac{1}{(I^{-1})_{11}}
     =\frac{\det I}{I_{22}}=I_{11}-\frac{I_{12}^2}{I_{22}}.
    $$

    最后一步来自二阶矩阵求逆。对 $$\sqrt{I_{1\mid2}}$$ 先取对数，按第一步的条件先验求平均，再取指数，

    $$
    \pi_R(\theta_1)\propto\exp\!\left\{\int\log\sqrt{I_{1\mid2}}\,
                 \pi_R(\theta_2\mid\theta_1)\,d\theta_2\right\}.
    $$

3.  <strong>相乘。</strong>联合参考先验为 $$\pi_R(\theta_1)\pi_R(\theta_2\mid\theta_1)$$。若条件先验非正规，先限制到紧矩形上并归一化，随后扩大矩形，取密度比的极限。

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　正态均值的参考先验与区间覆盖率</h4>

设 $$X_1,\dots,X_n\overset{\mathrm{i.i.d.}}{\sim} N(\mu,\sigma^2)$$，$$n\ge2$$，$$S^2=\sum_i(X_i-\bar X)^2/(n-1)>0$$。以 $$\mu$$ 为目标、$$\sigma$$ 为干扰参数，求参考先验，并和联合 Jeffreys 先验比较。两种先验得到的均值等尾区间有什么不同？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步，固定 $$\mu$$，求 $$\sigma$$ 的条件先验。**

将前面单个观测的信息乘上 $$n$$，得到 $$I_{\mu\mu}=n/\sigma^2$$，$$I_{\sigma\sigma}=2n/\sigma^2$$，$$I_{\mu\sigma}=0$$。因此 $$\pi_R(\sigma\mid\mu)\propto\sqrt{2n}/\sigma\propto1/\sigma$$。

**第二步，确定 $$\mu$$ 的先验。**

在 $$a\le\sigma\le b$$ 上取 $$0<a<b$$，条件密度为 $$1/[\sigma\log(b/a)]$$。由于交叉项为零，$$I_{\mu\mid\sigma}=n/\sigma^2$$。代入上面的对数平均，

$$
\int_a^b\log\frac{\sqrt n}{\sigma}\,\frac{d\sigma}{\sigma\log(b/a)}
 =\frac12\log n-\frac{\log a+\log b}{2}.
$$

它与 $$\mu$$ 无关，所以 $$\pi_R(\mu)\propto1$$。关键在于整个平均值与 $$\mu$$ 无关，仅有 $$I_{\mu\sigma}=0$$ 还不够。

**第三步，相乘并核对参数化。**

在同一组参数 $$(\mu,\sigma)$$ 下，

$$
\boxed{\pi_R(\mu,\sigma)\propto1/\sigma},\qquad
  \boxed{\pi_J(\mu,\sigma)\propto1/\sigma^2}.
$$

前者也称独立 [Jeffreys 先验](/statistics/ch06-03.html#c89)。若改用 $$v=\sigma^2$$，乘以 $$\vert d\sigma/dv\vert=1/(2\sqrt v)$$ 后，两者分别正比于 $$1/v$$ 和 $$v^{-3/2}$$。

**第四步，积分消去 $$\sigma$$，看清自由度之差。**

将两个先验统一写作 $$\pi(\mu,\sigma)\propto\sigma^{-k}$$，其中 $$k=1,2$$。设 $$A(\mu)=(n-1)S^2+n(\mu-\bar X)^2$$。似然乘先验后，令 $$u=A(\mu)/(2\sigma^2)$$，

$$
\begin{aligned}
 p_k(\mu\mid X)&\propto\int_0^\infty\sigma^{-(n+k)}
                 \exp\{-A(\mu)/(2\sigma^2)\}\,d\sigma\\
 &\propto A(\mu)^{-(n+k-1)/2}
 \propto\left[1+\frac{n(\mu-\bar X)^2}{(n-1)S^2}\right]^{-(n+k-1)/2}.
 \end{aligned}
$$

与 $$t_\nu$$ 密度核 $$(1+z^2/\nu)^{-(\nu+1)/2}$$ 对照，可读出 $$\nu=n+k-2$$，于是

$$
k=1:\ \left.\frac{\mu-\bar X}{S/\sqrt n}\right\vert X\sim t_{n-1},
 \qquad
 k=2:\ \left.\frac{\mu-\bar X}{S\sqrt{n-1}/n}\right\vert X\sim t_n .
$$

</details>

<div class="supp" markdown="1">

**直觉　同是 $$95\%$$ 可信区间，重复抽样时能覆盖多少次？**

记 $$t_{\nu,q}$$ 为左侧累积概率为 $$q$$ 的分位数。取 $$n=5$$。第一种区间为 $$\bar X\pm t_{4,0.975}S/\sqrt5$$。固定真值重复抽样时，$$(\bar X-\mu)/(S/\sqrt5)\sim t_4$$，所以覆盖率恰为 $$95\%$$。

第二种区间为 $$\bar X\pm t_{5,0.975}\,2S/5$$。用同一个抽样枢轴量衡量，覆盖率为

$$
P\!\left(\vert t_4\vert\le t_{5,0.975}\sqrt{4/5}\right)
 \approx P(\vert t_4\vert\le 2.299)\approx 91.7\%.
$$

两种区间各自在自己的后验下都有 $$95\%$$ 的概率。后者的尺度和临界值都更小，所以重复抽样的覆盖率偏低。

</div>

**对照例子，均匀分布的上端点。**

设 $$X_i\overset{\mathrm{i.i.d.}}{\sim} U(0,\theta)$$，$$n>1$$，记样本最大值为 $$M=X_{(n)}>0$$。用平坦先验 $$\pi(\theta)\propto1$$ 算出的等尾可信区间，是否也有 $$1-\alpha$$ 的频率覆盖率？

<strong>固定样本，求后验概率。</strong>每个观测的密度都含有 $$1/\theta$$，且 $$\theta$$ 必须至少为 $$M$$，所以后验密度正比于 $$\theta^{-n}\mathbf{1}\{\theta\ge M\}$$。对 $$t\ge M$$，

$$
P(\theta>t\mid X)=
 \frac{\int_t^\infty v^{-n}\,dv}{\int_M^\infty v^{-n}\,dv}
 =\left(\frac Mt\right)^{n-1}.
$$

令这个右尾概率分别等于 $$1-\alpha/2$$ 和 $$\alpha/2$$，得到等尾可信区间

$$
\left[\frac M{(1-\alpha/2)^{1/(n-1)}},\ \frac M{(\alpha/2)^{1/(n-1)}}\right].
$$

<strong>固定参数，求抽样概率。</strong>最大值不超过 $$u\theta$$ 等价于所有样本都不超过它。由独立性，

$$
P_\theta(M/\theta\le u)=\prod_{i=1}^n P_\theta(X_i\le u\theta)=u^n,\qquad 0\le u\le1 .
$$

于是 $$(M/\theta)^n\sim U(0,1)$$。把 $$\alpha/2\le(M/\theta)^n\le1-\alpha/2$$ 反解为关于 $$\theta$$ 的不等式，得到精确置信区间

$$
\left[\frac M{(1-\alpha/2)^{1/n}},\ \frac M{(\alpha/2)^{1/n}}\right].
$$

把第一个区间代回抽样分布，实际覆盖率为 $$(1-\alpha/2)^{n/(n-1)}-(\alpha/2)^{n/(n-1)}$$，通常不等于 $$1-\alpha$$。若只取单侧上界，前两种算法分别给出 $$M/\alpha^{1/(n-1)}$$ 与 $$M/\alpha^{1/n}$$。

为什么两个指数差了 $$1$$？平坦先验下把 $$\theta^{-n}$$ 积分得到的幂次是 $$1-n$$。若换成前面尺度参数的先验 $$1/\theta$$，后验核就多了一个 $$1/\theta$$，右尾概率变为 $$(M/t)^n$$，两种区间的端点就相同了。

<p class="review crimson" markdown="span"><strong>需会证明</strong> 11 月 23 日课上，老师要求自证一维正则模型中参考先验与 Jeffreys 先验等价。这是 P18 和 HW11 Q7（Bonus）的证明题。</p>

<div id="c93" class="theorem" markdown="1">

<h4 markdown="span">结论　P18 Bonus Problem：一维情形下 Reference Prior 等价于 Jeffreys 先验</h4>

设参数 $$\theta \in \Theta \subset \mathbb{R}$$ 为一维标量（假设 $$\Theta$$ 为紧集且正则条件成立），$$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} p(x\mid\theta)$$，充分统计量（或样本）记作 $$T_n$$，单样本 Fisher 信息为 $$I_1(\theta) > 0$$。随着样本量 $$n \to \infty$$，最大化互信息 $$I(\theta; T_n)$$ 的渐近参考先验恰好就是一维 Jeffreys 先验：

$$
\pi^*(\theta) \propto \sqrt{I_1(\theta)}.
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

要证的是渐近最优性。先用后验的正态近似求互信息中的主项，再把所有依赖先验的项写成一个 KL 散度。

**第一步，按联合分布展开互信息。**

利用联合分布 $$p(\theta, t) = p(t)p(\theta\mid t) = \pi(\theta)p(t\mid\theta)$$，把互信息拆开：

$$
\begin{align*}
  I(\theta; T_n)
  &= \iint p(t)p(\theta\mid t)\log\frac{p(\theta\mid t)}{\pi(\theta)}\,d\theta\,dt \\
  &= \int \pi(\theta)\left[\int p(t\mid\theta)\log p(\theta\mid t)\,dt\right]d\theta - \int \pi(\theta)\log\pi(\theta)\,d\theta.
\end{align*}
$$

**第二步，由后验正态近似计算平均对数密度。**

这里使用允许对数密度取期望和余项积分的正则条件。对内点真值 $$\theta$$，用 $$N(\hat\theta_n,[nI_1(\theta)]^{-1})$$ 近似后验，在真值处取对数得到

$$
\log p(\theta\mid T_n)=\frac12\log\frac{nI_1(\theta)}{2\pi}
  -\frac12 nI_1(\theta)(\hat\theta_n-\theta)^2+o_{P_\theta}(1).
$$

标准化 MLE 渐近服从 $$N(0,1)$$。在上述可积条件下，其平方的期望趋于 $$1$$，余项的期望趋于零，于是

$$
\int p(t\mid\theta)\log p(\theta\mid t)\,dt
  =\frac12\log\frac{n}{2\pi e}+\log\sqrt{I_1(\theta)}+o(1).
$$

式中的 $$e$$ 来自二次项的期望 $$-1/2$$。只用 $$\hat\theta_n\xrightarrow{P}\theta$$ 就略去这个二次项会漏掉该常数。

**第三步，利用 KL 散度的非负性求最大值。**

把上式代回 $$I(\theta; T_n)$$，注意到 $$\int \pi(\theta)\,d\theta = 1$$ 且定义归一化 Jeffreys 密度 $$\pi_J(\theta) = \frac{\sqrt{I_1(\theta)}}{C}$$（其中 $$C = \int_\Theta \sqrt{I_1(\tilde{\theta})}\,d\tilde{\theta}$$）：

$$
\begin{align*}
  I(\theta; T_n)
  &= \frac{1}{2}\log\frac{n}{2\pi e} + \int \pi(\theta)\log\frac{\sqrt{I_1(\theta)}}{\pi(\theta)}\,d\theta + o(1) \\
  &= \frac{1}{2}\log\frac{n}{2\pi e} + \log C - \int \pi(\theta)\log\frac{\pi(\theta)}{\pi_J(\theta)}\,d\theta + o(1) \\
  &= \text{const}(n, C) - \operatorname{KL}\big(\pi \,\Vert \, \pi_J\big) + o(1).
\end{align*}
$$

根据 KL 散度的非负性（Gibbs 不等式：$$\operatorname{KL}(\pi\,\Vert \,\pi_J) \ge 0$$，且当且仅当 $$\pi = \pi_J$$ 几乎处处成立时取等号），只有选择

$$
\pi^*(\theta) = \pi_J(\theta) \propto \sqrt{I_1(\theta)},
$$

才能使互信息展开式中依赖先验的主项达到最大。对非紧参数空间，先在紧集上归一化，再取密度比的极限，得到同一比例形式。 $$\blacksquare$$

</details>

## 6.4 共轭先验与后验推导

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=20) · [本讲导学](/statistics/ch06-01.html) · [速查与勘误](/statistics/ch06-08.html) · [精选作业](/statistics/ch06-09.html)</p>

<p id="L6-m3" class="stats-module" markdown="span">模块 3　·　P19–23　·　Conjugate Priors, Normal–Normal &amp; Two-Sample Binomial</p>

在没有高性能计算机的时代，怎么让复杂的后验积分算得又快又准？统计学家想出了一个极聪明的设计：<strong>让先验分布和似然函数“长得像亲戚”</strong>，使得两者相乘后的后验依然落在同一个分布族里！本模块对应第 19 至 23 页（P19–P23）。

<h3 id="L6-19" markdown="span">P19　Conjugate Prior（共轭先验）的定义与高频共轭族速查 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW11 Q1](/statistics/ch06-09.html#hw11q1)(b) 的 Poisson–Gamma 是正式题。按率参数记法，单次观测 $$x$$ 后的形状和率为 $$\alpha+x$$ 与 $$\beta+1$$。还要求贝叶斯风险。</p>

<div id="c94" class="definition" markdown="1">

<h4 markdown="span">定义　共轭先验族（Conjugate Family / Conjugate Prior，P19）</h4>

设 $$\mathcal{F}$$ 表示样本数据分布（pdf 或 pmf）所构成的分布族。对于先验分布族 $$\mathcal{T}$$，如果每当先验分布 $$p(\theta) \in \mathcal{T}$$ 时，经过样本 $$x \sim f(\cdot\mid\theta) \in \mathcal{F}$$ 更新得到的<strong>后验分布 $$p(\theta\mid x)$$ 也必定属于 $$\mathcal{T}$$</strong>，则称 $$\mathcal{T}$$ 是似然族 $$\mathcal{F}$$ 的一个<strong>共轭先验族（conjugate family）</strong>。

</div>

<p class="review teal" markdown="span"><strong>复习范围</strong> 课堂推过 Beta–Bernoulli 和正态共轭，Poisson–Gamma 由 [HW11 Q1](/statistics/ch06-09.html#hw11q1)(b) 直接考查，三组均为重点。表中指数分布与 Gamma 先验的更新为非重点。</p>

| 似然模型 $$X_1,\dots,X_n \mid \theta$$ | 共轭先验 $$\theta$$ | 后验分布 $$\theta \mid X_1,\dots,X_n$$ |
| :--- | :--- | :--- |
| $$\mathrm{Bernoulli}(\theta)$$ 或 $$\mathrm{Binomial}(m,\theta)$$ | $$\mathrm{Beta}(\alpha,\beta)$$ | $$\mathrm{Beta}\!\left(\alpha + \sum X_i,\;\; \beta + N - \sum X_i\right)$$（$$N$$ 为总试验次数） |
| $$N(\mu, \sigma^2)$$（$$\sigma^2$$ 已知） | $$\mu \sim N(m, \tau^2)$$ | $$N\!\left(\mu_{\text{post}},\; v_{\text{post}}\right)$$，其中 $$v_{\text{post}} = \big(\frac{n}{\sigma^2}+\frac{1}{\tau^2}\big)^{-1}$$，$$\mu_{\text{post}} = v_{\text{post}}\big(\frac{n}{\sigma^2}\bar{X}+\frac{1}{\tau^2}m\big)$$ |
| $$\mathrm{Poisson}(\lambda)$$ | $$\lambda \sim \mathrm{Gamma}(\alpha,\beta)$$（率参数 $$\beta$$） | $$\mathrm{Gamma}\!\left(\alpha + \sum X_i,\;\; \beta + n\right)$$ |
| $$\mathrm{Exponential}(\lambda)$$（均值 $$1/\lambda$$） | $$\lambda \sim \mathrm{Gamma}(\alpha,\beta)$$（率参数 $$\beta$$） | $$\mathrm{Gamma}\!\left(\alpha + n,\;\; \beta + \sum X_i\right)$$ |

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 1 题　三种共轭模型的 Bayes 风险](/statistics/ch06-09.html#hw11q1)</p>

<h3 id="L6-20" markdown="span">P20–21　Example 8：正态–正态共轭模型与精度加权律 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW10 Q5](/statistics/ch07-08.html#hw10q5)、[HW11 Q1](/statistics/ch06-09.html#hw11q1)(c) 先求正态共轭的后验均值及方差，再求平方损失下的风险。注意单次观测与 $$n$$ 次观测的精度不同。</p>

<strong>课堂计算</strong> 已知观测方差时，由正态先验求正态后验，比较数据与先验的精度权重。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 8（正态分布均值共轭后验，P20–21）</h4>

设 $$X_1, \dots, X_n \mid \mu \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中方差 $$\sigma^2 > 0$$ 已知，未知均值 $$\mu \in \mathbb{R}$$ 被赋予正态先验 $$\mu \sim N(m, \tau^2)$$（$$m \in \mathbb{R}, \tau^2 > 0$$ 已知）。请证明 $$\mu$$ 的后验分布仍然是正态分布，并写出后验均值 $$\mathbb{E}(\mu \mid X)$$ 与后验方差 $$\operatorname{Var}(\mu \mid X)$$，同时讨论当 $$\tau^2 \to \infty$$ 或先验信息极强时后验均值的表现。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出似然与先验乘积的指数核（配方法准备）**

只保留包含 $$\mu$$ 的因子，先验与似然分别正比于：

$$
\begin{align*}
  p(\mu) &\propto \exp\!\left(-\frac{(\mu - m)^2}{2\tau^2}\right), \\
  L(\mu) &= \prod_{i=1}^n \frac{1}{\sqrt{2\pi}\sigma}\exp\!\left(-\frac{(X_i-\mu)^2}{2\sigma^2}\right) \propto \exp\!\left(-\frac{\sum_{i=1}^n (X_i - \mu)^2}{2\sigma^2}\right).
\end{align*}
$$

利用方差拆项恒等式 $$\sum_{i=1}^n (X_i - \mu)^2 = \sum_{i=1}^n (X_i - \bar{X})^2 + n(\bar{X} - \mu)^2$$，其中 $$\sum_{i=1}^n (X_i - \bar{X})^2$$ 完全不依赖 $$\mu$$，可以安全地扔进归一化常数里！于是：

$$
L(\mu) \propto \exp\!\left(-\frac{n(\mu - \bar{X})^2}{2\sigma^2}\right) = \exp\!\left(-\frac{(\mu - \bar{X})^2}{2(\sigma^2/n)}\right).
$$

**Step 2：合并指数中的二次项与一次项，完成配方（Completing the Square）**

把 $$L(\mu)$$ 与 $$p(\mu)$$ 相乘，后验密度满足

$$
p(\mu \mid X) \propto \exp\!\left(-\frac{1}{2}\left[\frac{(\mu - \bar{X})^2}{\sigma^2/n} + \frac{(\mu - m)^2}{\tau^2}\right]\right).
$$

把中括号里关于 $$\mu$$ 的二次多项式展开（所有不含 $$\mu$$ 的常数项记作 $$\text{const}$$，吸收进前置常数里）：

$$
\begin{align*}
  \frac{(\mu - \bar{X})^2}{\sigma^2/n} + \frac{(\mu - m)^2}{\tau^2}
  &= \left(\frac{n}{\sigma^2} + \frac{1}{\tau^2}\right)\mu^2 - 2\left(\frac{n\bar{X}}{\sigma^2} + \frac{m}{\tau^2}\right)\mu + \text{const} \\
  &= A\left(\mu^2 - 2\frac{B}{A}\mu\right) + \text{const} = A\left(\mu - \frac{B}{A}\right)^2 + \text{const}',
\end{align*}
$$

其中

$$
A = \frac{n}{\sigma^2} + \frac{1}{\tau^2} = \frac{\tau^2 + \sigma^2/n}{(\sigma^2/n)\tau^2}, \qquad
  B = \frac{n\bar{X}}{\sigma^2} + \frac{m}{\tau^2} = \frac{\bar{X}}{\sigma^2/n} + \frac{m}{\tau^2}.
$$

**Step 3：直接读出后验均值与后验方差**

对照标准正态核 $$\exp\!\left(-\frac{1}{2}\cdot\frac{(\mu - \mu_{\text{post}})^2}{v_{\text{post}}}\right)$$，立刻得到：

-   <strong>后验方差</strong>：

    $$
    v_{\text{post}} = \operatorname{Var}(\mu \mid X) = \frac{1}{A} = \frac{1}{\frac{1}{\sigma^2/n} + \frac{1}{\tau^2}} = \frac{\sigma^2\tau^2 / n}{\tau^2 + \sigma^2/n} = \frac{\sigma^2\tau^2}{n\tau^2 + \sigma^2}.
    $$

-   <strong>后验均值</strong>：

    $$
    \mu_{\text{post}} = \mathbb{E}(\mu \mid X) = \frac{B}{A} = \frac{\frac{1}{\sigma^2/n}\bar{X} + \frac{1}{\tau^2}m}{\frac{1}{\sigma^2/n} + \frac{1}{\tau^2}} = \frac{\tau^2}{\tau^2 + \sigma^2/n}\,\bar{X} + \frac{\sigma^2/n}{\tau^2 + \sigma^2/n}\,m.
    $$

因此 $$\mu \mid X \sim N(\mu_{\text{post}}, v_{\text{post}})$$，这严格证明了<strong>正态分布族是其自身的[共轭先验族](/statistics/ch06-04.html#c94)</strong>！

**Step 4：分析极端情形下的权重演化**

-   当先验方差 $$\tau^2 \to \infty$$（先验越来越模糊/平坦，等价于精度 $$1/\tau^2 \to 0$$）时，$$\frac{\tau^2}{\tau^2 + \sigma^2/n} \to 1$$，后验均值 $$\mathbb{E}(\mu\mid X) \to \bar{X}$$，完全听从样本信息；
-   同理，当样本量 $$n \to \infty$$ 时，$$\sigma^2/n \to 0$$，样本权重也趋于 $$1$$，数据最终会“洗掉”先验；
-   反之，若先验非常精准（即先验方差小于样本均值方差：$$\tau^2 < \sigma^2/n$$），则先验均值 $$m$$ 获得比样本均值 $$\bar{X}$$ 更高的权重（超过 $$1/2$$）。注意比较的是<strong>样本均值的方差 $$\sigma^2/n$$</strong> 与<strong>先验方差 $$\tau^2$$</strong>——即使单次观测方差 $$\sigma^2 > \tau^2$$，只要样本量 $$n$$ 足够大使得 $$\sigma^2/n < \tau^2$$，数据依然占主导！

</details>

<div class="supp" markdown="1">

**直觉　记住这个一辈子忘不掉的口诀：“精度直接相加，均值按精度加权！”**

在正态共轭模型里，方差的倒数被称为<strong>精度（precision）</strong>：先验精度 $$\lambda_0 = 1/\tau^2$$，样本均值 $$\bar{X}$$ 的数据精度 $$\lambda_{\text{data}} = n/\sigma^2$$。更新规则简单到只有两句话：

$$
\lambda_{\text{post}} = \lambda_{\text{data}} + \lambda_0, \qquad
  \mu_{\text{post}} = \frac{\lambda_{\text{data}}}{\lambda_{\text{post}}}\bar{X} + \frac{\lambda_0}{\lambda_{\text{post}}}m.
$$

这个“精度相加”律比死记繁琐的分数 $$\frac{\sigma^2\tau^2/n}{\tau^2+\sigma^2/n}$$ 稳妥十倍，考场上 3 秒钟就能心算出来！

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 1 题　三种共轭模型的 Bayes 风险](/statistics/ch06-09.html#hw11q1) [HW10 第 5 题　正态收缩估计的风险](/statistics/ch07-08.html#hw10q5)</p>

<h3 id="L6-22" markdown="span">P22–23　Example 9：双样本二项分布比例差 $$\tau = p_1 - p_2$$ 的后验模拟</h3>

前面两个例子都是单参数。遇到两个未知参数的函数（比如临床试验里对照组和治疗组的生存率差值）时，即使写得出联合后验，算差值分布的解析积分也很头疼——这时，<strong>直接从后验抽样模拟</strong>就显得极其好用。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 9（双样本二项比例差与后验 Monte Carlo 模拟，P22–23）</h4>

在一项临床试验中，对照组有 $$n_1$$ 名患者，其中 $$X_1$$ 人存活；治疗组有 $$n_2$$ 名患者，其中 $$X_2$$ 人存活。两组独立且分别满足 $$X_1 \mid p_1 \sim \mathrm{Binomial}(n_1, p_1)$$ 与 $$X_2 \mid p_2 \sim \mathrm{Binomial}(n_2, p_2)$$。我们想估计疗效差 $$\tau = p_1 - p_2$$。若在正方形参数空间 $$(p_1, p_2) \in [0,1]^2$$ 上赋予独立均匀先验 $$f(p_1, p_2) = 1$$，请推导 $$(p_1, p_2)$$ 的联合后验分布，并说明如何通过随机模拟获得 $$\tau$$ 的后验样本。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出联合似然与先验的乘积，验证后验独立性**

由于两组患者相互独立，在先验 $$f(p_1,p_2) = 1 \cdot \mathbf{1}_{[0,1]^2}(p_1,p_2)$$ 下，联合后验密度满足：

$$
\begin{align*}
  f(p_1, p_2 \mid x_1, x_2)
  &\propto \binom{n_1}{x_1} p_1^{x_1}(1-p_1)^{n_1-x_1} \cdot \binom{n_2}{x_2} p_2^{x_2}(1-p_2)^{n_2-x_2} \cdot 1 \\
  &\propto \Big[p_1^{x_1}(1-p_1)^{n_1-x_1}\Big] \Big[p_2^{x_2}(1-p_2)^{n_2-x_2}\Big].
\end{align*}
$$

由于支撑集 $$[0,1]^2 = [0,1] \times [0,1]$$ 是一个矩形（正方形），且核函数精确分解为只含 $$p_1$$ 的函数与只含 $$p_2$$ 的函数之积，根据二维密度可分离判定法则，$$p_1$$ 与 $$p_2$$ <strong>在后验分布下依然相互独立</strong>：

$$
f(p_1, p_2 \mid x_1, x_2) = f(p_1 \mid x_1)\,f(p_2 \mid x_2),
$$

其中

$$
p_1 \mid x_1 \sim \mathrm{Beta}(x_1 + 1,\; n_1 - x_1 + 1), \qquad
  p_2 \mid x_2 \sim \mathrm{Beta}(x_2 + 1,\; n_2 - x_2 + 1).
$$

**Step 2：通过独立后验模拟获取 $$\tau = p_1 - p_2$$ 的后验分布样本**

直接用积分公式求两个独立 Beta 随机变量之差 $$\tau = p_1 - p_2$$ 的密度非常繁琐，但利用后验独立性做 Monte Carlo 模拟却不费吹灰之力：

1.  独立生成 $$B$$ 个随机样本 $$P_{1,1}, \dots, P_{1,B} \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Beta}(x_1 + 1,\; n_1 - x_1 + 1)$$；
2.  独立生成 $$B$$ 个随机样本 $$P_{2,1}, \dots, P_{2,B} \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Beta}(x_2 + 1,\; n_2 - x_2 + 1)$$；
3.  对每个 $$b = 1, \dots, B$$，计算 $$\tau_b = P_{1,b} - P_{2,b}$$。

那么 $$\{\tau_1, \dots, \tau_B\}$$ 就是来自目标后验分布 $$f(\tau \mid x_1, x_2)$$ 的独立同分布样本！我们可以立刻用样本均值 $$\frac{1}{B}\sum_{b=1}^B \tau_b$$ 估计 $$\mathbb{E}(\tau\mid x_1,x_2)$$，用样本的 $$2.5\%$$ 与 $$97.5\%$$ 分位数作为 $$\tau$$ 的 $$95\%$$ 后验可信区间，甚至直接数出 $$\tau_b < 0$$ 的比例来近似后验概率 $$P(p_2 > p_1 \mid x_1, x_2)$$（治疗组优于对照组的概率）。

</details>

## 6.5 频率覆盖率与贝叶斯覆盖率

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=24) · [本讲导学](/statistics/ch06-01.html) · [速查与勘误](/statistics/ch06-08.html) · [精选作业](/statistics/ch06-09.html)</p>

<p id="L6-m4" class="stats-module" markdown="span">模块 4　·　P24–30　·　Frequentist Coverage of Bayesian Intervals</p>

贝叶斯方法算出来的区间叫 $$1-\alpha$$ 后验区间，频率学派算出来的区间叫 $$1-\alpha$$ 置信区间——两者名字里都有一个 $$1-\alpha$$，难道它们差不多吗？本模块（P24–P30）将用一个极震撼的反例告诉你：<strong>在有限样本下，一个 $$95\%$$ 的贝叶斯后验区间，它的频率覆盖率最低可以跌到 $$0\%$$！</strong>

<h3 id="L6-24" markdown="span">P24–26　后验覆盖率不等于频率覆盖率、贝叶斯的优缺点与大样本趋同</h3>

<p class="review teal" markdown="span"><strong>课堂提醒</strong> 11 月 25 日课上，老师提醒作业和考试要区分两种概率。置信区间看固定参数下重复抽样的覆盖率，可信区间看给定数据后的后验概率。即使端点相同，解释也不同。</p>

（注：P25 再次回顾了频率学派的定义，内容与 P2 基本重合，这里与 P24、P26 合并精讲。）

<div id="c95" class="definition" markdown="1">

<h4 markdown="span">定义　两种“$$1-\alpha$$”在概率空间上的本质区别（P24）</h4>

设 $$C = C(X_1,\dots,X_n)$$ 是由数据决定的一个集合估计量：

-   <strong>贝叶斯后验覆盖（Posterior Coverage）</strong>：条件于当前已经观察到的数据 $$X_1,\dots,X_n$$，对随机参数 $$\theta$$ 求后验概率：

    $$
    P(\theta \in C \mid X_1,\dots,X_n) = 1 - \alpha.
    $$

-   <strong>频率学派覆盖（Frequentist Coverage）</strong>：把真值 $$\theta$$ 固定死，看重复抽样时随机集合 $$C(X)$$ 罩住 $$\theta$$ 的最坏下确界概率：

    $$
    \text{Frequentist Coverage} = \inf_{\theta \in \Theta} P_\theta\big(\theta \in C(X)\big).
    $$

<strong>核心结论</strong>：$$P(\theta \in C \mid X) = 1-\alpha$$ <strong>并不意味着</strong> $$\inf_\theta P_\theta(\theta \in C) = 1-\alpha$$。通常情况下，带有固定先验信息的 $$1-\alpha$$ 贝叶斯区间，其频率意义下的最坏覆盖率会严格低于 $$1-\alpha$$。

</div>

在揭示小样本碰撞之前，下面客观总结贝叶斯方法的<strong>优势、局限以及与频率学派的大样本趋同</strong>（P26）：

1.  <strong>优势</strong>：当确实存在可靠的先验知识（如历史临床数据、物理约束）时，Bayes 定理提供了把先验信息与新数据融合的最自然、最自洽的数学通道；并且贝叶斯推断可以直接说出“参数 $$\theta$$ 落在区间内的概率是 $$95\%$$”这样符合直觉的陈述（而频率置信区间只能说“程序有 $$95\%$$ 的概率盖住固定参数”）。
2.  <strong>局限与大样本趋同（Bernstein–von Mises Theorem 直觉）</strong>：在常规参数模型（parametric models）中，当样本量 $$n \to \infty$$ 时，似然函数携带的信息量以 $$O(n)$$ 增长，彻底压倒先验分布携带的 $$O(1)$$ 信息量，此时贝叶斯后验分布会渐近逼近 $$N(\hat{\theta}_{\mathrm{MLE}}, I_n(\hat{\theta})^{-1})$$，使得<strong>贝叶斯可信区间与频率学派 Wald 置信区间在大样本下几乎重合</strong>；但在有限样本或高维/非参数情形下，二者差异可以非常剧烈。

<h3 id="L6-27" markdown="span">P27–30　核心反例：正态后验区间的频率覆盖率坍塌（含 P28 曲线复现）</h3>

下面我们一步步把 P27–P28 的核心计算推导完整，并用精准数据复现 P28 的覆盖率曲线图。

<div class="example" markdown="1">

<h4 markdown="span">例题　P27–28 例题：单样本正态后验区间的频率覆盖率分析</h4>

设 $$X \mid \theta \sim N(\theta, 1)$$（单次观测 $$n=1$$，方差 $$\sigma^2=1$$ 已知），赋予先验 $$\theta \sim N(0, \tau^2)$$。

1.  求后验分布 $$\theta \mid X=x$$ 及对称的 $$100(1-\alpha)\%$$ 后验区间 $$C(X) = (a(X), b(X))$$（简记为 $$(a,b)$$）；
2.  从频率学派视角（固定真实参数 $$\theta \in \mathbb{R}$$，让 $$X \sim N(\theta, 1)$$ 随机抽样），推导覆盖概率 $$P_\theta\big(\theta \in C(X)\big)$$ 的显式表达式；
3.  取 $$\tau = 1$$、$$\alpha = 0.05$$，分析该曲线随 $$\theta$$ 变化的趋势及其频率置信系数 $$\inf_{\theta\in\mathbb{R}} P_\theta(\theta\in C(X))$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出后验分布与 $$1-\alpha$$ 后验区间 $$C=(a,b)$$**

直接套用 Example 8 的结果（令 $$n=1,\;\sigma^2=1,\;m=0$$），定义收缩因子（shrinkage factor）：

$$
c = \frac{\tau^2}{\tau^2 + 1} = \frac{1}{1 + 1/\tau^2} \in (0, 1).
$$

则后验均值与后验方差分别为 $$\mathbb{E}(\theta\mid x) = c x$$ 与 $$\operatorname{Var}(\theta\mid x) = \frac{1 \cdot \tau^2}{\tau^2 + 1} = c$$，即

$$
\theta \mid X=x \sim N(cx,\; c).
$$

因此，满足 $$P(\theta \in C \mid X=x) = 1-\alpha$$ 的对称等尾后验区间 $$C = (a, b)$$ 的左右端点为：

$$
a(X) = cX - \sqrt{c}\,z_{1-\alpha/2}, \qquad b(X) = cX + \sqrt{c}\,z_{1-\alpha/2}.
$$

**Step 2：切换至频率视角，反解关于标准正态随机变量 $$Z = X - \theta$$ 的不等式**

现在<strong>把 $$\theta$$ 看成固定未知常数</strong>，而 $$X \sim N(\theta, 1)$$ 是随机变量（故 $$Z = X - \theta \sim N(0,1)$$）。把事件 $$\{a(X) < \theta < b(X)\}$$ 改写成关于 $$X$$ 的不等式：

$$
\begin{align*}
  a(X) < \theta < b(X)
  &\iff cX - \sqrt{c}\,z_{1-\alpha/2} < \theta < cX + \sqrt{c}\,z_{1-\alpha/2} \\
  &\iff \theta - \sqrt{c}\,z_{1-\alpha/2} < cX < \theta + \sqrt{c}\,z_{1-\alpha/2} \\
  &\iff \frac{\theta - \sqrt{c}\,z_{1-\alpha/2}}{c} < X < \frac{\theta + \sqrt{c}\,z_{1-\alpha/2}}{c}.
\end{align*}
$$

两边同时减去 $$\theta = \frac{c\theta}{c}$$，立刻凑出标准正态随机变量 $$Z = X - \theta \sim N(0,1)$$：

$$
\frac{\theta(1-c) - z_{1-\alpha/2}\sqrt{c}}{c} < X - \theta < \frac{\theta(1-c) + z_{1-\alpha/2}\sqrt{c}}{c}.
$$

（等价地，也可写成 $$P_\theta(a<\theta<b) = P_\theta(\theta>a) - P_\theta(\theta>b)$$，再化为标准正态 $$Z$$ 的分布函数之差。）由此即得频率覆盖概率函数：

$$
P_\theta(a < \theta < b) = \Phi\!\left(\frac{\theta(1-c) + z_{1-\alpha/2}\sqrt{c}}{c}\right) - \Phi\!\left(\frac{\theta(1-c) - z_{1-\alpha/2}\sqrt{c}}{c}\right).
$$

**Step 3：代入 $$\tau = 1, \alpha = 0.05$$ 进行数值分析与极限考察**

当 $$\tau = 1$$ 时，$$c = \frac{1}{1+1} = \frac{1}{2}$$，$$1-c = \frac{1}{2}$$；且 $$\alpha = 0.05$$ 对应 $$z_{0.975} \approx 1.96$$，故 $$\frac{z_{0.975}\sqrt{c}}{c} = z_{0.975}\sqrt{2} \approx 2.7718$$。此时覆盖概率简化为极其简洁的公式：

$$
P_\theta\big(\theta \in C(X)\big) = \Phi(\theta + 2.7718) - \Phi(\theta - 2.7718).
$$

从这个式子可以立刻看出它的惊人变化：

-   在先验中心 $$\theta = 0$$ 处：$$\Phi(2.7718) - \Phi(-2.7718) \approx 0.9944$$（<strong>高达 $$99.44\%$$</strong>，远超 $$95\%$$！）；

-   数值求解可知在 $$\theta \approx 1.127$$ 处曲线穿过 $$0.95$$ 基准线；

-   到 $$\theta = 2$$ 时跌至 $$78.0\%$$，$$\theta = 3$$ 时仅剩 $$41.0\%$$，$$\theta = 5$$ 时暴跌至 $$1.29\%$$；

-   当 $$\vert\theta\vert \to \infty$$ 时，两个正态分布函数同时趋于 $$1$$（当 $$\theta \to +\infty$$）或同时趋于 $$0$$（当 $$\theta \to -\infty$$），所以它们的差值趋于 $$0$$，即

    $$
    \inf_{\theta \in \mathbb{R}} P_\theta\big(\theta \in C(X)\big) = \lim_{\theta\to\infty} P_\theta\big(\theta \in C(X)\big) = 0.
    $$

    这就是令人震惊的结论：一个后验覆盖率高达 $$95\%$$ 的贝叶斯区间，在频率学派的最坏情形评价下，覆盖率居然直接归零！

下图精确绘制了 P28 的覆盖率曲线（同时叠加了频率学派 $$95\%$$ 置信区间恒定维持的水平基准线）：

![核心反例：正态后验区间的频率覆盖率坍塌（含 P28 曲线复现） · 图 2](fig/lecture-06-02.png){: width="1500" height="696" loading="lazy" decoding="async" }

</details>

<aside class="stats-lab" id="lab-L6-27" data-lab="L6-27" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>后验概率固定，覆盖率为何下降？</h4>

沿用 τ = 1。把真值从先验中心向外移，观察哪些标准正态误差能让区间盖住它。

<div data-experiment hidden>
<div data-control><label>真实参数 θ <output for="control-L6-27"></output><input type="range" id="control-L6-27" min="-50" max="50" step="1" value="0"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

后验为 N(X/2, 1/2)。令 Z = X−θ，重复抽样时 Z 服从标准正态分布。区间覆盖真值等价于 &#124;Z−θ&#124; ≤ 1.96√2。带宽不变，覆盖所需的误差越来越偏向尾部，阴影面积就趋近于零。

[相关知识卡　两种“$$1-\alpha$$”在概率空间上的本质区别（P24）](/statistics/ch06-05.html#c95)

</details>

</aside>

<div class="supp" markdown="1">

**直觉　收缩（Shrinkage）是双刃剑，两大学派其实在回答不同的问题（P29–P30）**

为什么贝叶斯区间会在 $$\theta=0$$ 附近拿到比 $$95\%$$ 还高的覆盖率，而在 $$\theta$$ 很大时直接崩盘？秘密全在<strong>偏差–方差权衡</strong>里：

-   贝叶斯区间的中心是 $$cX = \frac{1}{2}X$$，半宽是 $$z_{0.975}\sqrt{1/2} \approx 1.386$$（比频率区间 $$X \pm 1.96$$ 短了接近 $$30\%$$！）。如果你猜对了先验（真值 $$\theta$$ 确实在 $$0$$ 附近），收缩帮你大幅降低了方差、缩小了区间长度，还能保住超高的覆盖率。
-   但如果真值其实在 $$\theta=5$$，而你的先验硬要把估计值往 $$0$$ 拉一半（中心跑到 $$2.5$$ 附近），那么高达 $$2.5$$ 的系统性偏差会直接把整个短区间拽离真值！

因此，总结起来（P30）：两大学派并不是“谁对谁错”，而是在<strong>回答不同的问题</strong>——你想系统性地把先验知识融合进数据，请用 <strong>Bayesian</strong>；你想构造一个无论真值躲在哪里都能提供最坏情况长期保证的程序，请用 <strong>Frequentist</strong>！

</div>

## 6.6 贝叶斯检验与可信区间

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=28) · [本讲导学](/statistics/ch06-01.html) · [速查与勘误](/statistics/ch06-08.html) · [精选作业](/statistics/ch06-09.html)</p>

<p id="L6-m5" class="stats-module" markdown="span">模块 5　·　P31–36　·　Bayesian Hypothesis Testing &amp; Credible Sets</p>

看完了哲学与哲学碰撞，这一模块回到实战操作：在贝叶斯框架下，拿到后验分布 $$\pi(\theta\mid x)$$ 之后，如何做<strong>假设检验</strong>与<strong>区间估计</strong>？本模块对应第 31 至 36 页（P31–P36）。

<h3 id="L6-31" markdown="span">P31–33　Bayesian Tests：直接比较原假设与备择假设的后验概率</h3>

在 Lecture 4 中，我们反复强调过一个“生死红线”：频率学派的 $$p$$-value 是 $$P_{\theta_0}(T(X)\ge t)$$，<strong>绝对不能</strong>解释成“零假设 $$H_0$$ 为真的概率”。而在贝叶斯学派里，因为参数 $$\theta$$ 本身是随机变量，我们终于可以堂堂正正地直接计算 $$H_0$$ 为真的概率了！

<div id="c96" class="definition" markdown="1">

<h4 markdown="span">定义　贝叶斯假设检验框架（Bayesian Hypothesis Testing，P31）</h4>

针对划分参数空间的两个互补假设 $$H_0 : \theta \in \Theta_0$$ versus $$H_1 : \theta \in \Theta_1$$，在赋予先验 $$\pi(\theta)$$ 并通过 Bayes 定理求得后验分布 $$\pi(\theta\mid x)$$ 后：

1.  分别计算两个假设在当前数据下成立的<strong>后验概率（posterior probabilities）</strong>：

    $$
    \begin{align*}
        P(H_0 \text{ is true} \mid x) &= P(\theta \in \Theta_0 \mid x) = \int_{\Theta_0} \pi(\theta \mid x)\,d\theta, \\
        P(H_1 \text{ is true} \mid x) &= P(\theta \in \Theta_1 \mid x) = \int_{\Theta_1} \pi(\theta \mid x)\,d\theta.
      \end{align*}
    $$

2.  <strong>贝叶斯判决规则（0–1 对称损失下）</strong>：

    $$
    \text{若 } P(\theta \in \Theta_0 \mid x) \ge P(\theta \in \Theta_1 \mid x)\;\text{（即 } \ge \tfrac{1}{2}\text{），则接受 } H_0\text{；否则拒绝 } H_0.
    $$

</div>

<div class="supp" markdown="1">

**直觉　补充提醒：如果面对的是“点零假设” $$H_0: \theta = \theta_0$$ 怎么办？**

上面这套直接积分的规则最适用于<strong>单侧或区间型假设</strong>（如 $$\theta \le \theta_0$$ vs. $$\theta > \theta_0$$）。如果遇到点零假设 $$H_0: \theta = \theta_0$$ vs. $$H_1: \theta \ne \theta_0$$，由于连续型先验赋予单点的概率 $$\int_{\{\theta_0\}} \pi(\theta)\,d\theta = 0$$，直接算后验概率会永远判 $$H_0$$ 为 $$0$$！此时实务上需要给 $$\theta=\theta_0$$ 赋予一个正的点质量先验概率 $$p_0 > 0$$（混合先验），并通过<strong>贝叶斯因子（Bayes Factor）</strong>来检验。

</div>

下面来看正态单侧检验的具体计算（P32–P33，注意此处符号切换：总体未知均值为 $$\theta$$，先验均值为 $$\mu$$！）。

<div class="example" markdown="1">

<h4 markdown="span">例题　P32–33 例题：正态均值的单侧贝叶斯假设检验</h4>

设 $$X_1, \dots, X_n \mid \theta \overset{\mathrm{i.i.d.}}{\sim} N(\theta, \sigma^2)$$，先验分布为 $$\theta \sim N(\mu, \tau^2)$$，其中 $$\sigma^2, \mu, \tau^2$$ 均为已知常数。我们感兴趣的是检验单侧假设

$$
H_0 : \theta \le \theta_0 \qquad \text{versus} \qquad H_1 : \theta > \theta_0.
$$

请计算后验概率 $$P(\theta \in \Theta_0 \mid x)$$ 与 $$P(\theta \in \Theta_1 \mid x)$$，并求出接受 $$H_0$$ 关于样本均值 $$\bar{X}$$ 的显式判别不等式。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：套用正态共轭结果写出后验分布**

注意本例记号与 Example 8 的对照关系：样本未知均值是 $$\theta$$（对应原 $$\mu$$），先验均值是 $$\mu$$（对应原 $$m$$）。直接写出充分统计量 $$\bar{X}$$ 条件下的后验分布：

$$
\theta \mid \bar{X}=\bar{x} \sim N\!\left(\delta^B(\bar{x}),\;\; v_{\text{post}}\right),
$$

其中后验均值与后验方差分别为

$$
\delta^B(\bar{x}) = \frac{n\tau^2 \bar{x} + \sigma^2 \mu}{n\tau^2 + \sigma^2}, \qquad
  v_{\text{post}} = \frac{\sigma^2 \tau^2}{n\tau^2 + \sigma^2}.
$$

**Step 2：计算 $$H_0$$ 与 $$H_1$$ 的后验概率**

将正态后验随机变量标准化为 $$\frac{\theta - \delta^B(\bar{x})}{\sqrt{v_{\text{post}}}} \sim N(0,1)$$：

$$
\begin{align*}
  P(\theta \in \Theta_0 \mid x) &= P(\theta \le \theta_0 \mid \bar{x}) = \Phi\!\left(\frac{\theta_0 - \delta^B(\bar{x})}{\sqrt{v_{\text{post}}}}\right) = \Phi\!\left(\frac{\theta_0 - \frac{n\tau^2\bar{x} + \sigma^2\mu}{n\tau^2 + \sigma^2}}{\frac{\sigma\tau}{\sqrt{n\tau^2 + \sigma^2}}}\right), \\
  P(\theta \in \Theta_1 \mid x) &= P(\theta > \theta_0 \mid \bar{x}) = 1 - \Phi\!\left(\frac{\theta_0 - \delta^B(\bar{x})}{\sqrt{v_{\text{post}}}}\right) = \Phi\!\left(-\frac{\theta_0 - \delta^B(\bar{x})}{\sqrt{v_{\text{post}}}}\right).
\end{align*}
$$

**Step 3：解出接受 $$H_0$$ 的显式判别条件**

由贝叶斯判决规则，接受 $$H_0$$ 当且仅当：

$$
P(\theta \in \Theta_0 \mid x) \ge P(\theta \in \Theta_1 \mid x) \iff \Phi(u) \ge \Phi(-u) \iff u \ge 0,
$$

其中 $$u = \frac{\theta_0 - \delta^B(\bar{x})}{\sqrt{v_{\text{post}}}}$$。因为分母 $$\sqrt{v_{\text{post}}} > 0$$，条件 $$u \ge 0$$ 等价于<strong>后验均值不超过临界值 $$\theta_0$$</strong>：

$$
\frac{n\tau^2 \bar{x} + \sigma^2 \mu}{n\tau^2 + \sigma^2} \le \theta_0
  \iff n\tau^2 \bar{x} + \sigma^2 \mu \le (n\tau^2 + \sigma^2)\theta_0
  \iff n\tau^2 \bar{x} \le n\tau^2 \theta_0 + \sigma^2(\theta_0 - \mu).
$$

两边除以正常数 $$n\tau^2$$，即得接受 $$H_0$$ 的最终判别条件：

$$
\bar{X} \le \theta_0 + \frac{\sigma^2(\theta_0 - \mu)}{n\tau^2}.
$$

</details>

<div class="supp" markdown="1">

**直觉　直觉检验这个临界值公式：先验是如何“放宽或收紧”门槛的？**

看看多出来的修正项 $$\frac{\sigma^2(\theta_0 - \mu)}{n\tau^2}$$：

-   如果你的先验均值 $$\mu < \theta_0$$（事前更偏向 $$H_0:\theta\le\theta_0$$），那么 $$\theta_0 - \mu > 0$$，右侧门槛变得比 $$\theta_0$$ <strong>更宽容</strong>——即使样本均值 $$\bar{X}$$ 稍微超过 $$\theta_0$$ 一点点，后验分布仍主要留在 $$\theta_0$$ 左侧，因此依然接受 $$H_0$$；
-   反之，若 $$\mu > \theta_0$$，则门槛收紧到 $$\theta_0$$ 以下；
-   当样本量 $$n \to \infty$$ 或先验方差 $$\tau^2 \to \infty$$ 时，修正项 $$\frac{\sigma^2(\theta_0-\mu)}{n\tau^2} \to 0$$，判别线退化为直白的 $$\bar{X} \le \theta_0$$。

</div>

<h3 id="L6-34" markdown="span">P34–36　Bayesian Intervals：Credible Sets（可信区间）</h3>

为了在术语上把贝叶斯学派的区间和频率学派的置信区间彻底区分开，统计学专门创造了一对词：<strong>Credible Set</strong> vs. <strong>Confidence Set</strong>。

<div id="c97" class="definition" markdown="1">

<h4 markdown="span">定义　可信集与可信区间（Credible Set / Credible Interval，P34）</h4>

设 $$\pi(\theta \mid x)$$ 是参数 $$\theta \in \Theta$$ 在观测到 $$X = x$$ 后的后验概率密度函数。对于参数空间中的任意子集 $$A \subset \Theta$$，称

$$
P(\theta \in A \mid x) = \int_A \pi(\theta \mid x)\,d\theta
$$

为集合 $$A$$ 的<strong>可信概率（credible probability）</strong>，并称 $$A$$ 为 $$\theta$$ 的一个<strong>可信集（credible set）</strong>。若 $$A = [L(x), U(x)]$$ 是一个区间且 $$P(\theta \in A \mid x) = 1 - \alpha$$，则称之为 $$1-\alpha$$ <strong>可信区间（credible interval）</strong>。

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　P35–36 例题：构造正态均值的 $$1-\alpha$$ 等尾可信区间</h4>

设 $$X_1, \dots, X_n \mid \theta \overset{\mathrm{i.i.d.}}{\sim} N(\theta, \sigma^2)$$，其中标准差 $$\sigma > 0$$ 已知；参数 $$\theta$$ 赋予先验分布 $$N(\mu, \tau^2)$$，其中 $$\mu$$ 与 $$\tau > 0$$ 已知。请写出 $$\theta \mid \bar{x}$$ 的后验分布，并由此构造 $$\theta$$ 的 $$1-\alpha$$ 对称可信区间。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出后验正态分布与枢轴标准化**

由正态共轭公式，给定样本均值 $$\bar{x}$$，后验分布为

$$
\theta \mid \bar{x} \sim N\!\big(\delta^B(\bar{x}),\;\; \operatorname{Var}(\theta\mid\bar{x})\big),
$$

其中

$$
\delta^B(\bar{x}) = \frac{\sigma^2}{\sigma^2 + n\tau^2}\,\mu + \frac{n\tau^2}{\sigma^2 + n\tau^2}\,\bar{x}, \qquad
  \operatorname{Var}(\theta\mid\bar{x}) = \frac{\sigma^2\tau^2}{\sigma^2 + n\tau^2}.
$$

对其进行标准化，得到在条件于 $$\bar{x}$$ 下服从标准正态分布的随机变量：

$$
\frac{\theta - \delta^B(\bar{x})}{\sqrt{\operatorname{Var}(\theta\mid\bar{x})}} \,\Big\vert\, \bar{x} \sim N(0, 1).
$$

**Step 2：取双侧下侧分位数反解出 $$1-\alpha$$ 可信区间**

利用标准正态分位数的对称性 $$P(-z_{1-\alpha/2} \le Z \le z_{1-\alpha/2}) = 1-\alpha$$：

$$
P\!\left(-z_{1-\alpha/2} \le \frac{\theta - \delta^B(\bar{x})}{\sqrt{\operatorname{Var}(\theta\mid\bar{x})}} \le z_{1-\alpha/2} \,\Big\vert\, \bar{x}\right) = 1 - \alpha,
$$

移项即得 $$\theta$$ 的 $$1-\alpha$$ 等尾可信区间（也是最短长度可信区间 / HPD 区间，因为正态密度关于均值单峰对称）：

$$
\left[\delta^B(\bar{x}) - z_{1-\alpha/2}\sqrt{\operatorname{Var}(\theta\mid\bar{x})},\;\;\; \delta^B(\bar{x}) + z_{1-\alpha/2}\sqrt{\operatorname{Var}(\theta\mid\bar{x})}\right],
$$

即显式展开为

$$
\frac{\sigma^2\mu + n\tau^2\bar{x}}{\sigma^2 + n\tau^2} \;\pm\; z_{1-\alpha/2}\sqrt{\frac{\sigma^2\tau^2}{\sigma^2 + n\tau^2}}.
$$

</details>

<div class="supp" markdown="1">

**直觉　可信区间 vs. 频率学派 $$Z$$ 区间：长度谁更短？**

对比一下：

-   <strong>频率学派 $$Z$$ 置信区间</strong>（Lecture 5）：$$\bar{x} \pm z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}$$；
-   <strong>贝叶斯可信区间</strong>（本例）：$$\delta^B(\bar{x}) \pm z_{1-\alpha/2}\sqrt{\frac{\sigma^2\tau^2}{\sigma^2 + n\tau^2}}$$。

观察后验标准差与样本标准误之比：

$$
\sqrt{\frac{\sigma^2\tau^2}{\sigma^2 + n\tau^2}} = \frac{\sigma}{\sqrt{n}}\sqrt{\frac{n\tau^2}{\sigma^2 + n\tau^2}} < \frac{\sigma}{\sqrt{n}}.
$$

由于融入了先验分布提供的额外精度 $$1/\tau^2$$，<strong>贝叶斯可信区间的宽度在任意有限样本 $$n$$ 下都严格窄于频率 $$Z$$ 区间</strong>；当 $$n\to\infty$$ 时，$$\frac{n\tau^2}{\sigma^2+n\tau^2} \to 1$$ 且 $$\delta^B(\bar{x}) - \bar{x} = O_P(n^{-1})$$，两个区间的端点以更快的速度重合！

</div>

## 6.7 蒙特卡洛方法与 MCMC

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=32) · [本讲导学](/statistics/ch06-01.html) · [速查与勘误](/statistics/ch06-08.html) · [精选作业](/statistics/ch06-09.html)</p>

<p id="L6-m6" class="stats-module" markdown="span">模块 6　·　P37–44　·　Bayesian Computing, Importance/Rejection Sampling &amp; MCMC</p>

前面能直接写出后验均值或分位数。如果只知道后验密度的核，或者只想报告许多参数中的一个，怎样计算这些量？P37–44 用抽样近似积分。

<h3 id="L6-37" markdown="span">P37–38　边缘后验、Monte Carlo 积分与模拟标准误</h3>

<p class="review teal" markdown="span"><strong>课堂要求</strong> 11 月 25 日课上，老师要求理解抽样原理，具体操作细节相对次要。先看要算什么期望，再看样本从什么分布产生。</p>

当参数向量 $$\theta = (\theta_1, \dots, \theta_p)$$ 是高维向量时，联合后验 $$\pi(\theta \mid X_1,\dots,X_n)$$ 是一个多元分布。如果我们只关心其中某个分量（例如 $$\theta_2$$），理论上需要把其余 $$p-1$$ 个参数全部积分掉来求<strong>边缘后验（marginal posterior）</strong>：

$$
\pi(\theta_2 \mid X_1,\dots,X_n) = \int \pi(\theta_1, \theta_2, \dots, \theta_p \mid X_1,\dots,X_n)\,d\theta_1\,d\theta_3\cdots d\theta_p.
$$

例如正态模型中 $$v=\sigma^2$$ 未知。要报告均值 $$\mu$$，应把所有可能的方差都考虑进去，

$$
p(\mu\mid y)=\int p(\mu\mid v,y)\,p(v\mid y)\,dv.
$$

这是用 $$v$$ 的后验密度给不同的条件分布加权。若只代入一个估计值 $$\hat v$$，得到的是 $$p(\mu\mid\hat v,y)$$，会丢失方差估计的不确定性。P15–18 正态例中，积分消去 $$\sigma$$ 后得到的 $$t$$ 分布正是一个边缘后验。

<div id="c98" class="definition" markdown="1">

<h4 markdown="span">定义　基本 Monte Carlo 积分思想与核心瓶颈（P37–P38）</h4>

1.  <strong>Monte Carlo 期望近似</strong>：对于满足 $$\mathbb{E}_p\vert f(Z)\vert<\infty$$ 的函数 $$f(z)$$ 与概率密度 $$p(z)$$，如果我们能从 $$p(\cdot)$$ 中独立同分布地抽取大量样本 $$z_1, \dots, z_N \overset{\mathrm{i.i.d.}}{\sim} p(\cdot)$$，那么由强大数定律（SLLN）：

    $$
    \int f(z)\,p(z)\,dz = \mathbb{E}_{Z\sim p}[f(Z)] \approx \frac{1}{N}\sum_{i=1}^N f(z_i).
    $$

    同理，只要能从联合后验 $$\pi(\theta\mid X)$$ 中抽样，直接丢掉其他分量只看 $$\theta_2$$ 的样本列，就自动得到了边缘后验 $$\pi(\theta_2\mid X)$$ 的样本！

2.  <strong>计算难点。</strong>设 $$q(\theta\mid y)=p(y\mid\theta)\pi(\theta)$$，$$Z=\int q(\theta\mid y)d\theta$$。复杂模型中通常能逐点算 $$q$$，但难以计算 $$Z$$，也未必能直接从 $$q/Z$$ 抽样。

下面几种抽样方法用不同方式处理这个困难。

-   独立抽样 / 加权路线：<strong>Rejection Sampling</strong>（拒绝抽样）、<strong>Importance Sampling</strong>（重要性抽样）；
-   马尔可夫链路线（<strong>[MCMC](/statistics/ch06-07.html#c103)</strong>）：<strong>Metropolis–Hastings Algorithm</strong>、<strong>Gibbs Sampler</strong>。

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　同一批模拟样本怎样估计均值与尾概率？</h4>

11 月 25 日的课堂例题中，$$Y\mid\theta\sim\mathrm{Bin}(10,\theta)$$，观察到 $$y=7$$，先验为 $$\mathrm{Beta}(2,2)$$。求后验均值和 $$P(\theta>0.5\mid y)$$，再说明怎样用模拟检验计算结果。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**先求一个能核对的答案。**

似然核为 $$\theta^7(1-\theta)^3$$，先验核为 $$\theta(1-\theta)$$。相乘得

$$
q(\theta\mid y)=\theta^8(1-\theta)^4,\quad 0<\theta<1,\qquad
 \theta\mid y\sim\mathrm{Beta}(9,5).
$$

因此 $$\mathbb{E}(\theta\mid y)=9/14\approx0.643$$。尾概率为 $$\int_{1/2}^1\theta^8(1-\theta)^4\,d\theta/B(9,5)\approx0.867$$。

**换被平均的函数，样本可以不换。**

独立抽取 $$\theta_1,\ldots,\theta_N\sim\mathrm{Beta}(9,5)$$。取 $$h(\theta)=\theta$$ 就求均值，取 $$h(\theta)=\mathbf{1}\{\theta>1/2\}$$ 就数超过 $$1/2$$ 的比例，

$$
\widehat\mu=\frac1N\sum_s\theta_s,\qquad
 \widehat p=\frac1N\sum_s\mathbf{1}\{\theta_s>1/2\}.
$$

**衡量模拟误差。**

若 $$h$$ 有有限后验方差，独立样本均值的标准误为 $$\sqrt{\operatorname{Var}(h(\theta)\mid y)/N}$$。这里 $$\operatorname{Var}(\theta\mid y)=9\cdot5/(14^2\cdot15)$$，取 $$N=1000$$ 时 $$\widehat\mu$$ 的标准误约为 $$0.00391$$。要把标准误减半，需要 $$4000$$ 次独立抽样。增加模拟次数只能减小计算误差，数据给定后的后验方差不变。

</details>

<h3 id="L6-39" markdown="span">P39　Rejection Sampling（拒绝抽样）：原理、几何图解与严格证明</h3>

<p class="review teal" markdown="span"><strong>证明范围</strong> 11 月 25 日课上，老师讲了拒绝抽样和重要性抽样的原理。下面的拒绝抽样证明未布置自证，证明为非重点。</p>

先选一个便于抽样的提议密度 $$g$$，再把它放大 $$M$$ 倍盖住目标曲线。在这条包络线下均匀撒点，保留落在目标曲线下的点。

<div id="c99" class="definition" markdown="1">

<h4 markdown="span">定义　Rejection Sampling 算法流程（P39）</h4>

假设我们希望从目标密度 $$p(\theta\mid y)$$（或只需知道其未归一化形式 $$q(\theta\mid y) \propto p(\theta\mid y)$$）中抽取样本。选取易于抽样且已归一化的提议密度 $$g$$，使其支撑集覆盖目标分布。选择常数 $$M>0$$，使

$$
p(\theta\mid y)\le M g(\theta)\quad(\forall\,\theta),
 \qquad\text{即在 }g(\theta)>0\text{ 处有 }\ \frac{p(\theta\mid y)}{g(\theta)}\le M .
$$

反复执行以下三步直到获得所需样本：

1.  <strong>提议抽样</strong>：从正比于 $$g(\theta)$$ 的概率密度中随机抽取一个候选值 $$\theta$$；
2.  <strong>接受–拒绝判定</strong>：以概率 $$\alpha(\theta) = \frac{p(\theta\mid y)}{M g(\theta)} \in [0, 1]$$ <strong>接受</strong> $$\theta$$ 作为来自 $$p(\theta\mid y)$$ 的样本（实操即独立抽 $$U \sim \mathrm{Uniform}(0,1)$$，若 $$U \le \frac{p(\theta\mid y)}{Mg(\theta)}$$ 则保留）；否则<strong>拒绝</strong> $$\theta$$，返回第 1 步重新抽样；
3.  <strong>结论</strong>：所有被接受的样本 $$\theta$$ 严格服从目标分布 $$p(\theta\mid y)$$，且相互独立。

</div>

下面这张图一眼揭示了拒绝抽样“在包络线下方均匀撒点、保留落在目标曲线下方的点”的几何本质：

![Rejection Sampling（拒绝抽样）：原理、几何图解与严格证明 · 图 3](fig/lecture-06-03.png){: width="1500" height="746" loading="lazy" decoding="async" }

下面我们给出严格的几行条件概率证明，说明为什么被接受的样本分布严格等于 $$p(\theta\mid y)$$（P39）：

<div id="c100" class="theorem" markdown="1">

<h4 markdown="span">结论　补充证明：Rejection Sampling 被接受样本的分布严格等于 $$p(\theta\mid y)$$</h4>

记 $$g_0(\theta) = g(\theta)/\int g(\tilde{\theta})\,d\tilde{\theta}$$ 为与 $$g$$ 成正比的提议概率密度（若 $$g$$ 本身已归一化则 $$g_0=g$$）。不妨先设 $$g$$ 已归一化（未归一化仅多一个常数且分子分母自动约去）。考察在“被接受（Accept）”条件下的累积分布函数：

$$
\begin{align*}
  P(\theta \le t \mid \text{Accept})
  &= \frac{P(\theta \le t,\; \text{Accept})}{P(\text{Accept})}
   = \frac{\int_{-\infty}^t g(\theta)\,P(\text{Accept}\mid \theta)\,d\theta}{\int_{-\infty}^{\infty} g(\theta)\,P(\text{Accept}\mid \theta)\,d\theta} \\
  &= \frac{\int_{-\infty}^t g(\theta)\,\frac{p(\theta\mid y)}{M g(\theta)}\,d\theta}{\int_{-\infty}^{\infty} g(\theta)\,\frac{p(\theta\mid y)}{M g(\theta)}\,d\theta}
   = \frac{\frac{1}{M}\int_{-\infty}^t p(\theta\mid y)\,d\theta}{\frac{1}{M}\underbrace{\int_{-\infty}^{\infty} p(\theta\mid y)\,d\theta}_{=\,1}}
   = \int_{-\infty}^t p(\theta\mid y)\,d\theta.
\end{align*}
$$

证毕！顺带还从分母算出了每轮抽样的<strong>平均接受率</strong>恰好为 $$P(\text{Accept}) = \frac{1}{M}$$（当 $$p, g$$ 均已归一化时），因此 $$M$$ 必须尽可能选得紧致（理想值是 $$\sup_\theta p(\theta\mid y)/g(\theta)$$），否则绝大部分算力都会浪费在反复拒绝上。 $$\blacksquare$$

</div>

**只知道未归一化的核时怎样计算接受率？**

把目标换成 $$q$$，重新选取包络常数 $$M_q$$ 使 $$q\le M_qg$$，并以 $$q/(M_qg)$$ 的概率接受。于是

$$
P(\mathrm{Accept})=\int g(\theta)\frac{q(\theta\mid y)}{M_qg(\theta)}\,d\theta
 =\frac{Z}{M_q},\qquad
 p(\theta\mid\mathrm{Accept})=\frac{q(\theta\mid y)/M_q}{Z/M_q}=\frac{q(\theta\mid y)}{Z}.
$$

抽样只需要算接受概率，$$Z$$ 在程序里用不到。

<div class="supp" markdown="1">

**直觉　回到 $$\mathrm{Beta}(9,5)$$，为什么约有 $$32\%$$ 的候选值会被接受？**

课堂例子用 $$U(0,1)$$ 作提议，故 $$g(\theta)=1$$。对 $$\log q$$ 求导得 $$8/\theta-4/(1-\theta)$$，在 $$\theta=2/3$$ 处由正变负。取最紧的包络常数

$$
M_q=(2/3)^8(1/3)^4,\qquad
 \frac{Z}{M_q}=\frac{B(9,5)}{(2/3)^8(1/3)^4}\approx0.323 .
$$

平均每提议 $$1000$$ 次约留下 $$323$$ 次。只对留下的样本求均值，结果应接近 $$9/14$$。

</div>

<h3 id="L6-40" markdown="span">P40　Importance Sampling（重要性抽样）：不扔样本、给每个样本加权</h3>

拒绝抽样在高维空间往往会遇到“维数灾难”（包络常数 $$M$$ 呈指数爆炸，接受率趋近于 0）。<strong>Importance Sampling</strong> 换了一个思路：<strong>哪怕从提议分布 $$g(\theta)$$ 抽出的样本分布不对，我也一个都不扔，而是给每个样本贴一个修正权重的标签！</strong>

<div id="c101" class="definition" markdown="1">

<h4 markdown="span">定义　自归一化重要性抽样（Self-Normalized Importance Sampling，P40）</h4>

假设我们关心某个目标函数在后验下的期望 $$\mathbb{E}[h(\theta) \mid y] = \int h(\theta)\,p(\theta\mid y)\,d\theta$$，但无法直接从 $$p(\theta\mid y)$$ 中抽样。

1.  从一个容易抽样且支撑集覆盖目标分布的提议密度 $$g(\theta)$$ 中独立抽取 $$S$$ 个样本：$$\theta^1, \dots, \theta^S$$（注：若 $$g$$ 未归一化，则从正比于 $$g$$ 的密度中抽样）。

2.  设 $$q(\theta \mid y) \propto p(\theta \mid y)$$ 是目标后验的<strong>未归一化核函数</strong>（例如直接取 $$q(\theta\mid y) = L(\theta)p(\theta)$$），令 $$p(\theta\mid y) = \frac{q(\theta\mid y)}{\int q(\tilde{\theta}\mid y)\,d\tilde{\theta}}$$。利用恒等变形（把“乘除 $$g(\theta)$$”塞进积分里）：

    $$
    \mathbb{E}[h(\theta)\mid y]
        = \frac{\int h(\theta)\,q(\theta\mid y)\,d\theta}{\int q(\theta\mid y)\,d\theta}
        = \frac{\int \big[h(\theta)\,\frac{q(\theta\mid y)}{g(\theta)}\big]\,g(\theta)\,d\theta}{\int \big[\frac{q(\theta\mid y)}{g(\theta)}\big]\,g(\theta)\,d\theta}
        = \frac{\mathbb{E}_g\!\left[h(\theta)\,\dfrac{q(\theta\mid y)}{g(\theta)}\right]}{\mathbb{E}_g\!\left[\dfrac{q(\theta\mid y)}{g(\theta)}\right]}.
    $$

3.  用分子分母各自的样本均值替换期望（归一化常数全部自动约掉），定义<strong>重要性权重</strong> $$w(\theta^s) = \frac{q(\theta^s\mid y)}{g(\theta^s)}$$，得到一致性估计量：

    $$
    \widehat{\mathbb{E}}[h(\theta)\mid y] = \frac{\frac{1}{S}\sum_{s=1}^S h(\theta^s)\,w(\theta^s)}{\frac{1}{S}\sum_{s=1}^S w(\theta^s)} = \frac{\sum_{s=1}^S h(\theta^s)\,w(\theta^s)}{\sum_{s=1}^S w(\theta^s)}.
    $$

</div>

仍从 $$U(0,1)$$ 抽样。拒绝抽样决定每个候选值是否留下，重要性抽样则保留候选值，赋予权重 $$w_s=(\theta^s)^8(1-\theta^s)^4$$。用 $$\sum_s w_s\theta^s/\sum_s w_s$$ 估计同一个 $$9/14$$。分子、分母同时除以 $$S$$ 后，由大数定律分别收敛到对应的期望，分母极限为 $$Z>0$$，故比值相合。有限样本下比值的期望通常不等于期望之比。例如只抽一次，权重会约掉，估计就是均匀样本本身，期望为 $$1/2$$。

<div id="c102" class="definition" markdown="1">

<h4 markdown="span">定义　【新增】重要性抽样的有效样本量（effective sample size，ESS）</h4>

沿用 11 月 25 日的例子，靠近 $$2/3$$ 的候选值权重大，靠近 $$0$$ 或 $$1$$ 的权重小。令 $$\tilde w_s=w_s/\sum_r w_r$$，用下式衡量权重的集中程度。

$$
\mathrm{ESS}_{\mathrm{IS}}=
  \frac{(\sum_{s=1}^S w_s)^2}{\sum_{s=1}^S w_s^2}
  =\frac{1}{\sum_{s=1}^S\tilde w_s^2}.
$$

等权时每个权重为 $$1/S$$，故 ESS 为 $$S$$。若四个样本的归一化权重为 $$(0.7,0.1,0.1,0.1)$$，则 ESS 为 $$1/(0.49+3\times0.01)\approx1.92$$。当一个样本几乎占全部权重时，ESS 接近 $$1$$。

</div>

提议密度必须覆盖目标分布的支撑集。否则漏掉的区域永远抽不到。即使支撑集足够大，若提议的尾部太薄，偶尔抽到的尾部样本也会因 $$q/g$$ 极大而主导结果。检查权重和 ESS 可以发现这种不稳定性。

<h3 id="L6-41" markdown="span">P41–42　Markov Chain Monte Carlo (MCMC) 与 Gibbs Sampler（吉布斯抽样）</h3>

在高维模型中，能同时覆盖整个后验且效率高的提议分布往往很难找。若给定其余参数时，单个参数的条件分布反而容易抽样，就可以轮流更新参数，构造马尔可夫链。

<div id="c103" class="definition" markdown="1">

<h4 markdown="span">定义　MCMC 与 Gibbs Sampler（吉布斯抽样，P41–P42）</h4>

1.  <strong><strong>MCMC</strong> 核心思想（P41）</strong>：构造一条马尔可夫链 $$\{\theta^{(t)}\}_{t\ge 0}$$，使其<strong>平稳分布（equilibrium / stationary distribution）</strong>恰好就是目标后验分布 $$p(\theta\mid y)$$。模拟该链足够多步（丢弃初期未收敛的 burn-in 阶段）后，链上的轨迹样本即可近似来自目标分布（注意：相邻样本之间是<strong>自相关</strong>的，不再独立）。

2.  <strong><strong>Gibbs Sampler</strong>（P42）</strong>：设目标参数向量包含 $$d$$ 个分量（或子向量）$$\theta = (\theta_1, \dots, \theta_d)$$。在第 $$t$$ 轮迭代中，选定一个更新顺序，逐个分量 $$j = 1, \dots, d$$，从给定其他所有分量当前最新取值下的<strong>全条件后验分布（full conditional distribution）</strong>中抽样更新 $$\theta_j^{(t)}$$：

    $$
    \theta_j^{(t)}\sim p\!\left(\theta_j\mid
        \theta_1^{(t)},\ldots,\theta_{j-1}^{(t)},
        \theta_{j+1}^{(t-1)},\ldots,\theta_d^{(t-1)},y\right).
    $$

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　二元正态的 Gibbs 抽样</h4>

设 $$(X,Y)$$ 为均值均为零、方差均为 $$1$$、相关系数为 $$\rho$$ 的二元正态变量，$$\vert\rho\vert<1$$。怎样从当前状态 $$(X_{t-1},Y_{t-1})$$ 更新一轮？为什么 $$\vert\rho\vert$$ 接近 $$1$$ 时样本变化得慢？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**配方求全条件分布。**

联合密度指数中的二次式满足

$$
x^2-2\rho xy+y^2=(x-\rho y)^2+(1-\rho^2)y^2.
$$

固定 $$y$$ 后，与 $$x$$ 有关的部分就是均值为 $$\rho y$$、方差为 $$1-\rho^2$$ 的正态核。交换 $$x,y$$ 可得另一个条件分布。

**先更新 $$X$$，再更新 $$Y$$。**

11 月 25 日课上，老师特别强调，已经更新的分量要立即用本轮的新值。因此

$$
X_t\mid Y_{t-1}\sim N(\rho Y_{t-1},1-\rho^2),\qquad
 Y_t\mid X_t\sim N(\rho X_t,1-\rho^2).
$$

例如 $$\rho=0.8$$，上轮 $$Y_{t-1}=1$$，第一步从 $$N(0.8,0.36)$$ 抽样。若抽出 $$X_t=0.5$$，第二步便从 $$N(0.4,0.36)$$ 抽样，旧的 $$X_{t-1}$$ 已经用不到了。

**为什么这样更新能保持联合分布？**

若开始时已服从目标分布，更新 $$X$$ 不改变 $$Y$$ 的边缘分布。新联合密度为 $$p_Y(y)p_{X\mid Y}(x\mid y)=p_{X,Y}(x,y)$$。更新 $$Y$$ 同理，一整轮也就保持目标分布。能精确抽取全条件分布时，每一步都接受，也可以看成接受率为 $$1$$ 的 MH 更新。

**为什么仍会混合得慢？**

连续取两次条件期望得到 $$\mathbb{E}(Y_t\mid Y_{t-1})=\rho^2Y_{t-1}$$。在平稳状态下，$$\operatorname{Cov}(Y_t,Y_{t-1})=\rho^2\mathbb{E}(Y_{t-1}^2)=\rho^2$$。当 $$\vert\rho\vert$$ 接近 $$1$$，相邻两轮的 $$Y$$ 极相似。若能联合抽取强相关分量，可以用分块更新改善混合。

</details>

<div class="supp" markdown="1">

**直觉　怎样判断一条链提供了多少信息？**

平稳性说明从目标分布出发会保持目标分布。从任意初值出发还要检查收敛。实际计算时，先在有解析解的例子上核对均值，再用不同初值跑多条链，比较轨迹图、链间结果与有效样本量。舍弃初期样本本身不能保证收敛。

对平稳链上的 $$h(\theta)$$，记滞后 $$k$$ 的自相关为 $$r_k$$。在满足链的中心极限定理且自相关绝对可求和、长期方差为正时，常用近似为

$$
\mathrm{ESS}_{\mathrm{MCMC}}\approx\frac{N}{1+2\sum_{k\ge1}r_k},
 \qquad
 \mathrm{SE}(\bar h)\approx
 \sqrt{\frac{\operatorname{Var}(h(\theta)\mid y)}{\mathrm{ESS}_{\mathrm{MCMC}}}}.
$$

在上例中对 $$Y$$ 取平均，迭代条件期望得 $$r_k=\rho^{2k}$$。令 $$\rho=0.8$$，则 $$1000$$ 轮约相当于 $$1000(1-0.64)/(1+0.64)\approx220$$ 次独立抽样。这里减少信息的是自相关，P40 中减少信息的是权重集中。

</div>

<h3 id="L6-43" markdown="span">P43–44　Metropolis 与 Metropolis–Hastings 算法（含细致平衡证明） <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>非重点</strong> 11 月 25 日课上，老师讲完 Gibbs 后跳过了 Metropolis 和 Metropolis–Hastings 的算法步骤及细致平衡证明。</p>

如果连全条件分布 $$p(\theta_j \mid \theta_{-j}, y)$$ 都不是常见分布、抽不出来，该怎么办？那就要请出计算统计学二十世纪十大算法之首——<strong>Metropolis–Hastings 算法</strong>！它甚至不要求你会从任何条件分布抽样，只要能对任意两个点算出后验密度之比就能跑起来。

<div id="c104" class="definition" markdown="1">

<h4 markdown="span">定义　Metropolis 算法与 Metropolis–Hastings 算法（P43–P44）</h4>

选取初始分布 $$p_0(\theta)$$ 并抽取起点 $$\theta^0 \sim p_0(\theta)$$。对 $$t = 1, 2, \dots$$，执行：

1.  <strong>(a) 提议步（Proposal Step）</strong>：从第 $$t$$ 步的跳跃分布（jumping / proposal distribution）中抽取候选状态 $$\theta^* \sim J_t(\theta^* \mid \theta^{t-1})$$。

    -   在经典的 <strong>Metropolis algorithm</strong>（P43）中，要求跳跃分布<strong>必须对称（symmetric）</strong>，即对一切 $$\theta_a, \theta_b$$ 与 $$t$$ 满足：

        $$
        J_t(\theta_b \mid \theta_a) = J_t(\theta_a \mid \theta_b).
        $$

2.  <strong>(b) 计算接受比率（Acceptance Ratio）</strong>：

    -   <strong>Metropolis（对称跳跃）</strong>：

        $$
        r = \frac{p(\theta^* \mid y)}{p(\theta^{t-1} \mid y)} = \frac{q(\theta^* \mid y)}{q(\theta^{t-1} \mid y)}.
        $$

    -   <strong>Metropolis–Hastings（一般非对称跳跃，P44 补全公式）</strong>：取消对称性要求后，为抵消提议分布本身的方向偏好，必须乘上逆向/正向跳跃概率修正因子（Hastings 修正项）：

        $$
        r_{\mathrm{MH}} = \frac{p(\theta^* \mid y)\,J_t(\theta^{t-1} \mid \theta^*)}{p(\theta^{t-1} \mid y)\,J_t(\theta^* \mid \theta^{t-1})} = \frac{q(\theta^* \mid y)\,J_t(\theta^{t-1} \mid \theta^*)}{q(\theta^{t-1} \mid y)\,J_t(\theta^* \mid \theta^{t-1})}.
        $$

3.  <strong>(c) 接受–停留步（Accept–Stay Step）</strong>：以概率 $$\min(r, 1)$$ 接受新状态，令 $$\theta^t = \theta^*$$；否则以概率 $$1 - \min(r, 1)$$ 拒绝提议，<strong>原地停留在旧状态</strong> $$\theta^t = \theta^{t-1}$$。（注意：不同于拒绝抽样把被拒绝的样本丢掉，MCMC 被拒绝时必须把 $$\theta^{t-1}$$ 再记入一次序列！）

</div>

最后，我们补齐 P44 第一条背后的核心数学原理：为什么按这套看似简单的“提议 + $$\min(r,1)$$ 接受”规则构造出的马尔可夫链（其转移核 $$T_t(\theta^t\mid\theta^{t-1})$$ 确实是由“停留点质量”和“按接受率加权的跳跃分布”混合而成），它的平稳分布就一定是目标后验 $$p(\theta\mid y)$$？

<div id="c105" class="theorem" markdown="1">

<h4 markdown="span">结论　补充证明：Metropolis–Hastings 满足细致平衡条件（Detailed Balance）</h4>

设提议分布 $$J(\theta'\mid\theta)$$ 为时齐跳跃核，目标分布为 $$\pi(\theta) = p(\theta\mid y)$$。对于任意两个不相等的状态 $$\theta_a \ne \theta_b$$，马尔可夫链从 $$\theta_a$$ 一步接受并转移到 $$\theta_b$$ 的转移密度为：

$$
T(\theta_b \mid \theta_a) = J(\theta_b \mid \theta_a)\,\alpha(\theta_a \to \theta_b) = J(\theta_b \mid \theta_a)\,\min\!\left(1,\; \frac{\pi(\theta_b)\,J(\theta_a \mid \theta_b)}{\pi(\theta_a)\,J(\theta_b \mid \theta_a)}\right).
$$

在等式两边同时乘以目标密度 $$\pi(\theta_a)$$，当 $$\pi(\theta_a)J(\theta_b\mid\theta_a) > 0$$ 时将其推进 $$\min(\cdot,\cdot)$$ 内部（若 $$\pi(\theta_a)J(\theta_b\mid\theta_a) = 0$$ 或对称项为零，两端均为零，等式同样成立）：

$$
\begin{align*}
  \pi(\theta_a)\,T(\theta_b \mid \theta_a)
  &= \min\!\Big(\pi(\theta_a)\,J(\theta_b \mid \theta_a),\;\; \pi(\theta_b)\,J(\theta_a \mid \theta_b)\Big).
\end{align*}
$$

仔细看右侧这个表达式：如果把 $$\theta_a$$ 和 $$\theta_b$$ 对调，它<strong>完全对称保持不变</strong>！因此对任意非对角状态对均满足<strong>细致平衡方程（detailed balance equation）</strong>：

$$
\pi(\theta_a)\,T(\theta_b \mid \theta_a) = \pi(\theta_b)\,T(\theta_a \mid \theta_b), \qquad \forall\,\theta_a \ne \theta_b.
$$

在连续状态空间中，还需计入提议被拒绝而停留在原地的点质量概率 $$r(\theta_a) = 1 - \int T(\theta'\mid\theta_a)\,d\theta'$$，完整的一步转移核为：

$$
K(\theta_a, d\theta_b) = T(\theta_b \mid \theta_a)\,d\theta_b + r(\theta_a)\,\delta_{\theta_a}(d\theta_b)
$$

对角点质量项天然对称，故完整转移核满足细致平衡。对 $$\theta_a$$ 积分（注意到 $$\int T(\theta_a\mid\theta_b)\,d\theta_a = 1 - r(\theta_b)$$），便有

$$
\begin{aligned}
  \int \pi(\theta_a)\,K(\theta_a, d\theta_b) &= \left[\int \pi(\theta_a)\,T(\theta_b \mid \theta_a)\,d\theta_a + \pi(\theta_b)\,r(\theta_b)\right]d\theta_b \\
  &= \pi(\theta_b)\left[\int T(\theta_a \mid \theta_b)\,d\theta_a + r(\theta_b)\right]d\theta_b \\
  &= \pi(\theta_b)\,d\theta_b.
\end{aligned}
$$

这说明目标后验 $$\pi(\theta) = p(\theta\mid y)$$ 严格是该马尔可夫链的<strong>平稳分布</strong>！并且在比率 $$r_{\mathrm{MH}}$$ 中，分母里那个算不出来的边缘似然 $$p(y)$$ 在分子分母相除时彻底消去了——这就是 MCMC 能够攻克高维贝叶斯计算的终极奥秘！ $$\blacksquare$$

</div>

<h4 markdown="span">速查　四大贝叶斯采样算法横向对比（复习决策一目了然）</h4>

| 算法 | 需 $$p(y)$$ 归一化？ | 样本是否独立？ | 核心前提与主要瓶颈 |
| :--- | :--- | :--- | :--- |
| <strong>Rejection Sampling</strong> | 不需要（$$q \le Mg$$） | 严格 i.i.d. | 接受率为 $$Z/M$$，高维时难以找到紧的包络。 |
| <strong>Importance Sampling</strong> | 不需要（自归一化） | 严格 i.i.d.（带权重） | 提议须覆盖目标支撑集。权重过于集中时 ESS 很小。 |
| <strong>Gibbs Sampler</strong> | 不需要 | 相关（马尔可夫链） | 须能直接从各全条件分布 $$p(\theta_j\mid\theta_{-j},y)$$ 抽样；可视为接受率 $$100\%$$ 的 MH 特例。 |
| <strong>Metropolis–Hastings</strong> | 不需要（$$r$$ 中消去） | 相关（马尔可夫链） | 最通用，只需能算 $$q(\theta\mid y)$$；需调跳跃步长并等待收敛（burn-in）。 |

## 6.8 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-06.pdf#page=40) · [本讲导学](/statistics/ch06-01.html) · [精选作业](/statistics/ch06-09.html)</p>

<h3 id="L6-summary" markdown="span">全讲速查</h3>

**Lecture 6：Bayesian Method 期末核心速查表**

<h4 markdown="span">速查　一、核心框架、先验选择与三大贝叶斯推断公式</h4>

| 主题 / 模型 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>贝叶斯更新黄金公式</strong> | $$p(\theta\mid x) = \dfrac{p(x\mid\theta)p(\theta)}{\int p(x\mid\tilde{\theta})p(\tilde{\theta})\,d\tilde{\theta}} \propto L(\theta)\,p(\theta)$$（$$\text{Posterior} \propto \text{Likelihood}\times\text{Prior}$$）。 |
| <strong>Bayes 后验均值</strong> | $$\hat{\theta}_B = \mathbb{E}(\theta\mid x) = \int \theta\,p(\theta\mid x)\,d\theta$$；它是平方误差损失 $$L(\theta,a)=(\theta-a)^2$$ 下的唯一最优估计量。 |
| <strong>Beta–Bernoulli 共轭</strong> | $$X_i\mid\theta\overset{\mathrm{i.i.d.}}{\sim}\mathrm{Bernoulli}(\theta),\;\theta\sim\mathrm{Beta}(\alpha,\beta) \implies \theta\mid X\sim\mathrm{Beta}(Y+\alpha,\;n-Y+\beta)$$，$$\hat{\theta}_B = \dfrac{Y+\alpha}{n+\alpha+\beta}$$。 |
| <strong>Normal–Normal 共轭</strong> | $$X_i\mid\mu\overset{\mathrm{i.i.d.}}{\sim} N(\mu,\sigma^2),\;\mu\sim N(m,\tau^2) \implies \text{精度相加：}\dfrac{1}{v_{\text{post}}}=\dfrac{n}{\sigma^2}+\dfrac{1}{\tau^2}$$；均值按精度加权 $$\mathbb{E}(\mu\mid X)=\dfrac{\tau^2}{\tau^2+\sigma^2/n}\bar{X}+\dfrac{\sigma^2/n}{\tau^2+\sigma^2/n}m$$。 |
| <strong>Jeffreys' Prior</strong> | $$\pi_J(\theta) \propto \vert\det I(\theta)\vert^{1/2}$$（行列式的平方根），具参数变换不变性；$$\mathrm{Binomial}(n,\theta)\Rightarrow\mathrm{Beta}(\frac{1}{2},\frac{1}{2})$$；多维下可能失灵（如正态双参数 $$\pi_J(\mu,\sigma^2)\propto \sigma^{-3}$$ 导致自由度少扣 $$1$$）。 |
| <strong>Reference Prior</strong> | $$\pi^*(\theta) = \operatorname*{arg\,max}_\pi \int p(t)\!\int p(\theta\mid t)\log\frac{p(\theta\mid t)}{\pi(\theta)}\,d\theta\,dt$$；一维正则情形下渐近等价于 Jeffreys 先验。正态双未知且以 $$\mu$$ 为目标时，$$\pi_R(\mu,\sigma)\propto1/\sigma$$。 |
| <strong>贝叶斯假设检验</strong> | $$P(\Theta_0\mid x)\ge P(\Theta_1\mid x) \implies$$ 接受 $$H_0$$。正态 $$H_0:\theta\le\theta_0$$ vs. $$H_1:\theta>\theta_0$$（先验 $$N(\mu,\tau^2)$$）接受域：$$\bar{X}\le \theta_0 + \dfrac{\sigma^2(\theta_0-\mu)}{n\tau^2}$$。 |
| <strong>可信区间 vs. 频率覆盖</strong> | $$\delta^B(\bar{x}) \pm z_{1-\alpha/2}\sqrt{\operatorname{Var}(\theta\mid\bar{x})}$$（严格窄于频率 $$Z$$ 区间，大样本趋同）；反例 $$X\sim N(\theta,1),\;\theta\sim N(0,\tau^2)$$ 下 $$\inf_\theta P_\theta(\theta\in C_{\text{Bayes}})=0$$。 |

<h4 markdown="span">速查　二、贝叶斯计算（Monte Carlo &amp; MCMC）核心算法速查</h4>

| 算法 | 核心公式与操作规则 |
| :--- | :--- |
| <strong>Monte Carlo 积分</strong> | $$\int f(z)p(z)\,dz \approx \dfrac{1}{N}\sum_{i=1}^N f(z_i)$$，其中 $$z_i \overset{\mathrm{i.i.d.}}{\sim} p(\cdot)$$。 |
| <strong>Rejection Sampling</strong> | 找 $$g(\theta)$$ 与 $$M$$ 使 $$p(\theta\mid y)\le Mg(\theta)$$；抽 $$\theta\sim g$$，以概率 $$\dfrac{p(\theta\mid y)}{Mg(\theta)}$$ 接受。若用核 $$q\le Mg$$，总接受率为 $$Z/M$$。 |
| <strong>Importance Sampling</strong> | 抽 $$\theta^1,\dots,\theta^S \sim g(\cdot)$$，取 $$q(\theta\mid y)\propto p(\theta\mid y)$$ 与权重 $$w(\theta^s)=\dfrac{q(\theta^s\mid y)}{g(\theta^s)}$$；$$\widehat{\mathbb{E}}[h(\theta)\mid y] = \dfrac{\sum_{s=1}^S h(\theta^s)w(\theta^s)}{\sum_{s=1}^S w(\theta^s)}$$（$$g$$ 须覆盖目标支撑集）。 |
| <strong>Gibbs Sampler</strong> | 逐分量从全条件后验 $$\theta_j^t \sim p(\theta_j \mid \theta_1^t,\dots,\theta_{j-1}^t,\theta_{j+1}^{t-1},\dots,\theta_d^{t-1}, y)$$ 依次更新。 |
| <strong>Metropolis–Hastings</strong> | 提议 $$\theta^*\sim J_t(\theta^*\mid\theta^{t-1})$$，算 $$r_{\mathrm{MH}} = \dfrac{p(\theta^*\mid y)\,J_t(\theta^{t-1}\mid\theta^*)}{p(\theta^{t-1}\mid y)\,J_t(\theta^*\mid\theta^{t-1})}$$（对称跳跃退化为 $$p(\theta^*\mid y)/p(\theta^{t-1}\mid y)$$），以概率 $$\min(r_{\mathrm{MH}},1)$$ 接受 $$\theta^*$$，否则停留在 $$\theta^{t-1}$$。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>Beta 分布归一化常数与核函数识别</strong>：$$\mathrm{Beta}(\alpha,\beta)$$ 的密度为 $$\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\theta^{\alpha-1}(1-\theta)^{\beta-1}$$（除以 Beta 函数 $$B(\alpha,\beta)$$）；手算后验时使用正比号 $$\propto$$ 丢掉不含 $$\theta$$ 的常数，认出核函数后再补归一化常数。
-   <strong>Jeffreys 先验的公式与参数化检验</strong>：$$\pi_J(\theta) \propto \vert\det I(\theta)\vert^{1/2}$$ 是 Fisher 信息矩阵行列式的<strong>平方根</strong>；正态双参数模型中，$$(\mu,\sigma^2)$$ 下 $$I_{22}=\frac{1}{2\sigma^4}$$ 得 $$\pi_J(\mu,\sigma^2)\propto \sigma^{-3}$$，而 $$(\mu,\sigma)$$ 下 $$I_{22}=\frac{2}{\sigma^2}$$ 得 $$\pi_J(\mu,\sigma)\propto \sigma^{-2}$$，两者经雅可比换元完全自洽。
-   <strong>正态共轭权重比较的是 $$\sigma^2/n$$ 与 $$\tau^2$$</strong>：判断先验均值还是样本均值占更大权重，比较的是<strong>样本均值方差 $$\sigma^2/n$$</strong> 与<strong>先验方差 $$\tau^2$$</strong>；先验占优（权重 $$>1/2$$）的充要条件是 $$\sigma^2/n > \tau^2$$。
-   <strong>后验覆盖率 $$\neq$$ 频率覆盖率</strong>：有限样本下，收缩偏差会使 $$1-\alpha$$ 贝叶斯可信区间在真值远离先验中心时频率覆盖率跌破 $$1-\alpha$$（甚至下确界归零），正则条件下两者可以渐近重合。用 $$\pi_R(\mu,\sigma)\propto 1/\sigma$$ 推断正态均值时，等尾区间在有限样本下就精确匹配。
-   <strong>重要性抽样与 MCMC 实操要点</strong>：重要性抽样中未归一化目标核 $$q(\theta\mid y)\propto p(\theta\mid y)$$，提议密度须覆盖目标支撑集，通常选较厚的尾部以减轻权重集中；Metropolis–Hastings 拒绝候选点 $$\theta^*$$ 时，必须将旧状态 $$\theta^{t-1}$$ 记入序列（原地停留），不可丢弃。

<h3 id="L6-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-06.pdf#page=42)

**附录：原课件（Lecture 6）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述。为便于需要核对原始课程 Slides（Lecture 6）的读者查阅，现将原课件中的公式、符号与文字错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 6，P1–P44）逐页勘误清单</h4>

-   <strong>全局（P7, P9, P13–P15, P22）</strong>：原课件在省略归一化常数时反复写作约等于 $$\approx$$；另 P7 边缘似然 $$p(x_1,\dots,x_n)\int\dots$$ 漏写等号 $$=$$。正文统一规范写作正比号 $$\propto$$，并在 P7 补全等号 $$p(x_1,\dots,x_n)=\int p(x_1,\dots,x_n\mid\theta)p(\theta)\,d\theta$$。
-   <strong>P9（Beta 密度归一化常数倒置）</strong>：原课件将 Beta 密度写为 $$\theta^{\alpha-1}(1-\theta)^{\beta-1} \big/ \left(\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\right)$$。正文已修正为乘以 $$\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}$$（即除以 Beta 函数 $$B(\alpha,\beta)$$）：$$p(\theta)=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\theta^{\alpha-1}(1-\theta)^{\beta-1}$$。
-   <strong>P11–P12（英文与逻辑笔误）</strong>：P11 写 “The flat prior may <strong>not</strong> be improper”（多打 not，与后文“自身不是概率分布”矛盾）及 “can held up”；P12 标题写 “Here Does Prior Come from?”。正文按 “may be improper”（或 “may not be proper”）、“can be held up” 及 “Where Does Prior Come from?” 规范表述。
-   <strong>P13（Jeffreys 先验文字误述）</strong>：原课件正文将 Jeffreys 先验误述为 Fisher 信息的 <strong>inverse</strong>（倒数），并将 reasonable 拼作 “reasonble”。正文已修正为 Fisher 信息矩阵行列式的<strong>平方根</strong>（square root of $$\vert\det I(\theta)\vert$$）。
-   <strong>P14（对数似然与二阶导疏漏）</strong>：原课件 $$\log p(x\mid\theta) = x\log\theta + (n-x)\log(1-\theta)$$ 漏写 $$+\log\binom{n}{x}$$；二阶导 $$\frac{\partial^2 p(x\mid\theta)}{\partial\theta^2}$$ 漏写 $$\log$$。正文已补全 $$+\log\binom{n}{x}$$ 并修正为 $$\frac{\partial^2 \log p(x\mid\theta)}{\partial\theta^2}$$。
-   <strong>P15（二维正态 Fisher 信息矩阵错误）</strong>：原课件对 $$\theta=(\mu,\sigma^2)$$ 将 Fisher 信息矩阵误写为 $$\mathrm{diag}(1/\sigma^2,\; 1/\sigma^2)$$ 并得 $$\pi_J(\theta)=1/\sigma^2$$。正文已严格推导并修正：在 $$(\mu,\sigma^2)$$ 参数化下 $$I_{22}=\frac{1}{2\sigma^4}$$，$$\pi_J(\mu,\sigma^2)\propto 1/\sigma^3$$；在 $$(\mu,\sigma)$$ 参数化下 $$I_{22}=\frac{2}{\sigma^2}$$，$$\pi_J(\mu,\sigma)\propto 1/\sigma^2$$。
-   <strong>P17（互信息积分权重与记号混用）</strong>：原课件将互信息误写为 $$\int\pi(\theta)\int p(\theta\mid t)\log\frac{p(\theta\mid t)}{p(\theta)}\,d\theta\,dt$$，外层关于 $$t$$ 积分错用 $$\pi(\theta)$$ 且混用 $$\pi(\theta)$$ 与 $$p(\theta)$$。正文已修正为 $$I(\theta;T)=\int p(t)\int p(\theta\mid t)\log\frac{p(\theta\mid t)}{\pi(\theta)}\,d\theta\,dt$$。
-   <strong>P20–P21（参数记号与先验占优条件）</strong>：P20 末尾多出 “Then” 且把 $$\mu$$ 误写为 $$\theta$$；P21 漏写名词 estimator，且将先验占优条件写为 $$\sigma^2 > \tau^2$$。正文已统一参数记号为 $$\mu$$，并将先验均值权重超过 $$1/2$$ 的条件修正为样本均值方差与先验方差的比较 $$\sigma^2/n > \tau^2$$。
-   <strong>P22–P23（双样本二项符号与下标错误）</strong>：P22 左侧写 $$f(\theta_1,\theta_2\mid x_1,x_2)$$ 右侧写 $$p_1,p_2$$；P23 省略归一化常数却写等号 $$=$$、$$f(p_2\mid x_1)$$ 条件下标错为 $$x_1$$、且 $$\tau_b=P_{2,b}-P_{1,b}$$ 与 P22 的 $$\tau=p_1-p_2$$ 反号。正文已统一为 $$(p_1,p_2)$$、补全 Beta 分布、修正为 $$f(p_2\mid x_2)$$ 与 $$\tau_b=P_{1,b}-P_{2,b}$$。
-   <strong>P24, P26, P29（排版与拼写笔误）</strong>：P24 出现排版乱码 “$$-1\alpha$$ Bayesian interval ... interval then”；P26 与 P29 两处将 confidence 拼作 conference。正文已修正为 “$$1-\alpha$$ Bayesian interval” 及 “confidence sets / confidence interval”。
-   <strong>P35（后验均值与方差公式错漏）</strong>：原课件后验均值 $$\delta^B(\bar{x})$$ 第一项漏乘先验均值 $$\mu$$；后验方差错排为 $$\frac{\sigma^2\tau^2}{\sigma^2\tau^2}\sigma^2+n\tau^2$$。正文已修正为 $$\delta^B(\bar{x})=\frac{\sigma^2}{\sigma^2+n\tau^2}\mu+\frac{n\tau^2}{\sigma^2+n\tau^2}\bar{x}$$ 与 $$\operatorname{Var}(\theta\mid\bar{x})=\frac{\sigma^2\tau^2}{\sigma^2+n\tau^2}$$。
-   <strong>P40（重要性抽样目标核误述）</strong>：原课件写 “Let $$q(\theta\mid y)$$ be proportional to $$g(\theta\mid y)$$”，且括号错排为 $$E(h(\theta\mid y))$$。正文已修正为 $$q(\theta\mid y)\propto p(\theta\mid y)$$（未归一化目标后验密度）及 $$\mathbb{E}[h(\theta)\mid y]$$。
-   <strong>P42–P44（MCMC 符号与拼写笔误）</strong>：P42 下标误大写为 $$\theta_J^t$$；P43 对称性写成了恒等式 $$J_t(\theta_b\mid\theta_a)=J_t(\theta_b\mid\theta_a)$$；P44 写 “draw $$\theta$$” 及 “sumping rules”。正文已修正为 $$\theta_j^t$$、$$J_t(\theta_b\mid\theta_a)=J_t(\theta_a\mid\theta_b)$$、“draw $$\theta^*$$” 及 “jumping rules”。

## 6.9 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch06-01.html) · [速查与勘误](/statistics/ch06-08.html)</p>

<h3 id="hw11q1" markdown="span">HW11 第 1 题　三种共轭模型的 Bayes 风险</h3>

在平方误差损失下，分别求下列模型中未知参数的 Bayes 估计与 Bayes 风险。超参数已知，形状、率和方差参数均为正。

**(a)**

$$X\mid p\sim\mathrm{Binomial}(n,p)$$，$$p\sim\mathrm{Beta}(\alpha,\beta)$$。

**(b)**

$$X\mid\lambda\sim\mathrm{Poisson}(\lambda)$$，$$\lambda\sim\mathrm{Gamma}(\alpha,\beta)$$，$$\beta$$ 为率。

**(c)**

$$X\mid\theta\sim N(\theta,\sigma^2)$$，$$\sigma^2$$ 已知，$$\theta\sim N(a,b^2)$$。

<details class="hint" markdown="1">
<summary>查看提示</summary>

先计算给定数据的最小后验风险，再对数据的边缘分布求期望。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

> **[后验均值（第 6 讲 P8）](/statistics/ch06-02.html#c86)**
>
> 三种模型的后验二阶矩都有限。后验平方损失等于后验方差加上行动与后验均值之差的平方，因此均值最优。

平方误差损失 $$L(\theta,\delta) = (\theta - \delta)^2$$ 下，Bayes estimator 为后验均值 $$\delta^\pi(X) = E(\theta \mid X)$$，后验风险为后验方差 $$\operatorname{Var}(\theta \mid X)$$，故 Bayes risk 为

$$
B(\pi,\delta^\pi) = E_X\big[\operatorname{Var}(\theta \mid X)\big] = E_\pi\big[R(\theta,\delta^\pi)\big].
$$

> **[共轭更新（第 6 讲 P19）](/statistics/ch06-04.html#c94)**
>
> 把先验和似然相乘后，先将与未知参数无关的项提出，再从剩下的核识别分布族。

<strong>a)</strong> $$X \sim \mathrm{Binomial}(n,p)$$，$$p \sim \mathrm{Beta}(\alpha,\beta)$$。后验满足

$$
\pi(p \mid X) \propto p^X(1-p)^{n-X}\cdot p^{\alpha-1}(1-p)^{\beta-1} = p^{X+\alpha-1}(1-p)^{n-X+\beta-1},
$$

即 $$p \mid X \sim \mathrm{Beta}(X+\alpha,\; n-X+\beta)$$。$$\therefore$$ Bayes estimator 为

$$
\delta^\pi(X) = E(p \mid X) = \frac{X + \alpha}{n + \alpha + \beta}.
$$

计算频率风险 $$R(p,\delta^\pi) = \operatorname{Var}_p(\delta^\pi) + \big(E_p(\delta^\pi) - p\big)^2$$：

$$
R(p,\delta^\pi) = \frac{np(1-p) + \big(\alpha - (\alpha+\beta)p\big)^2}{(n+\alpha+\beta)^2} = \frac{np(1-p) + (\alpha+\beta)^2\!\left(p - \frac{\alpha}{\alpha+\beta}\right)^2}{(n+\alpha+\beta)^2}.
$$

对 $$p \sim \mathrm{Beta}(\alpha,\beta)$$ 取期望，利用 $$\operatorname{Var}(p) = \frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}$$ 与 $$E[p(1-p)] = E[p](1-E[p]) - \operatorname{Var}(p) = \frac{\alpha\beta}{(\alpha+\beta)(\alpha+\beta+1)}$$，得 Bayes risk：

$$
B(\pi,\delta^\pi) = \frac{n\cdot\frac{\alpha\beta}{(\alpha+\beta)(\alpha+\beta+1)} + (\alpha+\beta)^2\cdot\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}}{(n+\alpha+\beta)^2} = \frac{\alpha\beta}{(\alpha+\beta)(\alpha+\beta+1)(n+\alpha+\beta)}.
$$

> **[后验风险与 Bayes 风险（第 7 讲 P22–24）](/statistics/ch07-05.html#c117)**
>
> 上一问先对参数求平均。下一问用等价的次序，先给定数据最小化，再对先验预测分布求平均。两种次序可交换，因为损失非负。

<strong>b)</strong> $$X \sim \mathrm{Poisson}(\lambda)$$，$$\lambda \sim \mathrm{Gamma}(\alpha,\beta)$$（率参数 $$\beta$$）。后验满足

$$
\pi(\lambda \mid X) \propto \lambda^X e^{-\lambda}\cdot \lambda^{\alpha-1}e^{-\beta\lambda} = \lambda^{X+\alpha-1}e^{-(\beta+1)\lambda} \;\Rightarrow\; \lambda \mid X \sim \mathrm{Gamma}(X+\alpha,\; \beta+1).
$$

$$\therefore$$ Bayes estimator 为

$$
\delta^\pi(X) = E(\lambda \mid X) = \frac{X + \alpha}{\beta + 1}.
$$

后验方差为 $$\operatorname{Var}(\lambda \mid X) = \frac{X+\alpha}{(\beta+1)^2}$$。由全期望公式 $$E[X] = E[E(X \mid \lambda)] = E[\lambda] = \frac{\alpha}{\beta}$$，得 Bayes risk：

$$
B(\pi,\delta^\pi) = E_X\big[\operatorname{Var}(\lambda \mid X)\big] = \frac{E[X] + \alpha}{(\beta+1)^2} = \frac{\frac{\alpha}{\beta} + \alpha}{(\beta+1)^2} = \frac{\alpha}{\beta(\beta+1)}.
$$

（注：若 $$\mathrm{Gamma}(\alpha,\beta)$$ 采用尺度参数 $$\beta$$，将上式 $$\beta$$ 换为 $$1/\beta$$，即 $$\delta^\pi(X) = \frac{\beta(X+\alpha)}{\beta+1}$$，$$B(\pi,\delta^\pi) = \frac{\alpha\beta^2}{\beta+1}$$。）

<strong>c)</strong> $$X \sim N(\theta,\sigma^2)$$（$$\sigma^2$$ 已知），$$\theta \sim N(a,b^2)$$。由正态共轭先验知 $$\theta \mid X \sim N(\mu_{\mathrm{post}}, v_{\mathrm{post}})$$，其中精度相加：

$$
v_{\mathrm{post}} = \left(\frac{1}{\sigma^2} + \frac{1}{b^2}\right)^{-1} = \frac{b^2\sigma^2}{b^2 + \sigma^2}, \qquad \mu_{\mathrm{post}} = \frac{b^2}{b^2 + \sigma^2}X + \frac{\sigma^2}{b^2 + \sigma^2}a.
$$

$$\therefore$$ Bayes estimator 为

$$
\delta^\pi(X) = \frac{b^2}{b^2 + \sigma^2}X + \frac{\sigma^2}{b^2 + \sigma^2}a.
$$

因后验方差 $$v_{\mathrm{post}}$$ 与 $$X$$ 无关，Bayes risk 为

$$
B(\pi,\delta^\pi) = E_X\big[\operatorname{Var}(\theta \mid X)\big] = \frac{b^2\sigma^2}{b^2 + \sigma^2}.
$$

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 6 讲 P19](/statistics/ch06-04.html#L6-19) [第 6 讲 P9](/statistics/ch06-02.html#L6-9) [第 6 讲 P20–21](/statistics/ch06-04.html#L6-20) [第 7 讲 P22–24](/statistics/ch07-05.html#L7-22)</p>

<h3 id="L6-more" markdown="span">其他讲次的关联作业</h3>

-   [HW10 第 5 题　正态收缩估计的风险](/statistics/ch07-08.html#hw10q5)
-   [HW11 第 3 题　伯努利参数的极小极大估计](/statistics/ch07-08.html#hw11q3)
