---
layout: note
kind: note
title: "第七章　统计决策理论"
course: statistics
order: 7
date: 2027-01-01
---

## 7.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-07.pdf#page=3) · [速查与勘误](/statistics/ch07-07.html) · [精选作业](/statistics/ch07-08.html)</p>

<h3 id="L7-1" markdown="span">P1　统计决策理论（Statistical Decision Theory）</h3>

**导言：用统一的“损失–风险–最优性”框架俯瞰全部统计推断**

<p class="muted" markdown="span">Lecture 7 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 7: Statistical Decision（统计决策论）</strong>。

在前面的课程中，我们分别学习了点估计（Lecture 3）、假设检验（Lecture 4）、区间估计（Lecture 5）和贝叶斯方法（Lecture 6）。今天，我们将退后一步，站在更高的抽象视角，用 Abraham Wald 建立的<strong>统计决策论（Statistical Decision Theory）</strong>把所有这些统计问题统一到一个共同的数学舞台上：

-   点估计、假设检验乃至工程与环境决策，本质上都是<strong>“观测数据 $$X$$ $$\longrightarrow$$ 采取行动 $$a = T(X)$$ $$\longrightarrow$$ 承担损失 $$L(\theta, a)$$”</strong>的过程；
-   衡量一条规则好坏的标尺，是把随机样本平均掉之后的<strong>[风险函数（risk function）](/statistics/ch07-03.html#c110)</strong> $$R(\theta, T) = \mathbb{E}_\theta[L(\theta, T(X))]$$；
-   当不同规则的风险曲线相互交叉、不存在“处处碾压”的一致最优规则时，我们通过<strong>加权平均（贝叶斯风险）</strong>或<strong>盯住最坏情况（最大风险 / 极小极大准则）</strong>来做出科学抉择——并在最后通过经典的 <strong>Hodges 超有效反例</strong>深刻领悟：为什么评价大样本最优性时必须关注<strong>一致渐近（uniform asymptotics）</strong>而非逐点渐近！

下面这张全景知识地图帮你一眼串联起全讲 37 页、5 大模块的逻辑脉络：

![统计决策理论知识结构图 · 图 1](fig/lecture-07-01.png){: width="1500" height="883" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与阅读提醒**

本讲融合了 Jun Shao《<em>Mathematical Statistics</em>》与 Larry Wasserman《<em>All of Statistics</em>》两本经典教材的体系，因此以下几个记号在前后页之间存在自然切换，阅读时请注意对应：

1.  <strong>参数空间记号</strong>：P6、P10、P11、P15 沿用 Shao 教材写作 $$\Omega$$；P17、P20、P22 沿用 Wasserman 教材写作 $$\Theta$$。两者完全指代同一参数空间。

2.  <strong>决策规则与估计量记号</strong>：抽象测度框架（P2–P16）中常记决策规则为 $$T(X)$$ 或 $$\delta$$；参数估计语境（P4–P37）中常记为 $$\hat{\theta}$$、$$\tilde{\theta}$$ 或 $$\theta^*$$。

3.  <strong>四类“风险”记号切勿混淆</strong>：

    -   <strong>风险函数</strong> $$R(\theta, \hat{\theta}) = \mathbb{E}_\theta[L(\theta,\hat{\theta})]$$：关于真实参数 $$\theta$$ 的函数；
    -   <strong>最大风险</strong> $$\bar{R}(\hat{\theta}) = \sup_{\theta\in\Theta} R(\theta,\hat{\theta})$$：单个估计量 $$\hat{\theta}$$ 在所有 $$\theta$$ 上的最坏风险；
    -   <strong>极小极大风险（minimax risk）</strong> $$\bar{R} = \inf_{\tilde{\theta}} \sup_{\theta\in\Theta} R(\theta,\tilde{\theta})$$：整个决策问题在所有估计量上能达到的最优最坏风险下界；
    -   <strong>贝叶斯风险与后验风险</strong>：$$B_\pi(\hat{\theta}) = \int_\Theta R(\theta,\hat{\theta})\pi(\theta)\,d\theta$$ 是对 $$(\theta, X^n)$$ 双重求平均的标量；$$r(\hat{\theta}\mid x^n) = \int_\Theta L(\theta,\hat{\theta})\pi(\theta\mid x^n)\,d\theta$$ 则是给定样本 $$x^n$$ 后对后验分布求平均的条件期望损失。

4.  <strong>规范化风险 $$R_n(\theta)$$</strong>：在 P35 与 P37 讨论 Hodges 估计量的大样本行为时，图中与结论里展示的是乘以样本量 $$n$$ 后的规范化均方误差 $$n\operatorname{MSE}(\tilde{\theta}_n) = n\mathbb{E}_\theta[(\tilde{\theta}_n - \theta)^2]$$（作为基准，样本均值满足 $$n\operatorname{MSE}(\bar{X}_n) \equiv 1$$）。

</div>

<h3 id="L7-guide" markdown="span">导学与复习提示</h3>

-   原课件共 37 页（<strong>P1–P37</strong>），节选后保留原页码，主讲：周晓华（Xiao-Hua Zhou）。
-   五个模块涵盖损失与风险、可容许性、贝叶斯与极小极大估计、MLE 的渐近性质及 Hodges 反例。另附路线图、速查表与勘误。

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW10 Q1、Q3、Q5 和 HW11 Q1–3。会按损失选规则、算频率风险和贝叶斯风险、比较最优准则，再用常风险法证明极小极大性。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 后验均值与相合性。 Beta–Bernoulli 后验均值、频率风险和极小极大估计（P10–11、P17–18、P22–29）。</p>

<p class="review teal" markdown="span"><strong>课堂提醒</strong> 12 月 9 日课上，老师提到会安排可容许性练习（P12–14）。P18 用普通平方损失，P30 用加权平方损失，极小极大估计也随之改变。</p>

<p class="review crimson" markdown="span"><strong>需会证明</strong> 12 月 9 日课上，老师要求自证 P26 的两项结论。绝对损失下取后验中位数，离散 $$0$$–$$1$$ 损失下取后验众数（HW10 Q1）。平方损失下取后验均值的证明也要会。</p>

<p class="review slate" markdown="span"><strong>没多讲</strong> 12 月 14 日课上，老师提到 Hodges 风险图（P35–37），未展开移动参数下的风险峰值推导。</p>

<h3 id="L7-modules" markdown="span">按课件页码阅读</h3>

-   [P2–9　统计决策框架与损失函数](/statistics/ch07-02.html)
-   [P10–16　风险函数、容许性与 Rao–Blackwell 定理](/statistics/ch07-03.html)
-   [P17–21　最大风险、贝叶斯风险与极小极大目标](/statistics/ch07-04.html)
-   [P22–30　贝叶斯估计量的求解与极小极大桥梁定理](/statistics/ch07-05.html)
-   [P31–37　MLE 的渐近极小极大性与 Hodges 超有效反例](/statistics/ch07-06.html)

<details class="review-list" markdown="1">
<summary>重点页码（9 处）</summary>

-   [P4–5　常见损失函数：一维参数与高维参数向量](/statistics/ch07-02.html#L7-4)
-   [P10–11　风险函数、偏差–方差分解与 $$\mathcal{T}$$-最优性](/statistics/ch07-03.html#L7-10)
-   [P15–16　Rao–Blackwell 定理（决策论版本）与两条选优路径](/statistics/ch07-03.html#L7-15)
-   [P17–18　最大风险 $$\bar{R}(\hat{\theta})$$、贝叶斯风险 $$B_\pi(\hat{\theta})$$ 与伯努利压缩估计量](/statistics/ch07-04.html#L7-17)
-   [P19–20　贝叶斯估计量与极小极大估计量](/statistics/ch07-04.html#L7-19)
-   [P22–24　后验分布、后验风险与最小化后验风险定理](/statistics/ch07-05.html#L7-22)
-   [P25–26　三大经典损失下的贝叶斯估计量与完整证明（含课后作业补全）](/statistics/ch07-05.html#L7-25)
-   [P27　共轭正态模型的平方损失贝叶斯估计量](/statistics/ch07-05.html#L7-27)
-   [P28–30　常风险定理、最不利先验与加权伯努利实例](/statistics/ch07-05.html#L7-28)

</details>

<h3 id="L7-cards" markdown="span">知识卡索引</h3>

-   [定义　行动空间、决策规则与损失函数（P2–P3）](/statistics/ch07-02.html#c106)
-   [定义　一维参数的四大经典损失函数（P4）](/statistics/ch07-02.html#c107)
-   [定义　高维参数向量的常用损失函数（P5）](/statistics/ch07-02.html#c108)
-   [定义　把一个行动换成一组行动的概率](/statistics/ch07-02.html#c109)
-   [定义　风险函数（Risk Function，P10）](/statistics/ch07-03.html#c110)
-   [定义　决策规则的偏序比较与 $$\mathcal{T}$$-最优性（P11）](/statistics/ch07-03.html#c111)
-   [定义　不容许性与容许性（Inadmissibility &amp; Admissibility，P12）](/statistics/ch07-03.html#c112)
-   [结论　Rao–Blackwell 定理（统计决策论版本，P15）](/statistics/ch07-03.html#c113)
-   [定义　最大风险与贝叶斯风险（Maximum Risk &amp; Bayes Risk，P17）](/statistics/ch07-04.html#c114)
-   [定义　贝叶斯估计量与极小极大估计量（P19–P20）](/statistics/ch07-04.html#c115)
-   [定义　【新增】广义贝叶斯规则（generalized Bayes rule）](/statistics/ch07-04.html#c116)
-   [结论　后验风险最小化定理（P23–P24）](/statistics/ch07-05.html#c117)
-   [结论　三大损失函数对应的贝叶斯估计量（P25）](/statistics/ch07-05.html#c118)
-   [结论　常风险贝叶斯定理与最不利先验引理（P28–P29）](/statistics/ch07-05.html#c119)
-   [结论　MLE 的渐近极小极大性（P31–P32）](/statistics/ch07-06.html#c120)
-   [结论　从 Hodges 反例中汲取的两条深刻教训（P36–P37）](/statistics/ch07-06.html#c121)

## 7.2 决策规则与损失函数

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-07.pdf#page=5) · [本讲导学](/statistics/ch07-01.html) · [速查与勘误](/statistics/ch07-07.html) · [精选作业](/statistics/ch07-08.html)</p>

<p id="L7-m1" class="stats-module" markdown="span">模块 1　·　P2–9　·　Decision Space and Loss Functions</p>

本模块对应第 2 至 9 页（P2–P9）。我们先建立统计决策问题的测度论四要素（总体族、样本空间、行动空间与损失函数），系统梳理一维与多维参数常用的损失函数，再通过点估计、假设检验和有毒废料清理三个由浅入深的案例说明如何根据观测选择行动。

<h3 id="L7-2" markdown="span">P2–3　统计决策空间、决策规则与损失函数</h3>

在统计推断中，我们从某个未知总体分布 $$P \in \mathcal{P}$$ 中抽取观测样本 $$X$$，然后依据观测到的样本信息做出某种“行动”（例如给出参数的估计值、拒绝或保留原假设、或制定一项工程治理方案）。统计决策论用严格的测度论语言刻画这一全过程：

<div id="c106" class="definition" markdown="1">

<h4 markdown="span">定义　行动空间、决策规则与损失函数（P2–P3）</h4>

设样本 $$X$$ 来自未知总体 $$P \in \mathcal{P}$$，其取值空间为 $$\mathcal{X}$$，配备 $$\sigma$$-代数 $$\mathcal{F}_X$$，构成<strong>样本空间（sample space）</strong> $$(\mathcal{X}, \mathcal{F}_X)$$。

1.  <strong>行动空间（action space）</strong>：设 $$\mathcal{A}$$ 为所有允许采取的行动（actions）构成的集合，$$\mathcal{F}_A$$ 是 $$\mathcal{A}$$ 上的一个 $$\sigma$$-代数，则可测空间 $$(\mathcal{A}, \mathcal{F}_A)$$ 称为行动空间。

2.  <strong>（非随机化）决策规则（decision rule）</strong>：一个从 $$(\mathcal{X}, \mathcal{F}_X)$$ 到 $$(\mathcal{A}, \mathcal{F}_A)$$ 的可测函数（即统计量）

    $$
    T : (\mathcal{X}, \mathcal{F}_X) \longrightarrow (\mathcal{A}, \mathcal{F}_A).
    $$

    一旦选定决策规则 $$T$$，每当观测到样本值 $$X$$，我们就采取行动 $$T(X) \in \mathcal{A}$$。

3.  <strong>损失函数（loss function）</strong>：用于量化决策后果的映射

    $$
    L : \mathcal{P} \times \mathcal{A} \longrightarrow [0, \infty),
    $$

    满足对每个固定的总体 $$P \in \mathcal{P}$$，函数 $$a \mapsto L(P, a)$$ 是 $$(\mathcal{A}, \mathcal{F}_A)$$ 上的 Borel 可测函数。

</div>

<div class="supp" markdown="1">

**直觉　为什么要求损失函数非负且可测？**

-   <strong>为什么需要损失函数（P3）</strong>：如果不先设定评价标准，就无法比较两个决策规则孰优孰劣，更无从构造“最优规则”。损失 $$L(P, a)$$ 衡量的是“当真实自然状态为 $$P$$、而我们采取行动 $$a$$ 时所付出的代价”。
-   <strong>为何要求非负（取值为 $$[0,\infty)$$）与可测</strong>：因为下一步要对 $$L(P, T(X))$$ 求数学期望来定义风险函数！可测性保证了 $$L(P, T(X))$$ 是良定义的随机变量；非负性保证其数学期望 $$\mathbb{E}_P[L(P, T(X))] \in [0,\infty]$$ 永远有定义（不会出现 $$\infty - \infty$$），并且允许我们在后续证明贝叶斯风险定理时无条件使用 Tonelli/Fubini 定理交换积分顺序！

</div>

<h3 id="L7-4" markdown="span">P4–5　常见损失函数：一维参数与高维参数向量 <small class="priority key">重点</small></h3>

在参数统计模型中，总体分布 $$P = P_\theta$$ 由参数 $$\theta \in \Theta$$（或 $$\Omega$$）唯一确定，行动空间通常取 $$\mathcal{A} = \Theta$$，决策规则就是一个参数估计量 $$\hat{\theta} = \hat{\theta}(X)$$，损失函数简记为 $$L(\theta, \hat{\theta})$$。

12 月 9 日课上，老师从损失讲到如何选规则。若知道 $$\theta$$，可以直接选损失最小的行动。实际能事先选定的是规则 $$\delta$$，观察 $$X=x$$ 后才得到行动 $$\delta(x)$$。所以先固定 $$\theta$$，把损失对可能出现的样本求平均，得到风险 $$R(\theta,\delta)$$。要比较两条风险曲线，还可以按先验求平均或看各自的最大值。

<div id="c107" class="definition" markdown="1">

<h4 markdown="span">定义　一维参数的四大经典损失函数（P4）</h4>

当未知参数 $$\theta \in \mathbb{R}$$ 为一维标量时，最常用的四种损失函数为：

1.  <strong>平方误差损失（squared error loss）</strong>：

    $$
    L(\theta, \hat{\theta}) = (\theta - \hat{\theta})^2.
    $$

2.  <strong>$$L_p$$ 损失（$$L_p$$ loss）</strong>（$$p > 0$$）：

    $$
    L(\theta, \hat{\theta}) = \vert\theta - \hat{\theta}\vert^p.
    $$

    特例：$$p=2$$ 退化为平方误差损失；$$p=1$$ 为<strong>绝对误差损失（absolute error loss）</strong> $$\vert\theta - \hat{\theta}\vert$$，对极端偏差的惩罚远比平方损失温和。

3.  <strong>$$0\text{--}1$$ 损失（zero-one loss）</strong>：

    $$
    L(\theta, \hat{\theta}) = \mathbf{1}(\theta \ne \hat{\theta}) =
        \begin{cases}
          0, & \theta = \hat{\theta}, \\
          1, & \theta \ne \hat{\theta}.
        \end{cases}
    $$

4.  <strong>Kullback–Leibler 损失（KL 散度损失）</strong>：

    $$
    L(\theta, \hat{\theta}) = \int \log\!\left(\frac{p(x;\theta)}{p(x;\hat{\theta})}\right) p(x;\theta)\,dx = D_{\mathrm{KL}}\big(P_\theta \,\Vert \, P_{\hat{\theta}}\big).
    $$

</div>

<div class="supp" markdown="1">

**直觉　KL 损失为什么永远满足非负性 $$L(\theta, \hat{\theta}) \ge 0$$？**

利用初等不等式 $$\log u \le u - 1$$（或 Jensen 不等式，因为 $$-\log$$ 为严格凸函数），对任意 $$\theta, \hat{\theta}$$ 有：

$$
\begin{align*}
  -L(\theta, \hat{\theta})
  &= \int \log\!\left(\frac{p(x;\hat{\theta})}{p(x;\theta)}\right) p(x;\theta)\,dx \\
  &\le \int \left(\frac{p(x;\hat{\theta})}{p(x;\theta)} - 1\right) p(x;\theta)\,dx
   = \int p(x;\hat{\theta})\,dx - \int p(x;\theta)\,dx = 1 - 1 = 0,
\end{align*}
$$

故 $$L(\theta, \hat{\theta}) \ge 0$$，且等号成立当且仅当 $$p(x;\hat{\theta}) = p(x;\theta)$$ 几乎处处成立。与只关注参数数值差的 $$(\theta-\hat{\theta})^2$$ 不同，KL 损失衡量的是<strong>整个分布之间的信息论距离</strong>，因此具有<strong>参数变换不变性</strong>！

</div>

当未知参数为高维向量 $$\boldsymbol{\theta} = (\theta_1, \dots, \theta_K)^\top \in \mathbb{R}^K$$、估计量为 $$\hat{\boldsymbol{\theta}} = (\hat{\theta}_1, \dots, \hat{\theta}_K)^\top$$ 时，平方损失与 $$L_p$$ 损失自然推广为向量范数形式（P5）：

<div id="c108" class="definition" markdown="1">

<h4 markdown="span">定义　高维参数向量的常用损失函数（P5）</h4>

设 $$\boldsymbol{\theta} = (\theta_1, \dots, \theta_K)^\top$$，对应的向量估计量为 $$\hat{\boldsymbol{\theta}} = (\hat{\theta}_1, \dots, \hat{\theta}_K)^\top$$，则：

1.  <strong>欧氏平方损失（Squared $$\ell_2$$ loss）</strong>：

    $$
    L(\boldsymbol{\theta}, \hat{\boldsymbol{\theta}}) = \Vert \boldsymbol{\theta} - \hat{\boldsymbol{\theta}}\Vert _2^2 = \sum_{j=1}^K (\hat{\theta}_j - \theta_j)^2.
    $$

2.  <strong>$$\ell_p$$ 距离与 $$L_p$$ 损失（$$p\ge1$$）。</strong>原 P5 写的是距离，12 月 9 日课上用它的 $$p$$ 次方作损失。

    $$
    \begin{aligned}
        d_p(\boldsymbol\theta,\boldsymbol a)&=\Vert \boldsymbol\theta-\boldsymbol a\Vert _p
           =\left(\sum_{j=1}^K \vert\theta_j-a_j\vert^p\right)^{1/p},\\
        L_p(\boldsymbol\theta,\boldsymbol a)&=d_p(\boldsymbol\theta,\boldsymbol a)^p
           =\sum_{j=1}^K\vert\theta_j-a_j\vert^p .
        \end{aligned}
    $$

</div>

例如 $$\boldsymbol a-\boldsymbol\theta=(3,4)$$，当 $$p=1$$ 时，距离与损失都是曼哈顿距离 $$7$$。当 $$p=2$$ 时，欧氏距离为 $$5$$，平方损失为 $$25$$。若误差向量以相等概率取 $$(0,0)$$ 和 $$(3,4)$$，平方损失的风险为 $$(0+25)/2=12.5$$，而先平均距离再平方只得到 $$[(0+5)/2]^2=6.25$$。所以计算风险必须按题目指定的损失先取幂，再取期望。

<h3 id="L7-6" markdown="span">P6–8　经典决策问题实例：点估计、假设检验与有毒废料清理</h3>

下面用三个具体例子说明：我们之前学过的所有统计推断问题，都可以无缝装进“$$(\mathcal{X},\mathcal{F}_X)\to(\mathcal{A},\mathcal{F}_A)$$ 与损失函数 $$L$$”的统一框架中。

1.  <strong>点估计（Point Estimation，P6）</strong>：基于样本 $$X = (X_1, \dots, X_n)$$ 对参数 $$\theta \in \Omega$$ 做出数值判断，行动空间取 $$\mathcal{A} = \Omega$$。例如决策规则取样本均值 $$T(X) = \bar{X}$$，最常用的损失函数为平方误差损失 $$L(\theta, a) = (\theta - a)^2$$（$$a \in \mathcal{A}$$）。

2.  <strong>假设检验（Hypothesis Testing，P6）</strong>：考虑检验问题 $$H_0 : P \in \mathcal{P}_0 \;\text{vs.}\; H_1 : P \in \mathcal{P}_1$$。此时行动空间只有两个离散决策：

    $$
    \mathcal{A} = \{0, 1\} \qquad (0 \text{ 表示不拒绝 } H_0,\quad 1 \text{ 表示拒绝 } H_0).
    $$

    任何非随机化决策规则 $$T : \mathcal{X} \to \{0, 1\}$$ 必然具有示性函数形式

    $$
    T(X) = \mathbf{1}_C(X), \qquad C \in \mathcal{F}_X,
    $$

    其中可测集 $$C = \{x \in \mathcal{X} : T(x) = 1\}$$ 正是我们在 Lecture 4 中熟悉的<strong>拒绝域（rejection region）</strong>！如果选用 $$0\text{--}1$$ 损失（判错记 $$1$$、判对记 $$0$$），那么 $$P \in \mathcal{P}_0$$ 时的期望损失 $$\mathbb{E}_P[L(P, T(X))] = \mathbb{P}_P(X \in C)$$ 恰是<strong>第一类错误概率</strong>，而 $$P \in \mathcal{P}_1$$ 时的期望损失 $$\mathbb{P}_P(X \notin C)$$ 恰是<strong>第二类错误概率</strong>。

除了经典的估计与检验，决策论还能优雅处理带有现实成本结构的<strong>多行动非对称决策问题</strong>：

<div class="example" markdown="1">

<h4 markdown="span">例题　有毒废料场地的土壤清理决策（P7–P8）</h4>

某危险有毒废料场地受化学污染，设土壤中真实的化学物质浓度为未知参数 $$\theta \ge 0$$。当 $$\theta$$ 超过给定的安全阈值 $$\theta_0 \ge 0$$ 时，该区域需要清理。由于治理资源有限，决策者希望把资金与精力集中在对公众健康风险更高的区域。

采集该区域的土壤样本后，我们必须在以下三种行动中择一执行，故行动空间为 $$\mathcal{A} = \{a_1, a_2, a_3\}$$：

-   $$a_1$$：<strong>彻底清理（complete clean-up）</strong>，耗费成本 $$c_1$$，可将有毒浓度降至 $$\le \theta_0$$（彻底消除健康风险）；
-   $$a_2$$：<strong>部分清理（partial clean-up）</strong>，耗费成本 $$c_2$$（满足 $$0 < c_2 < c_1$$），仅能将浓度降低一个已知的固定量 $$t > 0$$，清理后剩余浓度为 $$\theta - t$$；
-   $$a_3$$：<strong>不清理（no clean-up）</strong>，清理成本为 $$0$$。

此外，若清理后的残留浓度为 $$\theta_{\mathrm{rem}}$$，其对公众健康造成的损失为 $$c_3(\theta_{\mathrm{rem}} - \theta_0)_+$$（即 $$\theta_{\mathrm{rem}} > \theta_0$$ 时损失 $$c_3(\theta_{\mathrm{rem}} - \theta_0)$$，$$\theta_{\mathrm{rem}} \le \theta_0$$ 时损失为 $$0$$，其中 $$c_3 > 0$$）。请写出完整的损失函数表 $$L(\theta, a)$$ 并分析各行动的成本结构。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

每个行动的总损失等于<strong>“工程清理成本 $$+$$ 清理后的公众健康风险损失”</strong>。按真实浓度 $$\theta$$ 落入的三个区间分别核算：

-   <strong>情形 1（$$\theta \le \theta_0$$，原本即安全）</strong>：无论哪种行动，清理后残留浓度均 $$\le \theta_0$$，健康损失均为 $$0$$。因此 $$a_1, a_2, a_3$$ 的总损失分别为 $$c_1,\; c_2,\; 0$$。
-   <strong>情形 2（$$\theta_0 < \theta \le \theta_0 + t$$，轻度超标）</strong>：$$a_1$$ 彻底清理无健康损失，总损失 $$c_1$$；$$a_2$$ 将浓度降至 $$\theta - t \le \theta_0$$，健康损失也清零，总损失仅 $$c_2$$；$$a_3$$ 不清理，承担全部健康损失 $$c_3(\theta - \theta_0)$$。
-   <strong>情形 3（$$\theta > \theta_0 + t$$，重度超标）</strong>：$$a_1$$ 总损失仍为 $$c_1$$；$$a_2$$ 清理后残留浓度 $$\theta - t > \theta_0$$，故既有工程费 $$c_2$$ 又有残留健康损失 $$c_3(\theta - t - \theta_0)$$；$$a_3$$ 承担全部健康损失 $$c_3(\theta - \theta_0)$$。

汇总得到 P8 所示的完整损失函数表：

| 真实浓度区间 $$\backslash$$ 采取行动 | $$a_1$$（彻底清理） | $$a_2$$（部分清理） | $$a_3$$（不清理） |
| :--- | :--- | :--- | :--- |
| $$\theta \le \theta_0$$ | $$c_1$$ | $$c_2$$ | $$0$$ |
| $$\theta_0 < \theta \le \theta_0 + t$$ | $$c_1$$ | $$c_2$$ | $$c_3(\theta - \theta_0)$$ |
| $$\theta > \theta_0 + t$$ | $$c_1$$ | $$c_2 + c_3(\theta - \theta_0 - t)$$ | $$c_3(\theta - \theta_0)$$ |

</details>

<div class="supp" markdown="1">

**直觉　这个真实案例揭示了决策论的核心魅力**

注意观察表格的最后两列：若假想我们拥有“上帝视角”提前知道真实浓度 $$\theta$$，只要 $$c_2 < c_3 t$$（即部分清理省下的健康损失 $$c_3 t$$ 大于其成本 $$c_2$$），那么三个行动会在 $$\theta$$ 轴上各自占据一段最优领地：

-   污染极低（$$\theta \le \theta_0 + c_2/c_3$$）时选 $$a_3$$（不清理最划算）；
-   中等污染（$$\theta_0 + c_2/c_3 < \theta \le \theta_0 + t + (c_1-c_2)/c_3$$）时选 $$a_2$$（部分清理性价比最高）；
-   极度污染（$$\theta > \theta_0 + t + (c_1-c_2)/c_3$$）时选 $$a_1$$（必须彻底清理）。

现实中 $$\theta$$ 未知，我们只能通过土壤抽样 $$X$$ 构造决策规则 $$T(X) \in \{a_1, a_2, a_3\}$$ 来最小化期望损失！

</div>

<h3 id="L7-9" markdown="span">P9　随机化决策规则（Randomized Decision Rules）</h3>

<p class="muted" markdown="span">补充讲解</p>

<div id="c109" class="definition" markdown="1">

<h4 markdown="span">定义　把一个行动换成一组行动的概率</h4>

观察到 $$x$$ 后，一条随机化规则 $$\delta(x,\cdot)$$ 给出行动空间 $$(\mathcal A,\mathcal F_A)$$ 上的概率分布。对固定的可测集合 $$B$$，$$x\mapsto\delta(x,B)$$ 必须可测，才能计算行动落进 $$B$$ 的概率。

</div>

例如，检验统计量 $$T$$ 超过临界值 $$c$$ 就拒绝，低于 $$c$$ 就接受，刚好等于 $$c$$ 时用独立随机数以概率 $$\gamma$$ 拒绝。若在一个简单原假设下 $$P_0(T>c)=0.04$$、$$P_0(T=c)=0.02$$，要达到 $$0.05$$ 的拒绝概率，只需解

$$
0.04+0.02\gamma=0.05,\qquad \gamma=0.5.
$$

非随机化规则是特例。观测给定后，全部概率都集中在同一个行动上。

## 7.3 风险函数、容许性与 Rao–Blackwell 定理

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-07.pdf#page=10) · [本讲导学](/statistics/ch07-01.html) · [速查与勘误](/statistics/ch07-07.html) · [精选作业](/statistics/ch07-08.html)</p>

<p id="L7-m2" class="stats-module" markdown="span">模块 2　·　P10–16　·　Risk Function, Admissibility &amp; Rao–Blackwell Theorem</p>

本模块对应第 10 至 16 页（P10–P16）。因为样本 $$X$$ 是随机的，损失 $$L(\theta, \hat{\theta}(X))$$ 也是随机变量，无法直接比较大小。于是我们对样本分布求期望，得到核心评价对象——<strong>[风险函数（Risk Function）](/statistics/ch07-03.html#c110)</strong>。我们将看到为何单纯比较风险函数往往无法分出胜负，剖析“容许性（Admissibility）”的严格定义与局限，并给出决策论版本 Rao–Blackwell 定理的严格证明。

<h3 id="L7-10" markdown="span">P10–11　风险函数、偏差–方差分解与 $$\mathcal{T}$$-最优性 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW10 Q5](/statistics/ch07-08.html#hw10q5)(a)(b) 对 $$a\bar X+b$$ 做方差与偏差平方分解，再代入正态后验均值的系数。HW11 Q2 用题给的比值减对数损失，直接最小化 $$bS^2$$ 的风险。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 求频率风险 $$R(p,\hat{p})=\mathbb{E}_p[(\hat{p}-p)^2]$$，可用偏差平方加方差。</p>

<div id="c110" class="definition" markdown="1">

<h4 markdown="span">定义　风险函数（Risk Function，P10）</h4>

设样本 $$X_1, \dots, X_n \sim P_\theta(\cdot)$$，其中 $$\theta \in \Omega$$。估计量（决策规则）$$\hat{\theta} = \hat{\theta}(X_1, \dots, X_n)$$ 的<strong>风险函数（risk function）</strong>定义为其在真实参数 $$\theta$$ 下的期望损失：

$$
R(\theta, \hat{\theta}) = \mathbb{E}_\theta\!\left[L(\theta, \hat{\theta})\right]
  = \int L\!\left(\theta, \hat{\theta}(x_1, \dots, x_n)\right) p(x_1, \dots, x_n; \theta)\,dx_1 \cdots dx_n.
$$

（对于离散分布，将积分换为求和即可。）注意：$$R(\theta, \hat{\theta})$$ 把样本的随机性积分掉了，因此它是<strong>关于未知参数 $$\theta$$ 的确定性函数</strong>。

</div>

<strong>换一个单位计算损失，最优规则会改变吗？</strong> 设 $$L'=cL+b$$，其中 $$c>0$$，$$b$$ 为常数，二者都与参数、样本和行动无关。由期望的线性性，

$$
R'(\theta,\delta)=cR(\theta,\delta)+b.
$$

两条规则的风险之差只乘以正数 $$c$$。对正规先验求平均，或对 $$\theta$$ 取上确界，也都只是把原值乘 $$c$$ 再加 $$b$$。因此逐点的优劣、贝叶斯规则与极小极大规则都不变。若把平方损失改成绝对损失，最优行动就可能改变（P25–26）。

当损失函数取最经典的<strong>平方误差损失</strong> $$L(\theta, \hat{\theta}) = (\hat{\theta} - \theta)^2$$ 时，风险函数恰好退化为我们最熟悉的<strong>均方误差（Mean Squared Error, MSE）</strong>，并满足经典的<strong>偏差–方差分解（Bias–Variance Decomposition）</strong>：

$$
R(\theta, \hat{\theta}) = \mathbb{E}_\theta\!\left[(\hat{\theta} - \theta)^2\right]
  = \operatorname{Var}_\theta(\hat{\theta}) + \big[\operatorname{Bias}_\theta(\hat{\theta})\big]^2,
$$

其中 $$\operatorname{Bias}_\theta(\hat{\theta}) = \mathbb{E}_\theta(\hat{\theta}) - \theta$$。验证仅需一行：在 $$\hat{\theta}-\theta$$ 中插入并减去 $$\mathbb{E}_\theta(\hat{\theta})$$，展开得

$$
\mathbb{E}_\theta\!\left[\big((\hat{\theta} - \mathbb{E}_\theta\hat{\theta}) + (\mathbb{E}_\theta\hat{\theta} - \theta)\big)^2\right]
  = \mathbb{E}_\theta\!\left[(\hat{\theta} - \mathbb{E}_\theta\hat{\theta})^2\right] + (\mathbb{E}_\theta\hat{\theta} - \theta)^2 + 2(\mathbb{E}_\theta\hat{\theta} - \theta)\underbrace{\mathbb{E}_\theta[\hat{\theta} - \mathbb{E}_\theta\hat{\theta}]}_{=\,0}.
$$

有了风险函数后，我们可以自然地引入决策规则之间的偏序比较（P11）：

<div id="c111" class="definition" markdown="1">

<h4 markdown="span">定义　决策规则的偏序比较与 $$\mathcal{T}$$-最优性（P11）</h4>

在给定损失函数 $$L(\theta, a)$$ 下，比较两条决策规则 $$\hat{\theta}_1$$ 与 $$\hat{\theta}_2$$：

-   <strong>一样好或更优（as good as）</strong>：称 $$\hat{\theta}_1$$ 至少与 $$\hat{\theta}_2$$ 一样好，当且仅当

    $$
    R(\theta, \hat{\theta}_1) \le R(\theta, \hat{\theta}_2), \qquad \forall\,\theta \in \Omega.
    $$

-   <strong>等价（equivalent）</strong>：称 $$\hat{\theta}_1$$ 与 $$\hat{\theta}_2$$ 等价，当且仅当

    $$
    R(\theta, \hat{\theta}_1) = R(\theta, \hat{\theta}_2), \qquad \forall\,\theta \in \Omega.
    $$

-   <strong>$$\mathcal{T}$$-最优规则（$$\mathcal{T}$$-optimal rule）</strong>：设 $$\mathcal{T}$$ 为某个允许的决策规则类，若 $$T^* \in \mathcal{T}$$ 至少与 $$\mathcal{T}$$ 中任意其他规则一样好（即对一切 $$T \in \mathcal{T}$$ 与一切 $$\theta \in \Omega$$ 均有 $$R(\theta, T^*) \le R(\theta, T)$$），则称 $$T^*$$ 为 <strong>$$\mathcal{T}$$-optimal</strong>。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW10 第 5 题　正态收缩估计的风险](/statistics/ch07-08.html#hw10q5)</p>

<h3 id="L7-12" markdown="span">P12–14　不容许性、常数估计量反例与风险汇总的必要性</h3>

<p class="review teal" markdown="span"><strong>课堂提醒</strong> 12 月 9 日课上，老师提到会让助教出题练习可容许性，也说课上讲过的内容都可能考。先练本节常数估计量的证明。</p>

如果存在一条规则在所有参数点上都不比 $$\delta$$ 差，且至少在某一个参数点上严格更好，那么 $$\delta$$ 显然应该被直接淘汰——这就是<strong>不容许性（Inadmissibility）</strong>。

<div id="c112" class="definition" markdown="1">

<h4 markdown="span">定义　不容许性与容许性（Inadmissibility &amp; Admissibility，P12）</h4>

给定统计决策问题与损失函数 $$L(\theta, a)$$：

-   若存在另一条决策规则 $$\delta'$$，满足

    $$
    R(\theta, \delta') \le R(\theta, \delta) \quad (\forall\,\theta \in \Omega),
        \qquad\text{且至少存在一个 }\theta_0 \in \Omega \text{ 使得}\quad
        R(\theta_0, \delta') < R(\theta_0, \delta),
    $$

    则称 $$\delta'$$ <strong>一致占优（dominates）</strong> $$\delta$$，并称决策规则 $$\delta$$ 是<strong>不容许的（inadmissible）</strong>。

-   若不存在这样的 $$\delta'$$，则称 $$\delta$$ 是<strong>容许的（admissible）</strong>（即“不是不容许的规则”）。

</div>

直觉上我们希望“好估计量”应当是容许的；但反过来，<strong>“容许的估计量”一定是个好估计量吗？</strong>下面这道极富启发性的经典例题（P13）给出了否定回答！

<div class="example" markdown="1">

<h4 markdown="span">例题　两条风险曲线的交叉与常数估计量的容许性（P13）</h4>

设单个观测 $$X \sim N(\theta, 1)$$（$$\theta \in \mathbb{R}$$），采用平方误差损失 $$L(\theta, \hat{\theta}) = (\theta - \hat{\theta})^2$$。考虑两个估计量：

$$
\hat{\theta}_1(X) = X \qquad \text{与} \qquad \hat{\theta}_2(X) \equiv 3.
$$

1.  计算并比较两者的风险函数 $$R(\theta, \hat{\theta}_1)$$ 与 $$R(\theta, \hat{\theta}_2)$$；
2.  证明完全忽略数据的常数估计量 $$\hat{\theta}_2 \equiv 3$$ 竟然是<strong>容许的（admissible）</strong>！

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 (1) 问：计算与比较两条风险曲线**

由平方误差损失下的风险公式：

-   $$\hat{\theta}_1 = X$$ 是 $$\theta$$ 的无偏估计量，故 $$R(\theta, \hat{\theta}_1) = \operatorname{Var}_\theta(X) + 0^2 = 1$$（常数风险）；
-   $$\hat{\theta}_2 \equiv 3$$ 的方差为 $$0$$，偏差为 $$3 - \theta$$，故 $$R(\theta, \hat{\theta}_2) = 0 + (3 - \theta)^2 = (3 - \theta)^2$$。

令 $$(3 - \theta)^2 < 1$$，解得 $$2 < \theta < 4$$。因此：

$$
\begin{cases}
    R(\theta, \hat{\theta}_2) < R(\theta, \hat{\theta}_1), & \text{当 } 2 < \theta < 4, \\
    R(\theta, \hat{\theta}_1) < R(\theta, \hat{\theta}_2), & \text{当 } \theta < 2 \text{ 或 } \theta > 4.
  \end{cases}
$$

两条风险曲线相互交叉（如下图所示），没有任何一条能在整个 $$\mathbb{R}$$ 上处处占优另一条！

![不容许性、常数估计量反例与风险汇总的必要性 · 图 2](fig/lecture-07-02.png){: width="1500" height="679" loading="lazy" decoding="async" }

**第 (2) 问：反证法证明 $$\hat{\theta}_2 \equiv 3$$ 是容许的**

假设 $$\hat{\theta}_2 \equiv 3$$ 是不容许的。那么按照定义，必然存在另一条决策规则 $$\delta'$$ 满足：对所有 $$\theta \in \mathbb{R}$$ 有 $$R(\theta, \delta') \le R(\theta, \hat{\theta}_2)$$，且至少在某个 $$\theta_0 \in \mathbb{R}$$ 处严格成立 $$R(\theta_0, \delta') < R(\theta_0, \hat{\theta}_2)$$。

特别地，取 $$\theta = 3$$，注意到 $$R(3, \hat{\theta}_2) = (3 - 3)^2 = 0$$ 且风险函数非负，立刻得到

$$
0 \le R(3, \delta') \le R(3, \hat{\theta}_2) = 0
  \implies \int_{-\infty}^{\infty} \big(\delta'(x) - 3\big)^2 f(x; 3)\,dx = 0,
$$

其中 $$f(x; 3) = \frac{1}{\sqrt{2\pi}} e^{-(x-3)^2/2} > 0$$ 对一切 $$x \in \mathbb{R}$$ 严格为正！非负可测函数的积分为零，必有被积函数关于 Lebesgue 测度几乎处处为零，即

$$
\delta'(x) = 3 \qquad \text{a.e. } x \in \mathbb{R}.
$$

由于对任意 $$\theta \in \mathbb{R}$$，正态分布 $$N(\theta, 1)$$ 都关于 Lebesgue 测度绝对连续（零测集上的修改不改变积分值），故对<strong>所有</strong> $$\theta \in \mathbb{R}$$ 都有

$$
R(\theta, \delta') = \int_{-\infty}^\infty (3 - \theta)^2 f(x; \theta)\,dx = (3 - \theta)^2 = R(\theta, \hat{\theta}_2).
$$

这与“存在 $$\theta_0$$ 使 $$R(\theta_0, \delta') < R(\theta_0, \hat{\theta}_2)$$”矛盾！因此，$$\hat{\theta}_2 \equiv 3$$ 必定是容许的。 $$\blacksquare$$

</details>

<div class="supp" markdown="1">

**直觉　由常数估计量反例引出的核心认知（P14）**

一道看似荒谬的常数规则 $$\hat{\theta}_2 \equiv 3$$（压根不看数据，闭着眼睛永远猜 3！）竟然是容许的——只因它在 $$\theta = 3$$ 这一点上把风险压到了无懈可击的 $$0$$！

这个反例一针见血地说明了两点：

1.  <strong>容许性只是一个极弱的“最低门槛”</strong>：不容许的规则一定不该用，但容许的规则未必实用；
2.  <strong>风险函数的偏序无法给出全序排名</strong>：因为两条风险曲线常常相互交叉，为了在众多容许规则中做出最终选择，我们必须把整条风险函数 $$R(\theta, \hat{\theta})$$ 压缩为一个<strong>单值汇总指标（one-number summary）</strong>——即下一模块将要重点研究的<strong>最大风险（maximum risk）</strong>与<strong>[贝叶斯风险（Bayes risk）](/statistics/ch07-04.html#c114)</strong>！

</div>

<h3 id="L7-15" markdown="span">P15–16　Rao–Blackwell 定理（决策论版本）与两条选优路径 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW6 Q6–8 回顾条件期望如何改进无偏估计。最优无偏性还需用到完备充分性，单用凸性只能保证风险不增。</p>

既然不容许的规则应该被淘汰，有没有一把“万能剪刀”能帮我们系统地把坏规则剪掉？答案正是我们在点估计中见过的 <strong>Rao–Blackwell 定理</strong>——在统计决策论中，它从平方误差损失一口气推广到了<strong>一切凸损失函数</strong>！

<div id="c113" class="theorem" markdown="1">

<h4 markdown="span">结论　Rao–Blackwell 定理（统计决策论版本，P15）</h4>

考虑给定损失函数 $$L(\theta, a)$$ 的决策问题。设 $$T = T(X)$$ 是参数 $$\theta \in \Omega$$ 的<strong>[充分统计量（sufficient statistic）](/statistics/ch02-02.html#c8)</strong>，$$T_0(X) \in \mathbb{R}^k$$ 是一个非随机化决策规则，满足 $$\mathbb{E}_\theta\Vert T_0(X)\Vert  < \infty$$（对所有 $$\theta \in \Omega$$）。构造关于 $$T$$ 的条件期望：

$$
T_1(T) = \mathbb{E}\big[T_0(X) \mid T\big].
$$

1.  若损失函数 $$L(\theta, a)$$ 关于行动 $$a \in \mathbb{R}^k$$ 是<strong>凸函数（convex）</strong>，则对一切 $$\theta \in \Omega$$，均有

    $$
    R(\theta, T_1) \le R(\theta, T_0).
    $$

2.  若进一步假设 $$L(\theta, a)$$ 关于 $$a$$ 是<strong>严格凸函数（strictly convex）</strong>，且 $$T_0(X)$$ 不是 $$T$$ 的函数（即存在某个 $$\theta_0 \in \Omega$$ 使得 $$\mathbb{P}_{\theta_0}(T_0(X) \ne T_1(T)) > 0$$），并在该 $$\theta_0$$ 处风险有限（$$R(\theta_0, T_0) < \infty$$，或至少 $$R(\theta_0, T_1) < \infty$$），则 $$R(\theta_0, T_1) < R(\theta_0, T_0)$$，从而<strong>$$T_0$$ 是不容许的（inadmissible）</strong>！

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

该定理的证明本质上是 Jensen 不等式的应用（P15），下面给出完整严格的四步证明：

**Step 1：验证 $$T_1$$ 是合法的决策规则（不依赖未知参数 $$\theta$$）**

因为 $$T$$ 是 $$\theta \in \Omega$$ 的充分统计量，给定 $$T$$ 后样本 $$X$$ 的条件分布与未知参数 $$\theta$$ 无关。又因为 $$\mathbb{E}_\theta\Vert T_0(X)\Vert  < \infty$$，条件期望 $$T_1(T) = \mathbb{E}[T_0(X) \mid T]$$ 存在、有限且<strong>不依赖于 $$\theta$$</strong>，因此 $$T_1$$ 是一个良定义的（仅依赖于充分统计量 $$T$$ 的）决策规则。

**Step 2：对条件分布应用 Jensen 不等式**

对任意固定的 $$\theta \in \Omega$$，由于 $$a \mapsto L(\theta, a)$$ 是 $$\mathbb{R}^k$$ 上的凸函数，且 $$\mathbb{E}_\theta\Vert T_0(X)\Vert  < \infty$$，由条件期望版本的 <strong>Jensen 不等式</strong>：

$$
L\!\left(\theta, T_1(T)\right) = L\!\left(\theta, \mathbb{E}[T_0(X) \mid T]\right)
  \le \mathbb{E}_\theta\!\left[L(\theta, T_0(X)) \mid T\right] \qquad \text{a.s. } [P_\theta].
$$

**Step 3：套用全期望公式（Tower Property）**

对上述不等式两边关于 $$T$$ 的分布求数学期望，立即得到：

$$
R(\theta, T_1) = \mathbb{E}_\theta\!\left[L(\theta, T_1(T))\right]
  \le \mathbb{E}_\theta\!\left[\mathbb{E}_\theta\!\left[L(\theta, T_0(X)) \mid T\right]\right]
  = \mathbb{E}_\theta\!\left[L(\theta, T_0(X))\right] = R(\theta, T_0), \qquad \forall\,\theta \in \Omega.
$$

**Step 4：严格凸情形下的不容许性**

若 $$L(\theta, a)$$ 关于 $$a$$ 严格凸，则条件 Jensen 不等式取等号当且仅当在给定 $$T$$ 的条件下 $$T_0(X)$$ 几乎必然为常数，即 $$T_0(X) = \mathbb{E}[T_0(X)\mid T] = T_1(T)$$ a.s.。如果 $$T_0$$ 不是 $$T$$ 的函数，则存在某个 $$\theta_0 \in \Omega$$ 使 $$\mathbb{P}_{\theta_0}(T_0(X) \ne T_1(T)) > 0$$，于是条件 Jensen 不等式在正概率事件上严格成立；结合有限风险条件 $$R(\theta_0, T_0) < \infty$$（或至少 $$R(\theta_0, T_1) < \infty$$），取期望后必有 $$R(\theta_0, T_1) < R(\theta_0, T_0)$$（避免两边均为 $$+\infty$$ 的退化情形）。结合 Step 3 的一致不等式，即证 $$T_0$$ 被 $$T_1$$ 一致占优，故 $$T_0$$ 不容许！ $$\blacksquare$$

</details>

<div class="custom" markdown="1">

**易错　别忘掉 Rao–Blackwell 定理的关键前提：损失函数必须是凸的！**

应用决策论版 Rao–Blackwell 定理时，切勿忽略损失函数的凸性条件：证明过程依赖条件 Jensen 不等式，因此<strong>凸性（convexity）是必不可少的前提</strong>！例如平方误差损失 $$(\theta - a)^2$$ 严格凸、$$L_p$$ 损失 $$\vert \theta - a \vert^p$$（$$p \ge 1$$）凸且 $$p > 1$$ 时严格凸，均可直接套用；而 $$0\text{--}1$$ 损失并非凸函数，不能直接用条件期望取均值。

</div>

P16 接着问，利用充分性和容许性排除一部分规则后，如果剩下的规则仍然没有一个能处处最优，该怎样选？有两种常用办法。

1.  <strong>路线一：限制规则类 $$\mathcal{T}$$（Restricting the class of rules）</strong>——先给规则附加合理的统计或非统计约束（例如<strong>无偏性</strong>、<strong>同变性</strong>），再在缩小后的类 $$\mathcal{T}$$ 中寻找一致最优的 $$\mathcal{T}$$-optimal 规则（如 Lecture 3 的 <strong>UMVUE</strong>）；

2.  <strong>路线二：引入风险汇总泛函 $$\mathcal{R}(T)$$（Summarizing the risk function）</strong>——把整条函数 $$R(\theta, T)$$ 映射为一个实数指标 $$\mathcal{R}(T)$$，再在全体规则上最小化 $$\mathcal{R}(T)$$，由此诞生了决策论的两大支柱：

    -   <strong>贝叶斯规则（Bayes rule）</strong>：最小化关于先验 $$\pi$$ 的加权平均风险；
    -   <strong>极小极大规则（Minimax rule）</strong>：最小化整个参数空间上的最大（最坏）风险。

接下来，我们就进入 Module 3 与 Module 4，系统学习这两大支柱！

## 7.4 最大风险与贝叶斯风险

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-07.pdf#page=16) · [本讲导学](/statistics/ch07-01.html) · [速查与勘误](/statistics/ch07-07.html) · [精选作业](/statistics/ch07-08.html)</p>

<p id="L7-m3" class="stats-module" markdown="span">模块 3　·　P17–21　·　Maximum Risk, Bayes Risk &amp; Minimax Estimation</p>

本模块对应第 17 至 21 页（P17–P21）。我们用<strong>最大风险（Maximum Risk）</strong>与<strong>[贝叶斯风险（Bayes Risk）](/statistics/ch07-04.html#c114)</strong>概括一条风险曲线，再通过估计伯努利参数的例子，比较贝叶斯准则与极小极大准则如何选择估计量。

<h3 id="L7-17" markdown="span">P17–18　最大风险 $$\bar{R}(\hat{\theta})$$、贝叶斯风险 $$B_\pi(\hat{\theta})$$ 与伯努利压缩估计量 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW11 Q3](/statistics/ch07-08.html#hw11q3) 在普通平方损失下找风险与 $$p$$ 无关的 Beta 先验收缩估计，再用 P28–29 的结论证明它是极小极大估计。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 可参照 P18 用二项分布的均值、方差计算 Beta 先验所得估计量的频率风险。</p>

为了把一条随 $$\theta$$ 变化的风险曲线 $$R(\theta, \hat{\theta})$$ 压缩为一个可以横向排序的实数，统计决策论提出了两种最核心的汇总方式：

<div id="c114" class="definition" markdown="1">

<h4 markdown="span">定义　最大风险与贝叶斯风险（Maximum Risk &amp; Bayes Risk，P17）</h4>

对于参数空间 $$\Theta$$ 与估计量（决策规则）$$\hat{\theta}$$，定义：

1.  <strong>最大风险（maximum risk）</strong>——悲观/稳健视角，盯住所有可能真实参数中最糟糕的情形：

    $$
    \bar{R}(\hat{\theta}) = \sup_{\theta \in \Theta} R(\theta, \hat{\theta}).
    $$

2.  <strong>贝叶斯风险（Bayes risk）</strong>——平均视角，给定参数 $$\theta$$ 上的先验概率密度（或质量函数）$$\pi(\theta)$$，对风险函数加权平均：

    $$
    B_\pi(\hat{\theta}) = \int_\Theta R(\theta, \hat{\theta})\,\pi(\theta)\,d\theta.
    $$

</div>

下面来看一道极为经典的对比案例（P18），它同时展示了如何用最大风险评判估计量、以及最大风险准则在实践中的一把“双刃剑”。

<div class="example" markdown="1">

<h4 markdown="span">例题　伯努利参数估计：样本均值 $$\hat{p}_1$$ vs. 压缩估计量 $$\hat{p}_2$$（P18）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(p)$$，其中未知参数 $$p \in [0, 1]$$，采用平方误差损失 $$L(p, \hat{p}) = (\hat{p} - p)^2$$。记 $$Y = \sum_{i=1}^n X_i \sim \mathrm{Bin}(n, p)$$，考虑以下两个估计量：

$$
\hat{p}_1 = \bar{X} = \frac{Y}{n}, \qquad
  \hat{p}_2 = \frac{Y + \alpha}{\alpha + \beta + n}, \quad \text{其中 } \alpha = \beta = \sqrt{\frac{n}{4}} = \frac{\sqrt{n}}{2}.
$$

1.  分别计算两个估计量的风险函数 $$R(p, \hat{p}_1)$$、$$R(p, \hat{p}_2)$$ 以及它们的最大风险 $$\bar{R}(\hat{p}_1)$$、$$\bar{R}(\hat{p}_2)$$；
2.  按最大风险准则比较两者的优劣，并精确求出在哪些参数区域内 $$\hat{p}_1$$ 的风险反而更小。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**Step 1：计算样本均值 $$\hat{p}_1 = \bar{X}$$ 的风险与最大风险**

$$\hat{p}_1$$ 是 $$p$$ 的无偏估计量，故偏差为 $$0$$，其风险函数就是方差：

$$
R(p, \hat{p}_1) = \operatorname{Var}_p(\bar{X}) = \frac{p(1 - p)}{n}.
$$

由于二次函数 $$p(1-p) = \frac{1}{4} - \big(p - \frac{1}{2}\big)^2$$ 在 $$p = \frac{1}{2}$$ 处达到最大值 $$\frac{1}{4}$$，因此最大风险为

$$
\bar{R}(\hat{p}_1) = \max_{0 \le p \le 1} \frac{p(1 - p)}{n} = \frac{1}{4n}.
$$

**Step 2：计算压缩估计量 $$\hat{p}_2$$ 的风险与最大风险（惊人的常风险！）**

将 $$\alpha = \beta = \frac{\sqrt{n}}{2}$$ 代入，得 $$\alpha + \beta + n = n + \sqrt{n}$$，故

$$
\hat{p}_2 = \frac{Y + \sqrt{n}/2}{n + \sqrt{n}}
  = \frac{n}{n + \sqrt{n}}\bar{X} + \frac{\sqrt{n}}{n + \sqrt{n}}\cdot \frac{1}{2}.
$$

可见 $$\hat{p}_2$$ 把样本均值 $$\bar{X}$$ 朝着中心点 $$\frac{1}{2}$$ 做了一点<strong>线性收缩（shrinkage）</strong>。分别求其方差与偏差：

$$
\begin{align*}
  \operatorname{Var}_p(\hat{p}_2) &= \frac{\operatorname{Var}_p(Y)}{(n + \sqrt{n})^2} = \frac{n p(1 - p)}{(n + \sqrt{n})^2}, \\
  \operatorname{Bias}_p(\hat{p}_2) &= \mathbb{E}_p(\hat{p}_2) - p = \frac{np + \sqrt{n}/2 - p(n + \sqrt{n})}{n + \sqrt{n}}
  = \frac{\sqrt{n}(\frac{1}{2} - p)}{n + \sqrt{n}} = \frac{\sqrt{n}(1 - 2p)}{2(n + \sqrt{n})}.
\end{align*}
$$

利用[偏差–方差分解](/statistics/ch03-06.html#c36)，并将分子中的 $$4p(1-p)$$ 与 $$(1-2p)^2$$ 合并，出现奇迹般的抵消：

$$
\begin{align*}
  R(p, \hat{p}_2)
  &= \operatorname{Var}_p(\hat{p}_2) + \big[\operatorname{Bias}_p(\hat{p}_2)\big]^2
   = \frac{np(1-p)}{(n+\sqrt{n})^2} + \frac{n(1-2p)^2}{4(n+\sqrt{n})^2} \\
  &= \frac{n\big[4p(1-p) + (1 - 4p + 4p^2)\big]}{4(n+\sqrt{n})^2}
   = \frac{n}{4(n + \sqrt{n})^2}.
\end{align*}
$$

$$p$$ 从最终表达式中完全消失了！也就是说，$$\hat{p}_2$$ 的风险是一个<strong>与 $$p$$ 无关的常数</strong>，因此其最大风险直接等于该常数：

$$
\bar{R}(\hat{p}_2) = \max_{0 \le p \le 1} \frac{n}{4(n + \sqrt{n})^2} = \frac{n}{4(n + \sqrt{n})^2}.
$$

**Step 3：比较最大风险并找出两种估计量各自占优的参数区域**

将 $$\bar{R}(\hat{p}_2)$$ 与 $$\bar{R}(\hat{p}_1)$$ 做比值：

$$
\frac{\bar{R}(\hat{p}_2)}{\bar{R}(\hat{p}_1)}
  = \frac{n / \big[4(n+\sqrt{n})^2\big]}{1 / (4n)}
  = \frac{n^2}{(n + \sqrt{n})^2} = \frac{1}{(1 + n^{-1/2})^2} < 1.
$$

因此，<strong>严格按最大风险准则评判，$$\hat{p}_2$$ 比 $$\hat{p}_1$$ 更优！</strong>

然而，解不等式 $$R(p, \hat{p}_2) < R(p, \hat{p}_1)$$ 来看看 $$\hat{p}_2$$ 究竟在哪些 $$p$$ 上真正胜出：

$$
\begin{align*}
  \frac{n}{4(n+\sqrt{n})^2} < \frac{p(1-p)}{n}
  &\iff 1 - (2p - 1)^2 = 4p(1-p) > \frac{n^2}{(n+\sqrt{n})^2} \\
  &\iff \vert2p - 1\vert < \sqrt{1 - \frac{n}{(\sqrt{n}+1)^2}} = \frac{\sqrt{2\sqrt{n} + 1}}{\sqrt{n} + 1},
\end{align*}
$$

即

$$
\left\vert p - \frac{1}{2}\right\vert < \frac{\sqrt{2\sqrt{n} + 1}}{2(\sqrt{n} + 1)} \sim \frac{1}{\sqrt{2}}\,n^{-1/4} \xrightarrow{n\to\infty} 0.
$$

交点两侧的排序相反。区间半宽按 $$n^{-1/4}$$ 的量级缩小，所以当 $$n$$ 很大时，收缩估计量获胜的区域越来越集中在 $$1/2$$ 附近。

</details>

<div class="example" markdown="1">

<h4 markdown="span">例题　同一个估计量能否在所有 $$p$$ 上都更好？</h4>

12 月 9 日课上，老师取 $$n=100$$，在 $$p=0.05,0.50,0.95$$ 三处比较 $$\hat p_1=Y/100$$ 与 $$\hat p_2=(Y+5)/110$$ 的平方损失风险。为什么最大风险较小的估计量也可能在某个参数点差得多？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

代入上面的式子，$$R(p,\hat p_1)=p(1-p)/100$$，而 $$R(p,\hat p_2)=1/484$$。例如在 $$p=0.05$$ 处，前者为 $$0.05\times0.95/100=0.000475$$。其余两列同理。

| 平方损失风险 | $$p=0.05$$ | $$p=0.50$$ | $$p=0.95$$ | 最大风险 |
| :--- | :--- | :--- | :--- | :--- |
| 样本均值 $$\hat p_1$$ | $$0.000475$$ | $$0.002500$$ | $$0.000475$$ | $$0.002500$$ |
| 收缩估计 $$\hat p_2$$ | $$0.002066$$ | $$0.002066$$ | $$0.002066$$ | $$0.002066$$ |

令 $$p(1-p)/100=1/484$$，得到两个交点 $$p=1/2\pm\sqrt{21}/22$$，约为 $$0.292$$ 和 $$0.708$$。两点之间收缩估计风险小，两侧样本均值风险小。在 $$p=0.05$$ 处，收缩估计的风险约为样本均值的 $$4.35$$ 倍。老师用这张表说明，<strong>最大风险较小不能推出逐点占优</strong>。

</details>

<aside class="stats-lab" id="lab-L7-17" data-lab="L7-17" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>最大风险小，每一点都更好吗？</h4>

沿用表中的 n = 100。先复核 p = 0.05，再向 0.95 移动，找两条风险曲线的交点。

<div data-experiment hidden>
<div data-control><label>真实成功率 p <output for="control-L7-17"></output><input type="range" id="control-L7-17" min="0" max="100" step="1" value="5"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

样本比例的风险是 p(1−p)/100，最大值为 1/400。收缩估计 (Y+5)/110 的风险恒为 1/484。两条曲线在约 0.292 与 0.708 相交。只比较两个峰值会忽略交点外侧的情形。

[相关知识卡　最大风险与贝叶斯风险（Maximum Risk &amp; Bayes Risk，P17）](/statistics/ch07-04.html#c114)

</details>

</aside>

<div class="supp" markdown="1">

**直觉　提前剧透：$$\hat{p}_2$$ 其实是贝叶斯估计量，也是精确极小极大估计量！**

由 Beta–Bernoulli 共轭更新，在 $$\mathrm{Beta}(\sqrt n/2,\sqrt n/2)$$ 先验下，后验均值正好是 $$\hat p_2=(Y+\sqrt n/2)/(n+\sqrt n)$$。它既是贝叶斯估计量，又有常数风险，故由 P28 的常风险定理可知它是极小极大估计量。这个结论与表中 $$\hat p_1$$ 在两侧胜出完全相容。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW10 第 5 题　正态收缩估计的风险](/statistics/ch07-08.html#hw10q5)</p>

<h3 id="L7-19" markdown="span">P19–20　贝叶斯估计量与极小极大估计量 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW10 Q3 写出 Bayes 和 minimax 定义。最小化先验平均风险与最小化最大风险是两种准则，后者不能保证在每个参数点风险都更低。</p>

有了最大风险和贝叶斯风险这两个“单值标尺”，我们就可以正式定义统计决策论的两大核心最优估计量。

<div id="c115" class="definition" markdown="1">

<h4 markdown="span">定义　贝叶斯估计量与极小极大估计量（P19–P20）</h4>

1.  <strong>贝叶斯估计量（Bayes Estimator）</strong>：在给定先验分布 $$\pi$$ 下，最小化贝叶斯风险的估计量 $$\hat{\theta}$$ 称为关于 $$\pi$$ 的贝叶斯估计量，即

    $$
    B_\pi(\hat{\theta}) = \inf_{\tilde{\theta}} B_\pi(\tilde{\theta}),
    $$

    其中下确界取遍所有允许的估计量 $$\tilde{\theta}$$。

2.  <strong>极小极大估计量（Minimax Estimator）</strong>：最小化最大风险的估计量 $$\hat{\theta}$$ 称为极小极大估计量，即

    $$
    \sup_{\theta \in \Theta} R(\theta, \hat{\theta}) = \inf_{\tilde{\theta}} \sup_{\theta \in \Theta} R(\theta, \tilde{\theta}).
    $$

    等式右端 $$\bar{R} := \inf_{\tilde{\theta}} \sup_{\theta \in \Theta} R(\theta, \tilde{\theta})$$ 称为该问题的<strong>极小极大风险（minimax risk）</strong>。

</div>

<div class="custom" markdown="1">

**易错　区分“单个估计量的最大风险”与“整个问题的极小极大风险”**

请仔细辨别 P17 与 P20 中两个高度相似的记号：

-   $$\bar{R}(\hat{\theta}) = \sup_{\theta\in\Theta} R(\theta,\hat{\theta})$$ 是<strong>某一个具体估计量</strong> $$\hat{\theta}$$ 的最大风险（maximum risk）；
-   $$\bar{R} = \inf_{\tilde{\theta}} \sup_{\theta\in\Theta} R(\theta,\tilde{\theta})$$ 是<strong>整个统计问题</strong>在全体估计量上的极小极大风险（minimax risk），任何估计量 $$\tilde{\theta}$$ 的最大风险都不可能低于 $$\bar{R}$$。

</div>

<div id="c116" class="definition" markdown="1">

<h4 markdown="span">定义　【新增】广义贝叶斯规则（generalized Bayes rule）</h4>

12 月 9 日课上提到，非正规先验也可能给出正规后验。若 $$\int\pi(\theta)d\theta=\infty$$，先验就无法给出通常意义下的平均风险。但对给定的 $$x$$，只要

$$
0<m(x)=\int f(x\mid\theta)\pi(\theta)\,d\theta<\infty,
$$

仍可得到正规后验 $$p(\theta\mid x)=f(x\mid\theta)\pi(\theta)/m(x)$$。若后验期望损失有有限最小值，逐个样本选取

$$
\delta_G(x)\in\operatorname*{arg\,min}_a\int L(\theta,a)p(\theta\mid x)\,d\theta
$$

得到的可测规则称为广义贝叶斯规则。

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　平坦先验下为什么仍能求正态均值的估计？</h4>

设 $$X_i\overset{\mathrm{i.i.d.}}{\sim} N(\mu,\sigma^2)$$，方差已知。在 $$\mathbb R$$ 上取 $$\pi(\mu)\propto1$$，平方损失下的广义贝叶斯规则是什么？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由 $$\sum_i(x_i-\mu)^2=\sum_i(x_i-\bar x)^2+n(\mu-\bar x)^2$$，后验核正比于 $$\exp[-n(\mu-\bar x)^2/(2\sigma^2)]$$，积分有限，故 $$\mu\mid x\sim N(\bar x,\sigma^2/n)$$。于是

$$
\mathbb{E}[(\mu-a)^2\mid x]=\frac{\sigma^2}{n}+(a-\bar x)^2.
$$

取 $$a=\bar x$$ 最小。这一推导只用到正规后验。后文[常风险贝叶斯定理](/statistics/ch07-05.html#c119)还需要正规先验给出的风险下界，不能仅凭“广义贝叶斯”这一性质直接套用。

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 3 题　伯努利参数的极小极大估计](/statistics/ch07-08.html#hw11q3)</p>

<h3 id="L7-21" markdown="span">P21　极小极大风险、渐近最优与最优收敛速度</h3>

<p class="muted" markdown="span">补充讲解</p>

样本量固定为 $$n$$ 时，先对每条规则找最坏情形，再在所有规则中取下确界，得到

$$
r_n^*=\inf_{\delta}\sup_{\theta\in\Theta}R_n(\theta,\delta).
$$

能否找到达到这个下确界的估计量，是另一个问题。记候选规则的最大风险为 $$a_n=\sup_\theta R_n(\theta,\delta_n)$$。当 $$0<r_n^*<\infty$$ 时，可以区分三个层次。

1.  <strong>精确极小极大</strong>要求 $$a_n=r_n^*$$。
2.  <strong>渐近极小极大</strong>要求 $$a_n/r_n^*\to1$$。
3.  <strong>达到极小极大速率</strong>只要求比值有正的常数下界和有限的常数上界，常数不依赖 $$n$$。

<div class="supp" markdown="1">

**直觉　同样按 $$1/n$$ 下降，为什么仍有区别？**

假设最优风险是 $$1/n$$。若一条规则的最大风险是 $$2/n$$，比值恒等于 2，只能说达到最优速率。若另一条规则的最大风险是 $$1/n+1/n^2$$，比值为 $$1+1/n$$，就能说它渐近极小极大。

</div>

## 7.5 贝叶斯估计与极小极大性

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-07.pdf#page=21) · [本讲导学](/statistics/ch07-01.html) · [速查与勘误](/statistics/ch07-07.html) · [精选作业](/statistics/ch07-08.html)</p>

<p id="L7-m4" class="stats-module" markdown="span">模块 4　·　P22–30　·　Finding Bayes Estimators &amp; Minimax Bridge Theorems</p>

本模块对应第 22 至 30 页（P22–P30），是全讲最核心的计算与证明模块。前半部分解决<strong>“怎么求贝叶斯估计量”</strong>：我们通过 Fubini–Tonelli 定理把全局的贝叶斯风险最小化转化为逐样本的<strong>后验风险最小化</strong>，严格补全平方误差、绝对误差与 $$0\text{--}1$$ 损失三大情形的完整证明（含课后作业题），并演练共轭正态实例；后半部分架起从贝叶斯通向极小极大的黄金桥梁——<strong>最不利先验引理</strong>与<strong>常风险贝叶斯定理</strong>，并完整证出加权平方损失下伯努利样本均值的极小极大性。

<h3 id="L7-22" markdown="span">P22–24　后验分布、后验风险与最小化后验风险定理 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW11 Q1](/statistics/ch06-09.html#hw11q1)(a)–(c) 对 Beta–二项、Gamma–Poisson、正态–正态三组模型同时求估计与贝叶斯风险。平方损失下，最小贝叶斯风险是后验方差对数据边缘分布的期望。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 先由先验与似然得后验，再最小化平方损失下的后验风险。</p>

设参数 $$\theta \in \Theta$$ 的先验密度为 $$\pi(\theta)$$，观测到样本 $$x^n = (x_1, \dots, x_n)$$ 后，样本的联合密度（似然函数）为 $$L(\theta) = p(x^n \mid \theta) = p(x_1, \dots, x_n \mid \theta)$$。由贝叶斯公式（P22），参数 $$\theta$$ 的<strong>[后验分布（posterior distribution）](/statistics/ch06-02.html#c84)</strong>为

$$
\mathbb{P}(\theta \in A \mid x^n) = \frac{\int_A p(x^n \mid \theta)\pi(\theta)\,d\theta}{\int_\Theta p(x^n \mid \theta)\pi(\theta)\,d\theta}
  = \frac{\int_A L(\theta)\pi(\theta)\,d\theta}{\int_\Theta L(\theta)\pi(\theta)\,d\theta},
$$

其后验概率密度为

$$
\pi(\theta \mid x^n) = \frac{p(x^n \mid \theta)\pi(\theta)}{m(x^n)}, \qquad
  \text{其中 } m(x^n) = \int_\Theta p(x^n \mid \theta)\pi(\theta)\,d\theta
$$

称为样本 $$X^n$$ 的<strong>边缘分布密度（marginal distribution）</strong>。

按定义求贝叶斯估计量似乎需要在一个无穷维函数空间上最小化二重积分 $$B_\pi(\tilde{\theta})$$，看起来难如登天。下面的基本定理将这个变分问题彻底简化为<strong>对每个观测样本 $$x^n$$ 单独做一次普通函数极小化</strong>！

<div id="c117" class="theorem" markdown="1">

<h4 markdown="span">结论　后验风险最小化定理（P23–P24）</h4>

给定观测样本 $$x^n$$，定义行动（估计值）$$\delta \in \mathcal{A}$$ 的<strong>后验风险（posterior risk）</strong>为损失函数关于后验分布的条件期望：

$$
r(\delta \mid x^n) = \int_\Theta L(\theta, \delta)\,\pi(\theta \mid x^n)\,d\theta = \mathbb{E}\!\left[L(\theta, \delta) \mid X^n = x^n\right].
$$

<strong>定理</strong>：如果对每一个（几乎处处的）样本 $$x^n$$，估计量 $$\hat{\theta}(x^n)$$ 都取使后验风险 $$r(\delta \mid x^n)$$ 达到最小的值，即

$$
\hat{\theta}(x^n) = \operatorname*{arg\,min}_{\delta \in \mathcal{A}} r(\delta \mid x^n),
$$

那么 $$\hat{\theta}(X^n)$$ 必然是关于先验 $$\pi$$ 的<strong>贝叶斯估计量</strong>（即全局最小化贝叶斯风险 $$B_\pi(\tilde{\theta})$$）。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

利用贝叶斯恒等式 $$p(x^n \mid \theta)\pi(\theta) = \pi(\theta \mid x^n)m(x^n)$$（联合密度 $$=$$ 后验 $$\times$$ 边缘）以及非负函数可交换积分次序的 <strong>Tonelli/Fubini 定理</strong>（注意 $$L \ge 0$$）：

$$
\begin{align*}
  B_\pi(\hat{\theta})
  &= \int_\Theta R(\theta, \hat{\theta})\,\pi(\theta)\,d\theta \\
  &= \int_\Theta \left(\int_{\mathcal{X}^n} L\!\left(\theta, \hat{\theta}(x^n)\right) p(x^n \mid \theta)\,dx^n\right) \pi(\theta)\,d\theta \\
  &= \int_\Theta \int_{\mathcal{X}^n} L\!\left(\theta, \hat{\theta}(x^n)\right) \pi(\theta \mid x^n)\,m(x^n)\,dx^n\,d\theta \\
  &= \int_{\mathcal{X}^n} \left(\int_\Theta L\!\left(\theta, \hat{\theta}(x^n)\right) \pi(\theta \mid x^n)\,d\theta\right) m(x^n)\,dx^n \\
  &= \int_{\mathcal{X}^n} r\!\left(\hat{\theta}(x^n) \mid x^n\right) m(x^n)\,dx^n.
\end{align*}
$$

由于边缘密度 $$m(x^n) \ge 0$$，对任意其他估计量 $$\tilde{\theta}$$，若 $$\hat{\theta}(x^n)$$ 对每个 $$x^n$$ 都满足 $$r(\hat{\theta}(x^n)\mid x^n) \le r(\tilde{\theta}(x^n)\mid x^n)$$，两边同乘 $$m(x^n)$$ 再对 $$x^n$$ 积分即得

$$
B_\pi(\hat{\theta}) = \int r\!\left(\hat{\theta}(x^n) \mid x^n\right) m(x^n)\,dx^n
  \le \int r\!\left(\tilde{\theta}(x^n) \mid x^n\right) m(x^n)\,dx^n = B_\pi(\tilde{\theta}).
$$

故 $$\hat{\theta}$$ 全局最小化贝叶斯风险，确为贝叶斯估计量！ $$\blacksquare$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 1 题　三种共轭模型的 Bayes 风险](/statistics/ch06-09.html#hw11q1)</p>

<h3 id="L7-25" markdown="span">P25–26　三大经典损失下的贝叶斯估计量与完整证明（含课后作业补全） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW10 Q1(a)(b) 分别对应下文的绝对损失与离散 $$0$$–$$1$$ 损失。</p>

<p class="review crimson" markdown="span"><strong>需会证明</strong> 12 月 9 日课上，老师要求自证这两种损失下的最优行动分别为后验中位数和后验众数。平方损失下取后验均值的推导已在课上完成。三种证明都要掌握。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 平方损失下取后验均值。还可练习在均匀位置模型中证明相合性。</p>

<div id="c118" class="theorem" markdown="1">

<h4 markdown="span">结论　三大损失函数对应的贝叶斯估计量（P25）</h4>

给定先验 $$\pi$$ 与观测样本 $$x^n$$，在后验分布 $$\pi(\theta \mid x^n)$$ 下（假设相关矩有限）：

1.  <strong>平方误差损失</strong> $$L(\theta, \delta) = (\theta - \delta)^2$$ $$\implies$$ 贝叶斯估计量是<strong>后验均值（posterior mean）</strong>：

    $$
    \hat{\theta}(x^n) = \int \theta\,\pi(\theta \mid x^n)\,d\theta = \mathbb{E}(\theta \mid X^n = x^n).
    $$

2.  <strong>绝对误差损失（$$L_1$$ 损失）</strong> $$L(\theta, \delta) = \vert\theta - \delta\vert$$ $$\implies$$ 贝叶斯估计量是<strong>后验中位数（posterior median）</strong>。

3.  <strong>离散参数的 $$0\text{--}1$$ 损失</strong> $$L(\theta,\delta)=\mathbf{1}(\theta\ne\delta)$$ $$\implies$$ 取<strong>后验众数（MAP）</strong>。

</div>

下面先证明三种最优行动，再用同一个后验分布比较它们。

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**情形 1：平方误差损失 $$L(\theta, \delta) = (\theta - \delta)^2$$（P26）**

需要最小化后验风险 $$r(\delta \mid x^n) = \int (\delta - \theta)^2 \pi(\theta \mid x^n)\,d\theta$$。

-   <strong>方法一（微积分求导）</strong>：对 $$\delta$$ 求一阶导数并令其为零（交换求导与积分在 $$\mathbb{E}[\theta^2\mid x^n] < \infty$$ 下由控制收敛定理保证）：

    $$
    \frac{d}{d\delta} r(\delta \mid x^n) = 2\int (\delta - \theta)\pi(\theta \mid x^n)\,d\theta = 2\Big(\delta \cdot 1 - \mathbb{E}[\theta \mid X^n = x^n]\Big) = 0,
    $$

    解得唯一驻点 $$\delta^* = \mathbb{E}(\theta \mid X^n = x^n)$$。又二阶导数 $$\frac{d^2}{d\delta^2} r(\delta \mid x^n) = 2 > 0$$，故确为全局唯一极小值点。

-   <strong>方法二（免微积分的代数配方法，更通用）</strong>：记 $$\mu_{\mathrm{post}} = \mathbb{E}(\theta \mid X^n = x^n)$$，则

    $$
    r(\delta \mid x^n) = \mathbb{E}\!\left[\big((\theta - \mu_{\mathrm{post}}) + (\mu_{\mathrm{post}} - \delta)\big)^2 \,\middle\vert\, X^n = x^n\right]
        = \operatorname{Var}(\theta \mid X^n = x^n) + (\mu_{\mathrm{post}} - \delta)^2,
    $$

    显然当且仅当 $$\delta = \mu_{\mathrm{post}}$$ 时取唯一最小值 $$\operatorname{Var}(\theta \mid X^n = x^n)$$。

**情形 2：绝对误差损失 $$L(\theta, \delta) = \vert\theta - \delta\vert$$（P26 课后作业补全）**

-   <strong>连续后验的微积分证法</strong>：将后验风险按 $$\delta$$ 拆成两段积分：

    $$
    r(\delta \mid x^n) = \int_{-\infty}^{\infty} \vert\theta - \delta\vert\,\pi(\theta \mid x^n)\,d\theta
        = \int_{-\infty}^{\delta} (\delta - \theta)\pi(\theta \mid x^n)\,d\theta + \int_{\delta}^{\infty} (\theta - \delta)\pi(\theta \mid x^n)\,d\theta.
    $$

    由含参变量积分求导法则（Leibniz 法则，端点处被积函数值均为 $$0$$）：

    $$
    \begin{aligned}
      \frac{d}{d\delta} r(\delta \mid x^n) &= \int_{-\infty}^{\delta} \pi(\theta \mid x^n)\,d\theta - \int_{\delta}^{\infty} \pi(\theta \mid x^n)\,d\theta \\
      &= F_{\theta\mid x^n}(\delta) - \big(1 - F_{\theta\mid x^n}(\delta)\big) \\
      &= 2 F_{\theta\mid x^n}(\delta) - 1,
    \end{aligned}
    $$

    其中 $$F_{\theta\mid x^n}(\delta) = \mathbb{P}(\theta \le \delta \mid X^n = x^n)$$ 是后验分布函数。令导数为零得

    $$
    F_{\theta\mid x^n}(\delta^*) = \frac{1}{2},
    $$

    即 $$\delta^*$$ 为后验中位数！且二阶导数 $$\frac{d^2}{d\delta^2} r(\delta \mid x^n) = 2\pi(\delta \mid x^n) \ge 0$$，函数 $$r(\delta\mid x^n)$$ 为凸函数，故后验中位数确为全局极小值点。

-   <strong>适用于任意（含离散）后验的通用证明</strong>：设 $$m$$ 是后验中位数，即满足 $$\mathbb{P}(\theta \le m \mid x^n) \ge \frac{1}{2}$$ 且 $$\mathbb{P}(\theta \ge m \mid x^n) \ge \frac{1}{2}$$。对任意 $$\delta > m$$，分三种情况检查易验证恒有逐点不等式

    $$
    \vert\theta - \delta\vert - \vert\theta - m\vert \ge (\delta - m)\big[\mathbf{1}(\theta \le m) - \mathbf{1}(\theta > m)\big] = (\delta - m)\big[2\mathbf{1}(\theta \le m) - 1\big]
    $$

    （当 $$\theta \le m$$ 时两边均为 $$\delta - m$$；当 $$m < \theta < \delta$$ 时左边 $$= \delta + m - 2\theta > m - \delta =$$ 右边；当 $$\theta \ge \delta$$ 时两边均为 $$m - \delta$$）。两边取后验期望得

    $$
    r(\delta \mid x^n) - r(m \mid x^n) \ge (\delta - m)\big[2\mathbb{P}(\theta \le m \mid x^n) - 1\big] \ge 0.
    $$

    同理，对任意 $$\delta < m$$，有 $$\vert\theta - \delta\vert - \vert\theta - m\vert \ge (m - \delta)[2\mathbf{1}(\theta \ge m) - 1]$$，取后验期望得 $$r(\delta \mid x^n) - r(m \mid x^n) \ge (m - \delta)[2\mathbb{P}(\theta \ge m \mid x^n) - 1] \ge 0$$。故后验中位数 $$m$$ 永远最小化 $$L_1$$ 后验风险！

**情形 3：$$0\text{--}1$$ 损失 $$L(\theta, \delta) = \mathbf{1}(\theta \ne \delta)$$（P26 课后作业补全）**

-   <strong>离散参数空间情形</strong>：设 $$\Theta$$ 为离散集合，后验质量函数为 $$\pi(\theta \mid x^n) = \mathbb{P}(\theta \mid X^n = x^n)$$。直接计算后验风险：

    $$
    r(\delta \mid x^n) = \sum_{\theta \in \Theta} \mathbf{1}(\theta \ne \delta)\,\pi(\theta \mid x^n)
        = \sum_{\theta \ne \delta} \pi(\theta \mid x^n) = 1 - \pi(\delta \mid x^n).
    $$

    因此最小化 $$r(\delta \mid x^n)$$ 完全等价于<strong>最大化后验概率</strong> $$\pi(\delta \mid x^n)$$，即取<strong>后验众数（posterior mode / MAP）</strong> $$\hat{\theta}_{\mathrm{MAP}}(x^n) = \operatorname*{arg\,max}_\delta \pi(\delta \mid x^n)$$。

-   <strong>连续参数空间的严格化说明</strong>：若 $$\theta$$ 为连续型随机变量，严格单点的 $$0\text{--}1$$ 损失会导致对任意 $$\delta$$ 都有 $$r(\delta \mid x^n) = 1 - \mathbb{P}(\theta = \delta \mid x^n) = 1$$（无法区分任何估计值）。因此在连续情形下，统计决策论采用<strong>$$\varepsilon$$-带 $$0\text{--}1$$ 损失</strong> $$L_\varepsilon(\theta, \delta) = \mathbf{1}(\vert\theta - \delta\vert > \varepsilon)$$（$$\varepsilon > 0$$ 极小），其后验风险为

    $$
    r_\varepsilon(\delta \mid x^n) = 1 - \int_{\delta - \varepsilon}^{\delta + \varepsilon} \pi(\theta \mid x^n)\,d\theta
        = 1 - 2\varepsilon\,\pi(\delta \mid x^n) + o(\varepsilon) \qquad (\varepsilon \to 0^+).
    $$

    当 $$\varepsilon \to 0^+$$ 时，最小化 $$r_\varepsilon(\delta \mid x^n)$$ 即取最大化 $$\pi(\delta \mid x^n)$$ 的<strong>后验众数（MAP）</strong>！$$\blacksquare$$

</details>

<div class="supp" markdown="1">

**直觉　换了损失函数，答案一定会变吗？**

12 月 9 日课上，老师比较了对称后验和偏斜后验。若后验关于 $$c$$ 对称且二阶矩有限，左右两侧的偏差相互抵消，所以均值为 $$c$$。同时两侧各至少有一半概率（计入 $$c$$ 处的质量），所以 $$c$$ 也是中位数。此时平方损失与绝对损失可选同一行动。

看一个偏斜例子。设参数在 $$0,1,10$$ 三点的后验概率为 $$0.40,0.35,0.25$$，允许报任意实数。平方损失取均值 $$0.35+10\times0.25=2.85$$。绝对损失取中位数 $$1$$，因为分布函数在 $$1$$ 处从 $$0.40$$ 跳到 $$0.75$$。离散 $$0$$–$$1$$ 损失取概率最大的 $$0$$，此时出错概率为 $$0.60$$。

</div>

<h3 id="L7-27" markdown="span">P27　共轭正态模型的平方损失贝叶斯估计量 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW10 Q5](/statistics/ch07-08.html#hw10q5)(c) 将频率风险对先验积分，核对结果为 $$\tau^2\eta$$，其中 $$\eta=\sigma^2/(n\tau^2+\sigma^2)$$。[HW11 Q1](/statistics/ch06-09.html#hw11q1)(c) 取 $$n=1$$。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　正态均值的共轭贝叶斯估计量（P27）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\mu, \sigma^2)$$，其中方差 $$\sigma^2 > 0$$ 已知，未知均值 $$\mu$$ 具有共轭正态先验分布 $$\mu \sim N(a, b^2)$$（$$a \in \mathbb{R},\; b > 0$$ 已知）。求在平方误差损失下的贝叶斯估计量。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由[平方误差损失定理](/statistics/ch06-02.html#c86)，贝叶斯估计量就是后验均值 $$\mathbb{E}(\mu \mid X_1, \dots, X_n)$$。下面用配方法直接导出后验分布：

$$
\begin{align*}
  \pi(\mu \mid x^n)
  &\propto p(x^n \mid \mu)\,\pi(\mu)
   \propto \exp\!\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n (x_i - \mu)^2\right\} \exp\!\left\{-\frac{(\mu - a)^2}{2b^2}\right\} \\
  &\propto \exp\!\left\{-\frac{n(\mu - \bar{x})^2}{2\sigma^2} - \frac{(\mu - a)^2}{2b^2}\right\} \\
  &\propto \exp\!\left\{-\frac{1}{2}\left[\left(\frac{n}{\sigma^2} + \frac{1}{b^2}\right)\mu^2 - 2\left(\frac{n}{\sigma^2}\bar{x} + \frac{1}{b^2}a\right)\mu\right]\right\}.
\end{align*}
$$

对比正态分布核 $$\exp\!\left\{-\frac{1}{2\tau_n^2}(\mu - \mu_n)^2\right\}$$，立刻读出后验精度（方差倒数）为 $$\frac{1}{\tau_n^2} = \frac{n}{\sigma^2} + \frac{1}{b^2}$$，即

$$
\mu \mid X^n \sim N(\mu_n, \tau_n^2), \qquad
  \tau_n^2 = \frac{1}{\frac{n}{\sigma^2} + \frac{1}{b^2}} = \frac{b^2 \cdot (\sigma^2/n)}{b^2 + \sigma^2/n},
$$

而后验均值（即平方误差损失下的贝叶斯估计量）为：

$$
\hat{\mu}(X_1, \dots, X_n) = \frac{\frac{n}{\sigma^2}\bar{X} + \frac{1}{b^2}a}{\frac{n}{\sigma^2} + \frac{1}{b^2}}
  = \frac{b^2}{b^2 + \sigma^2/n}\,\bar{X} + \frac{\sigma^2/n}{b^2 + \sigma^2/n}\,a.
$$

</details>

<div class="supp" markdown="1">

**直觉　精度加权与“数据战胜先验”的直觉**

把上式改写成 $$w\bar{X} + (1-w)a$$，其中数据权重 $$w = \frac{b^2}{b^2 + \sigma^2/n} = \frac{n/\sigma^2}{n/\sigma^2 + 1/b^2} \in (0, 1)$$：

-   它完美体现了<strong>按精度（方差倒数）加权</strong>的思想：先验方差 $$b^2$$ 越小（先验越笃定），越偏向先验均值 $$a$$；样本量 $$n$$ 越大（样本均值方差 $$\sigma^2/n$$ 越小），越偏向样本均值 $$\bar{X}$$；
-   当 $$n \to \infty$$ 时，$$w \to 1$$，贝叶斯估计量渐近收敛于频率学派的 MLE $$\bar{X}$$。

</div>

<h3 id="L7-28" markdown="span">P28–30　常风险定理、最不利先验与加权伯努利实例 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW11 Q3](/statistics/ch07-08.html#hw11q3) 直接用常风险贝叶斯定理。题中是普通平方损失，回看 P18 的收缩估计。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 在普通平方损失下，用常风险贝叶斯法得到 P18 的收缩估计。P30 样本均值的极小极大性依赖于加权损失，不能照搬。</p>

寻找极小极大估计量通常是一个极难的“先 $$\sup_\theta$$、再 $$\inf_{\tilde{\theta}}$$”博弈问题。但统计决策论提供了一件极为锋利的武器：<strong>先通过后验轻松求出某个先验 $$\pi$$ 下的贝叶斯估计量，再去检验它的风险函数是否足够平坦！</strong>

<div id="c119" class="theorem" markdown="1">

<h4 markdown="span">结论　常风险贝叶斯定理与最不利先验引理（P28–P29）</h4>

1.  <strong>引理（最不利先验判别法，P29）</strong>：设 $$\hat{\theta}$$ 是关于某个先验分布 $$\pi$$ 的贝叶斯估计量。如果对所有 $$\theta \in \Theta$$ 均满足

    $$
    R(\theta, \hat{\theta}) \le B_\pi(\hat{\theta}),
    $$

    则 $$\hat{\theta}$$ 必为<strong>极小极大估计量（minimax estimator）</strong>，且该先验 $$\pi$$ 称为<strong>最不利先验（least favorable prior）</strong>。

2.  <strong>定理（常风险贝叶斯定理，P28）</strong>：设 $$\hat{\theta}$$ 是关于某个先验分布 $$\pi$$ 的贝叶斯估计量。如果它的风险函数 $$R(\theta, \hat{\theta}) \equiv c$$ 为<strong>常数</strong>（与 $$\theta$$ 无关），则 $$\hat{\theta}$$ 必为<strong>极小极大估计量</strong>！

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**Step 1：反证法证明引理（P29）**

先由条件 $$R(\theta, \hat{\theta}) \le B_\pi(\hat{\theta})$$（$$\forall\,\theta \in \Theta$$）两边对 $$\theta$$ 取上确界，得到

$$
\sup_{\theta \in \Theta} R(\theta, \hat{\theta}) \le B_\pi(\hat{\theta}).
$$

（实际上由于 $$B_\pi(\hat{\theta}) = \int R(\theta,\hat{\theta})\pi(\theta)\,d\theta \le \sup_\theta R(\theta,\hat{\theta})$$ 恒成立，这里必然是等号 $$\sup_\theta R(\theta,\hat{\theta}) = B_\pi(\hat{\theta})$$！）

现在假设 $$\hat{\theta}$$ 不是极小极大估计量，则必存在另一估计量 $$\hat{\theta}_0$$，满足

$$
\sup_{\theta \in \Theta} R(\theta, \hat{\theta}_0) < \sup_{\theta \in \Theta} R(\theta, \hat{\theta}).
$$

对任意估计量 $$\hat{\theta}_0$$，其贝叶斯风险是风险函数的概率加权平均，不可能超过其上确界，因此形成如下不等式链：

$$
B_\pi(\hat{\theta}_0) = \int_\Theta R(\theta, \hat{\theta}_0)\,\pi(\theta)\,d\theta
  \le \sup_{\theta \in \Theta} R(\theta, \hat{\theta}_0)
  < \sup_{\theta \in \Theta} R(\theta, \hat{\theta})
  \le B_\pi(\hat{\theta}).
$$

即推出 $$B_\pi(\hat{\theta}_0) < B_\pi(\hat{\theta})$$，这与“$$\hat{\theta}$$ 是先验 $$\pi$$ 下的贝叶斯估计量（最小化 $$B_\pi$$）”直接矛盾！故 $$\hat{\theta}$$ 必为极小极大估计量。

**Step 2：由引理一步推出常风险定理（P28–P29）**

若 $$\hat{\theta}$$ 的风险函数为常数 $$R(\theta, \hat{\theta}) \equiv c$$，那么它的贝叶斯风险自然也是同一个常数：

$$
B_\pi(\hat{\theta}) = \int_\Theta c\,\pi(\theta)\,d\theta = c \int_\Theta \pi(\theta)\,d\theta = c.
$$

于是对所有 $$\theta \in \Theta$$ 均有 $$R(\theta, \hat{\theta}) = c = B_\pi(\hat{\theta})$$，直接满足引理条件 $$R(\theta, \hat{\theta}) \le B_\pi(\hat{\theta})$$，故 $$\hat{\theta}$$ 必为极小极大估计量！ $$\blacksquare$$

</details>

<div class="supp" markdown="1">

**直觉　为什么把满足引理的 $$\pi$$ 叫做“最不利先验（least favorable prior）”？**

因为对<strong>任何</strong>其他先验分布 $$\pi'$$ 以及它对应的贝叶斯估计量 $$\hat{\theta}_{\pi'}$$，都有

$$
B_{\pi'}(\hat{\theta}_{\pi'}) \le B_{\pi'}(\hat{\theta}) = \int R(\theta, \hat{\theta})\pi'(\theta)\,d\theta \le \sup_\theta R(\theta,\hat{\theta}) = B_\pi(\hat{\theta}).
$$

也就是说，在所有先验分布中，$$\pi$$ 使得贝叶斯最优风险达到最大——如果把“自然界”看作选择先验 $$\pi$$ 来为难统计学家（选择 $$\hat{\theta}$$）的对手，那么 $$\pi$$ 就是自然界能出的<strong>最难对付的牌</strong>！

</div>

<p class="review crimson" markdown="span"><strong>需会证明</strong> 12 月 9 日的课堂练习要求验证加权损失下样本均值的贝叶斯最优性。成功数 $$Y=0$$ 或 $$Y=n$$ 时，不能直接套用内部情形的 Beta 分布，须分别检查积分。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　加权平方误差损失下伯努利样本均值的极小极大性（P30）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} \mathrm{Bernoulli}(p)$$（等价地 $$Y = \sum_{i=1}^n X_i \sim \mathrm{Bin}(n, p)$$），其中 $$p \in (0, 1)$$，采用加权平方误差损失：

$$
L(p, \hat{p}) = \frac{(p - \hat{p})^2}{p(1 - p)}.
$$

证明样本均值 $$\hat{p}(X^n) = \bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$$ 是该问题下的<strong>极小极大估计量</strong>。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

根据[常风险贝叶斯定理](/statistics/ch07-05.html#c119)，我们只需验证两件事：（1）$$\hat{p} = \bar{X}$$ 具有常数风险；（2）$$\hat{p} = \bar{X}$$ 是某个先验分布（此处选均匀先验 $$\pi(p) = 1,\; p \in (0,1)$$）下的贝叶斯估计量。

**Step 1：验证 $$\hat{p} = \bar{X}$$ 具有常数风险**

由于 $$\mathbb{E}_p(\bar{X}) = p$$ 且 $$\operatorname{Var}_p(\bar{X}) = \frac{p(1-p)}{n}$$，直接计算风险函数：

$$
R(p, \hat{p}) = \mathbb{E}_p\!\left[\frac{(\hat{p} - p)^2}{p(1 - p)}\right]
  = \frac{\mathbb{E}_p[(\bar{X} - p)^2]}{p(1 - p)}
  = \frac{p(1-p)/n}{p(1-p)} = \frac{1}{n}.
$$

它完全不依赖于 $$p$$，是一个常数！

**Step 2：严格证明 $$\hat{p} = Y/n$$ 是均匀先验 $$\pi(p) = 1$$ 下的贝叶斯估计量（补全证明）**

在先验 $$\pi(p) = 1$$（$$0 < p < 1$$）下，观测到样本 $$x^n$$（记成功次数 $$y = \sum_{i=1}^n x_i \in \{0, 1, \dots, n\}$$），后验密度为

$$
\pi(p \mid x^n) = \frac{p^y (1 - p)^{n - y}}{B(y+1,\, n-y+1)}, \qquad p \in (0, 1),
$$

即 $$\mathrm{Beta}(y+1,\, n-y+1)$$ 分布。现在最小化关于估计值 $$\delta \in [0, 1]$$ 的后验风险：

$$
r(\delta \mid x^n) = \int_0^1 \frac{(p - \delta)^2}{p(1 - p)}\,\pi(p \mid x^n)\,dp
  = \frac{1}{B(y+1,\, n-y+1)} \int_0^1 (p - \delta)^2\, p^{y-1} (1 - p)^{n-y-1}\,dp.
$$

我们分<strong>内部情形</strong>与<strong>边界情形</strong>逐一严格检验：

-   <strong>内部情形（$$1 \le y \le n - 1$$）</strong>：此时 $$y \ge 1$$ 且 $$n - y \ge 1$$，核函数 $$p^{y-1}(1-p)^{n-y-1}$$ 正好对应一个良定义的 $$\mathrm{Beta}(y,\, n-y)$$ 分布（归一化常数为 $$B(y, n-y) < \infty$$）！因此

    $$
    r(\delta \mid x^n) = \frac{B(y,\, n-y)}{B(y+1,\, n-y+1)}\,\mathbb{E}_{W \sim \mathrm{Beta}(y,\, n-y)}\!\left[(W - \delta)^2\right].
    $$

    由平方损失最小化结论，使上式达到最小值的唯一解就是 $$W \sim \mathrm{Beta}(y,\, n-y)$$ 的期望：

    $$
    \delta^* = \mathbb{E}(W) = \frac{y}{y + (n - y)} = \frac{y}{n} = \bar{x}!
    $$

-   <strong>边界情形（$$y = 0$$ 或 $$y = n$$）</strong>：

    -   当 $$y = 0$$ 时，积分变为 $$\int_0^1 \frac{(p - \delta)^2}{p}(1-p)^{n-1}\,dp$$。若 $$\delta \ne 0$$，被积函数在 $$p \to 0^+$$ 时等价于 $$\delta^2 / p$$，积分发散为 $$+\infty$$！唯独取 $$\delta = 0 = \frac{0}{n}$$ 时，分子 $$p^2$$ 消去分母 $$p$$，积分收敛于有限值 $$\int_0^1 p(1-p)^{n-1}\,dp < \infty$$。故唯一极小值点为 $$\delta^* = 0 = y/n$$。
    -   当 $$y = n$$ 时，对称地，积分 $$\int_0^1 \frac{(p-\delta)^2}{1-p} p^{n-1}\,dp$$ 唯独在 $$\delta = 1 = \frac{n}{n}$$ 时有限，否则为 $$+\infty$$。故唯一极小值点为 $$\delta^* = 1 = y/n$$。

综合所有 $$y \in \{0, 1, \dots, n\}$$，对每一个样本 $$x^n$$，后验风险的唯一极小值点恰好就是 $$\hat{p}(x^n) = \bar{x}$$！因此 $$\hat{p} = \bar{X}$$ 是均匀先验 $$\pi(p)=1$$ 下的贝叶斯估计量。

**Step 3：套用常风险定理得出结论**

由 Step 1 与 Step 2，$$\hat{p} = \bar{X}$$ 既是先验 $$\pi(p) = 1$$ 下的贝叶斯估计量，又具有常数风险 $$R(p, \hat{p}) \equiv \frac{1}{n}$$，由常风险贝叶斯定理立知 $$\hat{p} = \bar{X}$$ 是极小极大估计量（且均匀分布 $$\mathrm{Uniform}(0,1)$$ 为最不利先验）。 $$\blacksquare$$

</details>

<div class="supp" markdown="1">

**直觉　首尾呼应：对比 P18 与 P30 两道伯努利极小极大题！**

-   <strong>普通平方损失</strong> $$L(p,\hat{p})=(p-\hat{p})^2$$（P18）：$$\bar{X}$$ 风险 $$\frac{p(1-p)}{n}$$ 中间高、两端低，并非极小极大；极小极大解为先验 $$\mathrm{Beta}(\frac{\sqrt{n}}{2},\frac{\sqrt{n}}{2})$$ 下的收缩估计量 $$\hat{p}_2 = \frac{Y+\sqrt{n}/2}{n+\sqrt{n}}$$；
-   <strong>逆方差加权平方损失</strong> $$L(p,\hat{p})=\frac{(p-\hat{p})^2}{p(1-p)}$$（P30）：损失在两端加重惩罚，把 $$\bar{X}$$ 风险“熨平”为常数 $$1/n$$，故 $$\bar{X}$$ 成为均匀先验下的贝叶斯与精确极小极大估计量！

<strong>极小极大性与最不利先验高度依赖于所选损失函数。</strong>

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW11 第 3 题　伯努利参数的极小极大估计](/statistics/ch07-08.html#hw11q3)</p>

## 7.6 渐近极小极大性与超有效估计

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-07.pdf#page=29) · [本讲导学](/statistics/ch07-01.html) · [速查与勘误](/statistics/ch07-07.html) · [精选作业](/statistics/ch07-08.html)</p>

<p id="L7-m5" class="stats-module" markdown="span">模块 5　·　P31–37　·　Asymptotic Minimaxity of MLE &amp; Hodges' Superefficiency Paradox</p>

本模块对应第 31 至 37 页（P31–P37），是全讲最具思想震撼力的收官之作。前面我们看到有限样本下求精确极小极大估计量往往非常繁琐；而在大样本（渐近）意义下，熟悉的<strong>极大似然估计量（MLE）</strong>几乎天然就是渐近极小极大的。然而，当我们试图把这种“渐近最优性”草率地理解为“逐点渐近最优”时，著名的 <strong>Hodges 估计量</strong>会横空杀出制造一场惊人的悖论——借由它，我们将领悟现代数理统计中最核心的渐近准则：<strong>一致渐近性（Uniform Asymptotics）</strong>。

<h3 id="L7-31" markdown="span">P31–32　极大似然估计量（MLE）的渐近极小极大性</h3>

对于满足弱正则条件（weak regularity conditions）的参数模型，当<strong>参数维数 $$p$$ 固定、样本量 $$n \to \infty$$</strong> 时，极大似然估计量（MLE）$$\hat{\theta}_n$$ 具有优良的大样本决策论性质：

<div id="c120" class="theorem" markdown="1">

<h4 markdown="span">结论　MLE 的渐近极小极大性（P31–P32）</h4>

考虑平方误差损失 $$L(\theta, \hat{\theta}) = (\theta - \hat{\theta})^2$$。在满足弱正则条件的固定维数参数模型中，由 MLE 的渐近正态性 $$\sqrt{n}(\hat{\theta}_n - \theta) \xrightarrow{d} N\!\left(0,\, I(\theta)^{-1}\right)$$（其中 $$I(\theta)$$ 为单观测 Fisher 信息量）：

1.  <strong>方差主导偏差</strong>：在大样本下，MLE 的平方偏差通常为 $$O(n^{-2})$$ 阶，而方差为 $$O(n^{-1})$$ 阶，因此方差主导总风险：

    $$
    R(\theta, \hat{\theta}_n) = \operatorname{Var}_\theta(\hat{\theta}_n) + \big[\operatorname{Bias}_\theta(\hat{\theta}_n)\big]^2
        \approx \operatorname{Var}_\theta(\hat{\theta}_n) \approx \frac{1}{n I(\theta)},
    $$

    等价写成规范化风险形式：

    $$
    n R(\theta, \hat{\theta}_n) \approx \frac{1}{I(\theta)}.
    $$

2.  <strong>局部渐近极小极大（Hájek–Le Cam 思想）</strong>：在适当的一致性/正则性意义下，对任意其他估计量序列 $$\theta_n^*$$，当 $$n$$ 充分大时不能在局部邻域上一致地低于 MLE 的渐近风险 $$R(\theta, \hat{\theta}_n)$$（即在局部最大风险意义下 $$\lim_{c\to\infty}\liminf_{n\to\infty} \sup_{\vert\theta-\theta_0\vert\le c/\sqrt{n}}  nR(\theta,\theta_n^*) \ge \frac{1}{I(\theta_0)}$$）。因此，<strong>MLE 是近似（渐近）极小极大的（approximately / asymptotically minimax）</strong>。

</div>

<div class="custom" markdown="1">

**易错　千万别漏看 P32 的关键前提：“参数维数 $$p$$ 固定，$$n \to \infty$$”！**

-   如果参数维数 $$p$$ 随样本量 $$n$$ 同步增长（高维统计），甚至在有限样本多维正态均值估计 $$X \sim N_p(\boldsymbol{\theta}, I_p)$$ 且 $$p \ge 3$$ 时（著名的 <strong>James–Stein 悖论</strong>），MLE $$\hat{\boldsymbol{\theta}} = X$$ 在平方误差损失下竟然是<strong>不容许的</strong>（存在压缩估计量处处严格降低风险）！
-   此外，下界“$$R(\theta, \theta^*) \ge R(\theta, \hat{\theta})$$”（P32）仅在一致/局部极小极大意义下成立；若误解为<strong>逐点（pointwise）</strong>不等式，立刻会被 Hodges 估计量击碎（见下节反例）！

</div>

<h3 id="L7-33" markdown="span">P33–34　Hodges 超有效估计量（Superefficiency）的悖论</h3>

1951 年，统计学家 Joseph Hodges 构造了一个极其简单却震撼了整个统计界（并直接催生了 Le Cam 渐近决策理论）的反例，用来挑战“$$\bar{X}_n$$ 在逐点渐近意义下是最优的”这一直觉：

<div class="example" markdown="1">

<h4 markdown="span">例题　Hodges 估计量的构造与逐点渐近表现（P33–P34）</h4>

设 $$X_1, \dots, X_n \overset{\mathrm{i.i.d.}}{\sim} N(\theta, 1)$$（$$\theta \in \mathbb{R}$$），采用平方误差损失。该模型的 MLE 为样本均值 $$\hat{\theta}_n = \bar{X}_n$$，其规范化风险恒为 $$n\operatorname{MSE}(\bar{X}_n) = n \cdot \frac{1}{n} \equiv 1$$。

令收缩区间 $$J_n = \left[-n^{-1/4},\; n^{-1/4}\right]$$，定义 <strong>Hodges 估计量（Hodges estimator）</strong>为：

$$
\tilde{\theta}_n =
  \begin{cases}
    \bar{X}_n, & \text{若 } \bar{X}_n \notin J_n, \\[4pt]
    0, & \text{若 } \bar{X}_n \in J_n.
  \end{cases}
$$

请分析当 $$n \to \infty$$ 时，在固定真实参数 $$\theta \ne 0$$ 与 $$\theta = 0$$ 两种情形下 $$\tilde{\theta}_n$$ 的逐点渐近行为。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

这个估计量的设计极其“狡猾”：它先看样本均值 $$\bar{X}_n$$ 离 $$0$$ 近不近；如果 $$\vert\bar{X}_n\vert \le n^{-1/4}$$，它就大胆地“一把按成 $$0$$”；否则就原封不动输出 $$\bar{X}_n$$。注意阈值 $$n^{-1/4}$$ 比标准误 $$n^{-1/2}$$ 收敛得<strong>更慢</strong>（$$n^{-1/2} \ll n^{-1/4} \to 0$$），这个时间差造就了惊人的逐点奇迹：

**情形 1：固定真实参数 $$\theta \ne 0$$（P33–P34）**

取充分小的 $$\varepsilon > 0$$（例如 $$\varepsilon = \vert\theta\vert/2$$），使得开区间 $$I = (\theta - \varepsilon, \theta + \varepsilon)$$ 不包含原点 $$0$$。由于 $$J_n = [-n^{-1/4}, n^{-1/4}]$$ 的半径趋于 $$0$$，当 $$n$$ 足够大（满足 $$n^{-1/4} < \vert\theta\vert/2$$）时，$$I$$ 与 $$J_n$$ 完全不相交！

由大数定律（WLLN），$$\bar{X}_n \xrightarrow{P} \theta$$，故 $$\mathbb{P}_\theta(\bar{X}_n \in I) \to 1$$，从而

$$
\mathbb{P}_\theta(\tilde{\theta}_n = \bar{X}_n) = \mathbb{P}_\theta(\bar{X}_n \notin J_n) \ge \mathbb{P}_\theta(\bar{X}_n \in I) \xrightarrow{n\to\infty} 1.
$$

事实上，因为 $$\bar{X}_n \sim N(\theta, 1/n)$$ 具有指数衰减的尾部概率，可以严格算出 $$\tilde{\theta}_n$$ 在 $$\theta \ne 0$$ 处的规范化均方误差满足

$$
\lim_{n\to\infty} n\mathbb{E}_\theta\!\left[(\tilde{\theta}_n - \theta)^2\right] = 1 = n\operatorname{MSE}(\bar{X}_n).
$$

也就是说，对每一个非零真值 $$\theta \ne 0$$，$$\tilde{\theta}_n$$ 的渐近表现和 $$\bar{X}_n$$ 一样好！

**情形 2：固定真实参数 $$\theta = 0$$（P34）**

当真实参数恰好为 $$\theta = 0$$ 时，$$\sqrt{n}\bar{X}_n \sim N(0, 1)$$，于是 $$\bar{X}_n$$ 落入 $$J_n$$ 的概率为：

$$
\mathbb{P}_0(\bar{X}_n \in J_n) = \mathbb{P}_0\!\left(\vert\bar{X}_n\vert \le n^{-1/4}\right)
  = \mathbb{P}_0\!\left(\sqrt{n}\vert\bar{X}_n\vert \le n^{1/4}\right)
  = \mathbb{P}\!\left(\vert Z\vert \le n^{1/4}\right) \xrightarrow{n\to\infty} 1,
$$

其中 $$Z \sim N(0, 1)$$！于是当 $$n$$ 很大时，以趋于 $$1$$ 的概率有 $$\tilde{\theta}_n = 0 = \theta$$（完全零误差！），并且可以算出

$$
\lim_{n\to\infty} n\mathbb{E}_0\!\left[(\tilde{\theta}_n - 0)^2\right]
  = \lim_{n\to\infty} \mathbb{E}\!\left[Z^2 \mathbf{1}(\vert Z\vert > n^{1/4})\right] = 0 < 1!
$$

**悖论浮现：“难道 $$\tilde{\theta}_n$$ 全面打败了 $$\bar{X}_n$$？Is it true?”（P34）**

把上面两种情形合起来看，对<strong>每一个固定 $$\theta \in \mathbb{R}$$</strong>，规范化风险 $$R_n(\theta) := n\mathbb{E}_\theta[(\tilde{\theta}_n - \theta)^2]$$ 的逐点极限是

$$
\lim_{n\to\infty} R_n(\theta) =
  \begin{cases}
    1, & \theta \ne 0, \\
    0, & \theta = 0.
  \end{cases}
$$

它处处 $$\le 1$$，而且在 $$\theta = 0$$ 处严格小于 Fisher 信息下界 $$1/I(\theta) = 1$$（这种现象被称为<strong>超有效性 / superefficiency</strong>）！乍看之下，好像 Hodges 估计量在渐近意义下无代价地碾压了 $$\bar{X}_n$$——<strong>天下真有这种免费午餐吗？</strong>

</details>

<h3 id="L7-35" markdown="span">P35–37　风险峰值揭秘（数值图解）与一致渐近性教训 <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 12 月 14 日课上，老师比较 Hodges 估计在原点和固定非零点的表现，并提到风险图。移动参数序列下风险峰值的推导为补充。</p>

答案是：<strong>绝无免费午餐！你在 $$\theta = 0$$ 处省下来的风险，会以灾难性的代价在原点附近的局部区域加倍奉还！</strong>

**解析揭秘：为什么最大风险会爆炸到 $$+\infty$$？**

秘密隐藏在那些<strong>随着 $$n$$ 一起向 $$0$$ 悄悄靠近的“滑动真值”</strong>上！考虑真实参数序列 $$\theta_n = c\, n^{-1/4}$$，其中常数 $$c \in (0, 1)$$（例如取 $$c = \frac{1}{2}$$）。此时 $$\bar{X}_n = \theta_n + \frac{Z}{\sqrt{n}}$$，其中 $$Z \sim N(0,1)$$。计算 $$\bar{X}_n$$ 落入收缩区 $$J_n = [-n^{-1/4}, n^{-1/4}]$$ 的概率：

$$
\begin{align*}
  \mathbb{P}_{\theta_n}(\bar{X}_n \in J_n)
  &= \mathbb{P}\!\left(-n^{-1/4} \le c n^{-1/4} + \frac{Z}{\sqrt{n}} \le n^{-1/4}\right) \\
  &= \mathbb{P}\!\left(-(1+c)n^{1/4} \le Z \le (1-c)n^{1/4}\right) \xrightarrow{n\to\infty} 1!
\end{align*}
$$

看到了吗？！真实参数明明是 $$\theta_n = c n^{-1/4} \ne 0$$，但因为它刚好藏在 $$J_n$$ 内部且离边界仍有 $$(1-c)n^{-1/4} \gg n^{-1/2}$$ 的距离，样本均值 $$\bar{X}_n$$ 几乎必然落入 $$J_n$$，被 Hodges 估计量<strong>硬生生错杀成 $$0$$</strong>！于是产生高达 $$\theta_n^2 = c^2 n^{-1/2}$$ 的平方偏差，乘以 $$n$$ 后的规范化风险竟然发散到无穷大：

$$
R_n(\theta_n) = n\mathbb{E}_{\theta_n}\!\left[(\tilde{\theta}_n - \theta_n)^2\right]
  \ge n \theta_n^2 \cdot \mathbb{P}_{\theta_n}(\bar{X}_n \in J_n)
  = c^2 \sqrt{n} \cdot (1 - o(1)) \xrightarrow{n\to\infty} +\infty!
$$

更精确地，记 $$a(\theta) = -\sqrt{n}\theta - n^{1/4}$$ 与 $$b(\theta) = -\sqrt{n}\theta + n^{1/4}$$，利用标准正态分布密度 $$\phi$$ 与分布函数 $$\Phi$$，可以推导出 $$n\operatorname{MSE}(\tilde{\theta}_n)$$ 的<strong>精确闭式公式</strong>：

$$
R_n(\theta) = n\mathbb{E}_\theta\!\left[(\tilde{\theta}_n - \theta)^2\right]
  = 1 + (n\theta^2 - 1)\big[\Phi(b(\theta)) - \Phi(a(\theta))\big] + b(\theta)\phi(b(\theta)) - a(\theta)\phi(a(\theta)).
$$

下图严格按上述闭式公式精确绘制了 $$n = 5$$、$$n = 50$$ 与 $$n = 500$$ 三条规范化风险曲线（对应 P35 Figure 1）：

![风险峰值揭秘（数值图解）与一致渐近性教训 · 图 3](fig/lecture-07-03.png){: width="1500" height="665" loading="lazy" decoding="async" }

观察图形，触目惊心：随着样本量 $$n$$ 从 $$5 \to 50 \to 500$$ 增大，在 $$\theta = 0$$ 处的风险确实贴向 $$0$$，而在任何固定 $$\theta \ne 0$$ 处曲线最终也都落回 $$1$$；<strong>但两条对称的“恶魔尖峰”一边向原点靠拢（位置 $$\propto n^{-1/4}$$），一边直插云霄（高度 $$\propto \sqrt{n} \to +\infty$$）！</strong>

<div id="c121" class="theorem" markdown="1">

<h4 markdown="span">结论　从 Hodges 反例中汲取的两条深刻教训（P36–P37）</h4>

1.  <strong>必须重视最大风险（Maximum Risk）</strong>：虽然 $$\tilde{\theta}_n$$ 在 $$\theta = 0$$ 处表现极佳、在任何固定 $$\theta\ne 0$$ 处最终也和 $$\bar{X}_n$$ 一样，但它的<strong>最大风险糟透了</strong>！局部收益是用邻域风险剧烈恶化换来的。

2.  <strong>一致渐近性（Uniform Asymptotics）远胜逐点渐近性（Pointwise Asymptotics）</strong>： 记 $$R_n(\theta) = n\mathbb{E}_\theta[(\tilde{\theta}_n - \theta)^2]$$，交换 $$\lim_{n\to\infty}$$ 与 $$\sup_\theta$$ 会得到截然不同的结果：

    $$
    \underbrace{\sup_{\theta \in \mathbb{R}} \lim_{n \to \infty} R_n(\theta)}_{\text{逐点渐近（Pointwise）}} = 1
        \qquad \neq \qquad
        \underbrace{\lim_{n \to \infty} \sup_{\theta \in \mathbb{R}} R_n(\theta)}_{\text{一致渐近（Uniform / Minimax）}} = +\infty!
    $$

    因真实参数 $$\theta$$ 可能落于尖峰邻域，评价估计量序列的大样本性能<strong>应看一致渐近风险 $$\lim_{n\to\infty} \sup_\theta R_n(\theta)$$，而非逐点极限 $$\sup_\theta \lim_{n\to\infty} R_n(\theta)$$</strong>！

</div>

<div class="supp" markdown="1">

**直觉　回望全讲：为什么统计决策论最后落脚在一致渐近上？**

从 Module 2 的常数估计量 $$\hat{\theta}_2 \equiv 3$$ 到 Module 5 的 Hodges 估计量 $$\tilde{\theta}_n$$，讲述同一哲理的“有限样本版”与“大样本版”：

-   有限样本中仅在一点（$$\theta=3$$）将风险压至 $$0$$，虽让常数估计量“容许”，代价是远离 $$3$$ 时风险爆炸；
-   大样本中仅在一点（$$\theta=0$$）将风险压至 $$0$$，虽让 Hodges 估计量“逐点超有效”，代价是在 $$\pm O(n^{-1/4})$$ 处最大风险发散至 $$+\infty$$！

唯有通过<strong>极小极大准则</strong>与<strong>一致渐近性</strong>，方能识别稳健可靠的统计程序！

</div>

## 7.7 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-07.pdf#page=33) · [本讲导学](/statistics/ch07-01.html) · [精选作业](/statistics/ch07-08.html)</p>

<h3 id="L7-summary" markdown="span">全讲速查</h3>

**Lecture 7：Statistical Decision 期末核心速查表**

<h4 markdown="span">速查　一、决策框架、损失函数、风险与容许性</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>决策规则</strong> | 可测映射 $$T:(\mathcal{X},\mathcal{F}_X)\to(\mathcal{A},\mathcal{F}_A)$$ 将观测 $$x$$ 映到行动 $$T(x)$$，损失函数衡量该行动在真值下的代价。 |
| <strong>常见损失函数</strong> | 平方损失 $$(\theta-\hat{\theta})^2$$、$$L_p$$ 损失 $$\vert\theta-\hat{\theta}\vert^p$$、$$0\text{--}1$$ 损失 $$\mathbf{1}(\theta\ne\hat{\theta})$$、KL 损失 $$\int \log\frac{p(x;\theta)}{p(x;\hat{\theta})}p(x;\theta)\,dx \ge 0$$；向量 $$\ell_2^2$$ 损失 $$\sum_{j=1}^K(\hat{\theta}_j-\theta_j)^2$$ 与 $$L_p$$ 损失 $$\sum_{j=1}^K\vert\hat{\theta}_j-\theta_j\vert^p$$，后者开 $$p$$ 次方才是距离。 |
| <strong>风险与 MSE 分解</strong> | $$R(\theta,\hat{\theta}) = \mathbb{E}_\theta[L(\theta,\hat{\theta})]$$；平方误差损失下 $$R(\theta,\hat{\theta}) = \operatorname{MSE}(\hat{\theta}) = \operatorname{Var}_\theta(\hat{\theta}) + [\operatorname{Bias}_\theta(\hat{\theta})]^2$$。 |
| <strong>容许性（Admissibility）</strong> | $$\delta$$ 不容许 $$\iff \exists\,\delta'$$ 使 $$\forall\theta,\; R(\theta,\delta')\le R(\theta,\delta)$$ 且 $$\exists\theta_0,\; R(\theta_0,\delta')<R(\theta_0,\delta)$$。常数规则（如 $$\hat{\theta}\equiv 3$$）虽荒谬但仍可容许！ |
| <strong>Rao–Blackwell 定理</strong> | $$T$$ 为充分统计量，$$L(\theta,a)$$ 关于 $$a$$ 凸，$$T_1=\mathbb{E}[T_0(X)\mid T] \implies R(\theta,T_1)\le R(\theta,T_0)$$（Jensen 不等式）；若 $$L$$ 严格凸、$$T_0$$ 非 $$T$$ 的函数且存在 $$\theta_0$$ 使 $$R(\theta_0,T_0)<\infty$$（或 $$R(\theta_0,T_1)<\infty$$）且 $$\mathbb{P}_{\theta_0}(T_0\ne T_1)>0$$，则 $$T_0$$ 不容许。 |

<h4 markdown="span">速查　二、贝叶斯估计量、极小极大定理与渐近理论</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>最大风险与贝叶斯风险</strong> | 最大风险 $$\bar{R}(\hat{\theta})=\sup_{\theta\in\Theta} R(\theta,\hat{\theta})$$；贝叶斯风险 $$B_\pi(\hat{\theta}) = \int_\Theta R(\theta,\hat{\theta})\pi(\theta)\,d\theta = \int r(\hat{\theta}(x^n)\mid x^n)m(x^n)\,dx^n$$。 |
| <strong>三大损失贝叶斯估计</strong> | 最小化后验风险 $$r(\delta\mid x^n)=\int L(\theta,\delta)\pi(\theta\mid x^n)\,d\theta$$：<strong>平方损失 $$\to$$ 后验均值</strong>；<strong>$$L_1$$ 绝对损失 $$\to$$ 后验中位数</strong>；<strong>离散 $$0\text{--}1$$ 损失 $$\to$$ 后验众数（MAP）</strong>。 |
| <strong>正态共轭后验均值</strong> | $$X_i\overset{\mathrm{i.i.d.}}{\sim} N(\mu,\sigma^2)$$（$$\sigma^2$$ 已知），$$\mu\sim N(a,b^2)$$ $$\implies \hat{\mu}=\frac{b^2}{b^2+\sigma^2/n}\bar{X}+\frac{\sigma^2/n}{b^2+\sigma^2/n}a$$（精度加权）。 |
| <strong>极小极大桥梁定理</strong> | <strong>引理</strong>：若 $$\hat{\theta}$$ 为先验 $$\pi$$ 的贝叶斯估计量且 $$\forall\theta,\; R(\theta,\hat{\theta})\le B_\pi(\hat{\theta})$$，则 $$\hat{\theta}$$ 极小极大，$$\pi$$ 为最不利先验。<strong>推论</strong>：<strong>常风险贝叶斯估计量必极小极大！</strong> |
| <strong>两大伯努利极小极大例</strong> | 普通平方损失：$$\hat{p}_2=\frac{Y+\sqrt{n}/2}{n+\sqrt{n}}$$（先验 $$\mathrm{Beta}(\frac{\sqrt{n}}{2},\frac{\sqrt{n}}{2})$$，常风险 $$\frac{n}{4(n+\sqrt{n})^2}$$）极小极大；加权损失 $$\frac{(p-\hat{p})^2}{p(1-p)}$$：$$\bar{X}$$（均匀先验 $$\pi=1$$，常风险 $$\frac{1}{n}$$）极小极大。 |
| <strong>MLE 与 Hodges 反例</strong> | 固定维数正则模型下 $$nR(\theta,\hat{\theta}_{\mathrm{MLE}})\approx \frac{1}{I(\theta)}$$（渐近极小极大）；Hodges 估计量 $$\tilde{\theta}_n=\bar{X}_n\mathbf{1}(\vert\bar{X}_n\vert>n^{-1/4})$$ 满足 $$\sup_\theta\lim_n R_n(\theta)=1$$，但 $$\lim_n\sup_\theta R_n(\theta)=+\infty$$（峰在 $$\theta\asymp n^{-1/4}$$，高 $$\propto\sqrt{n}$$）。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>Rao–Blackwell 的凸性前提</strong>：决策论版 Rao–Blackwell 定理依赖条件 Jensen 不等式，必须确认损失函数 $$L(\theta,a)$$ 关于行动 $$a$$ 是凸函数（严格凸才能推出不容许性）；$$0\text{--}1$$ 损失不满足凸性。
-   <strong>三大损失的证明套路</strong>：平方损失既可求导也可配方；绝对值损失需分两段积分并用 Leibniz 法则（或通用示性不等式法）导出 $$F_{\theta\mid x^n}(\delta)=1/2$$；连续参数下的 $$0\text{--}1$$ 损失须用 $$\varepsilon$$-带 $$L_\varepsilon(\theta,\delta)=\mathbf{1}(\vert\theta-\delta\vert>\varepsilon)$$ 取极限解释 MAP。
-   <strong>常风险定理的双向验算</strong>：证明某估计量极小极大时，<strong>两步缺一不可</strong>——（1）算出风险函数为与 $$\theta$$ 无关的常数；（2）证明它确为某个<strong>正常（proper）先验分布</strong>下的贝叶斯估计量（例如 P30 中还需顺手检查 $$Y=0,n$$ 边界情形下后验风险的有限性）。
-   <strong>逐点渐近 $$\neq$$ 一致渐近</strong>：$$\lim$$ 与 $$\sup$$ 一般不可交换！Hodges 反例提醒我们：局部超有效性会以相邻区域最大风险发散为代价，大样本最优性必须看一致渐近风险 $$\lim_{n\to\infty}\sup_\theta R_n(\theta)$$。

<h3 id="L7-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-07.pdf#page=35)

**附录：原课件（Lecture 7）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述。为便于需要核对原始课程 Slides（Lecture 7）的读者查阅，现将原课件中的公式、符号与文字错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 7，P1–P37）逐页勘误清单</h4>

-   <strong>P2（下标遗漏）</strong>：原课件行动空间写作 $$(\mathcal{A}, \mathcal{F})$$，漏写 $$\sigma$$-代数下标 $$A$$。正文统一写作 $$(\mathcal{A}, \mathcal{F}_A)$$。
-   <strong>P5（向量损失下标与绝对值遗漏）</strong>：原课件向量平方损失写为 $$\sum_{j=1}^K (\hat{\theta}-\theta_j)^2$$，$$\ell_p$$ 损失写为 $$\big(\sum_{j=1}^K(\hat{\theta}-\theta_j)^p\big)^{1/p}$$。正文已补全估计量分量下标 $$\hat{\theta}_j$$ 并在 $$\ell_p$$ 损失中补全绝对值：$$\sum_{j=1}^K (\hat{\theta}_j-\theta_j)^2$$ 与 $$\big(\sum_{j=1}^K\vert\hat{\theta}_j-\theta_j\vert^p\big)^{1/p}$$。后者是距离。若按课堂的 $$L_p$$ 损失计算，须取该距离的 $$p$$ 次方。
-   <strong>P15（Rao–Blackwell 定理凸性前提省略）</strong>：原课件前半句未明写 $$L(\theta,a)$$ 关于 $$a$$ 为凸函数的前提。正文已明确补全凸性条件（Jensen 不等式成立所必需），并在严格凸下推出不容许性。
-   <strong>P20（重复词与术语混淆）</strong>：原课件误排 “equation equation”，且将右端 $$\inf_{\tilde{\theta}}\sup_\theta R(\theta,\tilde{\theta})$$ 称为 “the maximum risk”。正文已修正为 “minimax risk（极小极大风险）”，以区别于单个估计量的最大风险 $$\bar{R}(\hat{\theta})$$。
-   <strong>P24（下标与积分微分笔误）</strong>：原课件贝叶斯风险符号误写作 $$B_n(\hat{\theta})$$，第二行内层积分微分误写作 $$d\theta$$。正文已统一记为 $$B_\pi(\hat{\theta})$$，并将内层对样本的积分微分修正为 $$dx^n$$。
-   <strong>P26（拼写与求导式疏漏）</strong>：原课件拼写 “Taking the derive”；一阶条件写作 $$2\int (\theta-\delta)\pi(\theta\mid x^n)=0$$（漏写积分变量 $$d\theta$$，且求导符号差一负号）。正文已修正为 $$\frac{d}{d\delta}r(\delta\mid x^n) = 2\int(\delta-\theta)\pi(\theta\mid x^n)\,d\theta = 0$$，并补全绝对值损失与 $$0\text{--}1$$ 损失的作业证明。
-   <strong>P27（正态后验均值漏乘先验均值 $$a$$）</strong>：原课件写为 $$\hat{\theta}(X_1,\dots,X_n)=\frac{b^2}{b^2+\sigma^2/n}\bar{X}+\frac{\sigma^2/n}{b^2+\sigma^2/n}$$，第二项漏乘先验均值 $$a$$，且记号 $$\hat{\theta}$$ 与参数 $$\mu$$ 不统一。正文已补全并统一为 $$\hat{\mu}(X_1,\dots,X_n)=\frac{b^2}{b^2+\sigma^2/n}\bar{X}+\frac{\sigma^2/n}{b^2+\sigma^2/n}a$$。
-   <strong>P32（局部渐近前提与表述）</strong>：原课件简述大样本下对任意 $$\theta^*$$ 有 $$R(\theta,\theta^*)\ge R(\theta,\hat{\theta})$$（未注明一致/局部正则前提），且写 “dimension of $$p$$”。正文已明确为固定参数维数 $$p$$ 下的局部渐近极小极大性。
-   <strong>P33–P34（语法与变量名笔误）</strong>：P33 分段条件写 “if $$\bar{X}_n$$ does not in $$J_n, p$$”（多出 “$$,p$$” 且语法有误）；P34 写 “$$\tilde{X}_n$$ behaves like $$X_n$$”。正文已修正为 $$\bar{X}_n \notin J_n$$ 与 “$$\tilde{\theta}_n$$ 渐近表现如 $$\bar{X}_n$$”。
-   <strong>P35（标题拼写与规范化因子 $$n$$ 遗漏）</strong>：原课件标题写 “Hodge Estimator”（漏写 s）；正文写 $$R_n(\theta)=E(\tilde{\theta}_n-\theta)^2$$，而图纵轴实际绘制的是规范化风险 $$n\operatorname{MSE} = n\mathbb{E}(\tilde{\theta}_n-\theta)^2$$。正文标题规范为 Hodges Estimator，并统一定义规范化风险 $$R_n(\theta)=n\mathbb{E}_\theta[(\tilde{\theta}_n-\theta)^2]$$。

## 7.8 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch07-01.html) · [速查与勘误](/statistics/ch07-07.html)</p>

<h3 id="hw10q5" markdown="span">HW10 第 5 题　正态收缩估计的风险</h3>

设 $$X_i$$ 独立同分布于 $$N(\theta,\sigma^2)$$，$$i=1,\dots,n$$，$$\sigma^2>0$$ 已知。取平方损失，$$\theta\sim N(\mu,\tau^2)$$，$$\tau^2>0$$，记 $$\eta=\sigma^2/(n\tau^2+\sigma^2)$$。验证以下结论。

**(a)**

$$\delta=a\bar X+b$$ 的风险为 $$a^2\sigma^2/n+[b-(1-a)\theta]^2$$。

**(b)**

Bayes 估计的风险为 $$(1-\eta)^2\sigma^2/n+\eta^2(\theta-\mu)^2$$。

**(c)**

该估计的 Bayes 风险为 $$\tau^2\eta$$。

<details class="hint" markdown="1">
<summary>查看提示</summary>

先把后验均值写成样本均值的仿射函数，避免三次重复积分。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

> **[偏差–方差分解（第 3 讲 P57–60）](/statistics/ch03-06.html#c36)**
>
> 先固定真实参数，只让样本变化。估计量的均值为 $$a\theta+b$$，所以偏差是 $$b-(1-a)\theta$$。

<strong>a)</strong> 平方误差损失下风险即 MSE。$$\because\; E_\theta(\bar X) = \theta$$，$$\operatorname{Var}_\theta(\bar X) = \sigma^2/n$$，

$$
\therefore\; R(\theta,\delta) = \operatorname{Var}_\theta(a\bar X + b) + \big(E_\theta(a\bar X + b) - \theta\big)^2 = a^2\frac{\sigma^2}{n} + \big(b - (1-a)\theta\big)^2.
$$

> **[平方损失下的最优行动（第 6 讲 P8）](/statistics/ch06-02.html#c86)**
>
> 后验精度为 $$n/\sigma^2+1/\tau^2$$，先验精度占比恰好为 $$\eta$$。后验均值就是以这两个精度占比加权。

<strong>b)</strong> 由正态共轭先验知后验仍为正态，平方误差损失下的 Bayes estimator 为后验均值：

$$
\delta^\pi(X) = E(\theta \mid X) = \frac{n\tau^2}{n\tau^2+\sigma^2}\bar X + \frac{\sigma^2}{n\tau^2+\sigma^2}\mu = (1-\eta)\bar X + \eta\mu,
$$

其中 $$\eta = \frac{\sigma^2}{n\tau^2+\sigma^2}$$。在 <strong>a)</strong> 中取 $$a = 1-\eta$$，$$b = \eta\mu$$，得

$$
R(\theta,\delta^\pi) = (1-\eta)^2\frac{\sigma^2}{n} + (\eta\mu - \eta\theta)^2 = (1-\eta)^2\frac{\sigma^2}{n} + \eta^2(\theta - \mu)^2.
$$

> **[贝叶斯风险（第 7 讲 P17–18）](/statistics/ch07-04.html#c114)**
>
> 这一次把 $$\theta$$ 也作为随机量，对上一问的风险按先验积分，所以 $$(\theta-\mu)^2$$ 的平均值是 $$\tau^2$$。

<strong>c)</strong> 对 $$\theta \sim N(\mu,\tau^2)$$ 取期望，由 $$E_\pi[(\theta - \mu)^2] = \tau^2$$，得

$$
B(\pi,\delta^\pi) = E_\pi\big[R(\theta,\delta^\pi)\big] = (1-\eta)^2\frac{\sigma^2}{n} + \eta^2\tau^2.
$$

$$\because\; (1-\eta)\frac{\sigma^2}{n} = \frac{n\tau^2}{n\tau^2+\sigma^2}\cdot\frac{\sigma^2}{n} = \tau^2\eta$$，代入化简得

$$
B(\pi,\delta^\pi) = (1-\eta)\tau^2\eta + \eta^2\tau^2 = \tau^2\eta.
$$

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 7 讲 P10–11](/statistics/ch07-03.html#L7-10) [第 6 讲 P20–21](/statistics/ch06-04.html#L6-20) [第 7 讲 P17–18](/statistics/ch07-04.html#L7-17)</p>

<h3 id="hw11q3" markdown="span">HW11 第 3 题　伯努利参数的极小极大估计</h3>

设 $$X_1,\dots,X_n$$ 独立同分布于 $$\mathrm{Bernoulli}(p)$$，$$0\le p\le1$$。求平方误差损失下 $$p$$ 的极小极大估计，并证明最优性。

<details class="hint" markdown="1">
<summary>查看提示</summary>

从 Beta 先验出发，试着让风险中的一次项和二次项同时消失。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

> **[常风险贝叶斯定理（第 7 讲 P28–30）](/statistics/ch07-05.html#c119)**
>
> 必须同时证明它对某个概率先验是 Bayes 规则，并且风险处处等于同一个有限常数。只有常风险还不够。

先证充分条件：若关于先验 $$\pi$$ 的 Bayes estimator $$\delta^\pi$$ 具有常风险 $$R(p,\delta^\pi) \equiv c$$，则 $$\delta^\pi$$ 是 minimax estimator。事实上，对任意估计量 $$\tilde\delta$$，

$$
\sup_{p \in [0,1]} R(p,\tilde\delta) \ge \int_0^1 R(p,\tilde\delta)\pi(p)\,dp = B(\pi,\tilde\delta) \ge B(\pi,\delta^\pi) = \int_0^1 c\,\pi(p)\,dp = c = \sup_{p \in [0,1]} R(p,\delta^\pi).
$$

记 $$S = \sum_{i=1}^n X_i \sim \mathrm{Binomial}(n,p)$$。取共轭先验 $$p \sim \mathrm{Beta}(\alpha,\beta)$$（$$\alpha,\beta > 0$$），由后验 $$p\mid S\sim\mathrm{Beta}(S+\alpha,n-S+\beta)$$ 可知，平方误差损失下的 Bayes estimator 为 $$\delta^\pi(X) = \frac{S+\alpha}{n+\alpha+\beta}$$，其风险函数为

$$
R(p,\delta^\pi) = \frac{np(1-p) + \big(\alpha - (\alpha+\beta)p\big)^2}{(n+\alpha+\beta)^2} = \frac{\big((\alpha+\beta)^2 - n\big)p^2 + \big(n - 2\alpha(\alpha+\beta)\big)p + \alpha^2}{(n+\alpha+\beta)^2}.
$$

> **[把风险写成多项式（第 3 讲 P57–60）](/statistics/ch03-06.html#c36)**
>
> 由 $$E_p S=np$$ 和 $$\operatorname{Var}_p S=np(1-p)$$，方差与偏差平方共用相同分母，合并后只剩分子的系数需要调整。

令分子中 $$p^2$$ 与 $$p$$ 的系数同时为 $$0$$：

$$
\begin{cases}
(\alpha + \beta)^2 - n = 0, \\
n - 2\alpha(\alpha + \beta) = 0
\end{cases}
\;\Rightarrow\;
\alpha + \beta = \sqrt{n}, \quad \alpha = \beta = \frac{\sqrt{n}}{2}.
$$

$$\therefore$$ 在先验 $$p \sim \mathrm{Beta}\!\left(\frac{\sqrt{n}}{2},\frac{\sqrt{n}}{2}\right)$$ 下，Bayes estimator

$$
\delta^*(X) = \frac{\sum_{i=1}^n X_i + \frac{\sqrt{n}}{2}}{n + \sqrt{n}} = \frac{\sqrt{n}}{1+\sqrt{n}}\bar X + \frac{1}{1+\sqrt{n}}\cdot\frac{1}{2}
$$

具有常风险 $$R(p,\delta^*) = \frac{n/4}{(n+\sqrt{n})^2} = \frac{1}{4(1+\sqrt{n})^2}$$，故 $$\delta^*(X)$$ 为 $$p$$ 在平方误差损失下的 minimax estimator。

> **[核对最坏风险（第 7 讲 P19–20）](/statistics/ch07-04.html#c115)**
>
> 以 $$n=9$$ 为例，收缩规则的常风险是 $$1/64$$，而样本比例的最大风险是 $$1/36$$。在 $$p=0$$ 时样本比例风险为零，说明极小极大不等于逐点都好。

<aside class="stats-lab" id="lab-hw11q3" data-lab="hw11q3" markdown="1">

<p class="lab-label">动手验算</p>
<h4>先验强度取多少，风险曲线才会变平？</h4>

取题解中的 n = 9 和对称先验 Beta(a,a)。从 a = 1 开始，试着让中点和端点的风险相等。

<div data-experiment hidden>
<div data-control><label>先验形状参数 a <output for="control-hw11q3"></output><input type="range" id="control-hw11q3" min="1" max="30" step="1" value="10"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

估计量为 (Y+a)/(9+2a)。平方损失风险等于 [9p(1−p)+a²(1−2p)²]/(9+2a)²。取 a = 1.5，风险处处等于 1/64，小于样本比例的最大风险 1/36。常风险加上 Bayes 性质，才得到极小极大性。

[相关知识卡　常风险贝叶斯定理与最不利先验引理（P28–P29）](/statistics/ch07-05.html#c119)

</details>

</aside>

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 7 讲 P28–30](/statistics/ch07-05.html#L7-28) [第 7 讲 P19–20](/statistics/ch07-04.html#L7-19) [第 6 讲 P9](/statistics/ch06-02.html#L6-9)</p>

<h3 id="L7-more" markdown="span">其他讲次的关联作业</h3>

-   [HW11 第 1 题　三种共轭模型的 Bayes 风险](/statistics/ch06-09.html#hw11q1)
