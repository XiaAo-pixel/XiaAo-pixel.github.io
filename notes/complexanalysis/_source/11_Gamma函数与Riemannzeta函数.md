---
layout: note
kind: note
title: "第十一章　Gamma 函数与 Riemann zeta 函数"
course: complexanalysis
order: 11
date: 2026-12-30
---

## 11.1 Gamma 函数的延拓与反射公式

### 积分何时给出全纯函数

对实数 $$t>0$$，约定 $$t^s=e^{s\ln t}$$，其中 $$\ln t$$ 为实对数。记 $$s=\sigma+i\tau$$，于是 $$\vert t^s\vert=t^\sigma$$。定义

$$
\Gamma(s)=\int_0^\infty e^{-t}t^{s-1}\,dt,\qquad \operatorname{Re} s>0.
$$

在闭带 $$0<\delta\le\sigma\le M$$ 上，截断积分 $$F_\varepsilon(s)=\int_\varepsilon^{1/\varepsilon}e^{-t}t^{s-1}\,dt$$ 是整函数，且当 $$0<\varepsilon<1$$ 时

$$
\begin{aligned}
&\vert\Gamma(s)-F_\varepsilon(s)\vert\\
&\le \frac{\varepsilon^\delta}{\delta}
     +\int_{1/\varepsilon}^\infty e^{-t}t^{M-1}\,dt\longrightarrow0.
\end{aligned}
$$

由内闭一致收敛，$$\Gamma$$ 在右半平面全纯。再作一次分部积分，零点和无穷远处的边界项都消失，得到

$$
\Gamma(s+1)=s\Gamma(s),\qquad \Gamma(1)=1.
$$

所以 $$\Gamma(n+1)=n!$$，参数差了一个单位。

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

**证明**　在 $$\operatorname{Re} s>-m$$ 上用

$$
\frac{\Gamma(s+m)}{s(s+1)\cdots(s+m-1)}
$$

作定义。递推式保证不同 $$m$$ 给出的函数在重叠处相合。考察 $$s=-n$$ 时取 $$m=n+1$$，分子为 $$\Gamma(1)=1$$，分母除去 $$s+n$$ 后的值为 $$(-1)^nn!$$，故极点都是一阶的，留数如上。 $$\square$$

</blockquote>

### 割线两岸相差的因子

<div class="theorem">

**定理 11.2（Euler 反射公式）**

当 $$s\notin\mathbb Z$$ 时，

$$
\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s}.
$$

两边作为亚纯函数恒等。

</div>

<blockquote markdown="1">

**证明**　先取 $$0<\sigma<1$$。将两个积分相乘，在第二个变量中令 $$u=tv$$，利用绝对收敛交换积分，得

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

最后一步用 $$v=1/x$$。取 $$0<\arg z<2\pi$$，在沿正实轴割开的圆环上对 $$z^{s-1}/(1+z)$$ 作钥匙孔积分。上岸从小到大，下岸从大到小，下岸多出因子 $$e^{2\pi i(s-1)}$$。两圆弧积分分别为 $$O(\varepsilon^\sigma)$$ 与 $$O(R^{\sigma-1})$$，都趋于零。内部只有 $$-1$$ 一个极点，留数为 $$e^{i\pi(s-1)}$$，所以

$$
(1-e^{2\pi i s})I(s)=2\pi i e^{i\pi(s-1)}.
$$

用 $$1-e^{2\pi i s}=-2ie^{i\pi s}\sin\pi s$$ 化简，即得公式。再由恒等定理延拓。 $$\square$$

</blockquote>

<div class="center">

![沿正实轴割开的积分路径。上岸向外，下岸向内，负实轴上的极点在围道内。](fig/keyhole.png)

**图 11.1**　沿正实轴割开的积分路径。上岸向外，下岸向内，负实轴上的极点在围道内。

</div>

取 $$s=1/2$$，因积分为正，得 $$\Gamma(1/2)=\sqrt\pi$$，从而 $$\Gamma(3/2)=\sqrt\pi/2$$。反射公式还表明 $$\Gamma$$ 在非整数点没有零点，正整数处的值是阶乘，故 $$1/\Gamma$$ 为整函数，零点恰为非正整数，且都是单零点。

