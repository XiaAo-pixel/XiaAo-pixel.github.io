---
layout: note
kind: note
title: "第八章　Laurent 展开与孤立奇点"
course: complexanalysis
order: 8
date: 2026-12-30
---

## 8.1 圆环上的 Laurent 级数

### 圆环上的积分表示

记以 $$a$$ 为中心、内外半径分别为 $$r,R$$ 的圆环为

$$
\begin{gathered}
A(a;r,R)=\{z:r<\vert z-a\vert<R\},\\
0\le r<R\le\infty.
\end{gathered}
$$

<div class="theorem">

**定理 8.1（Laurent 级数的存在性与唯一性）**

若 $$f\in H(A(a;r,R))$$，则在该圆环内有唯一的展开

$$
\begin{aligned}
&f(z)=\sum_{n=0}^\infty c_n(z-a)^n\\
&+\sum_{m=1}^\infty c_{-m}(z-a)^{-m}.
\end{aligned}
$$

两部分在任一紧子集上绝对且一致收敛。任取 $$r<s<R$$，对所有 $$n\in\mathbb Z$$，

$$
c_n=\frac1{2\pi i}\int_{\vert w-a\vert=s}\frac{f(w)}{(w-a)^{n+1}}\,dw.
$$

前一部分称为正则部，后一部分称为主部。

</div>

<blockquote markdown="1">

**证明**　取 $$r<s_1<\vert z-a\vert<s_2<R$$。记 $$\Gamma_j=\{\vert w-a\vert=s_j\}$$，两圆周均取逆时针方向。由圆环上的 Cauchy 积分公式，

$$
\begin{aligned}
&f(z)=\frac1{2\pi i}\int_{\Gamma_2}\frac{f(w)}{w-z}\,dw\\
&-\frac1{2\pi i}\int_{\Gamma_1}\frac{f(w)}{w-z}\,dw.
\end{aligned}
$$

在 $$\Gamma_2$$ 上有 $$\vert z-a\vert<\vert w-a\vert$$，在 $$\Gamma_1$$ 上有 $$\vert w-a\vert<\vert z-a\vert$$。相应的核函数展开式分别为

$$
\begin{aligned}
\frac1{w-z}&=\sum_{n\ge0}\frac{(z-a)^n}{(w-a)^{n+1}},\\
-\frac1{w-z}&=\sum_{n\ge0}\frac{(w-a)^n}{(z-a)^{n+1}}.
\end{aligned}
$$

当 $$z$$ 属于 $$A(a;s_1,s_2)$$ 的任一闭子圆环时，两级数的公比的模均以某一小于 $$1$$ 的常数为上界。逐项积分即得所求展开。由 Cauchy 积分定理，系数积分与积分圆周的半径无关。若另有同类展开，两端同乘 $$(z-a)^{-k-1}$$ 并沿 $$\vert z-a\vert=s$$ 逐项积分，则除第 $$k$$ 项外各项积分均为零，故系数 $$c_k$$ 唯一。 $$\square$$

</blockquote>

### Laurent 级数的收敛圆环

<div class="example">

**例 8.2（有理函数在不同圆环上的展开）**

求下列函数在以原点为中心的各收敛圆环上的 Laurent 展开

$$
\begin{aligned}
&f(z)=\frac{-z^2+(4+2i)z-2i}{z(z+i)(z-2)}\\
&=\frac1z-\frac3{z+i}+\frac1{z-2}.
\end{aligned}
$$

函数的三个极点为 $$0,-i,2$$，到原点的距离分别为 $$0,1,2$$。

</div>

<div class="center">

![有理函数的三个收敛圆环](fig/annuli.png)

**图 8.1**　有理函数的三个收敛圆环

</div>

当 $$0<\vert z\vert<1$$ 时，后两项均可展成 $$z$$ 的幂级数，故

$$
\begin{aligned}
&f(z)=\frac1z+3i\sum_{n\ge0}(iz)^n\\
&-\frac12\sum_{n\ge0}\left(\frac z2\right)^n.
\end{aligned}
$$

当 $$1<\vert z\vert<2$$ 时，第二项展成 $$1/z$$ 的幂级数，第三项展成 $$z$$ 的幂级数，故

