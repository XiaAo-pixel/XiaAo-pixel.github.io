---
layout: note
kind: note
title: "第四章　Lebesgue 积分"
course: realanalysis
order: 4
date: 2026-11-23
---

## 4.1 非负可测函数的积分

<div class="definition">

**定义 4.1（非负可测函数空间与简单函数的积分）**

记非负可测函数空间

$$
L^+:=\{\text{可测}\ f:\ E\to[0,+\infty]\}.
$$

对简单函数 $$\varphi\in L^+$$，

$$
\varphi(x):=\sum_{j=1}^{n}a_j\cdot 1_{A_j},\qquad
A_j\ \text{两两不交可测},
$$

定义其积分

$$
\int_E\varphi\,dm:=\sum_{j=1}^{n}a_j\,m(A_j).
$$

</div>

**说明** 约定 $$0\cdot(+\infty)=0$$. 可补入取值为零的集合，使各 $$A_j$$ 组成 $$E$$ 的划分. 若同一函数还有表示 $$\sum_i b_i1_{B_i}$$，则在每个非空的 $$A_j\cap B_i$$ 上都有 $$a_j=b_i$$. 用测度的有限可加性，将两种表示细分到这些交集上，两边的和相同. 因而积分与表示无关.

<div class="proposition">

**命题 4.1（简单函数积分的基本性质）**

1. $$\forall c\ge0$$，$$\displaystyle\int_E c\varphi\,dm=c\cdot\int_E\varphi\,dm$$；
2. $$\displaystyle\int_E(\varphi+\psi)\,dm=\int_E\varphi\,dm+\int_E\psi\,dm$$；
3. $$\varphi\le\psi\ \Longrightarrow\ \displaystyle\int_E\varphi\,dm\le\int_E\psi\,dm$$.

</div>

**证明** 把两简单函数写在同一可测划分 $$E=\bigsqcup_i C_i$$ 上，在 $$C_i$$ 上分别取值 $$a_i,b_i$$. 于是

$$
\int_E(c\varphi+\psi)\,dm
=\sum_i(ca_i+b_i)m(C_i)
=c\int_E\varphi\,dm+\int_E\psi\,dm.
$$

分别取 $$\psi=0$$ 和 $$c=1$$ 得前两条. 若 $$\varphi\le\psi$$，则每个非空的 $$C_i$$ 上都有 $$a_i\le b_i$$，逐项比较即得第三条. $$\square$$

<div class="definition">

**定义 4.2（非负可测函数的积分）**

对 $$\forall f\in L^+$$，定义 $$f$$ 的 Lebesgue 积分

$$
\int_E f\,dm=\sup\Big\{\int_E\varphi\,dm:\ 0\le\varphi\le f,\ \varphi\ \text{是简单可测函数}\Big\}.
$$

称 $$f$$ 是 $$L$$ **可积的**，若 $$\int_E f\,dm<+\infty$$.

</div>

**说明** 若 $$f$$ 本身为非负简单可测函数，则上确界在 $$\varphi=f$$ 时取到，故两个定义相合. 对可测集 $$A\subseteq E$$，约定 $$\int_A f\,dm=\int_E f1_A\,dm$$. 尤其 $$\int_E1_A\,dm=mA$$.

<div class="proposition">

**命题 4.2（可积函数的控制）**

设 $$f$$ 非负可测. 若 $$F$$ 是 $$L$$ 可积的且 $$f\le F$$，则 $$f$$ 也是 $$L$$ 可积的.

</div>

**证明** 任何满足 $$0\le\varphi\le f$$ 的简单函数亦满足 $$\varphi\le F$$，故

$$
\int_E f\,dm=\sup_{\varphi\le f}\int_E\varphi\,dm\le\sup_{\varphi\le F}\int_E\varphi\,dm
=\int_E F\,dm<\infty.
$$

$$\square$$

<div class="proposition">

**命题 4.3（可积函数几乎处处有限）**

设 $$f$$ 非负可测且 $$L$$ 可积，则 $$f(x)<\infty$$，a.e. $$x\in E$$.

</div>

**证明** 取 $$E_k=\{x\in E:\ f(x)>k\}$$，则

$$
\{x\in E:\ f(x)=+\infty\}=\bigcap_{k=1}^{\infty}E_k=\lim_k E_k .
$$

$$\forall k$$，简单函数 $$k\cdot1_{E_k}\le f\big{\vert}_{E_k}$$，故

$$
k\cdot mE_k\le\int_{E_k}f(x)\,dm\le\int_E f(x)\,dm<+\infty
\quad\Longrightarrow\quad
mE_k\le\frac1k\int_E f\,dm .
$$

令 $$k\to\infty$$ 得 $$\lim_k mE_k=0$$，又 $$E_k\downarrow$$，由测度的上连续性（$$mE_1\le\int_E f\,dm<\infty$$，命题 2.9(2)）：

$$
m\big(\lim_k E_k\big)=0.
$$

$$\square$$

<div class="theorem">

**定理 4.1（Levi 单调收敛定理（MCT））**

设 $$\{f_j\}\subseteq L^+$$，$$f\in L^+$$，$$f_j\le f_{j+1}$$，$$f_j\to f$$ pointwise，则

$$
\int_E f\,dm=\lim_{j\to\infty}\int_E f_j\,dm .
$$

</div>

**证明** $$f_j\le f_{j+1}\Rightarrow\int_E f_j\,dm\le\int_E f_{j+1}\,dm$$，且 $$\int_E f_j\,dm\le\int_E f\,dm$$，故

$$
\lim_{j\to\infty}\int_E f_j\,dm=\sup_{j\ge1}\int_E f_j\,dm\le\int_E f\,dm .
$$

固定简单函数 $$0\le\varphi\le f$$ 与 $$\alpha\in(0,1)$$，记

$$
E_j:=\{x\in E:\ f_j\ge\alpha\varphi\}.
$$

则 $$\bigcup_j E_j=E$$（$$f_j(x)\uparrow f(x)\ge\varphi(x)$$；若 $$\varphi(x)>0$$ 则最终 $$f_j(x)\ge\alpha\varphi(x)$$；若 $$\varphi(x)=0$$ 则 $$x\in E_j$$ 恒成立）且 $$E_j\subseteq E_{j+1}$$. 于是

$$
\lim_{j\to\infty}\int_E f_j\,dm
\ge\lim_{j\to\infty}\int_{E_j}f_j\,dm
\ge\lim_{j\to\infty}\int_{E_j}\alpha\varphi\,dm .
$$

设 $$\varphi=\sum_{i=1}^{k}a_i1_{A_i}$$，则

$$
\alpha\int_{E_j}\varphi\,dm=\alpha\sum_{i=1}^{k}a_i\,m(A_i\cap E_j)
\xrightarrow[j\to\infty]{}\alpha\sum_{i=1}^{k}a_i\,mA_i
=\alpha\int_E\varphi\,dm,
$$

（$$A_i\cap E_j\uparrow A_i$$，用测度的下连续性）. 令 $$j\to\infty$$：

$$
\lim_{j\to\infty}\int_E f_j\,dm\ge\int_E\alpha\varphi\,dm
\quad\Longrightarrow\quad
\lim_{j\to\infty}\int_E f_j\,dm\ge\int_E\varphi\,dm .
$$

对一切 $$0\le\varphi\le f$$ 取上确界：

$$
\lim_{j\to\infty}\int_E f_j\,dm\ge\sup_{0\le\varphi\le f}\int_E\varphi\,dm
=\int_E f\,dm .
$$

综上等号成立. $$\square$$

**下方图像** 令

$$
G_f=\{(x,t)\in E\times[0,+\infty):t<f(x)\}.
$$

若 $$f_j\uparrow f$$，则 $$G_{f_j}\uparrow G_f$$. 确实，$$t<f(x)$$ 时总有某个 $$j$$ 使 $$t<f_j(x)$$. 这里的严格不等式很重要，若 $$f_j(x)$$ 始终小于 $$f(x)$$，边界点不会落入任何一个 $$G_{f_j}$$. 第 4.6 节的 Tonelli 定理将表明 $$m(G_f)=\int_E f\,dm$$，此时单调收敛就对应于测度的下连续性.

<div class="center">

![MCT 的下方图像直观](fig/subgraph-mct.png)

**图 4.1**　MCT 的下方图像直观：阶梯函数 $$f_j\uparrow f$$，其下方图像随之递增并穷尽 $$G_f$$

</div>

<div class="theorem">

**定理 4.2（积分的线性性）**

设 $$f,g$$ 非负可测，$$\alpha,\beta>0$$，则

$$
\int_E(\alpha f+\beta g)\,dm=\alpha\int_E f\,dm+\beta\int_E g\,dm .
$$

</div>

**证明** 先证 $$\alpha=1,\beta=1$$ 的情形（$$\alpha,\beta\ne1$$ 时由（1）的数乘性质与 $$c\varphi$$ 的简单性立得）.

