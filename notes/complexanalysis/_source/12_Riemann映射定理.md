---
layout: note
kind: note
title: "第十二章　Riemann 映射定理"
course: complexanalysis
order: 12
date: 2026-12-30
---

## 12.1 Schwarz 引理与圆盘的自同构

### 单位圆盘的全纯自映射

<div class="lemma">

**引理 12.1（Schwarz 引理）**

若 $$f:\mathbb D\to\mathbb D$$ 全纯且 $$f(0)=0$$，则

$$
\vert f(z)\vert\le \vert z\vert,\qquad \vert f'(0)\vert\le1.
$$

若导数估计取等号，或第一式在某个 $$z\ne0$$ 处取等号，则 $$f(z)=e^{i\theta}z$$。

</div>

<blockquote markdown="1">

**证明**　令 $$g(z)=f(z)/z$$（$$z\ne0$$），$$g(0)=f'(0)$$，则 $$g\in H(\mathbb D)$$。对任意 $$0<r<1$$，在 $$\vert z\vert=r$$ 上有 $$\vert g(z)\vert\le1/r$$。由最大模原理，此不等式在 $$\vert z\vert\le r$$ 时仍成立。固定 $$z\in\mathbb D$$，令 $$r\uparrow1$$ 得 $$\vert g(z)\vert\le1$$。在任一等号条件下，$$\vert g\vert$$ 在内点达到最大值 $$1$$，故 $$g$$ 为模等于一的常数。 $$\square$$

</blockquote>

若 $$f$$ 为固定原点的圆盘自同构，则对逆映射应用 Schwarz 引理得 $$\vert f^{-1}(w)\vert\le\vert w\vert$$。取 $$w=f(z)$$，则 $$\vert z\vert\le\vert f(z)\vert\le\vert z\vert$$，故 $$f$$ 为旋转。

一般地，设 $$f$$ 为圆盘自同构，$$a=f^{-1}(0)$$。记 $$\varphi_a(z)=(z-a)/(1-\bar a z)$$。由于 $$f\circ\varphi_a^{-1}$$ 固定原点，结合[第 4.3 节](/complexanalysis/ch04-03.html)的结论得

$$
\operatorname{Aut}(\mathbb D)=
\left\{e^{i\theta}\frac{z-a}{1-\bar a z}:a\in\mathbb D,\ \theta\in\mathbb R\right\}.
$$

### Schwarz–Pick 不等式与双曲距离

<div class="theorem">

**定理 12.2（Schwarz–Pick 不等式）**

若 $$f:\mathbb D\to\mathbb D$$ 全纯，则