## 11.2 theta 变换与 zeta 函数的积分表示

### 一个高斯函数的周期化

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

**证明**　固定 $$t>0$$，把高斯函数平移后相加，得周期为 $$1$$ 的函数 $$P_t(x)=\sum_{n\in\mathbb Z}e^{-\pi t(x+n)^2}$$。在 $$[0,1]$$ 上级数和各阶导数级数都一致收敛，故可逐项求 Fourier 系数，

$$
\widehat P_t(k)=\int_{\mathbb R}e^{-\pi t x^2}e^{-2\pi ikx}\,dx.
$$

把右边的 $$k$$ 改成实变量 $$y$$，所得积分记作 $$G(y)$$。对 $$y$$ 求导，再对 $$x$$ 分部积分，得 $$G'(y)=-2\pi yG(y)/t$$。由 $$\Gamma(1/2)=\sqrt\pi$$ 换元知 $$G(0)=t^{-1/2}$$，所以 $$G(y)=t^{-1/2}e^{-\pi y^2/t}$$。光滑周期函数的 Fourier 级数收敛到原函数，在 $$x=0$$ 处代入即得所求。 $$\square$$

</blockquote>

当 $$t\ge1$$，用 $$n^2\ge n$$ 求几何和，有 $$\psi(t)\le e^{-\pi t}/(1-e^{-\pi t})$$。当 $$t\downarrow0$$，由变换公式知 $$\vartheta(t)=O(t^{-1/2})$$。这两端的估计决定了下面积分的初始收敛范围。

### 把级数改写成积分

在 $$\operatorname{Re} s>1$$ 定义

$$
\zeta(s)=\sum_{n=1}^\infty n^{-s}.
$$

任取 $$\delta>0$$，在 $$\sigma\ge1+\delta$$ 上 $$\vert n^{-s}\vert\le n^{-1-\delta}$$，故级数内闭一致收敛，和函数全纯。对每个正整数 $$n$$，令 $$v=\pi n^2t$$，得到

$$
\int_0^\infty t^{s/2-1}e^{-\pi n^2t}\,dt
=\pi^{-s/2}\Gamma(s/2)n^{-s}.
$$

取绝对值后的积分之和由将 $$s$$ 换成 $$\sigma$$ 的同一公式控制。因此可以对 $$n$$ 求和，得到

$$
\begin{aligned}
&\Lambda(s):=\pi^{-s/2}\Gamma(s/2)\zeta(s)\\
&=\int_0^\infty t^{s/2-1}\psi(t)\,dt.
\end{aligned}
$$

这里把含有两个极点的函数记为 $$\Lambda$$，另记 $$\xi(s)=\tfrac12s(s-1)\Lambda(s)$$，以区别通常所用的整函数 $$\xi$$。

## 11.3 函数方程、Euler 乘积与零点

### 把积分在一处分成两段

由 $$\vartheta$$ 的变换公式，

$$
\psi(t)=t^{-1/2}\psi(1/t)+\tfrac12(t^{-1/2}-1).
$$

把 $$\Lambda$$ 的积分在 $$t=1$$ 分开，在 $$(0,1)$$ 上代入此式。第一项令 $$u=1/t$$，其余两项直接积分，得

$$
\begin{aligned}
\Lambda(s)&=\frac1{s-1}-\frac1s\\
&\quad+\int_1^\infty
\left(t^{s/2-1}+t^{(1-s)/2-1}\right)\psi(t)\,dt.
\end{aligned}
$$

由于 $$\psi(t)$$ 指数衰减，右边的积分对任意紧集上的 $$s$$ 都一致收敛，给出整函数。有理项在 $$s=0,1$$ 处分别有留数 $$-1,1$$。整个式子在 $$s$$ 与 $$1-s$$ 对换下不变，故

$$
\Lambda(s)=\Lambda(1-s),\qquad \xi(s)=\xi(1-s).
$$

<div class="proposition">

**命题 11.4（Riemann zeta 函数的延拓）**