取简单可测 $$0\le\varphi_j\le f$$，$$\varphi_j\uparrow f$$；$$0\le\psi_j\le g$$，$$\psi_j\uparrow g$$（定理 3.1）. 则 $$\varphi_j+\psi_j\uparrow f+g$$，由 MCT 与简单函数积分的可加性：

$$
\int_E(f+g)\,dm=\lim_{j\to\infty}\int_E(\varphi_j+\psi_j)\,dm
=\lim_{j\to\infty}\Big(\int_E\varphi_j\,dm+\int_E\psi_j\,dm\Big)
=\int_E f\,dm+\int_E g\,dm .
$$

$$\square$$

<div class="theorem">

**定理 4.3（逐项积分定理（非负））**

设 $$h_j$$ 为非负可测函数，允许取值 $$+\infty$$，则

$$
\int_E\sum_{j=1}^{\infty}h_j\,dm=\sum_{j=1}^{\infty}\int_E h_j\,dm .
$$

</div>

**证明** 令 $$f_N=\sum_{j=1}^N h_j$$，则 $$f_N\uparrow\sum_{j\ge1}h_j$$. 对有限和用积分的线性性，再由单调收敛定理令 $$N\to\infty$$，得

$$
\int_E\sum_{j=1}^{\infty}h_j\,dm
=\lim_{N\to\infty}\int_E f_N\,dm
=\lim_{N\to\infty}\sum_{j=1}^{N}\int_E h_j\,dm
=\sum_{j=1}^{\infty}\int_E h_j\,dm.
$$

$$\square$$

<div class="proposition">

**命题 4.4（积分零 $$\iff$$ 几乎处处为零）**

设 $$f$$ 非负可测，则 $$\displaystyle\int_E f\,dm=0\iff f=0$$，a.e. $$x\in E$$.

</div>

**证明** “$$\Leftarrow$$”：设 $$m\{f>0\}=0$$，即存在 $$E'\subseteq E$$，$$m(E\setminus E')=0$$，$$f(x)=0\ \forall x\in E'$$. 对任意简单 $$0\le\varphi=\sum_{j=1}^{n}a_j1_{A_j}\le f$$：在 $$E'$$ 上 $$\varphi\le f=0$$，故 $$E'\cap A_j=\varnothing$$（$$a_j>0$$ 时），即 $$A_j\subseteq E\setminus E'$$，$$mA_j=0$$；于是

$$
\int_E\varphi\,dm=\sum_j a_j\,mA_j=0,\qquad\forall\ 0\le\varphi\le f,
\quad\Longrightarrow\quad\int_E f\,dm=0 .
$$

“$$\Rightarrow$$”：反设 $$m\{x\in E:\ f(x)>0\}>0$$. 由 $$\{f>0\}=\bigcup_{k\ge1}\{f>\frac1k\}$$，存在 $$k$$ 使

$$
m\Big\{x\in E:\ f(x)>\frac1k\Big\}>0 .
$$

令 $$A_k=\{x\in E:\ f(x)>\frac1k\}$$，$$\varphi=\frac1k\cdot1_{A_k}$$ 为非负可测简单函数，$$\varphi\le f$$，则

$$
\int_E f\,dm\ge\int_E\varphi\,dm=\frac1k\,mA_k>0,
$$

矛盾. $$\square$$

<div class="theorem">

**定理 4.4（Fatou 引理）**

设 $$f_j\ge0$$ 可测，则

$$
\int_E\ \underline{\lim} f_j\,dm\ \le\ \underline{\lim}\int_E f_j\,dm .
$$

</div>

**证明** 记 $$g_k:=\inf_{j\ge k}f_j$$，则 $$g_k\ge0$$ 可测且 $$g_k\uparrow\underline{\lim} f_j$$（$$\underline{\lim} f_j(x)=\lim_{k\to\infty}\inf_{j\ge k}f_j(x)$$）. 由 MCT 与 $$g_k\le f_j$$（$$j\ge k$$）：

$$
\int_E\ \underline{\lim} f_j\,dm
=\int_E\lim_{k\to\infty}\inf_{j\ge k}f_j\,dm
\overset{\text{MCT}}{=}\lim_{k\to\infty}\int_E\inf_{j\ge k}f_j\,dm
=\underline{\lim}_k\int_E\inf_{j\ge k}f_j\,dm
\le\underline{\lim}_k\int_E f_k\,dm .
$$

$$\square$$

**说明** 若 $$t<\liminf_j f_j(x)$$，则从某项起总有 $$t<f_j(x)$$. 因而 $$G_{\liminf_j f_j}\subseteq\liminf_j G_{f_j}$$，一般不能断言两者相等. 例如 $$f_j=1+1/j$$ 时，$$t=1$$ 落在右侧的每个下方图像内，却不在极限函数的下方图像内.

## 4.2 广义实值可测函数积分

<div class="definition">

**定义 4.3（一般可测函数的积分）**

设 $$f:E\to\overline{\mathbb{R}}$$ 可测，$$f=f_+-f_-$$，其中

$$
f_+:=\max\{f,0\},\qquad f_-:=\max\{-f,0\}.
$$

若 $$f_+,f_-$$ 至少有一个可积，则定义

$$
\int_E f\,dm=\int_E f_+\,dm-\int_E f_-\,dm ;
$$

若 $$f_+$$ 与 $$f_-$$ 均可积，则称 $$f$$ **可积**.

</div>

**说明** 若正部与负部的积分都是 $$+\infty$$，则 $$\int_E f\,dm$$ 没有定义. 若只有一个是 $$+\infty$$，积分有意义，值是相应符号的无穷大，但 $$f$$ 不可积.

<div class="proposition">

**命题 4.5（可积 $$\iff$$ 绝对可积）**

设 $$f$$ 可测，则

$$
f\ \text{可积}\iff\int_E\vert f\vert\,dm<+\infty.
$$

</div>

**证明** 由 $$\vert f\vert=f_++f_-$$ 和非负积分的可加性，$$\int_E\vert f\vert\,dm=\int_E f_+\,dm+\int_E f_-\,dm$$. 右边的两项均非负，故其和有限当且仅当两项都有限. $$\square$$

**推论（可积函数的线性性）** 若 $$f,g$$ 可积，则 $$f+g$$ 可积，且其积分等于两积分之和. 事实上，先在共同的零测例外集上将函数改为零，这不改变正、负部的积分. 令 $$h=f+g$$，由 $$\vert h\vert\le\vert f\vert+\vert g\vert$$ 知 $$h$$ 可积. 将等式写成非负函数的等式

$$
h_++f_-+g_-=h_-+f_++g_+.
$$

两边积分后各项均有限，移项即得可加性. 由 $$(-f)_+=f_-$$ 和 $$(-f)_-=f_+$$，再结合非负数乘，即得实数乘的线性性. 由定义还有 $$\vert\int_E f\,dm\vert\le\int_E\vert f\vert\,dm$$.

<div class="theorem">

**定理 4.5（控制收敛定理（pointwise 版））**

设 $$f_j$$ 可测，$$g\ge0$$ 可积，$$f_j\to f$$ pointwise，$${\vert}f_j{\vert}\le g$$，则

$$
\lim_{j\to\infty}\int_E f_j\,dm=\int_E f\,dm .
$$

</div>

**证明** $$f$$ 是可测函数的逐点极限，故可测. 取极限得 $$\vert f\vert\le g$$，故 $$f$$ 和各 $$f_j$$ 都可积. 以下在 $$g$$ 有限的满测度集上计算，以免出现无穷大相减.

考虑 $$g-f_j\ge0$$，由 Fatou 引理：

$$
\int_E\ \underline{\lim}(g-f_j)\,dm\ \le\ \underline{\lim}\int_E(g-f_j)\,dm .
$$

逐点 $$\underline{\lim}(g-f_j)=g-f$$（$$f_j\to f$$），而 $$\underline{\lim}\int_E(g-f_j)\,dm$$ $$=\int_E g\,dm-\overline{\lim}\int_E f_j\,dm$$（常数列与 liminf 的关系），故

$$
\int_E(g-f)\,dm\le\int_E g\,dm-\overline{\lim}\int_E f_j\,dm
\quad\Longrightarrow\quad
\int_E f\,dm\ \ge\ \overline{\lim}\int_E f_j\,dm .
$$

考虑 $$g+f_j\ge0$$，由 Fatou 引理：

$$
\int_E(g+f)\,dm\le\underline{\lim}\int_E(g+f_j)\,dm
=\int_E g\,dm+\underline{\lim}\int_E f_j\,dm
\quad\Longrightarrow\quad
\int_E f\,dm\ \le\ \underline{\lim}\int_E f_j\,dm .
$$

两式夹逼：$$\overline{\lim}\int_E f_j\,dm\le\int_E f\,dm\le\underline{\lim}\int_E f_j\,dm$$，故 $$\lim_j\int_E f_j\,dm$$ 存在且等于 $$\int_E f\,dm$$. $$\square$$

