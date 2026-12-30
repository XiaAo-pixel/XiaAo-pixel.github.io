---
layout: note
kind: note
title: "第十一章　Gamma 函数与 Riemann zeta 函数"
course: complexanalysis
order: 11
date: 2026-12-30
---

## 11.1 Gamma 函数的延拓与反射公式

### Gamma 函数的定义与递推公式

设 $$s=\sigma+i\tau$$。对 $$t>0$$，约定 $$t^s=e^{s\ln t}$$，则 $$\vert t^s\vert=t^\sigma$$。定义 Gamma 函数为

$$
\Gamma(s)=\int_0^\infty e^{-t}t^{s-1}\,dt,\qquad \operatorname{Re} s>0.
$$

对 $$0<\varepsilon<1$$，截断积分 $$F_\varepsilon(s)=\int_\varepsilon^{1/\varepsilon}e^{-t}t^{s-1}\,dt$$ 定义了 $$s$$ 的整函数。在闭带 $$0<\delta\le\sigma\le M$$ 上有

$$
\begin{aligned}
&\vert\Gamma(s)-F_\varepsilon(s)\vert\\
&\le \frac{\varepsilon^\delta}{\delta}
     +\int_{1/\varepsilon}^\infty e^{-t}t^{M-1}\,dt\longrightarrow0.
\end{aligned}
$$

因此 $$F_\varepsilon$$ 在右半平面上内闭一致收敛于 $$\Gamma$$，故 $$\Gamma$$ 在此半平面上全纯。对 $$\Gamma(s+1)$$ 的积分作分部积分，由 $$e^{-t}t^s$$ 在 $$0$$ 与 $$+\infty$$ 处的极限均为零，得

$$
\Gamma(s+1)=s\Gamma(s),\qquad \Gamma(1)=1.
$$

特别地，对任意非负整数 $$n$$，有 $$\Gamma(n+1)=n!$$。

<div class="theorem">

**定理 11.1（Gamma 函数的亚纯延拓）**

$$\Gamma$$ 在整个复平面有亚纯延拓，仅在 $$s=0,-1,-2,\ldots$$ 有一阶极点，且

$$
\begin{gathered}
\operatorname{Res}(\Gamma,-n)=\frac{(-1)^n}{n!},\\
n=0,1,\ldots.
\end{gathered}
$$

</div>

<blockquote markdown="1">

**证明**　对正整数 $$m$$，在半平面 $$\operatorname{Re} s>-m$$ 上以商式

$$
\frac{\Gamma(s+m)}{s(s+1)\cdots(s+m-1)}
$$

定义 $$\Gamma$$ 的亚纯延拓。由递推公式，不同 $$m$$ 所给的延拓在公共定义域上一致。取 $$m=n+1$$，在 $$s=-n$$ 处，分子等于 $$\Gamma(1)=1$$，分母中除 $$s+n$$ 以外的因子之积为 $$(-1)^nn!$$。因此 $$-n$$ 为一阶极点，相应留数为 $$(-1)^n/n!$$。 $$\square$$

</blockquote>

### Euler 积分与反射公式

<div class="theorem">

**定理 11.2（Euler 反射公式）**

当 $$s\notin\mathbb Z$$ 时，

$$
\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s}.
$$

两边作为亚纯函数恒等。

</div>

<blockquote markdown="1">

**证明**　设 $$0<\sigma<1$$。在 $$\Gamma(s)$$ 与 $$\Gamma(1-s)$$ 的乘积积分中分别以 $$t,u$$ 为积分变量。令 $$u=tv$$，由绝对收敛性可交换积分次序，得

$$
\begin{aligned}
&\Gamma(s)\Gamma(1-s)
\\
&=\int_0^\infty\int_0^\infty e^{-t(1+v)}v^{-s}\,dt\,dv\\
&=\int_0^\infty \frac{v^{-s}}{1+v}\,dv
\\
&=\int_0^\infty\frac{x^{s-1}}{1+x}\,dx=:I(s).
\end{aligned}
$$

