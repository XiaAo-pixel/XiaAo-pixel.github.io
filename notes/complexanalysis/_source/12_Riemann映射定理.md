---
layout: note
kind: note
title: "第十二章　Riemann 映射定理"
course: complexanalysis
order: 12
date: 2026-12-30
---

## 12.1 Schwarz 引理与圆盘的自同构

### 固定原点的映射

<div class="lemma">

**引理 12.1（Schwarz 引理）**

若 $$f:\mathbb D\to\mathbb D$$ 全纯且 $$f(0)=0$$，则

$$
\vert f(z)\vert\le \vert z\vert,\qquad \vert f'(0)\vert\le1.
$$

若导数估计取等号，或第一式在某个 $$z\ne0$$ 处取等号，则 $$f(z)=e^{i\theta}z$$。

</div>

<blockquote markdown="1">

**证明**　令 $$g(z)=f(z)/z$$，在 $$0$$ 处补 $$g(0)=f'(0)$$。对 $$0<r<1$$，在 $$\vert z\vert=r$$ 上有 $$\vert g(z)\vert\le1/r$$。由最大模原理，圆内同样成立。固定 $$z$$ 再令 $$r\uparrow1$$，得 $$\vert g(z)\vert\le1$$。任一等号条件都意味着 $$\vert g\vert$$ 在内点达到 $$1$$，故 $$g$$ 为模长等于 $$1$$ 的常数。 $$\square$$

</blockquote>

若 $$f$$ 还是圆盘的自同构，则对逆映射同样有 $$\vert f^{-1}(w)\vert\le\vert w\vert$$。取 $$w=f(z)$$，两边合起来必为等号，所以固定原点的自同构只有旋转。

现在去掉 $$f(0)=0$$ 的条件，设 $$f(a)=0$$。记 $$\varphi_a(z)=(z-a)/(1-\bar a z)$$，则 $$f\circ\varphi_a^{-1}$$ 固定原点。因此

$$
\operatorname{Aut}(\mathbb D)=
\left\{e^{i\theta}\frac{z-a}{1-\bar a z}:a\in\mathbb D,\ \theta\in\mathbb R\right\}.
$$

[第 4 章](/complexanalysis/ch04-03.html)只从分式线性变换中挑出了这些映射，现在说明它们已是全部。

### 把任意一点移到原点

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

**证明**　令 $$g=\varphi_{f(a)}\circ f\circ\varphi_a^{-1}$$。$$g(0)=0$$，把 $$\varphi_a(z)$$ 代入 Schwarz 引理即得第一式。除以 $$\vert z-a\vert$$ 后令 $$z\to a$$ 得第二式，也可直接计算 $$\vert g'(0)\vert$$。任一等号都迫使 $$g$$ 为旋转。反过来，若 $$f$$ 为自同构，对 $$f^{-1}$$ 应用不等式即得另一方向。 $$\square$$

</blockquote>

在单位圆盘中取双曲线元 $$ds=\vert dz\vert/(1-\vert z\vert^2)$$，两点间的距离定义为连接这两点的道路长度的下确界。第二式沿路积分，说明全纯自映射不增加双曲距离。若在线元前加一个统一的因子 $$2$$，结论不变。

## 12.2 正规族与极值问题

### 为什么要最大化导数

给定区域 $$D$$ 和 $$a\in D$$。假如已有双全纯映射 $$h:D\to\mathbb D$$，$$h(a)=0$$，则对任何满足 $$f(a)=0$$ 的全纯函数 $$f:D\to\mathbb D$$，由 Schwarz 引理