**笔记** MCT、Fatou 引理及 Lebesgue 控制收敛定理中的 pointwise 均可改为 a.e.（把例外零测集从积分区域中挖去即可，因零测集上积分为零）.

<div class="example">

**例题 4.1（Fatou 引理的 a.e. 版本）**

设 $$f_j$$ 可测且 $$f_j\ge0$$ a.e.，则 $$\int_E\liminf_j f_j\,dm\le\liminf_j\int_E f_j\,dm$$.

</div>

**证明** 令 $$Z_j=\{x\in E:\ f_j(x)<0\}$$，$$m(Z_j)=0$$；令 $$\widehat{E}=E\setminus\bigcup_j Z_j$$，则 $$m(E\setminus\widehat{E})=0$$. 在 $$\widehat{E}$$ 上诸 $$f_j\ge0$$ 处处成立，用 Fatou 引理（pointwise 版）：

$$
\underline{\lim}_{j\to\infty}\int_E f_j\,dm
=\underline{\lim}_{j\to\infty}\int_{\widehat{E}}f_j\,dm
\ge\int_{\widehat{E}}\ \underline{\lim}_{j\to\infty}f_j\,dm
=\int_E\ \underline{\lim}_{j\to\infty}f_j\,dm.
$$

$$\square$$

<div class="theorem">

**定理 4.6（逐项积分定理（一般））**

设 $$f_j:E\to\overline{\mathbb{R}}$$ 可测，$$g=\sum_{j=1}^{\infty}{\vert}f_j{\vert}$$ 可积，则

$$
\int_E\sum_{j=1}^{\infty}f_j\,dm=\sum_{j=1}^{\infty}\int_E f_j\,dm .
$$

</div>

**证明** 由非负逐项积分定理，

$$
\sum_{j\ge1}\int_E\vert f_j\vert\,dm=\int_E g\,dm<\infty.
$$

故每个 $$f_j$$ 可积，且 $$\sum_j\int_E f_j\,dm$$ 绝对收敛. 由 $$g$$ 可积还知 $$g(x)<\infty$$ a.e.，所以函数级数几乎处处绝对收敛，记和为 $$S$$，在例外集上令 $$S=0$$. 对部分和 $$S_N=\sum_{j=1}^N f_j$$ 有 $$\vert S_N\vert\le g$$ a.e. 由控制收敛定理和有限和的线性性，

$$
\int_E S\,dm=\lim_{N\to\infty}\int_E S_N\,dm
=\lim_{N\to\infty}\sum_{j=1}^N\int_E f_j\,dm.
$$

右端即为各项积分之和. $$\square$$

## 4.3 DCT 的若干讨论

<div class="theorem">

**定理 4.7（Lebesgue 控制收敛定理（DCT, a.e. 版））**

设 $$f_j$$ 可测，$$g\ge0$$ 可积，$$f_j\to f$$ a.e.，$${\vert}f_j{\vert}\le g$$，则

$$
\lim_{j\to\infty}\int_E f_j\,dm=\int_E f\,dm .
$$

</div>

**证明** 把 $$f_j\to f$$ a.e. 的例外零测集并入定义域修改诸函数的取值（或如例 4.1 直接挖去），化归为 pointwise 版本（定理 4.5）. $$\square$$

<div class="example">

**例题 4.2（无控制函数的可积收敛列）**

$$f_k(x)=1_{(k,\,k+1/k)}$$，则 $$f_k\to0$$ pointwise，$$\int f_k\,dm\to0$$. 但并不存在可积的控制函数：区间族 $$\{(k,k+1/k)\}$$ 两两不交，任何 $$g\ge{\vert}f_k{\vert}$$（a.e.）满足 $$g\ge1$$ 于每个 $$(k,k+1/k)$$（a.e.），故

$$
\int_{\mathbb{R}}g\,dm\ge\sum_{k\ge1}m\big((k,k+1/k)\big)=\sum_{k\ge1}\frac1k=+\infty .
$$

据此可知原版定理条件（存在可积控制函数）过强，只是充分条件.

</div>

<div class="proposition">

**命题 4.6（DCT，渐近控制版）**

设 $$f_k$$ 可测，$$f_k\to f$$ a.e.，且存在可积 $$g_k,g$$，s.t.

$$
{\vert}f_k{\vert}\le g_k\ \text{a.e.}\quad\text{且}\quad
\int_E{\vert}g_k-g{\vert}\,dm\to0\ \ (k\to\infty),
$$

则 $$f$$ 可积，且 $$\displaystyle\lim_{k\to\infty}\int_E f_k\,dm=\int_E f\,dm$$.

</div>

**证明** 由 $$\int_E\vert g_k-g\vert\,dm\to0$$，知 $$\int_E g_k\,dm\to\int_E g\,dm$$. 对 $$\vert f_k\vert$$ 用 Fatou 引理，得

$$
\int_E\vert f\vert\,dm\le\liminf_k\int_E\vert f_k\vert\,dm
\le\int_E g\,dm<\infty.
$$

先设 $$f_k\ge0$$ a.e. 因 $$0\le f_k\le g_k$$，有

$$
0\le(g-f_k)_-\le\vert g-g_k\vert,\qquad
0\le(g-f_k)_+\le g_+.
$$

第一式说明 $$\int_E(g-f_k)_-\,dm\to0$$，再用 Fatou 引理得 $$\int_E(g-f)_-\,dm=0$$，即 $$f\le g$$ a.e. 第二式的右端可积，由控制收敛定理，$$\int_E(g-f_k)_+\,dm\to\int_E(g-f)_+\,dm$$. 因而

$$
\begin{aligned}
\int_E(g-f_k)\,dm&=\int_E(g-f_k)_+\,dm\\
&\quad-\int_E(g-f_k)_-\,dm\\
&\xrightarrow[k\to\infty]{}\int_E(g-f)\,dm,\qquad\text{(4.1)}
\end{aligned}
$$

其中左端 $$=\int_E g\,dm-\int_E f_k\,dm$$、右端 $$=\int_E g\,dm-\int_E f\,dm$$（线性性，各积分有限），消去 $$\int_E g\,dm$$ 即得 $$\int_E f_k\,dm\to\int_E f\,dm$$.

一般情形，对 $$f_{k,+}$$ 和 $$f_{k,-}$$ 分别应用上述非负情形，两者都由 $$g_k$$ 控制，且分别几乎处处收敛到 $$f_+$$ 和 $$f_-$$. 两式相减即得

$$
\int_E f_k\,dm=\int_E f_{k,+}\,dm-\int_E f_{k,-}\,dm
\to\int_E f_+\,dm-\int_E f_-\,dm=\int_E f\,dm.
$$

$$\square$$

<div class="definition">

**定义 4.4（$$L^1$$ 空间与范数）**

记 $$L(E)$$ 为 $$E$$ 上全体 Lebesgue 可积函数. 将几乎处处相等的函数视作同一元素，所得空间记为 $$L^1(E)$$. 每个元素可取一个处处有限的代表. 定义

$$
\Vert f\Vert_1=\int_E\vert f\vert\,dm.
$$

在零测集上改变代表不改变这个积分. 由命题 4.4，$$\Vert f\Vert_1=0$$ 当且仅当 $$f=0$$ a.e. 由绝对值的齐次性和三角不等式，分别积分可得

$$
\Vert cf\Vert_1=\vert c\vert\,\Vert f\Vert_1,\qquad
\Vert f+g\Vert_1\le\Vert f\Vert_1+\Vert g\Vert_1.
$$

故这是 $$L^1(E)$$ 上的范数. 称 $$f_k$$ 在 $$L^1$$ 中收敛于 $$f$$，若 $$\Vert f_k-f\Vert_1\to0$$.

</div>

<div class="lemma">

**引理 4.1（范数有界 a.e. 收敛的衍推）**

设 $$\Vert f_k\Vert _1<C$$，且 $$f_k\to f$$ a.e.，则

$$
\lim_{k\to\infty}\big(\Vert f_k-f\Vert _1+\Vert f\Vert _1-\Vert f_k\Vert _1\big)=0 .
$$

</div>

**证明** 由 Fatou 引理，$$\int_E\vert f\vert\,dm\le\liminf_k\Vert f_k\Vert_1\le C$$，故 $$f$$ 可积. 为消去 $$\Vert f_k\Vert_1$$ 中未必收敛的部分，令

$$
H_k=\vert f_k-f\vert+\vert f\vert-\vert f_k\vert.
$$

由 $$\vert f_k\vert\le\vert f_k-f\vert+\vert f\vert$$ 和 $$\vert f_k-f\vert\le\vert f_k\vert+\vert f\vert$$，有 $$0\le H_k\le2\vert f\vert$$. 又 $$H_k\to0$$ a.e.，由控制收敛定理，