$$
\begin{gathered}
\left\vert\frac{f(z)-f(a)}{1-\overline{f(a)}f(z)}\right\vert
\le \left\vert\frac{z-a}{1-\bar a z}\right\vert,\\
\frac{\vert f'(a)\vert}{1-\vert f(a)\vert^2}\le\frac1{1-\vert a\vert^2}.
\end{gathered}
$$

若第一式对某一对不同点取等号，或第二式在某一点取等号，则 $$f$$ 是圆盘的自同构，反之亦然。

</div>

<blockquote markdown="1">

**证明**　令 $$g=\varphi_{f(a)}\circ f\circ\varphi_a^{-1}$$，则 $$g(0)=0$$。对 $$g$$ 应用 Schwarz 引理，取自变量为 $$\varphi_a(z)$$，得第一式。两端同除以 $$\vert z-a\vert$$ 后令 $$z\to a$$，得第二式。第一式对一对不同点取等号或 $$\vert g'(0)\vert=1$$ 时，$$g$$ 为旋转，故 $$f$$ 为自同构。反之，对 $$f^{-1}$$ 应用不等式即得等号。 $$\square$$

</blockquote>

在单位圆盘上取双曲线元 $$ds=\vert dz\vert/(1-\vert z\vert^2)$$，两点间的双曲距离定义为连接两点的分段光滑道路的双曲长度的下确界。沿任意此类道路对第二式积分，再取下确界，得全纯自映射不增加双曲距离。此性质与线元的常数因子的选取无关。

## 12.2 正规族与极值问题

### 导数的极值问题

设 $$h:D\to\mathbb D$$ 为双全纯映射，$$a\in D$$，$$h(a)=0$$。对任意满足 $$f(a)=0$$ 的全纯映射 $$f:D\to\mathbb D$$，由 Schwarz 引理得

$$
\vert(f\circ h^{-1})'(0)\vert=\frac{\vert f'(a)\vert}{\vert h'(a)\vert}\le1.
$$

因此 $$h$$ 在上述函数族中使 $$\vert f'(a)\vert$$ 达到最大值。Riemann 映射定理的极值法以满足 $$f(a)=0$$ 的单叶函数为研究对象。极值函数的存在性可由正规族理论证明。

### 全纯函数族的正规性

<div class="definition">

**定义 12.3（正规族）**

设 $$\mathcal F\subset H(D)$$。若 $$\mathcal F$$ 中任一序列均有子列在 $$D$$ 上内闭一致收敛于某一全纯函数，则称 $$\mathcal F$$ 为**正规族**。此处仅考虑有限值极限，不要求极限函数属于 $$\mathcal F$$。

</div>

<div class="theorem">

**定理 12.4（Montel 定理）**

若 $$\mathcal F\subset H(D)$$ 局部一致有界，即对任意紧集 $$K\subset D$$ 都有一个与 $$f$$ 无关的常数 $$M_K$$ 使 $$\sup_K\vert f\vert\le M_K$$，则 $$\mathcal F$$ 为正规族。

</div>

<blockquote markdown="1">

**证明**　任取紧集 $$K\subset D$$。记 $$K_r$$ 为 $$K$$ 的闭 $$r$$ 邻域，取 $$\delta>0$$ 使 $$K_{2\delta}\subset D$$。设函数族在 $$K_{2\delta}$$ 上以 $$M$$ 为界。由 Cauchy 估计，在 $$K_\delta$$ 上有 $$\vert f'\vert\le M/\delta$$。当 $$z,w\in K$$ 且 $$\vert z-w\vert<\delta$$ 时，沿线段积分得

$$
\vert f(z)-f(w)\vert\le(M/\delta)\vert z-w\vert.
$$

故 $$\mathcal F$$ 在 $$K$$ 上等度连续。由 Arzelà–Ascoli 定理，任意序列在 $$K$$ 上均有一致收敛的子列。此结论亦可由对角线法得到。在 $$K$$ 的可数稠密子集上逐点抽取收敛子列，由等度连续性及有限覆盖性质，所得对角子列在 $$K$$ 上满足一致 Cauchy 准则。

取一列递增紧集穷尽 $$D$$。当 $$D\ne\mathbb C$$ 时，可取

$$
\begin{gathered}
K_j=\{z\in D:\vert z\vert\le j,\\
\ \operatorname{dist}(z,\mathbb C\setminus D)\ge1/j\}.
\end{gathered}
$$

当 $$D=\mathbb C$$ 时，取 $$K_j=\{\vert z\vert\le j\}$$。任取 $$\mathcal F$$ 中的序列，在 $$K_1$$ 上抽取一致收敛的子列，继而在该子列中抽取在 $$K_2$$ 上一致收敛的子列。依此递推，取第 $$j$$ 个子列的第 $$j$$ 项组成对角子列。对每个固定的 $$m$$，此对角子列自第 $$m$$ 项起为第 $$m$$ 个子列的子列，故在 $$K_m$$ 上一致收敛。由于 $$D$$ 的任一紧子集均包含于某个 $$K_m$$ 中，所得子列在 $$D$$ 上内闭一致收敛。由[第 5.3 节](/complexanalysis/ch05-03.html)知极限全纯，且各阶导数亦内闭一致收敛。 $$\square$$

</blockquote>

例如，函数列 $$f_n(z)=z^n$$ 在单位圆盘内以 $$1$$ 为界，且内闭一致收敛于零。在整个复平面上，$$f_n(2)=2^n$$ 无有界子列，故该函数族在 $$\mathbb C$$ 上不正规。

## 12.3 Riemann 映射定理的证明

<div class="theorem">

**定理 12.5（Riemann 映射定理）**

设 $$D\subsetneq\mathbb C$$ 为单连通区域。对任意 $$a\in D$$，存在唯一的双全纯映射 $$f:D\to\mathbb D$$，满足

$$
f(a)=0,\qquad f'(a)>0.
$$

其中 $$f'(a)>0$$ 表示 $$f'(a)$$ 为正实数。

</div>

### 有界单叶函数的存在性

取 $$b\notin D$$。由于 $$D$$ 单连通，$$z-b$$ 在 $$D$$ 上有全纯平方根 $$q(z)$$。若 $$q(z_1)=q(z_2)$$，则两端平方得 $$z_1=z_2$$，故 $$q$$ 单叶。若 $$q(z_1)=-q(z_2)$$，同理得 $$z_1=z_2$$，从而 $$q(z_1)=0$$，与 $$b\notin D$$ 矛盾。因此 $$q(D)\cap(-q(D))=\varnothing$$。

由开映射定理，存在开圆盘 $$B(c,r)\subset -q(D)$$。故函数

$$
h(z)=\frac{r}{2(q(z)-c)}
$$

在 $$D$$ 内单叶，且 $$\vert h(z)\vert\le1/2$$。因此 $$\varphi_{h(a)}\circ h$$ 为满足归一化条件 $$g(a)=0$$ 的单叶映射 $$g:D\to\mathbb D$$。

### 极值函数的存在性

记 $$\mathcal F$$ 为满足 $$g(a)=0$$ 的全体单叶全纯映射 $$g:D\to\mathbb D$$，令 $$\lambda=\sup_{g\in\mathcal F}\vert g'(a)\vert$$。由 $$\mathcal F\ne\varnothing$$ 及单叶函数的导数非零知 $$\lambda>0$$。取 $$B(a,\delta)\subset D$$，对 $$\zeta\mapsto g(a+\delta\zeta)$$ 应用 Schwarz 引理，得 $$\lambda\le1/\delta$$。

取序列 $$g_n\in\mathcal F$$ 使 $$\vert g_n'(a)\vert\to\lambda$$。对各 $$g_n$$ 作适当旋转，可设 $$g_n'(a)>0$$。由 Montel 定理，存在内闭一致收敛的子列。记极限为 $$f$$，则 $$f(a)=0$$，$$f'(a)=\lambda>0$$，故 $$f$$ 非常值。由最大模原理知 $$\vert f\vert<1$$，由 Hurwitz 定理的推论知 $$f$$ 单叶。因此 $$f\in\mathcal F$$，且 $$\vert f'(a)\vert=\lambda$$。

### 极值映射的满射性与唯一性

反设存在 $$w\in\mathbb D\setminus f(D)$$，则 $$w\ne0$$。因 $$\varphi_w\circ f$$ 无零点，在 $$D$$ 内存在全纯平方根 $$q$$。由 $$q^2$$ 的单叶性知 $$q$$ 单叶，且 $$\vert q\vert<1$$。记 $$c=q(a)$$，则 $$c^2=-w$$。令 $$G=\varphi_c\circ q$$，则 $$G\in\mathcal F$$。由 $$2qq'=(\varphi_w'\circ f)f'$$ 得