$$
\vert(f\circ h^{-1})'(0)\vert=\frac{\vert f'(a)\vert}{\vert h'(a)\vert}\le1.
$$

可见这样的 $$h$$ 在 $$a$$ 处必使导数的模最大。倒过来找 $$h$$ 时，先取一列导数的模趋近上确界的单叶函数。为此须知道能否从中选出收敛子列，以及极限会不会退化成常数。

<div class="definition">

**定义 12.3（正规族）**

这里对有限值全纯函数采用如下约定。若 $$\mathcal F\subset H(D)$$ 的任一序列都含有在 $$D$$ 上内闭一致收敛到全纯函数的子列，称 $$\mathcal F$$ 为正规族。极限不一定属于原来的族。

</div>

### 从一个紧集到整个区域

<div class="theorem">

**定理 12.4（Montel 定理）**

若 $$\mathcal F\subset H(D)$$ 局部一致有界，即对任意紧集 $$K\subset D$$ 都有一个与 $$f$$ 无关的常数 $$M_K$$ 使 $$\sup_K\vert f\vert\le M_K$$，则 $$\mathcal F$$ 为正规族。

</div>

<blockquote markdown="1">

**证明**　固定紧集 $$K$$，取 $$\delta>0$$ 使闭 $$2\delta$$ 邻域 $$K_{2\delta}$$ 仍在 $$D$$ 内。设全族在其上以 $$M$$ 为界。由 Cauchy 估计，在 $$K_\delta$$ 上 $$\vert f'\vert\le M/\delta$$。因此 $$z,w\in K$$ 且 $$\vert z-w\vert<\delta$$ 时，沿线段积分得到

$$
\vert f(z)-f(w)\vert\le(M/\delta)\vert z-w\vert.
$$

所以函数族在 $$K$$ 上等度连续。由 Arzelà–Ascoli 定理，每个序列在 $$K$$ 上有一致收敛子列。也可在可数稠密点集上逐点抽取收敛子列，再用等度连续性和有限覆盖把逐点 Cauchy 估计变成一致估计。

取一列递增的紧集穷尽 $$D$$，比如

$$
\begin{gathered}
K_j=\{z\in D:\vert z\vert\le j,\\
\ \operatorname{dist}(z,\mathbb C\setminus D)\ge1/j\}.
\end{gathered}
$$

若 $$D=\mathbb C$$ 则取闭圆盘即可。在 $$K_1$$ 上取一个收敛子列，再从中取在 $$K_2$$ 上收敛的子列，依次下去。依次取第 $$j$$ 行的第 $$j$$ 项，所得对角子列在任一固定的 $$K_m$$ 上最终是第 $$m$$ 行的子列。任意紧子集都包含在某个 $$K_m$$ 中，所求的内闭一致收敛即得。由[第 5 章](/complexanalysis/ch05-03.html)极限全纯，且每一阶导数都随同收敛。 $$\square$$

</blockquote>

例如 $$f_n(z)=z^n$$ 在单位圆盘内以 $$1$$ 为界，内闭一致趋于零。若把定义域换成整个平面，在 $$z=2$$ 处连有界子列也没有。

## 12.3 Riemann 映射定理的证明

<div class="theorem">

**定理 12.5（Riemann 映射定理）**

设 $$D\subsetneq\mathbb C$$ 为单连通区域。对任意 $$a\in D$$，存在唯一的双全纯映射 $$f:D\to\mathbb D$$，满足

$$
f(a)=0,\qquad f'(a)>0.
$$

第二个条件指 $$f'(a)$$ 是正实数。

</div>

### 先构造一个单叶映射

取 $$b\notin D$$。因 $$D$$ 单连通，$$z-b$$ 有全纯平方根 $$q(z)$$。它是单叶的，因为 $$q(z_1)=q(z_2)$$ 后平方就得 $$z_1=z_2$$。并且 $$q(D)$$ 同 $$-q(D)$$ 不相交，否则同样先平方，便有某点 $$q(z)=-q(z)=0$$，矛盾。

由开映射定理，$$-q(D)$$ 含一个小圆盘 $$B(c,r)$$。于是

$$
h(z)=\frac{r}{2(q(z)-c)}
$$

单叶，且 $$\vert h(z)\vert\le1/2$$。再复合 $$\varphi_{h(a)}$$，即得把 $$a$$ 送到 $$0$$ 的单叶映射。此步只需映入单位圆盘，尚不要求映满。

### 取到导数的上确界

在所有单叶全纯映射 $$g:D\to\mathbb D$$、$$g(a)=0$$ 中，令 $$\lambda=\sup \vert g'(a)\vert$$。刚才构造的映射导数非零，故 $$\lambda>0$$。取 $$B(a,\delta)\subset D$$，对 $$\zeta\mapsto g(a+\delta\zeta)$$ 用 Schwarz 引理得 $$\lambda\le1/\delta$$。

取极大化序列 $$g_n$$，各自乘一个模为一的常数使 $$g_n'(a)>0$$。Montel 定理给出内闭一致收敛的子列，极限 $$f$$ 满足 $$f(a)=0$$，$$f'(a)=\lambda>0$$。于是 $$f$$ 非常值。由最大模原理 $$\vert f\vert<1$$，由 Hurwitz 定理的推论 $$f$$ 仍单叶。这样 $$f$$ 确实属于原来的函数族，且取到了上确界。

### 如果漏掉一个点

反设 $$w\in\mathbb D\setminus f(D)$$，则 $$w\ne0$$。$$\varphi_w\circ f$$ 无零点，取全纯平方根 $$q$$。仍由平方可知 $$q$$ 单叶，且 $$\vert q\vert<1$$。记 $$c=q(a)$$，则 $$c^2=-w$$，再取 $$G=\varphi_c\circ q$$，得 $$G(a)=0$$。由 $$2qq'=(\varphi_w'\circ f)f'$$，