$$
\begin{aligned}
&f(z)=\frac1z-\frac3z\sum_{n\ge0}\left(\frac{-i}z\right)^n\\
&-\frac12\sum_{n\ge0}\left(\frac z2\right)^n.
\end{aligned}
$$

当 $$\vert z\vert>2$$ 时，后两项均展成 $$1/z$$ 的幂级数，故

$$
\begin{aligned}
&f(z)=\frac1z-\frac3z\sum_{n\ge0}\left(\frac{-i}z\right)^n\\
&+\frac1z\sum_{n\ge0}\left(\frac2z\right)^n.
\end{aligned}
$$

三个展开式中 $$z^{-1}$$ 的系数依次为 $$1,-2,-1$$。Laurent 展开的唯一性以给定圆环为前提。原点处的留数由去心圆盘 $$0<\vert z\vert<1$$ 内的展开式确定，等于 $$1$$。

## 8.2 可去奇点、极点与本性奇点

### 孤立奇点的分类

若 $$f$$ 在某个去心圆盘 $$B^\ast(a,R)$$ 内全纯，则称 $$a$$ 为 $$f$$ 的**孤立奇点**。孤立奇点的类型由该圆盘内 Laurent 展开的主部决定。

<div class="proposition">

**命题 8.3（可去奇点）**

下列四个条件等价。

（1）$$f$$ 在 $$a$$ 处可全纯延拓。

（2）$$\lim_{z\to a}f(z)$$ 存在且有限。

（3）$$f$$ 在 $$a$$ 的某去心邻域内有界。

（4）$$f$$ 在 $$a$$ 处的 Laurent 展开的主部为零。

</div>

<blockquote markdown="1">

**证明**　由连续性及极限的定义得（1）蕴含（2），（2）蕴含（3）。设（3）成立，且 $$\vert f\vert\le M$$。对任意 $$m\ge1$$，由 Laurent 系数公式，当 $$\rho>0$$ 充分小时有

$$
\begin{aligned}
&\vert c_{-m}\vert\le\frac1{2\pi}\cdot 2\pi\rho\cdot M\rho^{m-1}\\
&=M\rho^m\longrightarrow0.
\end{aligned}
$$

故 $$c_{-m}=0$$，即（4）成立。若（4）成立，则正则部在 $$a$$ 处给出全纯延拓，且延拓值为 $$c_0$$，故（1）成立。 $$\square$$

</blockquote>

<div class="proposition">

**命题 8.4（极点）**

若 $$f(z)=(z-a)^{-m}g(z)$$，其中 $$m\ge1$$，$$g$$ 在 $$a$$ 的邻域内全纯且 $$g(a)\ne0$$，则称 $$a$$ 为 $$f$$ 的 $$m$$ 阶极点。此条件等价于 $$1/f$$ 可全纯延拓至 $$a$$ 且以 $$a$$ 为 $$m$$ 阶零点，亦等价于 Laurent 展开中的最低次非零项为 $$c_{-m}(z-a)^{-m}$$。点 $$a$$ 为极点的充要条件为 $$\lim_{z\to a}\vert f(z)\vert=\infty$$。

</div>

<blockquote markdown="1">

**证明**　由 $$1/f=(z-a)^m/g$$ 得第一个等价条件。对 $$g$$ 作 Taylor 展开即得第二个等价条件。若 $$a$$ 为极点，则 $$\vert f(z)\vert\to\infty$$。反之，若 $$\vert f(z)\vert\to\infty$$，则 $$f$$ 在充分小的去心邻域内无零点，且 $$1/f\to0$$。由可去奇点定理，$$1/f$$ 可全纯延拓至 $$a$$，并以 $$a$$ 为有限阶零点，故 $$a$$ 为 $$f$$ 的极点。 $$\square$$

</blockquote>

若主部含无穷多个非零项，则称 $$a$$ 为**本性奇点**。由上述两个命题，$$a$$ 为本性奇点当且仅当 $$f(z)$$ 在 $$z\to a$$ 时于扩充复平面中无极限。例如，$$e^{1/z}$$ 在原点有本性奇点。当 $$z$$ 沿正、负实轴趋于原点时，函数值分别趋于无穷大与零。

### 无穷远点处的孤立奇点

