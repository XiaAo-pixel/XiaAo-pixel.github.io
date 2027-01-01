---
layout: note
kind: note
title: "第五章　区间估计"
course: statistics
order: 5
date: 2027-01-01
---

## 5.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=3) · [速查与勘误](/statistics/ch05-08.html) · [精选作业](/statistics/ch05-09.html)</p>

<h3 id="L5-1" markdown="span">P1　区间估计（Interval Estimation）</h3>

**导言：从点估计、假设检验走向区间估计**

<p class="muted" markdown="span">Lecture 5 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 5: Interval Estimation（区间估计）</strong>。

在前面的课程里，我们已经掌握了统计推断的前两块拼图：

-   在 <strong>Lecture 3（Point Estimation）</strong> 中，我们用一个具体的数值 $$\hat{\theta}(X)$$ 去猜未知参数 $$\theta$$ 的真值。但一个单点估计量好比“只报一个数字”，它并没有告诉我们这个猜测的<strong>误差范围有多大、把握有多高</strong>。
-   在 <strong>Lecture 4（Hypothesis Testing）</strong> 中，我们学会了给定零假设 $$H_0:\theta=\theta_0$$ 时，如何在控制 <strong>significance level</strong>（显著性水平 $$\alpha$$）的前提下作出“拒绝”或“不拒绝”的二元决策。

而今天的 <strong>Interval Estimation</strong>，正是把前两讲融会贯通的一讲：我们不再只给出一个孤零零的点，而是用样本构造一个随机区间 $$[L(X), U(X)]$$，同时回答<strong>“估计值大概在哪里”</strong>与<strong>“这个估计有多精确”</strong>两个核心问题。

下面这张全景知识地图帮你一眼串联起全讲 36 页、6 大模块的逻辑脉络：