$$
\begin{aligned}
\vert G'(a)\vert&=\frac{\vert q'(a)\vert}{1-\vert c\vert^2}
\\
&=\frac{1-\vert w\vert^2}{2\sqrt{\vert w\vert}(1-\vert w\vert)}\,\vert f'(a)\vert\\
&=\frac{1+\vert w\vert}{2\sqrt{\vert w\vert}}\,\vert f'(a)\vert>\vert f'(a)\vert.
\end{aligned}
$$

最后一个严格不等式来自 $$(1-\sqrt{\vert w\vert})^2>0$$。这同极大性矛盾，所以 $$f$$ 映满圆盘。单叶映射的逆全纯，存在性得证。

若 $$f_1,f_2$$ 都满足条件，$$f_2\circ f_1^{-1}$$ 是固定原点的圆盘自同构，只能是旋转。它在原点的导数又是正实数，故为恒等映射。这证明了唯一性。

整个平面必须排除，否则 Liouville 定理使一切到圆盘的全纯映射都是常数。单连通性则用在两次取平方根上。

## 12.4 几种常见的共形映射

### 上半平面挖去一条竖缝

设 $$h>0$$，求 $$\mathbb H\setminus(0,ih]$$ 到 $$\mathbb H$$ 的双全纯映射。先平方，$$\mathbb H$$ 映到割去 $$[0,\infty)$$ 的平面，竖缝的像是 $$[-h^2,0)$$。合起来要去掉的恰是 $$[-h^2,\infty)$$。平移 $$h^2$$ 后再开平方，得

$$
\begin{gathered}
F(z)=\sqrt{z^2+h^2},\\
0<\arg(z^2+h^2)<2\pi.
\end{gathered}
$$

这里特意把割线取为正实轴。若直接套用负实轴割开的主平方根，像域就不对了。

<div class="center">

![平方把竖缝放倒在实轴上。将端点平移到零后，取虚部为正的平方根。](fig/slit.png)

**图 12.1**　平方把竖缝放倒在实轴上。将端点平移到零后，取虚部为正的平方根。

</div>

### 两圆相交的透镜形区域