设 $$f$$ 在某圆盘外全纯。定义 $$f$$ 在 $$\infty$$ 处的奇点类型为 $$f(1/\zeta)$$ 在 $$\zeta=0$$ 处的奇点类型。若整函数在 $$\infty$$ 处可去，则由 Liouville 定理知其为常数。若 $$\infty$$ 为 $$m$$ 阶极点，则 $$f(z)=O(\vert z\vert^m)$$，由 Cauchy 估计知 $$f$$ 为次数不超过 $$m$$ 的多项式。又 $$f(1/\zeta)$$ 在原点的极点阶数等于此多项式的次数，故其次数为 $$m$$。凡非常数且非多项式的整函数，在无穷远点均有本性奇点，例如 $$\sin z$$。

<div class="example">

**例 8.5（非孤立奇点）**

函数 $$1/\sin(1/z)$$ 在 $$z=1/(k\pi)$$（$$k$$ 为非零整数）处有极点。这些极点以原点为聚点，故此函数在原点的任一去心邻域内均有极点，原点为非孤立奇点。

</div>

## 8.3 本性奇点附近的值分布

### 像集的稠密性

<div class="theorem">

**定理 8.6（Casorati–Weierstrass 定理）**

若 $$a$$ 是 $$f$$ 的本性奇点，则任意充分小的去心圆盘的像在 $$\mathbb C$$ 中稠密。非常值整函数的像也在 $$\mathbb C$$ 中稠密。

</div>

<blockquote markdown="1">

**证明**　若某个去心圆盘的像与开圆盘 $$B(w_0,\delta)$$ 不相交，则 $$g=1/(f-w_0)$$ 在该去心圆盘内全纯，且 $$\vert g\vert\le1/\delta$$。由可去奇点定理，$$g$$ 可全纯延拓至 $$a$$。若 $$g(a)\ne0$$，则 $$f=w_0+1/g$$ 在 $$a$$ 处可去。若 $$g(a)=0$$，则 $$a$$ 为 $$f$$ 的极点。两者均与假设矛盾。

若非常值整函数 $$f$$ 的像与开圆盘 $$B(w_0,\delta)$$ 不相交，则 $$1/(f-w_0)$$ 为有界整函数，由 Liouville 定理知其为常数，矛盾。 $$\square$$

</blockquote>

### Picard 定理

**Picard 小定理**　非常值整函数在复平面上至多有一个例外值。

**Picard 大定理**　在孤立本性奇点的任意充分小的去心邻域内，除至多一个例外值外，函数取每个复数值无穷多次。

以上两定理的证明从略。

<div class="example">

**例 8.7（本性奇点的例外值）**

对函数 $$e^{1/z}$$，$$0$$ 为例外值。若 $$w\ne0$$，固定 $$\log w$$ 的一个值，令

$$
z_k=\frac1{\log w+2k\pi i}
$$

其中 $$k\in\mathbb Z$$，略去分母为零的项。则 $$e^{1/z_k}=w$$ 且当 $$\vert k\vert\to\infty$$ 时 $$z_k\to0$$。

对任意 $$w\in\mathbb C$$，令 $$\xi=e^{iz}$$，则方程 $$\sin z=w$$ 化为 $$\xi^2-2iw\xi-1=0$$。其根非零。固定一根 $$\xi_0$$，则 $$z=-i\log\xi_0+2k\pi$$（$$k\in\mathbb Z$$）为原方程的一列解，且 $$\vert z\vert\to\infty$$（$$\vert k\vert\to\infty$$）。因此 $$\sin(1/z)$$ 在原点的任意去心邻域内取每个复数值无穷多次，无例外值。

</div>

## 8.4 亚纯函数与 Mittag-Leffler 问题

### 球面上的亚纯函数

在区域内除孤立的极点外处处全纯的函数称为**亚纯函数**。在极点处赋值 $$\infty$$，则亚纯函数为取值于 Riemann 球面的全纯映射。全纯函数之商 $$g/f$$（$$f\not\equiv0$$）在消去公共零因子后为亚纯函数。若分母的零点阶数比分子的零点阶数高 $$m$$，则该点为 $$m$$ 阶极点。

<div class="theorem">

**定理 8.8（有理函数的刻画）**

在扩充复平面上亚纯的函数恰为有理函数。

</div>

<blockquote markdown="1">