$$
\Vert f_k-f\Vert_1+\Vert f\Vert_1-\Vert f_k\Vert_1
=\int_E H_k\,dm\longrightarrow0.
$$

这里范数有界只用于保证极限函数可积. $$\square$$

<div class="proposition">

**命题 4.7（$$L^1$$ 收敛与范数收敛的等价）**

设 $$f_k,f\in L^1(E)$$，$$f_k\to f$$ a.e.，则

$$
\Vert f_k-f\Vert _1\to0\iff\Vert f_k\Vert _1\to\Vert f\Vert _1 .
$$

</div>

**证明** “$$\Rightarrow$$”：

$$
\Big{\vert}\int_E{\vert}f_k{\vert}\,dm-\int_E{\vert}f{\vert}\,dm\Big{\vert}
\le\int_E\big{\vert}{\vert}f_k{\vert}-{\vert}f{\vert}\big{\vert}\,dm\le\int_E{\vert}f_k-f{\vert}\,dm
=\Vert f_k-f\Vert _1\to0 .
$$

“$$\Leftarrow$$”：$$\lim_k\int_E{\vert}f_k{\vert}\,dm=\int_E{\vert}f{\vert}\,dm<+\infty$$ $$\Rightarrow$$ $$\exists C$$，s.t. $$\int_E{\vert}f_k{\vert}\,dm<C$$ 对一切 $$k$$（收敛列必有界）. 由引理 4.1：

$$
\int_E{\vert}f_k-f{\vert}\,dm
=\underbrace{\int_E\big({\vert}f-f_k{\vert}+\Vert f\Vert _1-\Vert f_k\Vert _1\big)\,dm}_{\to\ 0}
+\underbrace{\int_E\big(\Vert f_k\Vert _1-\Vert f\Vert _1\big)\,dm}_{=\ \Vert f_k\Vert _1-\Vert f\Vert _1\to\ 0}
\to0,
$$

即 $$\Vert f_k-f\Vert _1\to0$$. $$\square$$

<div class="lemma">

**引理 4.2（$$L^1$$ 收敛 $$\Rightarrow$$ 依测度收敛）**

依 $$L^1$$ 收敛 $$\Rightarrow$$ 依测度收敛.

</div>

**证明** $$\Vert g_k-g\Vert _1\to0$$ 即 $$\int_E{\vert}g_k-g{\vert}\,dm\to0$$. $$\forall\delta>0$$，

$$
\int_E{\vert}g_k-g{\vert}\,dm
\ge\int_{\{ {\vert}g_k-g{\vert}>\delta\}}{\vert}g_k-g{\vert}\,dm
\ge\delta\cdot m\{ {\vert}g_k-g{\vert}>\delta\}
\quad\Longrightarrow\quad
m\{ {\vert}g_k-g{\vert}>\delta\}\to0.
$$

$$\square$$

<div class="theorem">

**定理 4.8（DCT，完整版）**

设 $$f_k\in L(E)$$，$$f_k\to f$$ a.e.，则以下叙述等价：

- **(1)** $$\Vert f_k-f\Vert _1\to0$$，$$k\to\infty$$；
- **(2)** $$f\in L(E)$$，且 $$\Vert f_k\Vert _1\to\Vert f\Vert _1$$；
- **(3)** 存在 $$g_k,g\in L(E)$$，s.t. $${\vert}f_k{\vert}\le g_k$$ a.e. 且 $$\Vert g_k-g\Vert _1\to0$$.

且 (1)(2)(3) 蕴含 (4)：$$f\in L(E)$$，$$\displaystyle\int_E f_k\,dm\to\int_E f\,dm$$.

</div>

**证明** (1)$$\iff$$(2)：由命题 4.7 即得.

(3)$$\Rightarrow$$(2)：对序列 $${\vert}f_k{\vert}$$（$${\vert}f_k{\vert}\to{\vert}f{\vert}$$ a.e.，$${\vert}f_k{\vert}\le g_k$$，$$\int_E{\vert}g_k-g{\vert}\,dm\to0$$）用渐近控制版 DCT（命题 4.6）得 $${\vert}f{\vert}\in L(E)$$ 且

$$
\Vert f_k\Vert _1=\int_E{\vert}f_k{\vert}\,dm\to\int_E{\vert}f{\vert}\,dm=\Vert f\Vert _1 ;
$$

同时对该命题直接用于 $$f_k$$ 得 $$f\in L(E)$$ 且 $$\int_E f_k\,dm\to\int_E f\,dm$$，即 (4) 亦成立.

(1)(2)$$\Rightarrow$$(3)：令 $$g_k={\vert}f_k{\vert}$$，$$g={\vert}f{\vert}$$，则 $${\vert}f_k{\vert}\le g_k$$ 且

$$
\Vert g_k-g\Vert _1=\int_E\big{\vert}{\vert}f_k{\vert}-{\vert}f{\vert}\big{\vert}\,dm
\le\Vert f_k-f\Vert _1\to0\qquad(k\to\infty).
$$

$$\square$$

<div class="theorem">

**定理 4.9（积分的绝对连续性）**

设 $$f\in L^1(E)$$，则 $$\forall\varepsilon>0$$，$$\exists\delta>0$$，s.t. $$\forall A\subseteq E$$ 可测，当 $$mA<\delta$$ 时，

$$
\Big{\vert}\int_A f\,dm\Big{\vert}<\varepsilon
\qquad(\text{实际上}\ \int_A{\vert}f{\vert}\,dm<\varepsilon).
$$

</div>

**证明** 对 $${\vert}f{\vert}$$ 证明后，由 $${\vert}\int_A f\,dm{\vert}\le\int_A{\vert}f{\vert}\,dm$$ 即得，故不妨设 $$f\ge0$$.

取简单可测 $$\varphi_k\uparrow f$$，$$\int_A\varphi_k\,dm\to\int_A f\,dm$$（MCT，对任意 $$A$$）. 取简单可测 $$0\le\varphi\le f$$，s.t.

$$
\int_E(f-\varphi)\,dm<\frac\varepsilon2
\quad\Longrightarrow\quad
\int_A(f-\varphi)\,dm\le\int_E(f-\varphi)\,dm<\frac\varepsilon2 .
$$

设 $$M=\max_{x\in E}\varphi(x)<\infty$$（$$\varphi$$ 简单；若 $$M=0$$ 则 $$\varphi\equiv0$$，$$\int_A f\,dm=\int_A(f-\varphi)\,dm<\frac\varepsilon2<\varepsilon$$ 已成立）. 取 $$\delta=\dfrac{\varepsilon}{2M}$$，则 $$\forall A\subseteq E$$，$$mA<\delta$$：

$$
\int_A\varphi\,dm\le M\cdot mA< M\delta=\frac\varepsilon2,
$$

于是

$$
\int_A f\,dm=\int_A\varphi\,dm+\int_A(f-\varphi)\,dm
<\frac\varepsilon2+\frac\varepsilon2=\varepsilon.
$$

$$\square$$

<div class="theorem">

**定理 4.10（DCT，依测度版）**

设 $$f_k$$ 依测度收敛于 $$f$$，且存在可积函数 $$g$$，对所有 $$k$$ 有 $$\vert f_k\vert\le g$$ a.e. 则 $$f$$ 可积，且

$$
\Vert f_k-f\Vert_1\to0,\qquad \int_E f_k\,dm\to\int_E f\,dm.
$$

</div>

**证明** 由 Riesz 定理取子列 $$f_{k_i}\to f$$ a.e.，由此 $$\vert f\vert\le g$$ a.e.，故 $$f$$ 可积. 记 $$h_k=\vert f_k-f\vert$$，则 $$h_k\le2g$$ a.e.

给定 $$\varepsilon>0$$，由 $$2g1_{E\cap B_N(0)}\uparrow 2g$$ a.e. 与单调收敛定理，可取有界可测集 $$B=E\cap B_N(0)$$，使 $$\int_{E\setminus B}2g\,dm<\varepsilon$$. 再取 $$\delta>0$$ 使 $$\delta mB<\varepsilon$$. 令 $$A_k=B\cap\{h_k>\delta\}$$，由依测度收敛，$$mA_k\to0$$. 对 $$2g$$ 用积分的绝对连续性，充分大的 $$k$$ 满足 $$\int_{A_k}2g\,dm<\varepsilon$$. 于是

$$
\int_E h_k\,dm\le\int_{E\setminus B}2g\,dm+\delta mB+\int_{A_k}2g\,dm
<3\varepsilon.
$$

故 $$\Vert f_k-f\Vert_1\to0$$，积分收敛随即由 $$\vert\int_E(f_k-f)\,dm\vert\le\Vert f_k-f\Vert_1$$ 得到. $$\square$$

<hr>

