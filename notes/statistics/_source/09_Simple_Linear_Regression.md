---
layout: note
kind: note
title: "第九章　一元线性回归"
course: statistics
order: 9
date: 2027-01-01
---

## 9.1 导学与复习提示

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=3) · [速查与勘误](/statistics/ch09-08.html) · [精选作业](/statistics/ch09-09.html)</p>

<h3 id="L9-1" markdown="span">P1　一元线性回归（Linear Models I）</h3>

**导言：从“无模型假定的几何拟合”到“正态回归的全套精确推断”**

<p class="muted" markdown="span">Lecture 9 Roadmap &amp; Notation Conventions</p>

同学们好！欢迎来到 <strong>Lecture 9: Linear Models I（线性回归模型 I）</strong>。

在上一讲（Lecture 8）中，我们通过方差分析（ANOVA）研究了“离散分组协变量”如何影响正态总体均值。今天，我们把协变量升级为连续变量 $$X$$，研究统计学与机器学习中最核心、最常青的监督学习模型——<strong>一元线性回归（Simple Linear Regression）</strong>。

理解本讲 59 页的关键，在于看清“三层递进的统计阶梯”：

1.  <strong>第一层（纯几何拟合，P2–P15）</strong>：不对误差作任何概率假定，仅以最小化残差平方和 $$\mathrm{RSS}$$ 寻找最佳拟合直线 $$\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$$；
2.  <strong>第二层（二阶矩模型与 BLUE，P16–P25）</strong>：引入 $$\mathbb{E}(\varepsilon_i)=0$$、同方差 $$\operatorname{Var}(\varepsilon_i)=\sigma^2$$ 与不相关假定，通过 <strong>Gauss–Markov 定理</strong>证明最小二乘估计量正是方差最小的线性无偏估计（BLUE），并由此指导最优实验设计；
3.  <strong>第三层（正态误差与完整推断，P26–P59）</strong>：进一步假设 $$\varepsilon_i \overset{\mathrm{i.i.d.}}{\sim} N(0,\sigma^2)$$，利用正交投影矩阵建立 $$\hat{\beta}$$ 与 $$S^2$$ 的独立性与精确抽样分布（Theorem 11.3.3），进而全面解锁系数 $$t$$ 检验、$$\mathrm{RSE}$$ 与 $$R^2$$ 模型评价、均值置信区间、新观测预测区间，以及贯穿整条回归直线的 <strong>Working–Hotelling 同时置信带</strong>！

下面这张全景知识地图帮你一眼串联起全讲 59 页、6 大模块的逻辑脉络：

![一元线性回归知识结构图 · 图 1](fig/lecture-09-01.png){: width="1501" height="926" loading="lazy" decoding="async" }

<div class="custom" markdown="1">

**易错　全讲符号约定、教材切换与分位数记号提醒**

本讲融合了 <em>ISLR</em>（Ch. 3）与 Casella &amp; Berger《<em>Statistical Inference</em>》（Sec. 11.3）两套体系，以下四个记号细节在复习与做题时务必看清：

1.  <strong>分位数上下侧约定（与 Lecture 8 相反！）</strong>：本讲（P51, P53, P54, P55, P59）统一采用<strong>下侧累积概率（lower quantile）</strong>记号：$$t_{\nu, p}$$ 与 $$F_{\nu_1,\nu_2, p}$$ 分别表示 $$P(T \le t_{\nu,p}) = p$$ 与 $$P(W \le F_{\nu_1,\nu_2,p}) = p$$。因此置信度为 $$1-\alpha$$ 的双侧 $$t$$ 临界值写作 $$t_{n-2,\,1-\alpha/2}$$，Working–Hotelling 置信带常数写作 $$M_\alpha = \sqrt{2F_{2, n-2,\, 1-\alpha}}$$。

2.  <strong>平方和缩写的多义性（极易混淆！）</strong>：

    -   <em>ISLR</em> 记号（P12, P43, P45）：$$\mathrm{RSS} = \sum_{i=1}^n (y_i - \hat{y}_i)^2$$ 表示<strong>残差平方和</strong>（Residual Sum of Squares），$$\mathrm{TSS} = \sum_{i=1}^n (y_i - \bar{y})^2$$ 表示总平方和；
    -   经典数理统计记号（P41, P48）：$$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$$，其中 $$\mathrm{SST} = \mathrm{TSS}$$，$$\mathrm{SSE} = \mathrm{RSS}$$（误差/残差平方和），而 $$\mathrm{SSR} = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2$$ 表示<strong>回归平方和</strong>（Regression Sum of Squares）。切勿把 $$\mathrm{SSR}$$ 与 $$\mathrm{RSS}$$ 混为一谈！

3.  <strong>随机变量 $$Y_i$$ 与观测值 $$y_i$$ 的大小写区分</strong>：在推导纯几何最小二乘解时常用小写观测值 $$(x_i,y_i)$$，而在讨论估计量 $$\hat{\beta}_0, \hat{\beta}_1$$、残差 $$\hat{\varepsilon}_i$$ 的期望、方差与抽样分布时，应将其视为随机变量 $$Y_i$$ 的函数（设计阵中的 $$x_i$$ 在条件正态模型下仍视为固定常数）。

4.  <strong>误差方差的两种常用估计量</strong>：MLE 为 $$\hat{\sigma}^2 = \frac{1}{n}\mathrm{RSS}$$（有偏），而无偏估计量为 $$S^2 = \frac{1}{n-2}\mathrm{RSS} = \mathrm{RSE}^2$$。构造精确 $$t$$ 统计量、置信区间和预测区间时，分母必须使用无偏版本 $$S$$，自由度为 $$n-2$$（而非 $$n-1$$）。

</div>

<h3 id="L9-guide" markdown="span">导学与复习提示</h3>

-   内容范围：全讲共 59 页（<strong>P1–P59</strong>），主讲：周晓华（Xiao-Hua Zhou）。
-   六个模块依次讲最小二乘、Gauss–Markov 定理与实验设计、正态回归、系数检验与模型评估、区间预测和同时置信带。推导及例题按课件顺序编排，原课件勘误见文末。

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW12 Q2–6、HW14 Q1–5。重点练截距 BLUE、最优设计、过原点拟合、正态 MLE、中心化、系数检验、残差正交、$$R^2$$ 和均值响应区间。课件 P23、P24、P32、P41、P47 均需会证明。</p>

<p class="review crimson" markdown="span"><strong>考点提示</strong> 无截距回归，要求计算 OLS 斜率和误差方差的无偏估计（P11–13、P30–33 的变式）、斜率置信区间（P39–40 的变式），以及新观测预测区间（P52–53 的变式）。</p>

<p class="review slate" markdown="span"><strong>公式整理</strong> 复习时可串联带截距 OLS（P10–15）、系数方差与协方差（P30–40）、平方和与 $$R^2$$（P41–48），以及预测区间（P52–53）。</p>

<p class="review teal" markdown="span"><strong>课堂要求</strong> 12 月 14 日要求自证 P32。12 月 21 日讲完 P34–53，P47 的两个相关系数等式均要会证。P54–59 的同时区间与置信带未展开，保留推导供查阅，老师未明确说不考。</p>

<p class="review crimson" markdown="span"><strong>考试提醒</strong> 12 月 14 日课上，老师说期末以期中后的内容为主，期中前的内容也可能出一道题，难度与期中相近。</p>

<h3 id="L9-modules" markdown="span">按课件页码阅读</h3>

-   [P2–15　线性模型引言、广告实例与最小二乘拟合](/statistics/ch09-02.html)
-   [P16–25　最优线性无偏估计（BLUE）与最优实验设计](/statistics/ch09-03.html)
-   [P26–38　正态误差模型、MLE 与抽样分布 Theorem 11.3.3](/statistics/ch09-04.html)
-   [P39–48　系数检验、残差标准误（RSE）与拟合优度 $$R^2$$](/statistics/ch09-05.html)
-   [P49–53　均值响应的置信区间与新观测的预测区间](/statistics/ch09-06.html)
-   [P54–59　同时估计与 Working–Hotelling 同时置信带](/statistics/ch09-07.html)

<details class="review-list" markdown="1">
<summary>重点页码（14 处）</summary>