![区间估计知识结构图 · 图 1](fig/lecture-05-01.png){: width="1500" height="1144" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与分位数记号提示**

为延续 Lecture 4 的严谨体系并避免前后公式混淆，本讲义全程作出如下统一约定：

1.  <strong>下侧分位数记号（Lower-Tail Quantiles）</strong>：对标准正态分布 $$Z \sim N(0,1)$$，记 $$z_q = \Phi^{-1}(q)$$ 满足 $$P(Z \le z_q) = q$$。因此当 $$0 < \alpha < 1/2$$ 时，常用的双侧正临界值为正数 $$z_{1-\alpha/2} > 0$$（如 $$\alpha=0.05$$ 时 $$z_{0.975} \approx 1.96$$），满足 $$P(\vert Z\vert \le z_{1-\alpha/2}) = 1-\alpha$$。同理，自由度为 $$\nu$$ 的 $$t$$ 分布与卡方分布下侧 $$q$$ 分位数统一记作 $$t_{\nu, q}$$ 与 $$\chi^2_{\nu, q}$$。
2.  <strong>与上侧分位数教材记号的对应</strong>：部分教材或参考资料（例如 Casella &amp; Berger 的部分章节）偶尔改用上侧分位数 $$z_{\alpha/2}$$ 或 $$t_{n-1,\alpha}$$ 表示同一个正临界值。阅读不同文献时，务必先核对下标代表左侧累积概率还是右侧尾概率。
3.  <strong>对数与估计量记号</strong>：统计学中 $$\log$$ 默认表示自然对数 $$\ln$$；总样本 Fisher 信息量记为 $$\mathcal{I}_n(\theta) = -\mathbb{E}_\theta[\ell''(\theta; X)]$$，标准误估计记为 $$\widehat{\mathrm{se}} = 1/\sqrt{\mathcal{I}_n(\hat{\theta}_n)}$$。

</div>

<h3 id="L5-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 36 页（<strong>P1–P36</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   全讲从覆盖率出发，依次介绍四种构造方法、区间长度与检验的关系。课件页码沿用原版，勘误见附录。
-   11 月 16 日课后，老师说明考试主要围绕课堂内容和作业。

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW9 Q1–5、HW10 Q2、Q4。重点练单、双侧检验反演，正态及非正态枢轴，方差比与标准差比区间。HW9 Q2(a) 还用到 P24–25 的似然比反演。</p>

<p class="review teal" markdown="span"><strong>课堂提醒</strong> 11 月 16 日课上，老师提醒，P22–23 若指定 Score，分母保留 $$p$$。若只要求给出一种大样本近似区间，也可在适用条件下用 Wald。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> P9–11 检验反演与 P15–16 枢轴量，P20 二项比例近似区间。</p>

<p class="review teal" markdown="span"><strong>课堂回顾</strong> P3–4 覆盖概率与置信系数，P8 概率不等式法。P19 Delta 方法另见 HW9 Q2(b)。</p>

<p class="review slate" markdown="span"><strong>没多讲</strong> P26–29、P35–36 只提过长度比较与效应大小。P30–34 的定理及优化未讲。</p>

<p class="review teal" markdown="span"><strong>证明范围</strong> P9–10 重点练从接受域反推置信集。11 月 16 日课上，老师给出了逆向结论，略过证明，未要求自证。</p>

<p class="review crimson" markdown="span"><strong>作业重点</strong> P24–25 未单讲。HW9 Q2(a) 要求反演 LRT，用 Wilks 近似时注明渐近性质。</p>

<h3 id="L5-modules" markdown="span">按课件页码阅读</h3>

-   [P2–6　核心概念与基础例题](/statistics/ch05-02.html)
-   [P7–8　四大构造方法总览与概率不等式法](/statistics/ch05-03.html)
-   [P9–14　检验反演法](/statistics/ch05-04.html)
-   [P15–18　枢轴量法](/statistics/ch05-05.html)
-   [P19–25　大样本近似法](/statistics/ch05-06.html)
-   [P26–36　区间评价、最优长度与假设检验对比](/statistics/ch05-07.html)

<details class="review-list" markdown="1">
<summary>重点页码（9 处）</summary>

-   [P9–10　Duality Theorem：假设检验接受域与置信集的对偶定理](/statistics/ch05-04.html#L5-9)
-   [P11　例题：反演双侧 Likelihood Ratio Test (LRT)](/statistics/ch05-04.html#L5-11)
-   [P12–14　One-Sided Confidence Intervals（单侧置信区间）](/statistics/ch05-04.html#L5-12)
-   [P15　Pivot（枢轴量）的定义与构造原理](/statistics/ch05-05.html#L5-15)
-   [P16　Example 1：正态总体均值的精确 Pivot 区间](/statistics/ch05-05.html#L5-16)
-   [P17–18　Example 2：$$\mathrm{Uniform}(0,\theta)$$ 的枢轴量构造](/statistics/ch05-05.html#L5-17)
-   [P19　Delta Method（德尔塔方法）](/statistics/ch05-06.html#L5-19)
-   [P20　基于 MLE 的 Wald-type Confidence Interval 及 $$\tau(\theta)$$ 的推广](/statistics/ch05-06.html#L5-20)
-   [P24–25　Likelihood Ratio Statistic 置信集与三大渐近区间横向对比](/statistics/ch05-06.html#L5-24)

</details>

<h3 id="L5-cards" markdown="span">知识卡索引</h3>

-   [定义　集合估计、区间估计与区间估计量（Set / Interval Estimate &amp; Estimator）](/statistics/ch05-02.html#c73)
-   [定义　覆盖概率与置信系数（Coverage Probability &amp; Confidence Coefficient）](/statistics/ch05-02.html#c74)
-   [结论　Hoeffding's Inequality（霍夫丁不等式）](/statistics/ch05-03.html#c75)
-   [结论　Theorem（假设检验接受域与置信集的对偶定理 / Test–Confidence Set Duality）](/statistics/ch05-04.html#c76)
-   [定义　枢轴量（Pivot / Pivotal Quantity）](/statistics/ch05-05.html#c77)
-   [结论　Theorem（Delta Method）](/statistics/ch05-06.html#c78)
-   [定义　基于 Score Statistic 的渐近置信集（P22）](/statistics/ch05-06.html#c79)
-   [定义　基于 LRT 与 Wilks' Theorem 的渐近置信集（P24）](/statistics/ch05-06.html#c80)
-   [定义　单峰密度函数（Unimodal Density Function，P29）](/statistics/ch05-07.html#c81)
-   [结论　Theorem 9.3.2（单峰密度最短置信区间定理）](/statistics/ch05-07.html#c82)

## 5.2 覆盖率与置信系数

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=5) · [本讲导学](/statistics/ch05-01.html) · [速查与勘误](/statistics/ch05-08.html) · [精选作业](/statistics/ch05-09.html)</p>

<p id="L5-m1" class="stats-module" markdown="span">模块 1　·　P2–6　·　Core Definitions &amp; Uniform Interval Estimator</p>

本模块对应课程第 2 至 6 页。我们先建立区间估计最底层的语言体系：什么是随机区间与固定估计、什么是 <strong>coverage probability</strong> 与 <strong>confidence coefficient</strong>，然后立即通过一个经典的 $$\mathrm{Uniform}(0,\theta)$$ 反例，看清“最坏情况下的保证”究竟有多严格。

<h3 id="L5-2" markdown="span">P2　Interval Estimation、Interval Estimate 与 Interval Estimator</h3>

<div id="c73" class="definition" markdown="1">

<h4 markdown="span">定义　集合估计、区间估计与区间估计量（Set / Interval Estimate &amp; Estimator）</h4>

设样本 $$X = (X_1,\dots,X_n)$$ 服从由未知参数 $$\theta \in \Theta$$ 决定的分布族 $$\{P_\theta : \theta \in \Theta\}$$。

1.  <strong><strong>Interval Estimation</strong>（或 <strong>Set Estimation</strong>）</strong>：推断结论是一个集合归属陈述 $$\theta \in \mathcal{C}$$，其中 $$\mathcal{C} = \mathcal{C}(x) \subset \Theta$$ 是由观测数据 $$X = x$$ 唯一确定的集合。
2.  <strong><strong>Interval Estimate</strong>（区间估计值）</strong>：对实值参数 $$\theta$$ 而言，若存在两个只依赖样本的函数 $$L(x)$$ 和 $$U(x)$$ 满足对一切样本 $$x$$ 都有 $$L(x) \le U(x)$$，那么当观测到具体数据 $$X=x$$ 时，所作出的推断 $$L(x) \le \theta \le U(x)$$（即闭区间 $$[L(x), U(x)]$$）称为一个 <strong>interval estimate</strong>。
3.  <strong><strong>Interval Estimator</strong>（区间估计量）</strong>：把具体观测值 $$x$$ 替换回随机样本 $$X$$，得到的随机区间 $$[L(X), U(X)]$$ 称为一个 <strong>interval estimator</strong>。

</div>

<div class="supp" markdown="1">

**直觉　靶心是固定的，套圈才是随机的**

同学们在初学区间估计时，最容易混淆的就是<strong>谁在随机变动</strong>。不妨把频率学派（Frequentist）的设定想象成一场“套圈游戏”：

-   未知参数 $$\theta$$ 是牢牢钉在地面上的<strong>靶心</strong>——它虽然未知，但是一个<strong>固定常数</strong>，不会自己跑来跑去。
-   随机样本 $$X$$ 决定了你每次扔出去的<strong>套圈 $$[L(X), U(X)]$$</strong>——换一批抽样数据，左右端点就会跟着跳动。

因此，在拿到数据<strong>之前</strong>，我们可以谈论随机区间 $$[L(X), U(X)]$$ 套住靶心 $$\theta$$ 的概率；但一旦拿到具体数据 $$x$$ 并算出 $$[L(x), U(x)] = [1.2, 3.8]$$，套圈已经落地，$$\theta$$ 要么在里面（概率为 $$1$$），要么不在里面（概率为 $$0$$），千万不要说“$$\theta$$ 落在 $$[1.2, 3.8]$$ 内的概率是 $$95\%$$”。

</div>

<h3 id="L5-3" markdown="span">P3–4　Coverage Probability 与 Confidence Coefficient</h3>

11 月 11 日课上，老师把覆盖概率和置信系数分开讨论。固定参数 $$\theta$$，看重复抽样得到的区间有多大概率盖住它。再对所有 $$\theta$$ 取下确界，才得到这套方法的置信系数。

既然区间是一个随机的“套圈”，我们怎样衡量一个区间估计量套得准不准？这就引出了两个核心指标：

<div id="c74" class="definition" markdown="1">

<h4 markdown="span">定义　覆盖概率与置信系数（Coverage Probability &amp; Confidence Coefficient）</h4>

对于实值参数 $$\theta \in \Theta$$ 的一个 <strong>interval estimator</strong> $$[L(X), U(X)]$$（或一般集合估计量 $$C(X)$$）：

1.  <strong><strong>Coverage Probability</strong>（覆盖概率）</strong>：在真实参数为 $$\theta$$ 时，随机区间覆盖 $$\theta$$ 的概率，即作为 $$\theta$$ 的函数：

    $$
    P_\theta\big(\theta \in [L(X), U(X)]\big).
    $$

2.  <strong><strong>Confidence Coefficient</strong>（置信系数）</strong>：覆盖概率在整个参数空间 $$\Theta$$ 上的下确界（最坏情况下的保底覆盖率）：

    $$
    \inf_{\theta \in \Theta} P_\theta\big(\theta \in [L(X), U(X)]\big).
    $$

3.  <strong><strong>$$1-\alpha$$ Confidence Interval</strong>（$$1-\alpha$$ 置信区间）</strong>：当区间估计量连同其置信系数一起报告时，常称为 <strong>confidence interval</strong>。若其 <strong>confidence coefficient</strong> 等于（或在宽松语境下不少于）$$1-\alpha$$，则称其为 <strong>$$1-\alpha$$ confidence interval</strong>（其中 $$1-\alpha$$ 称为 <strong>confidence level</strong>）。

</div>

<aside class="stats-lab" id="lab-L5-3" data-lab="L5-3" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>95% 的区间会次次命中吗？</h4>

固定真值 0 和同一批 36 次抽样。切换置信水平，看看哪些区间刚好够到真值。

<div data-experiment hidden>
<div data-control><button type="button" data-case="0" aria-pressed="false">90%</button><button type="button" data-case="1" aria-pressed="true">95%</button><button type="button" data-case="2" aria-pressed="false">99%</button></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

每次从 N(0,1) 模拟一个样本均值，向两侧各延伸相应的标准正态分位数。一次抽样得到的区间要么覆盖真值，要么错过。95% 描述重复使用这套方法时的长期覆盖率。

[相关知识卡　覆盖概率与置信系数（Coverage Probability &amp; Confidence Coefficient）](/statistics/ch05-02.html#c74)

</details>

</aside>

<div class="supp" markdown="1">

**直觉　为什么要取 $$\inf_\theta$$？与 Lecture 4 中的 size 有什么联系？**

在实际问题中，我们并不知道真正的 $$\theta$$ 是多少。如果一个区间只在 $$\theta=0$$ 时覆盖率达到 $$95\%$$，而在 $$\theta=10$$ 时覆盖率暴跌到 $$10\%$$，那么你就无法向别人保证“不管真值在哪里，我的区间都至少有 $$95\%$$ 的把握”。

这和 <strong>Lecture 4</strong> 中定义复合零假设检验的 <strong>size</strong> 完全是同一枚硬币的两面：

-   在假设检验中，为了控制误报率，我们要求最坏情况的第一类错误上确界 $$\sup_{\theta \in \Theta_0} \beta(\theta) \le \alpha$$；
-   在区间估计中，为了保住覆盖率，我们考察最坏情况的覆盖概率下确界 $$\inf_{\theta \in \Theta} P_\theta(\theta \in C(X))$$。

</div>

<h3 id="L5-5" markdown="span">P5–6　Example 9.1.6：$$\mathrm{Uniform}(0,\theta)$$ 的两种区间估计对比</h3>

下面这道教材经典例题（Casella &amp; Berger Example 9.1.6）非常巧妙：它用两个长得很像的区间，直观演示了为什么有些区间虽然“看起来合理”，置信系数却直接崩盘到 $$0$$。

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 9.1.6（Uniform Interval Estimator）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(0, \theta)$$，其中参数 $$\theta \in (0, \infty)$$ 未知，令次序统计量 $$Y = X_{(n)} = \max_{1 \le i \le n} X_i$$。请分别计算以下两个 <strong>interval estimator</strong> 的 <strong>coverage probability</strong> 与 <strong>confidence coefficient</strong>：

1.  乘法（尺度）型区间：$$[aY,\; bY]$$，其中常数满足 $$1 \le a < b$$；
2.  加法（平移）型区间：$$[Y+c,\; Y+d]$$，其中常数满足 $$0 \le c < d$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：先求 $$Y = X_{(n)}$$ 与标准化量 $$T = Y/\theta$$ 的分布**

因为 $$X_1,\dots,X_n$$ 独立同分布于 $$\mathrm{Uniform}(0,\theta)$$，所以对任意 $$y \in [0,\theta]$$，最大值的分布函数为

$$
F_Y(y) = P_\theta(X_{(n)} \le y) = \prod_{i=1}^n P_\theta(X_i \le y) = \left(\frac{y}{\theta}\right)^n.
$$

对 $$y$$ 求导，得到 $$Y$$ 的概率密度函数（pdf）：

$$
f_Y(y) = \frac{n y^{n-1}}{\theta^n}, \qquad 0 \le y \le \theta.
$$

接着做一个非常关键的尺度变换，令 $$T = Y/\theta$$。显然 $$T \in [0,1]$$，且对任意 $$t \in [0,1]$$：

$$
F_T(t) = P_\theta\!\left(\frac{Y}{\theta} \le t\right) = P_\theta(Y \le t\theta) = t^n \implies f_T(t) = n t^{n-1}, \qquad 0 \le t \le 1.
$$

注意：随机变量 $$T$$ 的分布完全不依赖未知参数 $$\theta$$（这其实就是第 4 模块要讲的 <strong>pivot</strong> 思想！）。

**Step 2：计算乘法型区间 $$[aY, bY]$$（$$1 \le a < b$$）的覆盖率与置信系数**

把事件 $$\theta \in [aY, bY]$$ 改写成关于 $$T = Y/\theta$$ 的不等式：

$$
aY \le \theta \le bY \iff \frac{1}{b} \le \frac{Y}{\theta} \le \frac{1}{a} \iff \frac{1}{b} \le T \le \frac{1}{a}.
$$

因为 $$1 \le a < b$$，区间 $$[1/b, 1/a]$$ 完全落在 $$T$$ 的支撑集 $$[0,1]$$ 内部。直接积分（或用分布函数相减）得：

$$
P_\theta\big(\theta \in [aY, bY]\big) = P_\theta\!\left(\frac{1}{b} \le T \le \frac{1}{a}\right) = \int_{1/b}^{1/a} n t^{n-1}\,dt = \left(\frac{1}{a}\right)^n - \left(\frac{1}{b}\right)^n.
$$

这个覆盖概率<strong>是一个与 $$\theta$$ 无关的常数</strong>，因此对所有 $$\theta \in (0,\infty)$$ 取下确界后依然等于它本身：

$$
\text{Confidence Coefficient of } [aY, bY] = \inf_{\theta > 0} P_\theta\big(\theta \in [aY, bY]\big) = \left(\frac{1}{a}\right)^n - \left(\frac{1}{b}\right)^n.
$$

**Step 3：计算加法型区间 $$[Y+c, Y+d]$$（$$0 \le c < d$$）的覆盖率与置信系数**

同样把事件 $$\theta \in [Y+c, Y+d]$$ 改写成关于 $$T = Y/\theta$$ 的不等式：

$$
Y+c \le \theta \le Y+d \iff \theta - d \le Y \le \theta - c \iff 1 - \frac{d}{\theta} \le T \le 1 - \frac{c}{\theta}.
$$

当 $$\theta \ge d$$ 时，下限 $$1 - d/\theta \ge 0$$ 且上限 $$1 - c/\theta \le 1$$，因此：

$$
P_\theta\big(\theta \in [Y+c, Y+d]\big) = P_\theta\!\left(1 - \frac{d}{\theta} \le T \le 1 - \frac{c}{\theta}\right) = \left(1 - \frac{c}{\theta}\right)^n - \left(1 - \frac{d}{\theta}\right)^n.
$$

（严谨起见补充说明：若 $$0 < \theta < c$$，事件概率为 $$0$$；若 $$c \le \theta < d$$，下限截断为 $$0$$，概率为 $$(1-c/\theta)^n$$。要算下确界，我们只需关注 $$\theta \to \infty$$ 时的极限行为。）

观察当 $$\theta \to \infty$$ 时会发生什么：$$\frac{c}{\theta} \to 0$$ 且 $$\frac{d}{\theta} \to 0$$，于是

$$
\lim_{\theta \to \infty} \left[\left(1 - \frac{c}{\theta}\right)^n - \left(1 - \frac{d}{\theta}\right)^n\right] = 1^n - 1^n = 0.
$$

由于概率非负，所以加法型区间的 <strong>confidence coefficient</strong> 为

$$
\inf_{\theta > 0} P_\theta\big(\theta \in [Y+c, Y+d]\big) = 0.
$$

</details>

<div class="supp" markdown="1">

**直觉　为什么加法型区间会彻底失效？**

在 $$\mathrm{Uniform}(0,\theta)$$ 中，$$\theta$$ 是一个<strong>尺度参数（scale parameter）</strong>：当 $$\theta$$ 从 $$1$$ 放大到 $$10^6$$ 时，样本最大值 $$Y$$ 与真值 $$\theta$$ 之间的典型差距 $$\theta - Y \approx \theta/n$$ 也会成比例地放大到原来的 $$10^6$$ 倍。

-   加法区间 $$[Y+c, Y+d]$$ 的宽度始终被锁死在常数 $$d-c$$。当 $$\theta$$ 变得极大时，这个宽度相对于 $$\theta - Y$$ 就像拿一把 1 厘米的尺子去套一头大象，覆盖概率自然趋近于 $$0$$；
-   而乘法区间 $$[aY, bY]$$ 的宽度 $$(b-a)Y$$ 会随着样本的量级同比例缩放，完美匹配尺度族的几何结构，因此覆盖率恒定不掉链子！

</div>

## 5.3 区间构造与概率不等式

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=9) · [本讲导学](/statistics/ch05-01.html) · [速查与勘误](/statistics/ch05-08.html) · [精选作业](/statistics/ch05-09.html)</p>

<p id="L5-m2" class="stats-module" markdown="span">模块 2　·　P7–8　·　Four Construction Methods &amp; Probability Inequalities</p>

前面我们只是在“检验”别人给好的区间行不行；从本模块开始，我们要系统学习<strong>怎么自己造出满足 $$1-\alpha$$ 要求的置信区间</strong>。本模块对应课程第 7 至 8 页。

<h3 id="L5-7" markdown="span">P7　Four Construction Methods：区间构造四大路线全景导航</h3>

本讲系统梳理了构造置信区间的四种核心方法。我们先用一张表建立全局视野，弄清每种方法分别在什么场景下登场：

| 构造方法 | 核心思路 | 精确性 | 主要优缺点与适用场景 |
| :--- | :--- | :--- | :--- |
| 1. <strong>Probability Inequalities</strong> | 利用 Hoeffding、Chebyshev 等集中不等式给出误差上界 | <strong>有限样本精确</strong>（保守 $$\ge 1-\alpha$$） | 几乎不依赖具体分布形状（仅需有界或方差），但区间通常偏宽。 |
| 2. <strong>Inverting a Test</strong> | 把每个候选 $$\theta_0$$ 做假设检验，收集所有未拒绝的 $$\theta_0$$ | 取决于所反演的检验 | 最具一般性的普适框架；可将双侧/单侧检验直接搬运为区间。 |
| 3. <strong>Pivots</strong> | 构造含 $$\theta$$ 但分布完全不依赖 $$\theta$$ 的量 $$Q(X,\theta)$$ | <strong>有限样本精确</strong> | 最优雅、最常用（如正态 $$Z$$/$$t$$ 区间），但并非总能找到精确枢轴量。 |
| 4. <strong>Large Sample Approximations</strong> | 利用 MLE 渐近正态性、Delta Method、Score 或 LRT | <strong>大样本渐近</strong>（$$n \to \infty$$） | 通用性强，无需精确枢轴量，但小样本覆盖率可能偏离名义 $$1-\alpha$$。 |

<div class="supp" markdown="1">

**直觉　构造可行性 vs. 最优性：全讲的前后呼应**

在刚接触四大构造方法时，我们的首要目标是先把<strong>覆盖概率达到 $$1-\alpha$$</strong> 的合法置信区间造出来，因此暂时搁置“哪条区间最短”的最优性问题；精读最后一部分（<strong>Module 6，P26–34</strong>）保留原课件的补充推导，借助单峰密度最短区间定理（<strong>Theorem 9.3.2</strong>）系统回答如何在众多合法区间中挑出长度（或期望长度）最短的那一个。

</div>

<h3 id="L5-8" markdown="span">P8　Probability Inequality Methods：Hoeffding's Inequality</h3>

<p class="review teal" markdown="span"><strong>课堂提醒</strong> 11 月 16 日课上，老师说这类题“考试不好考”。做题时先把尾概率上界压到 $$\alpha$$，再反解区间半径。</p>

第一条路线非常简单直接：如果我们能控制估计量 $$\hat{\theta}$$ 偏离真值 $$\theta$$ 超过 $$\epsilon$$ 的概率上界，就能立刻反解出一个绝对可靠的有限样本置信区间。其中最著名的工具是 <strong>Hoeffding's Inequality</strong>：

<div id="c75" class="theorem" markdown="1">

<h4 markdown="span">结论　Hoeffding's Inequality（霍夫丁不等式）</h4>

设 $$X_1, \dots, X_n$$ 为相互独立的随机变量，且每个 $$X_i$$ 严格有界于区间 $$[a_i, b_i]$$（即 $$P(a_i \le X_i \le b_i) = 1$$）。记样本均值 $$\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$$，则对任意 $$t > 0$$，有

$$
P\!\left(\left\vert\bar{X} - \mathbb{E}(\bar{X})\right\vert \ge t\right) \le 2 \exp\!\left( -\frac{2 n^2 t^2}{\sum_{i=1}^n (b_i - a_i)^2} \right).
$$

（注：将左侧不等号改为 $$>$$ 时依然成立，且上界不变。）

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　用 Hoeffding's Inequality 构造 Bernoulli 比例的有限样本置信区间</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(p)$$，其中 $$p \in [0,1]$$ 未知。记 $$\hat{p} = \bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$$。请利用 <strong>Hoeffding's Inequality</strong>，构造一个对任意样本量 $$n \ge 1$$ 都严格保证覆盖率至少为 $$1-\alpha$$ 的置信区间 $$C = (\hat{p} - \epsilon_n,\; \hat{p} + \epsilon_n)$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：对齐 Hoeffding's Inequality 的有界条件**

在 $$\mathrm{Bernoulli}(p)$$ 模型中，$$X_i \in \{0,1\}$$，所以 $$X_i$$ 严格落在区间 $$[a_i, b_i] = [0,1]$$ 内，且 $$\mathbb{E}(\bar{X}) = p$$。此时每个区间的长度都是 $$b_i - a_i = 1$$，因此分母为

$$
\sum_{i=1}^n (b_i - a_i)^2 = \sum_{i=1}^n 1^2 = n.
$$

**Step 2：代入不等式并令右端误差上界等于 $$\alpha$$**

将 $$t = \epsilon_n$$ 代入 <strong>Hoeffding's Inequality</strong>，得：

$$
P_p(\vert\hat{p} - p\vert > \epsilon_n) \le P_p(\vert\hat{p} - p\vert \ge \epsilon_n) \le 2 \exp\!\left(-\frac{2 n^2 \epsilon_n^2}{n}\right) = 2 e^{-2 n \epsilon_n^2}.
$$

为了保证第一类失败概率（未覆盖概率）不超过 $$\alpha$$，我们令右边等于 $$\alpha$$ 来反解半宽 $$\epsilon_n$$：

$$
2 e^{-2 n \epsilon_n^2} = \alpha \iff e^{-2 n \epsilon_n^2} = \frac{\alpha}{2} \iff 2 n \epsilon_n^2 = \log\!\left(\frac{2}{\alpha}\right) \iff \epsilon_n = \sqrt{\frac{\log(2/\alpha)}{2n}}.
$$

（注：统计学中 $$\log$$ 默认指自然对数 $$\ln$$。）

**Step 3：写出最终的 $$1-\alpha$$ 置信区间**

由于 $$P_p(\vert\hat{p} - p\vert > \epsilon_n) \le \alpha$$ 且 $$P_p(\vert\hat{p} - p\vert \ge \epsilon_n) \le \alpha$$，取补事件即有

$$
P_p\big(p \in (\hat{p} - \epsilon_n,\; \hat{p} + \epsilon_n)\big) = P_p(\vert\hat{p} - p\vert < \epsilon_n) = 1 - P_p(\vert\hat{p} - p\vert \ge \epsilon_n) \ge 1 - \alpha.
$$

注意开闭区间的处理：如果取闭区间 $$[\hat{p}-\epsilon_n, \hat{p}+\epsilon_n]$$，补事件恰好就是 $$\{\vert\hat{p}-p\vert > \epsilon_n\} \subset \{\vert\hat{p}-p\vert \ge \epsilon_n\}$$，同样严格满足 $$P_p(p \in C) \ge 1-\alpha$$！

</details>

<div class="supp" markdown="1">

**直觉　有限样本保底 vs. 区间宽度：算一笔具体的账**

以 $$\alpha = 0.05$$（$$95\%$$ 置信区间）为例，我们来对比一下 Hoeffding 区间与正态近似（Wald）区间的半宽：

-   <strong>Hoeffding 半宽</strong>：$$\epsilon_n = \sqrt{\frac{\ln(40)}{2n}} \approx \sqrt{\frac{3.6889}{2n}} \approx \frac{1.358}{\sqrt{n}}$$。
-   <strong>大样本 Wald 最坏半宽</strong>（$$p=1/2$$ 时方差最大）：$$z_{0.975}\frac{\sqrt{0.5\times 0.5}}{\sqrt{n}} = \frac{1.96 \times 0.5}{\sqrt{n}} = \frac{0.980}{\sqrt{n}}$$。

可以看到，Hoeffding 区间大约比大样本区间宽 $$38\%$$（当真实 $$p$$ 接近 $$0$$ 或 $$1$$ 时甚至宽出更多）。但它的杀手锏在于：<strong>就算 $$n=5$$，也绝不依赖中心极限定理的渐近近似，对一切 $$p \in [0,1]$$ 都百分之百保底达到 $$95\%$$ 覆盖率！</strong>（实操中还常将其与 $$[0,1]$$ 取交集，避免端点越界。）

</div>

## 5.4 检验反演法

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=12) · [本讲导学](/statistics/ch05-01.html) · [速查与勘误](/statistics/ch05-08.html) · [精选作业](/statistics/ch05-09.html)</p>

<p id="L5-m3" class="stats-module" markdown="span">模块 3　·　P9–14　·　Inverting a Test</p>

本模块对应课程第 9 至 14 页，是连接<strong>Lecture 4（假设检验）</strong>与<strong>Lecture 5（区间估计）</strong>最核心的理论桥梁。

<h3 id="L5-9" markdown="span">P9–10　Duality Theorem：假设检验接受域与置信集的对偶定理 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW9 Q1、HW10 Q4 对比两种 $$F$$ 枢轴。均值已知为零时自由度是 $$(n,n)$$，两均值未知时是 $$(n-1,m-1)$$。后者要求标准差比，须对方差比的区间端点开方。</p>

11 月 16 日课上，老师从两个方向读同一个条件 $$x\in A(\theta_0)$$。固定 $$\theta_0$$，找哪些样本能落入接受域。固定样本 $$x$$，把所有未被拒绝的参数值收进 $$C(x)$$，得到的集合未必是单个区间。

课堂手写批注用一句话非常传神地概括了检验反演法的全部思路：<em>“选很多点做假设检验”</em>。下面这一定理将这一直觉严格化为数学对偶关系：

<div id="c76" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem（假设检验接受域与置信集的对偶定理 / Test–Confidence Set Duality）</h4>

设样本空间为 $$\mathcal{X}$$，参数空间为 $$\Theta$$。

1.  <strong>（由检验构造置信集）</strong> 对每一个候选参数 $$\theta_0 \in \Theta$$，设 $$A(\theta_0) \subset \mathcal{X}$$ 是检验点零假设 $$H_0 : \theta = \theta_0$$ 的一个 <strong>level-$$\alpha$$ test</strong> 的 <strong>acceptance region</strong>（接受域）。对每个观测样本 $$x \in \mathcal{X}$$，定义参数空间中的集合

    $$
    C(x) = \{\theta_0 \in \Theta : x \in A(\theta_0)\}.
    $$

    则随机集合 $$C(X)$$ 是一个 $$1-\alpha$$ <strong>confidence set</strong>，即对每一个 $$\theta \in \Theta$$，都有

    $$
    P_\theta\big(\theta \in C(X)\big) \ge 1 - \alpha.
    $$

    （若原检验族均为 <strong>size-$$\alpha$$ test</strong>，即 $$P_{\theta_0}(X \notin A(\theta_0)) = \alpha$$，则上式取等号 $$= 1-\alpha$$。）

2.  <strong>（由置信集反推检验）</strong> 反之，设 $$C(X)$$ 是一个 $$1-\alpha$$ <strong>confidence set</strong>（即 $$\inf_{\theta \in \Theta} P_\theta(\theta \in C(X)) \ge 1-\alpha$$）。对每个 $$\theta_0 \in \Theta$$，定义样本空间中的集合

    $$
    A(\theta_0) = \{x \in \mathcal{X} : \theta_0 \in C(x)\}.
    $$

    则 $$A(\theta_0)$$ 是检验 $$H_0 : \theta = \theta_0$$ 的一个 <strong>level-$$\alpha$$ test</strong> 的 <strong>acceptance region</strong>。

</div>

<div class="supp" markdown="1">

**直觉　几何视角：把同一块二维布“横切”还是“竖切”**

怎么一眼看懂 $$C(x) = \{\theta_0 : x \in A(\theta_0)\}$$？想象在 $$(\theta, x)$$ 的二维乘积空间 $$\Theta \times \mathcal{X}$$ 里有一个好集合 $$S = \{(\theta, x) : x \in A(\theta)\} = \{(\theta, x) : \theta \in C(x)\}$$：

-   <strong>假设检验视角（固定 $$\theta_0$$ 竖切）</strong>：先假设真值是 $$\theta_0$$，问哪些样本 $$x$$ 看起来“很合理、不拒绝 $$H_0$$”，这就是 <strong>acceptance region</strong> $$A(\theta_0)$$。
-   <strong>置信区间视角（固定 $$x$$ 横切）</strong>：现在实验做完了，数据 $$x$$ 已经死死固定。我们把所有候选参数 $$\theta_0 \in \Theta$$ 挨个拿来做一次检验——<strong>凡是能接纳这批数据 $$x$$、没被数据淘汰掉的 $$\theta_0$$，统统收进集合 $$C(x)$$</strong>！

由此立刻明白为什么置信区间可以看作“与当前数据在 $$\alpha$$ 水平下相容的所有参数值”，同时也清楚为何 <strong>level-$$\alpha$$</strong> 检验对应覆盖率 $$\ge 1-\alpha$$，而只有 <strong>size-$$\alpha$$</strong> 检验才严格对应 $$= 1-\alpha$$。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

整个证明其实只靠一行等价关系：由 $$C(x)$$ 与 $$A(\theta_0)$$ 的定义，对任意 $$(\theta_0, x)$$ 均有

$$
\theta_0 \in C(x) \iff x \in A(\theta_0).
$$

-   <strong>第一部分（由检验推置信集）</strong>：因为 $$A(\theta_0)$$ 是 $$H_0:\theta=\theta_0$$ 的 <strong>level-$$\alpha$$ test</strong> 接受域，其拒绝概率 $$P_{\theta_0}(X \notin A(\theta_0)) \le \alpha$$，于是 $$P_{\theta_0}(X \in A(\theta_0)) \ge 1 - \alpha$$。由于 $$\theta_0 \in \Theta$$ 任意，用 $$\theta$$ 替换 $$\theta_0$$，结合上述等价关系就有：

    $$
    P_\theta\big(\theta \in C(X)\big) = P_\theta\big(X \in A(\theta)\big) \ge 1 - \alpha.
    $$

-   <strong>第二部分（由置信集推检验）</strong> 【逆向证明】11 月 16 日课上，老师只给出逆向结论，未要求自证。

    对于检验 $$H_0:\theta=\theta_0$$，以 $$A(\theta_0)$$ 为接受域时的 <strong>Type I Error</strong>（第一类错误）概率为

    $$
    P_{\theta_0}\big(X \notin A(\theta_0)\big) = P_{\theta_0}\big(\theta_0 \notin C(X)\big) = 1 - P_{\theta_0}\big(\theta_0 \in C(X)\big) \le 1 - (1-\alpha) = \alpha.
    $$

    因此这正是一个 <strong>level-$$\alpha$$ test</strong>。 $$\blacksquare$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW9 第 5 题　反演双侧和单侧检验](/statistics/ch05-09.html#hw9q5)</p>

<h3 id="L5-11" markdown="span">P11　例题：反演双侧 Likelihood Ratio Test (LRT) <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW9 Q5](/statistics/ch05-09.html#hw9q5)(a)、HW10 Q2(b) 需会证明。分别从方差已知和未知的双侧 LRT 接受域反解均值，比较 $$z$$ 与 $$t$$ 分位数。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 若指定用检验反演，先列已知 $$\sigma$$ 时的接受域，再固定样本反解 $$\mu_0$$。</p>

在 Lecture 4 中我们学过，<strong>Likelihood Ratio Test (LRT)</strong> 对一般点零假设 $$H_0:\theta=\theta_0$$ vs. $$H_1:\theta \ne \theta_0$$，会在似然比

$$
\lambda(x) = \frac{L(\theta_0; x)}{\sup_{\theta \in \Theta} L(\theta; x)} = \frac{L(\theta_0; x)}{L(\hat{\theta}; x)} \le c
$$

时拒绝 $$H_0$$。反过来看，它的接受域就是 $$\{\lambda(x) > c\}$$（或 $$\ge c$$），反演出的置信集直接写成

$$
C(x) = \left\{\theta : \frac{L(\theta; x)}{L(\hat{\theta}; x)} > c\right\} \quad \text{（或 } \ge c \text{）}.
$$

下面我们用最熟悉的正态分布完整走一遍这个反演流程。

<div class="example" markdown="1">

<h4 markdown="span">例题　反演已知方差正态均值的双侧 LRT</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中标准差 $$\sigma > 0$$ 已知，$$\mu \in \mathbb{R}$$ 未知。针对 $$H_0 : \mu = \mu_0$$ vs. $$H_1 : \mu \ne \mu_0$$，请利用 <strong>size-$$\alpha$$</strong> 双侧 LRT 的接受域，反演构造 $$\mu$$ 的 $$1-\alpha$$ 置信区间。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出固定 $$\mu_0$$ 下的拒绝域与接受域 $$A(\mu_0)$$**

由 Lecture 4 的推导，当 $$\sigma$$ 已知时，双侧 LRT 统计量等价于 $$Z = \frac{\sqrt{n}(\bar{X}-\mu_0)}{\sigma}$$。在 <strong>size-$$\alpha$$</strong> 下，当且仅当

$$
\frac{\sqrt{n}\vert\bar{X} - \mu_0\vert}{\sigma} \ge z_{1-\alpha/2} \iff \vert\bar{X} - \mu_0\vert \ge \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2}
$$

时拒绝 $$H_0$$。（注：因为 $$\bar{X}$$ 是连续型随机变量，边界等号概率为 $$0$$，写 $$>$$ 与 $$\ge$$ 具有完全相同的拒绝概率。）取补集，得到样本空间中的接受域：

$$
A(\mu_0) = \left\{ \boldsymbol{x} \in \mathbb{R}^n : \vert\bar{x} - \mu_0\vert < \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2} \right\}.
$$

**Step 2：固定数据 $$\boldsymbol{x}$$，反解不等式得到置信区间 $$C(\boldsymbol{x})$$**

根据[对偶定理](/statistics/ch05-04.html#c76)，把 $$\mu_0$$ 看成变量、$$\bar{x}$$ 看成已知数：

$$
C(\boldsymbol{x}) = \left\{\mu_0 \in \mathbb{R} : \vert\bar{x} - \mu_0\vert < \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2}\right\}
  = \left(\bar{x} - \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2},\;\; \bar{x} + \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2}\right).
$$

由于连续分布单点概率为 $$0$$，习惯上也可写成闭区间：

$$
C(\boldsymbol{x}) = \left\{\mu_0 : \vert\bar{x} - \mu_0\vert \le \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2}\right\}
  = \left[\bar{x} - \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2},\;\; \bar{x} + \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2}\right].
$$

</details>

<aside class="stats-lab" id="lab-L5-11" data-lab="L5-11" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>反演时，谁固定，谁在动？</h4>

已观测到 x̄ = 2，已知 σ = 5，n = 25。把候选均值从 2 移到 4.5，观察两行在何处同时变色。

<div data-experiment hidden>
<div data-control><label>候选均值 μ₀ <output for="control-L5-11"></output><input type="range" id="control-L5-11" min="-100" max="500" step="5" value="200"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

标准误为 1，双侧 95% 区间的半宽约为 1.96。上行以 μ₀ 为中心，检查 x̄ 是否落在接受域。下行固定数据，以 x̄ 为中心，检查 μ₀ 是否落在置信区间。两问都在判断 &#124;2−μ₀&#124; ≤ 1.96。这里沿用闭区间写法。

[相关知识卡　Theorem（假设检验接受域与置信集的对偶定理 / Test–Confidence Set Duality）](/statistics/ch05-04.html#c76)

</details>

</aside>

<h3 id="L5-12" markdown="span">P12–14　One-Sided Confidence Intervals（单侧置信区间） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW9 Q5](/statistics/ch05-09.html#hw9q5)(b)(c)、HW10 Q2(a) 需会证明。写单侧接受域并反解。左尾检验给均值上界，右尾检验给下界。</p>

检验反演法最强大的地方，就是只要你能写出<strong>单侧假设检验</strong>，就能顺理成章地反演出<strong>单侧置信区间</strong>（例如我们只关心药物不良反应率的上限，或者只关心产品寿命的下限）。

检验反演法的普适性在于：

<em>“The test inversion method is completely general in that we can invert any test and obtain a confidence set. The inversion of a two-sided test gave a two-sided interval. We can also obtain one-sided intervals by inverting one-sided tests.”</em>

接下来看一个经典单侧例子，尤其要注意<strong>备择假设 $$H_1$$ 的方向如何决定了置信区间的开口方向</strong>。

<div class="example" markdown="1">

<h4 markdown="span">例题　反演单侧 $$t$$-检验构造正态均值的一侧上界置信区间（P13–14）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中 $$\mu \in \mathbb{R}$$ 与 $$\sigma^2 > 0$$ 均未知。我们希望为 $$\mu$$ 构造一个 $$1-\alpha$$ 的<strong>上置信区间（upper confidence interval）</strong>，即形如 $$C(x) = (-\infty, U(x)]$$ 的区间。请通过反演单侧 LRT 给出 $$U(x)$$ 的显式表达。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：确定应该反演哪一个方向的单侧检验**

我们的目标是把参数 $$\mu$$ 夹在 $$(-\infty, U(x)]$$ 里面——也就是说，我们必须能<strong>拒绝掉那些“太大了”的候选值 $$\mu_0$$</strong>！当真值其实比某个过大的 $$\mu_0$$ 小（即 $$\mu < \mu_0$$）时，样本均值 $$\bar{X}$$ 会明显偏小于 $$\mu_0$$。因此，必须选择如下单侧检验问题：

$$
H_0 : \mu = \mu_0 \qquad \text{versus} \qquad H_1 : \mu < \mu_0.
$$

（注：即使写成复合零假设 $$H_0 : \mu \ge \mu_0$$，单侧 $$t$$ 检验的拒绝域也完全一样。）

**Step 2：写出该单侧 LRT 的拒绝域与接受域 $$A(\mu_0)$$**

令样本标准差 $$S = \sqrt{\frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2}$$。当 $$H_0:\mu=\mu_0$$ 为真时，$$T = \frac{\bar{X}-\mu_0}{S/\sqrt{n}} \sim t_{n-1}$$。在备择假设 $$H_1 : \mu < \mu_0$$ 下，只有 $$\bar{X}$$ 显著偏小于 $$\mu_0$$（左尾）才支持 $$H_1$$。因此，<strong>size-$$\alpha$$</strong> 的单侧 LRT 拒绝条件为

$$
\frac{\bar{X} - \mu_0}{S/\sqrt{n}} < -t_{n-1, 1-\alpha}.
$$

取补集，得到该检验的接受域：

$$
A(\mu_0) = \left\{\boldsymbol{x} : \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \ge -t_{n-1, 1-\alpha}\right\}
  = \left\{\boldsymbol{x} : \bar{x} \ge \mu_0 - t_{n-1, 1-\alpha} \frac{s}{\sqrt{n}}\right\}.
$$

**Step 3：对 $$\mu_0$$ 移项反解出 $$C(\boldsymbol{x})$$**

按照[对偶定理](/statistics/ch05-04.html#c76)，把接受域中不等式的主角从 $$\bar{x}$$ 换成 $$\mu_0$$：

$$
\bar{x} \ge \mu_0 - t_{n-1, 1-\alpha}\frac{s}{\sqrt{n}} \iff \mu_0 \le \bar{x} + t_{n-1, 1-\alpha}\frac{s}{\sqrt{n}}.
$$

于是所求的 $$1-\alpha$$ 上置信区间为：

$$
C(\boldsymbol{x}) = \left\{\mu_0 : \mu_0 \le \bar{x} + t_{n-1, 1-\alpha}\frac{s}{\sqrt{n}}\right\}
  = \left(-\infty,\;\; \bar{x} + t_{n-1, 1-\alpha}\frac{s}{\sqrt{n}}\right].
$$

</details>

<div class="custom" markdown="1">

**易错　单侧置信区间方向速记法**

很多同学一看到“upper confidence interval $$(-\infty, U(x)]$$”，直觉会去反演 $$H_1:\mu > \mu_0$$，结果把区间方向做反！请记住：<strong>被 $$H_1$$ 淘汰的一侧会被截断，没被检验的方向才会延伸到无穷</strong>：

| 单侧检验方向 | 拒绝条件 | 反演得到的 $$1-\alpha$$ 置信区间 |
| :--- | :--- | :--- |
| $$H_0:\mu=\mu_0$$ vs. $$H_1:\mu < \mu_0$$ | $$\bar{X}$$ 太小（左尾）时拒绝 | <strong>上置信区间</strong> $$(-\infty,\; \bar{x} + t_{n-1,1-\alpha}\frac{s}{\sqrt{n}}]$$ |
| $$H_0:\mu=\mu_0$$ vs. $$H_1:\mu > \mu_0$$ | $$\bar{X}$$ 太大（右尾）时拒绝 | <strong>下置信区间</strong> $$[\bar{x} - t_{n-1,1-\alpha}\frac{s}{\sqrt{n}},\; +\infty)$$ |

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW9 第 5 题　反演双侧和单侧检验](/statistics/ch05-09.html#hw9q5)</p>

## 5.5 枢轴量法

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=16) · [本讲导学](/statistics/ch05-01.html) · [速查与勘误](/statistics/ch05-08.html) · [精选作业](/statistics/ch05-09.html)</p>

<p id="L5-m4" class="stats-module" markdown="span">模块 4　·　P15–18　·　Pivots (Pivotal Quantities)</p>

如果说检验反演法是“万能总纲”，那么<strong>枢轴量法（Pivots）</strong>就是构造精确有限样本置信区间时最直接、最优雅的日常工具。本模块对应课程第 15 至 18 页。

<h3 id="L5-15" markdown="span">P15　Pivot（枢轴量）的定义与构造原理 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW9 Q3 在 $$N(\theta,\theta)$$ 中构造枢轴，再反解 $$\theta>0$$。[HW9 Q4](/statistics/ch05-09.html#hw9q4)(a) 对平移均匀分布可用 $$X_{(1)}-\theta$$ 的分布。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 将枢轴法用于 $$N(\theta,\theta)$$，$$\theta>0$$。可取 $$\sqrt n(\bar X-\theta)/\sqrt{\theta}$$，按标准正态分位数反解。</p>

<div id="c77" class="definition" markdown="1">

<h4 markdown="span">定义　枢轴量（Pivot / Pivotal Quantity）</h4>

设函数 $$Q(X_1, \dots, X_n, \theta)$$ 同时依赖随机样本 $$X=(X_1,\dots,X_n)$$ 与未知参数 $$\theta$$。如果对于一切 $$\theta \in \Theta$$，<strong>随机变量 $$Q(X, \theta)$$ 的概率分布完全不依赖 $$\theta$$</strong>（也不含任何其他未知干扰参数），那么 $$Q(X, \theta)$$ 称为一个 <strong>pivot</strong>（枢轴量）。

例如，若 $$X_1,\dots,X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$，则 $$\bar{X}_n - \theta \sim N(0, 1/n)$$，因此 $$Q = \bar{X}_n - \theta$$ 就是一个枢轴量。一旦找到这样的 $$Q$$，只要查表或积分找出不含 $$\theta$$ 的常数 $$a, b$$ 使得

$$
P_\theta\big(a \le Q(X, \theta) \le b\big) = 1 - \alpha \qquad (\forall\, \theta \in \Theta),
$$

把不等式对 $$\theta$$ 反解，得到的集合

$$
C(x) = \{\theta \in \Theta : a \le Q(x, \theta) \le b\}
$$

就是一个覆盖概率严格恒为 $$1-\alpha$$ 的精确置信集！

</div>

<div class="supp" markdown="1">

**直觉　区分 Statistic（统计量）与 Pivot（枢轴量）**

千万不要把这两个概念混为一谈：

-   <strong>Statistic（统计量）</strong>（如 $$\bar{X}$$、$$S^2$$）：表达式里<strong>绝不能含未知参数 $$\theta$$</strong>，但它的抽样分布（如 $$\bar{X} \sim N(\theta, 1/n)$$）通常依赖 $$\theta$$。
-   <strong>Pivot（枢轴量）</strong>（如 $$Q = \bar{X} - \theta$$）：表达式里<strong>必须显式包含 $$\theta$$</strong>（否则根本解不出 $$\theta$$ 的范围），但经过“做差”或“作商”抵消参数后，它的<strong>分布反而彻底摆脱了 $$\theta$$</strong>（例如 $$\bar{X} - \theta \sim N(0, 1/n)$$）！

经验法则：<strong>位置参数族</strong>（location family，如正态均值）常构造差值型枢轴量 $$T(X)-\theta$$；<strong>尺度参数族</strong>（scale family，如均匀分布右端点、指数/正态标准差）常构造比值型枢轴量 $$T(X)/\theta$$。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW9 第 4 题　位置与尺度模型的最大值枢轴](/statistics/ch05-09.html#hw9q4)</p>

<h3 id="L5-16" markdown="span">P16　Example 1：正态总体均值的精确 Pivot 区间 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW10 Q2 用 $$t$$ 枢轴核对由 LRT 反演得到的区间。正态样本均值和样本方差的独立性及抽样分布见 HW1 Q2。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 考虑方差未知的情形。11 月 16 日课上，老师提醒构造出的量要能消去未知的干扰参数 $$\sigma$$。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　正态分布均值 $$\mu$$ 的精确置信区间（$$\sigma$$ 已知 vs. $$\sigma$$ 未知）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$。请分别在（1）标准差 $$\sigma > 0$$ 已知；（2）$$\sigma > 0$$ 未知两种情况下，通过构造 <strong>pivot</strong> 写出 $$\mu$$ 的双侧等尾 $$1-\alpha$$ 置信区间。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**情况（1）：$$\sigma$$ 已知时的 $$Z$$-Pivot**

取[枢轴量](/statistics/ch05-05.html#c77) $$Z = \frac{\sqrt{n}(\bar{X}-\mu)}{\sigma}$$。对任意 $$\mu \in \mathbb{R}$$ 都有 $$Z \sim N(0,1)$$，分布完全不含 $$\mu$$。取等尾下侧分位数 $$a = -z_{1-\alpha/2}$$ 与 $$b = z_{1-\alpha/2}$$，则 $$P(-z_{1-\alpha/2} \le Z \le z_{1-\alpha/2}) = 1 - \alpha$$。对 $$\mu$$ 解不等式：

$$
-z_{1-\alpha/2} \le \frac{\sqrt{n}(\bar{X}-\mu)}{\sigma} \le z_{1-\alpha/2}
  \iff \bar{X} - \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2} \le \mu \le \bar{X} + \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2}.
$$

于是得到精确 $$1-\alpha$$ 置信区间：

$$
C = \left(\bar{X} - \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2},\;\; \bar{X} + \frac{\sigma}{\sqrt{n}} z_{1-\alpha/2}\right).
$$

**情况（2）：$$\sigma$$ 未知时的 $$t$$-Pivot**

此时如果仍用 $$Z$$，区间端点会含有未知的 $$\sigma$$，无法算出具体数值。于是我们用样本标准差（sample standard deviation）$$S = \sqrt{S^2}$$（其中样本方差 $$S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$$）替换 $$\sigma$$，构造 Student's $$t$$ 枢轴量：

$$
T = \frac{\sqrt{n}(\bar{X} - \mu)}{S} \sim t_{n-1}.
$$

关键在于：$$t_{n-1}$$ 分布既不依赖 $$\mu$$，也不依赖干扰参数（nuisance parameter）$$\sigma$$！由对称性，取 $$P(-t_{n-1, 1-\alpha/2} \le T \le t_{n-1, 1-\alpha/2}) = 1 - \alpha$$，移项即得精确 $$1-\alpha$$ 置信区间：

$$
C = \left(\bar{X} - \frac{S}{\sqrt{n}} t_{n-1, 1-\alpha/2},\;\; \bar{X} + \frac{S}{\sqrt{n}} t_{n-1, 1-\alpha/2}\right).
$$

</details>

<h3 id="L5-17" markdown="span">P17–18　Example 2：$$\mathrm{Uniform}(0,\theta)$$ 的枢轴量构造 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW9 Q4](/statistics/ch05-09.html#hw9q4)(b) 在 $$f(x\mid\theta)=2x/\theta^2$$、$$0<x<\theta$$ 下，$$X_{(n)}/\theta$$ 的分布函数在 $$[0,1]$$ 上为 $$u^{2n}$$，再按分位数反解。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　用 Pivot 构造 $$\mathrm{Uniform}(0,\theta)$$ 参数 $$\theta$$ 的 $$1-\alpha$$ 置信区间</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Uniform}(0, \theta)$$，其中 $$\theta > 0$$ 未知。利用统计量 $$X_{(n)} = \max_{1 \le i \le n} X_i$$ 构造一个 <strong>pivot</strong>，并求 $$\theta$$ 的 $$1-\alpha$$ 置信区间。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：构造尺度枢轴量 $$Q = X_{(n)} / \theta$$ 并求其分布**

如 Module 1 所推，对任意 $$t \in [0,1]$$：

$$
P_\theta(Q \le t) = P_\theta(X_{(n)} \le t\theta) = \prod_{i=1}^n P_\theta(X_i \le t\theta) = t^n.
$$

由于 $$P_\theta(Q \le t)$$ 完全不含 $$\theta$$，所以 $$Q = X_{(n)}/\theta$$ 是一个合法的 <strong>pivot</strong>，且 $$Q$$ 恒在 $$[0,1]$$ 内（即 $$P_\theta(Q \le 1) = 1$$）。

**Step 2：选定 $$a = c_n, b = 1$$ 使得区间概率为 $$1-\alpha$$**

令 $$c_n = \alpha^{1/n} \in (0,1)$$，则 $$P(Q \le c_n) = (c_n)^n = \alpha$$。又因为 $$P(Q \le 1) = 1$$，所以

$$
P(c_n \le Q \le 1) = P(Q \le 1) - P(Q < c_n) = 1 - \alpha.
$$

（$$Q$$ 是连续型随机变量，单点 $$Q = c_n$$ 的概率为 $$0$$。）

**Step 3：逐步反解出 $$\theta$$ 的置信区间**

将 $$Q = X_{(n)}/\theta$$ 代入并取倒数（注意各量均为正数，取倒数不等号反向）：

$$
\begin{aligned}
  1 - \alpha &= P_\theta\!\left(c_n \le \frac{X_{(n)}}{\theta} \le 1\right) \\
             &= P_\theta\!\left(\frac{1}{c_n} \ge \frac{\theta}{X_{(n)}} \ge 1\right) \\
             &= P_\theta\!\left(X_{(n)} \le \theta \le \frac{X_{(n)}}{c_n}\right).
  \end{aligned}
$$

代入 $$c_n = \alpha^{1/n}$$，即得 $$\theta$$ 的精确 $$1-\alpha$$ 置信区间（闭区间与开区间覆盖概率相同）：

$$
C = \left[X_{(n)},\;\; \frac{X_{(n)}}{\alpha^{1/n}}\right].
$$

</details>

<div class="supp" markdown="1">

**直觉　为什么把全部 $$\alpha$$ 都放在左尾（右端点直接取 $$b=1$$），而不是左右各分 $$\alpha/2$$？**

对比一下：如果我们按常规双侧等尾取 $$a = (\alpha/2)^{1/n}, b = (1-\alpha/2)^{1/n}$$，区间是 $$[X_{(n)}/(1-\alpha/2)^{1/n},\; X_{(n)}/(\alpha/2)^{1/n}]$$；而本节取 $$a = \alpha^{1/n}, b = 1$$，区间是 $$[X_{(n)},\; X_{(n)}/\alpha^{1/n}]$$。

为什么这样选更优？看密度函数 $$f_Q(t) = n t^{n-1}$$ 就明白了：$$f_Q(t)$$ 在 $$[0,1]$$ 上<strong>严格单调递增</strong>，全部概率质量高度集中在靠近 $$t=1$$ 的右侧！

-   在区间 $$[c_n, 1]$$ 上保留了密度最高的一段，因此 $$1 - \alpha$$ 覆盖率下，它的区间长度系数 $$\frac{1}{\alpha^{1/n}} - 1$$ 比双侧等尾拆分更短！
-   事实上，这正是 Module 6 将要讲的“根据密度高度选最优区间”思想的提前伏笔；另外从实际意义看，既然所有观测都 $$\le \theta$$，真值 $$\theta$$ 绝对不可能小于已经观察到的最大值 $$X_{(n)}$$，把下界直接设成 $$X_{(n)}$$ 也最合情理！

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW9 第 4 题　位置与尺度模型的最大值枢轴](/statistics/ch05-09.html#hw9q4)</p>

## 5.6 大样本近似法

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=20) · [本讲导学](/statistics/ch05-01.html) · [速查与勘误](/statistics/ch05-08.html) · [精选作业](/statistics/ch05-09.html)</p>

<p id="L5-m5" class="stats-module" markdown="span">模块 5　·　P19–25　·　Large Sample Approximations</p>

在许多实际模型中（比如最简单的 $$\mathrm{Bernoulli}(p)$$、$$\mathrm{Poisson}(\lambda)$$ 或复杂非线性模型），根本找不到不含未知参数的精确 <strong>pivot</strong>。此时我们就需要借助大样本理论（$$n \to \infty$$），构造<strong>渐近枢轴量（Asymptotic Pivot）</strong>。本模块对应课程第 19 至 25 页，系统介绍大样本置信区间的三大支柱：<strong>Wald（含 Delta Method）</strong>、<strong>Score</strong> 与 <strong>LRT</strong>。

<h3 id="L5-19" markdown="span">P19　Delta Method（德尔塔方法） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW9 Q2(b) 对 $$N(\theta,a\theta^2)$$ 中的 $$a$$ 构造区间。可对 $$S^2/\bar X^2$$ 用多元 Delta 方法，所得为渐近区间。</p>

11 月 16 日课上，老师提醒，极限随机变量乘 $$g^\prime(a)$$，对应的方差就要乘 $$[g^\prime(a)]^2$$。

当我们有了 $$\theta$$ 的渐近正态估计量，却想给它的非线性函数 $$g(\theta)$$（例如赔率 $$\frac{p}{1-p}$$ 或方差 $$\sigma^2$$）做置信区间时，<strong>Delta Method</strong> 是必不可少的工具。

<div id="c78" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem（Delta Method）</h4>

设常数 $$b > 0$$，随机变量序列 $$\{X_n\}$$ 满足

$$
n^b(X_n - a) \xrightarrow{d} X \quad (n \to \infty).
$$

若函数 $$g$$ 在点 $$a$$ 处可微（即导数 $$g'(a)$$ 存在），则有

$$
n^b\big(g(X_n) - g(a)\big) \xrightarrow{d} g'(a)\, X \quad (n \to \infty).
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**Step 1：证明 $$X_n \xrightarrow{P} a$$**

因为 $$n^b(X_n - a) \xrightarrow{d} X$$，所以它依概率有界，即 $$n^b(X_n - a) = O_P(1)$$。又因为 $$b > 0$$ 时 $$n^{-b} \to 0$$，于是

$$
X_n - a = n^{-b} \cdot n^b(X_n - a) = o(1)\cdot O_P(1) = o_P(1),
$$

即 $$X_n - a \xrightarrow{P} 0$$。

**Step 2：在 $$a$$ 点作一阶 Taylor's Expansion**

因为 $$g'(a)$$ 存在，令余项函数 $$h(x) = \frac{g(x)-g(a)}{x-a} - g'(a)$$（当 $$x \ne a$$），且令 $$h(a) = 0$$。可微性保证了 $$\lim_{x\to a} h(x) = 0$$。由连续映射定理及 $$X_n \xrightarrow{P} a$$，得 $$h(X_n) \xrightarrow{P} 0$$，即 $$h(X_n) = o_P(1)$$。于是可以写成：

$$
g(X_n) - g(a) = (X_n - a)\big(g'(a) + h(X_n)\big) = (X_n - a)\big(g'(a) + o_P(1)\big).
$$

**Step 3：两边同乘 $$n^b$$ 并应用 Slutsky's Theorem**

$$
n^b\big(g(X_n) - g(a)\big) = \underbrace{n^b(X_n - a)}_{\xrightarrow{d} X} \cdot \underbrace{\big(g'(a) + o_P(1)\big)}_{\xrightarrow{P} g'(a)}.
$$

由 <strong>Slutsky's Theorem</strong>，依分布收敛与依概率收敛的乘积仍依分布收敛到乘积，故

$$
n^b\big(g(X_n) - g(a)\big) \xrightarrow{d} g'(a)\, X. \qquad \blacksquare
$$

</details>

<h3 id="L5-20" markdown="span">P20　基于 MLE 的 Wald-type Confidence Interval 及 $$\tau(\theta)$$ 的推广 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 若只要求 $$p$$ 的近似区间，可用 Wald 法。取 $$\hat p=\bar X$$，Wald 法的标准误为 $$\sqrt{\hat p(1-\hat p)/n}$$。</p>

回忆 Lecture 3 的大样本理论：设 $$\hat{\theta}_n$$ 是 $$\theta$$ 的 <strong>[MLE](/statistics/ch03-03.html#c25)</strong>，记总样本 <strong>Fisher Information</strong> 为 $$\mathcal{I}_n(\theta) = -\mathbb{E}_\theta\!\left[\frac{\partial^2}{\partial\theta^2}\ell(\theta; X)\right] = n \mathcal{I}_1(\theta)$$。在正则条件（regularity conditions）下，我们有

$$
\sqrt{\mathcal{I}_n(\theta)}\,(\hat{\theta}_n - \theta) \xrightarrow{d} N(0, 1).
$$

由于公式里还含有未知的 $$\theta$$，我们用 $$\hat{\theta}_n$$ 代入估计标准误 $$\widehat{\mathrm{se}} = 1/\sqrt{\mathcal{I}_n(\hat{\theta}_n)}$$。利用 MLE 的相合性与 <strong>Slutsky's Theorem</strong>，得到一个不含未知参数极限分布的<strong>渐近枢轴量（asymptotic pivot）</strong>：

$$
\frac{\hat{\theta}_n - \theta}{\widehat{\mathrm{se}}} \xrightarrow{d} N(0,1), \qquad \text{其中 } \widehat{\mathrm{se}} = \frac{1}{\sqrt{\mathcal{I}_n(\hat{\theta}_n)}}.
$$

反解 $$\vert(\hat{\theta}_n - \theta)/\widehat{\mathrm{se}}\vert \le z_{1-\alpha/2}$$，就得到参数 $$\theta$$ 的近似 $$1-\alpha$$ <strong>Wald-type Confidence Interval</strong>：

$$
\left(\hat{\theta}_n - z_{1-\alpha/2}\,\widehat{\mathrm{se}},\;\; \hat{\theta}_n + z_{1-\alpha/2}\,\widehat{\mathrm{se}}\right).
$$

进一步，若目标参数是光滑函数 $$\tau(\theta)$$，只要 $$\tau'(\theta) \ne 0$$，由 <strong>Delta Method</strong> 立刻有

$$
\frac{\tau(\hat{\theta}_n) - \tau(\theta)}{\widehat{\mathrm{se}}\,\vert\tau'(\hat{\theta}_n)\vert} \xrightarrow{d} N(0,1),
$$

从而得到 $$\tau(\theta)$$ 的近似 $$1-\alpha$$ Wald 置信区间：

$$
\left(\tau(\hat{\theta}_n) - z_{1-\alpha/2}\,\widehat{\mathrm{se}}\,\vert\tau'(\hat{\theta}_n)\vert,\;\; \tau(\hat{\theta}_n) + z_{1-\alpha/2}\,\widehat{\mathrm{se}}\,\vert\tau'(\hat{\theta}_n)\vert\right).
$$

<h3 id="L5-21" markdown="span">P21　Example 10.4.1：Bernoulli Odds $$p/(1-p)$$ 的 Delta Method 区间</h3>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 10.4.1（用 Delta Method 构造 Odds 的置信区间）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(p)$$，其中 $$0 < p < 1$$ 未知。在生物统计和医学研究中，我们常常关心事件发生的赔率（odds）$$\tau(p) = \frac{p}{1-p}$$。请利用 <strong>Delta Method</strong> 为 $$\frac{p}{1-p}$$ 构造一个大样本近似 $$1-\alpha$$ 置信区间。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出 $$p$$ 的 MLE 及其方差与渐近正态性**

样本比例 $$\hat{p} = \frac{1}{n}\sum_{i=1}^n X_i$$ 是 $$p$$ 的 MLE，其精确方差为 $$\operatorname{Var}(\hat{p}) = \frac{p(1-p)}{n}$$。由中心极限定理（CLT），

$$
\sqrt{n}(\hat{p} - p) \xrightarrow{d} N\big(0,\; p(1-p)\big).
$$

**Step 2：利用 Delta Method 计算 $$\tau(\hat{p}) = \frac{\hat{p}}{1-\hat{p}}$$ 的渐近方差**

令 $$g(p) = \frac{p}{1-p} = \frac{1}{1-p} - 1$$，求导得

$$
g'(p) = \frac{(1-p) - p(-1)}{(1-p)^2} = \frac{1}{(1-p)^2}.
$$

由 <strong>Delta Method</strong>，$$\sqrt{n}\!\left(\frac{\hat{p}}{1-\hat{p}} - \frac{p}{1-p}\right) \xrightarrow{d} N\!\left(0,\; p(1-p)[g'(p)]^2\right)$$，因此近似方差为：

$$
\operatorname{Var}\!\left(\frac{\hat{p}}{1-\hat{p}}\right) \approx \frac{p(1-p)}{n} \left[\frac{1}{(1-p)^2}\right]^2 = \frac{p(1-p)}{n(1-p)^4} = \frac{p}{n(1-p)^3}.
$$

**Step 3：代入 $$\hat{p}$$ 估计方差，写出最终 $$1-\alpha$$ 置信区间**

将未知的 $$p$$ 替换为 $$\hat{p}$$，记 $$\widehat{\operatorname{Var}}\!\left(\frac{\hat{p}}{1-\hat{p}}\right) = \frac{\hat{p}}{n(1-\hat{p})^3}$$，得到所求的 Wald 型近似 $$1-\alpha$$ 置信区间：

$$
\frac{\hat{p}}{1-\hat{p}} - z_{1-\alpha/2}\sqrt{\widehat{\operatorname{Var}}\!\left(\frac{\hat{p}}{1-\hat{p}}\right)}
  \;\le\; \frac{p}{1-p} \;\le\;
  \frac{\hat{p}}{1-\hat{p}} + z_{1-\alpha/2}\sqrt{\widehat{\operatorname{Var}}\!\left(\frac{\hat{p}}{1-\hat{p}}\right)},
$$

即

$$
\left[\frac{\hat{p}}{1-\hat{p}} - z_{1-\alpha/2}\sqrt{\frac{\hat{p}}{n(1-\hat{p})^3}},\;\;\; \frac{\hat{p}}{1-\hat{p}} + z_{1-\alpha/2}\sqrt{\frac{\hat{p}}{n(1-\hat{p})^3}}\right].
$$

</details>

<div class="custom" markdown="1">

**易错　单侧越界提醒：对 Odds 直接用 Wald 区间的负端点风险**

【精读补充】直接对 $$\frac{\hat{p}}{1-\hat{p}}$$ 做 Wald 区间，在样本量不够大或 $$\hat{p}$$ 较小时，左端点可能出现<strong>负数</strong>（但真实的赔率必须 $$> 0$$）。在生物统计实际分析中，通常先对对数赔率 $$\log\frac{p}{1-p}$$ 用 Delta Method 构造置信区间，再两端取 $$\exp(\cdot)$$ 还原，就能保证端点永远严格为正！

</div>

<h3 id="L5-22" markdown="span">P22–23　Score Statistic 置信区间（Wilson Score）与 Example 10.4.2</h3>

<p class="review teal" markdown="span"><strong>课堂提醒</strong> 11 月 16 日课上，老师强调，若指定 Score，标准误要写成 $$\sqrt{p(1-p)/n}$$，保留候选值 $$p$$ 再解不等式。Wald 法才把标准误中的 $$p$$ 换成 $$\hat p$$。</p>

Wald 区间虽然公式好写，但它用 $$\hat{\theta}_n$$ 去替代标准误里的未知参数 $$\theta$$，丢失了参数随 $$\theta$$ 变化的曲率信息。另一种更精巧的做法是直接把 <strong>Score Statistic</strong>（得分统计量）当作渐近枢轴量来反演——这在许多场景下精度远高于 Wald 区间！

<div id="c79" class="definition" markdown="1">

<h4 markdown="span">定义　基于 Score Statistic 的渐近置信集（P22）</h4>

记对数似然函数为 $$\ell(\theta \mid X) = \log L(\theta \mid X)$$，定义<strong>Score Statistic</strong>为对数似然的一阶导数：

$$
S(X \mid \theta) = \frac{\partial}{\partial \theta} \log L(\theta \mid X) = \frac{\partial}{\partial \theta} \ell(\theta \mid X).
$$

在正则条件下，已知 $$\mathbb{E}_\theta[S(X \mid \theta)] = 0$$，且其方差恰好等于期望 Fisher 信息量 $$\mathcal{I}_n(\theta) = -\mathbb{E}_\theta\!\left[\frac{\partial^2}{\partial \theta^2} \ell(\theta \mid X)\right]$$。由中心极限定理，随机量

$$
Q(X \mid \theta) = \frac{S(X \mid \theta)}{\sqrt{-\mathbb{E}_\theta\!\left[\frac{\partial^2}{\partial \theta^2} \ell(\theta \mid X)\right]}} \xrightarrow{d} N(0, 1)
$$

是一个<strong>渐近枢轴量（asymptotic pivotal statistic）</strong>。注意这里分母保持真正的参数 $$\theta$$，无需代入 $$\hat{\theta}$$！因此集合

$$
\left\{\theta : \big\vert Q(x \mid \theta)\big\vert \le z_{1-\alpha/2}\right\}
$$

构成一个近似 $$1-\alpha$$ 置信集。Wilks (1938) 证明了此类区间在某类渐近区间中具有<strong>渐近最短长度</strong>的优良性质。

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 10.4.2（Bernoulli 模型下的 Score 置信区间与 Odds 推广）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(p)$$，令 $$Y = \sum_{i=1}^n X_i$$，$$\hat{p} = Y/n$$。请利用 <strong>Score Statistic</strong> 构造 $$p$$ 的近似 $$1-\alpha$$ 置信区间（即著名的 Wilson Score Interval），并进一步写出赔率 $$\frac{p}{1-p}$$ 的 Score 置信区间。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：写出充分统计量 $$Y \sim \mathrm{Binomial}(n,p)$$ 的对数似然**

观察到 $$Y = \sum_{i=1}^n X_i$$ 服从 $$\mathrm{Binomial}(n,p)$$，其概率质量函数为 $$\binom{n}{y} p^y (1-p)^{n-y}$$，因此对数似然函数为

$$
\ell(p \mid Y) = \log\binom{n}{Y} + Y\log p + (n - Y)\log(1 - p).
$$

**Step 2：求 Score Statistic 与 Fisher Information**

对 $$p$$ 求一阶导数，得到 Score Statistic：

$$
S(Y \mid p) = \frac{\partial}{\partial p} \ell(p \mid Y) = \frac{Y}{p} - \frac{n-Y}{1-p} = \frac{Y(1-p) - (n-Y)p}{p(1-p)} = \frac{Y - np}{p(1-p)} = \frac{n(\hat{p}-p)}{p(1-p)}.
$$

再对 $$p$$ 求二阶导数：

$$
\frac{\partial^2}{\partial p^2} \ell(p \mid Y) = -\frac{Y}{p^2} - \frac{n-Y}{(1-p)^2}.
$$

取期望（利用 $$\mathbb{E}_p[Y] = np$$ 与 $$\mathbb{E}_p[n-Y] = n(1-p)$$）：

$$
\mathbb{E}_p\!\left[\frac{\partial^2}{\partial p^2} \ell(p \mid Y)\right] = -\frac{np}{p^2} - \frac{n(1-p)}{(1-p)^2} = -\frac{n}{p} - \frac{n}{1-p} = -\frac{n}{p(1-p)}.
$$

因此期望 Fisher 信息量为 $$-\mathbb{E}_p\!\left[\frac{\partial^2}{\partial p^2} \ell(p \mid Y)\right] = \frac{n}{p(1-p)}$$。

**Step 3：化简渐近枢轴量 $$Q(Y \mid p)$$ 并反解一元二次不等式**

将分子分母相除：

$$
Q(Y \mid p) = \frac{\frac{n(\hat{p}-p)}{p(1-p)}}{\sqrt{\frac{n}{p(1-p)}}} = \frac{\hat{p} - p}{\sqrt{p(1-p)/n}}.
$$

令 $$\vert Q(Y \mid p)\vert \le z$$（简记 $$z = z_{1-\alpha/2}$$），即得到隐式置信集合：

$$
\left\{ p \in (0,1) : \left\vert\frac{\hat{p} - p}{\sqrt{p(1-p)/n}}\right\vert \le z_{1-\alpha/2} \right\}.
$$

为了把 $$p$$ 显式解出来，两边平方整理成关于 $$p$$ 的一元二次不等式：

$$
(\hat{p} - p)^2 \le \frac{z^2}{n} p(1-p) \iff \left(1 + \frac{z^2}{n}\right) p^2 - \left(2\hat{p} + \frac{z^2}{n}\right) p + \hat{p}^2 \le 0.
$$

用求根公式解出两根，便得到大名鼎鼎的 <strong>Wilson Score Interval</strong> $$[L_p, U_p]$$：

$$
L_p,\; U_p = \frac{\hat{p} + \frac{z^2}{2n} \;\mp\; z\sqrt{\frac{\hat{p}(1-\hat{p})}{n} + \frac{z^2}{4n^2}}}{1 + \frac{z^2}{n}}.
$$

最后回应题干中求 $$\frac{p}{1-p}$$ 区间的要求：因为函数 $$g(p) = \frac{p}{1-p}$$ 在 $$(0,1)$$ 上<strong>严格单调递增</strong>，区间映射保持端点与覆盖概率不变。当 $$0 < \hat{p} < 1$$ 时，严格有 $$0 < L_p < U_p < 1$$，因此 $$\frac{p}{1-p}$$ 的 $$1-\alpha$$ Score 置信区间就是

$$
\left[\frac{L_p}{1-L_p},\;\; \frac{U_p}{1-U_p}\right] \subset (0, \infty).
$$

在边界样本处：当 $$\hat{p}=0$$ 时有 $$L_p = 0,\; U_p = \frac{z^2}{n+z^2}$$，在 $$p \in (0,1)$$ 上反解得到 $$p \in (0, U_p]$$ 及赔率区间 $$\big(0,\, \frac{z^2}{n}\big]$$；当 $$\hat{p}=1$$ 时有 $$L_p = \frac{n}{n+z^2},\; U_p = 1$$，此时 $$U_p/(1-U_p)$$ 发散，对应 $$p \in [L_p, 1)$$ 及半无限赔率区间 $$\big[\frac{n}{z^2},\, +\infty\big)$$。这正是 Score 区间比 Wald + [Delta Method](/statistics/ch05-06.html#c78) 优越之处：在 $$0 < \hat{p} < 1$$ 时严格落在 $$(0,1)$$ 与 $$(0,\infty)$$ 内，在边界 $$\hat{p}=0$$ 或 $$\hat{p}=1$$ 时也绝不越出 $$[0,1]$$ 与 $$[0,\infty)$$ 且保持正长度、不会退化为单点！

</details>

<h3 id="L5-24" markdown="span">P24–25　Likelihood Ratio Statistic 置信集与三大渐近区间横向对比 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW9 Q2(a) 要反演 $$N(\theta,a\theta)$$ 中关于 $$a$$ 的 LRT。若采用 Wilks 的卡方临界值，要写明是渐近置信集。</p>

<p class="review slate" markdown="span"><strong>完全没讲</strong> 11 月 16 日课上，老师讲完 Score 例题就结束了本讲。这里仅指用 Wilks 近似反演的渐近 LRT 区间。P11 的正态 LRT 反演和 Wald 法都讲过。</p>

第三条大样本路线是直接把 Lecture 4 讲过的广义似然比检验（LRT）与 <strong>[Wilks' Theorem](/statistics/ch04-05.html#c64)</strong> 搬过来做检验反演（对应第 24–25 页）：

<div id="c80" class="definition" markdown="1">

<h4 markdown="span">定义　基于 LRT 与 Wilks' Theorem 的渐近置信集（P24）</h4>

设未知参数向量 $$\theta \in \mathbb{R}^k$$（$$k \times 1$$ 维），$$\hat{\theta}$$ 为无约束 <strong>[MLE](/statistics/ch03-03.html#c25)</strong>。针对点零假设 $$H_0 : \theta = \theta_0$$ vs. $$H_1 : \theta \ne \theta_0$$，在正则条件下，<strong>[Wilks' Theorem](/statistics/ch04-05.html#c64)</strong> 保证当 $$H_0$$ 为真时

$$
-2 \log\!\left(\frac{L(\theta_0)}{L(\hat{\theta})}\right) \xrightarrow{d} \chi^2_k.
$$

因此，$$H_0$$ 的大样本近似接受域为 $$-2\log\!\left(\frac{L(\theta_0)}{L(\hat{\theta})}\right) \le \chi^2_{k, 1-\alpha}$$。反演该接受域，即得渐近 $$1-\alpha$$ 置信集：

$$
C_n = \left\{ \theta : -2 \log\!\left(\frac{L(\theta)}{L(\hat{\theta})}\right) \le \chi^2_{k, 1-\alpha} \right\}
  = \left\{ \theta : \frac{L(\theta)}{L(\hat{\theta})} \ge e^{-\chi^2_{k, 1-\alpha}/2} \right\}.
$$

可以证明对每个真参数 $$\theta$$，都有 $$P_\theta(\theta \in C_n) \to 1 - \alpha$$（$$n \to \infty$$）。（由于连续极限下边界等号的概率为 $$0$$，内部写 $$>$$ 与 $$\ge$$ 渐近等价。）

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　Bernoulli 模型下 Wald 与 LRT 置信区间的直接对比（P25）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(p)$$，记 $$Y = \sum_{i=1}^n X_i$$，$$\hat{p} = Y/n$$。分别写出 $$p$$ 的 Wald 渐近置信区间与 LRT 渐近置信区间。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

-   <strong>Wald 区间</strong>：利用 $$\frac{\hat{p}-p}{\sqrt{\hat{p}(1-\hat{p})/n}} \xrightarrow{d} N(0,1)$$，直接得到显式区间：

    $$
    C_{\mathrm{Wald}} = \left(\hat{p} - z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\;\; \hat{p} + z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right).
    $$

-   <strong>LRT 区间</strong>：似然函数为 $$L(p) = p^Y (1-p)^{n-Y}$$（组合数在比值中消去），于是 $$k=1$$ 维的 LRT 置信集为：

    $$
    C_{\mathrm{LRT}} = \left\{ p \in [0,1] : -2 \log\!\left(\frac{p^Y (1-p)^{n-Y}}{\hat{p}^Y (1-\hat{p})^{n-Y}}\right) \le \chi^2_{1, 1-\alpha} \right\}.
    $$

    注意：$$\chi^2_{1, 1-\alpha} = (z_{1-\alpha/2})^2$$。$$C_{\mathrm{LRT}}$$ 一般没有初等闭式解，需通过数值求根（如二分法或牛顿法）确定左右端点。但当 $$n$$ 很大且 $$p$$ 不在边界附近时，对对数似然在 $$\hat{p}$$ 处作二阶 Taylor 展开可知，Wald、Score、LRT 三者的区间会几乎重合！

</details>

<h4 markdown="span">速查　Module 5 核心对比：Wald vs. Score vs. LRT 三大渐近置信区间</h4>

| 方法 | 核心枢轴量 / 判据 | 解析闭式解 | 几何特性与边界表现（以 Bernoulli 为例） |
| :--- | :--- | :--- | :--- |
| <strong>Wald</strong> | $$\dfrac{\hat{\theta}-\theta}{\widehat{\mathrm{se}}(\hat{\theta})} \sim N(0,1)$$ | <strong>直接显式</strong> | 永远以 $$\hat{p}$$ 为对称中心；小样本或 $$\hat{p}=0,1$$ 时可能越出 $$[0,1]$$ 或退化为单点 $$\{0\},\{1\}$$；<strong>不具有参数变换不变性</strong>。 |
| <strong>Score</strong> | $$\dfrac{S(\theta)}{\sqrt{\mathcal{I}_n(\theta)}} \sim N(0,1)$$ | 多数可解（如二次方程） | 保留参数方差 $$p(1-p)$$；不会越界，$$\hat{p}=0,1$$ 时仍有合理宽度；<strong>在单调变换下不变</strong>。 |
| <strong>LRT</strong> | $$-2\log\dfrac{L(\theta)}{L(\hat{\theta})} \sim \chi^2_k$$ | 通常需数值求解 | 轮廓由似然函数水平截集决定，自动适应非对称偏态；在所有一一变换下<strong>完全保持不变</strong>。 |

## 5.7 区间长度、最优性与检验

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=27) · [本讲导学](/statistics/ch05-01.html) · [速查与勘误](/statistics/ch05-08.html) · [精选作业](/statistics/ch05-09.html)</p>

<p id="L5-m6" class="stats-module" markdown="span">模块 6　·　P26–36　·　Evaluating Intervals, Optimal Length &amp; Tests vs. CIs</p>

前面几个模块解决了“怎么造出达到 $$1-\alpha$$ 覆盖率的置信区间”。但同一个 $$1-\alpha$$ 往往对应无穷多种造法（比如等尾切分还是非等尾切分？）。本模块对应课程第 26 至 36 页，探讨两个收官问题：<strong>在覆盖率达标的前提下，如何让区间尽可能短？</strong> 以及 <strong>为什么报告置信区间比简单给出假设检验结论更有信息量？</strong>

<h3 id="L5-26" markdown="span">P26–29　区间评价准则、Example 9.3.1 与 Unimodal Density <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 11 月 16 日课上，老师提到在给定区间族和覆盖要求下比较长度。具体优化计算、单峰条件与证明为非重点。</p>

评价一个置信区间的两个基本维度是<strong>长度（Length，越短越精确）</strong>与<strong>覆盖概率（Coverage Probability，越高越可靠）</strong>。这是一对天然的矛盾：把区间拉成 $$(-\infty, +\infty)$$ 覆盖率是 $$100\%$$，但毫无用处。因此标准的最优性准则是：<strong>固定置信水平 $$1-\alpha$$，寻找长度（或期望长度）最短的置信区间。</strong>

<div class="example" markdown="1">

<h4 markdown="span">例题　Example 9.3.1（已知方差正态均值的最短置信区间，P27–29）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中 $$\sigma > 0$$ 已知。已知 $$Z = \frac{\sqrt{n}(\bar{X}-\mu)}{\sigma} \sim N(0,1)$$ 是一个枢轴量。若选取常数 $$a < b$$ 满足 $$P(a \le Z \le b) = 1 - \alpha$$，可得到形如

$$
\left\{\mu : \bar{x} - b\frac{\sigma}{\sqrt{n}} \le \mu \le \bar{x} - a\frac{\sigma}{\sqrt{n}}\right\}
$$

的 $$1-\alpha$$ 置信区间。问如何选择 $$a$$ 与 $$b$$ 使该区间的长度最小？为什么常见的“双侧等分 $$\alpha$$”在这里刚好是最优的？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

该置信区间的长度为

$$
\mathrm{Length} = \left(\bar{x} - a\frac{\sigma}{\sqrt{n}}\right) - \left(\bar{x} - b\frac{\sigma}{\sqrt{n}}\right) = (b - a)\frac{\sigma}{\sqrt{n}}.
$$

由于 $$\sigma/\sqrt{n}$$ 是与 $$a,b$$ 无关的正常数，最小化区间长度等价于求解约束优化问题：

$$
\min_{a < b} \; (b - a) \qquad \text{subject to} \qquad \int_a^b f_Z(z)\,dz = 1 - \alpha,
$$

其中 $$f_Z(z) = \frac{1}{\sqrt{2\pi}} e^{-z^2/2}$$ 是标准正态密度。

若将 $$\alpha$$ 平均分到左右两尾（即 $$a = -z_{1-\alpha/2},\; b = z_{1-\alpha/2}$$），微积分极值条件（利用 Lagrange 乘数法，令偏导数满足驻点条件）告诉我们：关键并不在于“左右两尾的概率刚好都是 $$\alpha/2$$”，而在于<strong>左右两个端点处的密度高度相等</strong>：

$$
f_Z(a) = f_Z(b) > 0, \qquad \text{且区间跨过密度峰顶（mode） } 0.
$$

对非对称分布（例如 $$\chi^2$$ 分布或 $$F$$ 分布），左右等分 $$\alpha/2$$ 往往<strong>不是</strong>最短的！真正决定最优性的是下面的一般几何概念与定理。

</details>

<div id="c81" class="definition" markdown="1">

<h4 markdown="span">定义　单峰密度函数（Unimodal Density Function，P29）</h4>

称一个概率密度函数 $$f(x)$$ 是 <strong>unimodal</strong>（单峰的），如果存在至少一个峰点（<strong>mode</strong>）$$x^* \in \mathbb{R}$$，使得：

-   当 $$x \le x^*$$ 时，$$f(x)$$ 单调不减（nondecreasing）；
-   当 $$x \ge x^*$$ 时，$$f(x)$$ 单调不增（nonincreasing）。

</div>

<h3 id="L5-30" markdown="span">P30–32　Theorem 9.3.2：单峰密度最短区间定理及其完整证明 <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>非重点</strong> 11 月 16 日课上，老师提过最短区间的思路。单峰密度下的等高端点条件和定理证明未讲，也未布置自证。</p>

<div id="c82" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem 9.3.2（单峰密度最短置信区间定理）</h4>

设 $$f(x)$$ 是一个 <strong>unimodal pdf</strong>。如果区间 $$[a, b]$$ 满足以下三个条件：

<ol type="i" markdown="1">
<li markdown="1">

$$\displaystyle\int_a^b f(x)\,dx = 1 - \alpha$$；

</li>
<li markdown="1">

$$f(a) = f(b) > 0$$；

</li>
<li markdown="1">

$$a \le x^* \le b$$，其中 $$x^*$$ 是 $$f(x)$$ 的一个 <strong>mode</strong>。

</li>
</ol>

那么 $$[a, b]$$ 是在所有满足条件 (i) 的区间中<strong>长度最短</strong>的（即对任意满足 $$\int_{a'}^{b'} f(x)\,dx = 1-\alpha$$ 的区间 $$[a', b']$$，必有 $$b' - a' \ge b - a$$）。

</div>

<div class="supp" markdown="1">

**直觉　几何直觉：一图看懂为什么“两端等高”最短**

把密度函数 $$f(x)$$ 想象成一座山坡，我们要用固定宽度尽量窄的底座 $$[a,b]$$ 在山峰下面圈出面积等于 $$1-\alpha$$ 的一块阴影：

-   假设 $$[a,b]$$ 左右两端点正好齐平在高度 $$h = f(a) = f(b)$$ 上。如果你把区间往左平移（如图中竞争区间 $$[a',b']$$），你在左边新捡回来的面积 $$[a',a]$$ <strong>全部踩在水平线 $$h$$ 下面</strong>，而你在右边丢掉的面积 $$[b',b]$$ <strong>全部站在水平线 $$h$$ 上面</strong>！
-   为了在面积不亏本的情况下换取同样面积，捡回的窄条必须比丢掉的窄条更宽，总长度自然只能变长、不可能变短！

</div>

![Theorem 9.3.2：单峰密度最短区间定理及其完整证明 · 图 2](fig/lecture-05-02.png){: width="1500" height="854" loading="lazy" decoding="async" }

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

我们证明其逆否命题：设 $$[a', b']$$ 是<strong>任意一个比 $$[a,b]$$ 更短的区间</strong>，即 $$b' - a' < b - a$$，只需证明它圈出的概率面积一定严格不足 $$1-\alpha$$：

$$
\int_{a'}^{b'} f(x)\,dx < 1 - \alpha.
$$

先处理 $$a' \le a$$ 的情形（由 $$b'-a' < b-a$$ 必有 $$b' < b$$）。若 $$b' \ge b$$，则由 $$b'-a' < b-a$$ 必有 $$a' > a$$，利用左右对称性（作反射 $$x \mapsto -x$$）证明完全相同；若 $$a < a' \le b' < b$$（即 $$[a', b'] \subset (a, b)$$），由于整个 $$[a, b]$$ 上恒有 $$f(x) \ge f(a) = f(b) > 0$$，直接有

$$
\begin{aligned}
  \int_{a'}^{b'} f(x)\,dx &= \int_a^b f(x)\,dx - \int_a^{a'} f(x)\,dx - \int_{b'}^b f(x)\,dx \\
  &\le (1-\alpha) - f(a)\big[(a'-a)+(b-b')\big] < 1-\alpha.
\end{aligned}
$$

下面只需在 $$a' \le a$$ 下，按 $$b'$$ 与 $$a$$ 的相对位置分两种情况讨论：

**Case 1：$$b' \le a$$（新区间与 $$[a,b]$$ 完全不相交或仅接于端点 $$a$$）**

此时有 $$a' \le b' \le a \le x^*$$。由 $$f$$ 在 $$(-\infty, x^*]$$ 上单调不减，对任意 $$x \in [a', b']$$ 有 $$f(x) \le f(b') \le f(a)$$；而对于原区间 $$[a,b]$$ 内的任意 $$x$$：

-   若 $$a \le x \le x^*$$，则 $$f(x) \ge f(a)$$；
-   若 $$x^* \le x \le b$$，则 $$f(x) \ge f(b) = f(a)$$。

因此整个 $$[a,b]$$ 上恒有 $$f(x) \ge f(a) > 0$$！于是连成一条严格不等式链：

$$
\int_{a'}^{b'} f(x)\,dx \le f(b')(b' - a') \le f(a)(b' - a') < f(a)(b - a) \le \int_a^b f(x)\,dx = 1 - \alpha.
$$

注意严格小于号来自已知条件 $$b'-a' < b-a$$ 且 $$f(a) > 0$$。

**Case 2：$$b' > a$$（新区间与 $$[a,b]$$ 有部分重叠）**

因为 $$a' \le a$$ 且 $$b' - a' < b - a$$，立刻推得 $$b' < a' + (b - a) \le a + b - a = b$$，所以四个端点的严格排序为：

$$
a' \le a < b' < b.
$$

把 $$[a', b']$$ 上的积分写成 $$[a,b]$$ 加上左边多出的一段 $$[a', a]$$、减去右边少掉的一段 $$[b', b]$$：

$$
\begin{aligned}
  \int_{a'}^{b'} f(x)\,dx &= \int_a^b f(x)\,dx + \left[\int_{a'}^a f(x)\,dx - \int_{b'}^b f(x)\,dx\right] \\
  &= (1 - \alpha) + \left[\int_{a'}^a f(x)\,dx - \int_{b'}^b f(x)\,dx\right].
\end{aligned}
$$

接下来分别对中括号里的两项放缩：

-   在 $$[a', a]$$ 上，因为 $$a' \le a \le x^*$$，单调不减性给出 $$f(x) \le f(a)$$，故 $$\int_{a'}^a f(x)\,dx \le f(a)(a - a')$$。
-   在 $$[b', b]$$ 上，注意到虽然 $$b'$$ 可能在 $$x^*$$ 左侧也可能在 $$x^*$$ 右侧，但无论哪种情况，$$[b', b] \subset [a, b]$$，刚才已证整个 $$[a,b]$$ 上恒有 $$f(x) \ge f(a) = f(b)$$，因此 $$\int_{b'}^b f(x)\,dx \ge f(b)(b - b')$$。

两式相减，并利用条件 (ii) $$f(a) = f(b) > 0$$：

$$
\int_{a'}^a f(x)\,dx - \int_{b'}^b f(x)\,dx \le f(a)(a - a') - f(b)(b - b') = f(a)\big[(b' - a') - (b - a)\big] < 0.
$$

从而 $$\int_{a'}^{b'} f(x)\,dx < 1 - \alpha$$。综合两种情况，任何更短的区间都不可能达到 $$1-\alpha$$ 覆盖率，定理证毕！ $$\blacksquare$$

</details>

<h3 id="L5-33" markdown="span">P33–34　Optimizing Expected Length：未知方差正态均值的最优期望长度 <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>非重点</strong> 未知方差正态均值区间的期望长度优化完全没讲，未见作业直接考查。</p>

当正态分布的方差 $$\sigma^2$$ 未知时，置信区间的长度 $$(b-a)\frac{S}{\sqrt{n}}$$ 本身是一个随样本标准差 $$S$$ 波动的随机变量。既然长度随机，就不能对每个样本固定要求最短，而改为最小化<strong>期望长度（Expected Length）</strong>。

<div class="example" markdown="1">

<h4 markdown="span">例题　未知方差正态均值 $$t$$-区间的期望长度最小化（P33–34）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中 $$\mu$$ 与 $$\sigma^2$$ 均未知。利用枢轴量 $$T = \frac{\sqrt{n}(\bar{X}-\mu)}{S} \sim t_{n-1}$$，对于满足 $$P(a \le T \le b) = 1-\alpha$$ 的置信区间

$$
\left[\bar{X} - b\frac{S}{\sqrt{n}},\;\; \bar{X} - a\frac{S}{\sqrt{n}}\right],
$$

证明使<strong>期望长度</strong> $$\mathbb{E}_\sigma[\mathrm{Length}(S)]$$ 最小的选取是 $$a = -t_{n-1, 1-\alpha/2},\; b = t_{n-1, 1-\alpha/2}$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：将期望长度分解为“常数因子 $$\times (b-a)$$”**

对任意样本标准差实现值 $$s$$，区间长度为 $$\mathrm{Length}(s) = (b - a)\frac{s}{\sqrt{n}}$$。对其取期望，注意 $$S/\sigma$$ 的分布（自由度为 $$n-1$$ 的卡方分布开方再除以 $$\sqrt{n-1}$$）完全不依赖 $$\mu$$ 和 $$\sigma$$，因此记常数 $$c(n) = \mathbb{E}[S/\sigma] > 0$$，就有

$$
\mathbb{E}_\sigma[\mathrm{Length}(S)] = (b - a)\frac{\mathbb{E}_\sigma[S]}{\sqrt{n}} = (b - a)\,c(n)\frac{\sigma}{\sqrt{n}}.
$$

**Step 2：直接套用 Theorem 9.3.2**

上式中的 $$c(n)\frac{\sigma}{\sqrt{n}}$$ 是不依赖 $$(a,b)$$ 的正常数，所以最小化期望长度等价于在约束 $$\int_a^b f_{t_{n-1}}(t)\,dt = 1-\alpha$$ 下最小化 $$b - a$$。

由于 $$t_{n-1}$$ 分布的概率密度函数关于 $$0$$ 对称且在 $$x^* = 0$$ 处单峰（unimodal），令 $$a = -t_{n-1, 1-\alpha/2}$$、$$b = t_{n-1, 1-\alpha/2}$$ 恰好同时满足 Theorem 9.3.2 的全部三个条件：（i）积分为 $$1-\alpha$$；（ii）$$f(a) = f(b) > 0$$；（iii）$$a \le 0 \le b$$。因此它就是期望长度严格最短的 $$1-\alpha$$ 置信区间！

</details>

<h3 id="L5-35" markdown="span">P35–36　Tests versus Confidence Sets（假设检验 vs. 置信区间，Figure 1） <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 11 月 11 日课上，老师用药效举例。区间既能说明效应有多大，也能看出估计有多精确。下图五种情形未逐项分析。</p>

全讲的最后两页（P35–36），站在统计推断全局的高度，回答了一个极富实战价值的问题：<strong>既然假设检验和置信区间数学上可以相互反演，为什么论文和实验报告里大家更推崇汇报置信区间？</strong>

设我们在检验双侧原假设 $$H_0 : \theta = 0$$ vs. $$H_1 : \theta \ne 0$$，某次分析给出了 5 个不同的 $$95\%$$ 置信区间（如下图 Figure 1 所示）：

![Tests versus Confidence Sets（假设检验 vs. 置信区间，Figure 1） · 图 3](fig/lecture-05-03.png){: width="1500" height="617" loading="lazy" decoding="async" }

<div class="supp" markdown="1">

**直觉　置信区间比“Reject / Don't Reject”多告诉了我们什么？**

只做假设检验，你会把情况 1 和 2 都笼统归为“不拒绝 $$H_0$$”，把情况 3、4、5 都笼统归为“拒绝 $$H_0$$”。但只要看一眼置信区间，差距立现：

1.  <strong>区分“真没效果”还是“样本量太小没查出来”</strong>（1 vs. 2）：情况 1 紧紧卡在 $$0$$ 附近，证明新药几乎确实无效；而情况 2 跨度从 $$-3$$ 到 $$+3$$，只是由于精度太差导致没法排除大效应，真正需要的结论是“请补充样本量”，而不是草率宣布无效。
2.  <strong>区分“统计显著性（Statistical Significance）”与“实际显著性（Practical Significance）”</strong>（4 vs. 5）：当样本量极大时，哪怕一种降压药只降血压 $$0.2\text{ mmHg}$$，情况 4 的区间 $$[0.18, 0.48]$$ 也会因为精度极高而不含 $$0$$（统计显著），但临床上几乎毫无治疗价值；情况 5 的 $$[5.0, 6.1]$$ 才同时具有科学发现价值与稳健精度。

因此，<strong>永远不要只满足于报告一个孤零零的 $$p$$ 值或“拒绝/不拒绝”结论，汇报置信区间是更负责、信息量更丰富的统计实践。</strong>

</div>

## 5.8 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-05.pdf#page=32) · [本讲导学](/statistics/ch05-01.html) · [精选作业](/statistics/ch05-09.html)</p>

<h3 id="L5-summary" markdown="span">全讲速查</h3>

**Lecture 5：Interval Estimation 期末核心速查表**

<h4 markdown="span">速查　一、基础定义与构造方法核心公式汇总</h4>

| 概念 / 模型 | 核心公式与关键结论（下侧分位数记号：$$P(Z \le z_q)=q$$） |
| :--- | :--- |
| <strong>覆盖率与置信系数</strong> | 覆盖概率 $$P_\theta(\theta \in [L(X), U(X)])$$；置信系数 $$\inf_{\theta \in \Theta} P_\theta(\theta \in [L(X), U(X)])$$。 |
| <strong>Duality Theorem</strong> | $$\{A(\theta_0)\}$$ 为 <strong>level-$$\alpha$$</strong> 检验 $$H_0:\theta=\theta_0$$ 接受域 $$\iff C(x) = \{\theta_0 : x \in A(\theta_0)\}$$ 为 $$1-\alpha$$ 置信集（<strong>size-$$\alpha$$</strong> 取等号）。 |
| <strong>单侧检验反演</strong> | 反演 $$H_1:\mu<\mu_0 \implies (-\infty, U(x)]$$；反演 $$H_1:\mu>\mu_0 \implies [L(x), +\infty)$$。 |
| <strong>Hoeffding（Bernoulli）</strong> | $$\big(\hat{p} - \epsilon_n,\; \hat{p} + \epsilon_n\big)$$，其中 $$\epsilon_n = \sqrt{\dfrac{\log(2/\alpha)}{2n}}$$（任意 $$n \ge 1$$ 严格覆盖 $$\ge 1-\alpha$$）。 |
| <strong>正态均值（$$\sigma$$ 已知）</strong> | $$\left[\bar{X} - z_{1-\alpha/2}\dfrac{\sigma}{\sqrt{n}},\;\; \bar{X} + z_{1-\alpha/2}\dfrac{\sigma}{\sqrt{n}}\right]$$（基于 $$Z$$-pivot，同时为最短长度区间）。 |
| <strong>正态均值（$$\sigma$$ 未知）</strong> | $$\left[\bar{X} - t_{n-1, 1-\alpha/2}\dfrac{S}{\sqrt{n}},\;\; \bar{X} + t_{n-1, 1-\alpha/2}\dfrac{S}{\sqrt{n}}\right]$$（基于 $$t$$-pivot，期望长度严格最短）。 |
| <strong>$$\mathrm{Uniform}(0, \theta)$$</strong> | $$\left[X_{(n)},\;\; \dfrac{X_{(n)}}{\alpha^{1/n}}\right]$$（基于尺度枢轴量 $$Q = X_{(n)}/\theta \sim \mathrm{Beta}(n,1)$$；平移区间 $$[Y+c, Y+d]$$ 置信系数为 $$0$$）。 |

<h4 markdown="span">速查　二、大样本三法与最优长度定理速查</h4>

| 方法 / 定理 | 核心公式与适用特性 |
| :--- | :--- |
| <strong>Delta Method</strong> | $$n^b(X_n - a) \xrightarrow{d} X$$ 且 $$g'(a)$$ 存在 $$\implies n^b\big(g(X_n) - g(a)\big) \xrightarrow{d} g'(a)\,X$$。 |
| <strong>Wald + Delta Method</strong> | $$\tau(\hat{\theta}_n) \pm z_{1-\alpha/2}\,\widehat{\mathrm{se}}\,\vert\tau'(\hat{\theta}_n)\vert$$，其中 $$\widehat{\mathrm{se}} = 1/\sqrt{\mathcal{I}_n(\hat{\theta}_n)}$$；显式易算但无参数变换不变性、边界易退化。 |
| <strong>Score（Wilson）区间</strong> | $$\left\{\theta : \dfrac{\vert S(x\mid\theta)\vert}{\sqrt{\mathcal{I}_n(\theta)}} \le z_{1-\alpha/2}\right\}$$；Bernoulli 解为 $$\dfrac{\hat{p} + \frac{z^2}{2n} \pm z\sqrt{\frac{\hat{p}(1-\hat{p})}{n} + \frac{z^2}{4n^2}}}{1 + z^2/n}$$，在单调变换下不变、不越界。 |
| <strong>LRT（Wilks）置信集</strong> | $$\left\{\theta : -2\log\!\left(\dfrac{L(\theta)}{L(\hat{\theta})}\right) \le \chi^2_{k, 1-\alpha}\right\}$$；在一切一一变换下保持不变，大样本下与 Wald/Score 趋同。 |
| <strong>Theorem 9.3.2</strong> | 单峰密度 $$f(x)$$（mode 为 $$x^*$$）下，若 $$[a,b]$$ 满足 (i) $$\int_a^b f(x)\,dx=1-\alpha$$、(ii) $$f(a)=f(b)>0$$、(iii) $$a\le x^*\le b$$，则 $$[a,b]$$ 长度最短。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>随机的是区间，不是参数</strong>：$$\theta$$ 是固定未知常数；切勿把已算出数值的 $$95\%$$ 置信区间解释成“$$\theta$$ 落入该固定区间的概率为 $$95\%$$”。
-   <strong>分位数上下侧记号切勿混用</strong>：下侧记号 $$z_{1-\alpha/2}, t_{\nu,1-\alpha/2}$$ 为正数，上侧记号常写作 $$z_{\alpha/2}, t_{\nu,\alpha/2}$$；做题时先统一约定后再代入。
-   <strong>单侧区间反演方向口诀</strong>：要截掉极大候选值得到上置信区间 $$(-\infty, U(x)]$$，需反演 $$H_1:\mu<\mu_0$$（左尾拒绝）；要得到下置信区间 $$[L(x), +\infty)$$，需反演 $$H_1:\mu>\mu_0$$（右尾拒绝）。
-   <strong>尺度族 vs. 位置族枢轴量</strong>：$$\mathrm{Uniform}(0,\theta)$$ 属尺度族，应选 $$X_{(n)}/\theta$$（且密度 $$nt^{n-1}$$ 递增，将 $$\alpha$$ 全放左尾取 $$[X_{(n)}, X_{(n)}/\alpha^{1/n}]$$ 更短）；平移型区间 $$[Y+c, Y+d]$$ 在 $$\theta\to\infty$$ 时覆盖率趋于 $$0$$。
-   <strong>非对称分布不能盲目等分 $$\alpha$$</strong>：Theorem 9.3.2 要求“两端密度相等 $$f(a)=f(b)>0$$”，仅当密度对称单峰（如 $$N(0,1)$$、$$t_{n-1}$$）时才等价于左右各切 $$\alpha/2$$。
-   <strong>统计显著 $$\neq$$ 实际显著</strong>：汇报置信区间能同时展示效应大小与估计精度，区分“真无效 vs. 样本不足”及“统计显著 vs. 临床/实际显著”。

<h3 id="L5-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-05.pdf#page=34)

**附录：原课件（Lecture 5）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述。为便于需要核对原始课程 Slides（Lecture 5）的读者查阅，现将原课件中的公式、符号、排版与重复页错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 5，P1–P36）逐页勘误清单</h4>

-   <strong>P2（空格排版笔误）</strong>：第二条定义中 “$$\theta$$is any” 漏掉空格。正文已规范排版。
-   <strong>P3–P4（整页重复与文字笔误）</strong>：P3 与 P4 两页内容完全重复；且末两行存在英文拼写疏漏（“are sometime known as” 应为 “sometimes”，“is called $$1-\alpha$$ confidence interval” 缺冠词 “a”）。正文已将两页合并精讲。
-   <strong>P7（与后文内容的衔接提示）</strong>：底部 NOTE 声称 “we will not discuss optimality”，但本讲后续 P26–P34 实际专题讲授了最短长度与期望最短长度最优性定理。
-   <strong>P8（语法与括号歧义）</strong>：第一句存在语法多余词（“with strictly bounded ... , then”）；$$\epsilon_n = \sqrt{\log(2/\alpha)/2n}$$ 分母未加括号。正文已统一写作 $$\epsilon_n = \sqrt{\frac{\log(2/\alpha)}{2n}}$$。
-   <strong>P9（覆盖率等号不严谨、符号与语法笔误）</strong>：第一部分条件仅为 <strong>level-$$\alpha$$</strong> 检验，结论却误写为等号 $$P_\theta(\theta \in C(\boldsymbol{X})) = 1-\alpha$$（与 P10 证明得到的 $$\ge 1-\alpha$$ 不符）；样本空间误用 $$\chi$$ 代替 $$\mathcal{X}$$；第二部分出现语法多余词（“For every $$\theta_0\in\Theta$$, then ...”）。正文已修正为 $$\ge 1-\alpha$$（注明 <strong>size-$$\alpha$$</strong> 时取等）及 $$\mathcal{X}$$。
-   <strong>P11（大小写混用）</strong>：接受域 $$A(\mu_0)$$ 与置信集 $$C(\boldsymbol{x})$$ 集合内部混用大写随机变量 $$\boldsymbol{X}, \bar{X}$$。正文在集合表达式中统一使用小写观测值 $$\boldsymbol{x}, \bar{x}$$。
-   <strong>P13–P14（记号切换与条件省略）</strong>：P13 未显式声明 $$\sigma$$ 未知即使用样本标准差 $$S$$；分位数由 P11 的下侧记号切换为上侧记号 $$t_{n-1,\alpha}$$；P14 最后一步未显式写出半无限区间 $$(-\infty, \bar{x}+t_{n-1,\alpha}\frac{s}{\sqrt{n}}]$$。正文已补全条件、统一采用下侧分位数 $$t_{n-1,1-\alpha}$$ 并给出显式区间。
-   <strong>P16（正态方差漏平方与术语误称）</strong>：第一行总体分布误写为 $$N(\mu,\sigma)$$（漏写平方）；下方将样本标准差 $$S$$ 误称为 “sample variance”（$$S^2$$ 才是 sample variance）。正文已修正为 $$N(\mu,\sigma^2)$$ 并区分 $$S$$ 与 $$S^2$$。
-   <strong>P20（下标不一致与函数记号切换）</strong>：$$\hat{\theta}_n$$ 与 $$\hat{\theta}$$ 下标不统一；标题目标函数写 $$\tau(\theta)$$，最末一条却切换为 $$\pi(\theta)$$。正文统一使用 $$\hat{\theta}_n$$ 与 $$\tau(\theta)$$。
-   <strong>P21（方差公式漏平方与右端点根号错位）</strong>：第三条方差近似式 $$\frac{p(1-p)}{n}(\frac{1}{(1-p)^2})$$ 漏写括号外平方；最下方置信区间右侧溢出页面，且把根号错套在点估计 $$\frac{\hat{p}}{1-\hat{p}}$$ 外面（漏给 $$\widehat{\operatorname{Var}}(\cdot)$$ 加根号）。正文已修正为 $$\left[\frac{1}{(1-p)^2}\right]^2$$ 与 $$\frac{\hat{p}}{1-\hat{p}} \pm z_{1-\alpha/2}\sqrt{\widehat{\operatorname{Var}}(\frac{\hat{p}}{1-\hat{p}})}$$。
-   <strong>P22–P23（拼写、对数似然正负号与二阶导期望负号错误）</strong>：P22 误拼 “pivital” 与 “an asymptotically optimality property”，且分母混用 $$l$$ 与 $$\log L$$，并切换为上侧分位数 $$z_{\alpha/2}$$；P23 题干要求求 $$p/(1-p)$$ 的置信区间但结尾仅写出 $$p$$ 的区间，且对数似然错写为 $$-\,(n-y)\log(1-p)$$（应为 $$+$$）、混用 $$\theta$$ 与 $$p$$（以及 $$y$$ 与 $$Y$$），二阶导期望 $$\mathbb{E}_p(\ell'')$$ 漏写负号（错写为 $$\frac{n}{p(1-p)}$$）。正文已全部修正并补全 Wilson 显式解及 $$p/(1-p)$$ 区间。
-   <strong>P24（冠词笔误与记号切换）</strong>：第一条误写 “an confidence set”；分位数切回下侧记号 $$\chi^2_{k,1-\alpha}$$。
-   <strong>P27–P29（枢轴量漏 $$\sqrt{n}$$ 与分位数混乱）</strong>：P27 枢轴量 $$Z=(\bar{X}-\mu)/\sigma$$ 漏写分子 $$\sqrt{n}$$；P29 误拼 “equality”“spitting”，且写为 $$a=Z_{\alpha/2},\; b=-z_{\alpha/2}$$（混用大小写并临时切换为负的下侧分位数），第三条又将端点漏写负号写作 “at $$z_{\alpha/2}$$ and $$z_{\alpha/2}$$”。正文已统一补全 $$\sqrt{n}$$ 并使用 $$-z_{1-\alpha/2}$$ 与 $$z_{1-\alpha/2}$$。
-   <strong>P30–P31（英文语法笔误）</strong>：P30 出现 “Le the interval ... satisfies” 与 “that satisfies (i)”；P31 出现 “the proof being similar”。
-   <strong>P33–P34（枢轴量漏 $$\sqrt{n}$$、重复词与分位数切换）</strong>：P33 枢轴量 $$T=(\bar{X}-\mu)/S$$ 漏写分子 $$\sqrt{n}$$；第三条重复排印 “the shortest length $$1-\alpha$$ shortest length $$1-\alpha$$”；P33–P34 分位数又切换为上侧记号 $$t_{n-1,\alpha/2}$$。正文已全部修正并统一为 $$t_{n-1,1-\alpha/2}$$。

## 5.9 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch05-01.html) · [速查与勘误](/statistics/ch05-08.html)</p>

<h3 id="hw9q5" markdown="span">HW9 第 5 题　反演双侧和单侧检验</h3>

设 $$X_1,\dots,X_n$$ 独立同分布于 $$N(\theta,\sigma^2)$$，$$\sigma^2$$ 已知。写出下列各组假设的水平 $$\alpha$$ 检验的接受域，并反演得到 $$1-\alpha$$ 置信区间。记 $$z_q=\Phi^{-1}(q)$$。

**(a)**

$$H_0:\theta=\theta_0$$ 对 $$H_1:\theta\ne\theta_0$$。

**(b)**

$$H_0:\theta\ge\theta_0$$ 对 $$H_1:\theta<\theta_0$$。

**(c)**

$$H_0:\theta\le\theta_0$$ 对 $$H_1:\theta>\theta_0$$。

<details class="hint" markdown="1">
<summary>查看提示</summary>

先固定候选值写出不拒绝的样本，再固定观测值解出所有可保留的候选值。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

当 $$\theta = \theta_0$$ 时，$$Z_0 = \frac{\sqrt{n}(\bar X - \theta_0)}{\sigma} \sim N(0,1)$$。

> **[检验反演（第 5 讲 P9–10）](/statistics/ch05-04.html#c76)**
>
> 给定样本，把接受域中的 $$\theta_0$$ 当作变量。真值被区间覆盖，当且仅当相应检验未拒绝。下方每组先列接受域，再列反解出的区间。

<strong>a)</strong> $$H_0:\theta = \theta_0$$ vs $$H_1:\theta \ne \theta_0$$：

$$
A(\theta_0) = \left\{x : \vert\bar x - \theta_0\vert \le z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}\right\}
$$

$$
\left[\bar X - z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}},\;\; \bar X + z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}\right].
$$

> **[单侧方向（第 5 讲 P9–10）](/statistics/ch05-04.html#c76)**
>
> 以 (b) 为例，$$\bar x\ge\theta_0-c$$ 移项得到 $$\theta_0\le\bar x+c$$。左尾拒绝给出的是参数上界。

<strong>b)</strong> $$H_0:\theta \ge \theta_0$$ vs $$H_1:\theta < \theta_0$$（$$\bar X$$ 偏小时拒绝 $$H_0$$）：

$$
A(\theta_0) = \left\{x : \bar x \ge \theta_0 - z_{1-\alpha}\frac{\sigma}{\sqrt{n}}\right\}
$$

$$
\left(-\infty,\;\; \bar X + z_{1-\alpha}\frac{\sigma}{\sqrt{n}}\right].
$$

<strong>c)</strong> $$H_0:\theta \le \theta_0$$ vs $$H_1:\theta > \theta_0$$（$$\bar X$$ 偏大时拒绝 $$H_0$$）：

$$
A(\theta_0) = \left\{x : \bar x \le \theta_0 + z_{1-\alpha}\frac{\sigma}{\sqrt{n}}\right\}
$$

$$
\left[\bar X - z_{1-\alpha}\frac{\sigma}{\sqrt{n}},\;\; +\infty\right).
$$

两个单侧检验在原假设边界上达到最大拒绝概率 $$\alpha$$。以 (b) 为例，$$\theta$$ 增大使 $$\bar X$$ 的分布右移，落入左侧拒绝域的概率随之减小。

<aside class="stats-lab" id="lab-hw9q5" data-lab="hw9q5" markdown="1">

<p class="lab-label">动手验算</p>
<h4>同一个候选值，哪一侧会拒绝？</h4>

固定 x̄ = 2，σ/√n = 1，α = 5%。让 θ₀ 依次落在 0、2、4，比较 (b) 和 (c)。

<div data-experiment hidden>
<div data-control><label>候选值 θ₀ <output for="control-hw9q5"></output><input type="range" id="control-hw9q5" min="-100" max="500" step="5" value="200"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

左尾检验在观测偏小时拒绝，所以太大的候选值被排除，留下 θ₀ ≤ 2+1.645。右尾检验在观测偏大时拒绝，留下 θ₀ ≥ 2−1.645。图中箭头表示区间向该方向无限延伸。

[相关知识卡　Theorem（假设检验接受域与置信集的对偶定理 / Test–Confidence Set Duality）](/statistics/ch05-04.html#c76)

</details>

</aside>

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 5 讲 P9–10](/statistics/ch05-04.html#L5-9) [第 5 讲 P12–14](/statistics/ch05-04.html#L5-12)</p>

<h3 id="hw9q4" markdown="span">HW9 第 4 题　位置与尺度模型的最大值枢轴</h3>

分别从下列总体独立同分布抽样 $$X_1,\dots,X_n$$，求 $$\theta$$ 的 $$1-\alpha$$ 置信区间。支撑集之外密度为零。

**(a)**

$$f(x\mid\theta)=1$$，$$\theta-\tfrac12<x<\theta+\tfrac12$$。

**(b)**

$$f(x\mid\theta)=2x/\theta^2$$，$$0<x<\theta$$，$$\theta>0$$。

<details class="hint" markdown="1">
<summary>查看提示</summary>

平移参数先做减法，尺度参数先做除法。再用独立性计算最大值分布。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

记 $$X_{(n)} = \max_i X_i$$。

> **[枢轴量（第 5 讲 P15）](/statistics/ch05-05.html#c77)**
>
> 所构造的量本身可以含未知参数，只要分布不再含它。这里最大值不超过 $$t$$，等价于每个观测都不超过 $$t$$，所以单点分布函数要取 $$n$$ 次方。

<strong>a)</strong> $$\because\; X_i - \theta + \frac{1}{2} \sim U(0,1)$$ i.i.d.，取 pivot $$Q = X_{(n)} - \theta + \frac{1}{2}$$，其 cdf 为

$$
P(Q \le t) = t^n, \qquad 0 \le t \le 1,
$$

不含 $$\theta$$。取 $$c_n = \alpha^{1/n}$$ $$\Rightarrow$$ $$P(c_n \le Q \le 1) = 1 - \alpha$$ $$\Rightarrow$$ $$1-\alpha$$ CI：

$$
\left[X_{(n)} - \frac{1}{2},\;\; X_{(n)} + \frac{1}{2} - \alpha^{1/n}\right].
$$

<strong>b)</strong> $$F(x) = (x/\theta)^2$$（$$0 < x < \theta$$）。取 pivot $$Q = X_{(n)}/\theta$$，对 $$0 \le t \le 1$$ 有

$$
P(Q \le t) = \big(F(t\theta)\big)^n = t^{2n},
$$

不含 $$\theta$$。取 $$c_n = \alpha^{1/(2n)}$$ $$\Rightarrow$$ $$P(c_n \le Q \le 1) = 1 - \alpha$$ $$\Rightarrow$$ $$1-\alpha$$ CI：

$$
\left[X_{(n)},\;\; \frac{X_{(n)}}{\alpha^{1/(2n)}}\right].
$$

> **[核对覆盖率（第 5 讲 P3–4）](/statistics/ch05-02.html#c74)**
>
> 第二问的覆盖事件恰为 $$\alpha^{1/(2n)}\le X_{(n)}/\theta\le1$$，其概率为 $$1-(\alpha^{1/(2n)})^{2n}=1-\alpha$$，对每个 $$\theta>0$$ 都成立。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 5 讲 P17–18](/statistics/ch05-05.html#L5-17) [第 5 讲 P15](/statistics/ch05-05.html#L5-15)</p>