**证明**（定理 4.10 的另证） 仍由 Riesz 定理知 $$\vert f\vert\le g$$ a.e. 若 $$\Vert f_k-f\Vert_1$$ 不趋于零，存在 $$\varepsilon>0$$ 和一个子列，使 $$\Vert f_{k_i}-f\Vert_1\ge\varepsilon$$ 对所有 $$i$$ 成立. 这个子列也依测度收敛于 $$f$$，再取子列使其几乎处处收敛于 $$f$$. 对相应的绝对差用控制函数 $$2g$$ 和定理 4.7，得绝对差的积分趋于零，与下界矛盾. $$\square$$

<div class="proposition">

**命题 4.8（积分的尾部可控性）**

设 $$f\in L(E)$$，则 $$\forall\varepsilon>0$$，存在有界可测集 $$B$$，s.t.

$$
\int_{E\setminus B}{\vert}f{\vert}\,dm<\varepsilon .
$$

</div>

**证明** 令 $$B_k=B_k(0)$$ 为半径 $$k$$ 的开球. 由 $$\vert f\vert1_{E\cap B_k}\uparrow\vert f\vert$$ 和单调收敛定理，

$$
\int_{E\setminus B_k}\vert f\vert\,dm
=\int_E\vert f\vert\,dm-\int_{E\cap B_k}\vert f\vert\,dm\longrightarrow0.
$$

取充分大的 $$k$$ 即可. 这里对绝对值作截断，适用于变号函数. $$\square$$

<div class="proposition">

**命题 4.9（积分号下求导）**

设 $$f:E\times(a,b)\to\mathbb{R}$$ 关于 $$x\mapsto f(x,y)$$ 可积，$$y\mapsto f(x,y)$$ 可导. 若存在 $$F\in L(E)$$，s.t. $$\big{\vert}\frac{\partial}{\partial y}f(x,y)\big{\vert}\le F(x)$$（对所有 $$(x,y)\in E\times(a,b)$$），则

$$
\frac{\partial}{\partial y}\int_E f(x,y)\,dx
=\int_E\frac{\partial}{\partial y}f(x,y)\,dx .
$$

</div>

**证明** 固定 $$y\in(a,b)$$，任取非零数列 $$h_k\to0$$ 使 $$y+h_k\in(a,b)$$. 令

$$
D_k(x)=\frac{f(x,y+h_k)-f(x,y)}{h_k}.
$$

每个 $$D_k$$ 都是可测函数，逐点收敛到 $$\partial_y f(x,y)$$，故偏导数关于 $$x$$ 也可测. 固定 $$x$$ 对第二个变量用中值定理，得 $$\vert D_k(x)\vert\le F(x)$$. 由控制收敛定理，

$$
\frac{\int_E f(x,y+h_k)\,dx-\int_E f(x,y)\,dx}{h_k}
=\int_E D_k(x)\,dx\to\int_E\partial_y f(x,y)\,dx.
$$

因上述极限与 $$h_k$$ 的选法无关，由极限的序列刻画即得结论. $$\square$$

## 4.4 L¹ 空间的若干讨论

**说明** 这里的阶梯函数是有界矩形示性函数的有限线性组合. 对连续函数 $$g:\mathbb{R}^n\to\mathbb{R}$$，称 $$\operatorname{supp}g=\overline{\{x:g(x)\ne0\}}$$ 为其支集. 若支集紧，则称 $$g$$ 为紧支连续函数. 在一般可测集 $$E$$ 上，以下用这些函数在 $$E$$ 上的限制逼近 $$f$$.

<div class="proposition">

**命题 4.10（$$L^1$$ 中的稠密性）**

设 $$f\in L(E)$$，则 $$\forall\varepsilon>0$$，存在简单函数 $$\varphi\in L(E)$$、阶梯函数 $$\psi\in L(E)$$、紧支连续函数 $$g\in L(E)$$，s.t.

$$
\Vert f-\varphi\Vert _1<\varepsilon,\qquad
\Vert f-\psi\Vert _1<\varepsilon,\qquad
\Vert f-g\Vert _1<\varepsilon .
$$

</div>

**证明** 先把 $$f$$ 在 $$E$$ 外延为零. 在 $$\mathbb{R}^n$$ 上逼近后限制到 $$E$$，误差只会减小.

（1）对 $$f_+,f_-$$ 分别作非负简单逼近，取差得到 $$\varphi_k\to f$$ a.e.，且 $$\vert\varphi_k\vert\le\vert f\vert$$. 因 $$\vert\varphi_k-f\vert\le 2\vert f\vert$$，由控制收敛定理可取简单函数 $$\varphi$$ 使 $$\Vert f-\varphi\Vert_1<\varepsilon/2$$.

（2）写 $$\varphi=\sum_{j=1}^s a_j1_{A_j}$$，其中 $$a_j$$ 是互异的非零值，$$A_j=\{\varphi=a_j\}$$. 由 $$\vert a_j\vert mA_j\le\Vert\varphi\Vert_1$$ 知每个 $$A_j$$ 的测度有限. 给定 $$\eta>0$$，由命题 3.21 取有限个方体之并 $$B_j$$，使 $$m(A_j\triangle B_j)<\eta$$. 方体的有限并可按所有端点细分成有限个不交的半开矩形，边界只差零测集. 令 $$\psi=\sum_j a_j1_{B_j}$$，则

$$
\Vert\psi-\varphi\Vert_1\le\sum_j\vert a_j\vert m(A_j\triangle B_j)
\le\eta\sum_j\vert a_j\vert.
$$

（3）仍从 $$\varphi$$ 出发. 对每个 $$A_j$$，由正则性取紧集 $$K_j\subseteq A_j$$ 与开集 $$U_j\supseteq A_j$$，使 $$m(U_j\setminus K_j)<\eta$$. 取 $$r_j>0$$ 充分小，使 $$K_j$$ 的闭 $$r_j$$ 邻域包含在 $$U_j$$ 中，令

$$
u_j(x)=\max\{0,1-\operatorname{dist}(x,K_j)/r_j\}.
$$

若 $$K_j$$ 为空则直接取 $$u_j=0$$. 这样 $$u_j$$ 紧支连续，在 $$K_j$$ 上等于 $$1$$，在 $$U_j$$ 外等于零，并且 $$0\le u_j\le1$$. 因此 $$\Vert u_j-1_{A_j}\Vert_1<\eta$$. 取 $$g=\sum_j a_j u_j$$，也有 $$\Vert g-\varphi\Vert_1\le\eta\sum_j\vert a_j\vert$$. 选取 $$\eta$$ 使右端小于 $$\varepsilon/2$$，由三角不等式即得结论. $$\square$$

<div class="proposition">

**命题 4.11（平均连续性）**

设 $$f\in L(\mathbb{R}^n)$$，则

$$
\lim_{h\to0}\int_{\mathbb{R}^n}{\vert}f(x+h)-f(x){\vert}\,dx=0 .
$$

</div>

**证明** 给定 $$\varepsilon>0$$，取紧支连续函数 $$g$$，使 $$\Vert f-g\Vert_1<\varepsilon$$. 取 $$R$$ 使 $$g$$ 的支集包含在 $$B_R(0)$$ 内. 当 $$\vert h\vert<1$$ 时，$$g(x+h)-g(x)$$ 在固定球 $$B_{R+1}(0)$$ 外恒为零. 由 $$g$$ 的一致连续性，

$$
\Vert g(\cdot+h)-g\Vert_1
\le m(B_{R+1}(0))\sup_x\vert g(x+h)-g(x)\vert\to0.
$$

再由平移不变性，

$$
\Vert f(\cdot+h)-f\Vert_1\le 2\Vert f-g\Vert_1+\Vert g(\cdot+h)-g\Vert_1.
$$

先令 $$h\to0$$ 取上极限，再令 $$\varepsilon\downarrow0$$ 即可. $$\square$$

<div class="theorem">

**定理 4.11（乘积积分的收敛）**

设 $$f,g,g_k\in L(E)$$，则附加以下任一条件，有 $$\int_E fg_k\to\int_E fg$$：

1. $$f$$ 有界且 $$g_k\xrightarrow{L^1}g$$；
2. $$g_k$$ 一致收敛于 $$g$$，且 $$fg_k,fg$$ 均可积.
3. $$g$$ 有界，$$\{g_k\}$$ 一致有界（$$\exists M_g:\ {\vert}g_k{\vert}\le M_g$$），且 $$g_k\to g$$ 依测度.

</div>

**证明** （1）若 $$\vert f\vert\le M$$，则 $$\Vert fg_k-fg\Vert_1\le M\Vert g_k-g\Vert_1\to0$$.

（2）由 $$\Vert fg_k-fg\Vert_1\le\Vert f\Vert_1\sup_E\vert g_k-g\vert$$ 即得. 此处需要保证乘积积分有意义，例如在 $$(0,1)$$ 上取 $$f=g_k=g=x^{-1/2}$$，虽然一致收敛，乘积 $$1/x$$ 却不可积.