-   [P8–10　一元线性回归模型与常用记号 $$S_{xx}, S_{yy}, S_{xy}$$](/statistics/ch09-02.html#L9-8)
-   [P11–13　最小二乘法（Least Squares）的纯数学求解](/statistics/ch09-02.html#L9-11)
-   [P14–15　垂直距离 vs. 水平距离最小二乘，以及拟合的统计局限性](/statistics/ch09-02.html#L9-14)
-   [P16–17　Gauss–Markov 统计模型与线性无偏估计类](/statistics/ch09-03.html#L9-16)
-   [P18–21　Lemma 11.2.7 及其求解 $$\hat{\beta}_1$$ 为 BLUE 的完整推导](/statistics/ch09-03.html#L9-18)
-   [P22–23　BLUE 的三维几何图像、$$\hat{\beta}_0$$ 的 BLUE 证明与 Gauss–Markov 定理](/statistics/ch09-03.html#L9-22)
-   [P24–25　最优实验设计（Experimental Design）与 Advertising 拟合结果](/statistics/ch09-03.html#L9-24)
-   [P30–33　正态误差下的 MLE、残差方差与 P32 作业完整推导](/statistics/ch09-04.html#L9-30)
-   [P34–38　Theorem 11.3.3：精确抽样分布与矩阵投影完整证明](/statistics/ch09-04.html#L9-34)
-   [P39–40　系数标准误（Standard Errors）与 $$t$$ 检验](/statistics/ch09-05.html#L9-39)
-   [P41–43　平方和分解（$$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$$）与残差标准误（RSE）](/statistics/ch09-05.html#L9-41)
-   [P44–48　$$R^2$$ 统计量解析及其与相关系数平方 $$r^2$$ 的等价证明](/statistics/ch09-05.html#L9-44)
-   [P49–51　均值响应 $$\mathbb{E}(Y \mid X = x_0) = \beta_0 + \beta_1 x_0$$ 的点估计与置信区间](/statistics/ch09-06.html#L9-49)
-   [P52–53　新观测值 $$Y_0$$ 的预测区间（Prediction Interval）](/statistics/ch09-06.html#L9-52)

</details>

<h3 id="L9-cards" markdown="span">知识卡索引</h3>

-   [定义　中心化平方和与交叉乘积和记号（P10）](/statistics/ch09-02.html#c138)
-   [定义　残差与最小二乘准则（RSS，P12）](/statistics/ch09-02.html#c139)
-   [定义　线性回归的二阶矩统计模型（P16）](/statistics/ch09-03.html#c140)
-   [结论　Lemma 11.2.7（Casella &amp; Berger，P18）](/statistics/ch09-03.html#c141)
-   [定义　条件正态模型（Conditional Normal Model，P27）](/statistics/ch09-04.html#c142)
-   [结论　二维正态分布诱导出条件线性正态回归模型（P28–P29）](/statistics/ch09-04.html#c143)
-   [结论　Theorem 11.3.3（Casella &amp; Berger，P34）](/statistics/ch09-04.html#c144)
-   [结论　斜率显著性的精确 $$t$$ 检验（P40）](/statistics/ch09-05.html#c145)
-   [结论　回归平方和分解恒等式（P41, P48）](/statistics/ch09-05.html#c146)
-   [定义　残差标准误（Residual Standard Error, RSE，P42–P43）](/statistics/ch09-05.html#c147)
-   [定义　决定系数 $$R^2$$（P45–P46）](/statistics/ch09-05.html#c148)
-   [结论　决定系数与样本相关系数的等价定理（P47–P48）](/statistics/ch09-05.html#c149)
-   [结论　均值响应估计量分布与精确置信区间（P49–P51）](/statistics/ch09-06.html#c150)
-   [定义　预测区间的严格定义（Prediction Interval，P52）](/statistics/ch09-06.html#c151)
-   [结论　Theorem 11.3.6（Working–Hotelling 同时置信带，Casella &amp; Berger，P55）](/statistics/ch09-07.html#c152)
-   [结论　关键代数引理（P55）](/statistics/ch09-07.html#c153)

## 9.2 广告数据与最小二乘拟合

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=5) · [本讲导学](/statistics/ch09-01.html) · [速查与勘误](/statistics/ch09-08.html) · [精选作业](/statistics/ch09-09.html)</p>

<p id="L9-m1" class="stats-module" markdown="span">模块 1　·　P2–15　·　Introduction, Advertising Example &amp; Least Squares Fitting</p>

本模块对应第 2 至 15 页（P2–P15）。我们先从监督学习的视角认识线性回归模型的核心地位，通过经典的广告投放与销量（Advertising）数据提出线性模型需要回答的八类实际问题，随后正式引入一元线性回归模型、中心化平方和记号 $$S_{xx}, S_{yy}, S_{xy}$$，并从纯数学最优化角度严格推导最小二乘估计量（含二阶 Hessian 矩阵验证），最后对比垂直距离与水平距离最小二乘的几何差异。

<h3 id="L9-2" markdown="span">P2–7　线性模型引言与广告销量（Advertising）核心问题</h3>

在统计学习与机器学习中，<strong>线性回归模型（Linear Regression Model）</strong>是一种针对定量响应变量（quantitative response）的经典<strong>有监督学习（supervised learning）</strong>方法（P2）。尽管结构简洁，它历经百年仍在统计建模与机器学习中占据核心地位，同时也是众多现代非线性、正则化与深度学习方法的基石（jumping-off point）。

<div class="example" markdown="1">

<h4 markdown="span">例题　广告预算与产品销量（Advertising Data，P3–P7）</h4>

某数据集记录了 $$n = 200$$ 个不同市场中某产品的销量（`sales`，单位：千件）以及对应的三种媒体广告预算（单位：千美元）：电视（`TV`）、广播（`radio`）与报纸（`newspaper`）。作为数据科学家或营销顾问，我们需要基于这组数据回答关于广告投入与销量之间关系的一系列关键决策问题。

</div>

围绕这一实证背景，P4–P7 系统梳理了线性回归模型能够回答的<strong>八个核心问题</strong>：

1.  <strong>是否存在关联？</strong>（P4）广告预算与销量之间究竟有没有关系？
2.  <strong>证据是否充分？</strong>（P4）数据是否提供了广告支出与销量关联的统计学证据？如果证据很弱，或许就不该把钱花在广告上。
3.  <strong>关联有多强？</strong>（P4）如果存在关系，这种关系的强弱程度如何量化？
4.  <strong>哪些媒体真正起作用？</strong>（P5）当同时在三种媒体投放广告时，如何把 TV、radio、newspaper 各自的独立效应拆解出来？
5.  <strong>效应估计得有多精准？</strong>（P5）某种媒体每多投入 1 美元，销量平均增加多少？我们对这一增量的估计精度有多高？
6.  <strong>未来销量的预测精度如何？</strong>（P6）给定任意组合的 TV、radio、newspaper 预算，我们预测的销量是多少，预测误差有多大？
7.  <strong>媒体之间是否存在协同效应？</strong>（P6）例如在电视和广播各投 10,000 美元 所带来的销量，是否高于把 20,000 美元 全部投给单一媒体？营销学中称为<strong>协同效应（synergy effect）</strong>，统计学中称为<strong>交互作用（interaction effect）</strong>。
8.  <strong>关系是否是线性的？</strong>（P7）如果广告投入与销量近似呈直线关系，线性回归直接适用；若呈非线性，我们仍可通过对预测变量或响应变量作函数变换（如对数、多项式或 Box–Cox 变换）将其转化为线性回归框架。

<h3 id="L9-8" markdown="span">P8–10　一元线性回归模型与常用记号 $$S_{xx}, S_{yy}, S_{xy}$$ <small class="priority key">重点</small></h3>

我们先从最基础的情形出发——<strong>一元线性回归（Simple Linear Regression，P8–P9）</strong>，即用单个预测变量（predictor variable）$$X$$ 来预测定量响应变量 $$Y$$，假定两者之间近似满足线性关系：

$$
Y \approx \beta_0 + \beta_1 X,
$$

其中符号 $$\approx$$ 读作“近似建模为（is approximately modeled as）”。在方程中，$$\beta_0$$ 和 $$\beta_1$$ 是两个未知常数，分别代表直线的<strong>截距（intercept）</strong>与<strong>[斜率（slope）](/statistics/ch09-02.html#c139)</strong>，统称为模型系数（model coefficients）或参数（parameters）。例如以 $$X$$ 表示 TV 广告预算、$$Y$$ 表示销量，将销量对 TV 回归可写作 $$\mathrm{sales} \approx \beta_0 + \beta_1\,\mathrm{TV}$$。

<div id="c138" class="definition" markdown="1">

<h4 markdown="span">定义　中心化平方和与交叉乘积和记号（P10）</h4>

设观测数据为 $$n$$ 对样本 $$(x_1, y_1), \dots, (x_n, y_n)$$，记样本均值为 $$\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$$ 与 $$\bar{y} = \frac{1}{n}\sum_{i=1}^n y_i$$。定义以下三个贯穿全讲的核心记号：

$$
S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2, \qquad
  S_{yy} = \sum_{i=1}^n (y_i - \bar{y})^2, \qquad
  S_{xy} = \sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}).
$$

</div>

<div class="supp" markdown="1">

**直觉　手算与推导必备的 $$S_{xx}, S_{xy}$$ 恒等变形**

由于 $$\sum_{i=1}^n (x_i - \bar{x}) = 0$$ 且 $$\sum_{i=1}^n (y_i - \bar{y}) = 0$$，在实际代数化简中以下等价写法极为常用（请务必熟记）：

$$
\begin{align*}
  S_{xx} &= \sum_{i=1}^n x_i^2 - n\bar{x}^2 = \sum_{i=1}^n x_i(x_i - \bar{x}), \\
  S_{xy} &= \sum_{i=1}^n x_i(y_i - \bar{y}) = \sum_{i=1}^n (x_i - \bar{x})y_i = \sum_{i=1}^n x_i y_i - n\bar{x}\bar{y}.
\end{align*}
$$

特别地，只要自变量取值并非全同（即存在 $$x_i \ne x_j$$），就有严格不等式 $$S_{xx} > 0$$。

</div>

<h3 id="L9-11" markdown="span">P11–13　最小二乘法（Least Squares）的纯数学求解 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW12 Q4 过原点时 $$\hat y_i=\sum_j (x_i x_j/\sum_k x_k^2)y_j$$。HW14 Q3 带截距时由正规方程证明 $$\sum e_i=\sum x_i e_i=0$$。</p>

<p class="review crimson" markdown="span"><strong>过原点回归</strong> 过原点时，直接最小化 $$\sum_i(y_i-\beta_1x_i)^2$$，得 $$\hat\beta_1=\sum_i x_i y_i/\sum_i x_i^2$$。</p>

我们首先介绍的估计方法<strong>不对观测数据 $$(x_i, y_i)$$ 作任何统计分布假设</strong>（P11），完全把它视为一个几何与微积分优化问题：给定 $$n$$ 对观测点 $$(x_1, y_1), \dots, (x_n, y_n)$$（在广告例中 $$n = 200$$），寻找一条直线 $$\hat{y} = \hat{\beta}_0 + \hat{\beta}_1 x$$，使其在某种度量下尽可能贴近全部 $$n$$ 个数据点。

<div id="c139" class="definition" markdown="1">

<h4 markdown="span">定义　残差与最小二乘准则（RSS，P12）</h4>

对给定的候选参数 $$(\beta_0, \beta_1)$$，第 $$i$$ 个观测的拟合值为 $$\hat{y}_i = \hat{\beta}_0 + \hat{\beta}_1 x_i$$（对应估计点处），而第 $$i$$ 个<strong>残差（residual）</strong>定义为观测值与预测值之差：

$$
e_i = y_i - (\beta_0 + \beta_1 x_i) \qquad (\text{拟合处记为 } e_i = y_i - \hat{y}_i).
$$

最常用的贴近度准则——<strong>残差平方和（Residual Sum of Squares, RSS）</strong>定义为

$$
\mathrm{RSS}(\beta_0, \beta_1) = \sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i)^2 = \sum_{i=1}^n e_i^2.
$$

记 $$\beta = (\beta_0, \beta_1)^T$$，则<strong>最小二乘估计（Least Squares Estimators, LSEs）</strong>定义为

$$
\hat{\beta} = \operatorname*{arg\,min}_{\beta \in \mathbb{R}^2} \mathrm{RSS}(\beta).
$$

</div>

<aside class="stats-lab" id="lab-L9-11" data-lab="L9-11" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>把直线转到哪里，残差平方和最小？</h4>

固定截距为 0。转动直线，观察五个点到直线的竖直距离，找出平方和最小的位置。

<div data-experiment hidden>
<div data-control><label>候选斜率 b <output for="control-L9-11"></output><input type="range" id="control-L9-11" min="-10" max="20" step="1" value="0"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

横坐标依次为 −2、−1、0、1、2，纵坐标为 −1、−2、0、2、1。两组均值都为 0。RSS = 10b²−16b+10 = 10(b−0.8)²+3.6。在这里，两组数据已中心化，所以放开截距也会得到同一个最优斜率。

[相关知识卡　残差与最小二乘准则（RSS，P12）](/statistics/ch09-02.html#c139)

</details>

</aside>

P13 给出了最小化 $$\mathrm{RSS}(\beta)$$ 的一阶偏导数与最终闭式解。下面我们补全从偏导数方程组到唯一全局极小值的完整推导过程：

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**第一步：求一阶偏导数并令其为零（正规方程组）。**

对 $$\mathrm{RSS}(\beta_0, \beta_1) = \sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i)^2$$ 分别关于 $$\beta_0$$ 和 $$\beta_1$$ 求偏导：

$$
\begin{align*}
  \frac{\partial \mathrm{RSS}(\beta)}{\partial \beta_0} &= -2 \sum_{i=1}^n \bigl(y_i - (\beta_0 + \beta_1 x_i)\bigr) = 0, \\
  \frac{\partial \mathrm{RSS}(\beta)}{\partial \beta_1} &= -2 \sum_{i=1}^n x_i \bigl(y_i - (\beta_0 + \beta_1 x_i)\bigr) = 0.
\end{align*}
$$

由第一式两边同除以 $$-2n$$，立刻得到

$$
\bar{y} - \hat{\beta}_0 - \hat{\beta}_1 \bar{x} = 0 \implies \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}.
$$

注意这意味着最小二乘拟合直线<strong>必定经过样本中心 $$(\bar{x}, \bar{y})$$</strong>。

**第二步：代入消元求解 $$\hat{\beta}_1$$。**

将 $$\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}$$ 代入第二式（除以 $$-2$$ 后）：

$$
\sum_{i=1}^n x_i \bigl[(y_i - \bar{y}) - \hat{\beta}_1 (x_i - \bar{x})\bigr] = 0.
$$

因为 $$\sum_{i=1}^n \bar{x}(y_i - \bar{y}) = \bar{x}\sum_{i=1}^n (y_i - \bar{y}) = 0$$ 且 $$\sum_{i=1}^n \bar{x}(x_i - \bar{x}) = 0$$，可将括号外的 $$x_i$$ 中心化为 $$x_i - \bar{x}$$：

$$
\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}) - \hat{\beta}_1 \sum_{i=1}^n (x_i - \bar{x})^2 = 0.
$$

当 $$S_{xx} > 0$$（即 $$x_1, \dots, x_n$$ 不全相等）时，唯一驻点为

$$
\hat{\beta}_1 = \frac{\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})}{\sum_{i=1}^n (x_i - \bar{x})^2} = \frac{S_{xy}}{S_{xx}}, \qquad
  \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}.
$$

**第三步：验证二阶条件（唯一全局极小值）。**

计算 $$\mathrm{RSS}(\beta_0, \beta_1)$$ 的二阶 Hessian 矩阵：

$$
\mathbf{H} =
  \begin{pmatrix}
    \dfrac{\partial^2 \mathrm{RSS}}{\partial \beta_0^2} & \dfrac{\partial^2 \mathrm{RSS}}{\partial \beta_0 \partial \beta_1} \\[10pt]
    \dfrac{\partial^2 \mathrm{RSS}}{\partial \beta_1 \partial \beta_0} & \dfrac{\partial^2 \mathrm{RSS}}{\partial \beta_1^2}
  \end{pmatrix}
  = 2
  \begin{pmatrix}
    n & \sum_{i=1}^n x_i \\[4pt]
    \sum_{i=1}^n x_i & \sum_{i=1}^n x_i^2
  \end{pmatrix}.
$$

其一阶顺序主子式 $$2n > 0$$，二阶行列式为

$$
\det(\mathbf{H}) = 4\Bigl(n\sum_{i=1}^n x_i^2 - \Bigl(\sum_{i=1}^n x_i\Bigr)^2\Bigr) = 4n \Bigl(\sum_{i=1}^n x_i^2 - n\bar{x}^2\Bigr) = 4n S_{xx} > 0.
$$

因此 $$\mathbf{H}$$ 为常值严格正定矩阵，$$\mathrm{RSS}(\beta_0, \beta_1)$$ 严格凸，故 $$(\hat{\beta}_0, \hat{\beta}_1)$$ 为<strong>唯一全局极小值点</strong>。 $$\square$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW14 第 1 题　回归变量中心化](/statistics/ch09-09.html#hw14q1)</p>

<h3 id="L9-14" markdown="span">P14–15　垂直距离 vs. 水平距离最小二乘，以及拟合的统计局限性 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>测量误差</strong> 测量误差题的特例涉及两种回归方向。本节的垂直与水平最小二乘用于对照。</p>

$$\mathrm{RSS}$$ 只是度量数据点到直线 $$c + dx$$ 距离的众多合理方式之一（P14）。如果我们不用<strong>垂直距离（vertical distance）</strong> $$\vert y_i - \hat{y}_i\vert$$，而是改用<strong>水平距离（horizontal distance）</strong> $$\vert x_i - \hat{x}_i\vert$$ 来最小化平方和 $$\sum_{i=1}^n (x_i - \tilde{\beta}_0 - \tilde{\beta}_1 y_i)^2$$，结果会一样吗？

把 $$y$$ 当作横轴、$$x$$ 当作纵轴，直接套用刚刚推导的最小二乘公式（只需把 $$x$$ 与 $$y$$ 角色对调），得到的直线为：

$$
\hat{x} = \tilde{\beta}_0 + \tilde{\beta}_1 y, \qquad
  \tilde{\beta}_1 = \frac{S_{xy}}{S_{yy}}, \qquad
  \tilde{\beta}_0 = \bar{x} - \tilde{\beta}_1 \bar{y}.
$$

当 $$S_{xy} \ne 0$$ 时，把这条直线反解成 $$y$$ 关于 $$x$$ 的函数，得到

$$
\hat{y} = -\frac{\tilde{\beta}_0}{\tilde{\beta}_1} + \frac{1}{\tilde{\beta}_1} x = \Bigl(\bar{y} - \frac{S_{yy}}{S_{xy}}\bar{x}\Bigr) + \frac{S_{yy}}{S_{xy}} x.
$$

![垂直距离 vs. 水平距离最小二乘，以及拟合的统计局限性 · 图 2](fig/lecture-09-02.png){: width="1500" height="857" loading="lazy" decoding="async" }

<div class="supp" markdown="1">

**直觉　两条直线何时相同？为什么回归不能只停留在最小二乘法？（P15）**

-   <strong>两条拟合线通常不同</strong>：垂直 LS 的斜率为 $$\frac{S_{xy}}{S_{xx}}$$，水平 LS 的斜率为 $$\frac{S_{yy}}{S_{xy}}$$，两者之比为 $$\frac{S_{xy}^2}{S_{xx} S_{yy}} = r^2 \le 1$$（由 Cauchy–Schwarz 不等式）。只有当所有数据点严格共线（$$\vert r\vert=1$$）时两条线才重合；一般情形下水平 LS 的斜率绝对值更大（更陡峭），这就是著名的“向均值回归（regression toward the mean）”现象的几何根源。
-   <strong>从数据拟合走向统计推断</strong>（P15）：纯最小二乘法只是一种<strong>把直线拟合到数据上的数学方法（curve-fitting method）</strong>，而非统计推断方法——因为在没有概率模型与随机误差假设之前，我们根本没有依据去构造置信区间或进行假设检验！这正是 Module 2 与 Module 3 要解决的问题。

</div>

## 9.3 最优线性无偏估计与实验设计

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=10) · [本讲导学](/statistics/ch09-01.html) · [速查与勘误](/statistics/ch09-08.html) · [精选作业](/statistics/ch09-09.html)</p>

<p id="L9-m2" class="stats-module" markdown="span">模块 2　·　P16–25　·　Best Linear Unbiased Estimators &amp; Experimental Design</p>

本模块对应第 16 至 25 页（P16–P25）。我们将从纯几何拟合跨入统计模型的第二层：在仅对随机误差作二阶矩假设（零均值、同方差、不相关）的条件下，利用 Casella &amp; Berger 的 Lemma 11.2.7 证明最小二乘估计量正是<strong>最优线性无偏估计量（BLUE）</strong>，即著名的 <strong>Gauss–Markov 定理</strong>；随后通过三维几何空间（正交平面与最小球面切点）直觉理解 BLUE，并将 $$\operatorname{Var}(\hat{\beta}_1) = \sigma^2 / S_{xx}$$ 应用于最优实验设计，最后回到 Advertising 实例看清回归直线如何对误差平方作全局权衡。

<h3 id="L9-16" markdown="span">P16–17　Gauss–Markov 统计模型与线性无偏估计类 <small class="priority key">重点</small></h3>

为了赋予最小二乘估计量统计意义，我们建立如下二阶矩线性模型（P16）：

<div id="c140" class="definition" markdown="1">

<h4 markdown="span">定义　线性回归的二阶矩统计模型（P16）</h4>

设自变量 $$x_1, \dots, x_n$$ 为已知非随机常数（且 $$S_{xx} > 0$$），响应变量 $$Y_1, \dots, Y_n$$ 满足：

$$
Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i, \qquad i = 1, \dots, n,
$$

其中随机误差 $$\varepsilon_1, \dots, \varepsilon_n$$ 是<strong>不相关的（uncorrelated）</strong>随机变量（注意尚未假定正态分布，甚至尚未假定严格独立），且满足：

$$
\mathbb{E}(\varepsilon_i) = 0, \qquad \operatorname{Var}(\varepsilon_i) = \sigma^2 < \infty, \qquad \operatorname{Cov}(\varepsilon_i, \varepsilon_j) = 0 \quad (i \ne j).
$$

</div>

<div class="supp" markdown="1">

**直觉　解释变量是随机的，斜率还无偏吗？**

12 月 14 日课上，老师用<strong>内生性（endogeneity）</strong>解释为什么要检查误差假设。若解释变量是随机的，令 $$\boldsymbol X=(X_1,\ldots,X_n)$$，先固定观察到的设计。把 $$Y_i=\beta_0+\beta_1X_i+\varepsilon_i$$ 代入斜率公式，得到

$$
\hat\beta_1-\beta_1=\frac{\sum_i(X_i-\bar X)\varepsilon_i}{S_{xx}},
 \qquad
 \mathbb{E}(\hat\beta_1\mid\boldsymbol X)-\beta_1=
 \frac{\sum_i(X_i-\bar X)\mathbb{E}(\varepsilon_i\mid\boldsymbol X)}{S_{xx}}.
$$

这里 $$S_{xx}=\sum_i(X_i-\bar X)^2>0$$。若每个条件均值都等于零，右端就为零。这正是固定设计证明中 $$\mathbb{E}(\varepsilon_i)=0$$ 在随机设计下的对应条件。

例如 $$X_i$$ 已在总体中中心化，$$\varepsilon_i=\gamma X_i+u_i$$，$$\mathbb{E}(u_i\mid\boldsymbol X)=0$$。此时 $$\mathbb{E}(\varepsilon_i)=0$$ 仍成立，但上式的分子为 $$\gamma S_{xx}$$，所以 $$\mathbb{E}(\hat\beta_1\mid\boldsymbol X)=\beta_1+\gamma$$。误差中随 $$X_i$$ 系统变化的部分也被拟合进了斜率。注意误差之间互不相关与误差对解释变量的条件均值为零是两项不同的要求。

</div>

我们要在这套温和的假设下证明：最小二乘（LS）估计量在全体<strong>线性无偏估计量（Linear Unbiased Estimators）</strong>中方差最小，即所谓 <strong>BLUE（Best Linear Unbiased Estimator，P17）</strong>。

先看斜率 $$\beta_1$$。把注意力限制在 $$Y_1, \dots, Y_n$$ 的线性组合 $$\tilde{\beta}_1 = \sum_{i=1}^n d_i Y_i$$（其中 $$d_1, \dots, d_n \in \mathbb{R}$$ 为非随机权重）。

1.  <strong>无偏性约束</strong>：要使 $$\mathbb{E}\bigl(\sum_{i=1}^n d_i Y_i\bigr) = \beta_1$$ 对所有 $$\beta_0, \beta_1 \in \mathbb{R}$$ 恒成立，计算期望：

    $$
    \mathbb{E}\Bigl(\sum_{i=1}^n d_i Y_i\Bigr) = \sum_{i=1}^n d_i (\beta_0 + \beta_1 x_i) = \beta_0 \Bigl(\sum_{i=1}^n d_i\Bigr) + \beta_1 \Bigl(\sum_{i=1}^n d_i x_i\Bigr).
    $$

    比较系数可知，无偏性等价于两条线性约束：

    $$
    \sum_{i=1}^n d_i = 0 \qquad \text{且} \qquad \sum_{i=1}^n d_i x_i = 1.
    $$

2.  <strong>最小化方差目标</strong>：由于 $$Y_1, \dots, Y_n$$ 两两不相关且方差均为 $$\sigma^2$$，线性组合的方差为

    $$
    \operatorname{Var}\Bigl(\sum_{i=1}^n d_i Y_i\Bigr) = \sum_{i=1}^n d_i^2 \operatorname{Var}(Y_i) = \sigma^2 \sum_{i=1}^n d_i^2.
    $$

    因此，寻找 $$\beta_1$$ 的 BLUE 完全等价于求解如下带约束最优化问题：

    $$
    \begin{equation}
        \min_{d_1, \dots, d_n} \sum_{i=1}^n d_i^2 \qquad \text{s.t.} \qquad \sum_{i=1}^n d_i = 0, \quad \sum_{i=1}^n d_i x_i = 1. \tag{1}
      \end{equation}
    $$

<h3 id="L9-18" markdown="span">P18–21　Lemma 11.2.7 及其求解 $$\hat{\beta}_1$$ 为 BLUE 的完整推导 <small class="priority key">重点</small></h3>

为严谨求解带约束优化问题 (1)，P18 引入了 Casella &amp; Berger《<em>Statistical Inference</em>》中的关键引理（在 Lecture 8 证明 UIT 时也曾出现过它！）：

<div id="c141" class="theorem" markdown="1">

<h4 markdown="span">结论　Lemma 11.2.7（Casella &amp; Berger，P18）</h4>

设 $$(v_1, \dots, v_k)$$ 为任意实常数，$$(c_1, \dots, c_k)$$ 为正常数（$$c_i > 0$$）。则

$$
\max_{a_1, \dots, a_k:\;\sum_{i=1}^k a_i = 0} \left\{ \frac{\bigl(\sum_{i=1}^k a_i v_i\bigr)^2}{\sum_{i=1}^k a_i^2 / c_i} \right\} = \sum_{i=1}^k c_i (v_i - \bar{v}_c)^2,
$$

其中 $$\bar{v}_c = \frac{\sum_{i=1}^k c_i v_i}{\sum_{i=1}^k c_i}$$ 为加权均值。最大值当且仅当向量 $$\boldsymbol{a} = (a_1, \dots, a_k)$$ 取如下形式时达到：

$$
a_i = K c_i (v_i - \bar{v}_c), \qquad i = 1, \dots, k,
$$

其中 $$K \ne 0$$ 为任意非零常数（假设不全 $$v_i$$ 相等；若分母 $$\sum a_i^2 / c_i = 0$$ 则排除在外）。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**Lemma 11.2.7 的简捷 Cauchy–Schwarz 证明。**

利用约束 $$\sum_{i=1}^k a_i = 0$$，分子中的和式可以免费减去任意常数 $$\bar{v}_c$$：

$$
\sum_{i=1}^k a_i v_i = \sum_{i=1}^k a_i (v_i - \bar{v}_c) = \sum_{i=1}^k \left(\frac{a_i}{\sqrt{c_i}}\right)\cdot \Bigl(\sqrt{c_i}(v_i - \bar{v}_c)\Bigr).
$$

由 Cauchy–Schwarz 不等式，立得

$$
\left(\sum_{i=1}^k a_i v_i\right)^2 \le \left(\sum_{i=1}^k \frac{a_i^2}{c_i}\right) \left(\sum_{i=1}^k c_i (v_i - \bar{v}_c)^2\right).
$$

两边同除以 $$\sum_{i=1}^k a_i^2 / c_i > 0$$ 即得上界 $$\sum_{i=1}^k c_i(v_i - \bar{v}_c)^2$$。等号成立当且仅当存在常数 $$K \ne 0$$ 使得 $$\frac{a_i}{\sqrt{c_i}} = K \sqrt{c_i}(v_i - \bar{v}_c)$$，即 $$a_i = K c_i(v_i - \bar{v}_c)$$；而且容易验证此选择自动满足约束 $$\sum_{i=1}^k a_i = K\sum_{i=1}^k c_i(v_i - \bar{v}_c) = 0$$。$$\square$$

现在跟随 P19–P21 的精妙逻辑，将 Lemma 11.2.7 套用到问题 (1)：

1.  <strong>参数对应</strong>（P19）：令 $$k = n$$，$$v_i = x_i$$，$$c_i = 1$$，$$a_i = d_i$$，则 $$\bar{v}_c = \frac{\sum_{i=1}^n x_i}{n} = \bar{x}$$。

2.  <strong>放宽约束后的最大值</strong>（P19）：由 Lemma 11.2.7，取 $$d_i = K(x_i - \bar{x})$$（$$i=1,\dots,n$$）可在所有满足单约束 $$\sum_{i=1}^n d_i = 0$$ 的向量中，最大化目标

    $$
    \begin{equation}
        \frac{\bigl(\sum_{i=1}^n d_i x_i\bigr)^2}{\sum_{i=1}^n d_i^2}. \tag{2}
      \end{equation}
    $$

3.  <strong>集合包含论证（为什么解不变？）</strong>（P19–P20）：记可行域 $$\mathcal{D}_1 = \{(d_1,\dots,d_n): \sum d_i = 0, \sum d_i x_i = 1\}$$ 与更大集合 $$\mathcal{D}_0 = \{(d_1,\dots,d_n): \sum d_i = 0\}$$，显然 $$\mathcal{D}_1 \subset \mathcal{D}_0$$。在 $$\mathcal{D}_1$$ 上，因为 $$\sum d_i x_i = 1$$，目标 (2) 退化为 $$\frac{1}{\sum_{i=1}^n d_i^2}$$，故在 $$\mathcal{D}_1$$ 上<strong>最小化 (1)</strong> 完全等价于在 $$\mathcal{D}_1$$ 上<strong>最大化 (2)</strong>。由于集合 $$\mathcal{D}_1$$ 更小，(2) 在 $$\mathcal{D}_1$$ 上的最大值不可能超过其在 $$\mathcal{D}_0$$ 上的最大值。

4.  <strong>确定常数 $$K$$ 并验证可行性</strong>（P20–P21）：把 $$d_i = K(x_i - \bar{x})$$ 代入第二条约束 $$\sum_{i=1}^n d_i x_i = 1$$：

    $$
    \sum_{i=1}^n d_i x_i = K \sum_{i=1}^n (x_i - \bar{x}) x_i = K \sum_{i=1}^n (x_i - \bar{x})^2 = K S_{xx} = 1 \implies K = \frac{1}{S_{xx}}.
    $$

    于是

    $$
    d_i^* = \frac{x_i - \bar{x}}{S_{xx}}, \qquad i = 1, \dots, n.
    $$

    它既属于更小的可行域 $$\mathcal{D}_1$$，又在更大的集合 $$\mathcal{D}_0$$ 上取到了目标 (2) 的全局最大值，因此必为 $$\mathcal{D}_1$$ 上的唯一最优解！由它定义的线性无偏估计量正是最小二乘估计量（P21）：

    $$
    \hat{\beta}_1 = \sum_{i=1}^n \frac{x_i - \bar{x}}{S_{xx}} Y_i = \frac{S_{xy}}{S_{xx}}.
    $$

</details>

<h3 id="L9-22" markdown="span">P22–23　BLUE 的三维几何图像、$$\hat{\beta}_0$$ 的 BLUE 证明与 Gauss–Markov 定理 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> P23 习题 11.27（HW12 Q2）需会证明。在任意线性无偏截距估计中证明 $$\bar Y-\hat\beta_1\bar x$$ 方差最小。要同时验证线性、无偏和最小方差。</p>

P22–P23 从几何视角生动地诠释了为什么最优权重 $$\boldsymbol{d}^*$$ 恰是 $$\frac{x_i - \bar{x}}{S_{xx}}$$。为了方便直观理解，考虑样本量 $$n = 3$$ 的三维权重空间 $$(d_1, d_2, d_3) \in \mathbb{R}^3$$：

-   两条线性无偏约束各自对应 $$\mathbb{R}^3$$ 中的一张平面：

    $$
    \Pi_0:\; d_1 + d_2 + d_3 = 0 \quad (\text{过原点 } O), \qquad \Pi_1:\; d_1 x_1 + d_2 x_2 + d_3 x_3 = 1 \quad (\text{不过原点}).
    $$

    两张平面的交线 $$L = \Pi_0 \cap \Pi_1$$ 即为全体可行线性无偏估计量对应的权重直线。

-   直线 $$L$$ 上任意一点到原点 $$O$$ 的欧氏距离平方恰好是 $$\sum_{i=1}^3 d_i^2 = \Vert \boldsymbol{d}\Vert ^2$$，正比于估计量的方差。

-   以原点 $$O$$ 为球心不断扩大球面半径，<strong>与交线 $$L$$ 相切的最小球面</strong>所对应的切点 $$\boldsymbol{d}^* = (d_1^*, d_2^*, d_3^*)$$，就是直线 $$L$$ 上离原点最近的点（满足 $$\boldsymbol{d}^* \perp L$$），也即定义 $$\beta_1$$ 的 BLUE 的唯一权重！

![Gauss–Markov 定理与最优线性无偏估计的几何解释](fig/lecture-09-03.png){: width="1501" height="804" loading="lazy" decoding="async" }

直接代入最优权重计算方差，立得 P23 结论：

$$
\operatorname{Var}(\hat{\beta}_1) = \sigma^2 \sum_{i=1}^n (d_i^*)^2 = \sigma^2 \sum_{i=1}^n \frac{(x_i - \bar{x})^2}{S_{xx}^2} = \frac{\sigma^2}{S_{xx}}.
$$

<div class="example" markdown="1">

<h4 markdown="span">例题　证明 $$\hat{\beta}_0$$ 也是 $$\beta_0$$ 的 BLUE（HW Exercise 11.27，P23）</h4>

在 P16 的二阶矩线性模型 $$Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$$（误差零均值、同方差 $$\sigma^2$$、两两不相关）下，证明最小二乘截距估计量 $$\hat{\beta}_0 = \bar{Y} - \hat{\beta}_1 \bar{x}$$ 是 $$\beta_0$$ 的最优线性无偏估计（BLUE）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第一步：刻画 $$\beta_0$$ 的全部线性无偏估计量。**

设任意线性估计量为 $$\tilde{\beta}_0 = \sum_{i=1}^n w_i Y_i$$。计算其数学期望：

$$
\mathbb{E}(\tilde{\beta}_0) = \beta_0 \Bigl(\sum_{i=1}^n w_i\Bigr) + \beta_1 \Bigl(\sum_{i=1}^n w_i x_i\Bigr).
$$

要使其对所有 $$\beta_0, \beta_1 \in \mathbb{R}$$ 无偏，权重向量 $$\boldsymbol{w} = (w_1, \dots, w_n)^T$$ 必须满足两条约束：

$$
\sum_{i=1}^n w_i = 1 \qquad \text{且} \qquad \sum_{i=1}^n w_i x_i = 0.
$$

此时 $$\operatorname{Var}(\tilde{\beta}_0) = \sigma^2 \sum_{i=1}^n w_i^2 = \sigma^2 \Vert \boldsymbol{w}\Vert ^2$$。

**第二步：写出 $$\hat{\beta}_0$$ 的权重并验证无偏性。**

把 $$\hat{\beta}_0$$ 改写为 $$Y_i$$ 的线性组合：

$$
\hat{\beta}_0 = \bar{Y} - \hat{\beta}_1 \bar{x} = \sum_{i=1}^n \left(\frac{1}{n} - \frac{\bar{x}(x_i - \bar{x})}{S_{xx}}\right) Y_i \mathrel{=:} \sum_{i=1}^n w_i^* Y_i.
$$

验证约束：$$\sum_{i=1}^n w_i^* = 1 - \frac{\bar{x}}{S_{xx}}\sum_{i=1}^n(x_i-\bar{x}) = 1$$；且

$$
\sum_{i=1}^n w_i^* x_i = \bar{x} - \frac{\bar{x}}{S_{xx}}\sum_{i=1}^n (x_i - \bar{x})x_i = \bar{x} - \frac{\bar{x} S_{xx}}{S_{xx}} = 0.
$$

**第三步：正交分解证明方差最小（比求导更简洁的 Hilbert 空间证法）。**

对任意满足 $$\sum w_i = 1$$ 且 $$\sum w_i x_i = 0$$ 的可行权重 $$\boldsymbol{w}$$，计算内积 $$\langle \boldsymbol{w} - \boldsymbol{w}^*, \boldsymbol{w}^* \rangle$$：

$$
\begin{align*}
  \sum_{i=1}^n (w_i - w_i^*) w_i^*
  &= \sum_{i=1}^n (w_i - w_i^*) \left(\frac{1}{n} - \frac{\bar{x}(x_i - \bar{x})}{S_{xx}}\right) \\
  &= \frac{1}{n}\Bigl(\sum_{i=1}^n w_i - \sum_{i=1}^n w_i^*\Bigr) - \frac{\bar{x}}{S_{xx}}\Bigl(\sum_{i=1}^n (w_i - w_i^*)x_i - \bar{x}\sum_{i=1}^n (w_i - w_i^*)\Bigr) \\
  &= \frac{1}{n}(1 - 1) - \frac{\bar{x}}{S_{xx}}\bigl((0 - 0) - \bar{x}(1 - 1)\bigr) = 0.
\end{align*}
$$

因此由勾股定理，

$$
\Vert \boldsymbol{w}\Vert ^2 = \Vert (\boldsymbol{w} - \boldsymbol{w}^*) + \boldsymbol{w}^*\Vert ^2 = \Vert \boldsymbol{w}^*\Vert ^2 + \Vert \boldsymbol{w} - \boldsymbol{w}^*\Vert ^2 \ge \Vert \boldsymbol{w}^*\Vert ^2,
$$

等号成立当且仅当 $$\boldsymbol{w} = \boldsymbol{w}^*$$。故 $$\hat{\beta}_0$$ 是 $$\beta_0$$ 的唯一 BLUE！$$\square$$

将上述结论推广到一般线性模型（包括多元回归与任意线性组合 $$c_0\beta_0 + c_1\beta_1$$），就是统计学中著名的 <strong>Gauss–Markov 定理</strong>（P23）：在二阶矩线性模型下，最小二乘估计量都是最优线性无偏估计量（BLUE）。

</details>

<h3 id="L9-24" markdown="span">P24–25　最优实验设计（Experimental Design）与 Advertising 拟合结果 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> P24 习题 11.26（HW12 Q3、Q6）需会证明。最大化 $$S_{xx}$$ 等价于最小化斜率方差。将点尽量均分到区间两端。第 3 题按题设取 $$e,f$$，第 6 题取 $$-1,1$$，奇数时两端个数相差 1。</p>

方差公式 $$\operatorname{Var}(\hat{\beta}_1) = \frac{\sigma^2}{S_{xx}}$$ 不仅给出了估计精度，还直接指导实验设计（P24）：因为设计点 $$x_1, \dots, x_n$$ 通常由实验者人为选取，若想让斜率估计量 $$\hat{\beta}_1$$ 的方差尽可能小，就应当让 $$S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2$$ 尽可能大！

<div class="example" markdown="1">

<h4 markdown="span">例题　区间上的最优两点实验设计（HW Exercise 11.26，P24）</h4>

假设所有设计点 $$x_1, \dots, x_n$$ 均须落在闭区间 $$[e, f]$$ 内，且样本量 $$n$$ 为偶数。证明使 $$S_{xx} = \sum_{i=1}^n (x_i - \bar{x})^2$$ 达到最大值的选择，是把一半观测点（$$n/2$$ 个）放在左端点 $$e$$，另一半（$$n/2$$ 个）放在右端点 $$f$$。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

由于对任意 $$i=1,\dots,n$$ 均有 $$e \le x_i \le f$$，成立非负不等式 $$(x_i - e)(f - x_i) \ge 0$$，展开移项得

$$
x_i^2 \le (e + f)x_i - ef,
$$

等号成立当且仅当 $$x_i = e$$ 或 $$x_i = f$$。将上式对 $$i = 1, \dots, n$$ 求和并减去 $$n\bar{x}^2$$：

$$
S_{xx} = \sum_{i=1}^n x_i^2 - n\bar{x}^2 \le n(e+f)\bar{x} - nef - n\bar{x}^2 = n(\bar{x} - e)(f - \bar{x}).
$$

再对右侧关于 $$\bar{x} \in [e, f]$$ 使用基本不等式（或配方）：

$$
n(\bar{x} - e)(f - \bar{x}) \le n \left(\frac{(\bar{x}-e)+(f-\bar{x})}{2}\right)^2 = \frac{n}{4}(f-e)^2,
$$

等号成立当且仅当 $$\bar{x} = \frac{e+f}{2}$$ 且每个 $$x_i \in \{e, f\}$$。当 $$n$$ 为偶数时，这恰好要求恰有 $$n/2$$ 个 $$x_i$$ 取 $$e$$、$$n/2$$ 个 $$x_i$$ 取 $$f$$。$$\square$$

</details>

<div class="custom" markdown="1">

**易错　最优两点设计的适用边界（P24）**

这一“两端对半分布”的设计仅在<strong>真实模型确实为线性</strong>的前提下才最优（它把斜率估计方差压到最低）。但如果在 $$[e,f]$$ 内部完全没有取点，一旦真实关系是弯曲的（例如二次抛物线），两点设计就无法检验线性模型假定是否成立（此时它不再最优）！实际实验中往往还会在区间中点 $$\frac{e+f}{2}$$ 适当留点以检测弯曲度。

</div>

最后，P25 回到 Advertising 数据集：展示销量（`sales`）对电视广告预算（`TV`）的最小二乘拟合图。图中每个观测点到拟合直线的灰色竖直短线段就代表一个残差 $$e_i = y_i - \hat{y}_i$$，最小二乘拟合通过最小化这些垂直线段长度的平方和，在全部 200 个市场之间做出了最佳折中，捕捉到了广告投入与销量之间的核心线性趋势。

![最优实验设计（Experimental Design）与 Advertising 拟合结果 · 图 4](fig/lecture-09-04.png){: width="1500" height="624" loading="lazy" decoding="async" }

## 9.4 正态模型与抽样分布

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=16) · [本讲导学](/statistics/ch09-01.html) · [速查与勘误](/statistics/ch09-08.html) · [精选作业](/statistics/ch09-09.html)</p>

<p id="L9-m3" class="stats-module" markdown="span">模块 3　·　P26–38　·　Normal Errors, MLE &amp; Sampling Distributions</p>

本模块对应第 26 至 38 页（P26–P38），是全讲数理统计理论深度最集中的部分。我们先从总体关系引入随机误差项 $$\varepsilon$$，对比固定设计下的<strong>条件正态模型（Conditional Normal Model）</strong>与联合随机的<strong>二维正态模型（Bivariate Normal Model）</strong>；随后在正态误差假定下求解极大似然估计（MLE），完整补齐 P32 留作作业的 $$\hat{\beta}_0, \hat{\beta}_1$$ 方差协方差与残差方差推导；最后用线性代数中的正交投影矩阵严格证明全讲核心定理——<strong>Theorem 11.3.3</strong>。

<h3 id="L9-26" markdown="span">P26–29　总体关系、条件正态模型与二维正态模型</h3>

12 月 14 日课上，老师区分了两种假设。给定 $$x$$ 后假定 $$Y$$ 正态，只约束条件分布。若假定 $$(X,Y)$$ 联合正态，还要限制 $$X$$ 自身的分布。

在估计出回归系数之后，我们要评估 $$\hat{\beta}_0, \hat{\beta}_1$$ 究竟离真实总体参数 $$\beta_0, \beta_1$$ 有多近（P26）。真实世界中的总体关系写作：

$$
Y = \beta_0 + \beta_1 X + \varepsilon,
$$

其中误差项 $$\varepsilon$$ 是一个“百宝箱（catch-all）”：它吸收了真实关系可能并非严格线性、未观测到的其他影响 $$Y$$ 的混淆变量、以及测量误差等因素。通常假设 $$\varepsilon$$ 与 $$X$$ 相互独立（且 $$\mathbb{E}(\varepsilon)=0$$）。

在实际建模时，根据自变量 $$X$$ 是否随机，有两类经典正态模型（P27–P29）：

<div id="c142" class="definition" markdown="1">

<h4 markdown="span">定义　条件正态模型（Conditional Normal Model，P27）</h4>

在<strong>条件正态模型</strong>中，观测数据为 $$(x_1, y_1), \dots, (x_n, y_n)$$，其中预测变量 $$x_1, \dots, x_n$$ 被视为<strong>固定常数</strong>（或者视为在给定 $$X_i = x_i$$ 条件下的条件分布），而响应变量 $$Y_1, \dots, Y_n$$ 是相互独立的随机变量，满足：

$$
Y_i \sim N(\beta_0 + \beta_1 x_i, \sigma^2), \qquad i = 1, \dots, n \quad (\text{等价地 } \varepsilon_i \overset{\mathrm{i.i.d.}}{\sim} N(0, \sigma^2)).
$$

从而均值函数为线性：$$\mathbb{E}(Y_i) = \beta_0 + \beta_1 x_i$$。

</div>

如果 $$x_1, \dots, x_n$$ 本身也是随机变量 $$X_1, \dots, X_n$$ 的实现（例如随机抽样调查中同时测得身高 $$X_i$$ 与体重 $$Y_i$$），我们就进入<strong>二维正态模型（Bivariate Normal Model，P28–P29）</strong>：

<div id="c143" class="theorem" markdown="1">

<h4 markdown="span">结论　二维正态分布诱导出条件线性正态回归模型（P28–P29）</h4>

设随机向量 $$(X_i, Y_i)^T$$ 独立同分布于二维正态分布：

$$
(X_i, Y_i)^T \overset{\mathrm{i.i.d.}}{\sim} N_2\bigl((\mu_X, \mu_Y)^T,\; \Sigma\bigr), \qquad
  \Sigma =
  \begin{pmatrix}
    \sigma_X^2 & \rho\,\sigma_X\sigma_Y \\[4pt]
    \rho\,\sigma_X\sigma_Y & \sigma_Y^2
  \end{pmatrix},
$$

其中 $$\rho = \operatorname{Corr}(X_i, Y_i) \in (-1, 1)$$。则给定 $$X = x$$ 时，$$Y$$ 的条件分布恰好是正态分布：

$$
Y \mid (X = x) \sim N\bigl(\beta_0 + \beta_1 x,\; \sigma^2\bigr),
$$

其中斜率、截距与条件方差分别为：

$$
\beta_1 = \rho \frac{\sigma_Y}{\sigma_X}, \qquad
  \beta_0 = \mu_Y - \rho \frac{\sigma_Y}{\sigma_X} \mu_X, \qquad
  \sigma^2 = \operatorname{Var}(Y \mid X = x) = \sigma_Y^2(1 - \rho^2).
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**补全二维正态条件分布推导。**

构造线性组合 $$W = Y - \rho\frac{\sigma_Y}{\sigma_X} X$$。计算协方差：

$$
\operatorname{Cov}(W, X) = \operatorname{Cov}(Y, X) - \rho\frac{\sigma_Y}{\sigma_X}\operatorname{Var}(X) = \rho\sigma_X\sigma_Y - \rho\frac{\sigma_Y}{\sigma_X}\sigma_X^2 = 0.
$$

由于 $$(W, X)^T$$ 是二维正态向量的线性变换，仍服从联合正态分布，故不相关即意味着<strong>相互独立</strong>（$$W \perp\!\!\!\perp X$$）！此外，$$W$$ 的均值与方差为：

$$
\begin{align*}
  \mathbb{E}(W) &= \mu_Y - \rho\frac{\sigma_Y}{\sigma_X}\mu_X, \\
  \operatorname{Var}(W) &= \operatorname{Var}(Y) + \rho^2\frac{\sigma_Y^2}{\sigma_X^2}\operatorname{Var}(X) - 2\rho\frac{\sigma_Y}{\sigma_X}\operatorname{Cov}(X, Y) = \sigma_Y^2 + \rho^2\sigma_Y^2 - 2\rho^2\sigma_Y^2 = \sigma_Y^2(1-\rho^2).
\end{align*}
$$

因为 $$Y = W + \rho\frac{\sigma_Y}{\sigma_X}X$$ 且 $$W$$ 独立于 $$X$$，给定 $$X=x$$ 时 $$Y$$ 的条件分布就等于 $$W + \rho\frac{\sigma_Y}{\sigma_X}x$$ 的边际分布，即：

$$
\mathbb{E}(Y \mid X = x) = \Bigl[\mu_Y - \rho\frac{\sigma_Y}{\sigma_X}\mu_X\Bigr] + \Bigl[\rho\frac{\sigma_Y}{\sigma_X}\Bigr] x = \beta_0 + \beta_1 x, \qquad \operatorname{Var}(Y \mid X=x) = \sigma_Y^2(1-\rho^2). \;\square
$$

</details>

<div class="supp" markdown="1">

**直觉　为什么即使 $$X$$ 随机，回归分析也几乎总是做条件推断？（P29）**

在二维正态模型下，线性回归分析几乎总是基于给定 $$X_1 = x_1, \dots, X_n = x_n$$ 后 $$Y_1, \dots, Y_n$$ 的<strong>条件分布</strong>来进行，而不是使用 $$(X_i, Y_i)$$ 的联合无条件分布。原因在于 $$(X_1,\dots,X_n)$$ 的边际分布只包含 $$(\mu_X, \sigma_X^2)$$ 的信息，对于回归参数 $$(\beta_0, \beta_1, \sigma^2)$$ 而言，样本 $$X_1,\dots,X_n$$ 是<strong>辅助统计量（ancillary）</strong>；按条件推断能使分布理论统一、自由度精确，且对非正态的 $$X$$ 分布完全稳健。

</div>

<h3 id="L9-30" markdown="span">P30–33　正态误差下的 MLE、残差方差与 P32 作业完整推导 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW12 Q5 从正态似然推出 OLS。[HW14 Q1](/statistics/ch09-09.html#hw14q1) 中心化后斜率不变，新截距为 $$\bar Y$$，求分布并证明其与斜率独立。HW14 Q5 推出两个系数的方差。P32 另须推导残差方差。</p>

<p class="review crimson" markdown="span"><strong>需会证明</strong> 12 月 14 日课上，老师要求自证 P32 的残差方差公式，并提醒方差的 MLE 有偏。带截距的一元回归要用 $$n-2$$ 作分母纠偏。</p>

<p class="review crimson" markdown="span"><strong>过原点回归</strong> 过原点时仅估计一个系数，$$s^2=\mathrm{RSS}/(n-1)$$ 是 $$\sigma^2$$ 的无偏估计。</p>

在条件正态模型 $$Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$$（$$\varepsilon_i \overset{\mathrm{i.i.d.}}{\sim} N(0, \sigma^2)$$）下，联合对数似然函数为（P30）：

$$
\ell(\beta_0, \beta_1, \sigma^2) = -\frac{n}{2}\log(2\pi) - \frac{n}{2}\log\sigma^2 - \frac{1}{2\sigma^2}\sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i)^2.
$$

对任意固定的 $$\sigma^2 > 0$$，最大化 $$\ell(\beta_0, \beta_1, \sigma^2)$$ 等价于最小化 $$\sum_{i=1}^n (y_i - \beta_0 - \beta_1 x_i)^2$$，因此<strong>正态误差下的 MLE 与最小二乘估计（LSE）完全一致</strong>：

$$
\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}.
$$

将 $$(\hat{\beta}_0, \hat{\beta}_1)$$ 代回对数似然并对 $$\sigma^2$$ 求偏导令为零：$$\frac{\partial \ell}{\partial (\sigma^2)} = -\frac{n}{2\sigma^2} + \frac{\mathrm{RSS}}{2(\sigma^2)^2} = 0$$，即得 $$\sigma^2$$ 的 MLE（P30–P31）：

$$
\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n (y_i - \hat{\beta}_0 - \hat{\beta}_1 x_i)^2 = \frac{1}{n}\sum_{i=1}^n \hat{\varepsilon}_i^2 = \frac{1}{n}\mathrm{RSS},
$$

其中 $$\hat{\varepsilon}_i = Y_i - \hat{\beta}_0 - \hat{\beta}_1 x_i$$ 称为回归的<strong>残差（residuals）</strong>（随机变量形式，以区分真实未观测误差 $$\varepsilon_i$$）。

先验证无偏性（P31）：利用 $$\mathbb{E}(Y_i) = \beta_0 + \beta_1 x_i \implies \mathbb{E}(\bar{Y}) = \beta_0 + \beta_1 \bar{x}$$，故 $$\mathbb{E}(Y_i - \bar{Y}) = \beta_1(x_i - \bar{x})$$，于是

$$
\mathbb{E}(\hat{\beta}_1) = \frac{\sum_{i=1}^n (x_i - \bar{x})\mathbb{E}(Y_i - \bar{Y})}{S_{xx}} = \frac{\beta_1 \sum_{i=1}^n (x_i - \bar{x})^2}{S_{xx}} = \beta_1,
$$

$$
\mathbb{E}(\hat{\beta}_0) = \mathbb{E}(\bar{Y}) - \bar{x}\mathbb{E}(\hat{\beta}_1) = (\beta_0 + \beta_1 \bar{x}) - \beta_1 \bar{x} = \beta_0,
$$

进而 $$\mathbb{E}(\hat{\varepsilon}_i) = \mathbb{E}(Y_i) - \mathbb{E}(\hat{\beta}_0) - x_i\mathbb{E}(\hat{\beta}_1) = (\beta_0 + \beta_1 x_i) - (\beta_0 + \beta_1 x_i) = 0$$。

<div class="example" markdown="1">

<h4 markdown="span">例题　系数方差、协方差、$$\operatorname{Var}(\hat{\varepsilon}_i)$$ 与 $$\mathbb{E}(\hat{\sigma}^2)$$ 推导（P32–P33）</h4>

在条件正态模型（或一般的独立同方差模型）下，完成 P32 标为 homework 的全部二阶矩推导：

1.  计算 $$\operatorname{Var}(\hat{\beta}_1)$$、$$\operatorname{Var}(\hat{\beta}_0)$$ 与 $$\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1)$$；
2.  计算 $$\operatorname{Cov}(Y_i, \hat{\beta}_0)$$ 与 $$\operatorname{Cov}(Y_i, \hat{\beta}_1)$$；
3.  推导残差方差 $$\operatorname{Var}(\hat{\varepsilon}_i) = \mathbb{E}(\hat{\varepsilon}_i^2)$$，并由此证明 $$\mathbb{E}(\hat{\sigma}^2) = \frac{n-2}{n}\sigma^2$$，从而导出 $$\sigma^2$$ 的无偏估计量 $$S^2 = \frac{n}{n-2}\hat{\sigma}^2$$（P33）。

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

**第 1 步：推导 $$\operatorname{Var}(\hat{\beta}_1)$$、$$\operatorname{Cov}(\bar{Y}, \hat{\beta}_1)$$、$$\operatorname{Var}(\hat{\beta}_0)$$ 与 $$\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1)$$。**

记 $$d_j = \frac{x_j - \bar{x}}{S_{xx}}$$，则 $$\hat{\beta}_1 = \sum_{j=1}^n d_j Y_j$$，且 $$\sum_{j=1}^n d_j = 0$$、$$\sum_{j=1}^n d_j^2 = \frac{1}{S_{xx}}$$。因为 $$Y_1, \dots, Y_n$$ 相互独立且方差均为 $$\sigma^2$$：

$$
\operatorname{Var}(\hat{\beta}_1) = \sum_{j=1}^n d_j^2 \operatorname{Var}(Y_j) = \frac{\sigma^2}{S_{xx}}.
$$

接着看 $$\bar{Y} = \frac{1}{n}\sum_{j=1}^n Y_j$$ 与 $$\hat{\beta}_1$$ 的协方差——这是整个回归推断中最省力的“黄金零协方差”：

$$
\operatorname{Cov}(\bar{Y}, \hat{\beta}_1) = \operatorname{Cov}\Bigl(\frac{1}{n}\sum_{j=1}^n Y_j,\; \sum_{k=1}^n d_k Y_k\Bigr) = \frac{\sigma^2}{n}\sum_{j=1}^n d_j = 0!
$$

立刻利用 $$\hat{\beta}_0 = \bar{Y} - \bar{x}\hat{\beta}_1$$ 以及 $$\bar{Y}$$ 与 $$\hat{\beta}_1$$ 不相关，算出：

$$
\begin{align*}
  \operatorname{Var}(\hat{\beta}_0) &= \operatorname{Var}(\bar{Y}) + \bar{x}^2 \operatorname{Var}(\hat{\beta}_1) - 2\bar{x}\operatorname{Cov}(\bar{Y}, \hat{\beta}_1) \\
  &= \sigma^2 \left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right) = \frac{\sigma^2 (S_{xx} + n\bar{x}^2)}{n S_{xx}} = \frac{\sigma^2 \sum_{j=1}^n x_j^2}{n S_{xx}}, \\
  \operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) &= \operatorname{Cov}(\bar{Y} - \bar{x}\hat{\beta}_1,\; \hat{\beta}_1) = \operatorname{Cov}(\bar{Y}, \hat{\beta}_1) - \bar{x}\operatorname{Var}(\hat{\beta}_1) = -\frac{\sigma^2 \bar{x}}{S_{xx}}.
\end{align*}
$$

**第 2 步：推导 $$\operatorname{Cov}(Y_i, \hat{\beta}_1)$$ 与 $$\operatorname{Cov}(Y_i, \hat{\beta}_0)$$。**

利用 $$\operatorname{Cov}(Y_i, Y_j) = \sigma^2 \delta_{ij}$$：

$$
\begin{align*}
  \operatorname{Cov}(Y_i, \hat{\beta}_1) &= \operatorname{Cov}\Bigl(Y_i,\; \sum_{j=1}^n \frac{x_j - \bar{x}}{S_{xx}} Y_j\Bigr) = \sigma^2 \frac{x_i - \bar{x}}{S_{xx}}, \\
  \operatorname{Cov}(Y_i, \hat{\beta}_0) &= \operatorname{Cov}(Y_i,\; \bar{Y} - \bar{x}\hat{\beta}_1) = \frac{\sigma^2}{n} - \bar{x}\operatorname{Cov}(Y_i, \hat{\beta}_1) = \sigma^2\left(\frac{1}{n} - \frac{(x_i - \bar{x})\bar{x}}{S_{xx}}\right).
\end{align*}
$$

**第 3 步：推导 $$\operatorname{Var}(\hat{\varepsilon}_i)$$ 与 $$\mathbb{E}(\hat{\sigma}^2)$$。**

按 P32 展开式计算残差 $$\hat{\varepsilon}_i = Y_i - \hat{\beta}_0 - \hat{\beta}_1 x_i$$ 的方差：

$$
\begin{align*}
  \operatorname{Var}(\hat{\varepsilon}_i)
  &= \operatorname{Var}(Y_i) + \operatorname{Var}(\hat{\beta}_0) + x_i^2 \operatorname{Var}(\hat{\beta}_1) - 2\operatorname{Cov}(Y_i, \hat{\beta}_0) - 2 x_i \operatorname{Cov}(Y_i, \hat{\beta}_1) + 2 x_i \operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) \\
  &= \sigma^2 \left[1 + \frac{1}{n} + \frac{\bar{x}^2}{S_{xx}} + \frac{x_i^2}{S_{xx}} - \frac{2}{n} + \frac{2(x_i-\bar{x})\bar{x}}{S_{xx}} - \frac{2x_i(x_i-\bar{x})}{S_{xx}} - \frac{2x_i\bar{x}}{S_{xx}}\right] \\
  &= \sigma^2 \left[\frac{n-1}{n} + \frac{\bar{x}^2 + x_i^2 - 2x_i\bar{x} - 2(x_i-\bar{x})^2}{S_{xx}}\right] \\
  &= \sigma^2 \left(1 - \frac{1}{n} - \frac{(x_i - \bar{x})^2}{S_{xx}}\right).
\end{align*}
$$

（注：如果把第 2 行里的 $$\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}$$ 整体改写成 $$\frac{\frac{1}{n}\sum_{j=1}^n x_j^2}{S_{xx}}$$，剩余常数项 $$1 - \frac{2}{n}$$ 恰好为 $$\frac{n-2}{n}$$，就正好得到 P32 展示的等价形式 $$\bigl(\frac{n-2}{n} + \frac{1}{S_{xx}}\bigl[\frac{1}{n}\sum_{j=1}^n x_j^2 + x_i^2 - 2(x_i-\bar{x})^2 - 2x_i\bar{x}\bigr]\bigr)\sigma^2$$！化简后完全一致，且紧凑形式 $$1 - \frac{1}{n} - \frac{(x_i-\bar{x})^2}{S_{xx}}$$ 更清楚地表明了杠杆率 $$h_{ii} = \frac{1}{n} + \frac{(x_i-\bar{x})^2}{S_{xx}}$$ 越大、即样本点 $$x_i$$ 越远离中心 $$\bar{x}$$，该点的残差方差反而越小。）

由于 $$\mathbb{E}(\hat{\varepsilon}_i) = 0$$，有 $$\mathbb{E}(\hat{\varepsilon}_i^2) = \operatorname{Var}(\hat{\varepsilon}_i)$$。对 $$i=1,\dots,n$$ 求和并利用 $$\sum_{i=1}^n (x_i-\bar{x})^2 = S_{xx}$$：

$$
\mathbb{E}(\mathrm{RSS}) = \sum_{i=1}^n \mathbb{E}(\hat{\varepsilon}_i^2) = \sigma^2 \sum_{i=1}^n \left(1 - \frac{1}{n} - \frac{(x_i - \bar{x})^2}{S_{xx}}\right) = \sigma^2 (n - 1 - 1) = (n - 2)\sigma^2.
$$

因此（P33）：

$$
\mathbb{E}(\hat{\sigma}^2) = \frac{1}{n}\mathbb{E}(\mathrm{RSS}) = \frac{n-2}{n}\sigma^2,
$$

这就说明 MLE $$\hat{\sigma}^2$$ 低估了真实方差（因为估计两个参数 $$\beta_0, \beta_1$$ 消耗了 $$2$$ 个自由度），校正自由度后的<strong>无偏方差估计量</strong>为：

$$
S^2 = \frac{n}{n-2}\hat{\sigma}^2 = \frac{1}{n-2}\sum_{i=1}^n (Y_i - \hat{\beta}_0 - \hat{\beta}_1 x_i)^2 = \frac{\mathrm{RSS}}{n-2}. \;\square
$$

</details>

<h3 id="L9-34" markdown="span">P34–38　Theorem 11.3.3：精确抽样分布与矩阵投影完整证明 <small class="priority key">重点</small></h3>

要把点估计推进到精确的 $$t$$ 检验、置信区间和预测区间，我们需要联合分布与独立性的精确刻画。这就是 P34–P38 重点证明的 Casella &amp; Berger Theorem 11.3.3：

<div id="c144" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem 11.3.3（Casella &amp; Berger，P34）</h4>

在条件正态回归模型 $$Y_i \sim N(\beta_0 + \beta_1 x_i, \sigma^2)$$（$$i=1,\dots,n$$ 相互独立，且 $$S_{xx} > 0$$）下，估计量 $$\hat{\beta}_0, \hat{\beta}_1$$ 与 $$S^2$$ 的精确抽样分布满足：

1.  系数估计量的联合与边际正态分布：

    $$
    \hat{\beta}_0 \sim N\left(\beta_0,\; \frac{\sigma^2}{n S_{xx}}\sum_{i=1}^n x_i^2\right), \qquad
        \hat{\beta}_1 \sim N\left(\beta_1,\; \frac{\sigma^2}{S_{xx}}\right), \qquad
        \operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) = -\frac{\sigma^2 \bar{x}}{S_{xx}};
    $$

2.  随机向量 $$(\hat{\beta}_0, \hat{\beta}_1)^T$$ 与方差估计量 $$S^2$$ <strong>相互独立</strong>；

3.  残差平方和的精确卡方分布：

    $$
    \frac{(n - 2) S^2}{\sigma^2} = \frac{n \hat{\sigma}^2}{\sigma^2} = \frac{\mathrm{RSS}}{\sigma^2} \sim \chi^2_{n-2}.
    $$

</div>

<div class="supp" markdown="1">

**直觉　斜率估高时，截距通常往哪边动？**

12 月 21 日课上，老师从协方差的符号解释这两个估计量的关系。把直线改写成

$$
\hat Y(x)=\bar Y+\hat\beta_1(x-\bar x),\qquad
 \hat\beta_0=\bar Y-\bar x\hat\beta_1.
$$

固定 $$\bar Y$$ 来看，直线只能绕 $$(\bar x,\bar Y)$$ 旋转。若 $$\bar x>0$$，斜率越大，直线在 $$x=0$$ 的高度就越低。若 $$\bar x<0$$，方向恰好相反。代数上，

$$
\operatorname{Cov}(\bar Y,\hat\beta_1)=\frac{\sigma^2}{nS_{xx}}\sum_i(x_i-\bar x)=0,\qquad
 \operatorname{Cov}(\hat\beta_0,\hat\beta_1)=-\bar x\,\frac{\sigma^2}{S_{xx}}.
$$

因此 HW14 第 1 题把坐标原点移到 $$\bar x$$ 后，新截距就是 $$\bar Y$$，在正态模型下与斜率独立。原坐标下两个系数一般相关，但<strong>整个系数向量与残差方差 $$S^2$$ 独立</strong>。下面的证明要解释后一件事。

</div>

下面我们按照 P35–P38 的矩阵语言给出完整证明，并补全矩阵乘法与正交分解的每一处细节：

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**第一步：写出设计矩阵与回归模型的向量形式（P35）。**

记设计矩阵（design matrix）$$\mathbf{X} \in \mathbb{R}^{n\times 2}$$、响应向量 $$\mathbf{Y} \in \mathbb{R}^n$$、误差向量 $$\boldsymbol{\varepsilon} \in \mathbb{R}^n$$ 与残差向量 $$\hat{\boldsymbol{\varepsilon}} \in \mathbb{R}^n$$：

$$
\mathbf{X} =
  \begin{pmatrix}
    1 & x_1 \\
    \vdots & \vdots \\
    1 & x_n
  \end{pmatrix}, \qquad
  \mathbf{Y} = \begin{pmatrix} Y_1 \\ \vdots \\ Y_n \end{pmatrix}, \qquad
  \boldsymbol{\varepsilon} = \begin{pmatrix} \varepsilon_1 \\ \vdots \\ \varepsilon_n \end{pmatrix} \sim N_n(\mathbf{0}, \sigma^2 \mathbf{I}_n), \qquad
  \boldsymbol{\beta} = \begin{pmatrix} \beta_0 \\ \beta_1 \end{pmatrix}.
$$

则模型写作 $$\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$$。注意当 $$S_{xx} > 0$$ 时，$$\mathbf{X}$$ 的两列线性无关，故 $$\mathbf{X}^T\mathbf{X}$$ 可逆：

$$
\mathbf{X}^T \mathbf{X} =
  \begin{pmatrix}
    n & \sum_{i=1}^n x_i \\
    \sum_{i=1}^n x_i & \sum_{i=1}^n x_i^2
  \end{pmatrix}
  = \begin{pmatrix} n & n\bar{x} \\ n\bar{x} & \sum x_i^2 \end{pmatrix},
  \qquad
  (\mathbf{X}^T\mathbf{X})^{-1} = \frac{1}{n S_{xx}}
  \begin{pmatrix}
    \sum_{i=1}^n x_i^2 & -n\bar{x} \\
    -n\bar{x} & n
  \end{pmatrix}.
$$

正规方程组即 $$\mathbf{X}^T(\mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}}) = \mathbf{0}$$，从而

$$
\hat{\boldsymbol{\beta}} = \begin{pmatrix} \hat{\beta}_0 \\ \hat{\beta}_1 \end{pmatrix} = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{Y} = \boldsymbol{\beta} + (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\boldsymbol{\varepsilon}.
$$

作为正态随机向量 $$\mathbf{Y} \sim N_n(\mathbf{X}\boldsymbol{\beta}, \sigma^2 \mathbf{I}_n)$$ 的线性变换，$$\hat{\boldsymbol{\beta}}$$ 服从二元正态分布，其均值向量为 $$\boldsymbol{\beta}$$，协方差矩阵为：

$$
\operatorname{Cov}(\hat{\boldsymbol{\beta}}) = \bigl[(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr](\sigma^2 \mathbf{I}_n)\bigl[(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr]^T = \sigma^2 (\mathbf{X}^T\mathbf{X})^{-1} = \frac{\sigma^2}{n S_{xx}}
  \begin{pmatrix}
    \sum_{i=1}^n x_i^2 & -n\bar{x} \\
    -n\bar{x} & n
  \end{pmatrix},
$$

即 $$\hat{\boldsymbol{\beta}} \sim N_2\bigl(\boldsymbol{\beta},\; \sigma^2(\mathbf{X}^T\mathbf{X})^{-1}\bigr)$$。读取矩阵的对角元与非对角元，立刻得到定理结论 (1) 中的均值、方差与协方差。

**第二步：证明 $$\hat{\boldsymbol{\beta}}$$ 与 $$S^2$$ 相互独立（P36）。**

引入<strong>帽子矩阵（hat matrix）</strong> $$\mathbf{H} = \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T$$ 与<strong>残差生成矩阵（residual-maker matrix）</strong> $$\mathbf{M} = \mathbf{I}_n - \mathbf{H} = \mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T$$。则残差向量可写成：

$$
\hat{\boldsymbol{\varepsilon}} = \mathbf{Y} - \mathbf{X}\hat{\boldsymbol{\beta}} = \mathbf{Y} - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{Y} = \bigl(\mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr)\mathbf{Y} = \mathbf{M}\mathbf{Y}.
$$

注意公式 $$\operatorname{Cov}(\mathbf{A}\mathbf{Y}, \mathbf{B}\mathbf{Y}) = \mathbf{A}\operatorname{Cov}(\mathbf{Y}, \mathbf{Y})\mathbf{B}^T$$（P36 右上角笔记提示），且 $$\mathbf{M}$$ 为对称矩阵（$$\mathbf{M}^T = \mathbf{M}$$）。计算 $$\hat{\boldsymbol{\beta}}$$ 与 $$\hat{\boldsymbol{\varepsilon}}$$ 的互协方差矩阵：

$$
\begin{align*}
  \operatorname{Cov}(\hat{\boldsymbol{\beta}}, \hat{\boldsymbol{\varepsilon}})
  &= (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T \operatorname{Cov}(\mathbf{Y}, \mathbf{Y}) \bigl(\mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr)^T \\
  &= (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T (\sigma^2 \mathbf{I}_n) \bigl(\mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr) \\
  &= \sigma^2 (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T - \sigma^2 (\mathbf{X}^T\mathbf{X})^{-1}(\mathbf{X}^T\mathbf{X})(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T = \mathbf{0}.
\end{align*}
$$

由于 $$(\hat{\boldsymbol{\beta}}^T, \hat{\boldsymbol{\varepsilon}}^T)^T = \begin{pmatrix} (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T \\ \mathbf{M} \end{pmatrix} \mathbf{Y}$$ 是正态向量 $$\mathbf{Y}$$ 的联合线性变换，服从联合多元正态分布，故互协方差为零即意味着 $$\hat{\boldsymbol{\beta}}$$ 与 $$\hat{\boldsymbol{\varepsilon}}$$ <strong>相互独立</strong>。又因为 $$S^2 = \frac{1}{n-2}\hat{\boldsymbol{\varepsilon}}^T\hat{\boldsymbol{\varepsilon}}$$ 是 $$\hat{\boldsymbol{\varepsilon}}$$ 的确定性可测函数，从而 $$(\hat{\beta}_0, \hat{\beta}_1)$$ 与 $$S^2$$ 相互独立！

**第三步：证明幂等性、迹与 $$\chi^2_{n-2}$$ 分布（P37–P38）。**

将 $$\mathbf{Y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}$$ 代入 $$\hat{\boldsymbol{\varepsilon}} = \mathbf{M}\mathbf{Y}$$，利用 $$\mathbf{M}\mathbf{X} = \mathbf{X} - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{X} = \mathbf{0}$$，得：

$$
\hat{\boldsymbol{\varepsilon}} = \mathbf{M}(\mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}) = \mathbf{M}\boldsymbol{\varepsilon}.
$$

接着验证 $$\mathbf{M} = \mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T$$ 是对称且<strong>幂等矩阵（idempotent matrix）</strong>：

$$
\begin{align*}
  \mathbf{M}^2
  &= \bigl(\mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr)\bigl(\mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr) \\
  &= \mathbf{I}_n - 2\mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T + \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}(\mathbf{X}^T\mathbf{X})(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T \\
  &= \mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T = \mathbf{M}.
\end{align*}
$$

因此残差平方和简化为二次型（P37）：

$$
\sum_{i=1}^n \hat{\varepsilon}_i^2 = \hat{\boldsymbol{\varepsilon}}^T \hat{\boldsymbol{\varepsilon}} = \boldsymbol{\varepsilon}^T \mathbf{M}^T \mathbf{M} \boldsymbol{\varepsilon} = \boldsymbol{\varepsilon}^T \mathbf{M} \boldsymbol{\varepsilon}.
$$

因为 $$\mathbf{M}^2 = \mathbf{M}$$，对任意特征值 $$\lambda$$ 及特征向量 $$\mathbf{v} \ne \mathbf{0}$$ 有 $$\lambda^2 \mathbf{v} = \mathbf{M}^2\mathbf{v} = \mathbf{M}\mathbf{v} = \lambda \mathbf{v}$$，故 $$\lambda \in \{0, 1\}$$。再利用迹的循环不变性 $$\operatorname{tr}(\mathbf{A}\mathbf{B}) = \operatorname{tr}(\mathbf{B}\mathbf{A})$$ 计算 $$\mathbf{M}$$ 的迹（P38）：

$$
\operatorname{tr}(\mathbf{M}) = \operatorname{tr}(\mathbf{I}_n) - \operatorname{tr}\bigl(\mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\bigr) = n - \operatorname{tr}\bigl((\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{X}\bigr) = n - \operatorname{tr}(\mathbf{I}_2) = n - 2.
$$

由于实对称矩阵 $$\mathbf{M}$$ 可正交对角化，且特征值之和（即迹）为 $$n-2$$、每个特征值非 $$0$$ 即 $$1$$，故必存在 $$n\times n$$ 正交矩阵 $$\mathbf{G}$$（满足 $$\mathbf{G}^T\mathbf{G} = \mathbf{G}\mathbf{G}^T = \mathbf{I}_n$$）使得：

$$
\mathbf{M} = \mathbf{G}^T \operatorname{diag}(\underbrace{1, 1, \dots, 1}_{n-2\text{ 个}}, 0, 0) \mathbf{G}.
$$

令 $$\mathbf{Z} = \mathbf{G}\boldsymbol{\varepsilon}/\sigma$$。由于 $$\boldsymbol{\varepsilon}/\sigma \sim N_n(\mathbf{0}, \mathbf{I}_n)$$ 且 $$\mathbf{G}$$ 正交，有 $$\mathbf{Z} \sim N_n(\mathbf{0}, \mathbf{G}\mathbf{I}_n\mathbf{G}^T) = N_n(\mathbf{0}, \mathbf{I}_n)$$，即 $$Z_1, \dots, Z_n \overset{\mathrm{i.i.d.}}{\sim} N(0, 1)$$。于是：

$$
\frac{(n-2)S^2}{\sigma^2} = \frac{\sum_{i=1}^n \hat{\varepsilon}_i^2}{\sigma^2} = \frac{\boldsymbol{\varepsilon}^T \mathbf{M} \boldsymbol{\varepsilon}}{\sigma^2} = \mathbf{Z}^T \operatorname{diag}(1, \dots, 1, 0, 0)\mathbf{Z} = \sum_{j=1}^{n-2} Z_j^2 \sim \chi^2_{n-2}. \;\square
$$

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW14 第 1 题　回归变量中心化](/statistics/ch09-09.html#hw14q1) [HW14 第 2 题　均值响应的估计与置信区间](/statistics/ch09-09.html#hw14q2)</p>

## 9.5 系数检验与拟合优度

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=23) · [本讲导学](/statistics/ch09-01.html) · [速查与勘误](/statistics/ch09-08.html) · [精选作业](/statistics/ch09-09.html)</p>

<p id="L9-m4" class="stats-module" markdown="span">模块 4　·　P39–48　·　Coefficient Hypothesis Tests, RSE &amp; Coefficient of Determination</p>

本模块对应第 39 至 48 页（P39–P48）。在 Theorem 11.3.3 建立完精确抽样分布后，我们立刻可以回答 Module 1 提出的“是否存在关联”和“关联有多强”两大统计问题：前半部分导出系数的标准误与精确 $$t_{n-2}$$ 检验；后半部分系统梳理评估模型整体拟合效果的两大指标——<strong>残差标准误（RSE）</strong>与<strong>决定系数 $$R^2$$</strong>，并完整证明平方和分解恒等式 $$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$$ 及 $$R^2 = r_1^2 = r_2^2$$（P41、P47 作业）。

<h3 id="L9-39" markdown="span">P39–40　系数标准误（Standard Errors）与 $$t$$ 检验 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> HW14 Q5 在 $$H_0:\beta_0=0$$ 下，用截距估计除以它的估计标准误，证明统计量服从 $$t_{n-2}$$。</p>

<p class="review crimson" markdown="span"><strong>过原点回归</strong> 过原点时斜率的置信区间为 $$\hat\beta_1\pm t_{n-1,1-\alpha/2}\,s/\sqrt{\sum_i x_i^2}$$。</p>

由 Theorem 11.3.3 已知系数估计量的精确理论方差（即标准差的平方，P39）：

$$
\begin{aligned}
  \operatorname{Var}(\hat{\beta}_0) &= \sigma^2\left(\frac{1}{n} + \frac{\bar{x}^2}{\sum_{i=1}^n (x_i - \bar{x})^2}\right) = \sigma^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right), \\
  \operatorname{Var}(\hat{\beta}_1) &= \frac{\sigma^2}{\sum_{i=1}^n (x_i - \bar{x})^2} = \frac{\sigma^2}{S_{xx}},
\end{aligned}
$$

其中 $$\sigma^2 = \operatorname{Var}(\varepsilon_i)$$ 为误差方差。但在实际数据分析中，$$\sigma^2$$ 通常是未知的，必须用其无偏估计量 $$S^2 = \frac{1}{n-2}\mathrm{RSS} = \mathrm{RSE}^2$$ 替换 $$\sigma^2$$，从而得到可由样本直接计算的<strong>估计标准误（Estimated Standard Error）</strong>：

$$
\operatorname{SE}(\hat{\beta}_0) = \sqrt{S^2\left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)}, \qquad
  \operatorname{SE}(\hat{\beta}_1) = \frac{S}{\sqrt{S_{xx}}}.
$$

<div id="c145" class="theorem" markdown="1">

<h4 markdown="span">结论　斜率显著性的精确 $$t$$ 检验（P40）</h4>

为了检验预测变量 $$X$$ 与响应变量 $$Y$$ 之间是否存在线性关系，考虑双侧假设检验问题：

$$
H_0: \beta_1 = 0 \qquad \text{vs.} \qquad H_a: \beta_1 \ne 0.
$$

构造自由度为 $$n - 2$$ 的 $$t$$ 检验统计量：

$$
t = \frac{\hat{\beta}_1}{\operatorname{SE}(\hat{\beta}_1)} = \frac{\hat{\beta}_1}{S / \sqrt{S_{xx}}} = \frac{\hat{\beta}_1 / (\sigma/\sqrt{S_{xx}})}{\sqrt{\frac{(n-2)S^2/\sigma^2}{n-2}}}.
$$

由 Theorem 11.3.3，在 $$H_0:\beta_1 = 0$$ 下，分子服从 $$N(0, 1)$$，分母根号内的 $$(n-2)S^2/\sigma^2$$ 服从 $$\chi^2_{n-2}$$，且分子与分母相互独立，因此精确成立：

$$
t \overset{H_0}{\sim} t_{n-2}.
$$

更一般地，在多元线性回归中同时检验全部斜率系数或部分子集系数是否为零时，需使用 $$F$$ 检验（将在 Linear Models II 中系统展开）。

</div>

<div class="supp" markdown="1">

**直觉　理论标准差 $$\operatorname{SD}(\hat{\beta}_j)$$ 与估计标准误 $$\operatorname{SE}(\hat{\beta}_j)$$ 的细微区分**

部分教材（如 <em>ISLR</em>）先在概念公式中把 $$\sigma^2$$ 写进 $$\operatorname{SE}(\hat{\beta}_j)^2$$（对应理论标准差），随后说明“实战中用 $$\mathrm{RSE} = S$$ 估计 $$\sigma$$”。在做题时一定要看清题目是否已知 $$\sigma$$：若 $$\sigma$$ 已知，用 $$\sigma$$ 构造的枢轴量服从标准正态 $$N(0,1)$$；若 $$\sigma$$ 未知而代入 $$S = \sqrt{\mathrm{RSS}/(n-2)}$$，则枢轴量精确服从自由度为 $$n - 2$$ 的 $$t_{n-2}$$ 分布！

</div>

<h3 id="L9-41" markdown="span">P41–43　平方和分解（$$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$$）与残差标准误（RSE） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> P41 课件作业（HW14 Q3）需会证明。用残差对常数列及 $$x$$ 列的正交性消去交叉项，证明 $$\mathrm{SST}=\mathrm{SSR}+\mathrm{SSE}$$。</p>

在评估单变量系数的显著性之后，我们还需要衡量<strong>整条回归直线对数据的拟合质量（model accuracy，P41）</strong>。最常用的两个全局度量是<strong>残差标准误（RSE）</strong>和<strong>$$R^2$$ 统计量</strong>。

先建立回归分析中最基本的平方和分解恒等式（P41 标为 homework）：

<div id="c146" class="theorem" markdown="1">

<h4 markdown="span">结论　回归平方和分解恒等式（P41, P48）</h4>

对于包含截距项的一元（乃至一般多元）最小二乘线性回归，定义总平方和（Total Sum of Squares）、回归平方和（Regression Sum of Squares）与误差/残差平方和（Error/Residual Sum of Squares）：

$$
\mathrm{SST} = \sum_{i=1}^n (y_i - \bar{y})^2, \qquad
  \mathrm{SSR} = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2, \qquad
  \mathrm{SSE} = \sum_{i=1}^n (y_i - \hat{y}_i)^2.
$$

则必有如下正交分解恒等式：

$$
\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}.
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**P41 作业补全：证明交叉项 $$\sum_{i=1}^n (\hat{y}_i - \bar{y})(y_i - \hat{y}_i) = 0$$。**

首先利用 $$y_i = \hat{y}_i + (y_i - \hat{y}_i) = \hat{y}_i + e_i$$，两边减去 $$\bar{y}$$ 得（P41, P48）：

$$
y_i - \bar{y} = (\hat{y}_i - \bar{y}) + (y_i - \hat{y}_i) = (\hat{y}_i - \bar{y}) + e_i.
$$

两边平方并对 $$i = 1, \dots, n$$ 求和：

$$
\sum_{i=1}^n (y_i - \bar{y})^2 = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2 + \sum_{i=1}^n e_i^2 + 2\sum_{i=1}^n (\hat{y}_i - \bar{y})e_i.
$$

下面验证交叉项为零。由最小二乘正规方程组（P13），有 $$\sum_{i=1}^n e_i = 0$$ 与 $$\sum_{i=1}^n x_i e_i = 0$$（对一般多元回归 $$\mathbf{X}^T\boldsymbol{e} = \mathbf{0}$$，只要设计矩阵包含常数列 $$\mathbf{1}$$ 与各预测变量列，同样有 $$\sum e_i = 0$$ 且 $$\hat{\boldsymbol{y}}^T \boldsymbol{e} = (\mathbf{X}\hat{\boldsymbol{\beta}})^T \boldsymbol{e} = \hat{\boldsymbol{\beta}}^T(\mathbf{X}^T\boldsymbol{e}) = 0$$）。对于一元回归，把 $$\hat{y}_i = \hat{\beta}_0 + \hat{\beta}_1 x_i$$ 代入：

$$
\sum_{i=1}^n (\hat{y}_i - \bar{y})e_i
  = (\hat{\beta}_0 - \bar{y})\sum_{i=1}^n e_i + \hat{\beta}_1 \sum_{i=1}^n x_i e_i
  = (\hat{\beta}_0 - \bar{y})\cdot 0 + \hat{\beta}_1 \cdot 0 = 0.
$$

因此 $$\mathrm{SST} = \mathrm{SSR} + \mathrm{SSE}$$ 恒成立。$$\square$$

</details>

<div class="custom" markdown="1">

**易错　$$\mathrm{RSS} / \mathrm{SSE}$$ 与 $$\mathrm{TSS} / \mathrm{SST}$$ 记号对照（P41 vs. P43, P45）**

请务必注意两套符号体系的对应关系：

-   $$\mathrm{TSS}$$（P45）与 $$\mathrm{SST}$$（P41, P48）是同一个量：$$\sum_{i=1}^n (y_i - \bar{y})^2$$；
-   $$\mathrm{RSS}$$（P12, P43, P45）与 $$\mathrm{SSE}$$（P41, P48）是同一个量：$$\sum_{i=1}^n (y_i - \hat{y}_i)^2$$；
-   $$\mathrm{SSR}$$（P41, P48）则是<strong>回归平方和</strong> $$\sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = \mathrm{TSS} - \mathrm{RSS}$$，切不可把 $$\mathrm{SSR}$$ 当成 $$\mathrm{RSS}$$！

</div>

<div id="c147" class="definition" markdown="1">

<h4 markdown="span">定义　残差标准误（Residual Standard Error, RSE，P42–P43）</h4>

即使我们精确知道真实的总体回归直线（即 $$\beta_0$$ 和 $$\beta_1$$ 已知），由于随机误差项 $$\varepsilon$$ 的存在，仍然无法从 $$X$$ 毫无误差地预测 $$Y$$（P42）。<strong>残差标准误（RSE）</strong>用来估计误差标准差 $$\sigma$$，反映观测围绕回归线波动的典型幅度。无偏性属于 $$S^2$$ 对 $$\sigma^2$$ 的估计，开平方后一般不再无偏。

$$
\mathrm{RSE} = \sqrt{\frac{1}{n - 2}\mathrm{RSS}} = \sqrt{\frac{1}{n - 2}\sum_{i=1}^n (y_i - \hat{y}_i)^2} = S.
$$

$$\mathrm{RSE}$$ 是衡量模型对数据<strong>拟合不足（lack of fit）</strong>程度的绝对指标：$$\mathrm{RSE}$$ 越小，说明数据点围绕回归线的离散程度越小。

</div>

<h3 id="L9-44" markdown="span">P44–48　$$R^2$$ 统计量解析及其与相关系数平方 $$r^2$$ 的等价证明 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>需会证明</strong> 12 月 21 日老师把 P47 的两个等式都留作自证。结合 HW14 Q4，先用残差正交证明 $$R^2=\widehat{\operatorname{Corr}}(Y,\hat Y)^2$$，再用一元回归的斜率公式证明 $$R^2=\widehat{\operatorname{Corr}}(Y,X)^2$$。第一步也适用于带截距的多元回归。</p>

$$\mathrm{RSE}$$ 虽然直观，但它是<strong>以响应变量 $$Y$$ 的原始单位计量的</strong>（P44）：如果 $$Y$$ 是以美元计价的房价，RSE 就以美元为单位；如果把单位换成美分，RSE 会放大 100 倍！因此仅看 RSE 的绝对数值，往往难以评判“多小才算足够好”。

为了消除量纲影响，我们引入无量纲的相对拟合优度指标——<strong>决定系数（$$R^2$$ statistic / coefficient of determination，P44–P45）</strong>：

<div id="c148" class="definition" markdown="1">

<h4 markdown="span">定义　决定系数 $$R^2$$（P45–P46）</h4>

$$R^2$$ 度量了响应变量总变异中<strong>被回归模型所解释的比例（proportion of variance explained）</strong>：

$$
R^2 = \frac{\mathrm{TSS} - \mathrm{RSS}}{\mathrm{TSS}} = 1 - \frac{\mathrm{RSS}}{\mathrm{TSS}} = \frac{\mathrm{SSR}}{\mathrm{SST}}.
$$

由于 $$0 \le \mathrm{RSS} \le \mathrm{TSS}$$（只要 $$\mathrm{TSS} > 0$$），$$R^2$$ 恒落在 $$[0, 1]$$ 区间内，且完全独立于 $$Y$$ 的度量单位（尺度不变性）。

-   $$R^2$$ 越接近 $$1$$，表明响应变量变异的绝大部分已被线性回归模型解释（P46）；
-   $$R^2$$ 接近 $$0$$，表明回归几乎没有解释 $$Y$$ 的变异——这可能是因为线性模型设定错误（真实关系非线性），也可能是因为内在随机噪声方差 $$\sigma^2$$ 本身极大，或两者兼而有之（P46）。

</div>

在统计学中，还有一个极具启发性的几何与代数等价关系（P47–P48）：$$R^2$$ 恰好等于样本皮尔逊相关系数的平方！

<div id="c149" class="theorem" markdown="1">

<h4 markdown="span">结论　决定系数与样本相关系数的等价定理（P47–P48）</h4>

设 $$S_{y\hat{y}} = \sum_{i=1}^n (y_i - \bar{y})(\hat{y}_i - \bar{\hat{y}})$$ 与 $$S_{\hat{y}\hat{y}} = \sum_{i=1}^n (\hat{y}_i - \bar{\hat{y}})^2$$，定义观测值与拟合值之间的样本相关系数 $$r_1$$，以及响应变量与自变量之间的样本相关系数 $$r_2$$：

$$
r_1 = \widehat{\operatorname{Corr}}(Y, \hat{Y}) = \frac{S_{y\hat{y}}}{\sqrt{S_{yy} S_{\hat{y}\hat{y}}}}, \qquad
  r_2 = \widehat{\operatorname{Corr}}(Y, X) = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}}.
$$

在带截距的一元最小二乘回归中，若 $$X,Y,\hat Y$$ 的样本方差均非零，就有

$$
R^2 = r_1^2 = r_2^2.
$$

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**P48 完整代数证明（补全课件中略去的推导步骤）。**

假设 $$\hat{\beta}_1 \ne 0$$ 且 $$S_{yy} > 0$$（若 $$\hat{\beta}_1 = 0$$ 即 $$S_{xy} = 0$$，则 $$\hat{y}_i \equiv \bar{y}$$，此时 $$\mathrm{SSR} = 0$$，仍有 $$R^2 = 0 = r_2^2$$，但 $$r_1$$ 因拟合值恒定而无定义）。

<strong>第一部分：证明 $$R^2 = r_1^2$$。</strong> 首先计算拟合值 $$\hat{y}_i = \hat{\beta}_0 + \hat{\beta}_1 x_i$$ 的样本均值：

$$
\bar{\hat{y}} = \frac{1}{n}\sum_{i=1}^n (\hat{\beta}_0 + \hat{\beta}_1 x_i) = \hat{\beta}_0 + \hat{\beta}_1 \bar{x} = (\bar{y} - \hat{\beta}_1\bar{x}) + \hat{\beta}_1\bar{x} = \bar{y}.
$$

因此 $$S_{\hat{y}\hat{y}} = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = \mathrm{SSR}$$。再利用刚证明的正交性 $$\sum_{i=1}^n (\hat{y}_i - \bar{y})(y_i - \hat{y}_i) = 0$$ 展开 $$S_{y\hat{y}}$$：

$$
\begin{align*}
  S_{y\hat{y}}
  &= \sum_{i=1}^n (y_i - \bar{y})(\hat{y}_i - \bar{y}) \\
  &= \sum_{i=1}^n \bigl[(y_i - \hat{y}_i) + (\hat{y}_i - \bar{y})\bigr](\hat{y}_i - \bar{y}) \\
  &= \sum_{i=1}^n (y_i - \hat{y}_i)(\hat{y}_i - \bar{y}) + \sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = 0 + \mathrm{SSR} = \mathrm{SSR}.
\end{align*}
$$

将其代入 $$r_1^2$$ 的定义式（注意到 $$S_{yy} = \mathrm{SST}$$）：

$$
r_1^2 = \frac{S_{y\hat{y}}^2}{S_{yy} S_{\hat{y}\hat{y}}} = \frac{\mathrm{SSR}^2}{\mathrm{SST} \cdot \mathrm{SSR}} = \frac{\mathrm{SSR}}{\mathrm{SST}} = R^2.
$$

（注：$$R^2 = r_1^2$$ 这一结论实际上对含有截距项的<strong>任意多元线性回归</strong>也都成立！）

<strong>第二部分：证明 $$R^2 = r_2^2$$。</strong> 在一元线性回归中，由于 $$\hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}$$，每个拟合值偏离总均值都满足

$$
\hat{y}_i - \bar{y} = \hat{\beta}_1 (x_i - \bar{x}) = \frac{S_{xy}}{S_{xx}}(x_i - \bar{x}).
$$

两边平方求和得

$$
\mathrm{SSR} = \sum_{i=1}^n (\hat{y}_i - \bar{y})^2 = \left(\frac{S_{xy}}{S_{xx}}\right)^2 \sum_{i=1}^n (x_i - \bar{x})^2 = \frac{S_{xy}^2}{S_{xx}^2}\cdot S_{xx} = \frac{S_{xy}^2}{S_{xx}}.
$$

最后除以 $$S_{yy} = \mathrm{SST}$$，即得

$$
R^2 = \frac{\mathrm{SSR}}{\mathrm{SST}} = \frac{S_{xy}^2}{S_{xx} S_{yy}} = r_2^2. \;\square
$$

</details>

<div class="supp" markdown="1">

**直觉　过原点回归还能照搬这两个等式吗？**

带截距时，常数向量属于设计矩阵的列空间，故 $$\sum_i e_i=0$$。过原点拟合只保证 $$\sum_i x_i e_i=0$$。例如取 $$x=(1,2)^\top$$，$$y=(2,1)^\top$$，有

$$
\hat\beta_1=\frac45,\quad \mathrm{RSS}=\left(2-\frac45\right)^2+
 \left(1-\frac85\right)^2=\frac95,\quad \mathrm{TSS}=\frac12.
$$

沿用中心化定义会得到 $$1-\mathrm{RSS}/\mathrm{TSS}=-13/5$$，而样本相关系数的平方为 $$1$$。有些软件对过原点拟合改用 $$\sum_i y_i^2$$ 作分母，算出来的是非中心化 $$R^2$$。读题时先看模型有没有截距，再看分母。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW15 第 2 题　利用 R² 检验回归的整体显著性](/statistics/ch10-09.html#hw15q2)</p>

## 9.6 均值置信区间与预测区间

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=28) · [本讲导学](/statistics/ch09-01.html) · [速查与勘误](/statistics/ch09-08.html) · [精选作业](/statistics/ch09-09.html)</p>

<p id="L9-m5" class="stats-module" markdown="span">模块 5　·　P49–53　·　Confidence Intervals for Mean Response &amp; Prediction Intervals</p>

本模块对应第 49 至 53 页（P49–P53），解决实际应用中最容易混淆的一对推断问题：给定一个新的预测变量取值 $$x_0$$，我们既可以估计<strong>该处总体平均响应</strong> $$\mathbb{E}(Y \mid X = x_0) = \beta_0 + \beta_1 x_0$$（构造<strong>[置信区间](/statistics/ch05-02.html#c73)</strong>），也可以预测<strong>未来单次新观测值</strong> $$Y_0$$ 的取值范围（构造<strong>预测区间</strong>）。两者的点估计完全相同，但区间宽度却多出一个至关重要的“$$+1$$”项！

<h3 id="L9-49" markdown="span">P49–51　均值响应 $$\mathbb{E}(Y \mid X = x_0) = \beta_0 + \beta_1 x_0$$ 的点估计与置信区间 <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>作业重点</strong> [HW14 Q2](/statistics/ch09-09.html#hw14q2) 推导 $$\hat\mu_0$$ 的方差，给出均值响应的 $$95\%$$ 置信区间。方差因子为 $$1/n+(x_0-\bar x)^2/S_{xx}$$，不加新个体的噪声项。</p>

12 月 21 日课上，老师用广告投入区分两个问题。同样把预算定在 $$x_0$$，问“许多可比市场平均能卖多少”，目标是固定的 $$\mu_0=\mathbb{E}(Y\mid X=x_0)$$。问“下一家市场实际会卖多少”，目标变成 $$Y_0=\mu_0+\varepsilon_0$$。两问的点估计相同，写区间前却要先决定<strong>把哪个量放在枢轴量的分子里</strong>。这正是 Lecture 5 的枢轴量法。

对于给定的自变量取值 $$x_0 \in \mathbb{R}$$，总体均值响应 $$\mathbb{E}(Y \mid X = x_0) = \beta_0 + \beta_1 x_0$$ 的自然点估计量为（P49）：

$$
\hat{y}_0 = \hat{\beta}_0 + \hat{\beta}_1 x_0.
$$

下面遵循 P50 的步骤推导它的精确分布与枢轴量：

<div id="c150" class="theorem" markdown="1">

<h4 markdown="span">结论　均值响应估计量分布与精确置信区间（P49–P51）</h4>

在条件正态回归模型 $$Y_i \sim N(\beta_0 + \beta_1 x_i, \sigma^2)$$（$$i=1,\dots,n$$ 独立）下：

1.  点估计量 $$\hat{\beta}_0 + \hat{\beta}_1 x_0$$ 精确服从正态分布：

    $$
    \hat{\beta}_0 + \hat{\beta}_1 x_0 \sim N\left(\beta_0 + \beta_1 x_0,\; \sigma^2\left(\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right)\right);
    $$

2.  用残差标准误 $$S = \sqrt{\mathrm{RSS}/(n-2)}$$ 替换 $$\sigma$$，得到精确枢轴量（自由度为 $$n - 2$$）：

    $$
    \frac{\hat{\beta}_0 + \hat{\beta}_1 x_0 - (\beta_0 + \beta_1 x_0)}{S\sqrt{\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}}} \sim t_{n-2};
    $$

3.  反解该枢轴量，得到 $$\beta_0 + \beta_1 x_0$$ 的 $$100(1-\alpha)\%$$ 双侧置信区间（P51）：

    $$
    \begin{gathered}
        \hat{\beta}_0 + \hat{\beta}_1 x_0 - t_{n-2,\,1-\alpha/2}\, S\sqrt{\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}} \\
        \le\; \beta_0 + \beta_1 x_0 \;\le\;
        \hat{\beta}_0 + \hat{\beta}_1 x_0 + t_{n-2,\,1-\alpha/2}\, S\sqrt{\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}},
      \end{gathered}
    $$

    其中 $$t_{n-2,\,1-\alpha/2}$$ 为 $$t_{n-2}$$ 分布的下侧 $$(1-\alpha/2)$$ 分位数。

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**P50 均值、方差与枢轴分布推导。**

1.  <strong>无偏性与正态性</strong>：由于 $$\hat{\beta}_0$$ 与 $$\hat{\beta}_1$$ 都是独立正态变量 $$Y_1, \dots, Y_n$$ 的线性组合，故 $$\hat{\beta}_0 + \hat{\beta}_1 x_0$$ 也是 $$Y_1, \dots, Y_n$$ 的线性组合，从而服从正态分布；且 $$\mathbb{E}(\hat{\beta}_0 + \hat{\beta}_1 x_0) = \beta_0 + \beta_1 x_0$$。

2.  <strong>方差推导（直接展开法，P50）</strong>：利用 Module 3 算出的 $$\operatorname{Var}(\hat{\beta}_0)$$、$$\operatorname{Var}(\hat{\beta}_1)$$ 与 $$\operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1)$$：

    $$
    \begin{align*}
        \operatorname{Var}(\hat{\beta}_0 + \hat{\beta}_1 x_0)
        &= \operatorname{Var}(\hat{\beta}_0) + x_0^2 \operatorname{Var}(\hat{\beta}_1) + 2 x_0 \operatorname{Cov}(\hat{\beta}_0, \hat{\beta}_1) \\
        &= \frac{\sigma^2}{n S_{xx}}\sum_{i=1}^n x_i^2 + \frac{\sigma^2 x_0^2}{S_{xx}} - \frac{2\sigma^2 x_0 \bar{x}}{S_{xx}} \\
        &= \frac{\sigma^2}{S_{xx}}\left(\frac{1}{n}\sum_{i=1}^n x_i^2 - \bar{x}^2 + \bar{x}^2 - 2x_0\bar{x} + x_0^2\right) \\
        &= \frac{\sigma^2}{S_{xx}}\left(\frac{1}{n}\left[\sum_{i=1}^n x_i^2 - \frac{1}{n}\Bigl(\sum_{i=1}^n x_i\Bigr)^2\right] + (x_0 - \bar{x})^2\right) \\
        &= \sigma^2 \left(\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right).
      \end{align*}
    $$

    （<strong>巧算捷径</strong>：因为 $$\hat{\beta}_0 = \bar{Y} - \hat{\beta}_1\bar{x}$$，所以 $$\hat{\beta}_0 + \hat{\beta}_1 x_0 = \bar{Y} + \hat{\beta}_1(x_0 - \bar{x})$$。再由 $$\operatorname{Cov}(\bar{Y}, \hat{\beta}_1) = 0$$，两步立得 $$\operatorname{Var}(\hat{\beta}_0 + \hat{\beta}_1 x_0) = \operatorname{Var}(\bar{Y}) + (x_0-\bar{x})^2\operatorname{Var}(\hat{\beta}_1) = \sigma^2\bigl(\frac{1}{n} + \frac{(x_0-\bar{x})^2}{S_{xx}}\bigr)$$！）

3.  <strong>独立性与 $$t_{n-2}$$ 分布</strong>：由 Theorem 11.3.3，$$(\hat{\beta}_0, \hat{\beta}_1)$$ 与 $$S^2$$ 相互独立，故 $$\hat{\beta}_0 + \hat{\beta}_1 x_0$$ 与 $$S^2$$ 也相互独立，且 $$\frac{(n-2)S^2}{\sigma^2} \sim \chi^2_{n-2}$$。按照 $$t$$ 分布定义：

    $$
    \frac{\hat{\beta}_0 + \hat{\beta}_1 x_0 - (\beta_0 + \beta_1 x_0)}{S\sqrt{\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}}}
        = \frac{\dfrac{(\hat{\beta}_0 + \hat{\beta}_1 x_0) - (\beta_0 + \beta_1 x_0)}{\sigma\sqrt{\frac{1}{n} + \frac{(x_0-\bar{x})^2}{S_{xx}}}}}{\sqrt{\dfrac{(n-2)S^2/\sigma^2}{n-2}}}
        \sim t_{n-2}. \;\square
    $$

注意置信区间的半宽取决于 $$x_0$$ 与样本中心 $$\bar{x}$$ 的距离 $$\vert x_0 - \bar{x}\vert$$（P51）：<strong>当且仅当 $$x_0 = \bar{x}$$ 时，置信区间长度达到最小值</strong>；当 $$x_0$$ 远离样本中心（外推，extrapolation）时，区间会呈双曲线形急剧变宽。

</details>

<div class="supp" markdown="1">

**直觉　为什么只估计一个均值，分母仍用 $$n-2$$？**

把 $$h_0=1/n+(x_0-\bar x)^2/S_{xx}$$ 记作均值估计的方差因子。由 P34–38，

$$
Z=\frac{\hat\mu_0-\mu_0}{\sigma\sqrt{h_0}}\sim N(0,1),\qquad
 U=\frac{\mathrm{RSS}}{\sigma^2}\sim\chi^2_{n-2},\qquad Z\perp U .
$$

因此 $$Z/\sqrt{U/(n-2)}$$ 服从 $$t_{n-2}$$。自由度由<strong>用多少个独立方向拟合了原数据</strong>决定。即使只问一个线性组合，拟合时仍用了截距与斜率两列。原课件 P49–50 出现的 $$n-1$$ 在这里应按 P51 改成 $$n-2$$。过原点只拟合一列时才用 $$n-1$$。

</div>

<p class="related" markdown="span"><span>关联作业</span> [HW14 第 2 题　均值响应的估计与置信区间](/statistics/ch09-09.html#hw14q2)</p>

<h3 id="L9-52" markdown="span">P52–53　新观测值 $$Y_0$$ 的预测区间（Prediction Interval） <small class="priority key">重点</small></h3>

<p class="review crimson" markdown="span"><strong>过原点回归</strong> 过原点时新观测的预测区间为 $$x_0\hat\beta_1\pm t_{n-1,1-\alpha/2}\,s\sqrt{1+x_0^2/\sum_i x_i^2}$$。</p>

接下来把目标从“确定性参数 $$\theta = \beta_0 + \beta_1 x_0$$”切换为“尚未观测到的随机变量 $$Y_0$$”（P52）：

<div id="c151" class="definition" markdown="1">

<h4 markdown="span">定义　预测区间的严格定义（Prediction Interval，P52）</h4>

基于已观测训练数据 $$\mathcal{D} = \{(x_1, Y_1), \dots, (x_n, Y_n)\}$$，对于 $$x = x_0$$ 处即将产生、尚未观测到的新随机变量 $$Y_0$$，一个 $$100(1-\alpha)\%$$ <strong>预测区间（prediction interval）</strong> $$[L(\mathcal{D}), U(\mathcal{D})]$$ 要求满足：

$$
P_\theta\bigl(L(\mathcal{D}) \le Y_0 \le U(\mathcal{D})\bigr) \ge 1 - \alpha \qquad \forall\,\theta = (\beta_0, \beta_1, \sigma^2).
$$

（与估计确定性参数 $$\theta$$ 的置信区间相比，这里的概率同时对历史训练样本 $$\mathcal{D}$$ 和新观测 $$Y_0$$ 的联合随机性取概率！）

</div>

假设新观测 $$Y_0 \sim N(\beta_0 + \beta_1 x_0, \sigma^2)$$ 且<strong>独立于</strong>先前的训练样本 $$(x_1, Y_1), \dots, (x_n, Y_n)$$（P52）。考察预测误差 $$Y_0 - (\hat{\beta}_0 + \hat{\beta}_1 x_0)$$（P53）：

-   <strong>正态性与零均值</strong>：因为 $$Y_0$$ 与 $$\hat{\beta}_0 + \hat{\beta}_1 x_0$$ 是独立的正态随机变量，两者之差服从正态分布，且期望为

    $$
    \mathbb{E}\bigl(Y_0 - (\hat{\beta}_0 + \hat{\beta}_1 x_0)\bigr) = (\beta_0 + \beta_1 x_0) - (\beta_0 + \beta_1 x_0) = 0.
    $$

-   <strong>预测误差方差</strong>：由 $$Y_0$$ 与历史样本（从而与 $$\hat{\beta}_0 + \hat{\beta}_1 x_0$$）相互独立，方差直接相加：

    $$
    \begin{align*}
        \operatorname{Var}\bigl(Y_0 - (\hat{\beta}_0 + \hat{\beta}_1 x_0)\bigr)
        &= \operatorname{Var}(Y_0) + \operatorname{Var}(\hat{\beta}_0 + \hat{\beta}_1 x_0) \\
        &= \sigma^2 + \sigma^2\left(\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right)
         = \sigma^2\left(1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right).
      \end{align*}
    $$

-   <strong>独立性与预测区间</strong>：同样因为 $$(Y_0, \hat{\beta}_0, \hat{\beta}_1)$$ 与 $$S^2$$ 独立，标准化后仍服从 $$t_{n-2}$$ 分布，反解即得 $$Y_0$$ 的 $$100(1-\alpha)\%$$ 精确预测区间（P53）：

    $$
    \begin{gathered}
        \hat{\beta}_0 + \hat{\beta}_1 x_0 - t_{n-2,\,1-\alpha/2}\, S\sqrt{1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}} \\
        \le\; Y_0 \;\le\;
        \hat{\beta}_0 + \hat{\beta}_1 x_0 + t_{n-2,\,1-\alpha/2}\, S\sqrt{1 + \frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}}.
      \end{gathered}
    $$

<div class="supp" markdown="1">

**直觉　预测区间比置信区间多出的那个“$$+1$$”究竟代表什么？（P52–P53）**

一个随机变量 $$Y_0$$ 的波动性天然高于一个固定未知参数 $$\beta_0 + \beta_1 x_0$$，因此预测区间必然比均值置信区间更宽：

-   平方根内部的两部分有着清晰的误差来源分解：$$\underbrace{\frac{1}{n} + \frac{(x_0-\bar{x})^2}{S_{xx}}}_{\text{可约误差（认知不确定性）}}$$ 源于我们只用有限样本估计直线 $$(\hat{\beta}_0, \hat{\beta}_1)$$；而多出来的 $$\underbrace{1}_{\text{不可约误差（随机噪声）}}$$ 源于新观测个体自身的随机扰动 $$\varepsilon_0 \sim N(0, \sigma^2)$$。
-   固定 $$x_0$$，若设计使 $$h_0\to0$$ 且 $$S\overset{P}{\to}\sigma$$，均值响应区间的半宽趋于 $$0$$，新观测预测区间的半宽却趋于 $$z_{1-\alpha/2}\sigma$$。样本再多也无法预知下一次的独立误差。

</div>

<aside class="stats-lab" id="lab-L9-52" data-lab="L9-52" markdown="1">

<p class="lab-label">随堂互动</p>
<h4>同一个位置，预测区间宽多少？</h4>

把广告预算中心化，从平均预算向两边移动 x₀，比较平均销量和新市场销量的 95% 区间。

<div data-experiment hidden>
<div data-control><label>新点位置 x₀ <output for="control-L9-52"></output><input type="range" id="control-L9-52" min="-50" max="50" step="1" value="0"></label></div>
<div data-plot></div>
<div data-values aria-live="polite"></div>
<p data-note></p>
</div>

<details class="lab-why" markdown="1">
<summary>为什么？</summary>

带截距的正态回归中，取 n = 12，x̄ = 0，Sxx = 20，残差标准误为 1。平均响应的标准误是 √(1/12+x₀²/20)。新观测还有独立噪声，根号内多出 1。两种区间都用自由度为 10 的 t 分位数 2.228。

[相关知识卡　预测区间的严格定义（Prediction Interval，P52）](/statistics/ch09-06.html#c151)

</details>

</aside>

<div class="example" markdown="1">

<h4 markdown="span">例题　同一笔广告预算，为什么会出现 $$h_i$$、$$1-h_i$$ 和 $$1+h_i$$？</h4>

预算 $$x_i$$ 已出现在训练数据中。现在分别问该预算下的平均销量、原来第 $$i$$ 家市场的拟合误差、另一家独立市场的预测误差。三个随机量的方差各是多少？

</div>

<details class="derivation" open markdown="1">
<summary>详细解答</summary>

记 $$h_i=1/n+(x_i-\bar x)^2/S_{xx}$$，$$\hat Y_i=\hat\mu(x_i)$$。由 P32 的线性表示，$$\hat Y_i$$ 中 $$Y_i$$ 自身的权重是 $$h_i$$，故 $$\operatorname{Cov}(Y_i,\hat Y_i)=\sigma^2 h_i$$。于是

$$
\begin{aligned}
 \operatorname{Var}(\hat Y_i-\mu_i)&=\sigma^2 h_i,\\
 \operatorname{Var}(Y_i-\hat Y_i)&=\sigma^2+\sigma^2 h_i-2\sigma^2 h_i=\sigma^2(1-h_i),\\
 \operatorname{Var}(Y_{\rm new}-\hat Y_i)&=\sigma^2+\sigma^2 h_i=\sigma^2(1+h_i).
\end{aligned}
$$

原市场参与了拟合，新市场没有。判断用哪个式子，只要问一句：<strong>待预测的那个 $$Y$$ 是否已经用来拟合直线？</strong> 即使 $$x$$ 完全相同，两次观测的误差也可以相互独立。

12 月 21 日课上还强调了预测的适用条件。若新市场的顾客结构变了，导致相同投入下平均销量也变了，$$Y_{\rm new}$$ 的条件均值便不再是原来的 $$\mu_i$$。上式中的 $$+1$$ 只补偿新误差的方差，不能纠正这种系统偏移，原来的覆盖率也就没有保证。

</details>

<p class="related" markdown="span"><span>关联作业</span> [HW14 第 2 题　均值响应的估计与置信区间](/statistics/ch09-09.html#hw14q2)</p>

## 9.7 Working–Hotelling 同时置信带

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=32) · [本讲导学](/statistics/ch09-01.html) · [速查与勘误](/statistics/ch09-08.html) · [精选作业](/statistics/ch09-09.html)</p>

<p id="L9-m6" class="stats-module" markdown="span">模块 6　·　P54–59　·　Simultaneous Estimation &amp; Confidence Bands</p>

本模块对应第 54 至 59 页（P54–P59）。前面的置信区间一次只针对<strong>单个</strong>指定点 $$x_0$$ 保证 $$1-\alpha$$ 覆盖率；如果我们要同时对 $$m$$ 个点乃至<strong>整条回归直线（所有 $$x_0 \in \mathbb{R}$$）</strong>给出联合置信保证，就会遇到多重比较覆盖率塌缩的问题。本模块先用 Bonferroni 校正解决有限个点 $$x_{01}, \dots, x_{0m}$$ 的问题（P54），随后完整陈述并严格证明贯穿全讲收官的经典定理——<strong>Working–Hotelling 同时置信带（Theorem 11.3.6，P55–P59）</strong>，并用图形直观对比点态置信区间与同时置信带的几何形状。

<p class="review slate" markdown="span"><strong>课堂未展开</strong> 12 月 21 日讲完 P52–53 的单个新观测预测区间后，老师转入多元回归。两次课均未展开 P54–59，未明确说不考。L8 的 Bonferroni 多重比较仍按 L8 的作业要求复习。这里保留有限多个点与整条直线的区别及证明。</p>

<h3 id="L9-54" markdown="span">P54　有限个点的同时置信区间：Bonferroni 校正 <small class="priority">不考/没多讲</small></h3>

有时我们需要同时对多个预测点 $$x_{01}, x_{02}, \dots, x_{0m}$$ 处的总体均值 $$\mathbb{E}(Y \mid X = x_{0i}) = \beta_0 + \beta_1 x_{0i}$$（$$i = 1, \dots, m$$）给出置信区间（P54）。如果每个区间仍用 $$t_{n-2,\,1-\alpha/2}$$，由于“至少有一个区间未覆盖真值”的错误概率会随着 $$m$$ 增大而累积，整体同时覆盖概率将低于 $$1 - \alpha$$。

利用与 Lecture 8 相同的 <strong>Bonferroni 不等式（Bonferroni Inequality）</strong>，只需把每个单点的显著性水平收紧为 $$\alpha / m$$（即双侧分位数改为 $$1 - \frac{\alpha}{2m}$$），就能保证<strong>全部 $$m$$ 个区间同时覆盖各自真实均值</strong>的概率至少为 $$1 - \alpha$$：

$$
\begin{gathered}
  \hat{\beta}_0 + \hat{\beta}_1 x_{0i} - t_{n-2,\,1-\alpha/(2m)}\, S\sqrt{\frac{1}{n} + \frac{(x_{0i} - \bar{x})^2}{S_{xx}}} \\
  \le\; \beta_0 + \beta_1 x_{0i} \;\le\;
  \hat{\beta}_0 + \hat{\beta}_1 x_{0i} + t_{n-2,\,1-\alpha/(2m)}\, S\sqrt{\frac{1}{n} + \frac{(x_{0i} - \bar{x})^2}{S_{xx}}},
\end{gathered}
$$

对 $$i = 1, \dots, m$$ 同时成立的概率 $$\ge 1 - \sum_{i=1}^m \frac{\alpha}{m} = 1 - \alpha$$。

然而，当 $$m \to \infty$$（例如希望整条回归直线同时被夹在置信带内）时，$$t_{n-2,\,1-\alpha/(2m)} \to +\infty$$，Bonferroni 方法彻底失效！我们需要一个对<strong>全体无穷多个 $$x_0 \in \mathbb{R}$$</strong> 同时成立的精确置信带。

<h3 id="L9-55" markdown="span">P55–59　Working–Hotelling 同时置信带：Theorem 11.3.6 及其完整证明 <small class="priority">不考/没多讲</small></h3>

<div id="c152" class="theorem" markdown="1">

<h4 markdown="span">结论　Theorem 11.3.6（Working–Hotelling 同时置信带，Casella &amp; Berger，P55）</h4>

在条件正态回归模型 $$Y_i \sim N(\beta_0 + \beta_1 x_i, \sigma^2)$$（$$i=1,\dots,n$$ 独立，$$S_{xx} > 0$$）下，记常数

$$
M_\alpha = \sqrt{2 F_{2,\,n-2,\,1-\alpha}},
$$

其中 $$F_{2,\,n-2,\,1-\alpha}$$ 为自由度为 $$(2, n-2)$$ 的 $$F$$ 分布的下侧 $$(1-\alpha)$$ 分位数。则以下置信带<strong>对所有 $$x_0 \in \mathbb{R}$$ 同时成立</strong>的概率恰好（从而至少）为 $$1 - \alpha$$：

$$
\begin{align*}
  P\Biggl(&\hat{\beta}_0 + \hat{\beta}_1 x_0 - M_\alpha\, S\sqrt{\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}} \\
  &\qquad\le \beta_0 + \beta_1 x_0 \le
  \hat{\beta}_0 + \hat{\beta}_1 x_0 + M_\alpha\, S\sqrt{\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}},\;\; \forall\, x_0 \in \mathbb{R}\Biggr) = 1 - \alpha.
\end{align*}
$$

</div>

在证明 Theorem 11.3.6 之前，先建立 P55 给出的核心代数引理（并补全其严格证明）：

<div id="c153" class="theorem" markdown="1">

<h4 markdown="span">结论　关键代数引理（P55）</h4>

设 $$a, b, c, d$$ 为实常数，且 $$c > 0$$，$$d > 0$$。则有

$$
\sup_{t \in \mathbb{R}} \frac{(a + b t)^2}{c + d t^2} = \frac{a^2}{c} + \frac{b^2}{d}.
$$

（当 $$a \ne 0$$ 时，该上确界在有限点 $$t^* = \frac{bc}{ad}$$ 处作为最大值达到；当 $$a = 0, b \ne 0$$ 时，随着 $$\vert t\vert\to\infty$$ 单调趋近于上确界 $$b^2/d$$。）

</div>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**引理的 Cauchy–Schwarz 证明（P55 补全）。**

对任意 $$t \in \mathbb{R}$$，把分子拆成内积形式并用 Cauchy–Schwarz 不等式：

$$
(a + b t)^2 = \left(\frac{a}{\sqrt{c}}\cdot \sqrt{c} + \frac{b}{\sqrt{d}}\cdot \sqrt{d}\,t\right)^2
  \le \left(\frac{a^2}{c} + \frac{b^2}{d}\right)(c + d t^2).
$$

两边同除以 $$c + dt^2 > 0$$ 即得对一切 $$t \in \mathbb{R}$$ 均有 $$\frac{(a+bt)^2}{c+dt^2} \le \frac{a^2}{c} + \frac{b^2}{d}$$。验证等号（上确界）可达性：

-   若 $$a \ne 0$$，取 $$t^* = \frac{bc}{ad}$$，此时向量 $$(\sqrt{c}, \sqrt{d}t^*)$$ 与 $$(\frac{a}{\sqrt{c}}, \frac{b}{\sqrt{d}})$$ 严格成比例，等号成立：

    $$
    \frac{(a + b t^*)^2}{c + d(t^*)^2} = \frac{\bigl(a + \frac{b^2 c}{ad}\bigr)^2}{c + \frac{b^2 c^2}{a^2 d}} = \frac{\frac{(a^2 d + b^2 c)^2}{a^2 d^2}}{\frac{c(a^2 d + b^2 c)}{a^2 d}} = \frac{a^2 d + b^2 c}{cd} = \frac{a^2}{c} + \frac{b^2}{d};
    $$

-   若 $$a = 0$$，则 $$\lim_{t \to \infty} \frac{b^2 t^2}{c + d t^2} = \frac{b^2}{d} = \frac{0^2}{c} + \frac{b^2}{d}$$，故 $$\sup_{t \in \mathbb{R}} \frac{(a+bt)^2}{c+dt^2} = \frac{a^2}{c} + \frac{b^2}{d}$$ 始终成立。$$\square$$

现在跟随 P56–P59 完成 Theorem 11.3.6 的完整证明：

</details>

<details class="derivation" open markdown="1">
<summary>严格证明</summary>

**第一步：将“对所有 $$x_0$$ 同时成立”转化为“上确界不等式”（P56）。**

把双侧不等式移项并平方（注意 $$S > 0$$ 以概率 $$1$$ 成立），事件“对所有 $$x_0 \in \mathbb{R}$$ 不等式同时成立”等价于：

$$
\frac{\bigl[(\hat{\beta}_0 + \hat{\beta}_1 x_0) - (\beta_0 + \beta_1 x_0)\bigr]^2}{S^2\left(\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right)} \le M_\alpha^2 \qquad \forall\, x_0 \in \mathbb{R},
$$

这又完全等价于上确界满足（P56）：

$$
P\left(\sup_{x_0 \in \mathbb{R}} \frac{\bigl[(\hat{\beta}_0 + \hat{\beta}_1 x_0) - (\beta_0 + \beta_1 x_0)\bigr]^2}{S^2\left(\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right)} \le M_\alpha^2\right) = 1 - \alpha.
$$

**第二步：围绕 $$\bar{x}$$ 中心化并代入 $$t = x_0 - \bar{x}$$（P56–P57）。**

利用 $$\hat{\beta}_0 = \bar{Y} - \hat{\beta}_1 \bar{x}$$ 与 $$\beta_0 = \mu_{\bar{Y}} - \beta_1 \bar{x}$$（其中 $$\mu_{\bar{Y}} \mathrel{:=} \mathbb{E}(\bar{Y}) = \beta_0 + \beta_1 \bar{x}$$），把估计直线与真实直线统一改写为关于 $$x_0 - \bar{x}$$ 的形式：

$$
\hat{\beta}_0 + \hat{\beta}_1 x_0 = \bar{Y} + \hat{\beta}_1(x_0 - \bar{x}), \qquad
  \beta_0 + \beta_1 x_0 = \mu_{\bar{Y}} + \beta_1(x_0 - \bar{x}).
$$

令 $$t = x_0 - \bar{x}$$。当 $$x_0$$ 取遍 $$\mathbb{R}$$ 时，$$t$$ 也取遍 $$\mathbb{R}$$，且目标分式化简为（P57）：

$$
\frac{\bigl[(\hat{\beta}_0 + \hat{\beta}_1 x_0) - (\beta_0 + \beta_1 x_0)\bigr]^2}{S^2\left(\frac{1}{n} + \frac{(x_0 - \bar{x})^2}{S_{xx}}\right)}
  = \frac{\bigl[(\bar{Y} - \mu_{\bar{Y}}) + (\hat{\beta}_1 - \beta_1)t\bigr]^2}{S^2\left(\frac{1}{n} + \frac{t^2}{S_{xx}}\right)}.
$$

**第三步：套用引理求上确界（P58）。**

在引理中取 $$a = \bar{Y} - \mu_{\bar{Y}}$$、$$b = \hat{\beta}_1 - \beta_1$$、$$c = \frac{1}{n} > 0$$、$$d = \frac{1}{S_{xx}} > 0$$（并将公共因子 $$1/S^2$$ 提出上确界之外）：

$$
\begin{align*}
  \sup_{t \in \mathbb{R}} \frac{\bigl[(\bar{Y} - \mu_{\bar{Y}}) + (\hat{\beta}_1 - \beta_1)t\bigr]^2}{S^2\left(\frac{1}{n} + \frac{t^2}{S_{xx}}\right)}
  &= \frac{1}{S^2}\left(\frac{(\bar{Y} - \mu_{\bar{Y}})^2}{1/n} + \frac{(\hat{\beta}_1 - \beta_1)^2}{1/S_{xx}}\right) \\
  &= \frac{\dfrac{(\bar{Y} - \mu_{\bar{Y}})^2}{\sigma^2 / n} + \dfrac{(\hat{\beta}_1 - \beta_1)^2}{\sigma^2 / S_{xx}}}{S^2 / \sigma^2}.
\end{align*}
$$

**第四步：确定精确 $$F$$ 分布与临界常数 $$M_\alpha$$（P58–P59）。**

逐项检查右端分式的分布与独立性：

1.  由 $$\bar{Y} \sim N(\mu_{\bar{Y}}, \sigma^2/n)$$ 与 $$\hat{\beta}_1 \sim N(\beta_1, \sigma^2/S_{xx})$$，两个标准化平方项 $$\frac{(\bar{Y}-\mu_{\bar{Y}})^2}{\sigma^2/n}$$ 与 $$\frac{(\hat{\beta}_1-\beta_1)^2}{\sigma^2/S_{xx}}$$ 各自均服从 $$\chi^2_1$$ 分布。
2.  由 Module 3 已证的“黄金零协方差” $$\operatorname{Cov}(\bar{Y}, \hat{\beta}_1) = 0$$，且 $$(\bar{Y}, \hat{\beta}_1)$$ 联合正态，故 $$\bar{Y}$$ 与 $$\hat{\beta}_1$$ <strong>相互独立</strong>。因此分子是两个独立 $$\chi^2_1$$ 变量之和，精确服从 $$\chi^2_2$$ 分布！
3.  由 Theorem 11.3.3，$$(\hat{\beta}_0, \hat{\beta}_1)$$ 与 $$S^2$$ 相互独立；又因为 $$(\bar{Y}, \hat{\beta}_1) = (\hat{\beta}_0 + \hat{\beta}_1 \bar{x}, \hat{\beta}_1)$$ 是 $$(\hat{\beta}_0, \hat{\beta}_1)$$ 的确定性线性函数，故分子（$$\chi^2_2$$）与分母中的 $$\frac{(n-2)S^2}{\sigma^2}$$（$$\chi^2_{n-2}$$）<strong>相互独立</strong>！

因此按照 $$F$$ 分布的定义（分子自由度 $$2$$、分母自由度 $$n-2$$）：

$$
\frac{1}{2}\cdot \frac{\dfrac{(\bar{Y} - \mu_{\bar{Y}})^2}{\sigma^2 / n} + \dfrac{(\hat{\beta}_1 - \beta_1)^2}{\sigma^2 / S_{xx}}}{S^2 / \sigma^2}
  = \frac{\chi^2_2 / 2}{\chi^2_{n-2} / (n-2)} \sim F_{2,\,n-2},
$$

即整个上确界统计量精确服从 $$2 F_{2,\,n-2}$$ 分布（P58）：

$$
\sup_{t \in \mathbb{R}} \frac{\bigl[(\bar{Y} - \mu_{\bar{Y}}) + (\hat{\beta}_1 - \beta_1)t\bigr]^2}{S^2\left(\frac{1}{n} + \frac{t^2}{S_{xx}}\right)} \sim 2 F_{2,\,n-2}.
$$

令 $$M_\alpha^2 = 2 F_{2,\,n-2,\,1-\alpha}$$（即 $$M_\alpha = \sqrt{2 F_{2,\,n-2,\,1-\alpha}}$$），立得（P59）：

$$
P\left(\sup_{t \in \mathbb{R}} \frac{\bigl[(\bar{Y} - \mu_{\bar{Y}}) + (\hat{\beta}_1 - \beta_1)t\bigr]^2}{S^2\left(\frac{1}{n} + \frac{t^2}{S_{xx}}\right)} \le M_\alpha^2\right)
  = P\bigl(2 F_{2,\,n-2} \le 2 F_{2,\,n-2,\,1-\alpha}\bigr) = 1 - \alpha. \;\square
$$

![Working–Hotelling 同时置信带：Theorem 11.3.6 及其完整证明 · 图 5](fig/lecture-09-05.png){: width="1500" height="657" loading="lazy" decoding="async" }

</details>

<div class="supp" markdown="1">

**直觉　四种“区间/带”的临界因子对比与直观几何意义**

把 Module 5 与 Module 6 的四种推断工具并排对比，核心结构完全统一在同一个公式骨架 $$\hat{\beta}_0 + \hat{\beta}_1 x_0 \pm C \cdot S \sqrt{D(x_0)}$$ 中，区别仅在于临界常数 $$C$$ 与是否包含 $$+1$$：

-   <strong>单点均值置信区间</strong>（P51）：$$C = t_{n-2,\,1-\alpha/2}$$，$$D(x_0) = \frac{1}{n} + \frac{(x_0-\bar{x})^2}{S_{xx}}$$（只针对单个 $$x_0$$）；
-   <strong>单点新观测预测区间</strong>（P53）：$$C = t_{n-2,\,1-\alpha/2}$$，$$D(x_0) = \mathbf{1} + \frac{1}{n} + \frac{(x_0-\bar{x})^2}{S_{xx}}$$（多出不可约观测噪声 $$+1$$）；
-   <strong>有限 $$m$$ 点 Bonferroni 均值区间</strong>（P54）：$$C = t_{n-2,\,1-\alpha/(2m)}$$，$$D(x_0) = \frac{1}{n} + \frac{(x_0-\bar{x})^2}{S_{xx}}$$；
-   <strong>全域 Working–Hotelling 同时置信带</strong>（P55）：$$C = \sqrt{2F_{2,n-2,\,1-\alpha}}$$，$$D(x_0) = \frac{1}{n} + \frac{(x_0-\bar{x})^2}{S_{xx}}$$（以概率 $$1-\alpha$$ 同时包住整条真实直线 $$\beta_0 + \beta_1 x_0$$，本质是 Lecture 8 Scheffé 多重比较思想在连续直线参数空间 $$(\beta_0, \beta_1)^T \in \mathbb{R}^2$$ 上的精准对应！）。

</div>

## 9.8 速查与勘误

<p class="stats-links" markdown="span">[对照 PDF](/statistics/pdf/lecture-09.pdf#page=36) · [本讲导学](/statistics/ch09-01.html) · [精选作业](/statistics/ch09-09.html)</p>

<h3 id="L9-summary" markdown="span">全讲速查</h3>

**Lecture 9：Linear Models I 期末核心速查表**

<h4 markdown="span">速查　一、最小二乘估计、BLUE 与正态模型抽样分布</h4>

| 概念 / 定理 | 核心公式与关键结论 |
| :--- | :--- |
| <strong>中心化平方和与 OLS</strong> | $$S_{xx}=\sum(x_i-\bar{x})^2,\; S_{yy}=\sum(y_i-\bar{y})^2,\; S_{xy}=\sum(x_i-\bar{x})(y_i-\bar{y})$$； |
|  | $$\hat{\beta}_1 = \frac{S_{xy}}{S_{xx}}$$，$$\hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$$（唯一极小化 $$\mathrm{RSS} = \sum (y_i-\beta_0-\beta_1 x_i)^2$$）。 |
| <strong>BLUE 与实验设计</strong> | 零均值、同方差 $$\sigma^2$$、不相关误差下，LS 估计量为 BLUE（Gauss–Markov 定理）；$$\operatorname{Var}(\hat{\beta}_1)=\frac{\sigma^2}{S_{xx}}$$；$$[e,f]$$ 上偶数样本使 $$S_{xx}$$ 最大的是端点对半两点设计。 |
| <strong>二维正态导出回归</strong> | $$(X,Y)^T\sim N_2((\mu_X,\mu_Y)^T,\Sigma)$$ $$\implies Y\mid X=x \sim N(\beta_0+\beta_1 x, \sigma^2)$$，其中 $$\beta_1=\rho\frac{\sigma_Y}{\sigma_X}$$，$$\beta_0=\mu_Y-\beta_1\mu_X$$，$$\sigma^2=\sigma_Y^2(1-\rho^2)$$。 |
| <strong>MLE 与无偏方差 $$S^2$$</strong> | 正态误差下 $$\hat{\boldsymbol{\beta}}_{\mathrm{MLE}}=\hat{\boldsymbol{\beta}}_{\mathrm{OLS}}$$；$$\hat{\sigma}^2_{\mathrm{MLE}}=\frac{1}{n}\mathrm{RSS}$$（期望 $$\frac{n-2}{n}\sigma^2$$）；无偏估计 $$S^2 = \frac{1}{n-2}\mathrm{RSS} = \mathrm{RSE}^2$$；残差方差 $$\operatorname{Var}(\hat{\varepsilon}_i)=\sigma^2\bigl(1-\frac{1}{n}-\frac{(x_i-\bar{x})^2}{S_{xx}}\bigr)$$。 |
| <strong>Theorem 11.3.3</strong> | $$\hat{\boldsymbol{\beta}}\sim N_2(\boldsymbol{\beta},\sigma^2(\mathbf{X}^T\mathbf{X})^{-1})$$：$$\operatorname{Var}(\hat{\beta}_0)=\sigma^2(\frac{1}{n}+\frac{\bar{x}^2}{S_{xx}})=\frac{\sigma^2\sum x_i^2}{n S_{xx}}$$，$$\operatorname{Cov}(\hat{\beta}_0,\hat{\beta}_1)=-\frac{\sigma^2\bar{x}}{S_{xx}}$$；$$\hat{\boldsymbol{\beta}}\perp\!\!\!\perp S^2$$ 且 $$\frac{(n-2)S^2}{\sigma^2}\sim \chi^2_{n-2}$$。 |
| <strong>系数检验与拟合优度</strong> | $$t=\frac{\hat{\beta}_1}{\operatorname{SE}(\hat{\beta}_1)}\overset{H_0}{\sim} t_{n-2}$$；$$\mathrm{SST}=\mathrm{SSR}+\mathrm{SSE}$$（$$\mathrm{TSS}=\mathrm{SST},\;\mathrm{RSS}=\mathrm{SSE}$$）；$$R^2 = 1-\frac{\mathrm{RSS}}{\mathrm{TSS}} = \frac{\mathrm{SSR}}{\mathrm{SST}} = r_1^2 = r_2^2$$。 |

<h4 markdown="span">速查　二、点预测、均值置信区间、预测区间与 Working–Hotelling 同时带</h4>

| 推断目标 | 分布 / 区间公式（下侧分位数记号） |
| :--- | :--- |
| <strong>单点均值 $$\beta_0+\beta_1 x_0$$ 置信区间</strong> | $$\hat{\beta}_0+\hat{\beta}_1 x_0 \sim N\!\left(\beta_0+\beta_1 x_0,\;\sigma^2\!\left(\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}\right)\right)$$； |
|  | $$100(1-\alpha)\%$$ CI：$$\hat{\beta}_0+\hat{\beta}_1 x_0 \pm t_{n-2,\,1-\alpha/2}\,S\sqrt{\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}}$$。 |
| <strong>新观测 $$Y_0$$ 预测区间</strong> | $$Y_0-(\hat{\beta}_0+\hat{\beta}_1 x_0) \sim N\!\left(0,\;\sigma^2\!\left(1+\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}\right)\right)$$； |
|  | $$100(1-\alpha)\%$$ PI：$$\hat{\beta}_0+\hat{\beta}_1 x_0 \pm t_{n-2,\,1-\alpha/2}\,S\sqrt{1+\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}}$$。 |
| <strong>有限 $$m$$ 点 Bonferroni 区间</strong> | 对 $$x_{01},\dots,x_{0m}$$ 同时成立：$$\hat{\beta}_0+\hat{\beta}_1 x_{0i} \pm t_{n-2,\,1-\alpha/(2m)}\,S\sqrt{\frac{1}{n}+\frac{(x_{0i}-\bar{x})^2}{S_{xx}}}$$。 |
| <strong>Working–Hotelling 同时带</strong> | Theorem 11.3.6（对 $$\forall\,x_0\in\mathbb{R}$$ 同时成立，覆盖率 $$=1-\alpha$$）： |
|  | $$\hat{\beta}_0+\hat{\beta}_1 x_0 \pm \sqrt{2F_{2,n-2,\,1-\alpha}}\,S\sqrt{\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}}$$。 |