$$
\begin{aligned}
\vert G'(a)\vert&=\frac{\vert q'(a)\vert}{1-\vert c\vert^2}
\\
&=\frac{1-\vert w\vert^2}{2\sqrt{\vert w\vert}(1-\vert w\vert)}\,\vert f'(a)\vert\\
&=\frac{1+\vert w\vert}{2\sqrt{\vert w\vert}}\,\vert f'(a)\vert>\vert f'(a)\vert.
\end{aligned}
$$

最后一个不等式由 $$0<\vert w\vert<1$$ 及 $$(1-\sqrt{\vert w\vert})^2>0$$ 得到。这与 $$\vert f'(a)\vert=\lambda$$ 矛盾，故 $$f(D)=\mathbb D$$。由单叶函数的反函数定理，$$f$$ 为双全纯映射。

若 $$f_1,f_2$$ 均满足定理中的归一化条件，则 $$f_2\circ f_1^{-1}$$ 是固定原点的圆盘自同构，故为旋转。其在原点处的导数 $$f_2'(a)/f_1'(a)$$ 为正实数，故该旋转为恒等映射，即 $$f_1=f_2$$。

若 $$D=\mathbb C$$，由 Liouville 定理，$$D$$ 到单位圆盘的全纯映射均为常值映射。条件 $$D\subsetneq\mathbb C$$ 因而不可缺少。证明中两次全纯平方根的存在性均由 $$D$$ 的单连通性保证。

## 12.4 割缝区域与透镜形区域的共形映射

### 带竖直割缝的上半平面

设 $$h>0$$，求 $$\mathbb H\setminus(0,ih]$$ 到 $$\mathbb H$$ 的双全纯映射。平方映射将 $$\mathbb H$$ 双全纯地映到 $$\mathbb C\setminus[0,\infty)$$，竖直割缝的像为 $$[-h^2,0)$$，故所给区域的像为 $$\mathbb C\setminus[-h^2,\infty)$$。由平移与平方根映射的复合得

$$
\begin{gathered}
F(z)=\sqrt{z^2+h^2},\\
0<\arg(z^2+h^2)<2\pi.
\end{gathered}
$$