（3）设 $$\vert g_k\vert,\vert g\vert\le M$$. 取任意 $$\delta>0$$，令 $$A_k=\{\vert g_k-g\vert>\delta\}$$，则 $$mA_k\to0$$. 在 $$A_k$$ 及其补集上分别估计，

$$
\Vert fg_k-fg\Vert_1\le2M\int_{A_k}\vert f\vert\,dm+\delta\Vert f\Vert_1.
$$

第一项由积分的绝对连续性趋于零. 令 $$\delta\downarrow0$$ 得结论. 三种情形均由积分差的绝对值不超过差的 $$L^1$$ 范数得到所求公式. $$\square$$

<div class="proposition">

**命题 4.12（紧支连续函数的正交性判据）**

设 $$f\in L(E)$$. 若对 $$\forall$$ 紧支连续 $$g$$，$$\int_E fg\,dm=0$$，则 $$f=0$$ a.e.

</div>

**证明** 设

$$
f'(x)=\begin{cases}
f(x), & {\vert}f(x){\vert}\le1,\\
\operatorname{sgn} f(x), & {\vert}f(x){\vert}>1,
\end{cases}
\qquad f'\in L(E),\ {\vert}f'{\vert}\le1 .
$$

由 $$L^1$$ 稠密性（命题 4.10(3)），存在紧支连续 $$g_k$$ 使 $$\Vert g_k-f'\Vert _1\to0$$ 且（截断到 $$[-1,1]$$）$${\vert}g_k{\vert}\le1$$. 取子列 $$g_{k_i}\xrightarrow{\text{a.e.}}f'$$（$$L^1\Rightarrow$$ 依测度 $$\Rightarrow$$ Riesz 子列）.

又 $$\int_E fg_k\,dm=0$$，$$\forall k$$，故由控制收敛定理（$${\vert}f g_{k_i}{\vert}\le{\vert}f{\vert}\in L(E)$$）：

$$
0=\lim_{i\to\infty}\int_E fg_{k_i}\,dm
=\int_E f\cdot f'\,dm
=\int_{\{ {\vert}f{\vert}\le1\}}f^2\,dm+\int_{\{ {\vert}f{\vert}>1\}}{\vert}f{\vert}\,dm .
$$

两项均非负，故均为零，从而 $$f=0$$ a.e. $$x\in E$$. $$\square$$

<div class="theorem">

**定理 4.12（Riemann–Lebesgue 型定理）**

设 $$f,g_k\in L([a,b])$$，$$g_k$$ 一致有界（$${\vert}g_k{\vert}\le M_g$$）. 若存在 $$M$$，$$\forall c\in[a,b]$$，

$$
\int_{[a,c]}g_k\,dm\to M(c-a),
$$

则

$$
\int_{[a,b]}fg_k\,dm\to M\int_{[a,b]}f\,dm .
$$

</div>

**证明** $$\forall[\alpha,\beta]\subseteq[a,b]$$（$$\alpha<a$$ 时用 $$[a,\beta]$$，一般 $$\alpha>a$$）：

$$
\int_{[\alpha,\beta]}g_k\,dm
=\int_{[a,\beta]}g_k\,dm-\int_{[a,\alpha]}g_k\,dm
\to M(\beta-a)-M(\alpha-a)=M(\beta-\alpha)
$$

（单点 $$\{\alpha\}$$ 是零测集，不影响 $$L^1$$ 积分）.

设有阶梯函数 $$\psi=\sum_j c_j1_{[\alpha_j,\beta_j]}$$，则

$$
\int_{[a,b]}\psi g_k\,dm
=\sum_j c_j\int_{[\alpha_j,\beta_j]}g_k\,dm
\to M\sum_j c_j(\beta_j-\alpha_j)=M\int_{[a,b]}\psi\,dm .
$$

则对于 $$f\in L(E)$$，$$\forall\varepsilon>0$$，由阶梯函数在 $$L^1$$ 中的稠密性，存在阶梯函数 $$\psi_\varepsilon$$，s.t. $$\Vert \psi_\varepsilon-f\Vert _1<\varepsilon$$. 于是（$$k\to\infty$$ 取上极限）

$$
\begin{aligned}
\Big{\vert}\int_{[a,b]}fg_k\,dm-M\int_{[a,b]}f\,dm\Big{\vert}
&\le\int_{[a,b]}{\vert}f-\psi_\varepsilon{\vert}\cdot{\vert}g_k{\vert}\,dm
+\Big{\vert}\int_{[a,b]}\psi_\varepsilon g_k\,dm-M\int_{[a,b]}\psi_\varepsilon\,dm\Big{\vert}\\
&\qquad+M\cdot\Vert f-\psi_\varepsilon\Vert _1\\
&\le M_g\varepsilon+o(1)+M\varepsilon ,
\end{aligned}
$$

令 $$k\to\infty$$、$$\varepsilon\to0$$ 即已证毕. $$\square$$

## 4.5 Riemann 积分与 Lebesgue 积分的关系

设 $$f:[a,b]\to\mathbb{R}$$ 有界，$$P$$ 为分割 $$a=t_0<t_1<\cdots<t_s=b$$. 令 $$\Delta t_i=t_i-t_{i-1}$$，$$\vert P\vert=\max_i\Delta t_i$$. 记 $$f$$ 在闭区间 $$[t_{i-1},t_i]$$ 上的上确界与下确界分别为 $$M_i,m_i$$. 定义 Darboux 上、下和为

$$
\overline S_P f=\sum_i M_i\Delta t_i,\qquad
\underline S_P f=\sum_i m_i\Delta t_i.
$$

对所有分割取上和的下确界、下和的上确界，即得上积分 $$\overline{\int}_a^b f$$ 与下积分 $$\underline{\int}_a^b f$$. 两者相等时称 $$f$$ 为 Riemann 可积，其共同值为 Riemann 积分.

取逐次加细的二等分分割 $$P_k$$，则 $$\vert P_k\vert\to0$$. 其上和趋于上积分. 事实上，固定任一分割 $$P$$，设它有 $$r$$ 个内分点，且 $$\vert f\vert\le M$$. 在 $$P_k$$ 中加入这些点时，总长至多为 $$r\vert P_k\vert$$ 的小区间受到影响，故

$$
\overline S_{P_k} f\le \overline S_{P_k\cup P} f+2Mr\vert P_k\vert
\le\overline S_P f+2Mr\vert P_k\vert.
$$

令 $$k\to\infty$$，再对 $$P$$ 取下确界即得结论. 对 $$-f$$ 用同一论证知下和趋于下积分.

令 $$I_i=[t_{i-1},t_i)$$，最后一个区间补入右端点 $$b$$，避免重复计算分割点. 记

$$
\overline f_P=\sum_i M_i1_{I_i},\qquad \underline f_P=\sum_i m_i1_{I_i}.
$$

沿 $$P_k$$ 有 $$\overline f_{P_k}\downarrow\overline f$$、$$\underline f_{P_k}\uparrow\underline f$$，且 $$\underline f\le f\le\overline f$$. 上、下阶梯函数的积分分别等于相应的上、下和.

<div class="theorem">

**定理 4.13（Riemann 可积的 Lebesgue 刻划）**

设 $$f:[a,b]\to\mathbb{R}$$ 有界，则

$$
f\ \text{几乎处处连续}\iff f\in R[a,b],
$$

且此时 $$f\in L[a,b]$$，且

$$
\int_{[a,b]}f\,dm=\int_a^b f\,dx .
$$

</div>

**证明** 对 $$x\in[a,b]$$，记 $$U_\delta(x)=(x-\delta,x+\delta)\cap[a,b]$$，定义

$$
f^*(x)=\lim_{\delta\downarrow0}\sup_{U_\delta(x)}f,\qquad
f_*(x)=\lim_{\delta\downarrow0}\inf_{U_\delta(x)}f.
$$

两极限由有界性和单调性存在. 差 $$f^*(x)-f_*(x)$$ 称为 $$f$$ 在 $$x$$ 处的振幅. 因邻域中包含 $$x$$，振幅为零当且仅当 $$f$$ 在 $$x$$ 处连续.

所有分割点构成可数集 $$D$$. 若 $$x\notin D$$，记 $$P_k$$ 中包含 $$x$$ 的小区间的闭包为 $$J_k$$. 对每个 $$k$$ 都有某个 $$\delta_k>0$$ 使 $$U_{\delta_k}(x)\subseteq J_k$$. 反之，对每个 $$\delta>0$$，当 $$k$$ 足够大时 $$J_k\subseteq U_\delta(x)$$. 因此

$$
f^*(x)\le\sup_{J_k}f=\overline f_{P_k}(x)\le\sup_{U_\delta(x)}f
$$

对充分大的 $$k$$ 成立. 先令 $$k\to\infty$$，再令 $$\delta\downarrow0$$，得 $$\overline f(x)=f^*(x)$$. 同理 $$\underline f(x)=f_*(x)$$. 故