<h4 markdown="span">速查　三、高频易错点与考试提醒</h4>

-   <strong>黄金零协方差 $$\operatorname{Cov}(\bar{Y}, \hat{\beta}_1) = 0$$</strong>：把拟合值写成 $$\hat{\beta}_0+\hat{\beta}_1 x_0 = \bar{Y} + \hat{\beta}_1(x_0-\bar{x})$$ 后，算 $$\operatorname{Var}(\hat{\beta}_0)$$、$$\operatorname{Cov}(\hat{\beta}_0,\hat{\beta}_1)$$、$$\operatorname{Var}(\hat{\beta}_0+\hat{\beta}_1 x_0)$$ 乃至证明 Working–Hotelling 定理（$$\bar{Y}\perp\!\!\!\perp\hat{\beta}_1$$）全部一步到位！
-   <strong>自由度必须是 $$n-2$$（切勿写成 $$n-1$$）</strong>：估计截距 $$\beta_0$$ 和斜率 $$\beta_1$$ 共耗去 $$2$$ 个自由度，所以 $$S^2 = \mathrm{RSS}/(n-2)$$、$$\frac{(n-2)S^2}{\sigma^2}\sim\chi^2_{n-2}$$、所有单点 $$t$$ 枢轴量均服从 $$t_{n-2}$$、Working–Hotelling 临界因子为 $$\sqrt{2F_{2,n-2,\,1-\alpha}}$$。
-   <strong>预测区间里的“$$+1$$”</strong>：均值置信区间估计固定参数 $$\beta_0+\beta_1 x_0$$，只含回归线估计方差；预测区间预测新随机变量 $$Y_0 = \beta_0+\beta_1 x_0 + \varepsilon_0$$，必须加上新个体噪声方差 $$\operatorname{Var}(\varepsilon_0)=\sigma^2$$（对应根号内的 $$+1$$）。
-   <strong>$$\mathrm{SSR}$$ 与 $$\mathrm{RSS}$$ 不要看反</strong>：$$\mathrm{SST} = \mathrm{TSS} = \sum(y_i-\bar{y})^2$$，$$\mathrm{SSE} = \mathrm{RSS} = \sum(y_i-\hat{y}_i)^2$$，$$\mathrm{SSR} = \sum(\hat{y}_i-\bar{y})^2$$。于是 $$R^2 = 1 - \frac{\mathrm{RSS}}{\mathrm{TSS}} = \frac{\mathrm{SSR}}{\mathrm{SST}}$$。
-   <strong>分位数上下侧约定</strong>：本讲记号 $$t_{n-2,\,1-\alpha/2}$$ 与 $$F_{2,n-2,\,1-\alpha}$$ 均采用<strong>下侧累积概率</strong>（例如 95% 置信度取 $$1-\alpha=0.95$$ 与 $$1-\alpha/2=0.975$$）。

