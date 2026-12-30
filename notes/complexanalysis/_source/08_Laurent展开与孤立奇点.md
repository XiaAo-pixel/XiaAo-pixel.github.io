---
layout: note
kind: note
title: "第八章　Laurent 展开与孤立奇点"
course: complexanalysis
order: 8
date: 2026-12-30
---

## 8.1 圆环上的 Laurent 级数

### 内外两个积分

在分母的孤立零点附近研究商 $$g/f$$，或在原点附近研究由整函数 $$f$$ 得到的 $$f(1/z)$$，都要用到去心圆盘。对一个一般的圆环，记

$$
\begin{gathered}
A(a;r,R)=\{z:r<\vert z-a\vert<R\},\\
0\le r<R\le\infty.
\end{gathered}
$$

<div class="theorem">

**定理 8.1（Laurent 展开）**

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

**证明**　取 $$r<s_1<\vert z-a\vert<s_2<R$$。两个圆都按逆时针方向积分，记 $$\Gamma_j=\{\vert w-a\vert=s_j\}$$。圆环的 Cauchy 公式为

$$
\begin{aligned}
&f(z)=\frac1{2\pi i}\int_{\Gamma_2}\frac{f(w)}{w-z}\,dw\\
&-\frac1{2\pi i}\int_{\Gamma_1}\frac{f(w)}{w-z}\,dw.
\end{aligned}
$$

在外圈 $$\Gamma_2$$ 上有 $$\vert z-a\vert<\vert w-a\vert$$，在内圈 $$\Gamma_1$$ 上则相反。下面两式依次用于外圈和内圈，

$$
\begin{aligned}
\frac1{w-z}&=\sum_{n\ge0}\frac{(z-a)^n}{(w-a)^{n+1}},\\
-\frac1{w-z}&=\sum_{n\ge0}\frac{(w-a)^n}{(z-a)^{n+1}}.
\end{aligned}
$$

若 $$z$$ 在两圈之间的闭子圆环内，两处公比的模都一致小于 $$1$$。逐项积分即得展开。由环域上的积分定理，系数积分不依赖所选半径。反过来，把任一这样的展开乘以 $$(z-a)^{-k-1}$$，沿圆周逐项积分，只有第 $$k$$ 项留下，故系数唯一。 $$\square$$

</blockquote>

### 同一函数的三个展开

<div class="example">

**例 8.2（先确定圆环，再展开分母）**

在原点附近考虑

$$
\begin{aligned}
&f(z)=\frac{-z^2+(4+2i)z-2i}{z(z+i)(z-2)}\\
&=\frac1z-\frac3{z+i}+\frac1{z-2}.
\end{aligned}
$$

三个极点到原点的距离分别为 $$0,1,2$$。过了半径 $$1$$ 或 $$2$$，要换一个方向作等比展开。

</div>

<div class="center">

![以原点为中心的三个收敛圆环。跨过一个极点所在的圆周，展开式随之改变。](fig/annuli.png)

**图 8.1**　以原点为中心的三个收敛圆环。跨过一个极点所在的圆周，展开式随之改变。

</div>

当 $$0<\vert z\vert<1$$ 时，后两项都展开成正则部，

$$
\begin{aligned}
&f(z)=\frac1z+3i\sum_{n\ge0}(iz)^n\\
&-\frac12\sum_{n\ge0}\left(\frac z2\right)^n.
\end{aligned}
$$

当 $$1<\vert z\vert<2$$ 时，第二项要提出 $$1/z$$，

$$
\begin{aligned}
&f(z)=\frac1z-\frac3z\sum_{n\ge0}\left(\frac{-i}z\right)^n\\
&-\frac12\sum_{n\ge0}\left(\frac z2\right)^n.
\end{aligned}
$$

当 $$\vert z\vert>2$$ 时，两项都要提出 $$1/z$$，

$$
\begin{aligned}
&f(z)=\frac1z-\frac3z\sum_{n\ge0}\left(\frac{-i}z\right)^n\\
&+\frac1z\sum_{n\ge0}\left(\frac2z\right)^n.
\end{aligned}
$$

三个式子中 $$z^{-1}$$ 的系数依次是 $$1,-2,-1$$。系数的唯一性是对给定的圆环说的。求原点的留数时，必须用第一个式子。

## 8.2 可去奇点、极点与本性奇点

### 从主部读出奇点

设 $$f$$ 在某个 $$B^\ast(a,R)$$ 内全纯，称 $$a$$ 为一个**孤立奇点**（允许可去）。以下所说的主部，均指这个去心圆盘内的 Laurent 展开的负幂部分。

<div class="proposition">

**命题 8.3（可去奇点）**