$$\zeta$$ 可亚纯延拓到整个复平面。唯一极点为 $$s=1$$，它是一阶极点，留数为 $$1$$。另有 $$\zeta(0)=-1/2$$。

</div>

<blockquote markdown="1">

**证明**　写 $$\zeta(s)=\pi^{s/2}\Lambda(s)/\Gamma(s/2)$$。在 $$1$$ 处，$$\pi^{1/2}/\Gamma(1/2)=1$$。在 $$0$$ 处，$$1/\Gamma(s/2)=s/2+O(s^2)$$，乘以 $$\Lambda(s)=-1/s+O(1)$$ 后，零点抵消极点，所得常数项正是 $$-1/2$$。其余各点无极点。 $$\square$$

</blockquote>

### 复数项的 Euler 乘积

<div class="theorem">

**定理 11.5（Euler 乘积公式）**

在 $$\sigma>1$$ 上有

$$
\zeta(s)=\prod_{p\ \text{为素数}}(1-p^{-s})^{-1}\ne0.
$$

</div>

<blockquote markdown="1">

**证明**　先只乘 $$p\le X$$ 的因子，分别展成绝对收敛的几何级数。由正整数的唯一分解，乘开后每个素因子都不超过 $$X$$ 的整数恰出现一次。漏掉的整数一定大于 $$X$$，所以

$$
\begin{aligned}
&\left\vert\zeta(s)-\prod_{p\le X}(1-p^{-s})^{-1}\right\vert\\
&\le\sum_{n>X}n^{-\sigma}\longrightarrow0.
\end{aligned}
$$

这里估计的是差的模。因各因子为复数，不能把两个部分和直接比较大小。

还须排除无穷乘积趋于零。由

$$
\begin{aligned}
&\sum_p\sum_{k\ge1}\frac{\vert p^{-ks}\vert}{k}\\
&\le \frac1{1-2^{-\sigma}}\sum_{n\ge2}n^{-\sigma}<\infty
\end{aligned}
$$

知乘积等于 $$\exp(\sum_p\sum_{k\ge1}p^{-ks}/k)$$，因而非零。 $$\square$$

</blockquote>

### 平凡零点与临界带

由函数方程

$$
\zeta(s)=\pi^{s-1/2}
\frac{\Gamma((1-s)/2)}{\Gamma(s/2)}\,\zeta(1-s).
$$

当 $$\operatorname{Re} s<0$$，有 $$\operatorname{Re}(1-s)>1$$，右边除了 $$1/\Gamma(s/2)$$ 以外各因子均非零且有限。因此左半平面的零点恰为 $$-2,-4,-6,\ldots$$，均是单零点，称为平凡零点。

<div class="proposition">

**命题 11.6（临界带两条边界上没有零点）**

$$\zeta(s)$$ 在 $$\operatorname{Re} s=1$$ 及 $$\operatorname{Re} s=0$$ 上均无零点。

</div>

<blockquote markdown="1">

**证明**　取 $$\sigma>1$$。从 Euler 乘积的对数取实部，有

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

分别在上述级数中用 $$0,t,2t$$ 代替 $$t$$，按 $$3,4,1$$ 加权。取 $$x=kt\log p$$ 可知和式非负。两边取指数，得

$$
\zeta(\sigma)^3\vert\zeta(\sigma+it)\vert^4\vert\zeta(\sigma+2it)\vert\ge1.
$$

若 $$t\ne0$$ 且 $$\zeta(1+it)=0$$，当 $$\sigma\downarrow1$$，三项分别为 $$O((\sigma-1)^{-3})$$、$$O((\sigma-1)^4)$$、$$O(1)$$，乘积趋于零，矛盾。$$s=1$$ 是极点。再用函数方程可排除 $$\operatorname{Re} s=0$$ 上除原点以外的各点，而 $$\zeta(0)=-1/2$$。 $$\square$$

</blockquote>

因此非平凡零点都在 $$0<\operatorname{Re} s<1$$ 内。Riemann 猜想断言它们全在直线 $$\operatorname{Re} s=1/2$$ 上。函数方程给出的只是关于中线的对称性（还用到 $$\zeta(\bar s)=\overline{\zeta(s)}$$），对称的两点未必重合。
