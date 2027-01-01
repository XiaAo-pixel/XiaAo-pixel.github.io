---
layout: note
kind: note
title: "第十章　多元线性回归"
course: statistics
order: 10
date: 2027-01-01
---

## 10.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=3) · [速查与勘误](/statistics/ch10-08.html) · [精选作业](/statistics/ch10-09.html)</p>

<h3 id="L10-1" markdown="span">P1　多元线性回归（Linear Models II）</h3>

**导言：从多元矩阵代数到回归诊断艺术的完整闭环**

<p class="muted" markdown="span">Lecture 10 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 10: Linear Models II（线性模型 II）</strong>。

在上一讲建立了一元线性回归的基础上，今天我们正式迈入多元线性回归的完整理论与实战体系。整讲 78 页其实围绕着“<strong>建模求解 $$\longrightarrow$$ 统计推断 $$\longrightarrow$$ 诊断排雷 $$\longrightarrow$$ 软件落地</strong>”四步曲展开：

-   <strong>前半程（M1–M2）</strong>：用线性代数和正交投影重写多元回归，推导最小二乘估计量及其期望与协方差性质；随后利用 $$F$$ 检验、$$t$$ 检验、Advertising 混杂对比案例以及调整 $$R^2$$ 回答“哪些自变量真正有用”；
-   <strong>后半程（M3–M5）</strong>：遵循 James 等人（2014）<em>ISLR</em> 教材的六大诊断视角，逐一剖析破坏线性模型根基的六大隐患——<strong>非线性、误差自相关、异方差、离群点、高杠杆点与多重共线性</strong>，并把背后的数学原理（如 WLS、帽子矩阵 $$H$$ 性质、$$\mathrm{VIF}_k = \frac{1}{1-R_k^2}$$）彻底证透；
-   <strong>收尾（M6）</strong>：读入 HW14 的 Auto 数据，复算二次模型、留一预测误差和 HC0 标准误。

下面这张全景知识地图帮你一眼把握全讲 78 页、6 大模块的逻辑脉络：