以下条件等价。$$f$$ 可全纯延拓到 $$a$$，$$f(z)$$ 在 $$a$$ 有有限极限，$$f$$ 在某个去心邻域内有界，$$f$$ 的主部为零。

</div>

<blockquote markdown="1">

**证明**　前两步由连续性和极限定义直接得到。设 $$\vert f\vert\le M$$，对 $$m\ge1$$ 取充分小的 $$\rho$$，由系数公式

$$
\begin{aligned}
&\vert c_{-m}\vert\le\frac1{2\pi}\cdot 2\pi\rho\cdot M\rho^{m-1}\\
&=M\rho^m\longrightarrow0.
\end{aligned}
$$

故主部为零。所余的幂级数在 $$a$$ 处给出全纯延拓，补入的值为 $$c_0$$。 $$\square$$

</blockquote>

<div class="proposition">

**命题 8.4（极点）**

若 $$f(z)=(z-a)^{-m}g(z)$$，其中 $$m\ge1$$，$$g$$ 在 $$a$$ 附近全纯且 $$g(a)\ne0$$，称 $$a$$ 为 $$m$$ 阶极点。等价地，$$1/f$$ 在 $$a$$ 可补成有 $$m$$ 阶零点的全纯函数，或主部恰以 $$c_{-m}(z-a)^{-m}$$ 为最低次非零项。$$a$$ 为极点又等价于 $$\vert f(z)\vert\to\infty$$。

</div>

<blockquote markdown="1">

**证明**　上述分解取倒数，或把 $$g$$ 展成 Taylor 级数，就得到前两个等价条件，也立即得到 $$\vert f\vert\to\infty$$。反过来，若 $$\vert f\vert\to\infty$$，则在充分小的去心邻域内 $$f$$ 无零点，$$1/f\to0$$。可去奇点定理把 $$1/f$$ 补成全纯函数，它在 $$a$$ 的零点有有限阶，再取倒数即可。 $$\square$$

</blockquote>

其余情形称为**本性奇点**。这时主部有无穷多项非零，且 $$f(z)$$ 在扩充复平面内也没有极限。比如 $$e^{1/z}$$ 在原点有本性奇点。沿正实轴趋于无穷，沿负实轴趋于零。仅有“级数有无穷多项”还不够，必须看负幂项。

### 在无穷远点换坐标

若 $$f$$ 在某个圆外全纯，规定它在 $$\infty$$ 的奇点类型为 $$f(1/\zeta)$$ 在 $$0$$ 的类型。整函数在 $$\infty$$ 处可去就有界，因而为常数。若 $$\infty$$ 是 $$m$$ 阶极点，则 $$f(z)=O(\vert z\vert^m)$$，由 Cauchy 估计它是 $$m$$ 次多项式。其余整函数在 $$\infty$$ 都有本性奇点，譬如 $$\sin z$$。

<div class="example">

**例 8.5（不能省去“孤立”）**

$$1/\sin(1/z)$$ 在 $$z=1/(k\pi)$$（$$k$$ 为非零整数）处有极点，这些点聚到 $$0$$。不存在一个它在其中全纯的完整去心圆盘，所以不能把原点直接套入上述三类。

</div>

## 8.3 本性奇点附近的值分布

### 稠密性

<div class="theorem">

**定理 8.6（Casorati–Weierstrass 定理）**

若 $$a$$ 是 $$f$$ 的本性奇点，则任意充分小的去心圆盘的像在 $$\mathbb C$$ 中稠密。非常值整函数的像也在 $$\mathbb C$$ 中稠密。

</div>

<blockquote markdown="1">

**证明**　若某个去心圆盘的像避开 $$B(w_0,\delta)$$，则 $$g=1/(f-w_0)$$ 在那里全纯，且 $$\vert g\vert\le1/\delta$$，所以 $$g$$ 可全纯延到 $$a$$。若 $$g(a)\ne0$$，则 $$f=w_0+1/g$$ 在 $$a$$ 可去。若 $$g(a)=0$$，则 $$f$$ 在 $$a$$ 有极点。两者都同本性奇点的假设矛盾。

对非常值整函数，若像避开一个圆盘，则同样的 $$g$$ 是有界整函数，由 Liouville 定理为常数，矛盾。 $$\square$$

</blockquote>

### 逼近一个值与取到这个值

Picard 小定理说，非常值整函数至多漏掉一个复数。Picard 大定理说，在一个孤立本性奇点的任意小去心邻域内，除至多一个例外值外，每个复数都被取到无穷多次。这里只记结论。上面的稠密性证明只排除了漏掉一整个圆盘的可能。

<div class="example">

**例 8.7（一个例外值和没有例外值）**

$$e^{1/z}$$ 漏掉 $$0$$。若 $$w\ne0$$，固定 $$\log w$$ 的一个值，令