最后一式由换元 $$v=1/x$$ 得到。在割平面 $$\mathbb C\setminus[0,\infty)$$ 上取 $$0<\arg z<2\pi$$。对函数 $$z^{s-1}/(1+z)$$ 沿图中钥匙孔形围道积分。割线上岸的方向由 $$\varepsilon$$ 至 $$R$$，下岸的方向由 $$R$$ 至 $$\varepsilon$$，下岸与上岸的函数值之比为 $$e^{2\pi i(s-1)}$$。内、外圆弧积分分别为 $$O(\varepsilon^\sigma)$$ 与 $$O(R^{\sigma-1})$$，均趋于零。围道内唯一的极点为 $$-1$$，留数为 $$e^{i\pi(s-1)}$$。由留数定理得

$$
(1-e^{2\pi i s})I(s)=2\pi i e^{i\pi(s-1)}.
$$

代入恒等式 $$1-e^{2\pi i s}=-2ie^{i\pi s}\sin\pi s$$ 即得所求公式。由亚纯函数的恒等定理，公式在整个复平面上成立。 $$\square$$

</blockquote>

<div class="center">

![Euler 反射公式证明中的钥匙孔形围道](fig/keyhole.png)

**图 11.1**　Euler 反射公式证明中的钥匙孔形围道

</div>

取 $$s=1/2$$，由 $$\Gamma(1/2)>0$$ 得 $$\Gamma(1/2)=\sqrt\pi$$，从而 $$\Gamma(3/2)=\sqrt\pi/2$$。由反射公式知 $$\Gamma$$ 在非整数点无零点。又 $$\Gamma(n+1)=n!$$（$$n\ge0$$），故 $$1/\Gamma$$ 为整函数，零点恰为全体非正整数，且均为单零点。

## 11.2 theta 变换与 zeta 函数的积分表示

### 高斯函数的周期化

对 $$t>0$$，令

$$
\begin{gathered}
\vartheta(t)=\sum_{n\in\mathbb Z}e^{-\pi n^2t},\\
\psi(t)=\frac{\vartheta(t)-1}{2}=\sum_{n=1}^\infty e^{-\pi n^2t}.
\end{gathered}
$$

<div class="lemma">

**引理 11.3（theta 变换公式）**

对每个 $$t>0$$，

$$
\vartheta(t)=t^{-1/2}\vartheta(1/t).
$$

</div>

<blockquote markdown="1">

**证明**　固定 $$t>0$$，定义周期为 $$1$$ 的函数 $$P_t(x)=\sum_{n\in\mathbb Z}e^{-\pi t(x+n)^2}$$。在 $$[0,1]$$ 上，此级数及其各阶导数级数均一致收敛。对 Fourier 系数逐项积分并作平移变换，得

$$
\widehat P_t(k)=\int_{\mathbb R}e^{-\pi t x^2}e^{-2\pi ikx}\,dx.
$$

对任意 $$y\in\mathbb R$$，记高斯函数的 Fourier 变换为

$$
G(y)=\int_{\mathbb R} e^{-\pi t x^2}e^{-2\pi ixy}\,dx.
$$

对 $$y$$ 求导，并利用 $$(e^{-\pi tx^2})'=-2\pi txe^{-\pi tx^2}$$ 对 $$x$$ 分部积分，得 $$G'(y)=-2\pi yG(y)/t$$。由 $$\Gamma(1/2)=\sqrt\pi$$ 及换元 $$v=\pi tx^2$$ 得 $$G(0)=t^{-1/2}$$，故 $$G(y)=t^{-1/2}e^{-\pi y^2/t}$$。由于 $$P_t$$ 为光滑周期函数，其 Fourier 级数收敛于 $$P_t$$。在 $$x=0$$ 处有 $$P_t(0)=\sum_{k\in\mathbb Z}G(k)$$，即得变换公式。 $$\square$$

</blockquote>