**证明**　由球面的紧性及极点集无聚点知，$$f$$ 仅有有限多个极点。设有限平面上各极点的主部为 $$L_1,\ldots,L_s$$。将 $$f(1/\zeta)$$ 在 $$0$$ 处的主部记为 $$\sum_{k=1}^m b_k\zeta^{-k}$$，令 $$P(z)=\sum_{k=1}^m b_kz^k$$。若无穷远点可去，则取 $$P=0$$。于是

$$
f(z)-\sum_{j=1}^s L_j(z)-P(z)
$$

在有限平面的各奇点均可去。延拓所得的整函数在无穷远点附近有界，故为常数。反之，有理函数在有限平面上亚纯，在无穷远点的局部坐标下仍为有理函数，故在球面上亚纯。 $$\square$$

</blockquote>

例如，$$f(z)=z^2+1/(z-1)$$ 在有限平面上的主部为 $$1/(z-1)$$，而 $$f(1/\zeta)$$ 在原点的主部为 $$\zeta^{-2}$$，相应的多项式部分为 $$z^2$$。

<div class="corollary">

**推论 8.9（球面的自同构）**

Riemann 球面的双全纯自同构恰为分式线性变换。

</div>

<blockquote markdown="1">

**证明**　设 $$T$$ 为球面的自同构，取分式线性变换 $$L$$ 使 $$L(T(\infty))=\infty$$，令 $$S=L\circ T$$。由单射性，$$S$$ 在有限平面上无极点，故为多项式。又因 $$S$$ 在无穷远点局部单叶，$$1/S(1/\zeta)$$ 在原点具有一阶零点，故 $$S$$ 的次数为 $$1$$。于是 $$T=L^{-1}\circ S$$ 为分式线性变换。逆命题已由[第 4.1 节](/complexanalysis/ch04-01.html)证明。 $$\square$$

</blockquote>

### 平面上的 Mittag-Leffler 问题

设 $$\{a_n\}$$ 为复平面上无聚点的互异点列，在各 $$a_n$$ 处指定有限主部

$$
L_n(z)=\sum_{j=1}^{m_n}\frac{b_{nj}}{(z-a_n)^j}.
$$

Mittag-Leffler 问题是求一个亚纯函数，使其极点限于指定的点，且在各 $$a_n$$ 处的主部为 $$L_n$$。级数 $$\sum L_n$$ 一般发散。例如，$$a_n=n$$，$$L_n(z)=1/(z-n)$$ 时，该级数在 $$z=0$$ 处为 $$-\sum_{n\ge1}1/n$$。

<div class="theorem">

**定理 8.10（Mittag-Leffler 定理）**

对上述点列及主部，平面上的 Mittag-Leffler 问题有解，且任意两解之差为整函数。

</div>

<blockquote markdown="1">

**证明**　若给定的点只有有限个，则各主部之和即为所求。若点列无穷，则 $$\vert a_n\vert\to\infty$$。对每个 $$a_n\ne0$$，函数 $$L_n$$ 在 $$\vert z\vert<\vert a_n\vert$$ 内全纯，故可取其在原点的 Taylor 多项式 $$P_n$$，使

$$
\max_{\vert z\vert\le \vert a_n\vert/2}\vert L_n(z)-P_n(z)\vert<2^{-n}.
$$

若 $$a_n=0$$，取 $$P_n=0$$。任给避开点列的紧集 $$K$$，当 $$n$$ 充分大时，$$K\subset\{\vert z\vert\le\vert a_n\vert/2\}$$。故级数 $$\sum_n(L_n-P_n)$$ 在 $$K$$ 上绝对且一致收敛。对固定的 $$a_j$$，取不含其余各点的圆盘邻域，则除第 $$j$$ 项外的级数在该邻域上内闭一致收敛，其和全纯。因此所得亚纯函数在 $$a_j$$ 处的主部为 $$L_j$$。任意两解之差在各 $$a_n$$ 处的主部均为零，故可延拓为整函数。 $$\square$$

</blockquote>

例如，取 $$a_n=n$$，$$L_n(z)=1/(z-n)$$。此时可取 $$P_n(z)=L_n(0)=-1/n$$。由

$$
\frac1{z-n}+\frac1n=\frac{z}{n(z-n)},
$$

知当 $$\vert z\vert\le R$$ 且 $$n>2R$$ 时，右端的模不超过 $$2R/n^2$$。故 $$\sum_{n\ge1}(1/(z-n)+1/n)$$ 为所求的一个解。