<h3 id="L9-errata" markdown="span">勘误与符号对照</h3>

[对照 PDF 勘误页](/statistics/pdf/lecture-09.pdf#page=37)

**附录：原课件（Lecture 9）勘误与符号差异汇总**

本讲义正文已直接采用严格、自洽的正确公式与表述。为便于需要核对原始课程 Slides（Lecture 9）的读者查阅，现将原课件中的公式、符号、图表缺失与文字错漏按页码集中汇总如下：

<h4 markdown="span">速查　原课件（Lecture 9，P1–P59）逐页勘误清单</h4>

-   <strong>P1（英文重复词）</strong>：原课件标题页职务描述写为 “Research and and Chair”（多出一个 “and”）。
-   <strong>P3, P22, P25（配图缺失）</strong>：P3 写 “Plot below displays sales...”、P22 标题为 “Geometric Description of BLUE” 但正文留空、P25 写 “The least squares fit... is shown. Each grey line segment: an error...”，原课件均未渲染出对应图形。正文已以矢量 TikZ 图形补全 BLUE 三维几何球面相切图及广告数据拟合残差示意图。
-   <strong>P11, P13（文字笔误与求和上限错位）</strong>：P11 写 “make no. statistical assumption out the observations”（多出句点且 “about” 误作 “out”）；P13 一阶偏导公式将求和上限 $$n$$ 错排进被加项中，写作 $$\sum_{i=1} n(y_i - (\beta_0+\beta_1 x_i))$$ 与 $$\sum_{i=1} n x_i(y_i - (\beta_0+\beta_1 x_i))$$。正文已修正为 $$\sum_{i=1}^n$$ 并补全二阶 Hessian 矩阵验证。
-   <strong>P16, P17, P18, P20, P23（缩写与排版细节）</strong>：P16、P23 将最小二乘估计量（LSE / LS）误作 “LE estimators”；P17 公式编号 “(1)” 置左；P18 引理中 $$\max$$ 为斜体；P20 写为 “$$d'_i s$$ that satisfies”。正文已统一修正。
-   <strong>P28–P29（二维正态协方差阵与回归参数公式错误）</strong>：P28 协方差矩阵 $$\Sigma$$ 将非对角元 $$\operatorname{Cov}(X_i, Y_i)$$ 误写为相关系数 $$\rho$$（应为 $$\rho\,\sigma_X\sigma_Y$$）；P29 在写出 $$E(Y\mid X=x) = \beta_0 + \beta_1 x$$ 后，将参数误写为 $$\beta_1 = \rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)$$ 与 $$\beta_0 = \mu_Y - \rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X)$$（多乘了多余因子 $$(x-\mu_X)$$ 且截距中应为 $$\mu_X$$）。正文已修正为 $$\Sigma_{12}=\Sigma_{21}=\rho\sigma_X\sigma_Y$$，以及 $$\beta_1 = \rho\frac{\sigma_Y}{\sigma_X}$$、$$\beta_0 = \mu_Y - \rho\frac{\sigma_Y}{\sigma_X}\mu_X$$。
-   <strong>P30, P32, P34（$$\operatorname{Cov}(Y_i, \hat{\beta}_0)$$ 正负号错误与拼写笔误）</strong>：P30 写 “is. equivalent to minimize... LSE estimators”；P32 将 $$\operatorname{Cov}(Y_i, \hat{\beta}_0)$$ 误写为 $$\sigma^2\bigl(\frac{1}{n} + \frac{(x_i-\bar{x})\bar{x}}{S_{xx}}\bigr)$$（第二项应为负号）；P34 将教材作者 “Casella &amp; Berger” 拼作 “Caella &amp; Berger”。正文已修正为 $$\operatorname{Cov}(Y_i, \hat{\beta}_0) = \sigma^2\bigl(\frac{1}{n} - \frac{(x_i-\bar{x})\bar{x}}{S_{xx}}\bigr)$$ 并完整补全 P32 推导。
-   <strong>P37（幂等矩阵转置错位）</strong>：P37 末尾验证幂等性时将 $$X$$ 与 $$X^T$$ 写反，写作 $$(I - X^T(X^T X)^{-1}X)(I - X^T(X^T X)^{-1}X) = I - X^T(X^T X)^{-1}X$$（维数不匹配）。正文已修正为 $$\mathbf{M} = \mathbf{I}_n - \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T$$。
-   <strong>P39, P41, P42, P47, P48（下标遗漏、重复词与拼写）</strong>：P39 重复 “the the”，且概念式 $$\operatorname{SE}(\hat{\beta}_j)^2$$ 中使用未知 $$\sigma^2$$（实际检验需代入 $$S^2$$）；P41 与 P48 首行漏写第二个 $$\hat{y}_i$$ 的下标 $$i$$（写作 $$y_i - \hat{y}$$）；P42 缺少动词（“that associated with”）；P47 将 “pairs” 拼作 “paris”。正文已逐一修正并补全 P41、P48 证明。
-   <strong>P49–P54（枢轴量自由度 $$n-1$$ 误写与下标疏漏）</strong>：P49 首行误写 $$E(Y\mid X=x_))$$（漏写 $$0$$ 且多出括号）；P49 与 P50 均将均值响应枢轴量分布误写为 $$t_{n-1}$$（正确应为 $$t_{n-2}$$，与 P51 一致）；P50 遗漏斜率下标并切换记号（$$\hat{\beta}_0 + \hat{\beta}x_0$$ 与 $$\hat{\alpha} + \hat{\beta}x_0$$）；P51 漏写介词（“depends the values”）；P52 漏写词组（“wider than a parameter”）；P53 漏写下标（$$Var(Y)$$ 应为 $$\operatorname{Var}(Y_0)$$）；P54 根号内漏写下标 $$i$$（$$(x_0-\bar{x})^2$$ 应为 $$(x_{0i}-\bar{x})^2$$），且条件期望简写为 $$E(Y\mid x_{0i})$$。正文已全部修正为自由度 $$n-2$$ 与一致记号。
-   <strong>P55–P59（变量代换笔误与重复排版）</strong>：P55 末尾多出一行未使用的记号 “Denote $$\alpha = \beta_0$$ and $$\beta = \beta_1$$”；P57 首行将代换误写为 $$t = x = \bar{x}$$（正确应为 $$t = x_0 - \bar{x}$$），且末行重复了 P56 第三条公式说明；P58 多出句点 “Theorem 11.3.3.” 且 $$\max$$ 为斜体。正文已修正并补全全部证明细节。