![多元线性回归知识结构图 · 图 1](fig/lecture-10-01.png){: width="1500" height="1002" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定与阅读提醒**

本讲融合了 John Rice《<em>Mathematical Statistics and Data Analysis</em>》、Hastie 等《<em>ESL</em>》与 James 等《<em>ISLR</em>》三本教材的素材，以下符号切换在阅读时请特别留意：

1.  <strong>自变量个数 $$p$$（或 $$k$$）与设计矩阵列数</strong>：在包含截距项 $$\beta_0$$ 的标准多元回归中，若有 $$p$$ 个自变量 $$X_1, \dots, X_p$$，则共有 $$p+1$$ 个回归系数 $$\beta = (\beta_0, \beta_1, \dots, \beta_p)^\top \in \mathbb{R}^{p+1}$$，设计矩阵 $$X \in \mathbb{R}^{n \times (p+1)}$$，残差自由度为 $$n - p - 1$$（见 P2、P16–18、P31）。在纯矩阵代数推导中（如 P7/P9、P57），若将包含全 $$1$$ 列在内的设计矩阵总列数记为 $$d = \operatorname{rank}(X)$$（或当模型不含截距 / 仅抽象计列数时记为 $$p$$），则投影矩阵迹为 $$\operatorname{tr}(H) = d$$，从而 $$\operatorname{tr}(I_n - H) = n - d$$；同理在 P59 讨论杠杆均值时，用 $$k$$ 表示自变量个数，此时总参数个数为 $$k+1$$，故平均杠杆值为 $$\bar{h} = (k+1)/n$$。
2.  <strong>投影矩阵与杠杆值记号</strong>：投影矩阵（帽子矩阵）统一记为 $$H = X(X^\top X)^{-1}X^\top$$（部分文献也记为 $$P$$）。第 $$i$$ 个观测的杠杆统计量记为对角元 $$h_i = h_{ii}$$，为避免与矩阵 $$H$$ 的第 $$i$$ 列向量混淆，本讲义将 $$H$$ 的第 $$i$$ 列向量加粗记为 $$\boldsymbol{h}_i$$。
3.  <strong>残差、标准误与样本大小</strong>：第 $$i$$ 个样本的残差记为 $$e_i = y_i - \hat{y}_i$$，向量记为 $$\hat{e} = Y - \hat{Y}$$；样本量记为 $$n$$（原课件 P15 沿用 <em>ESL</em> 记为 $$N$$，两者含义完全相同）。

</div>

<h3 id="L10-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 78 页（<strong>P1–P78</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   六个模块涵盖多元回归与投影矩阵、嵌套检验与交叉验证、稳健标准误、异常值与影响点、共线性与正则化、R 语言基础。附公式速查表与课件勘误。

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW12 Q4、Q7 练过原点拟合权重与杠杆值界。HW14 Q6 拟合 Auto 多元回归、读系数与诊断图。P68 的 VIF 方差公式是课件作业。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 过原点回归可套用单列设计矩阵（P5–9）。读残差及拟合图，依次辨认异方差（P43–45）、纵向异常值（P48–51）、高杠杆且有影响力的点（P52–55）。</p>

<p class="review teal" markdown="span"><strong>课堂进度</strong> 12 月 21 日讲到投影与残差，23 日从秩亏讲到高维回归。页码沿用原课件。新增的完整知识点单列在目录中，小补充随原页讲解。</p>

<p class="review slate" markdown="span"><strong>标注说明</strong> 【重点】按原讲义中的复习依据与老师明确的考试要求标注。灰色项表示相关案例或操作没展开，不等于整节免考。12 月 23 日老师说期末以期中后的内容为主，也会涉及期中前的知识。</p>

<p class="review slate" markdown="span"><strong>公式整理</strong> 一元回归 $$F$$ 检验对应 P16–18 的单斜率情形。</p>

<h3 id="L10-modules" markdown="span">按课件页码阅读</h3>

-   [P2–15　多元线性回归矩阵模型与正交投影几何](/statistics/ch10-02.html)
-   [P16–31　全局与子集 $$F$$ 检验、混杂对比与调整 $$R^2$$](/statistics/ch10-03.html)
-   [P32–47　模型诊断上篇：非线性、误差自相关与异方差](/statistics/ch10-04.html)
-   [P48–61　模型诊断下篇：离群点与高杠杆点理论](/statistics/ch10-05.html)
-   [P62–74　多重共线性与方差膨胀因子（VIF）](/statistics/ch10-06.html)
-   [P75–78　R 语言入门与数据导入实战](/statistics/ch10-07.html)

<details class="review-list" markdown="1">
<summary>重点页码（9 处）</summary>

-   [P4–5　核心推断问题与最小二乘估计量（LSE）推导](/statistics/ch10-02.html#L10-4)
-   [P6–9　Theorem C、残差协方差与 $$\sigma^2$$ 的无偏估计](/statistics/ch10-02.html#L10-6)
-   [P16–18　全局 $$F$$ 检验与嵌套子集 $$F$$ 检验](/statistics/ch10-03.html#L10-16)
-   [P33–38　问题一：非线性（Non-linearity）与 Auto 数据集诊断](/statistics/ch10-04.html#L10-33)
-   [P43–47　问题三：异方差（Heteroscedasticity）、变换与加权最小二乘](/statistics/ch10-04.html#L10-43)
-   [P48–51　问题四：离群点（Outliers）与学生化残差](/statistics/ch10-05.html#L10-48)
-   [P52–56　问题五：高杠杆点（High-Leverage Points）与多维隐藏杠杆](/statistics/ch10-05.html#L10-52)
-   [P57–61　帽子矩阵杠杆统计量 $$h_i$$ 的完整数学性质与经验法则](/statistics/ch10-05.html#L10-57)
-   [P66–69　方差膨胀因子（VIF）的定义、公式与完整证明](/statistics/ch10-06.html#L10-66)

</details>

<h3 id="L10-cards" markdown="span">知识卡索引</h3>

-   [定义　多元线性回归模型及其矩阵表示（P2）](/statistics/ch10-02.html#c154)
-   [结论　Theorem C：随机向量二次型的数学期望（P6）](/statistics/ch10-02.html#c155)
-   [结论　LSE 协方差、帽子矩阵、残差性质与 $$\hat{\sigma}^2$$ 无偏性（P6–P9）](/statistics/ch10-02.html#c156)
-   [结论　先固定目标，再比较所有无偏的权重](/statistics/ch10-02.html#c157)
-   [定义　全局显著性 $$F$$ 检验（Overall $$F$$-Test，P16–P17）](/statistics/ch10-03.html#c158)
-   [结论　子集 $$F$$ 检验（Full Model vs. Reduced Model，P18）](/statistics/ch10-03.html#c159)
-   [定义　调整决定系数（Adjusted $$R^2$$，P31）](/statistics/ch10-03.html#c160)
-   [结论　调整 $$R^2$$ 的三大核心性质](/statistics/ch10-03.html#c161)
-   [定义　非线性诊断的图形利器：残差图（Residual Plots，P33–P34）](/statistics/ch10-04.html#c162)
-   [结论　异方差的两大核心对策：凹变换与加权最小二乘（P46–P47）](/statistics/ch10-04.html#c163)
-   [定义　学生化残差（Studentized Residuals）与离群点判据（P49–P50）](/statistics/ch10-05.html#c164)
-   [结论　帽子矩阵对角元（杠杆统计量 $$h_i$$）的四大核心性质（P58–P59）](/statistics/ch10-05.html#c165)
-   [定义　高杠杆点的经验判别法则与“危险组合”（P60–P61）](/statistics/ch10-05.html#c166)
-   [定义　方差膨胀因子（Variance Inflation Factor, VIF，P66–P69）](/statistics/ch10-06.html#c167)
-   [结论　方差膨胀因子公式的严格推导（P68）](/statistics/ch10-06.html#c168)
-   [结论　解决共线性问题的两大经典对策（P74）](/statistics/ch10-06.html#c169)
-   [定义　R 基础操作：向量、赋值符号、帮助与矩阵构造（P75–P76）](/statistics/ch10-07.html#c170)
-   [定义　数据读写、表格预览与维度核查常用函数（P77–P78）](/statistics/ch10-07.html#c171)

## 10.2 矩阵模型与正交投影

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=5) · [本讲导学](/statistics/ch10-01.html) · [速查与勘误](/statistics/ch10-08.html) · [精选作业](/statistics/ch10-09.html)</p>

<p id="L10-m1" class="stats-module" markdown="span">模块 1　·　P2–15　·　Multiple Linear Regression, Least Squares Theory &amp; Projection Geometry</p>

本模块对应第 2 至 15 页（P2–P15）。我们先建立多元线性回归的矩阵形式，明确“线性模型”的真正含义；接着通过矩阵微积分导出最小二乘估计量 $$\hat{\beta}$$，完整证明随机向量二次型期望定理（Theorem C），并据此严格推导参数协方差、残差协方差及无偏方差估计 $$\hat{\sigma}^2$$；最后讨论样本外预测、训练误差，以及最小二乘在列空间上的正交投影几何解释与秩亏缺情形。

<h3 id="L10-2" markdown="span">P2–3　多元线性回归模型与“线性”的本质</h3>

假设我们观测到 $$n$$ 组独立样本，每组观测包含 $$p$$ 个预测变量（predictors / covariates）的取值与一个响应变量（response）的取值。我们希望建立如下形式的多元线性回归模型（P2）：

<div id="c154" class="definition" markdown="1">

<h4 markdown="span">定义　多元线性回归模型及其矩阵表示（P2）</h4>

对第 $$i$$ 个观测（$$i = 1, \dots, n$$），模型假设响应 $$y_i$$ 与 $$p$$ 个预测变量 $$X_{i1}, \dots, X_{ip}$$ 满足：

$$
y_i = \beta_0 + \beta_1 X_{i1} + \dots + \beta_p X_{ip} + \varepsilon_i,
$$

其中 $$\beta_0$$ 为截距（intercept），$$\beta_1, \dots, \beta_p$$ 为各预测变量的斜率系数，$$\varepsilon_i$$ 为随机噪声项（通常假定满足 Gauss–Markov 条件：$$\mathbb{E}(\varepsilon_i) = 0$$，同方差 $$\operatorname{Var}(\varepsilon_i) = \sigma^2$$，且不同观测的误差互不相关 $$\operatorname{Cov}(\varepsilon_i, \varepsilon_j) = 0\;(i \neq j)$$）。

将 $$n$$ 个方程竖直堆叠，即可写成紧凑的<strong>矩阵形式（matrix notation）</strong>：

$$
Y = X\beta + \varepsilon,
$$

其中响应向量 $$Y = (Y_1, \dots, Y_n)^\top \in \mathbb{R}^n$$，参数向量 $$\beta = (\beta_0, \beta_1, \dots, \beta_p)^\top \in \mathbb{R}^{p+1}$$，误差向量 $$\varepsilon = (\varepsilon_1, \dots, \varepsilon_n)^\top \in \mathbb{R}^n$$，且 $$\mathbb{E}(\varepsilon) = \boldsymbol{0}$$，$$\operatorname{Cov}(\varepsilon) = \sigma^2 I_n$$；设计矩阵（design matrix）为

$$
X = \begin{pmatrix}
    1 & X_{11} & \cdots & X_{1p} \\
    1 & X_{21} & \cdots & X_{2p} \\
    \vdots & \vdots & \ddots & \vdots \\
    1 & X_{n1} & \cdots & X_{np}
  \end{pmatrix} \in \mathbb{R}^{n \times (p+1)}.
$$

</div>

同学们在初学时常常误以为“线性模型”要求响应关于原始自变量 $$X$$ 必须是一条直线，其实并非如此！P3 专门点明了判定线性模型的核心准则：

<div class="supp" markdown="1">

**直觉　什么决定了一个模型是不是“线性模型”？（P3）**

<strong>线性模型（linear model）</strong>指的是模型关于<strong>未知回归系数 $$\beta_0, \beta_1, \dots, \beta_p$$ 是线性的</strong>，即响应 $$\mathbb{E}(Y_i \mid X_i)$$ 可以表示为参数 $$\beta$$ 的线性组合，而预测变量本身可以经过任意已知的非线性变换或交互项构造：

-   <strong>是线性模型</strong>：$$Y_i = \beta_0 + \beta_1 \sin(X_{i1}) + \beta_2 X_{i2} X_{i3} + \varepsilon_i$$。只要令新特征 $$\tilde{X}_{i1} = \sin(X_{i1})$$、$$\tilde{X}_{i2} = X_{i2}X_{i3}$$，模型即化归为标准的 $$Y_i = \beta_0 + \beta_1 \tilde{X}_{i1} + \beta_2 \tilde{X}_{i2} + \varepsilon_i$$，最小二乘理论完全适用！
-   <strong>不是线性模型</strong>：$$Y_i = \beta_0 + \sin(\beta_1 X_{i1}) + \beta_2 X_{i2} + \beta_3 X_{i3} + \varepsilon_i$$。因为待估参数 $$\beta_1$$ 被嵌套在非线性函数 $$\sin(\cdot)$$ 内部，无法写为 $$X\beta$$ 的矩阵乘法形式，必须借助非线性最小二乘或数值优化求解。

</div>

<h3 id="L10-4" markdown="span">P4–5　核心推断问题与最小二乘估计量（LSE）推导 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW4 Q7 在过原点正态模型中写二维充分统计量，求斜率 MLE 的期望和分布，并用不变性求 $$\beta^2$$ 的 MLE。HW12 Q4 令设计矩阵只有一列，写出每个拟合值的权重。</p>

在正式求解之前，P4 提出了多元回归分析中最核心的四个问题，它们正是贯穿本讲前两个模块的主线：

1.  预测变量 $$X_1, \dots, X_p$$ 中是否至少有一个对预测响应 $$Y$$ 有用？（对应全局 $$F$$ 检验）
2.  是所有预测变量都有助于解释 $$Y$$，还是只有其中某一个子集有用？（对应子集 $$F$$ 检验与单参数 $$t$$ 检验）
3.  模型对数据的拟合优度如何？（对应训练 MSE、$$R^2$$ 与调整 $$R^2$$）
4.  给定一组新的预测变量取值 $$x_0$$，应当如何预测响应值，且预测精度如何？（对应点预测与预测均方误差）

现在我们用矩阵微积分导出最小二乘估计量（P5）。设观测到的样本响应向量为 $$y \in \mathbb{R}^n$$，残差平方和（Residual Sum of Squares）定义为

$$
\mathrm{RSS}(\beta) = \Vert y - X\beta\Vert _2^2 = (y - X\beta)^\top (y - X\beta).
$$

<strong>最小二乘估计量（Least Squares Estimator, LSE）</strong>定义为使 $$\mathrm{RSS}(\beta)$$ 最小的系数向量：

$$
\hat{\beta} = \operatorname*{arg\,min}_{\beta} \mathrm{RSS}(\beta) = \operatorname*{arg\,min}_{\beta} (y - X\beta)^\top (y - X\beta).
$$

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

假设设计矩阵 $$X$$ 为列满秩（full column rank，即 $$\operatorname{rank}(X) = p+1 \le n$$，从而 $$X^\top X$$ 对称正定可逆）。将目标函数展开：

$$
\mathrm{RSS}(\beta) = (y - X\beta)^\top (y - X\beta) = y^\top y - 2\beta^\top X^\top y + \beta^\top (X^\top X)\beta.
$$

对参数向量 $$\beta$$ 求一阶梯度并令其为零（注意 $$\frac{\partial (\beta^\top a)}{\partial \beta} = a$$，且对对称阵 $$M$$ 有 $$\frac{\partial (\beta^\top M \beta)}{\partial \beta} = 2M\beta$$）：

$$
\frac{\partial \mathrm{RSS}(\beta)}{\partial \beta} = -2X^\top y + 2X^\top X\beta = -2X^\top(y - X\beta) = \boldsymbol{0}.
$$

由此得到著名的<strong>正规方程（normal equations）</strong> $$X^\top X\hat{\beta} = X^\top y$$。再求二阶海森矩阵（Hessian matrix）：

$$
\frac{\partial^2 \mathrm{RSS}(\beta)}{\partial \beta\,\partial \beta^\top} = 2X^\top X.
$$

由于 $$X$$ 列满秩，对任意非零向量 $$u \neq \boldsymbol{0}$$，有 $$u^\top (X^\top X) u = \Vert Xu\Vert _2^2 > 0$$，即 $$2X^\top X$$ 严格正定，说明 $$\mathrm{RSS}(\beta)$$ 是严格凸二次函数，唯一全局极小值点即为

$$
\hat{\beta} = (X^\top X)^{-1} X^\top y.
$$

若把随机向量 $$Y = X\beta + \varepsilon$$ 代入（如 P4 手写板书提示），立得误差分解式：

$$
\hat{\beta} = (X^\top X)^{-1} X^\top (X\beta + \varepsilon) = \beta + (X^\top X)^{-1} X^\top \varepsilon.
$$

由 $$\mathbb{E}(\varepsilon) = \boldsymbol{0}$$ 立即看出 $$\mathbb{E}(\hat{\beta}) = \beta$$，即最小二乘估计量是真实参数 $$\beta$$ 的无偏估计。

</details>

<h3 id="L10-6" markdown="span">P6–9　Theorem C、残差协方差与 $$\sigma^2$$ 的无偏估计 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>过原点回归</strong> 取单列设计矩阵 $$X=(x_1,\ldots,x_n)^\top$$，残差自由度为 $$n-1$$。OLS 通式见 P5。</p>

为了系统计算 $$\hat{\beta}$$、拟合值 $$\hat{Y}$$ 与残差向量 $$\hat{e}$$ 的二阶矩，我们先引入随机向量二次型期望的核心定理（P6）：

<div id="c155" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem C：随机向量二次型的数学期望（P6）</h4>

设 $$Z \in \mathbb{R}^n$$ 为随机向量，其均值向量为 $$\mathbb{E}(Z) = \mu$$，协方差矩阵为 $$\operatorname{Cov}(Z) = \Sigma$$；设 $$A$$ 为任意确定的对称 $$n \times n$$ 矩阵，则二次型 $$Z^\top A Z$$ 的数学期望为

$$
\mathbb{E}(Z^\top A Z) = \operatorname{tr}(A\Sigma) + \mu^\top A\mu.
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

利用标量等于其自身的迹（trace），以及迹的循环不变性 $$\operatorname{tr}(BC) = \operatorname{tr}(CB)$$ 与期望的线性性，得：

$$
\begin{align*}
  \mathbb{E}(Z^\top A Z)
  &= \mathbb{E}\big[\operatorname{tr}(Z^\top A Z)\big] = \mathbb{E}\big[\operatorname{tr}(A Z Z^\top)\big] = \operatorname{tr}\!\big(A\,\mathbb{E}(ZZ^\top)\big).
\end{align*}
$$

又由协方差矩阵定义 $$\Sigma = \mathbb{E}[(Z-\mu)(Z-\mu)^\top] = \mathbb{E}(ZZ^\top) - \mu\mu^\top$$，即 $$\mathbb{E}(ZZ^\top) = \Sigma + \mu\mu^\top$$，代回上式：

$$
\mathbb{E}(Z^\top A Z) = \operatorname{tr}\!\big(A(\Sigma + \mu\mu^\top)\big) = \operatorname{tr}(A\Sigma) + \operatorname{tr}(A\mu\mu^\top) = \operatorname{tr}(A\Sigma) + \mu^\top A\mu.
$$

（注：此定理其实不要求 $$A$$ 必须对称，只要 $$A$$ 为 $$n\times n$$ 常数方阵均成立；在统计应用中 $$A$$ 通常取为对称投影矩阵。）

基于标准假设 $$\mathbb{E}(\varepsilon) = \boldsymbol{0}$$ 与 $$\operatorname{Cov}(\varepsilon) = \sigma^2 I_n$$（等价于 $$\mathbb{E}(Y) = X\beta$$ 与 $$\operatorname{Cov}(Y) = \sigma^2 I_n$$），我们可以把 P6–P9 的四大核心结论一网打尽：

</details>

<div id="c156" class="theorem" markdown="1">

<h4 markdown="span">结论　LSE 协方差、帽子矩阵、残差性质与 $$\hat{\sigma}^2$$ 无偏性（P6–P9）</h4>

设设计矩阵 $$X \in \mathbb{R}^{n \times d}$$ 列满秩（其中对含截距的 $$p$$ 元模型 $$d = p+1$$），定义<strong>帽子矩阵（hat matrix / projection matrix）</strong>为

$$
H = X(X^\top X)^{-1} X^\top.
$$

则以下结论严格成立：

1.  <strong>回归系数协方差</strong>：$$\operatorname{Cov}(\hat{\beta}) = \sigma^2 (X^\top X)^{-1}$$。

2.  <strong>投影矩阵的对称幂等性</strong>：$$H$$ 与 $$I_n - H$$ 均对称（$$H^\top = H$$）且幂等（$$H^2 = H$$，$$(I_n - H)^2 = I_n - H$$），并且满足正交吸收律 $$HX = X$$ 与 $$(I_n - H)X = \boldsymbol{0}$$。

3.  <strong>残差与拟合值性质</strong>：拟合向量 $$\hat{Y} = X\hat{\beta} = HY$$，残差向量 $$\hat{e} = Y - \hat{Y} = (I_n - H)Y$$，满足：

    $$
    \operatorname{Cov}(\hat{e}) = \sigma^2 (I_n - H), \qquad \operatorname{Cov}(\hat{e}, \hat{Y}) = \boldsymbol{0}.
    $$

    即在同方差不相关误差假设下，<strong>残差向量与拟合值向量完全不相关</strong>。

4.  <strong>残差平方和期望与无偏方差估计</strong>：

    $$
    \mathbb{E}(\mathrm{RSS}) = \mathbb{E}\big[Y^\top (I_n - H) Y\big] = \sigma^2 (n - d).
    $$

    对于含截距项的 $$p$$ 个预测变量模型（$$d = p + 1$$），$$\hat{\sigma}^2 = \frac{\mathrm{RSS}}{n - p - 1}$$ 是误差方差 $$\sigma^2$$ 的无偏估计。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**（1）$$\hat{\beta}$$ 的协方差矩阵（P6）：**

由 $$\hat{\beta} = (X^\top X)^{-1} X^\top Y$$ 及线性变换的协方差公式 $$\operatorname{Cov}(CY) = C\operatorname{Cov}(Y)C^\top$$：

$$
\begin{align*}
  \operatorname{Cov}(\hat{\beta})
  &= (X^\top X)^{-1} X^\top \operatorname{Cov}(Y) X (X^\top X)^{-1} \\
  &= \sigma^2 (X^\top X)^{-1} X^\top I_n X (X^\top X)^{-1} = \sigma^2 (X^\top X)^{-1}.
\end{align*}
$$

**（2）$$H$$ 与 $$I_n - H$$ 的对称幂等性（P6）：**

直接验算转置：$$H^\top = \big(X(X^\top X)^{-1}X^\top\big)^\top = X \big[(X^\top X)^{-1}\big]^\top X^\top = X(X^\top X)^{-1}X^\top = H$$。再验算平方：

$$
H^2 = X(X^\top X)^{-1} \underbrace{X^\top X (X^\top X)^{-1}}_{I_d} X^\top = X(X^\top X)^{-1}X^\top = H.
$$

于是 $$(I_n - H)^\top = I_n - H$$，且 $$(I_n - H)^2 = I_n - 2H + H^2 = I_n - H$$。此外 $$HX = X(X^\top X)^{-1}(X^\top X) = X$$，故 $$(I_n - H)X = \boldsymbol{0}$$。

**（3）残差协方差与 $$\operatorname{Cov}(\hat{e}, \hat{Y}) = \boldsymbol{0}$$（P8）：**

利用 $$\hat{e} = (I_n - H)Y$$ 与 $$\hat{Y} = HY$$，结合 $$\operatorname{Cov}(Y) = \sigma^2 I_n$$ 及 $$H^\top = H$$：

$$
\begin{align*}
  \operatorname{Cov}(\hat{e}) &= (I_n - H)\operatorname{Cov}(Y)(I_n - H)^\top = \sigma^2 (I_n - H)^2 = \sigma^2 (I_n - H), \\
  \operatorname{Cov}(\hat{e}, \hat{Y}) &= \operatorname{Cov}\big((I_n - H)Y,\, HY\big) = (I_n - H)\operatorname{Cov}(Y, Y)H^\top \\
  &= \sigma^2 (I_n - H)H = \sigma^2 (H - H^2) = \boldsymbol{0}.
\end{align*}
$$

**（4）$$\mathbb{E}(\mathrm{RSS})$$ 与 $$\operatorname{tr}(I_n - H)$$ 的推导（P7、P9）：**

首先利用 $$I_n - H$$ 的对称幂等性把 $$\mathrm{RSS}$$ 化为二次型：

$$
\mathrm{RSS} = \sum_{i=1}^n (Y_i - \hat{Y}_i)^2 = \Vert Y - \hat{Y}\Vert _2^2 = \Vert (I_n - H)Y\Vert _2^2 = Y^\top (I_n - H)^\top (I_n - H) Y = Y^\top (I_n - H) Y.
$$

对其应用 Theorem C（令 $$Z = Y$$，$$\mu = \mathbb{E}(Y) = X\beta$$，$$\Sigma = \sigma^2 I_n$$，$$A = I_n - H$$）：

$$
\mathbb{E}\big[Y^\top (I_n - H) Y\big] = \big(\mathbb{E}(Y)\big)^\top (I_n - H) \mathbb{E}(Y) + \sigma^2 \operatorname{tr}(I_n - H).
$$

由于 $$(I_n - H)\mathbb{E}(Y) = (I_n - H)X\beta = \boldsymbol{0}$$，第一项（信号偏误项）严格为零！下面计算迹 $$\operatorname{tr}(I_n - H)$$：利用 $$\operatorname{tr}(AB) = \operatorname{tr}(BA)$$，

$$
\operatorname{tr}(I_n - H) = \operatorname{tr}(I_n) - \operatorname{tr}\!\big(X(X^\top X)^{-1}X^\top\big) = n - \operatorname{tr}\!\big(X^\top X (X^\top X)^{-1}\big) = n - \operatorname{tr}(I_d) = n - d.
$$

当模型仅含 $$p$$ 列（无单独截距或 $$p$$ 计总列数）时 $$d = p$$，$$\operatorname{tr}(I_n - H) = n - p$$；当模型含截距项及 $$p$$ 个自变量时 $$d = p+1$$，$$\operatorname{tr}(I_n - H) = n - p - 1$$，从而 $$\mathbb{E}\!\left[\frac{\mathrm{RSS}}{n-p-1}\right] = \sigma^2$$。

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW12 第 7 题　杠杆值的上下界](/statistics/ch10-09.html#hw12q7) [HW15 第 1 题　最小二乘估计的联合分布与共线性](/statistics/ch10-09.html#hw15q1) [HW15 第 2 题　利用 R² 检验回归的整体显著性](/statistics/ch10-09.html#hw15q2)</p>

<h3 id="L10-x1" markdown="span">课堂新增　Gauss–Markov 定理与线性无偏估计</h3>

12 月 21 日课上，老师把一元回归里的 BLUE 问题推广到任意线性组合。比如两个预算的边际效应相差多少？只需把目标设成 $$c^\top\beta=\beta_1-\beta_2$$，即 $$c=(0,1,-1)^\top$$。下面的证明也解释了为什么 HW12 Q2 能用同一个思路求解。

<div id="c157" class="theorem" markdown="1">

<h4 markdown="span">结论　先固定目标，再比较所有无偏的权重</h4>

固定满列秩的 $$X$$，假设 $$\mathbb{E}(\varepsilon\mid X)=0$$、$$\operatorname{Cov}(\varepsilon\mid X)=\sigma^2 I_n$$。设 $$A=(X^\top X)^{-1}$$。对任意给定的 $$c$$，$$c^\top\hat\beta$$ 是 $$c^\top\beta$$ 的最优线性无偏估计，即所有线性无偏估计中条件方差最小的一个。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

如果用 $$a^\top Y$$ 估计目标，要求对每个 $$\beta$$ 都有 $$a^\top X\beta=c^\top\beta$$，恰好等价于 $$X^\top a=c$$。OLS 给出的权重为 $$a_*=XAc$$，显然满足约束。任取另一组可行权重 $$a$$，令 $$u=a-a_*$$，就有

$$
X^\top u=0,\qquad a_*\in\mathcal{C}(X),\qquad a_*^\top u=0.
$$

所以

$$
\operatorname{Var}(a^\top Y\mid X)
   =\sigma^2\Vert a_*+u\Vert ^2
   =\underbrace{\sigma^2c^\top Ac}_{\operatorname{Var}(c^\top\hat\beta\mid X)}+\sigma^2\Vert u\Vert ^2.
$$

多出的权重 $$u$$ 只能作用在与设计矩阵正交的方向，带来额外噪声。取 $$c$$ 为单位向量，就分别得到每个回归系数的 BLUE 性质。

</details>

<div class="supp" markdown="1">

**直觉　哪些地方才用到正态性？**

写 $$H=XAX^\top$$、$$M=I-H$$。由 $$HM=0$$，拟合值和残差向量的互协方差为零，但残差内部一般有 $$\operatorname{Cov}(e_i,e_j\mid X)=-\sigma^2h_{ij}$$（$$i\ne j$$）。BLUE、$$\mathbb{E}(\mathrm{RSS}\mid X)=\sigma^2\operatorname{tr}(M)$$ 都只用到二阶矩。再加上联合正态，才可由上述正交性推出拟合值与残差向量独立，进而得到后面的精确 $$t$$、$$F$$ 分布。

</div>

<h3 id="L10-10" markdown="span">P10–11　最小二乘预测、预测均方误差分解与训练误差</h3>

拟合好线性模型并得到系数估计 $$\hat{\beta}_0, \hat{\beta}_1, \dots, \hat{\beta}_p$$ 后，给定一个新样本（测试点）的预测变量向量 $$x_0 = (1, x_{01}, \dots, x_{0p})^\top$$（或不含截距时记为 $$(x_{01}, \dots, x_{0p})^\top$$），对应的点预测值为（P10）：

$$
\hat{y}_0 = \hat{\beta}_0 + \hat{\beta}_1 x_{01} + \dots + \hat{\beta}_p x_{0p} = x_0^\top \hat{\beta}.
$$

<div class="supp" markdown="1">

**直觉　预测均方误差的方差–偏差分解（P10 板书拓展）**

设新观测的真实响应为 $$Y_0 = x_0^\top \beta + \varepsilon_0$$，其中新噪声 $$\varepsilon_0$$ 独立于训练集，且 $$\mathbb{E}(\varepsilon_0) = 0$$、$$\operatorname{Var}(\varepsilon_0) = \sigma^2$$。那么样本外预测均方误差可以精确分解为三项：

$$
\begin{align*}
  \mathbb{E}\big[(Y_0 - \hat{y}_0)^2\big]
  &= \mathbb{E}\Big[\big(x_0^\top(\beta - \hat{\beta}) + \varepsilon_0\big)^2\Big] \\
  &= \operatorname{Var}(\varepsilon_0) + \mathbb{E}\big[(x_0^\top(\hat{\beta} - \beta))^2\big] \\
  &= \underbrace{\sigma^2}_{\text{不可约误差}} + \underbrace{\operatorname{Var}(\hat{y}_0)}_{\text{估计方差}} + \underbrace{\big[\operatorname{Bias}(\hat{y}_0)\big]^2}_{\text{估计偏差}^2}.
\end{align*}
$$

在假定线性模型设定正确时，OLS 满足 $$\operatorname{Bias}(\hat{y}_0) = 0$$，且 $$\operatorname{Var}(\hat{y}_0) = \sigma^2 x_0^\top (X^\top X)^{-1} x_0$$。这正是统计学习中经典的<strong>偏差–方差权衡（Bias–Variance Tradeoff）</strong>在回归预测中的体现。

</div>

而在训练集本身上，我们可以用<strong>训练均方误差（Training MSE）</strong>衡量模型对训练数据的拟合程度（P11）：

$$
\mathrm{MSE}_{\mathrm{train}} = \frac{1}{n} \sum_{i=1}^n (y_i - \hat{y}_i)^2 = \frac{1}{n} \sum_{i=1}^n \Big(y_i - (\hat{\beta}_0 + \hat{\beta}_1 X_{i1} + \dots + \hat{\beta}_p X_{ip})\Big)^2 = \frac{\mathrm{RSS}}{n}.
$$

训练误差与线性模型的决定系数 $$R^2 = 1 - \frac{\mathrm{RSS}}{\mathrm{TSS}}$$（所解释方差的比例）直接挂钩：

$$
R^2 = 1 - \frac{\mathrm{MSE}_{\mathrm{train}}}{\frac{1}{n}\sum_{i=1}^n (y_i - \bar{y})^2} \quad\Longrightarrow\quad \text{更大的 } R^2 \iff \text{更小的训练误差}.
$$

<div class="custom" markdown="1">

**易错　高 $$R^2$$ / 低训练误差不等于模型泛化能力强**

训练误差只反映模型在“已见过的训练数据”上的贴合程度。往模型里不断塞入无关变量，训练 $$\mathrm{MSE}_{\mathrm{train}}$$ 只会单调不增、$$R^2$$ 只会单调不减，但这往往会导致过拟合，反而使测试误差 $$\mathbb{E}[(Y_0 - \hat{y}_0)^2]$$ 增大！这也是我们后续引入调整 $$R^2$$ 与 $$F$$ 检验的原因。

</div>

<h3 id="L10-12" markdown="span">P12–15　最小二乘的几何解释与设计矩阵秩亏缺</h3>

从 $$n$$ 维欧氏空间 $$\mathbb{R}^n$$ 的几何视角来看，最小二乘估计有着极其优雅的投影解释（P12，对应 Hastie–Tibshirani–Friedman《<em>ESL</em>》Figure 3.2）：

-   设设计矩阵 $$X = [\boldsymbol{x}_1, \dots, \boldsymbol{x}_d] \in \mathbb{R}^{n \times d}$$ 的各列向量张成 $$\mathbb{R}^n$$ 中的一个线性子空间（列空间），记作 $$\mathcal{C}(X) = \operatorname{span}(\boldsymbol{x}_1, \dots, \boldsymbol{x}_d)$$。

-   任何形式为 $$X\beta$$ 的向量都位于子空间 $$\mathcal{C}(X)$$ 内。因此，最小化 $$\mathrm{RSS}(\beta) = \Vert y - X\beta\Vert _2^2$$ 等价于：<strong>在子空间 $$\mathcal{C}(X)$$ 中寻找距离观测向量 $$y$$ 欧氏距离最近的向量 $$\hat{y}$$。</strong>

-   由欧氏几何的垂线最短原理，最优拟合向量 $$\hat{y} = X\hat{\beta} = Hy$$ 正是 $$y$$ 在列空间 $$\mathcal{C}(X)$$ 上的<strong>正交投影（orthogonal projection）</strong>，而残差向量 $$e = y - \hat{y} = (I_n - H)y$$ 必与 $$\mathcal{C}(X)$$ 中的每一个列向量正交：

    $$
    X^\top (y - \hat{y}) = X^\top(y - X\hat{\beta}) = \boldsymbol{0} \quad\Longleftrightarrow\quad y - \hat{y} \perp \mathcal{C}(X).
    $$

    由此还顺带得到勾股定理（平方和分解）：$$\Vert y\Vert _2^2 = \Vert \hat{y}\Vert _2^2 + \Vert y - \hat{y}\Vert _2^2$$。

![最小二乘的几何解释与设计矩阵秩亏缺 · 图 2](fig/lecture-10-02.png){: width="1500" height="1042" loading="lazy" decoding="async" }

当列空间几何遇上<strong>秩亏缺（rank deficiency）</strong>时，会发生什么？（P13–P15）：

1.  <strong>列线性相关与系数不唯一（P13）</strong>：若 $$X$$ 的列向量并非线性无关（例如存在完全共线性 $$\boldsymbol{x}_2 = 3\boldsymbol{x}_1$$），则 $$X$$ 不是列满秩，矩阵 $$X^\top X$$ 奇异不可逆，此时最小二乘系数估计 $$\hat{\beta}$$ 不再唯一（存在无穷多组系数给出相同的 $$X\hat{\beta}$$）。
2.  <strong>投影仍唯一与编码冗余修正（P14）</strong>：即便 $$\hat{\beta}$$ 不唯一，拟合向量 $$\hat{y} = X\hat{\beta}$$ 依然是 $$y$$ 在列空间 $$\mathcal{C}(X)$$ 上的<strong>唯一</strong>正交投影——只不过同一个投影向量可以用 $$X$$ 的列向量以多种不同的线性组合表示出来。非满秩最常发生在定性变量（分类变量）被冗余编码时（例如同时放入截距列 $$\mathbf{1}$$ 与所有 $$K$$ 个类别的哑变量，导致 $$\sum_{k=1}^K D_k = \mathbf{1}$$）。常规解法是<strong>重新编码或删去 $$X$$ 中的冗余列</strong>（例如采用基准类比照，只保留 $$K-1$$ 个哑变量）。
3.  <strong>高维情形（P15）</strong>。若 $$p+1>n$$，列必线性相关，系数不唯一。若还满足 $$\operatorname{rank}(X)=n$$，列空间才覆盖整个 $$\mathbb{R}^n$$，此时每个响应向量都可被完全拟合。若行秩不足，仍可能有非零残差。

<div class="supp" markdown="1">

**直觉　12 月 23 日课上讨论的“预测唯一”，适用于什么点？**

设 $$X$$ 只有截距和两列特征，$$\boldsymbol{x}_2=3\boldsymbol{x}_1$$，且第一列特征有变化。若 $$\hat\beta$$ 是一组解，那么 $$\hat\beta+t(0,-3,1)^\top$$ 对任意 $$t$$ 都是解。二者在训练集上的拟合完全相同，因为改变量被 $$X$$ 消掉了。对新点 $$x_0=(1,x_{01},x_{02})^\top$$，两种预测的差却是

$$
t(x_{02}-3x_{01}).
$$

所以 $$(1,2,6)^\top$$ 的预测唯一，$$(1,2,7)^\top$$ 的预测可以相差任意一个 $$t$$。一般地，$$x_0^\top\hat\beta$$ 唯一当且仅当 $$x_0\perp\ker X$$，即 $$x_0\in\mathcal{C}(X^\top)$$。训练集的每一行天然满足这个条件。即使选定广义逆给出一组数值解，也不能消除数据本身无法识别的方向。

</div>

## 10.3 F 检验与模型评估

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=13) · [本讲导学](/statistics/ch10-01.html) · [速查与勘误](/statistics/ch10-08.html) · [精选作业](/statistics/ch10-09.html)</p>

<p id="L10-m2" class="stats-module" markdown="span">模块 2　·　P16–31　·　Hypothesis Testing, Confounding Paradox &amp; Adjusted R2</p>

本模块对应第 16 至 31 页（P16–P31）。在得到最小二乘估计量后，我们围绕 P4 提出的科学问题展开统计推断：先用全局 $$F$$ 检验与子集 $$F$$ 检验（Full vs. Reduced）判断回归变量整体或子集是否有效；再过渡到单参数推断及多实验室均值比较的建模思想；随后通过经典的 Advertising 广告数据揭示“简单回归显著、多元回归不显著”的混杂代偿现象；最后推导并剖析修正样本 $$R^2$$ 偏差的调整决定系数 $$R^2_{\mathrm{adj}}$$。

<h3 id="L10-16" markdown="span">P16–18　全局 $$F$$ 检验与嵌套子集 $$F$$ 检验 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW14 Q6(a) 用 Auto 数据，响应为 mpg，去掉 name 后用其余预测变量拟合。分别读整体 $$F$$ 检验、各系数的 $$t$$ 检验，并在控制其他变量后解释 year 的系数。</p>

在包含 $$p$$ 个预测变量的多元线性回归模型 $$Y_i = \beta_0 + \beta_1 X_{i1} + \dots + \beta_p X_{ip} + \varepsilon_i$$ 中，我们首先要回答：这 $$p$$ 个预测变量整体上是否对响应 $$Y$$ 有任何预测价值？（P16）

<div id="c158" class="definition" markdown="1">

<h4 markdown="span">定义　全局显著性 $$F$$ 检验（Overall $$F$$-Test，P16–P17）</h4>

检验原假设与备择假设：

$$
H_0 : \beta_1 = \beta_2 = \dots = \beta_p = 0 \qquad \text{vs.} \qquad H_1 : \text{至少存在一个 } \beta_j \neq 0 \; (1 \le j \le p).
$$

**先看清软件输出中每一行检验的对象。**

12 月 23 日沿用含截距的模型，设 $$d=p+1$$，$$\nu=n-d>0$$，$$A=(X^\top X)^{-1}$$，$$S^2=\mathrm{RSS}/\nu$$。本节默认 $$X$$ 满列秩，条件于 $$X$$ 有 $$\varepsilon\sim N(0,\sigma^2 I_n)$$。因为 $$\hat\beta=\beta+AX^\top\varepsilon$$，

$$
\hat\beta\sim N_d(\beta,\sigma^2 A),\qquad
 \nu S^2/\sigma^2\sim\chi^2_\nu,\qquad \hat\beta\ \text{与}\ S^2\ \text{独立}.
$$

所以在 $$H_0:\beta_j=b$$ 下，$$T_j=(\hat\beta_j-b)/(S\sqrt{A_{jj}})\sim t_\nu$$。读 HW14 的 `year` 那一行时，其他协变量都留在模型中。系数给出其他变量相同时、年份增加一年对应的条件平均 mpg 变化量。整体检验则同时约束所有斜率，允许截距自由变化。

记总平方和 $$\mathrm{TSS} = \sum_{i=1}^n (Y_i - \bar{Y})^2$$，残差平方和 $$\mathrm{RSS} = \sum_{i=1}^n (Y_i - \hat{Y}_i)^2$$，构造<strong>$$F$$ 统计量</strong>：

$$
F = \frac{(\mathrm{TSS} - \mathrm{RSS}) / p}{\mathrm{RSS} / (n - p - 1)}.
$$

在正态误差假设 $$\varepsilon \sim N(\boldsymbol{0}, \sigma^2 I_n)$$ 且 $$H_0$$ 成立时，该统计量精确服从自由度为 $$(p,\, n-p-1)$$ 的 $$F$$ 分布，即 $$F \sim F_{p,\, n-p-1}$$。

</div>

为什么用两个均方的比值衡量解释变量的贡献？（P17）

<div class="supp" markdown="1">

**直觉　全局 $$F$$ 统计量分子与分母的期望对比（P17）**

设线性模型为真，则无论 $$H_0$$ 是否成立，分母永远是误差方差 $$\sigma^2$$ 的无偏估计：

$$
\mathbb{E}\!\left(\frac{\mathrm{RSS}}{n - p - 1}\right) = \sigma^2.
$$

再看分子 $$\frac{\mathrm{TSS} - \mathrm{RSS}}{p}$$（即回归平方和除以自由度 $$p$$）：

-   若 $$H_0$$ 成立（所有真实斜率均为零），则 $$\mathbb{E}\!\left(\frac{\mathrm{TSS} - \mathrm{RSS}}{p}\right) = \sigma^2$$，两个均方有相同的期望。注意期望的比不等于比的期望，当 $$n-p-1=\nu>2$$ 时，$$\mathbb{E}(F)=\nu/(\nu-2)$$；
-   若 $$H_1$$ 成立（至少有一个预测变量确实影响 $$Y$$），则被模型解释的平方和 $$\mathrm{TSS} - \mathrm{RSS}$$ 不仅包含噪声方差，还额外吸收了真实信号能量，使得 $$\mathbb{E}\!\left(\frac{\mathrm{TSS} - \mathrm{RSS}}{p}\right) > \sigma^2$$，从而预期 $$F > 1$$。因此当观测到的 $$F$$ 值足够大（$$p$$-值小于显著性水平 $$\alpha$$）时，我们拒绝 $$H_0$$。

</div>

实际建模时，我们往往不仅关心“所有变量是否全为零”，更关心“在已有核心变量的条件下，最后加入的 $$q$$ 个变量是否联合有效？”这就引出了更一般的<strong>嵌套模型子集 $$F$$ 检验（Partial / Subset $$F$$-Test）</strong>（P18）：

<div id="c159" class="theorem" markdown="1">

<h4 markdown="span">结论　子集 $$F$$ 检验（Full Model vs. Reduced Model，P18）</h4>

检验最后 $$q$$ 个回归系数同时为零的原假设（$$1 \le q \le p$$）：

$$
H_0 : \beta_{p-q+1} = \dots = \beta_p = 0 \qquad \text{vs.} \qquad H_1 : \text{这 } q \text{ 个系数中至少有一个非零}.
$$

为此拟合两个嵌套模型：

1.  <strong>全模型（Full Model）</strong>：包含全部 $$p$$ 个预测变量，残差平方和记为 $$\mathrm{RSS}$$（残差自由度 $$n - p - 1$$）；
2.  <strong>约简模型（Reduced Model）</strong>：剔除最后 $$q$$ 个变量，仅使用前 $$p-q$$ 个预测变量拟合，其残差平方和记为 $$\mathrm{RSS}_0$$（由于约简模型是全模型的子空间，必有 $$\mathrm{RSS}_0 \ge \mathrm{RSS}$$）。

检验统计量为：

$$
F = \frac{(\mathrm{RSS}_0 - \mathrm{RSS}) / q}{\mathrm{RSS} / (n - p - 1)}.
$$

在正态误差与 $$H_0$$ 下，$$F \sim F_{q,\, n-p-1}$$。特别地，取 $$q = p$$ 时约简模型只剩截距项 $$\hat{y}_i \equiv \bar{y}$$，此时 $$\mathrm{RSS}_0 = \mathrm{TSS}$$，子集 $$F$$ 检验立即退化为 P16 的全局 $$F$$ 检验！

</div>

**为什么要减两个 RSS，自由度又该减谁？**

把原假设施加到完整模型上，重新估计剩余的自由参数，就得到了约简模型。设二者投影分别为 $$H_F,H_R$$，定义 $$r=\operatorname{rank}(X_F)-\operatorname{rank}(X_R)$$。原课件用 $$q$$ 表示删掉的变量数，此时 $$r=q$$。12 月 23 日投影中的 $$q$$ 个变量是保留的变量，此时 $$r=p-q$$。两种写法都可以直接数约束的个数。

因为 $$\mathcal{C}(X_R)\subseteq\mathcal{C}(X_F)$$，所以 $$H_FH_R=H_RH_F=H_R$$。于是 $$H_F-H_R$$ 和 $$I-H_F$$ 是互相正交的投影，秩分别为 $$r$$ 和 $$\nu$$。在 $$H_0$$ 下，真实均值属于约简空间，两个投影都消掉均值，故

$$
\begin{aligned}
 (\mathrm{RSS}_R-\mathrm{RSS}_F)/\sigma^2
 &=\varepsilon^\top(H_F-H_R)\varepsilon/\sigma^2\sim\chi^2_r,\\
 \mathrm{RSS}_F/\sigma^2
 &=\varepsilon^\top(I-H_F)\varepsilon/\sigma^2\sim\chi^2_\nu .
 \end{aligned}
$$

联合正态保证这两个正交方向的噪声独立。各自除以自由度再相除，就得到 $$F_{r,\nu}$$。分母始终用完整模型估计的噪声方差。

<div class="example" markdown="1">

<h4 markdown="span">例题　同一份 Advertising 数据，为什么能整体显著而报纸不显著？</h4>

200 个市场，响应为销售额，解释变量为电视、广播和报纸广告费。先比较“三项预算全放入”和“只留截距”，再比较“三项全放入”和“只留电视、广播及截距”。两次检验各说明什么？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

整体检验得到 $$F=570.3>F_{3,196;0.95}\approx 2.65$$，有证据认为至少一个斜率不为零。只删去报纸时，$$t\approx-0.18$$，$$F=t^2\approx0.03< F_{1,196;0.95}\approx3.89$$，双侧 $$p$$ 值约为 $$0.86$$。控制电视与广播后，没有充分证据表明报纸还有额外的线性解释力。这个结论并不排除报纸与销售额在简单回归里显著相关。

**为什么单个限制时恰好有 $$F=t^2$$？**

把第 $$j$$ 列 $$x_j$$ 向其余列回归，剩下 $$z=(I-H_R)x_j$$。完整模型只比约简模型多出 $$z$$ 这一个正交方向，沿该方向的拟合增量为 $$z\hat\beta_j$$。于是

$$
\hat\beta_j=\frac{z^\top Y}{z^\top z},\qquad
  \operatorname{SE}(\hat\beta_j)=\frac{S}{\sqrt{z^\top z}},\qquad
  F=\frac{\Vert z\hat\beta_j\Vert ^2}{S^2}
   =\left(\frac{\hat\beta_j}{\operatorname{SE}(\hat\beta_j)}\right)^2.
$$

平方消去了符号，故 $$F$$ 检验对应双侧 $$t$$ 检验。系数的正负仍要看回归表。

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW15 第 2 题　利用 R² 检验回归的整体显著性](/statistics/ch10-09.html#hw15q2)</p>

<h3 id="L10-19" markdown="span">P19–21　固定新点的均值区间、预测区间与训练误差</h3>

给定含截距的新点 $$x_0$$，记 $$h_0=x_0^\top A x_0$$，$$\hat y_0=x_0^\top\hat\beta$$。想知道相同广告投放下的平均销售额，还是下一个市场实际会卖多少？与 L9 一样，后者多了一份独立的市场噪声。

$$
\begin{aligned}
 \text{条件均值 } x_0^\top\beta&:\quad
 \hat y_0\ \pm\ t_{\nu;1-\alpha/2} S\sqrt{h_0},\\
 \text{独立新观测 }Y_0&:\quad
 \hat y_0\ \pm\ t_{\nu;1-\alpha/2} S\sqrt{1+h_0}.
 \end{aligned}
$$

这里 $$x_0$$ 预先固定。训练样本中的 $$Y_i$$ 参与过拟合，故 $$\operatorname{Var}(Y_i-\hat Y_i\mid X)=\sigma^2(1-h_i)$$。把这个式子对 $$i$$ 求平均，得到正确线性模型下 $$\mathbb{E}(\mathrm{RSS}/n\mid X)=\sigma^2(1-d/n)$$。训练误差连噪声方差都可能低估，用它评价新市场会偏乐观。

<h3 id="L10-x2" markdown="span">课堂新增　系数的联合置信椭球与 Scheffé 同时区间</h3>

<p class="review slate" markdown="span"><strong>课堂范围</strong> 12 月 23 日老师简述了如何从卡方分布构造系数的联合置信域。课堂投影还列出了 Scheffé 公式，下面补上从椭球到区间的推导。</p>

假设看过回归表之后，才决定比较哪两个渠道。分别给每个渠道做一次 $$95\%$$ 区间，不能保证挑出的比较也有 $$95\%$$ 覆盖率。一个直接办法是先构造整组系数的联合置信域。

**第一步，把多维正态标准化。**

设 $$B=X^\top X$$，由于 $$\operatorname{Cov}(\hat\beta)=\sigma^2B^{-1}$$，$$B^{1/2}(\hat\beta-\beta)/\sigma$$ 的 $$d$$ 个分量是独立标准正态变量。平方和为 $$\chi^2_d$$，再利用独立的 $$S^2$$，有

$$
\frac{(\hat\beta-\beta)^\top B(\hat\beta-\beta)}{dS^2}\sim F_{d,\nu}.
$$

对候选参数 $$b$$ 保留所有不被拒绝的值，便得到置信水平为 $$1-\alpha$$ 的椭球

$$
\mathcal E=\{b:(b-\hat\beta)^\top B(b-\hat\beta)
                 \le d S^2 F_{d,\nu;1-\alpha}\}.
$$

若 $$Bv_j=\lambda_j v_j$$ 且 $$\Vert v_j\Vert =1$$，沿 $$v_j$$ 的半轴长为 $$S\sqrt{dF_{d,\nu;1-\alpha}/\lambda_j}$$。共线性会让某个特征值很小，椭球在对应方向上被拉长。

**第二步，沿任意方向读出区间。**

当 $$\beta\in\mathcal E$$ 时，对所有 $$c$$ 同时有

$$
\vert c^\top(\hat\beta-\beta)\vert
 \le \Vert B^{-1/2}c\Vert \,\Vert B^{1/2}(\hat\beta-\beta)\Vert
 \le S\sqrt{d F_{d,\nu;1-\alpha}}\sqrt{c^\top A c}.
$$

两边分别取正负就是 Scheffé 同时区间。令 $$c=x_0$$ 能覆盖整族条件均值。对未来的随机观测，椭球没有控制新噪声，这个结论不能直接套用。

<div class="supp" markdown="1">

**直觉　Advertising 中，区间为什么越来越宽？**

含截距一共 $$d=4$$ 个系数，$$\nu=196$$。在 $$95\%$$ 水平下，预先指定一个方向的乘数约为 $$1.97$$。若只关心预先列好的四个方向，Bonferroni 使用 $$t_{196;1-0.05/8}\approx2.52$$。若要允许看完数据后任选一个线性组合，Scheffé 的乘数为 $$\sqrt{4F_{4,196;0.95}}\approx3.11$$。比较时，三个乘数都乘同一个 $$S\sqrt{c^\top A c}$$。

</div>

<h3 id="L10-22" markdown="span">P22–24　参数统计推断与多实验室均值比较的 $$F$$ 检验 <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 多实验室案例没有在这两次课上逐步推演。单系数与联合检验已经讲过，均值比较也可对照 L8 的单因素方差分析复习。</p>

P22 提出了单参数与分组推断的经典问题：例如在跑步成绩研究中，“鞋码（shoe size）与跑步时间（run time）之间是否真的存在关联？”、“身高、体重与鞋码联合起来是否提供了关于跑步时间的信息？”

这对应单个回归系数的<strong>$$t$$ 检验</strong>（在给定其他所有变量的条件下，检验 $$H_0 : \beta_j = 0$$）：

$$
t_j = \frac{\hat{\beta}_j}{\operatorname{SE}(\hat{\beta}_j)}, \qquad \text{其中 } \operatorname{SE}(\hat{\beta}_j) = \sqrt{\hat{\sigma}^2 \big[(X^\top X)^{-1}\big]_{jj}}.
$$

在正态误差与 $$H_0:\beta_j=0$$ 下，$$t_j \sim t_{n-p-1}$$；且它恰好等价于 $$q=1$$ 时的子集 $$F$$ 检验，满足 $$F = t_j^2 \sim F_{1,\, n-p-1}$$。

随后 P23–P24 展示了 $$F$$ 检验在多组比较中的经典应用（取自 John Rice 教材的多实验室测量对比案例）：

<div class="example" markdown="1">

<h4 markdown="span">例题　多实验室测量均值的差异显著性检验（P23–P24）</h4>

考虑来自多个不同实验室（laboratories）的测量数据，每个实验室内部进行了 $$10$$ 次独立重复测量。设每个实验室对应一个未知的总体均值水平，同一实验室内各次测量相对该均值的偏离（deviations）是相互独立、服从正态分布的随机变量。我们需要检验：各实验室之间的均值差异究竟具有统计显著性，还是完全由随机抽样误差导致？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

这一多实验室均值比较问题（即单因素方差分析 ANOVA）可以无缝嵌入多元线性回归的 $$F$$ 检验框架中：

1.  <strong>建立显式统计模型</strong>：设有 $$K$$ 个实验室，记第 $$k$$ 个实验室的第 $$m$$ 次观测为 $$Y_{km}$$（$$k=1,\dots,K$$，$$m=1,\dots,10$$），模型为

    $$
    Y_{km} = \mu_k + \varepsilon_{km}, \qquad \varepsilon_{km} \overset{\mathrm{i.i.d.}}{\sim} N(0, \sigma^2).
    $$

    若引入 $$K-1$$ 个示性哑变量（dummy variables）$$D_{i2}, \dots, D_{iK}$$（第 $$k$$ 个实验室取 $$D_{ik}=1$$，其余取 $$0$$，以第 $$1$$ 个实验室为基准），该模型即等价于回归模型

    $$
    Y_i = \beta_0 + \beta_2 D_{i2} + \dots + \beta_K D_{iK} + \varepsilon_i,
    $$

    其中 $$\beta_0 = \mu_1$$，且 $$\beta_k = \mu_k - \mu_1$$（$$k = 2, \dots, K$$）。

2.  <strong>用 $$F$$ 检验验证均值相等性</strong>：检验“所有实验室的未知总体均值是否全部相等”，即检验

    $$
    H_0 : \mu_1 = \mu_2 = \dots = \mu_K \quad\Longleftrightarrow\quad H_0 : \beta_2 = \dots = \beta_K = 0.
    $$

    在约简模型下（$$H_0$$ 成立，所有数据共用同一个总均值 $$\mu$$），残差平方和 $$\mathrm{RSS}_0 = \mathrm{TSS}$$；在全模型下，残差平方和即组内平方和 $$\mathrm{RSS}$$。利用 P16–P18 的 $$F$$ 统计量（自由度为 $$K-1$$ 与 $$10K - K = 9K$$）：

    $$
    F = \frac{(\mathrm{TSS} - \mathrm{RSS}) / (K - 1)}{\mathrm{RSS} / (n - K)} \sim F_{K-1,\, n-K} \quad (n = 10K).
    $$

    若 $$F$$ 值显著大于 $$1$$（拒绝 $$H_0$$），则说明不同实验室之间的测量均值差异并非单纯由偶然波动造成，而具有统计学显著性。

</details>

<h3 id="L10-25" markdown="span">P25–29　Advertising 案例：简单回归 vs. 多元回归的混杂悖论</h3>

比起对每个预测变量分别拟合一元线性回归，更好的做法是在同一个模型中为每个变量分配各自独立的斜率系数（P25）。下面这个来自 <em>ISLR</em> 的 Advertising 广告案例（P25–P29）非常经典，深刻揭示了忽略其他变量时简单回归系数为何会给出完全误导性的结论！

<div class="example" markdown="1">

<h4 markdown="span">例题　Advertising 数据集：报纸广告到底有没有提高销量？（P25–P28）</h4>

研究电视（`TV`）、广播（`radio`）与报纸（`newspaper`）三种广告投入（单位：千美元）对产品销量（`sales`）的影响。建立多元线性回归模型：

$$
Y = \beta_0 + \beta_1\,\mathrm{TV} + \beta_2\,\mathrm{radio} + \beta_3\,\mathrm{newspaper} + \varepsilon.
$$

该数据集上的<strong>多元线性回归</strong>与仅包含报纸广告的<strong>简单线性回归</strong>拟合结果（P26），以及四个变量之间的样本相关系数矩阵（P28）汇总如下：

| 模型 | 变量 | Coefficient | Std. error | $$t$$-statistic | $$p$$-value |
| :--- | :--- | :--- | :--- | :--- | :--- |
| <strong>多元回归</strong> | Intercept | $$2.939$$ | $$0.3119$$ | $$9.42$$ | $$< 0.0001$$ |
|  | TV | $$0.046$$ | $$0.0014$$ | $$32.81$$ | $$< 0.0001$$ |
|  | Radio | $$0.189$$ | $$0.0086$$ | $$21.89$$ | $$< 0.0001$$ |
|  | newspaper | $$-0.001$$ | $$0.0059$$ | $$-0.18$$ | $$0.8599$$ |
| <strong>简单回归</strong> | Intercept | $$12.351$$ | $$0.621$$ | $$19.88$$ | $$< 0.0001$$ |
|  | newspaper | $$0.055$$ | $$0.017$$ | $$3.30$$ | $$0.00115$$ |

| 相关系数矩阵（P28） | `TV` | `radio` | `newspaper` | `sales` |
| :--- | :--- | :--- | :--- | :--- |
| `TV` | $$1.0000$$ | $$0.0548$$ | $$0.0567$$ | $$0.7822$$ |
| `radio` |  | $$1.0000$$ | $$0.3541$$ | $$0.5762$$ |
| `newspaper` |  |  | $$1.0000$$ | $$0.2283$$ |
| `sales` |  |  |  | $$1.0000$$ |

请解释：为什么简单线性回归显示 `newspaper` 对 `sales` 有显著的正向关联（$$\hat{\beta}_1 = 0.055$$，$$p\approx0.00115$$，原课件此处有误，见附录），而多元线性回归中 `newspaper` 的系数几乎为零且完全不显著（$$\hat{\beta}_3 = -0.001$$，$$p = 0.8599$$）？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**1. 系数的统计学含义差异（P27）：**

-   <strong>简单回归</strong>。报纸预算每高 $$1{,}000$$ 美元，拟合销量约高 $$55$$ 件。
-   <strong>多元回归</strong>。电视和广播预算相同时，报纸预算每高 $$1{,}000$$ 美元，拟合销量约低 $$1$$ 件。

**2. 用遗漏变量解释两个系数的差异（P28–P29）：**

观察 P28 的相关系数矩阵，`radio` 与 `newspaper` 之间存在明显的正相关（$$r = 0.3541 \approx 0.35$$）：在那些花更多钱投广播广告的市场里，公司往往也顺带投了更多报纸广告。 多元回归中，广播预算的偏斜率为 $$0.189$$。简单回归遗漏了广播，报纸预算就会部分反映与广播预算共同变化的那部分销量差异。将多元拟合式与报纸预算取样本协方差，再除以报纸预算的样本方差，即可看清这一点。令 $$N,R,T$$ 分别表示报纸、广播和电视支出，记 $$S_{NR}=\sum_i(N_i-\bar N)(R_i-\bar R)$$，其余同理。由多元回归残差与 $$N$$ 正交，

$$
\hat\beta_{N,\mathrm{simple}}
 =\hat\beta_N+\hat\beta_R\,\frac{S_{NR}}{S_{NN}}
              +\hat\beta_T\,\frac{S_{NT}}{S_{NN}}.
$$

右边后两项包含了报纸与其他预算共同变动的部分。这解释了为什么两个系数可以相差很大。仅凭这两张回归表还不能确定改变某项预算会造成多大的销量变化。

</details>

<h3 id="L10-30" markdown="span">P30–31　决定系数 $$R^2$$ 的偏差与调整决定系数（Adjusted $$R^2$$）</h3>

在随机设计下，若条件均值为线性函数、误差同方差，样本决定系数 $$R^2 = 1 - \frac{\mathrm{RSS}}{\mathrm{TSS}}$$ 本质上是对<strong>总体 $$R^2$$（population $$R^2$$）</strong>的代入估计（plug-in estimator，P30）：

$$
R^2_{\mathrm{pop}} = 1 - \frac{\operatorname{Var}(Y \mid X)}{\operatorname{Var}(Y)}.
$$

只要在相同样本上用 OLS 再加一列，最小化的范围就更大，$$\mathrm{RSS}$$ 不会增加，故训练 $$R^2$$ 不会降低。甚至在所有真实斜率为零、含截距且误差正态时，回归平方和与残差平方和除以 $$\sigma^2$$ 分别为独立的 $$\chi^2_p$$ 和 $$\chi^2_{n-p-1}$$，从而 $$\mathbb{E}(R^2)=p/(n-1)$$。完全没有线性信号，样本也能拟合一部分噪声。

为了校正自由度损失，我们将分子分母分别替换为各自的无偏方差估计 $$\hat{\sigma}^2 = \frac{\mathrm{RSS}}{n-p-1}$$ 与 $$s_Y^2 = \frac{\mathrm{TSS}}{n-1}$$，从而定义<strong>调整决定系数（Adjusted $$R^2$$）</strong>（P31）：

<div id="c160" class="definition" markdown="1">

<h4 markdown="span">定义　调整决定系数（Adjusted $$R^2$$，P31）</h4>

当 $$n - p - 1 > 0$$ 时，总体 $$R^2$$ 的近似无偏估计为：

$$
R^2_{\mathrm{adj}} = 1 - \frac{\mathrm{RSS} / (n - p - 1)}{\mathrm{TSS} / (n - 1)} = 1 - (1 - R^2)\frac{n - 1}{n - p - 1}.
$$

</div>

<div id="c161" class="theorem" markdown="1">

<h4 markdown="span">结论　调整 $$R^2$$ 的三大核心性质</h4>

假设 $$n - p - 1 > 0$$ 且 $$p \ge 1$$，则 $$R^2_{\mathrm{adj}}$$ 恒满足：

1.  <strong>永不超过未调整 $$R^2$$</strong>：因为 $$1 - R^2 \ge 0$$ 且 $$\frac{n-1}{n-p-1} \ge 1$$，故 $$R^2_{\mathrm{adj}} \le R^2 \le 1$$；

2.  <strong>可以取负值</strong>：当模型解释力极弱时，$$R^2_{\mathrm{adj}}$$ 可以小于 $$0$$。精确等价条件为：

    $$
    R^2_{\mathrm{adj}} < 0 \iff \frac{\mathrm{RSS}}{n - p - 1} > \frac{\mathrm{TSS}}{n - 1} \iff \text{全局检验 } F < 1;
    $$

3.  <strong>模型选择惩罚机制</strong>：向模型中新增一个预测变量会使 $$R^2$$ 略微上升，但同时也会使 $$n-p-1$$ 减小（惩罚因子 $$\frac{n-1}{n-p-1}$$ 增大）。只有当新变量使 $$\mathrm{RSS}$$ 下降的幅度足以压过自由度减少 $$1$$ 的代价时（精确等价于新变量的 $$\vert t\vert > 1$$），$$R^2_{\mathrm{adj}}$$ 才会提高。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

验证第 2 条的等价条件 $$R^2_{\mathrm{adj}} < 0 \iff F < 1$$：由 $$R^2_{\mathrm{adj}} = 1 - \frac{\mathrm{RSS}/(n-p-1)}{\mathrm{TSS}/(n-1)}$$ 可知，

$$
R^2_{\mathrm{adj}} < 0 \iff (n-1)\mathrm{RSS} > (n-p-1)\mathrm{TSS}.
$$

将左端展开并移项整理：

$$
p\,\mathrm{RSS} > (n-p-1)(\mathrm{TSS} - \mathrm{RSS}) \iff \frac{(\mathrm{TSS} - \mathrm{RSS})/p}{\mathrm{RSS}/(n-p-1)} < 1 \iff F < 1.
$$

这把描述拟合优度的 $$R^2_{\mathrm{adj}}$$ 与描述整体显著性的全局 $$F$$ 统计量完美地统一起来了！

**把选择变量和检验变量分开。**

课堂广告模型的 $$R^2\approx0.8972$$，代入 $$1-(1-R^2)199/196$$ 得 $$R^2_{\rm adj}\approx0.8956$$。若比较两个嵌套模型，调整后的 $$R^2$$ 上升等价于新增变量的部分 $$F>1$$，因为此时完整模型的残差均方更小。显著性检验却要求超过相应分位数。即使两项标准都通过，也还没有直接测过模型在新数据上的误差。

</details>

<h3 id="L10-x3" markdown="span">课堂新增　训练、验证、测试与偏差方差分解</h3>

12 月 23 日课上从 Advertising 中抽出 30 个市场，只用 TV 预算预测销售额，依次拟合一至六次多项式。同一批数据上，高次模型总能把新系数设为零，退回到低次模型，所以训练 MSE 单调不增。若 30 个 TV 取值两两不同，甚至存在一个次数至多为 29 的多项式把 30 个点全部穿过。这样的插值能否预测第 31 个市场？

**先约定每批数据的用途。**

训练集用来拟合系数，验证集用来选择次数或惩罚强度，测试集留到选择结束后做一次独立评价。若反复按测试表现改模型，这批数据已起到验证集的作用。老师还谈到用外部数据检验模型。例如在其他地区收集新市场，能进一步检查地区变化时模型是否仍然适用。

**为什么次数升高后，验证误差可能反弹？**

固定 $$x_0$$，设新市场的销售额为 $$Y_0=f(x_0)+\varepsilon_0$$，噪声均值为零、方差为 $$\sigma^2$$，且独立于训练样本 $$D$$。训练集换一批，拟合值 $$\hat f_D(x_0)$$ 也会变。加减 $$\bar f(x_0)=\mathbb{E}_D\hat f_D(x_0)$$ 并展开平方，交叉项取期望后都为零，得到

$$
\mathbb{E}_{D,\varepsilon_0}\!\left[(Y_0-\hat f_D(x_0))^2\right]
 =\underbrace{\sigma^2}_{\text{新市场的噪声}}+
 \underbrace{[f(x_0)-\bar f(x_0)]^2}_{\text{偏差平方}}+
 \underbrace{\operatorname{Var}_D(\hat f_D(x_0))}_{\text{估计方差}}.
$$

用直线逼近弯曲的真实关系，可能每次都在同一段低估销售额。加二次项可以纠正这种系统偏差。次数继续升高，少量样本的变化就可能大幅改变曲线。课上那次演示中，五折验证误差在二次附近较低，之后回升。最优次数取决于数据，曲线也不一定呈标准的 U 形。

<p class="review slate" markdown="span"><strong>没多讲</strong> 12 月 23 日还简短提到 AIC 与 Mallows $$C_p$$，老师说可能不考。它们都对复杂度施加惩罚。高斯回归中，忽略各候选模型共有的常数，前者可写为 $$n\log(\mathrm{RSS}/n)+2d$$，后者常写为 $$\mathrm{RSS}/\hat\sigma^2_{\rm full}-n+2d$$。这里 $$d$$ 含截距，$$C_p$$ 对不同候选模型使用同一个完整模型的方差估计。</p>

<h3 id="L10-x4" markdown="span">课堂新增　交叉验证与留一法的快捷公式</h3>

**每个市场都当一次没见过的数据。**

将可用于选模型的数据划分为 $$K$$ 个互不重叠的折 $$I_1,\ldots,I_K$$，常取 $$K=5$$ 或 $$10$$。每次留下 $$I_k$$，在其余数据上重新拟合，记为 $$\hat f^{(-k)}$$。对同一组划分比较不同次数，计算

$$
\mathrm{CV}_K=\frac1n\sum_{k=1}^{K}\sum_{i\in I_k}
 \big[y_i-\hat f^{(-k)}(x_i)\big]^2
 =\sum_{k=1}^K\frac{\vert I_k\vert}{n}\,\operatorname{MSE}_k .
$$

30 个市场做等大五折时，每轮 24 个训练、6 个验证。汇总 30 个样本各自的验证误差，并观察各折误差的波动。划分不等大时按折大小加权。在每轮训练数据内部完成标准化、变量筛选等操作，避免验证观测提前参与拟合。选定次数后用全部开发数据重拟合，再用预留测试集评价。

**当 $$K=n$$，为什么一次回归就够？**

对于固定设计列的 OLS，设删掉第 $$i$$ 行后仍满列秩，第 $$i$$ 行写成 $$x_i^\top$$，$$h_i=x_i^\top A x_i<1$$。删点后系数为 $$\hat\beta_{(i)}$$，定义留一预测误差 $$d_i=y_i-x_i^\top\hat\beta_{(i)}$$。两次拟合的正规方程分别为

$$
X^\top X\hat\beta=X^\top y,\qquad
 (X^\top X-x_ix_i^\top)\hat\beta_{(i)}=X^\top y-x_i y_i .
$$

相减得 $$X^\top X(\hat\beta-\hat\beta_{(i)})=x_i d_i$$。左乘 $$x_i^\top A$$，便有 $$d_i-e_i=h_i d_i$$。所以

$$
\boxed{\displaystyle d_i=\frac{e_i}{1-h_i},\qquad
 \mathrm{CV}_{n}=\frac1n\sum_{i=1}^n
 \left(\frac{e_i}{1-h_i}\right)^2.}
$$

例如 $$e_i=0.2$$ 而 $$h_i=0.95$$，留一预测误差就是 $$4$$。训练残差很小，可能是该点把拟合线拉向了自己。若 $$h_i=1$$，删掉该点后矩阵降秩，不能套用这个公式。

## 10.4 非线性、自相关与异方差

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=22) · [本讲导学](/statistics/ch10-01.html) · [速查与勘误](/statistics/ch10-08.html) · [精选作业](/statistics/ch10-09.html)</p>

<p id="L10-m3" class="stats-module" markdown="span">模块 3　·　P32–47　·　Potential Problems with Linear Models I: Non-linearity, Correlation &amp; Heteroscedasticity</p>

本模块对应第 32 至 47 页（P32–P47），素材源自 James, Witten, Hastie, and Tibshirani (2014)《<em>An Introduction to Statistical Learning</em>》（ISLR）。当我们拟合好一个线性回归模型后，绝不能盲目相信输出的 $$p$$-值与置信区间，而必须用诊断工具检验模型假设是否被破坏。P32 列出了线性模型在实战中最常见的六大潜在问题：

1.  <strong>响应与预测变量之间的非线性关系</strong>（Non-linearity）；
2.  <strong>误差项相关性</strong>（Correlation of error terms）；
3.  <strong>误差项非常数方差 / 异方差</strong>（Non-constant variance / Heteroscedasticity）；
4.  <strong>离群点</strong>（Outliers）；
5.  <strong>高杠杆点</strong>（High-leverage points）；
6.  <strong>共线性</strong>（Collinearity）。

如 P32 所言：<em>In practice, identifying and overcoming these problems is as much an art as a science.</em> 本模块精讲前三大问题，后三大问题将在 Module 4 与 Module 5 逐一攻克。

<h3 id="L10-33" markdown="span">P33–38　问题一：非线性（Non-linearity）与 Auto 数据集诊断 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW14 Q6(b) 结合残差与拟合值图、正态 Q–Q 图、尺度位置图和残差与杠杆图，分别检查非线性、尾部偏离、异方差及强影响点。</p>

线性回归假设预测变量与响应之间存在线性加性关系。如果真实数据生成机制远非直线，那么不仅预测会严重失真，而且所有关于斜率与显著性的推断都会得出错误结论（P33）。

<div id="c162" class="definition" markdown="1">

<h4 markdown="span">定义　非线性诊断的图形利器：残差图（Residual Plots，P33–P34）</h4>

记第 $$i$$ 个观测的残差为 $$e_i = y_i - \hat{y}_i$$：

-   <strong>一元线性回归</strong>：直接绘制残差 $$e_i$$ 对单一预测变量 $$x_i$$ 的散点图；
-   <strong>多元线性回归</strong>：由于自变量多于一个，无法在二维平面上同时画出所有 $$x_{ij}$$，因此绘制<strong>残差 $$e_i$$ 对拟合值 $$\hat{y}_i$$</strong> 的散点图（P34）。

<strong>判别准则</strong>：理想情况下，残差图应当在零水平线上下呈无规律的随机散点云，<strong>不应呈现任何可辨识的趋势或曲线形态</strong>。一旦出现明显的 U 形、倒 U 形或周期性波动，就说明模型的线性假设存在缺失。

</div>

<div class="example" markdown="1">

<h4 markdown="span">例题　Auto 数据集：`mpg` 与 `horsepower` 的非线性诊断（P35–P38）</h4>

研究汽车每加仑行驶英里数（`mpg`）与发动机马力（`horsepower`）之间的关系，分别拟合以下两个线性回归模型（P35）：

-   <strong>模型 1（一次线性拟合）</strong>：$$\mathrm{mpg} = \beta_0 + \beta_1 \times \mathrm{horsepower} + \varepsilon$$；
-   <strong>模型 2（加入二次项拟合）</strong>：$$\mathrm{mpg} = \beta_0 + \beta_1 \times \mathrm{horsepower} + \beta_2 \times \mathrm{horsepower}^2 + \varepsilon$$。

对比两个模型的残差图，诊断模型设定是否合理，并给出处理非线性的通用策略。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

下图复现了 P36 中对 Auto 数据集拟合上述两个模型的残差诊断对比（红色实线为残差散点的局部平滑拟合曲线，用于辅助识别趋势）：

![问题一：非线性（Non-linearity）与 Auto 数据集诊断 · 图 3](fig/lecture-10-03.png){: width="1500" height="613" loading="lazy" decoding="async" }

-   <strong>图解诊断（P37）</strong>：左图一次线性回归的残差展现出极为清晰的 <strong>U 形曲线趋势</strong>（两端高、中间低），这是数据存在强烈非线性关系的明确信号；右图在模型中加入 $$\mathrm{horsepower}^2$$ 后，残差几乎围绕零轴随机均匀散落，趋势基本消失，说明二次项显著改善了模型对数据的拟合。
-   <strong>解决思路（P38）</strong>：一旦残差图暴露非线性关联，最直接的修补方法是在线性回归模型中引入预测变量的<strong>非线性变换（non-linear transformations）</strong>，例如 $$\log X$$、$$\sqrt{X}$$ 或 $$X^2$$（记住：只要新特征进入模型的方式关于参数 $$\beta$$ 仍是线性的，它依然属于线性模型！）。

</details>

<div class="supp" markdown="1">

**直觉　12 月 23 日的 Auto 示例，读残差图要分两遍**

课上先用 horsepower 线性拟合 mpg，$$R^2$$ 约为 $$0.6059$$，再加 horsepower 的平方项，升至约 $$0.6876$$。只看这个变化还不够，因为多放一列本来就不会降低训练 $$R^2$$。先沿横轴追踪残差的局部平均值，原来成弧形的趋势若贴近零线，说明二次项改善了均值模型。再看各段残差围绕各自中心的散布。若中心已平而宽度还在变化，就要单独处理异方差。两种问题可以同时出现。

</div>

<h3 id="L10-39" markdown="span">P39–42　问题二：误差项自相关（Correlation of Error Terms）</h3>

在经典线性模型中，不同观测的误差条件不相关，即 $$\operatorname{Cov}(\varepsilon_i,\varepsilon_j\mid X)=0$$（$$i\ne j$$）。不相关一般只排除线性关联。在联合正态假设下，它才足以推出独立。还要区分误差与残差，原始误差即使相互独立，拟合后得到的残差也会受同一组正规方程约束（P39）。

然而这一假设在两类常见数据结构中极易被打破（P40–P41）：

1.  <strong>纵向与时间序列数据（Time Series / Longitudinal Data）</strong>：同一主体在不同时间点上的连续观测往往存在正相关（相邻误差相关系数 $$\rho > 0$$）。在残差随时间排序的折线图（P40）中，随着 $$\rho$$ 从 $$0.0$$ 增大到 $$0.5$$ 再到 $$0.9$$，相邻残差出现明显的“同号连续成串”（tracking）现象；
2.  <strong>聚类或分组数据（Clustered Data，P41）</strong>：即使不是时间序列，只要观测个体之间存在共享背景，也会打破独立性。例如研究“体重预测血压”时，如果样本中包含同一家庭成员、相同饮食习惯或暴露于相同环境因素的个体，同组误差就会呈正相关。

下面用矢量图复现 P40 中三组不同相邻误差相关系数 $$\rho \in \{0.0, 0.5, 0.9\}$$ 的时间序列残差模式：

![问题二：误差项自相关（Correlation of Error Terms） · 图 4](fig/lecture-10-04.png){: width="1500" height="698" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　为什么误差正相关比想象中更危险？（P42）**

在 $$\mathbb{E}(\varepsilon\mid X)=0$$ 下，当误差项满足 $$\operatorname{Cov}(\varepsilon\mid X) = \Sigma \neq \sigma^2 I_n$$ 时，最小二乘估计量 $$\hat{\beta} = (X^\top X)^{-1}X^\top Y$$ 依然是<strong>无偏的</strong>（$$\mathbb{E}(\hat{\beta}) = \beta$$），但它的真实协方差矩阵不再是 $$\sigma^2(X^\top X)^{-1}$$，而是

$$
\operatorname{Cov}(\hat{\beta}) = (X^\top X)^{-1} X^\top \Sigma X (X^\top X)^{-1}.
$$

用 $$a^\top Y$$ 估计某个目标时，真实方差还包含 $$2\sum_{i<j}a_ia_j\Sigma_{ij}$$。对平均数，各个权重同号，忽略正相关就会漏掉正的交叉项。但对回归斜率，权重可能异号，所以不能断言每个系数的常规标准误都偏小。

</div>

**同一个人测十次，能当作十个人吗？**

12 月 23 日讨论了重复测量和组内相关。设有 $$G$$ 个独立的组，每组 $$m$$ 次观测，误差为 $$\varepsilon_{gi}=u_g+v_{gi}$$，共享的 $$u_g$$ 和各自的 $$v_{gi}$$ 相互独立，方差分别为 $$\tau^2,\omega^2$$。记 $$\sigma^2=\tau^2+\omega^2$$，$$\rho=\tau^2/\sigma^2$$。把每个组的共享项单独提出，就能看出

$$
\operatorname{Var}(\bar\varepsilon)=\frac{\tau^2}{G}+\frac{\omega^2}{Gm}
   =\frac{\sigma^2}{Gm}[1+(m-1)\rho].
$$

例如每组测 $$10$$ 次且 $$\rho=0.5$$，均值的方差是独立计算值的 $$5.5$$ 倍。若目标是预测一个新的人，交叉验证也应按人分组，同一个人的记录放在同一折。否则训练时已见过此人的其他记录，会高估对新人的预测能力。

相关结构可信时可用广义最小二乘（GLS）。若有许多相互独立的组，则可保留 OLS 系数，使用聚类稳健协方差。记 $$X_g$$ 为组内设计矩阵，$$e_g$$ 为该组残差向量，$$A=(X^\top X)^{-1}$$，未作小样本修正的估计为 $$\widehat V_{\rm cl}=A\big(\sum_g X_g^\top e_ge_g^\top X_g\big)A$$。这里保留了同组残差的交叉乘积，下一节只用对角元的公式不能直接解决组内相关。

<h3 id="L10-43" markdown="span">P43–47　问题三：异方差（Heteroscedasticity）、变换与加权最小二乘 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>诊断图判读</strong> 残差散布呈扇形，说明误差方差随拟合值变化。</p>

线性模型的第三项核心假设是误差项具有<strong>常数方差（同方差，homoscedasticity）</strong>：$$\operatorname{Var}(\varepsilon_i) = \sigma^2$$。前面基于单一方差参数的常规 OLS 推断依赖于这一条（P43）。然而在现实数据中，误差方差往往并非恒定——最典型的情况是误差的波动幅度随着响应值 $$Y$$ 的增大而增大（例如高收入群体的消费波动远大于低收入群体）。这种现象称为<strong>异方差（heteroscedasticity）</strong>（P43–P44）。

在残差图中，异方差最典型的视觉特征是呈现<strong>“喇叭口 / 漏斗形”（funnel shape）</strong>（P44–P45）。下图复现了 P45 对原始响应 $$Y$$ 与对数变换 $$\log(Y)$$ 拟合后的残差图对比（蓝色包络线勾勒出残差离散度的变化趋势）：

![问题三：异方差（Heteroscedasticity）、变换与加权最小二乘 · 图 5](fig/lecture-10-05.png){: width="1500" height="620" loading="lazy" decoding="async" }

针对异方差问题，课件 P46–P47 介绍了两种经典的应对策略：

<div id="c163" class="theorem" markdown="1">

<h4 markdown="span">结论　异方差的两大核心对策：凹变换与加权最小二乘（P46–P47）</h4>

1.  <strong>策略一：对响应变量 $$Y$$ 做凹函数变换（P46）</strong>。使用诸如 $$\log Y$$ 或 $$\sqrt{Y}$$ 的严格凹函数变换响应变量。由于凹函数的导数单调递减，它会对数值较大的响应产生更强烈的压缩（shrinkage），从而拉平原本随均值增大的方差（右图所示）。

2.  <strong>策略二：加权最小二乘（Weighted Least Squares, WLS，P47）</strong>。若我们事先对每个观测的方差结构有明确了解，例如第 $$i$$ 条观测本身是 $$n_i$$ 个方差均为 $$\sigma^2$$ 的不相关原始观测之平均值，则第 $$i$$ 条观测的误差方差为

    $$
    \sigma_i^2 = \operatorname{Var}(\varepsilon_i) = \frac{\sigma^2}{n_i}.
    $$

    此时最自然的高斯–马尔可夫最优解法是采用<strong>加权最小二乘（WLS）</strong>，取权重与方差成反比，即 $$w_i = n_i \propto \frac{1}{\sigma_i^2}$$，极小化加权残差平方和：

    $$
    \hat{\beta}_{\mathrm{WLS}} = \operatorname*{arg\,min}_\beta \sum_{i=1}^n w_i (y_i - x_i^\top \beta)^2 = (X^\top W X)^{-1} X^\top W y,
    $$

    其中 $$W = \operatorname{diag}(w_1, \dots, w_n)$$。

</div>

<div class="supp" markdown="1">

**直觉　为什么凹变换与 WLS 的权重 $$w_i \propto 1/\sigma_i^2$$ 能稳住方差？**

-   <strong>Delta 方法解释凹变换</strong>：若 $$\operatorname{Var}(Y_i) \approx c\,\mu_i^2$$（标准差与均值成正比，常见于比例或金额数据），由一阶泰勒展开，对 $$g(Y_i) = \log Y_i$$ 有 $$\operatorname{Var}(\log Y_i) \approx [g'(\mu_i)]^2 \operatorname{Var}(Y_i) = \frac{1}{\mu_i^2}\cdot c\,\mu_i^2 = c$$（方差化为常数！）；若 $$\operatorname{Var}(Y_i) \approx c\,\mu_i$$（如泊松型计数数据），取 $$g(Y_i) = \sqrt{Y_i}$$ 便有 $$\operatorname{Var}(\sqrt{Y_i}) \approx \big(\frac{1}{2\sqrt{\mu_i}}\big)^2 c\,\mu_i = \frac{c}{4}$$（同样实现方差稳定化）。
-   <strong>WLS 的本质就是白化（Whitening）</strong>：把原始方程 $$y_i = x_i^\top \beta + \varepsilon_i$$ 两边同时乘以 $$\sqrt{w_i} = \sqrt{n_i}$$，得到新模型 $$\tilde{y}_i = \tilde{x}_i^\top \beta + \tilde{\varepsilon}_i$$。此时新误差 $$\tilde{\varepsilon}_i = \sqrt{n_i}\,\varepsilon_i$$ 的方差恰为 $$\operatorname{Var}(\tilde{\varepsilon}_i) = n_i \cdot \frac{\sigma^2}{n_i} = \sigma^2$$！换言之，WLS 就是先通过尺度缩放把异方差变回同方差，再套用普通最小二乘，因此 $$\hat{\beta}_{\mathrm{WLS}}$$ 在异方差模型中重新达到最小方差线性无偏估计（BLUE）。

</div>

**回到矩阵写法。**

将权重放入 $$W=\operatorname{diag}(w_1,\ldots,w_n)$$。若 $$\operatorname{Cov}(\varepsilon\mid X)=\sigma^2 W^{-1}$$，对加权残差平方和求导，令 $$X^\top W(Y-X\hat\beta_W)=0$$，有

$$
\hat\beta_W=(X^\top WX)^{-1}X^\top WY,\qquad
 \operatorname{Cov}(\hat\beta_W\mid X)=\sigma^2(X^\top WX)^{-1}.
$$

方差大一倍的点，权重减半。若方差与正的均值近似成正比，可考虑平方根变换。变换响应会改变模型要解释的量，须在变换后的尺度上重新解释系数。课堂投影还列出了 Breusch–Pagan 和 White 检验，用于检查误差方差是否随解释变量系统变化。

<h3 id="L10-x5" markdown="span">课堂新增　异方差稳健标准误（Robust SE）</h3>

**保持原来的 OLS 拟合，能否重新估计它的精度？**

12 月 23 日课上给出了下面的矩阵公式。固定 $$X$$，要求条件均值模型正确、观测间独立，允许第 $$i$$ 个误差的方差为 $$\sigma_i^2$$。由 $$\hat\beta-\beta=A\sum_i x_i\varepsilon_i$$，有

$$
\operatorname{Cov}(\hat\beta\mid X)=A\left(\sum_i \sigma_i^2 x_ix_i^\top\right)A.
$$

把每个未知的 $$\sigma_i^2$$ 换成残差平方，得到投影上的 HC0 估计

$$
\boxed{\widehat V_{\rm HC0}
   = A X^\top\operatorname{diag}(e_1^2,\ldots,e_n^2)X A},
 \qquad \operatorname{SE}_{\rm HC0}(\hat\beta_j)=\sqrt{(\widehat V_{\rm HC0})_{jj}}.
$$

操作时先算 OLS 残差，再给各行外积 $$x_ix_i^\top$$ 乘上 $$e_i^2$$ 并求和，最后左右各乘一次 $$A$$。系数、拟合值和残差都不变。HC1 再将<strong>协方差矩阵</strong>乘以 $$n/(n-d)$$，标准误只乘其平方根。

单个 $$e_i^2$$ 很嘈杂。稳健推断依赖的是在适当矩条件、固定维数及没有单点支配样本等条件下，加权总和能提供一致估计。小样本里不能把换了分母的统计量直接当作精确的 $$t_{n-d}$$ 变量。若问题出在均值曲线设错，换标准误也无法把曲线拉直。

<div class="supp" markdown="1">

**直觉　稳健标准误一定更大吗？直接比较一元回归的斜率**

含截距时令 $$z_i=x_i-\bar x$$，$$S_{xx}=\sum_i z_i^2$$。由 $$\hat\beta_1=\sum_i z_iY_i/S_{xx}$$ 得

$$
\widehat V_{\rm HC0}(\hat\beta_1)=\frac{\sum_i z_i^2e_i^2}{S_{xx}^2},
 \qquad
 \widehat V_{\rm usual}(\hat\beta_1)=\frac{\mathrm{RSS}}{(n-2)S_{xx}} .
$$

定义 $$\operatorname{Cov}_n(u,v)=n^{-1}\sum_i u_iv_i-\bar u\bar v$$。将 $$\sum_i z_i^2 e_i^2$$ 拆成 $$n\operatorname{Cov}_n(z^2,e^2)+S_{xx}\mathrm{RSS}/n$$，即可得到

$$
\begin{aligned}
 \widehat V_{\rm HC1}-\widehat V_{\rm usual}
   &=\frac{n}{n-2}\frac{n\operatorname{Cov}_n(z^2,e^2)}{S_{xx}^2},\\
 \widehat V_{\rm HC0}-\widehat V_{\rm usual}
   &=\frac{n\operatorname{Cov}_n(z^2,e^2)}{S_{xx}^2}
       -\frac{2\mathrm{RSS}}{n(n-2)S_{xx}} .
 \end{aligned}
$$

所以对 HC1，远离 $$\bar x$$ 的位置若恰好有更大的残差平方，即样本协方差为正，稳健标准误就更大。若大残差集中在中间，结果可以反过来。对课上所写的 HC0，还须超过第二项带来的差距。Cauchy–Schwarz 并不保证两种标准误有固定的大小顺序。

</div>

## 10.5 离群点与高杠杆点

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=28) · [本讲导学](/statistics/ch10-01.html) · [速查与勘误](/statistics/ch10-08.html) · [精选作业](/statistics/ch10-09.html)</p>

<p id="L10-m4" class="stats-module" markdown="span">模块 4　·　P48–61　·　Potential Problems with Linear Models II: Outliers &amp; High-Leverage Points</p>

本模块对应第 48 至 61 页（P48–P61）。我们继续深入探讨另外两类极易破坏回归直线的极端样本点：<strong>离群点（outliers）</strong>与<strong>高杠杆点（high-leverage points）</strong>。本模块不仅从图像上直观区分两者的几何效应（包括多维空间中“隐藏的高杠杆点”），还将完整证明帽子矩阵对角元 $$h_i$$ 的对称幂等平方和性质、界限 $$1/n \le h_i \le 1$$、均值 $$\bar{h} = (k+1)/n$$ 以及一元线性回归杠杆显式公式。

<h3 id="L10-48" markdown="span">P48–51　问题四：离群点（Outliers）与学生化残差 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>诊断图判读</strong> 学生化残差特别大的点是纵向异常值。</p>

所谓<strong>离群点（outlier）</strong>，是指在给定预测变量 $$x_i$$ 的条件下，其观测响应 $$y_i$$ 远远偏离模型预测值 $$\hat{y}_i$$ 的样本点（即“$$Y$$ 方向上的异常点”，P48）。离群点往往源于数据采集或录入时的记录错误，但也可能暗示模型漏掉了关键变量。

<div id="c164" class="definition" markdown="1">

<h4 markdown="span">定义　学生化残差（Studentized Residuals）与离群点判据（P49–P50）</h4>

原始残差 $$e_i = y_i - \hat{y}_i$$ 的量纲依赖于 $$Y$$ 的单位，且不同样本点的残差自身方差 $$\operatorname{Var}(e_i) = \sigma^2(1 - h_i)$$ 并不相等（见 Module 1），因此很难仅凭原始残差 $$e_i$$ 的绝对大小来统一划线判定离群点（P49）。

为此，我们将每个残差除以它自身估计的标准误，构造无量纲的<strong>内学生化残差（internally studentized residual）</strong>：

$$
r_i = \frac{e_i}{\widehat{\operatorname{SE}}(e_i)} = \frac{e_i}{\hat{\sigma}\sqrt{1 - h_i}},
$$

其中 $$\hat{\sigma} = \sqrt{\mathrm{RSS} / (n - p - 1)}$$，$$h_i = h_{ii}$$ 为帽子矩阵的第 $$i$$ 个对角元（在部分软件中，若用剔除第 $$i$$ 个点后的 $$\hat{\sigma}_{(i)}$$ 替代 $$\hat{\sigma}$$，则称为外学生化残差）。

-   <strong>经验判据（P50）</strong>。$$\vert r_i\vert>3$$ 提醒我们核查该观测。分母的 $$\hat\sigma$$ 也用到了第 $$i$$ 个点，因此 $$r_i$$ 不服从通常的精确 $$t$$ 分布。样本量越大，逐一检查时偶然遇到极端值的机会也越多。
-   <strong>处理原则（P50）</strong>。12 月 23 日老师提醒，先核对来源、单位和录入。若原始记录有误，尽量更正。若是真实观测，比较保留和删除后的拟合，检查是否漏掉了分组或非线性结构。不能只因为删掉它能提高 $$R^2$$ 就将其剔除。

</div>

**课堂投影中分母为什么多了一个下标 $$(i)$$？**

某个离群点可能同时增大自己的残差和全样本的 $$S$$，从而掩盖异常程度。删掉它以后，用剩下的数据估计噪声。记 $$\nu=n-p-1>1$$，$$S^2=\mathrm{RSS}/\nu$$，删点后仍满列秩。由前面的留一法，$$\hat\beta_{(i)}-\hat\beta=-Ax_i e_i/(1-h_i)$$。把删点系数代回全部样本，因 $$X^\top e=0$$，

$$
\Vert Y-X\hat\beta_{(i)}\Vert ^2
 =\mathrm{RSS}+\Vert X(\hat\beta_{(i)}-\hat\beta)\Vert ^2
 =\mathrm{RSS}+\frac{h_i e_i^2}{(1-h_i)^2}.
$$

再扣掉未参与拟合的第 $$i$$ 个点的预测误差平方 $$[e_i/(1-h_i)]^2$$，剩下的正是删点后的 $$\mathrm{RSS}_{(i)}$$。于是

$$
S_{(i)}^2=\frac{\mathrm{RSS}-e_i^2/(1-h_i)}{\nu-1},\qquad
 \boxed{t_i=\frac{e_i}{S_{(i)}\sqrt{1-h_i}}
            =r_i\sqrt{\frac{\nu-1}{\nu-r_i^2}}}.
$$

这叫<strong>外学生化残差</strong>。在正态、同方差、独立误差模型下，$$e_i=(1-h_i)(Y_i-x_i^\top\hat\beta_{(i)})$$。留出的 $$Y_i$$ 独立于删点样本，$$\hat\beta_{(i)}$$ 又独立于 $$S_{(i)}^2$$，故分子与删点方差估计独立。对预先指定的点有 $$t_i\sim t_{\nu-1}$$。在 R 中，`rstandard()` 和 `rstudent()` 分别对应这里的 $$r_i$$ 和 $$t_i$$。

P51 用模拟数据集的三联图展示了<strong>低杠杆离群点（观测 20）</strong>的特征：

-   <strong>左图（$$Y$$ 对 $$X$$ 散点）</strong>：观测 20 处于 $$X$$ 取值中心附近（$$X \approx 0.2$$），但其 $$Y$$ 值显著偏高（$$Y \approx 7.3$$）。包含观测 20 的红色实线拟合与剔除观测 20 后的蓝色虚线拟合几乎完全重合——因为它位于 $$X$$ 均值附近，对斜率的牵引力很小；
-   <strong>中图（原始残差 vs. 拟合值）</strong>：观测 20 的残差跃升至 $$+4.8$$ 左右，其余点均集中在 $$[-1.5, 1.5]$$；
-   <strong>右图（学生化残差 vs. 拟合值）</strong>：经过标准误归一化后，观测 20 的学生化残差高达 $$6$$ 以上（远超阈值 $$3$$），使其在无量纲标尺下一眼即可被精准捕获。

<h3 id="L10-52" markdown="span">P52–56　问题五：高杠杆点（High-Leverage Points）与多维隐藏杠杆 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>诊断图判读</strong> 右端极端的 $$x$$ 值意味着高杠杆。移除后拟合线明显变化，说明该点有影响力。</p>

与离群点（$$y_i$$ 异常）形成鲜明对比，<strong>高杠杆点（high-leverage point）</strong>是指那些具有<strong>异常预测变量取值 $$x_i$$</strong> 的观测点（“$$X$$ 空间中的异常点”，P52）。

<div class="supp" markdown="1">

**直觉　为什么高杠杆点比普通离群点更危险？（P52–P56）**

1.  <strong>对回归直线的巨大牵引力（P53–P55）</strong>：高杠杆点位于 $$X$$ 轴边缘，就像物理杠杆长长的力臂一样，能以一己之力大幅掰弯整条最小二乘拟合线！如果一条回归线被区区一两个高杠杆点主导，那么一旦这些点存在任何问题，整个模型的拟合与结论都将失效。
2.  <strong>多元回归中的“隐形”高杠杆点（P56）</strong>：在一元回归中，我们只需检查 $$x_i$$ 是否超出常规范围就能一眼认出高杠杆点；但在多元回归中，一个观测完全可能<strong>在每一个单独坐标轴 $$X_1, X_2$$ 上都处于正常范围之内，却在联合空间 $$(X_1, X_2)$$ 中远远偏离主数据云</strong>！单看一维直方图或箱线图根本发现不了它。

</div>

下面我们用矢量三联图精确复现 P51 与 P54 的核心诊断对比（观测 20 为低杠杆离群点，观测 41 为高杠杆强影响点，中图展示 $$(X_1, X_2)$$ 联合空间中的隐藏高杠杆点）：

![问题五：高杠杆点（High-Leverage Points）与多维隐藏杠杆 · 图 6](fig/lecture-10-06.png){: width="1500" height="552" loading="lazy" decoding="async" }

<h3 id="L10-57" markdown="span">P57–61　帽子矩阵杠杆统计量 $$h_i$$ 的完整数学性质与经验法则 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW12 Q7](/statistics/ch10-09.html#hw12q7) 用投影矩阵的对称性和幂等性证 $$0\leq h_{ii}\leq1$$。含截距时再用每行和为 1 与 Cauchy–Schwarz 不等式证 $$h_{ii}\geq 1/n$$。</p>

为了在任意 $$k$$（或 $$p$$）维预测变量空间中定量测度第 $$i$$ 个观测的杠杆大小，我们再次请出 Module 1 中的帽子矩阵（P57）：

$$
\hat{y} = Hy, \qquad H = X(X^\top X)^{-1} X^\top \in \mathbb{R}^{n \times n},
$$

其中若模型包含截距项及 $$k$$ 个预测变量，则设计矩阵 $$X \in \mathbb{R}^{n \times (k+1)}$$（P57 中将总列数简记为 $$p$$，P59 将自变量个数记为 $$k$$）。

设 $$H = (h_{ij})_{n \times n}$$。将矩阵乘法展开到第 $$j$$ 个拟合值上：

$$
\hat{y}_j = \sum_{i=1}^n h_{ji} y_i.
$$

如果 $$h_{ji}$$ 很大，说明第 $$i$$ 个观测的响应值 $$y_i$$ 对第 $$j$$ 个拟合值 $$\hat{y}_j$$ 具有举足轻重的影响；特别地，对角元 $$h_i \equiv h_{ii} = \frac{\partial \hat{y}_i}{\partial y_i}$$ 衡量的正是第 $$i$$ 个观测对自身拟合值的“杠杆/自影响力”，称为第 $$i$$ 个观测的<strong>杠杆统计量（leverage statistic）</strong>（P57–P58）。

下面我们把 P58–P59 列出的全部关键结论给出完整、严格的代数证明：

<div id="c165" class="theorem" markdown="1">

<h4 markdown="span">结论　帽子矩阵对角元（杠杆统计量 $$h_i$$）的四大核心性质（P58–P59）</h4>

设设计矩阵 $$X \in \mathbb{R}^{n \times (k+1)}$$ 包含全 $$1$$ 截距列且列满秩，记 $$H = X(X^\top X)^{-1} X^\top = (h_{ij})$$，第 $$i$$ 个观测的杠杆值为 $$h_i = h_{ii}$$。则：

1.  <strong>对称幂等平方和分解（P58）</strong>：$$h_i = \boldsymbol{h}_i^\top \boldsymbol{h}_i = \sum_{j=1}^n h_{ij}^2 = h_i^2 + \sum_{j \neq i} h_{ij}^2$$（其中 $$\boldsymbol{h}_i$$ 为 $$H$$ 的第 $$i$$ 列向量）；

2.  <strong>上下界（P59）</strong>：对所有 $$i = 1, \dots, n$$，杠杆值恒满足 $$\frac{1}{n} \le h_i \le 1$$；

3.  <strong>平均杠杆值（P59）</strong>：所有样本杠杆值的算术平均恒等于模型参数个数除以样本量，即 $$\bar{h} = \frac{1}{n}\sum_{i=1}^n h_i = \frac{k + 1}{n}$$；

4.  <strong>一元回归显式公式（P59）</strong>：当 $$k=1$$（简单线性回归）时，

    $$
    h_i = \frac{1}{n} + \frac{(x_i - \bar{x})^2}{\sum_{j=1}^n (x_j - \bar{x})^2}.
    $$

    在多元线性回归中，$$h_i$$ 同样度量第 $$i$$ 个观测到所有预测变量<strong>质心（centroid / point of means）</strong> $$\bar{\boldsymbol{x}}$$ 的马氏距离。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**（1）对称幂等平方和恒等式：**

由 Module 1 已证 $$H^\top = H$$ 与 $$H^2 = H$$，故 $$H^\top H = H^2 = H$$。取出 $$H^\top H = H$$ 的第 $$(i,i)$$ 个对角元，左边恰好是 $$H$$ 的第 $$i$$ 列 $$\boldsymbol{h}_i$$ 与自身的内积，即

$$
h_i = h_{ii} = (H^\top H)_{ii} = \boldsymbol{h}_i^\top \boldsymbol{h}_i = \sum_{j=1}^n h_{ji}^2 = \sum_{j=1}^n h_{ij}^2 = h_i^2 + \sum_{j \neq i} h_{ij}^2.
$$

**（2）证明 $$\frac{1}{n} \le h_i \le 1$$：**

-   <strong>上界 $$h_i \le 1$$</strong>：由（1）立即得到 $$h_i - h_i^2 = \sum_{j \neq i} h_{ij}^2 \ge 0$$，即 $$h_i(1 - h_i) \ge 0$$，故必有 $$0 \le h_i \le 1$$。（特别地，若 $$h_i = 1$$，则对所有 $$j \neq i$$ 有 $$h_{ij} = 0$$，此时 $$\hat{y}_i = y_i$$ 且 $$\operatorname{Var}(e_i) = \sigma^2(1-h_i) = 0$$，回归曲面被强制精确穿过第 $$i$$ 个点！）

-   <strong>下界 $$h_i \ge \frac{1}{n}$$</strong>：由于全 $$1$$ 向量 $$\mathbf{1}_n$$ 是 $$X$$ 的第一列，属于列空间 $$\mathcal{C}(X)$$，且 $$HX = X$$，故有 $$H\mathbf{1}_n = \mathbf{1}_n$$。写出第 $$i$$ 个分量即得 $$\sum_{j=1}^n h_{ij} = 1$$。对其应用 Cauchy–Schwarz 不等式：

    $$
    1 = \left(\sum_{j=1}^n 1 \cdot h_{ij}\right)^2 \le \left(\sum_{j=1}^n 1^2\right)\left(\sum_{j=1}^n h_{ij}^2\right) = n \cdot h_i \quad\Longrightarrow\quad h_i \ge \frac{1}{n}.
    $$

**（3）证明平均杠杆值 $$\bar{h} = \frac{k+1}{n}$$：**

利用迹的循环不变性：

$$
\begin{align*}
  \bar{h} &= \frac{1}{n}\sum_{i=1}^n h_{ii} = \frac{1}{n}\operatorname{tr}(H) = \frac{1}{n}\operatorname{tr}\!\big(X(X^\top X)^{-1}X^\top\big) \\
  &= \frac{1}{n}\operatorname{tr}\!\big(X^\top X(X^\top X)^{-1}\big) = \frac{1}{n}\operatorname{tr}(I_{k+1}) = \frac{k + 1}{n}.
\end{align*}
$$

**（4）证明一元线性回归杠杆公式：**

在一元线性回归中，由于列空间 $$\mathcal{C}(X) = \operatorname{span}(\mathbf{1}_n, \boldsymbol{x})$$ 在中心化变换下保持不变（因为 $$\boldsymbol{x} - \bar{x}\mathbf{1}_n$$ 与 $$\mathbf{1}_n$$ 正交！），我们可以把 $$X$$ 替换为其正交列基矩阵 $$\tilde{X} = [\mathbf{1}_n,\; \boldsymbol{x} - \bar{x}\mathbf{1}_n]$$，其投影矩阵 $$H$$ 完全相同！记 $$S_{xx} = \sum_{j=1}^n (x_j - \bar{x})^2$$，由于两列正交，$$\tilde{X}^\top \tilde{X} = \operatorname{diag}(n,\, S_{xx})$$ 为对角阵，立刻求逆：

$$
H = \tilde{X}(\tilde{X}^\top \tilde{X})^{-1}\tilde{X}^\top = \frac{1}{n}\mathbf{1}_n\mathbf{1}_n^\top + \frac{(\boldsymbol{x}-\bar{x}\mathbf{1}_n)(\boldsymbol{x}-\bar{x}\mathbf{1}_n)^\top}{S_{xx}}.
$$

取第 $$(i,i)$$ 个对角元，即得

$$
h_i = \frac{1}{n} + \frac{(x_i - \bar{x})^2}{\sum_{j=1}^n (x_j - \bar{x})^2}.
$$

顺带一提，用完全相同的分块矩阵中心化技巧（先分离出全 $$1$$ 列，再用中心化矩阵 $$X_c$$ 计算投影），对一般 $$k$$ 元模型可得 $$h_i = \frac{1}{n} + (\boldsymbol{x}_i - \bar{\boldsymbol{x}})^\top (X_c^\top X_c)^{-1} (\boldsymbol{x}_i - \bar{\boldsymbol{x}})$$，清清楚楚地表明 $$h_i$$ 就是观测 $$\boldsymbol{x}_i$$ 到样本质心 $$\bar{\boldsymbol{x}}$$ 的平方马氏距离！

</details>

<div id="c166" class="definition" markdown="1">

<h4 markdown="span">定义　高杠杆点的经验判别法则与“危险组合”（P60–P61）</h4>

-   <strong>经验阈值（Rule of Thumb，P60）</strong>：杠杆值超过平均杠杆值两倍以上的点值得重点关注，即

    $$
    h_i > 2\bar{h} = \frac{2(k+1)}{n}.
    $$

    当特征数固定时，平均杠杆随 $$1/n$$ 缩小，个别极端设计点的杠杆仍可很大。经验阈值用来筛查，影响力还要结合残差与删点后系数的变化判断。

-   <strong>最危险的组合（P61）</strong>：回顾前文右图（学生化残差 vs. $$h_i$$），观测 41 不仅杠杆值极高（$$h_{41} \approx 0.26 \gg 2(2)/41$$），而且学生化残差也超过 $$3$$——它<strong>既是离群点又是高杠杆点</strong>，对回归直线产生了巨大的扭曲；而观测 20 虽然学生化残差高达 $$5$$，但由于其杠杆极低（$$h_{20} \approx 0.025$$），对回归直线的实际影响微乎其微。

</div>

<p class="review teal" markdown="span"><strong>课堂与作业</strong> 12 月 23 日对多维杠杆点只作简述。[HW12 Q7](/statistics/ch10-09.html#hw12q7) 明确要求证明上下界。判断影响力还可直接看 $$\hat\beta-\hat\beta_{(i)}=Ax_i e_i/(1-h_i)$$。若这点恰好落在拟合面上且 $$h_i<1$$，即使杠杆很高，删掉它也不会改变估计系数。</p>

<aside class="stats-lab" id="lab-L10-57" data-lab="L10-57" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>高杠杆点一定会拉偏直线吗？</h4>

沿用第 9 讲最小二乘互动中的五个点。再加一个金色点，先比较前两种位置。

<div data-experiment hidden>
<div data-control><button type="button" data-case="0" aria-pressed="true">远处贴线</button><button type="button" data-case="1" aria-pressed="false">远处偏离</button><button type="button" data-case="2" aria-pressed="false">近处偏离</button></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

原始五点横坐标为 −2、−1、0、1、2，纵坐标为 −1、−2、0、2、1，拟合线为 y = 0.8x。加入第六点后，杠杆值 h = 1/6 + (x₆−x̄)²/Sxx 只看横坐标。删点前后系数改变多少还取决于残差。

[相关知识卡　帽子矩阵对角元（杠杆统计量 $$h_i$$）的四大核心性质（P58–P59）](/statistics/ch10-05.html#c165)

</details>

</aside>

<p class="related" markdown="span"><span>关联作业</span> [HW12 第 7 题　杠杆值的上下界](/statistics/ch10-09.html#hw12q7)</p>

## 10.6 多重共线性与方差膨胀因子

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=33) · [本讲导学](/statistics/ch10-01.html) · [速查与勘误](/statistics/ch10-08.html) · [精选作业](/statistics/ch10-09.html)</p>

<p id="L10-m5" class="stats-module" markdown="span">模块 5　·　P62–74　·　Collinearity, Multicollinearity, VIF Proof &amp; Credit Card Case Study</p>

本模块对应第 62 至 74 页（P62–P74），集中讨论线性模型六大潜在问题中的最后一个——<strong>共线性（collinearity）</strong>。我们将辨析两两共线性与多变量共线性（multicollinearity）的本质差异，给出方差膨胀因子 $$\mathrm{VIF}_k = \frac{1}{1 - R_k^2}$$ 的完整课后作业证明，并通过信用卡违约数据集（Credit Card Default）见证共线性如何把核心预测变量的标准误吹大 $$12$$ 倍、从而彻底掩盖其统计显著性。

<h3 id="L10-62" markdown="span">P62–65　共线性（Collinearity）与多重共线性（Multicollinearity）</h3>

<strong>[共线性（collinearity）](/statistics/ch10-06.html#c167)</strong>是指回归模型中两个或多个预测变量彼此之间存在高度线性相关（closely related to one another）的现象（P62）。

下图复现了 P63 来自信用卡客户数据集的两个典型散点对比：左图中信用额度（`Limit`）与年龄（`Age`）几乎完全独立散落，毫无共线性；右图中信用额度（`Limit`）与信用评分（`Rating`）几乎严格落在同一条直线上，呈现出极强的共线性！

![共线性（Collinearity）与多重共线性（Multicollinearity） · 图 7](fig/lecture-10-07.png){: width="1500" height="619" loading="lazy" decoding="async" }

如何系统地检测共线性？（P64–P65）：

-   <strong>相关系数矩阵的局限性（P64–P65）</strong>：一种朴素的思路是检查预测变量之间的两两相关系数矩阵（correlation matrix），绝对值很大的元素确实能直接暴露成对共线变量。然而，<strong>并非所有共线性都能通过两两相关矩阵看出来</strong>！完全有可能三个或更多变量之间存在近似线性组合（例如 $$X_3 \approx X_1 + X_2$$），而其中任意两个变量之间的两两相关系数都不高（例如 $$\operatorname{Corr}(X_1,X_3)=\operatorname{Corr}(X_2,X_3)=1/\sqrt{2}\approx 0.71$$，甚至在 $$k$$ 个独立等方差变量之和构造时两两相关性低至 $$1/\sqrt{k}$$）。这种涉及三个及以上变量联合线性相关的现象特称为<strong>多重共线性（multicollinearity）</strong>（P65）。
-   <strong>更优诊断指标</strong>：与其只看两两相关矩阵，更好的方法是计算每个预测变量的<strong>方差膨胀因子（Variance Inflation Factor, VIF）</strong>（P65）。

<div class="supp" markdown="1">

**直觉　两个预算总是一起变，能不能预测总销量？**

12 月 23 日课上把共线性对解释和预测的影响分开讨论。若 $$x_2\approx 3x_1$$，响应中的线性部分可以重写为

$$
\beta_1x_1+\beta_2x_2=(\beta_1+3\beta_2)x_1+\beta_2(x_2-3x_1).
$$

样本提供了很多关于 $$\beta_1+3\beta_2$$ 的信息，却很难单独识别 $$\beta_2$$。若新市场仍沿着相同的预算比例投放，两个不稳定的系数合在一起可能预测得很稳。若要分析“保持电视预算不变，只增加广播预算”，就离开了样本有充分信息的方向。完全共线时系数不唯一，近似共线时即便 $$X^\top X$$ 可逆，方差也可能很大。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW15 第 1 题　最小二乘估计的联合分布与共线性](/statistics/ch10-09.html#hw15q1)</p>

<h3 id="L10-66" markdown="span">P66–69　方差膨胀因子（VIF）的定义、公式与完整证明 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> 12 月 23 日没有逐步推导，但原课件 P68 明列 Homework，需会证明。证明辅助回归的 $$R_k^2$$ 如何把第 $$k$$ 个斜率估计的方差放大为原来的 $$1/(1-R_k^2)$$ 倍。</p>

<div id="c167" class="definition" markdown="1">

<h4 markdown="span">定义　方差膨胀因子（Variance Inflation Factor, VIF，P66–P69）</h4>

在包含全部 $$p$$ 个预测变量的多元线性回归中，第 $$k$$ 个系数估计量 $$\hat{\beta}_k$$ 的方差膨胀因子 $$\mathrm{VIF}_k$$ 定义为：<strong>拟合全模型时 $$\hat{\beta}_k$$ 的方差，与仅用 $$x_k$$ 单独拟合一元线性回归时 $$\hat{\beta}_k$$ 的方差之比</strong>（P66–P67）：

$$
\mathrm{VIF}_k = \frac{\operatorname{Var}(\hat{\beta}_k)}{\operatorname{Var}(\hat{\beta}_k)_{\min}}.
$$

其中，单变量模型 $$Y_i = \beta_0 + \beta_k x_{ik} + \varepsilon_i$$ 下斜率方差（即无任何共线性干扰时的理论最小方差）为

$$
\operatorname{Var}(\hat{\beta}_k)_{\min} = \frac{\sigma^2}{\sum_{i=1}^n (x_{ik} - \bar{x}_k)^2},
$$

而在全模型中，系数估计量的方差严格满足（P68–P69）：

$$
\operatorname{Var}(\hat{\beta}_k) = \frac{\sigma^2}{\sum_{i=1}^n (x_{ik} - \bar{x}_k)^2} \times \frac{1}{1 - R_k^2}
  \quad\Longrightarrow\quad
  \mathrm{VIF}_k = \frac{1}{1 - R_k^2},
$$

其中 $$R_k^2$$ 是<strong>将第 $$k$$ 个预测变量 $$x_k$$ 作为响应变量，对剩余 $$p-1$$ 个预测变量做线性回归所得的决定系数 $$R^2$$</strong>。

-   <strong>取值范围</strong>：因为 $$0 \le R_k^2 < 1$$，所以 $$\mathrm{VIF}_k \ge 1$$；最小值 $$1$$ 对应 $$R_k^2 = 0$$（即 $$x_k$$ 与其余变量完全正交，彻底没有共线性）。
-   <strong>经验判据（P66）</strong>：实践中少量共线性在所难免，通常经验法则认为<strong>若 $$\mathrm{VIF}_k$$ 超过 $$5$$ 或 $$10$$，则表明存在严重的多重共线性问题</strong>（即 $$R_k^2 > 0.8$$ 或 $$0.9$$）。

</div>

下面我们补全 P68 留作课后作业（Homework）的严格证明：

<div id="c168" class="theorem" markdown="1">

<h4 markdown="span">结论　方差膨胀因子公式的严格推导（P68）</h4>

在包含全部 $$p$$ 个预测变量的线性模型中，第 $$k$$ 个系数估计量的方差严格满足

$$
\operatorname{Var}(\hat{\beta}_k) = \frac{\sigma^2}{\sum_{i=1}^n (x_{ik} - \bar{x}_k)^2} \cdot \frac{1}{1 - R_k^2},
$$

其中 $$R_k^2$$ 是将 $$x_k$$ 对其余 $$p-1$$ 个预测变量做线性回归得到的决定系数。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

不失一般性，将第 $$k$$ 个预测变量放在最后（或按块重排斜率列），并将所有预测变量及响应做均值中心化（由 Frisch–Waugh–Lovell 定理，或由全 $$1$$ 截距列与中心化列的正交性可知，含截距回归中的斜率协方差矩阵与中心化设计矩阵的协方差矩阵完全一致）。

记中心化后的第 $$k$$ 个预测向量为 $$\tilde{\boldsymbol{x}}_k = (x_{1k}-\bar{x}_k, \dots, x_{nk}-\bar{x}_k)^\top \in \mathbb{R}^n$$，其余 $$p-1$$ 个中心化预测变量构成矩阵 $$Z \in \mathbb{R}^{n \times (p-1)}$$，则中心化全设计矩阵为 $$X_c = [Z,\, \tilde{\boldsymbol{x}}_k]$$。由 Module 1 结论 $$\operatorname{Cov}(\hat{\beta}) = \sigma^2 (X^\top X)^{-1}$$，斜率子矩阵满足 $$\operatorname{Cov}(\hat{\beta}_{1:p}) = \sigma^2 (X_c^\top X_c)^{-1}$$，其中 $$\operatorname{Var}(\hat{\beta}_k)$$ 即为 $$\sigma^2$$ 乘以 $$(X_c^\top X_c)^{-1}$$ 的最后一个对角元。

将分块矩阵 $$X_c^\top X_c$$ 写为：

$$
X_c^\top X_c =
  \begin{pmatrix}
    Z^\top Z & Z^\top \tilde{\boldsymbol{x}}_k \\
    \tilde{\boldsymbol{x}}_k^\top Z & \tilde{\boldsymbol{x}}_k^\top \tilde{\boldsymbol{x}}_k
  \end{pmatrix}.
$$

由分块矩阵求逆公式（Schur 补定理），右下角 $$1\times 1$$ 对角元恰好等于 Schur 补的倒数：

$$
\big[(X_c^\top X_c)^{-1}\big]_{pp} = \Big(\tilde{\boldsymbol{x}}_k^\top \tilde{\boldsymbol{x}}_k - \tilde{\boldsymbol{x}}_k^\top Z (Z^\top Z)^{-1} Z^\top \tilde{\boldsymbol{x}}_k\Big)^{-1} = \Big(\tilde{\boldsymbol{x}}_k^\top (I_n - H_Z) \tilde{\boldsymbol{x}}_k\Big)^{-1},
$$

其中 $$H_Z = Z(Z^\top Z)^{-1}Z^\top$$ 是向其余 $$p-1$$ 个中心化变量列空间投影的[帽子矩阵](/statistics/ch10-02.html#c156)。

现在把 $$\tilde{\boldsymbol{x}}_k$$ 看作响应向量，对剩余 $$p-1$$ 个预测变量做辅助线性回归（由于已中心化，自动隐含截距）：

-   该辅助回归的总平方和为 $$\mathrm{TSS}_k = \Vert \tilde{\boldsymbol{x}}_k\Vert _2^2 = \tilde{\boldsymbol{x}}_k^\top \tilde{\boldsymbol{x}}_k = \sum_{i=1}^n (x_{ik} - \bar{x}_k)^2$$；
-   该辅助回归的残差平方和为 $$\mathrm{RSS}_k = \Vert (I_n - H_Z)\tilde{\boldsymbol{x}}_k\Vert _2^2 = \tilde{\boldsymbol{x}}_k^\top (I_n - H_Z)\tilde{\boldsymbol{x}}_k$$；
-   由辅助回归决定系数定义 $$R_k^2 = 1 - \frac{\mathrm{RSS}_k}{\mathrm{TSS}_k}$$，立即得到 $$\mathrm{RSS}_k = \mathrm{TSS}_k (1 - R_k^2)$$。

将 $$\tilde{\boldsymbol{x}}_k^\top (I_n - H_Z)\tilde{\boldsymbol{x}}_k = \mathrm{RSS}_k = (1 - R_k^2)\sum_{i=1}^n (x_{ik} - \bar{x}_k)^2$$ 代回，立得：

$$
\operatorname{Var}(\hat{\beta}_k) = \sigma^2 \big[(X_c^\top X_c)^{-1}\big]_{pp} = \frac{\sigma^2}{\sum_{i=1}^n (x_{ik} - \bar{x}_k)^2} \cdot \frac{1}{1 - R_k^2}.
$$

两边除以 $$\operatorname{Var}(\hat{\beta}_k)_{\min} = \frac{\sigma^2}{\sum_{i=1}^n (x_{ik}-\bar{x}_k)^2}$$，证毕！

</details>

<aside class="stats-lab" id="lab-L10-66" data-lab="L10-66" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>两列越来越像，哪个方向还估得准？</h4>

固定两列的中心化平方和与误差方差为 1。让 r 靠近 1，比较斜率估计的和与差。

<div data-experiment hidden>
<div data-control><label>解释变量相关系数 r <output for="control-L10-66"></output><input type="range" id="control-L10-66" min="0" max="99" step="1" value="85"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

只有两个解释变量时，辅助回归给出 R² = r²。单个斜率估计的方差为 1/(1−r²)，两个估计量的协方差为 −r/(1−r²)。相加时负协方差抵消部分波动，相减时却进一步放大。

[相关知识卡　方差膨胀因子（Variance Inflation Factor, VIF，P66–P69）](/statistics/ch10-06.html#c167)

</details>

</aside>

<p class="related" markdown="span"><span>关联作业</span> [HW15 第 1 题　最小二乘估计的联合分布与共线性](/statistics/ch10-09.html#hw15q1)</p>

<h3 id="L10-70" markdown="span">P70–74　信用卡违约案例（Credit Card Default）与共线性对策 <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 这两次课没有展开下面的 Credit 数值案例。复习时可用它检验自己能否区分边际关系与条件效应。</p>

<div class="example" markdown="1">

<h4 markdown="span">例题　信用卡违约记录案例：共线性如何“掩盖”重要变量？（P70–P73）</h4>

某信用卡公司记录了客户违约与账户信息（P70）：

-   <strong>响应变量</strong>：`balance`（个人的平均信用卡欠款余额）；
-   <strong>预测变量</strong>：`age`（年龄）、`cards`（信用卡张数）、`education`（受教育年限）、`income`（年收入，千美元）、`limit`（信用额度）以及 `rating`（信用评分）。

现分别拟合两个多元线性回归模型：Model 1（`balance` 对 `age` 与 `limit` 回归）与 Model 2（`balance` 对 `rating` 与 `limit` 回归），回归结果汇总如下（P71）：

| 模型 | 变量 | Coefficient | Std. error | $$t$$-statistic | $$p$$-value |
| :--- | :--- | :--- | :--- | :--- | :--- |
| <strong>Mod 1</strong> | Intercept | $$-173.411$$ | $$43.828$$ | $$-3.957$$ | $$< 0.0001$$ |
|  | age | $$-2.292$$ | $$0.672$$ | $$-3.407$$ | $$0.0007$$ |
|  | limit | $$0.173$$ | $$0.005$$ | $$34.496$$ | $$< 0.0001$$ |
| <strong>Mod 2</strong> | Intercept | $$-377.537$$ | $$45.254$$ | $$-8.343$$ | $$< 0.0001$$ |
|  | rating | $$2.202$$ | $$0.952$$ | $$2.312$$ | $$0.0213$$ |
|  | limit | $$0.025$$ | $$0.064$$ | $$0.384$$ | $$0.702$$ |

请结合 P63 的散点图对比两个模型的拟合结果，解释 `limit` 的统计显著性为何在 Mod 2 中突然消失？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

对比 Mod 1 与 Mod 2 的结果（P72–P73）：

-   <strong>Model 1（`age` + `limit`）</strong>：如 P63 左图所示，`age` 与 `limit` 几乎不相关，无共线性问题。此时 `age`（$$p = 0.0007$$）与 `limit`（$$t = 34.496$$，$$p < 0.0001$$）均极度显著，且 `limit` 系数标准误仅为 $$0.005$$。
-   <strong>Model 2（`rating` + `limit`）</strong>：由 P63 右图可知，`limit` 与 `rating` 高度共线（$$R_k^2 \approx 0.994$$）。根据方差膨胀公式 $$\mathrm{VIF}_k = \frac{1}{1 - R_k^2}$$，强共线性使 `limit` 系数估计的<strong>标准误膨胀了约 $$12$$ 倍</strong>（从 $$0.005$$ 飙升至 $$0.064$$，精确倍数为 $$12.8$$ 倍），同时斜率被稀释至 $$0.025$$，导致 $$t$$-统计量骤降至 $$0.384$$，$$p$$-值猛增到 $$0.702$$（P73 文本略写为 $$0.701$$）！
-   <strong>核心教训（P73）</strong>：原本对信用欠款拥有决定性解释力的核心变量 `limit`，其重要性因为共线性的存在而被彻底<strong>掩盖（masked）</strong>了——这就是为什么在建模时必须先识别并处理潜在共线性问题。

</details>

<div id="c169" class="theorem" markdown="1">

<h4 markdown="span">结论　解决共线性问题的两大经典对策（P74）</h4>

当诊断出严重共线性（例如 $$\mathrm{VIF}_k > 5$$ 或 $$10$$）时，有两种简洁有效的处理方法（P74）：

1.  <strong>剔除冗余变量（Drop one variable）</strong>：直接从回归模型中删去高度共线变量之一（例如保留 `rating` 而去掉 `limit`，或反之）。由于共线变量携带高度重叠的信息，剔除其一通常不会明显损害模型的预测精度，却能立即大幅降低剩余系数的估计方差、恢复统计检验功效。
2.  <strong>合并构造复合变量（Combine collinear variables）</strong>：将高度共线的多个变量合并为一个综合指标（例如将 `limit` 与 `rating` 各自标准化后取平均，构建一个综合的“信用评级指数”）。（此外在进阶统计学习中，还可通过岭回归 Ridge Regression 或主成分回归 PCR 处理多变量共线性。）

</div>

<h3 id="L10-x6" markdown="span">课堂新增　高维回归中的 Ridge 与 Lasso <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 12 月 23 日课末简述了高维插值、收缩与稀疏性。以下用公式解释投影里的结论。“不考”的具体范围未明确，P68 的 VIF 作业证明仍须掌握。</p>

**为什么可以把训练误差降到零，却仍需选一组系数？**

回到 P15。若原始设计矩阵有 $$d>n$$ 列且满行秩，任意 $$y$$ 都能精确拟合，所有解构成 $$\hat\beta_*+\ker X$$，其中 $$\dim(\ker X)=d-n$$。训练误差无法区分这些解，它们在新点的表现却可能不同。课堂还提到参数个数继续增加后，测试误差在某些情形下会再次下降（double descent）。训练误差为零本身并不能推出这个现象。

**Ridge 如何控制不稳定的方向？**

下面把特征中心化并按尺度标准化，记处理后的特征矩阵为 $$Z$$，$$y_c=y-\bar y\mathbf 1$$。截距单独估计为 $$\bar y$$，只惩罚斜率 $$b$$。令 $$\lambda>0$$，

$$
\hat b_{\rm ridge}=\operatorname*{arg\,min}_b\{\Vert y_c-Zb\Vert ^2+\lambda\Vert b\Vert _2^2\}
  =(Z^\top Z+\lambda I)^{-1}Z^\top y_c .
$$

对任意 $$v\ne0$$，$$v^\top(Z^\top Z+\lambda I)v=\Vert Zv\Vert ^2+\lambda\Vert v\Vert ^2>0$$，故解唯一。写紧奇异值分解 $$Z=U\operatorname{diag}(s_j)V^\top$$，则

$$
Z\hat b_{\rm ridge}
 =\sum_j\frac{s_j^2}{s_j^2+\lambda}\,u_j u_j^\top y_c .
$$

OLS 在列空间中的每个方向都保留原投影。Ridge 更强地压缩小奇异值的方向，付出一些偏差以换取更低的方差。斜率部分的有效自由度为这些乘数之和，若计入截距再加 $$1$$。

**若真正有用的特征很少呢？**

Lasso 把上式的惩罚换成 $$\lambda\sum_j\vert b_j\vert$$。固定其他系数，令 $$r_{-j}$$ 为去掉其他特征贡献后的响应。若 $$\vert2z_j^\top r_{-j}\vert\le\lambda$$，则在 $$b_j=0$$ 处目标函数的左导数不大于零，右导数不小于零，故该坐标可直接取零。这解释了为什么 Lasso 能做变量选择，Ridge 通常只把系数缩小。实际比较时，在每个训练折内完成标准化，用验证误差选择 $$\lambda$$。

## 10.7 R 语言与数据导入

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=38) · [本讲导学](/statistics/ch10-01.html) · [速查与勘误](/statistics/ch10-08.html) · [精选作业](/statistics/ch10-09.html)</p>

<p id="L10-m6" class="stats-module" markdown="span">模块 6　·　P75–78　·　Introduction to R &amp; Loading Data</p>

本模块对应第 75 至 78 页（P75–P78），从理论建模切换到统计软件实战。学习一门统计编程语言最好的方式就是亲手敲运行命令。本模块梳理 R 的下载、向量与矩阵构造、在线帮助以及外部数据集（文本与 CSV 格式）的导入和维度核查。

<h3 id="L10-75" markdown="span">P75–76　R 语言基础：函数调用、赋值、向量与矩阵 <small class="priority">不考/没多讲</small></h3>

<p class="review slate" markdown="span"><strong>没多讲</strong> 12 月 23 日没有逐条演示 P75–78 的 R 入门与文件导入。目录的灰色标记只针对这些操作，读回归输出和诊断图仍属作业要求。</p>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW14 Q6(a)(b) 要能完成拟合、解读输出并画诊断图。用 R 可依次运行 `lm()`、`summary()`、`plot()`，原题也允许其他软件。</p>

R 语言是一款开源统计计算与绘图环境，可从官方网站 http://cran.r-project.org/ 免费下载安装（P75）。在 R 中，所有操作几乎都通过<strong>函数（functions）</strong>完成，调用语法为 `funcname(input1, input2)`，其中括号内为传入的参数（arguments）。

<div id="c170" class="definition" markdown="1">

<h4 markdown="span">定义　R 基础操作：向量、赋值符号、帮助与矩阵构造（P75–P76）</h4>

1.  <strong>命令行提示符</strong>：在 R 控制台输入代码时，行首的 `>` 是 R 自动打印的提示符（表示准备接收下一条命令），<strong>不要手动输入 `>`</strong>（P76）。

2.  <strong>向量拼接 `c()` 与赋值（`<-` 或 `=`）</strong>：函数 `c()`（concatenate 的缩写）用于把多个数值拼成一个向量；变量赋值既可用经典箭头 `<-`，也可用等号 `=`（P75–P76）：

    ```r
    > x <- c(1, 3, 2, 5)
    > x = c(1, 6, 2)
    > x
    [1] 1 6 2
    > y = c(1, 4, 3)
    ```

3.  <strong>查看帮助文档 `?`</strong>：使用任何不熟悉的函数前，可在函数名前加问号查看官方帮助手册（P76），例如 `?matrix`。

4.  <strong>构造矩阵 `matrix()`</strong>：通过 `data`、`nrow`（行数）和 `ncol`（列数）参数创建矩阵（P76）：

    ```r
    > x = matrix(data = c(1, 2, 3, 4), nrow = 2, ncol = 2)
    > x
         [,1] [,2]
    [1,]    1    3
    [2,]    2    4
    ```

</div>

<div class="supp" markdown="1">

**直觉　R 矩阵默认按列填充（Column-major Order）**

仔细观察上面 `matrix(data = c(1, 2, 3, 4), nrow = 2, ncol = 2)` 的输出结果：第一列是 $$1, 2$$，第二列是 $$3, 4$$！这是因为 R 默认按<strong>列优先</strong>顺序填充矩阵（即 `byrow = FALSE`）。若希望按行填充成第一行 $$1, 2$$、第二行 $$3, 4$$，必须显式传入参数 `byrow = TRUE`。

</div>

<h3 id="L10-77" markdown="span">P77–78　导入外部数据集与数据检查 <small class="priority">不考/没多讲</small></h3>

大多数统计分析的第一步是将外部数据导入 R（P77–P78）。P77–P78 以汽车数据集 `Auto` 为例展示了最常用的两种导入方式及后续核查命令：

<div id="c171" class="definition" markdown="1">

<h4 markdown="span">定义　数据读写、表格预览与维度核查常用函数（P77–P78）</h4>

1.  <strong>文本文件导入与导出</strong>：`read.table()` 是读取纯文本/空格分隔表格数据的核心函数，对应的导出函数为 `write.table()`（P77）。

2.  <strong>关键参数说明</strong>：

    -   `header = T`（或 `TRUE`）：告知 R 数据文件的第一行是变量名（表头）而非第一条观测记录；
    -   `na.strings = "?"`：告知 R 数据中凡是出现字符 `?` 的位置都视为缺失值（`NA`）。

3.  <strong>CSV 文件导入 `read.csv()`</strong>：对于 Excel 等电子表格数据，最稳妥的做法是先另存为逗号分隔值文件（`.csv`），再用 `read.csv()` 读入（P78）。

4.  <strong>交互式查看 `fix()` 与维度检查 `dim()`</strong>：`fix(Auto)` 会弹出一个类似电子表格的窗口供浏览或修改数据——<strong>注意必须先关闭该弹出窗口，才能继续在控制台输入后续 R 命令</strong>（P77）；而 `dim(Auto)` 则快速返回数据框的行数与列数（P78）：

    ```r
    > Auto = read.table("Auto.data")
    > fix(Auto)

    > Auto = read.table("Auto.data", header = T, na.strings = "?")
    > fix(Auto)

    > Auto = read.csv("Auto.csv", header = T, na.strings = "?")
    > fix(Auto)
    > dim(Auto)
    [1] 397   9
    ```

</div>

原始数据有 397 行、9 列。读入时把问号识别为缺失值，不会自动删除对应行。下面把课堂上的二次项、留一误差和稳健标准误放在同一份数据上核对。

<div class="example" markdown="1">

<h4 markdown="span">例题　用 HW14 的 Auto.csv 复算课堂例子</h4>

固定在同一批有完整 mpg 和 horsepower 的汽车上。比较直线与二次曲线时，新增的一项能否降低留一预测误差？若仍用直线，改报 HC0 后斜率的标准误会怎样变化？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

以下为讲义配套复算，使用 HW14 文件夹里的数据和 R 自带函数。这里只选两列研究曲率，HW14 Q6(a) 的多元模型仍要按原题放入其余解释变量。

```r
Auto <- read.csv("Auto.csv", na.strings = "?")
D <- na.omit(Auto[c("mpg", "horsepower")])
m1 <- lm(mpg ~ horsepower, data = D)
m2 <- update(m1, . ~ . + I(horsepower^2))
check <- function(m) {
  X <- model.matrix(m)
  A <- solve(crossprod(X))
  e <- resid(m)
  h <- hatvalues(m)
  V0 <- A %*% crossprod(X * e) %*% A
  c(R2 = summary(m)$r.squared, train = mean(e^2),
    LOO = mean((e / (1-h))^2),
    usual = sqrt(vcov(m)[2,2]), HC0 = sqrt(V0[2,2]))
}
rbind(linear = check(m1), quadratic = check(m2))
```

| 模型 | $$R^2$$ | 训练 MSE | 留一 MSE | 常规 SE | HC0 SE |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 一次 | 0.6059 | 23.944 | 24.232 | 0.00645 | 0.00737 |
| 二次 | 0.6876 | 18.985 | 19.248 | 0.03112 | 0.03297 |

筛选后两次拟合都使用 392 行。加入平方项后，留一 MSE 从 $$24.232$$ 降到 $$19.248$$。这比单看训练 $$R^2$$ 上升更能说明二次项改善了样本外预测。在直线模型内，HC0 标准误比常规值大约 $$14\%$$。代码中的 `X * e` 将第 $$i$$ 行乘以 $$e_i$$，再做交叉乘积就得到 $$X^\top\operatorname{diag}(e_i^2)X$$。

最后两列都针对一次项的系数。二次模型中，马力为 $$x$$ 处的斜率是 $$\beta_1+2x\beta_2$$，不宜把两行的一次项系数当成同一个边际效应来比较。

</details>

## 10.8 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-10.pdf#page=41) · [本讲导学](/statistics/ch10-01.html) · [精选作业](/statistics/ch10-09.html)</p>

<h3 id="L10-summary" markdown="span">全讲速查</h3>

**Lecture 10：Linear Models II 期末核心速查表**

<h4 markdown="span">速查　一、多元矩阵理论、假设检验与模型评估（M1–M2）</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>矩阵回归与 LSE</strong> | 模型 $$Y = X\beta + \varepsilon$$（$$\mathbb{E}(\varepsilon)=\boldsymbol{0}$$，$$\operatorname{Cov}(\varepsilon)=\sigma^2 I_n$$）；列满秩时 $$\hat{\beta} = (X^\top X)^{-1} X^\top y$$，$$\mathbb{E}(\hat{\beta})=\beta$$，$$\operatorname{Cov}(\hat{\beta}) = \sigma^2 (X^\top X)^{-1}$$。 |
| <strong>Theorem C（二次型期望）</strong> | 对均值 $$\mu$$、协方差 $$\Sigma$$ 的随机向量 $$Z$$ 及对称阵 $$A$$：$$\mathbb{E}(Z^\top A Z) = \operatorname{tr}(A\Sigma) + \mu^\top A\mu$$。 |
| <strong>帽子矩阵与残差性质</strong> | $$H = X(X^\top X)^{-1} X^\top$$（对称幂等）；$$\hat{Y}=HY$$，$$\hat{e}=(I_n-H)Y$$；$$\operatorname{Cov}(\hat{e})=\sigma^2(I_n-H)$$，$$\operatorname{Cov}(\hat{e},\hat{Y})=\boldsymbol{0}$$；$$\mathbb{E}(\mathrm{RSS})=\sigma^2(n-p-1) \implies \hat{\sigma}^2 = \frac{\mathrm{RSS}}{n-p-1}$$ 无偏。 |
| <strong>投影几何与秩亏缺</strong> | $$\hat{y} = Hy$$ 是 $$y$$ 在列空间 $$\mathcal{C}(X)$$ 上的唯一正交投影，且 $$y-\hat{y}\perp\mathcal{C}(X)$$；当 $$X$$ 秩亏缺（如完全共线或 $$p+1>n$$）时，$$\hat{\beta}$$ 不唯一但 $$\hat{y}$$ 仍唯一。新点预测唯一当且仅当 $$x_0\perp\ker X$$。 |
| <strong>全局与子集 $$F$$ 检验</strong> | 全局 $$H_0:\beta_1=\dots=\beta_p=0$$：$$F=\frac{(\mathrm{TSS}-\mathrm{RSS})/p}{\mathrm{RSS}/(n-p-1)}\sim F_{p,n-p-1}$$；子集 $$H_0:\beta_{p-q+1}=\dots=\beta_p=0$$：$$F=\frac{(\mathrm{RSS}_0-\mathrm{RSS})/q}{\mathrm{RSS}/(n-p-1)}\sim F_{q,n-p-1}$$。 |
| <strong>调整 $$R^2$$ 与混杂效应</strong> | $$R^2_{\mathrm{adj}} = 1 - (1-R^2)\frac{n-1}{n-p-1} \le R^2 \le 1$$，$$R^2_{\mathrm{adj}}<0 \iff F<1$$；简单回归受遗漏变量混杂（如 Advertising 中 `newspaper` 替 `radio` 领功），多元回归测控制其余变量后的净效应。 |

<h4 markdown="span">速查　二、六大诊断问题、杠杆理论、VIF 与 R 入门（M3–M6）</h4>

| 诊断问题 / 工具 | 识别特征与处理准则 |
| :--- | :--- |
| <strong>(1) 非线性</strong> | 残差图（$$e_i$$ 对 $$x_i$$ 或 $$\hat{y}_i$$）呈 U 形等曲线趋势（如 `mpg` 对 `horsepower`）；对预测变量做非线性变换（$$\log X$$、$$\sqrt{X}$$、$$X^2$$）。 |
| <strong>(2) 误差相关性</strong> | 时序残差呈正相关波段（$$\rho>0$$）或聚类样本共享环境（同家庭）；常规标准误可能失真；改用时间序列模型或聚类稳健/混合模型。 |
| <strong>(3) 异方差</strong> | 残差图呈喇叭口/漏斗形；对响应做凹函数变换（$$\log Y$$、$$\sqrt{Y}$$），或采用加权最小二乘 $$\hat{\beta}_{\mathrm{WLS}}=(X^\top W X)^{-1}X^\top W y$$（$$w_i = n_i \propto 1/\sigma_i^2$$）。 |
| <strong>(4) 离群点</strong> | 内学生化残差 $$r_i=e_i/(S\sqrt{1-h_i})$$，外学生化残差 $$t_i=e_i/(S_{(i)}\sqrt{1-h_i})$$。绝对值超过 3 宜核查原因。 |
| <strong>(5) 高杠杆点与 $$h_i$$</strong> | 预测变量 $$x_i$$ 异常（含多维联合异常）；$$h_i = h_{ii} = \sum_{j=1}^n h_{ij}^2$$，$$\frac{1}{n}\le h_i \le 1$$，$$\bar{h}=\frac{k+1}{n}$$，一元 $$h_i = \frac{1}{n}+\frac{(x_i-\bar{x})^2}{\sum(x_j-\bar{x})^2}$$；阈值 $$h_i > \frac{2(k+1)}{n}$$；高杠杆 $$+$$ 高 $$\vert t_i\vert$$ 最危险。 |
| <strong>(6) 共线性与 VIF</strong> | $$\mathrm{VIF}_k = \frac{\operatorname{Var}(\hat{\beta}_k)}{\operatorname{Var}(\hat{\beta}_k)_{\min}} = \frac{1}{1 - R_k^2} \ge 1$$；经验阈值 $$\mathrm{VIF}_k > 5$$ 或 $$10$$（相关矩阵漏检三元及以上多重共线性）；解决：删去冗余变量或合并构造新特征。 |
| <strong>R 基础导入</strong> | `c()`、`matrix(..., nrow, ncol)`（默认按列填）、`?func`、`read.table(..., header=T, na.strings="?")`、`read.csv()`、`fix()`、`dim()`。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>自由度区分 $$n-p$$ 与 $$n-p-1$$</strong>：当模型包含截距 $$\beta_0$$ 且有 $$p$$ 个预测变量时，设计矩阵 $$X$$ 共 $$p+1$$ 列，故 $$\operatorname{tr}(H)=p+1$$、残差自由度为 $$n-p-1$$；若不设截距或直接用 $$d$$ 记总列数，则为 $$n-d$$。考题计算 $$F$$ 统计量与 $$R^2_{\mathrm{adj}}$$ 时务必先数清是否含截距！
-   <strong>“线性模型”指的是对 $$\beta$$ 线性</strong>：$$Y = \beta_0 + \beta_1 \sin(X_1) + \beta_2 X_2 X_3 + \varepsilon$$ 是线性模型，而 $$Y = \beta_0 + \sin(\beta_1 X_1) + \varepsilon$$ 不是线性模型。
-   <strong>误差结构与共线性</strong>。在 $$\mathbb{E}(\varepsilon\mid X)=0$$ 且满列秩时，误差相关或异方差不影响 OLS 无偏性，但常规方差公式可能失效，偏差方向取决于权重。近似共线性会使某些系数的估计方差增大。
-   <strong>离群、杠杆与影响力</strong>。给定 $$X$$ 看 $$Y$$ 是否异常，用学生化残差。看特征组合是否极端，用 $$h_i$$。看删点对拟合的实际影响，用 $$\hat\beta-\hat\beta_{(i)}$$。三者不可相互替代。
-   <strong>证明题两大必背套路</strong>：（1）证明 $$\frac{1}{n}\le h_i \le 1$$ 分别利用 $$H^2=H$$ 与 $$H\mathbf{1}=\mathbf{1}$$ 结合 Cauchy–Schwarz；（2）证明 $$\mathrm{VIF}_k=\frac{1}{1-R_k^2}$$ 利用中心化分块矩阵 $$(X_c^\top X_c)^{-1}$$ 的 Schur 补直接把对角元写成辅助回归残差平方和 $$\mathrm{RSS}_k = (1-R_k^2)\mathrm{TSS}_k$$ 的倒数。

<h4 markdown="span">速查　四、12 月 21 日、23 日课堂补充速查</h4>

令 $$A=(X^\top X)^{-1}$$，$$d=p+1$$，$$\nu=n-d$$，$$S^2=\mathrm{RSS}/\nu$$。

-   <strong>BLUE</strong>。$$a^\top Y$$ 无偏估计 $$c^\top\beta$$ 的条件为 $$X^\top a=c$$。最小范数解 $$a_*=XAc$$，其他解多出一个与它正交的向量。
-   <strong>嵌套模型</strong>。独立约束个数 $$r=\operatorname{rank}(X_F)-\operatorname{rank}(X_R)$$。用完整模型的 $$S^2$$ 构造 $$F=(\mathrm{RSS}_R-\mathrm{RSS}_F)/(rS^2)$$。单个约束有 $$F=t^2$$。
-   <strong>区间</strong>。预定的 $$c^\top\beta$$ 用 $$t_{\nu;1-\alpha/2}S\sqrt{c^\top Ac}$$ 作半宽。全部线性组合同时覆盖时把临界值换成 $$\sqrt{d F_{d,\nu;1-\alpha}}$$。单个独立新观测用 $$t$$ 临界值和 $$S\sqrt{1+x_0^\top Ax_0}$$。
-   <strong>删点</strong>。固定模型且删点后满列秩时，留一误差 $$e_i/(1-h_i)$$。外学生化用 $$S_{(i)}^2=[\mathrm{RSS}-e_i^2/(1-h_i)]/(\nu-1)$$。
-   <strong>异方差</strong>。HC0 用 $$A X^\top\operatorname{diag}(e_i^2)X A$$ 的对角元开方，保留 OLS 系数。已知相对方差时，WLS 用方差倒数加权重拟合。有组内相关时要考虑组内交叉项。

<h3 id="L10-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-10.pdf#page=43)

**附录：原课件（Lecture 10）勘误、重复页与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述。为便于需要核对原始课程 Slides（Lecture 10，共 78 页）的读者查阅，现将原课件中的公式笔误、排版缺失、重复幻灯片及符号切换按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 10，P1–P78）逐页勘误与重复页清单</h4>

-   <strong>P5（梯度的 $$\mathbf{y}$$ 漏印与海森阵记号笔误）</strong>：原课件第一式写为 $$\frac{\partial \mathrm{RSS}(\beta)}{\partial \beta} = -2\mathbf{X}^\top( - \mathbf{X}\beta)$$，括号内漏印向量 $$\mathbf{y}$$；第二式海森阵写为 $$\frac{\partial \mathrm{RSS}(\theta)}{\partial \beta\beta^\top} = 2\mathbf{X}^\top\mathbf{X}$$，误将 $$\mathrm{RSS}(\beta)$$ 写作 $$\mathrm{RSS}(\theta)$$ 且少一阶微分符号。正文已补全为 $$-2X^\top(y - X\beta)$$ 与 $$\frac{\partial^2 \mathrm{RSS}(\beta)}{\partial \beta\,\partial \beta^\top} = 2X^\top X$$。
-   <strong>P7 与 P9（整页完全重复、矩阵记号混用及自由度差异）</strong>：P9 与 P7 内容完全重复；两页中同一公式混用了投影矩阵记号 $$H$$ 与 $$P$$（$$\Vert (I-H)Y\Vert ^2 = Y'(I-P)Y$$）；同时在 $$\operatorname{tr}(I-P) = n - \operatorname{tr}(X'X(X'X)^{-1}) = n - p$$ 中，此处的 $$p$$ 代表设计矩阵总列数（无截距或将截距并入 $$p$$ 列），与 P2、P16 中 $$p$$ 表示预测变量个数（总列数 $$p+1$$、残差自由度 $$n-p-1$$）记号口径不同。正文统一投影矩阵记号为 $$H$$，并明确区分设计矩阵总列数 $$d$$（含截距时 $$d=p+1$$）。
-   <strong>P10（英语缺词与截距项省略）</strong>：首句写为 “We first the linear model”（漏印动词 <em>fit</em>）；预测公式 $$\hat{y}_0 = \hat{\beta}_1 x_{01} + \dots + \hat{\beta}_p x_{0p}$$ 与 P11 的 $$\hat{y}_i$$ 公式省略了 P2 模型中的截距项 $$\hat{\beta}_0$$。正文已补全截距项。
-   <strong>P12 与 P14（拟合向量帽子符号漏印）</strong>：P12 末条写为 “The resulting estimate $$\mathbf{y}$$ is hence...”，P14 首条写为 “the fitted values $$\mathbf{y} = \mathbf{X}\hat{\beta}$$”，两处 $$\mathbf{y}$$ 均漏印估计帽子符号，应为 $$\hat{\mathbf{y}}$$。
-   <strong>P17（期望式括号与除号错位）</strong>：原课件写为 $$E((TSS - RSS/p) = \sigma^2$$，既漏了闭合右括号，又将 $$/p$$ 放在括号内仅除 $$RSS$$。正文已修正为 $$\mathbb{E}\big((\mathrm{TSS} - \mathrm{RSS})/p\big) = \sigma^2$$（原页第三条公式写法正确）。
-   <strong>P19–P21（与 P10–P11 大段重复及标点笔误）</strong>：P19–P20 重复了 P10 的前三条与第四条内容（且 P19 预测公式误排为 $$+\dots,\hat{\beta}_p x_{0p}$$），P21 与 P11 完全重复。正文 Module 2 已将其平滑压缩为承接回顾，避免冗余重复。
-   <strong>P23–P24（插图缺失与英文拼写笔误）</strong>：P23 提及 “the variability seen in the figure above”，P24 提及 “displayed in the figure”，但原课件中并未附上该多实验室测量散点/箱线图；此外 P24 存在拼写笔误 “devitions”（应为 deviations）。正文已补充完整的多实验室单因素模型与哑变量回归推导。
-   <strong>P26 与 P28（报纸广告的双侧 $$p$$ 值和拼写）</strong>。P26 简单回归中报纸广告一行给出 $$t=3.30$$，却写了 $$p<0.0001$$。含截距，$$n=200$$，按表中舍入的 $$t$$ 值复算，$$2\mathbb{P}(T_{198}\ge3.30)\approx0.00115$$。正文已改，仍在 $$1\%$$ 水平显著。P26 的 “simpleregression” 应分为两词，P28 的 “Tble” 应为 “Table”。
-   <strong>P30（空白项目符号）</strong>：页末多出一个空置的蓝色项目圆点。
-   <strong>P33–P34（跨页断句重复）</strong>：P33 末句截断为 “In the case of a multiple regression model.”，该半句在 P34 首条又被完整重复了一遍，第二条才接出多元回归画 $$e_i$$ 对 $$\hat{y}_i$$ 的正句。
-   <strong>P41（英文拼写笔误）</strong>：第二条写为 “blood pressues”（应为 blood pressures）。
-   <strong>P46–P47（拼写笔误与方差符号 $$\sigma$$ 漏印）</strong>：P46 首条写为 “transorm”（应为 transform）；P47 首条写为 “Sometime,”（应为 Sometimes），且 “with variance 2” 中漏印了希腊字母 $$\sigma$$（仅显示上标 $$2$$，由下文 $$\sigma_i^2 = \sigma^2/n_i$$ 可确认原意为 $$\sigma^2$$）。正文已补全为 $$\sigma^2$$。
-   <strong>P52 与 P58（词语重复及行内记号重名）</strong>：P52 第二条误排 “high leverage high leverage”，P58 末条误排 “high leverage leverage”；此外 P58 表达式 $$h_i = h_i' h_i = \sum_{j=1}^n h_{ij}^2$$ 同时用 $$h_i$$ 表示标量对角元与列向量，正文将第 $$i$$ 列向量加粗记为 $$\boldsymbol{h}_i$$ 以消歧义。
-   <strong>P57 与 P59（参数计数记号切换）</strong>：P57 手写标注 $$X$$ 维度为 $$n\times p$$（此时 $$p$$ 含截距列），而 P59 平均杠杆公式改写为 $$\bar{h} = (k+1)/n$$（改用 $$k$$ 表示自变量个数）。正文已在导言符号约定与对应章节中明确说明。
-   <strong>P65 与 P68（英文拼写笔误）</strong>：P65 存在 “collinearty”（应为 collinearity）及断行连字符 “multi- collinearity”；P68 末句误排为 “repressing the $$k$$th predictor”（应为 regressing）。
-   <strong>P70–P73（表格碎字、符号漏印负号及 $$p$$-值四舍五入差异）</strong>：P70 首条写为 “for an individuals)”（语法与多余右括号）；P71 表格左上角残留多余文字碎片 “ing”；<strong>P71 Mod 1 中 `age` 的回归系数误印为正值 $$2.292$$</strong>（同行的标准误为 $$0.672$$、$$t$$-统计量为 $$-3.407$$，与 <em>ISLR</em> Table 3.11 核对可知真实系数为 $$-2.292$$，原表漏印负号）；此外 Mod 2 中 `limit` 的 $$p$$-值在 P71 表中记为 $$0.702$$，而 P73 正文文字写作 $$0.701$$。正文已将 `age` 系数修正为 $$-2.292$$，并按 P71 表格标注 $$0.702$$（同时注明 P73 的 $$0.701$$）。
-   <strong>P75–P77（R 代码排版截断与语法笔误）</strong>：P75 写为 “it vector gives us back the vector”；P76 末句矩阵输出最后一行 `[2,] 2 4` 被页底裁切，且前面存在重复词 “Before matrix() we use the matrix() function”；P77 代码行 `> Auto=read.table("Auto .data",header =T,na.strings ="?` 在右侧被截断（漏印结尾引号与右括号 `?")`），且文件名字符串内多出空格。正文代码框已给出完整可执行的规范代码。

## 10.9 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch10-01.html) · [速查与勘误](/statistics/ch10-08.html)</p>

<h3 id="hw12q7" markdown="span">HW12 第 7 题　杠杆值的上下界</h3>

设 $$X$$ 为 $$n\times(p+1)$$ 的满列秩矩阵，第一列全为 $$1$$，$$H=X(X^\top X)^{-1}X^\top=(h_{ij})$$。证明 $$0\le h_{ii}\le1$$，并证明 $$h_{ii}\ge 1/n$$。

<details class="hint" markdown="1">
<summary>查看提示</summary>

把对角元认成一个单位向量投影后的长度平方。截距列提供了一个始终存在的投影方向。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**一、将对角元写成平方范数**

由满列秩，逆矩阵存在。直接相乘得 $$H^\top=H$$ 且 $$H^2=H$$。取第 $$i$$ 个标准基向量 $$e_i$$，有

$$
h_{ii}=e_i^\top H^\top H e_i=\lVert H e_i\rVert^2\ge0.
$$

同理 $$1-h_{ii}=\lVert(I-H)e_i\rVert^2\ge0$$，故 $$h_{ii}\le1$$。

> **[杠杆值与截距（第 10 讲 P57–61）](/statistics/ch10-05.html#c165)**
>
> 上界只用到正交投影。更强的下界用到了常数向量在列空间内，投影后不变。

**二、使用截距列**

因为 $$H\mathbf 1=\mathbf 1$$，第 $$i$$ 行元素之和为 1。由 Cauchy–Schwarz 不等式，

$$
1=\left(\sum_j h_{ij}\right)^2\le n\sum_j h_{ij}^2=n(HH^\top)_{ii}=nh_{ii}.
$$

所以 $$h_{ii}\ge1/n$$。若无截距列，某个设计行可以全为零，此时相应杠杆值也为零。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 10 讲 P57–61](/statistics/ch10-05.html#L10-57) [第 10 讲 P6–9](/statistics/ch10-02.html#L10-6)</p>

<h3 id="hw15q1" markdown="span">HW15 第 1 题　最小二乘估计的联合分布与共线性</h3>

设 $$Y_i=\beta_0+\beta_1 x_i+\beta_2 z_i+\varepsilon_i$$，$$i=1,\ldots,n$$，其中 $$\varepsilon_i$$ 独立同分布于 $$N(0,\sigma^2)$$。固定向量 $$x,z$$ 满足

$$
\bar x=\bar z=0,\qquad \sum_i x_i^2=\sum_i z_i^2=S>0,\qquad
\sum_i x_i z_i=rS,\quad \vert r\vert<1.
$$

(a) 求最小二乘估计量 $$(\hat\beta_0,\hat\beta_1,\hat\beta_2)$$ 的联合分布。<br /> (b) 固定 $$S$$ 和 $$\sigma^2$$，当 $$r\to1$$ 时，比较 $$\hat\beta_1+\hat\beta_2$$ 与 $$\hat\beta_1-\hat\beta_2$$ 的方差，并解释其极限。

<details class="hint" markdown="1">
<summary>查看提示</summary>

先将斜率对应的二阶矩阵求逆。注意协方差项在加法和减法中符号相反。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**(a) 联合分布**

记 $$X=(\mathbf{1}_n,x,z)$$，$$\beta=(\beta_0,\beta_1,\beta_2)^\top$$。由中心化条件，截距列与另外两列正交，故

$$
X^\top X=
\begin{pmatrix}
n&0&0\\0&S&rS\\0&rS&S
\end{pmatrix},\qquad
\det(X^\top X)=nS^2(1-r^2)>0.
$$

由正规方程 $$X^\top X\hat\beta=X^\top Y$$，

$$
\hat\beta=\beta+(X^\top X)^{-1}X^\top\varepsilon.
$$

> **[最小二乘协方差（第 10 讲 P6–9）](/statistics/ch10-02.html#c156)**
>
> $$S>0$$ 且 $$\vert r\vert<1$$ 保证设计满秩，正态误差经线性变换仍联合正态。

因此 $$\hat\beta$$ 是正态向量的仿射变换，均值为 $$\beta$$，协方差矩阵为

$$
\operatorname{Cov}(\hat\beta)=\sigma^2(X^\top X)^{-1}X^\top X(X^\top X)^{-1}
=\sigma^2(X^\top X)^{-1}.
$$

令 $$c=\sigma^2/[S(1-r^2)]$$。对右下角的二阶矩阵求逆，得到

$$
\boxed{\begin{pmatrix}\hat\beta_0\\\hat\beta_1\\\hat\beta_2\end{pmatrix}
\sim N_3\left(
\begin{pmatrix}\beta_0\\\beta_1\\\beta_2\end{pmatrix},
\begin{pmatrix}\sigma^2/n&0&0\\0&c&-rc\\0&-rc&c\end{pmatrix}
\right).}
$$

> **[方差膨胀因子（第 10 讲 P66–69）](/statistics/ch10-06.html#c167)**
>
> 以一个解释变量回归另一个时，决定系数为 $$r^2$$。单个斜率的方差膨胀为原来的 $$1/(1-r^2)$$ 倍，但两者的协方差也同时改变。

**(b) 和与差的方差**

两个斜率估计量的方差均为 $$c$$，协方差为 $$-rc$$。因此

$$
\begin{align*}
\operatorname{Var}(\hat\beta_1+\hat\beta_2)&=2c-2rc=\frac{2\sigma^2}{S(1+r)}
\xrightarrow{r\to1^-}\boxed{\frac{\sigma^2}{S}},\\[3pt]
\operatorname{Var}(\hat\beta_1-\hat\beta_2)&=2c+2rc=\frac{2\sigma^2}{S(1-r)}
\xrightarrow{r\to1^-}\boxed{+\infty}.
\end{align*}
$$

将回归中的两项改写为

$$
\beta_1x+\beta_2z=(\beta_1+\beta_2)\frac{x+z}{2}
                 +(\beta_1-\beta_2)\frac{x-z}{2}.
$$

由于 $$(x+z)^\top(x-z)=S-S=0$$，两个新解释变量正交，平方范数分别为 $$S(1+r)/2$$ 和 $$S(1-r)/2$$。当 $$r\to1$$，前者趋于 $$S$$，后者趋于零。于是斜率之和仍可稳定估计，而数据越来越难区分两个斜率的贡献。当 $$r=1$$ 时，$$x=z$$，条件均值为 $$\beta_0\mathbf{1}_n+(\beta_1+\beta_2)x$$，斜率之差无法识别。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 10 讲 P62–65](/statistics/ch10-06.html#L10-62) [第 10 讲 P66–69](/statistics/ch10-06.html#L10-66) [第 10 讲 P6–9](/statistics/ch10-02.html#L10-6)</p>

<h3 id="hw15q2" markdown="span">HW15 第 2 题　利用 R² 检验回归的整体显著性</h3>

设 $$Y=X\beta+\varepsilon$$，其中 $$\varepsilon\sim N_n(0,\sigma^2 I_n)$$，$$X$$ 为固定的 $$n\times(p+1)$$ 满列秩矩阵，第一列为 $$\mathbf{1}_n$$，$$\beta=(\beta_0,\ldots,\beta_p)^\top$$，$$2\le p<n-1$$。最小二乘回归报告只给出了 $$n$$、$$p$$ 和

$$
R^2=1-\frac{\sum_i(Y_i-\hat Y_i)^2}{\sum_i(Y_i-\bar Y)^2}.
$$

仅用这三个数检验 $$H_0:\beta_1=\cdots=\beta_p=0$$ 对 $$H_1:$$ 至少一个斜率非零。推导统计量在 $$H_0$$ 下的精确分布，并给出显著性水平为 $$\alpha$$ 的拒绝规则。

<details class="hint" markdown="1">
<summary>查看提示</summary>

把只含截距的模型看成约化模型。分子自由度等于从约化模型到完整模型新增的参数个数。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**1. 构造统计量**

在 $$H_0$$ 下，模型只含截距，拟合值为 $$\bar Y\mathbf{1}_n$$。加入 $$p$$ 个解释变量后，拟合值变为 $$\hat Y$$。记两个模型的残差平方和分别为

$$
\mathrm{TSS}=\sum_i(Y_i-\bar Y)^2,\qquad
\mathrm{RSS}=\sum_i(Y_i-\hat Y_i)^2.
$$

加入解释变量使残差平方和减少了 $$\mathrm{TSS}-\mathrm{RSS}=R^2\,\mathrm{TSS}$$。用每个新增参数对应的平均减少量除以完整模型的残差均方，得到

$$
\boxed{F=\frac{(\mathrm{TSS}-\mathrm{RSS})/p}{\mathrm{RSS}/(n-p-1)}
=\frac{R^2/p}{(1-R^2)/(n-p-1)}
=\frac{n-p-1}{p}\frac{R^2}{1-R^2}.}
$$

> **[整体 F 检验（第 10 讲 P16–18）](/statistics/ch10-03.html#c158)**
>
> 零假设一次限制 $$p$$ 个斜率，截距仍可估计。因此分子自由度是 $$p$$，分母则扣除全部 $$p+1$$ 个系数。

**2. 推导精确零分布**

令 $$H=X(X^\top X)^{-1}X^\top$$，$$J=\mathbf{1}_n\mathbf{1}_n^\top/n$$。两者分别投影到 $$X$$ 的列空间和常数向量空间。由于 $$X$$ 含截距列，$$HJ=JH=J$$。于是

$$
I_n-J=\underbrace{(H-J)}_{A}+\underbrace{(I_n-H)}_{B},\qquad AB=0.
$$

$$A,B$$ 都是对称幂等矩阵，分别投影到去掉截距方向后的回归子空间和完整模型的残差子空间。由于 $$\operatorname{rank}(H)=p+1$$，$$\operatorname{rank}(J)=1$$，有

$$
\operatorname{rank}(A)=\operatorname{tr}(H-J)=p,\qquad
\operatorname{rank}(B)=\operatorname{tr}(I_n-H)=n-p-1.
$$

由 $$\hat Y=HY$$ 和 $$\bar Y\mathbf{1}_n=JY$$ 可知 $$\mathrm{TSS}=Y^\top(I_n-J)Y$$，$$\mathrm{RSS}=Y^\top BY$$。在 $$H_0$$ 下，$$Y=\beta_0\mathbf{1}_n+\varepsilon$$，且 $$A\mathbf{1}_n=B\mathbf{1}_n=0$$。令 $$Z=\varepsilon/\sigma\sim N_n(0,I_n)$$，则

$$
U=\frac{\mathrm{TSS}-\mathrm{RSS}}{\sigma^2}=Z^\top AZ,\qquad
V=\frac{\mathrm{RSS}}{\sigma^2}=Z^\top BZ.
$$

> **[正交投影（第 10 讲 P6–9）](/statistics/ch10-02.html#c156)**
>
> 两块子空间互相垂直，正态误差在正交基下的坐标相互独立。仅仅知道二次型的期望，还不能断言两个平方和独立。

分别取 $$A,B$$ 像空间的标准正交基，再补上 $$\mathbf{1}_n/\sqrt n$$，便得到 $$\mathbb R^n$$ 的一组标准正交基。$$Z$$ 在这组基下的坐标仍为相互独立的标准正态变量。$$U,V$$ 各自是其中互不重叠的两组坐标的平方和，所以

$$
U\sim\chi^2_p,\qquad V\sim\chi^2_{n-p-1},\qquad U\perp V.
$$

由 $$F$$ 分布的定义，$$\displaystyle F=\frac{U/p}{V/(n-p-1)}\sim F_{p,n-p-1}$$，该分布对有限样本精确成立。

**3. 拒绝规则**

记 $$q$$ 为 $$F_{p,n-p-1}$$ 分布的 $$1-\alpha$$ 分位数。$$F$$ 随 $$R^2$$ 严格递增，故当且仅当

$$
\boxed{F>q\qquad\Longleftrightarrow\qquad R^2>\frac{p q}{n-p-1+p q}}
$$

时拒绝 $$H_0$$。在 $$H_0$$ 下，拒绝概率恰为 $$\alpha$$。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 10 讲 P16–18](/statistics/ch10-03.html#L10-16) [第 10 讲 P6–9](/statistics/ch10-02.html#L10-6) [第 9 讲 P44–48](/statistics/ch09-05.html#L9-44)</p>