$$
z_k=\frac1{\log w+2k\pi i}
$$

并略去分母为零的项，则 $$e^{1/z_k}=w$$ 且 $$z_k\to0$$。另一方面，对任意 $$w\in\mathbb C$$，方程 $$\sin z=w$$ 化为 $$\xi^2-2iw\xi-1=0$$，其中 $$\xi=e^{iz}$$。二次方程的根都不为零，取对数就给出无穷多个解。故 $$\sin(1/z)$$ 在原点附近没有例外值。

</div>

## 8.4 亚纯函数与 Mittag-Leffler 问题

### 球面上的亚纯函数

在区域内除孤立的极点外处处全纯的函数称为**亚纯函数**。在极点处赋值 $$\infty$$，便可把它看作到 Riemann 球面的全纯映射。全纯函数之商 $$g/f$$（$$f\not\equiv0$$）消去公共零点后就是亚纯函数。若分母的零点阶数比分子的高 $$m$$，则该点是 $$m$$ 阶极点。

<div class="theorem">

**定理 8.8（有理函数的刻画）**

在扩充复平面上亚纯的函数恰为有理函数。

</div>

<blockquote markdown="1">

**证明**　球面紧，极点又没有聚点，所以只有有限多个极点。设有限平面上各极点的主部为 $$L_1,\ldots,L_s$$。再将 $$f(1/\zeta)$$ 在 $$0$$ 的主部写成 $$\sum_{k=1}^m b_k\zeta^{-k}$$，令 $$P(z)=\sum_{k=1}^m b_kz^k$$。若无穷远点可去，则取 $$P=0$$。于是

$$
f(z)-\sum_{j=1}^s L_j(z)-P(z)
$$

补去有限点的奇点后是整函数，又在无穷远处有界，因而为常数。反过来，把有理函数在各有限点约分，在无穷远处换成倒数坐标即可。 $$\square$$

</blockquote>

例如 $$z^2+1/(z-1)$$，只减去有限极点的主部还剩 $$z^2$$。所以证明中无穷远处的多项式部分不能省掉。

<div class="corollary">

**推论 8.9（球面的自同构）**

Riemann 球面的双全纯自同构恰好是分式线性变换。

</div>

<blockquote markdown="1">

**证明**　设自同构为 $$T$$，后接一个分式线性变换把 $$T(\infty)$$ 送到 $$\infty$$，得 $$S$$。由单射性，$$S$$ 在有限平面上没有极点，故是多项式。又因 $$S$$ 在无穷远处也局部单叶，$$1/S(1/\zeta)$$ 在 $$0$$ 只能有一阶零点，所以 $$S$$ 的次数是 $$1$$。复合回去即得。 $$\square$$

</blockquote>

### 指定无穷多个主部

给定互异点 $$a_n$$，在 $$\mathbb C$$ 中无聚点，且每点指定一个有限主部

$$
L_n(z)=\sum_{j=1}^{m_n}\frac{b_{nj}}{(z-a_n)^j}.
$$

能否找到一个亚纯函数，仅在这些点有指定的主部？直接相加一般不收敛。譬如 $$a_n=n,L_n=1/(z-n)$$，在 $$z=0$$ 就得负的调和级数。

<div class="theorem">

**定理 8.10（Mittag-Leffler 定理的平面情形）**

这样的亚纯函数总存在，任意两个解之差是整函数。

</div>

<blockquote markdown="1">

**证明**　有限多个点时直接相加。无穷多个时 $$\vert a_n\vert\to\infty$$，先单独取出可能位于原点的那一项。对其余每个 $$n$$，$$L_n$$ 在 $$\vert z\vert<\vert a_n\vert$$ 内全纯，取它在零点的一个 Taylor 截断多项式 $$P_n$$，使

$$
\max_{\vert z\vert\le \vert a_n\vert/2}\vert L_n(z)-P_n(z)\vert<2^{-n}.
$$

于是 $$\sum_n(L_n-P_n)$$ 在避开所给点列的紧集上绝对且一致收敛，因为任一紧集在充分大的 $$n$$ 时都落入上述闭圆盘。在 $$a_j$$ 的小邻域单独拿出第 $$j$$ 项，其余各项的和全纯，所以主部正是 $$L_j$$。最后将原点的主部加回。两解相减，所有主部相消，故差可补为整函数。 $$\square$$

</blockquote>

对上面的 $$a_n=n$$，甚至只需减掉常数项。因为

$$
\frac1{z-n}+\frac1n=\frac{z}{n(z-n)},
$$

在 $$\vert z\vert\le R,n>2R$$ 上右边的模不超过 $$2R/n^2$$。原来发散的和式经此改写便给出了一个解。