## 9.9 精选作业与解答

<p class="stats-links" markdown="span">[本讲导学](/statistics/ch09-01.html) · [速查与勘误](/statistics/ch09-08.html)</p>

<h3 id="hw14q1" markdown="span">HW14 第 1 题　回归变量中心化</h3>

设 $$n>2$$，$$S_{xx}=\sum_i(x_i-\bar x)^2>0$$，$$S_{xy}=\sum_i(x_i-\bar x)(Y_i-\bar Y)$$。

设观测 $$(x_i,Y_i)$$（$$i=1,\ldots,n$$）满足

$$
Y_i=\alpha+\beta x_i+\epsilon_i,\qquad \epsilon_i\stackrel{\mathrm{iid}}\sim N(0,\sigma^2).
$$

将模型重新参数化为 $$Y_i=\alpha'+\beta'(x_i-\bar x)+\epsilon_i$$。$$\hat\alpha,\hat\beta$$ 分别是原参数的最大似然估计（MLE），$$\hat\alpha',\hat\beta'$$ 是新参数的 MLE。

1.  证明 $$\hat\beta'=\hat\beta$$。
2.  证明 $$\hat\alpha'$$ 一般不同于 $$\hat\alpha$$，且 $$\hat\alpha'=\bar Y$$；求 $$\hat\alpha'$$ 的分布。
3.  证明 $$\hat\alpha'$$ 和 $$\hat\beta'$$ 不相关，进而说明在正态误差假设下它们独立。