$$
f\ \text{几乎处处连续}\iff \overline f=\underline f\ \text{a.e.}\qquad(\ast)
$$

上、下阶梯函数都被可积常数 $$M$$ 控制. 由控制收敛定理，

$$
\int_{[a,b]}(\overline f-\underline f)\,dm
=\lim_k(\overline S_{P_k}f-\underline S_{P_k}f)
=\overline{\int}_a^b f-\underline{\int}_a^b f.
$$

因被积函数非负，左边为零当且仅当 $$(\ast)$$ 右端成立. 右边为零恰是 Riemann 可积的条件. 此时由 $$\underline f\le f\le\overline f$$ 知 $$f$$ 与可测函数 $$\overline f$$ 几乎处处相等，故 $$f$$ 可测且有界可积. 又 $$\int_{[a,b]}f\,dm=\int_{[a,b]}\overline f\,dm=\int_a^b f(x)\,dx$$，即两种积分相同. $$\square$$

## 4.6 Fubini 定理

<div class="exercise">

**问题 4.1**

$$f:\mathbb{R}^{p+q}\to\mathbb{R}$$ 可积，何时有

$$
\int_{\mathbb{R}^{p+q}}f\,dm=\int_{\mathbb{R}^p}\Big(\int_{\mathbb{R}^q}f(x,y)\,dy\Big)dx\ ?
$$

</div>

**截面与累次积分** 对 $$A\subseteq\mathbb{R}^p\times\mathbb{R}^q$$，固定 $$x$$ 所得的集合 $$A_x=\{y:(x,y)\in A\}$$ 称为截面. 同样，记 $$f_x(y)=f(x,y)$$，则 $$(1_A)_x=1_{A_x}$$. 先对 $$y$$ 积分得到 $$I_f(x)=\int_{\mathbb{R}^q} f_x(y)\,dy$$，再对 $$x$$ 积分，称为累次积分. 若内层积分只在几乎处处有定义，约定在例外零测集上令 $$I_f=0$$.

这里不能把“几乎处处”换成“处处”. 例如取不可测集 $$V\subseteq[0,1]$$，令 $$A=\{0\}\times V$$. 因为 $$A$$ 是平面零测集的子集，$$A$$ 可测，但 $$A_0=V$$ 不可测.

<div class="definition">

**定义 4.5（Tonelli 条件与类 $$\mathscr{F}$$）**

设 $$f$$ 非负可测，称 $$f$$ 满足 **Tonelli 条件**，若

- **(1)** $$\mathbb{R}^q\ni y\mapsto f(x,y)$$ 非负可测，a.e. $$x\in\mathbb{R}^p$$；
- **(2)** $$\mathbb{R}^p\ni x\mapsto\int_{\mathbb{R}^q}f(x,y)\,dy$$ 非负可测；
- **(3)** $$\displaystyle\int_{\mathbb{R}^{p+q}}f(x,y)\,dm$$ $$=\int_{\mathbb{R}^p}\Big(\int_{\mathbb{R}^q}f(x,y)\,dy\Big)dx$$.

记满足上述 (1)(2)(3) 的 $$f\in L^+(\mathbb{R}^{p+q})$$ 构成集合 $$\mathscr{F}$$.

</div>

易知 $$\mathscr{F}\ne\varnothing$$：取方体 $$I_1\subseteq\mathbb{R}^p$$、$$I_2\subseteq\mathbb{R}^q$$，

$$
f(x,y)=1_{x\in I_1}\cdot1_{y\in I_2},
$$

则易验证 $$f\in\mathscr{F}$$（直接计算两侧积分均为 $$m(I_1)m(I_2)$$，且截面的可测性显然）.

<div class="theorem">

**定理 4.14（Tonelli 定理）**

$$\mathscr{F}=L^+(\mathbb{R}^{p+q})$$，即每个非负可测函数都满足 Tonelli 条件. 交换 $$x,y$$ 后结论仍成立，两种累次积分均等于原积分，允许共同的值为 $$+\infty$$.

</div>

<div class="theorem">

**断言 4.1（非负类的基本封闭性）**

- **(1)** $$f\in\mathscr{F}$$，$$c\in\mathbb{R}_+$$ $$\Rightarrow$$ $$cf\in\mathscr{F}$$；
- **(2)** $$f,g\in\mathscr{F}$$ $$\Rightarrow$$ $$f+g\in\mathscr{F}$$.

</div>

**证明** 去掉 $$f,g$$ 各自的例外集之并后，两截面同时可测. 对非负常数 $$c$$，非负积分的线性性给出 $$I_{cf}=cI_f$$、$$I_{f+g}=I_f+I_g$$ a.e.，故相应的内层积分可测. 再对 $$x$$ 积分并代入 $$f,g$$ 的 Tonelli 等式，所得恰为 $$cf,f+g$$ 的 Tonelli 等式. $$\square$$

<div class="theorem">

**断言 4.2（可积被减项）**

设 $$f,g\in\mathscr{F}$$，$$f\ge g$$ 且 $$\int_{\mathbb{R}^{p+q}}g\,dm<\infty$$. 则 $$h=f-g\in\mathscr{F}$$，其中在 $$g=+\infty$$ 的点令 $$h=0$$.

</div>

**证明** 如此定义的 $$h$$ 非负可测，且处处有 $$f=h+g$$. 由于 $$g\in\mathscr{F}$$，

$$
\int_{\mathbb{R}^p}I_g(x)\,dx=\int_{\mathbb{R}^{p+q}}g\,dm<\infty.
$$

因此几乎处处的 $$x$$ 都满足 $$I_g(x)<\infty$$，且 $$f_x,g_x$$ 同时可测. 对这些 $$x$$，$$h_x$$ 也可测，由 $$f_x=h_x+g_x$$ 得 $$I_h(x)=I_f(x)-I_g(x)$$，故 $$I_h$$ 可测. 再由可加性，

$$
\begin{aligned}
\int_{\mathbb{R}^p} I_h\,dx+\int_{\mathbb{R}^p} I_g\,dx
&=\int_{\mathbb{R}^p} I_f\,dx=\int_{\mathbb{R}^{p+q}}f\,dm\\
&=\int_{\mathbb{R}^{p+q}}h\,dm+\int_{\mathbb{R}^{p+q}}g\,dm.
\end{aligned}
$$

两边消去相同的有限项即得结论. $$g$$ 可积的假设保证两次相减都不会出现无穷大减无穷大. $$\square$$

<div class="theorem">

**断言 4.3（递增极限）**

设 $$f_k\in\mathscr{F}$$，$$f_k\uparrow f$$，则 $$f\in\mathscr{F}$$.

</div>

**证明** 将每个 $$f_k$$ 的例外集作可数并，仍为零测集. 在此集合外，所有截面 $$(f_k)_x$$ 同时可测并递增到 $$f_x$$. 对 $$y$$ 用单调收敛定理，得 $$I_{f_k}(x)\uparrow I_f(x)$$，故 $$I_f$$ 可测. 再分别对 $$x$$ 和全空间用单调收敛定理，

$$
\int_{\mathbb{R}^p} I_f\,dx
=\lim_k\int_{\mathbb{R}^p} I_{f_k}\,dx
=\lim_k\int_{\mathbb{R}^{p+q}} f_k\,dm
=\int_{\mathbb{R}^{p+q}}f\,dm.
$$

中间的等号用到了每个 $$f_k$$ 都满足 Tonelli 条件. $$\square$$

<div class="theorem">

**断言 4.4（可测集的示性函数）**

设 $$E\subseteq\mathbb{R}^{p+q}$$ 可测，则 $$1_E\in\mathscr{F}$$.

</div>

**证明** **第一步，开集.** 对半开方体 $$Q=Q_1\times Q_2$$ 有 $$I_{1_Q}=m(Q_2)1_{Q_1}$$，故 $$1_Q\in\mathscr{F}$$. 给定开集 $$G$$，把全空间划分成边长为 $$2^{-k}$$ 的半开二进方体，记 $$G_k$$ 为其中包含于 $$G$$、且位于 $$[-k,k)^{p+q}$$ 内的方体之并. 每个 $$G_k$$ 是有限个不交方体的并，故由断言 4.1，$$1_{G_k}\in\mathscr{F}$$. 网格逐次加细，且每个 $$x\in G$$ 都有一个包含于 $$G$$ 的小球，因而 $$G_k\uparrow G$$. 用断言 4.3 得 $$1_G\in\mathscr{F}$$.

**第二步，闭集与可数个闭集的并.** 若 $$K$$ 是有界闭集，取包含它的有界开集 $$U$$. 则 $$U\setminus K$$ 也是开集，并且 $$1_{U\setminus K}$$ 可积. 由断言 4.2，

$$
1_K=1_U-1_{U\setminus K}\in\mathscr{F}.
$$