选取满足 $$0<\arg F(z)<\pi$$ 的平方根分支，则 $$F$$ 的像域为上半平面。

<div class="center">

![带竖直割缝的上半平面在平方映射、平移及平方根映射下的像](fig/slit.png)

**图 12.1**　带竖直割缝的上半平面在平方映射、平移及平方根映射下的像

</div>

### 透镜形区域

设 $$D=B(-1,2)\cap B(1,2)$$。两圆交于 $$\pm i\sqrt3$$。分式线性变换

$$
T(z)=\frac{z-i\sqrt3}{z+i\sqrt3}
$$

将两交点分别映为 $$0,\infty$$，故两条边界圆弧的像为射线。由 $$T(-1)=e^{2\pi i/3}$$、$$T(1)=e^{-2\pi i/3}$$ 及 $$T(0)=-1$$，得 $$T(D)$$ 为扇形区域 $$2\pi/3<\arg T<4\pi/3$$。由旋转及幂映射得

$$
F(z)=\big(e^{-2\pi i/3}T(z)\big)^{3/2},
$$

其中 $$e^{-2\pi i/3}T(z)$$ 的辐角取在 $$(0,2\pi/3)$$ 内。于是 $$F$$ 将 $$D$$ 双全纯地映到 $$\mathbb H$$ 上。

<div class="center">

![透镜形区域到扇形区域的分式线性变换](fig/lens.png)

**图 12.2**　透镜形区域到扇形区域的分式线性变换

</div>

### 水平带内的半直线割缝

设 $$0<\beta-\alpha\le2\pi$$。指数函数将水平带 $$\alpha<\operatorname{Im} z<\beta$$ 双全纯地映到角域 $$\alpha<\arg w<\beta$$，其逆映射为虚部属于 $$(\alpha,\beta)$$ 的对数分支。

设 $$D$$ 为水平带 $$0<\operatorname{Im} z<2$$ 除去射线 $$\{x+i:x\le-1\}$$ 所得的区域。令 $$w=e^{\pi z/2}$$，则水平带的像为 $$\mathbb H$$。在割缝上有 $$w=ie^{\pi x/2}$$，故其像为长度 $$e^{-\pi/2}$$ 的竖直割缝。由本节第一个映射得

$$
F(z)=\sqrt{e^{\pi z}+e^{-\pi}},
$$

其中平方根取虚部为正的分支。再与[第 4.3 节](/complexanalysis/ch04-03.html)的 Cayley 变换复合，即得 $$D$$ 到单位圆盘的双全纯映射。

<div class="center">

![带形区域中水平割缝及其两岸的像](fig/horizontal-slit.png)

**图 12.3**　带形区域中水平割缝及其两岸的像

</div>

记 $$h=e^{-\pi/2}$$，固定 $$x<-1$$。当 $$z$$ 从上、下两侧趋于 $$x+i$$ 时，$$e^{\pi z}+h^2$$ 均趋于正数 $$h^2-e^{\pi x}$$。从上侧趋近时，此式的虚部为负，辐角趋于 $$2\pi$$。从下侧趋近时，辐角趋于 $$0$$。故

$$
\begin{aligned}
\lim_{\varepsilon\downarrow0}F(x+i+i\varepsilon)&=-\sqrt{h^2-e^{\pi x}},\\
\lim_{\varepsilon\downarrow0}F(x+i-i\varepsilon)&=\phantom{-}\sqrt{h^2-e^{\pi x}}.
\end{aligned}
$$

$$F$$ 在割缝端点 $$-1+i$$ 处的两侧极限均为 $$0$$。当 $$x\to-\infty$$ 时，两侧极限分别趋于 $$-h$$ 和 $$h$$。因此 $$F$$ 在 $$D$$ 内单叶，但在割缝的内点处不存在连续延拓。

设 $$w\in\mathbb H$$，则 $$w^2-h^2\notin[0,\infty)$$。取虚部在 $$(0,2\pi)$$ 内的对数分支 $$L$$，逆映射为

$$
F^{-1}(w)=\frac1\pi L(w^2-h^2).
$$

若 $$F^{-1}(w)$$ 的虚部为 $$1$$，则 $$w^2-h^2$$ 为负实数。由 $$\operatorname{Im} w>0$$ 知 $$w$$ 在正虚轴上，故 $$\vert w^2-h^2\vert>h^2$$，从而 $$\operatorname{Re} F^{-1}(w)>-1$$。因此逆映射的值域与所给割缝不相交。