<details class="hint" markdown="1">
<summary>查看提示</summary>

用中心化后的自变量写正规方程。新截距对应原来哪个位置的均值？

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**解题思路**

正态同方差模型的对数似然函数为 $$\ell=-\frac n2\log(2\pi\sigma^2)-\frac1{2\sigma^2}\sum_i(Y_i-\alpha-\beta x_i)^2$$。因此估计回归系数等价于最小化残差平方和，MLE 与 OLS 一致。

> **[最小二乘（第 9 讲 P11–13）](/statistics/ch09-02.html#c139)**
>
> 正态同方差保证最大化似然等价于最小化残差平方和。中心化没有改变解释变量之间的距离。

**推导**

原模型的正规方程推出

$$
\hat\beta=\frac{S_{xy}}{S_{xx}},\qquad \hat\alpha=\bar Y-\hat\beta\bar x.
$$

令 $$z_i=x_i-\bar x$$，则 $$\bar z=0$$ 且 $$\sum z_i^2=S_{xx}$$。

(1) 中心化后的 OLS 斜率为

$$
\hat\beta'=\frac{\sum_i(z_i-\bar z)(Y_i-\bar Y)}{\sum_i(z_i-\bar z)^2}
=\frac{S_{xy}}{S_{xx}}=\hat\beta.
$$

(2) $$\hat\alpha'=\bar Y-\hat\beta'\bar z=\bar Y$$。同时真实参数满足 $$\alpha'=\alpha+\beta\bar x$$、$$\beta'=\beta$$。由 $$\bar Y=\alpha'+\bar\epsilon$$ 及 $$\bar\epsilon\sim N(0,\sigma^2/n)$$，

$$
\boxed{\hat\alpha'\sim N\left(\alpha+\beta\bar x,\frac{\sigma^2}{n}\right).}
$$

且 $$\hat\alpha'-\hat\alpha=\hat\beta\bar x$$。原题写“不等于”，严格而言仅是一般不相等；若 $$\bar x=0$$，两者恒等，若样本斜率为零也相等。

> **[联合正态性（第 9 讲 P34–38）](/statistics/ch09-04.html#c144)**
>
> 独立性依赖联合正态。不相关只需要中心化权重之和是零以及误差不相关、同方差。

(3) 由于 $$\sum_i z_i=0$$，

$$
\hat\alpha'-\alpha'=\frac1n\sum_i\epsilon_i,\qquad
\hat\beta'-\beta'=\frac{\sum_i z_i\epsilon_i}{S_{xx}}.
$$

从而 $$\operatorname{Cov}(\hat\alpha',\hat\beta')=\frac{\sigma^2}{nS_{xx}}\sum_i z_i=0$$。二者是联合正态误差向量的线性变换，因此联合正态。不相关且联合正态蕴含独立，结论成立。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 9 讲 P11–13](/statistics/ch09-02.html#L9-11) [第 9 讲 P34–38](/statistics/ch09-04.html#L9-34)</p>

<h3 id="hw14q2" markdown="span">HW14 第 2 题　均值响应的估计与置信区间</h3>

设 $$n>2$$，$$S_{xx}=\sum_i(x_i-\bar x)^2>0$$。

用最小二乘法拟合 $$n$$ 个点，假设标准简单线性回归模型 $$Y_i=\beta_0+\beta_1x_i+\epsilon_i$$ 成立：误差独立、零均值、共同方差 $$\sigma^2$$（第 (2) 问进一步假定正态）。对给定的新设计点 $$x_0$$，令回归线上真实均值为 $$\mu_0=\beta_0+\beta_1x_0$$，估计量为 $$\hat\mu_0=\hat\beta_0+\hat\beta_1x_0$$。

1.  推导 $$\operatorname{Var}(\hat\mu_0)$$。
2.  在正态性且 $$\sigma^2$$ 未知的条件下，推导 $$\mu_0$$ 的 95% 置信区间。

<details class="hint" markdown="1">
<summary>查看提示</summary>

先判断要估计的是平均响应还是一个新观测，再决定根号里是否加 1。

</details>

<details class="answer" markdown="1">
<summary>查看完整解答</summary>

**解题思路**

先把未知截距改写在设计中心 $$\bar x$$，使样本均值与斜率不相关，方差求和就不必处理额外的协方差。注意估计的是回归线的均值，而非新的随机观测值。

> **[均值响应区间（第 9 讲 P49–51）](/statistics/ch09-06.html#c150)**
>
> 在中心点 $$\bar x$$，斜率估计误差的贡献为零。离中心越远，斜率估计误差乘上的距离就越大。

**推导**

(1) 因 $$\hat\beta_0=\bar Y-\hat\beta_1\bar x$$，

$$
\hat\mu_0=\bar Y+\hat\beta_1(x_0-\bar x).
$$

由 $$\sum_i(x_i-\bar x)=0$$ 及 $$\hat\beta_1=\sum_i(x_i-\bar x)Y_i/S_{xx}$$（不相关性仅需同方差和误差不相关），$$\operatorname{Var}(\bar Y)=\sigma^2/n$$，$$\operatorname{Var}(\hat\beta_1)=\sigma^2/S_{xx}$$，$$\operatorname{Cov}(\bar Y,\hat\beta_1)=0$$，故

$$
\boxed{\operatorname{Var}(\hat\mu_0)=\sigma^2\left[\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}}\right].}
$$

> **[独立卡方分母（第 9 讲 P34–38）](/statistics/ch09-04.html#c144)**
>
> 设计矩阵的两列线性独立，残差空间维数为 $$n-2$$。在第二问增加的正态条件下，残差与拟合值独立，才可构造精确的 $$t$$ 枢轴量。

(2) 定义 $$\mathrm{SSE}=\sum_i(Y_i-\hat Y_i)^2$$，$$s^2=\mathrm{SSE}/(n-2)$$。正态线性模型的正交投影给出 $$\mathrm{SSE}/\sigma^2\sim\chi^2_{n-2}$$ 且与 $$\hat\mu_0$$ 独立：拟合值来自 $$Y$$ 在 $$\operatorname{span}(\boldsymbol 1,\boldsymbol x)$$ 上的投影，残差来自其正交补，两部分高斯且协方差为 0。由标准正态变量与独立卡方变量之商的定义，

$$
\frac{\hat\mu_0-\mu_0}{s\sqrt{1/n+(x_0-\bar x)^2/S_{xx}}}\sim t_{n-2}.
$$

故所求区间为

$$
\boxed{\hat\mu_0\ \pm\ t_{n-2,0.975}\,s\sqrt{\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}}}.}
$$

> **[预测区间（第 9 讲 P52–53）](/statistics/ch09-06.html#c151)**
>
> 同一点的新观测还要加上独立的新噪声，预测误差方差比均值估计方差多 $$\sigma^2$$。

若题目改为预测一个新的 $$Y_0$$，其误差还含一个独立的 $$\epsilon_0$$，根号内须额外加 1；本题没有这项。

</details>

<p class="related" markdown="span"><span>相关讲解</span> [第 9 讲 P49–51](/statistics/ch09-06.html#L9-49) [第 9 讲 P52–53](/statistics/ch09-06.html#L9-52) [第 9 讲 P34–38](/statistics/ch09-04.html#L9-34)</p>

<h3 id="L9-more" markdown="span">其他讲次的关联作业</h3>

-   [HW15 第 2 题　利用 R² 检验回归的整体显著性](/statistics/ch10-09.html#hw15q2)