一般闭集取其与递增闭球的交，再用断言 4.3. 若 $$F=\bigcup_{j\ge1}F_j$$，各 $$F_j$$ 闭，则有限并 $$\bigcup_{j=1}^k F_j$$ 仍闭，递增到 $$F$$. 故每个 $$F_\sigma$$ 集的示性函数都在 $$\mathscr{F}$$ 中.

**第三步，零测集.** 若 $$mN=0$$，由外正则性取开集 $$U_j\supseteq N$$，使 $$mU_j<2^{-j}$$. 由第一步与非负逐项积分定理，

$$
\int_{\mathbb{R}^p}\sum_{j\ge1}m((U_j)_x)\,dx
=\sum_{j\ge1}mU_j<\infty.
$$

所以对几乎处处的 $$x$$，有 $$m((U_j)_x)\to0$$. 因 $$N_x\subseteq(U_j)_x$$ 对每个 $$j$$ 都成立，得到 $$m^*(N_x)=0$$. 由完备性，$$N_x$$ 可测且测度为零. 这样 $$I_{1_N}=0$$ a.e.，其积分也等于 $$mN=0$$，即 $$1_N\in\mathscr{F}$$. 这一步先用开集控制截面的外测度，未预先假定 $$N_x$$ 可测.

**第四步，一般可测集.** 由测度的正则性，取 $$F_\sigma$$ 集 $$F\subseteq E$$ 使 $$m(E\setminus F)=0$$. 由第二、三步以及加法封闭性，$$1_E=1_F+1_{E\setminus F}\in\mathscr{F}$$. $$\square$$

<hr>

**证明**（定理 4.14） 由断言 4.4 和断言 4.1，每个非负简单可测函数都在 $$\mathscr{F}$$ 中. 对一般非负可测函数 $$f$$，由定理 3.1 取非负简单可测函数列 $$\varphi_k\uparrow f$$，再由断言 4.3 即得 $$f\in\mathscr{F}$$. 上述证明中两组坐标的角色可以互换，故另一积分次序的公式同时成立. $$\square$$

<div class="theorem">

**定理 4.15（Fubini 定理）**

设 $$f\in L(\mathbb{R}^{p+q})$$，则

- **(1)** 对于 a.e. $$x\in\mathbb{R}^p$$，$$y\mapsto f(x,y)$$ 可积；
- **(2)** $$\mathbb{R}^p\ni x\mapsto\int_{\mathbb{R}^q}f(x,y)\,dy$$ 可积；
- **(3)** $$\displaystyle\int_{\mathbb{R}^{p+q}}f(x,y)\,dm$$ $$=\int_{\mathbb{R}^p}\Big(\int_{\mathbb{R}^q}f(x,y)\,dy\Big)dx$$.

</div>

**证明** 先对 $$\vert f\vert$$ 用 Tonelli 定理，得

$$
\int_{\mathbb{R}^p}\Big(\int_{\mathbb{R}^q}\vert f(x,y)\vert\,dy\Big)dx
=\int_{\mathbb{R}^{p+q}}\vert f\vert\,dm<\infty.
$$

故内层绝对值积分几乎处处有限. 再分别对 $$f_+$$ 与 $$f_-$$ 用 Tonelli 定理，删去上述三个结论的共同例外零测集后，$$f_x$$ 可测且可积，并有

$$
I_f=I_{f_+}-I_{f_-},\qquad \vert I_f\vert\le I_{\vert f\vert}.
$$

于是 $$I_f$$ 可测且可积. 将 $$f_+$$、$$f_-$$ 的 Tonelli 等式相减，再交换两组坐标重复上述论证，得到

$$
\begin{aligned}
\int_{\mathbb{R}^{p+q}}f\,dm
&=\int_{\mathbb{R}^p}\Big(\int_{\mathbb{R}^q} f(x,y)\,dy\Big)dx\\
&=\int_{\mathbb{R}^q}\Big(\int_{\mathbb{R}^p} f(x,y)\,dx\Big)dy.
\end{aligned}
$$

这里两项积分都有限，故相减合法. $$\square$$

**说明** 对变号的可测函数，先算任一种次序的绝对值累次积分. 若其有限，Tonelli 定理即给出绝对可积性，此后可用 Fubini 定理交换次序. 若只知道两个累次积分分别存在，结论可能不成立.

例如在 $$(0,1)^2$$ 上令 $$f(x,y)=(x^2-y^2)/(x^2+y^2)^2$$. 固定 $$x$$ 对 $$y$$ 积分、固定 $$y$$ 对 $$x$$ 积分，分别有

$$
\begin{aligned}
\int_0^1 f(x,y)\,dy
&=\left.\frac{y}{x^2+y^2}\right\vert_{y=0}^{y=1}=\frac{1}{1+x^2},\\
\int_0^1 f(x,y)\,dx
&=-\left.\frac{x}{x^2+y^2}\right\vert_{x=0}^{x=1}=-\frac{1}{1+y^2}.
\end{aligned}
$$

再作外层积分，结果分别为 $$\pi/4$$ 和 $$-\pi/4$$. 因此该函数在正方形上不绝对可积.

## 4.7 卷积

<div class="definition">

**定义 4.6（卷积）**

设 $$f,g\in L(\mathbb{R}^n)$$. 在 $$y\mapsto f(x-y)g(y)$$ 绝对可积的点 $$x$$ 定义

$$
(f*g)(x)=\int_{\mathbb{R}^n}f(x-y)g(y)\,dy.
$$

所得函数称为 $$f$$ 与 $$g$$ 的**卷积**. 下面证明它几乎处处有定义，故可以在例外零测集上取零.

</div>

<div class="theorem">

**定理 4.16（卷积的 $$L^1$$ 估计）**

若 $$f,g\in L^1(\mathbb{R}^n)$$，则卷积几乎处处有定义，属于 $$L^1(\mathbb{R}^n)$$，且

$$
\int_{\mathbb{R}^n}{\vert}f*g{\vert}\ \le\ \int_{\mathbb{R}^n}{\vert}f{\vert}\cdot\int_{\mathbb{R}^n}{\vert}g{\vert} .
$$

</div>

**证明** 取处处有限的可测代表. 先说明 $$H(x,y)=f(x-y)g(y)$$ 对 $$(x,y)$$ 联合可测. 对任意零测集 $$N\subseteq\mathbb{R}^n$$，取 Borel 零测集 $$B\supseteq N$$. 因 $$B$$ 为 Borel 集，$$\{(x,y):x-y\in B\}$$ 可测，且固定 $$y$$ 后截面 $$B+y$$ 的测度为零. 由 Tonelli 定理，此集合是零测集，故 $$N$$ 在 $$(x,y)\mapsto x-y$$ 下的原像也是零测集. 对投影 $$(x,y)\mapsto y$$ 同理. 由命题 3.24 和可测函数的乘法可知 $$H$$ 可测.

现在对 $$\vert H\vert$$ 用 Tonelli 定理，再用平移不变性，

$$
\begin{aligned}
\int_{\mathbb{R}^{2n}}\vert H\vert\,dm
&=\int_{\mathbb{R}^n}\vert g(y)\vert
\Big(\int_{\mathbb{R}^n}\vert f(x-y)\vert\,dx\Big)dy\\
&=\Vert f\Vert_1\Vert g\Vert_1<\infty.
\end{aligned}
$$

故 $$H$$ 可积. 由 Fubini 定理，几乎处处的 $$x$$ 对应的 $$H_x$$ 可积，且 $$(f*g)(x)$$ 是 $$x$$ 的可测函数. 将 $$\vert(f*g)(x)\vert\le\int\vert H(x,y)\vert\,dy$$ 对 $$x$$ 积分，即得所求估计. $$\square$$

<div class="proposition">

**命题 4.13（分布函数公式）**

设 $$f:E\to\overline{\mathbb{R}}$$ 可测，则

$$
\int_E{\vert}f{\vert}\,dm=\int_0^{+\infty}m\{ {\vert}f{\vert}>\lambda\}\,d\lambda .
$$

</div>

**证明** 称 $$d_f(\lambda)=m\{x\in E:\vert f(x)\vert>\lambda\}$$ 为 $$\vert f\vert$$ 的分布函数，$$\lambda\ge0$$. 将 $$f$$ 在 $$E$$ 外延为零，考虑集合

$$
A=\{(x,\lambda):0<\lambda<\vert f(x)\vert\}
=\bigcup_{r\in\mathbb{Q},\,r>0}\{\vert f\vert>r\}\times(0,r).
$$

由上面关于坐标投影的论证，右边各直积可测，故 $$A$$ 可测. 固定 $$x$$ 时截面的长度为 $$\vert f(x)\vert$$，固定 $$\lambda>0$$ 时截面的测度为 $$d_f(\lambda)$$. 对 $$1_A$$ 应用 Tonelli 定理，

$$
\int_E\vert f\vert\,dm=m(A)=\int_0^\infty d_f(\lambda)\,d\lambda.
$$

这个等式也允许两边同为 $$+\infty$$. $$\square$$