取 $$D=B(-1,2)\cap B(1,2)$$。两圆交于 $$\pm i\sqrt3$$。分式线性变换

$$
T(z)=\frac{z-i\sqrt3}{z+i\sqrt3}
$$

把两交点送到 $$0,\infty$$，两条圆弧就分别变成射线。算得 $$T(-1)=e^{2\pi i/3}$$，$$T(1)=e^{-2\pi i/3}$$，且内点 $$0$$ 映到 $$-1$$，故所取的扇形为 $$2\pi/3<\arg T<4\pi/3$$。将其旋转后作幂变换，

$$
F(z)=\big(e^{-2\pi i/3}T(z)\big)^{3/2},
$$

括号内的辐角取在 $$(0,2\pi/3)$$，所得像恰为 $$\mathbb H$$。

<div class="center">

![两交点送到零与无穷远以后，透镜形区域变为包含负实半轴的扇形。](fig/lens.png)

**图 12.2**　两交点送到零与无穷远以后，透镜形区域变为包含负实半轴的扇形。

</div>

### 带形区域上的横缝

一般地，指数函数把 $$\alpha<\operatorname{Im} z<\beta$$ 映到 $$\alpha<\arg w<\beta$$ 的角域，要求 $$0<\beta-\alpha\le2\pi$$ 才能保持单叶。逆映射是虚部在 $$(\alpha,\beta)$$ 内的对数分支。

取水平带 $$0<\operatorname{Im} z<2$$，挖去射线 $$\{x+i:x\le-1\}$$。先令 $$w=e^{\pi z/2}$$，整条带映到 $$\mathbb H$$。缝上 $$w=ie^{\pi x/2}$$，所以得到的竖缝高为 $$e^{-\pi/2}$$。直接用第一个例子，所求映射就是

$$
F(z)=\sqrt{e^{\pi z}+e^{-\pi}},
$$

仍选取虚部为正的那一支。若目标是单位圆盘，再接[第 4 章](/complexanalysis/ch04-03.html)的 Cayley 变换即可。

<div class="center">

![水平带中的横缝先变成竖缝，缝的上岸和下岸最后分别落在负实轴和正实轴上。](fig/horizontal-slit.png)

**图 12.3**　水平带中的横缝先变成竖缝，缝的上岸和下岸最后分别落在负实轴和正实轴上。

</div>

还可以具体算出横缝两岸的像。记 $$h=e^{-\pi/2}$$，固定 $$x<-1$$。当 $$z$$ 从上、下两侧趋向 $$x+i$$ 时，$$e^{\pi z}+h^2$$ 都趋于正数 $$h^2-e^{\pi x}$$，但从上岸来时，这个量的虚部为负，辐角趋于 $$2\pi$$。所以

$$
\begin{aligned}
\lim_{\varepsilon\downarrow0}F(x+i+i\varepsilon)&=-\sqrt{h^2-e^{\pi x}},\\
\lim_{\varepsilon\downarrow0}F(x+i-i\varepsilon)&=\phantom{-}\sqrt{h^2-e^{\pi x}}.
\end{aligned}
$$

缝尖 $$-1+i$$ 的两侧都映到 $$0$$。当 $$x\to-\infty$$，两岸的像则分别趋于 $$-h$$ 和 $$h$$。这个映射在区域内单叶，却不能连续地延拓到整条缝上。

反算时也可沿原路退回。给定 $$w\in\mathbb H$$，$$w^2-h^2$$ 不在非负实轴上，取辐角在 $$(0,2\pi)$$ 的对数 $$L$$，有

$$
F^{-1}(w)=\frac1\pi L(w^2-h^2).
$$

若右端虚部恰为 $$1$$，则 $$w^2-h^2$$ 为负实数，只能有 $$w$$ 在正虚轴上。此时 $$\vert w^2-h^2\vert>h^2$$，从而实部大于 $$-1$$，确实不会落在那条缝上。