当 $$t\ge1$$ 时，由 $$n^2\ge n$$（$$n\ge1$$）得 $$\psi(t)\le e^{-\pi t}/(1-e^{-\pi t})$$。当 $$t\downarrow0$$ 时，由变换公式得 $$\vartheta(t)=O(t^{-1/2})$$。

### Riemann zeta 函数的 Mellin 积分表示

在半平面 $$\operatorname{Re} s>1$$ 上定义 Riemann zeta 函数

$$
\zeta(s)=\sum_{n=1}^\infty n^{-s}.
$$

任取 $$\delta>0$$，在 $$\sigma\ge1+\delta$$ 上 $$\vert n^{-s}\vert\le n^{-1-\delta}$$，故级数内闭一致收敛，和函数全纯。对每个正整数 $$n$$，令 $$v=\pi n^2t$$，得到

$$
\int_0^\infty t^{s/2-1}e^{-\pi n^2t}\,dt
=\pi^{-s/2}\Gamma(s/2)n^{-s}.
$$

以 $$\sigma$$ 代替 $$s$$，由 $$\sum n^{-\sigma}<\infty$$ 知各被积函数的绝对值的积分之和有限。故可交换求和与积分的次序，得

$$
\begin{aligned}
&\Lambda(s):=\pi^{-s/2}\Gamma(s/2)\zeta(s)\\
&=\int_0^\infty t^{s/2-1}\psi(t)\,dt.
\end{aligned}
$$

定义 $$\xi(s)=\tfrac12 s(s-1)\Lambda(s)$$。

## 11.3 函数方程、Euler 乘积与零点

### 亚纯延拓与函数方程

由 $$\vartheta$$ 的变换公式，

$$
\psi(t)=t^{-1/2}\psi(1/t)+\tfrac12(t^{-1/2}-1).
$$

将 $$\Lambda$$ 的积分分解为 $$(0,1)$$ 与 $$(1,\infty)$$ 上的积分。在前一积分中代入上式，对含 $$\psi(1/t)$$ 的项作换元 $$u=1/t$$，得

$$
\begin{aligned}
\Lambda(s)&=\frac1{s-1}-\frac1s\\
&\quad+\int_1^\infty
\left(t^{s/2-1}+t^{(1-s)/2-1}\right)\psi(t)\,dt.
\end{aligned}
$$

由于 $$\psi(t)$$ 在无穷远处指数衰减，右端积分关于 $$s$$ 在任意紧集上一致收敛，故为整函数。有理项在 $$s=0,1$$ 处分别有留数 $$-1,1$$，因而 $$\Lambda$$ 为亚纯函数，$$\xi$$ 为整函数。上式右端在变换 $$s\mapsto1-s$$ 下保持不变，故

$$
\Lambda(s)=\Lambda(1-s),\qquad \xi(s)=\xi(1-s).
$$

<div class="proposition">

**命题 11.4（Riemann zeta 函数的延拓）**

$$\zeta$$ 可亚纯延拓至整个复平面。其唯一极点为 $$s=1$$，阶数为一，留数为 $$1$$。并且 $$\zeta(0)=-1/2$$。

</div>

<blockquote markdown="1">

**证明**　由定义，$$\zeta(s)=\pi^{s/2}\Lambda(s)/\Gamma(s/2)$$。在 $$s=1$$ 处，$$\pi^{1/2}/\Gamma(1/2)=1$$，故留数为 $$1$$。当 $$s\to0$$ 时，$$1/\Gamma(s/2)=s/2+O(s^2)$$，$$\Lambda(s)=-1/s+O(1)$$，故 $$\zeta(s)=-1/2+O(s)$$。其余各点的全纯性由 $$1/\Gamma$$ 为整函数得到。 $$\square$$

</blockquote>

### Euler 乘积的收敛性

<div class="theorem">

**定理 11.5（Euler 乘积公式）**

在 $$\sigma>1$$ 上有

$$
\zeta(s)=\prod_{p\ \text{为素数}}(1-p^{-s})^{-1}\ne0.
$$

</div>

<blockquote markdown="1">

**证明**　取所有素数 $$p\le X$$ 对应的有限乘积，将各因子展成绝对收敛的几何级数。由算术基本定理，所得级数的通项为 $$n^{-s}$$，其中 $$n$$ 遍历素因子均不超过 $$X$$ 的正整数，每个整数恰出现一次。不属于此集合的正整数均大于 $$X$$。由三角不等式得

$$
\begin{aligned}
&\left\vert\zeta(s)-\prod_{p\le X}(1-p^{-s})^{-1}\right\vert\\
&\le\sum_{n>X}n^{-\sigma}\longrightarrow0.
\end{aligned}
$$

又由估计

$$
\begin{aligned}
&\sum_p\sum_{k\ge1}\frac{\vert p^{-ks}\vert}{k}\\
&\le \frac1{1-2^{-\sigma}}\sum_{n\ge2}n^{-\sigma}<\infty
\end{aligned}
$$

知对数级数绝对收敛。故上述乘积等于 $$\exp(\sum_p\sum_{k\ge1}p^{-ks}/k)$$，从而非零。 $$\square$$

</blockquote>

### 平凡零点与临界带

由函数方程

$$
\zeta(s)=\pi^{s-1/2}
\frac{\Gamma((1-s)/2)}{\Gamma(s/2)}\,\zeta(1-s).
$$

当 $$\operatorname{Re} s<0$$ 时，$$\operatorname{Re}(1-s)>1$$。由 Euler 乘积公式，$$\zeta(1-s)\ne0$$，且 $$\Gamma((1-s)/2)$$ 有限且非零。因此此半平面内 $$\zeta$$ 的零点恰为 $$1/\Gamma(s/2)$$ 的零点 $$-2,-4,-6,\ldots$$，均为单零点，称为**平凡零点**。

<div class="proposition">

**命题 11.6（临界带边界上的非零性）**

$$\zeta(s)$$ 在 $$\operatorname{Re} s=1$$ 及 $$\operatorname{Re} s=0$$ 上均无零点。

</div>

<blockquote markdown="1">

**证明**　取 $$\sigma>1$$。对 Euler 乘积的对数级数取实部，得

$$
\log\vert\zeta(\sigma+it)\vert=\sum_p\sum_{k\ge1}
\frac{\cos(kt\log p)}{kp^{k\sigma}}.
$$

由恒等式

$$
\begin{aligned}
&3+4\cos x+\cos2x\\
&=2(1+\cos x)^2\ge0,
\end{aligned}
$$

取 $$x=kt\log p$$，将上式分别乘以 $$1/(kp^{k\sigma})$$ 并对 $$p,k$$ 求和，得

$$
\begin{aligned}
&3\log\zeta(\sigma)+4\log\vert\zeta(\sigma+it)\vert\\
&+\log\vert\zeta(\sigma+2it)\vert\ge0.
\end{aligned}
$$

两端取指数，得

$$
\zeta(\sigma)^3\vert\zeta(\sigma+it)\vert^4\vert\zeta(\sigma+2it)\vert\ge1.
$$

若 $$t\ne0$$ 且 $$\zeta(1+it)=0$$，当 $$\sigma\downarrow1$$ 时，左端三因子分别为 $$O((\sigma-1)^{-3})$$、$$O((\sigma-1)^4)$$、$$O(1)$$，故乘积趋于零，矛盾。又 $$s=1$$ 为极点，故 $$\operatorname{Re} s=1$$ 上无零点。由函数方程及 $$\zeta(0)=-1/2$$ 知 $$\operatorname{Re} s=0$$ 上亦无零点。 $$\square$$

</blockquote>

因此 $$\zeta$$ 的非平凡零点均位于临界带 $$0<\operatorname{Re} s<1$$ 内。由函数方程及 $$\zeta(\bar s)=\overline{\zeta(s)}$$ 可知，非平凡零点集关于实轴及直线 $$\operatorname{Re} s=1/2$$ 对称。**Riemann 猜想**断言，所有非平凡零点均位于直线 $$\operatorname{Re} s=1/2$$ 上。
