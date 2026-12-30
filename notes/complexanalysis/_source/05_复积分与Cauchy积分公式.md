---
layout: note
kind: note
title: "第五章　复积分与 Cauchy 积分公式"
course: complexanalysis
order: 5
date: 2026-12-30
---

## 5.1 曲线积分与 Cauchy–Goursat 定理

### 从积分和到参数式

设 $$\gamma:[a,b]\to\mathbb C$$ 分段光滑，$$f$$ 在曲线上连续。取分割 $$a=t_0<\cdots<t_n=b$$，$$\tau_j\in[t_{j-1},t_j]$$，当分割的最大步长趋于零时，

$$
\begin{aligned}
&\int_\gamma f(z)\,dz
\\
&=\lim\sum_{j=1}^n f(\gamma(\tau_j))\big(\gamma(t_j)-\gamma(t_{j-1})\big)\\
&=\int_a^b f(\gamma(t))\gamma'(t)\,dt.
\end{aligned}
$$

最后一个等式是把每个增量写成 $$\gamma'$$ 的积分，再用 $$f\circ\gamma$$ 的一致连续性。若曲线仅可求长，仍可用第一行的和式定义积分，或改用弧长参数。写 $$f=u+iv,z=x+iy$$，逐项相乘可得

$$
\begin{aligned}
&\int_\gamma f\,dz=\int_\gamma(u\,dx-v\,dy)\\
&+i\int_\gamma(v\,dx+u\,dy).
\end{aligned}
$$

保向换参数不改变积分，反向则变号。由三角不等式还有常用的估计

$$
\left\vert\int_\gamma f\,dz\right\vert\le\int_\gamma \vert f\vert\,\vert dz\vert
\le\max_\gamma \vert f\vert\cdot\ell(\gamma),
$$

其中 $$\ell(\gamma)$$ 是弧长。若 $$F'=f$$，则 $$\int_\gamma f\,dz=F(\gamma(b))-F(\gamma(a))$$，这由链式法则即得。

<div class="example">

**例 5.1（沿圆周积分）**

令 $$z=a+re^{it}$$，$$0\le t\le2\pi$$。对整数 $$m$$，

$$
\begin{aligned}
&\int_{\vert z-a\vert=r}(z-a)^m\,dz\\
&=ir^{m+1}\int_0^{2\pi}e^{i(m+1)t}\,dt\\
&=\begin{cases}2\pi i,&m=-1,\\0,&m\ne-1.\end{cases}
\end{aligned}
$$

特别地，$$1/z$$ 在去心平面上全纯，却没有全局原函数。对任意不经过 $$a$$ 的闭路，沿路连续取对数，分段用原函数公式相加，得到 $$\int_\gamma dz/(z-a)=2\pi i\operatorname{Ind}(\gamma,a)$$。

</div>

### 三角形的四等分

若 $$u,v$$ 已有连续一阶偏导数，在有分段光滑正向边界的有界区域 $$\Omega\Subset D$$ 上，Green 公式给出

$$
\begin{aligned}
&\int_{\partial\Omega} f\,dz\\
&=\iint_\Omega\big[-(v_x+u_y)+i(u_x-v_y)\big]\,dx\,dy\\
&=2i\iint_\Omega f_{\bar z}\,dx\,dy.
\end{aligned}
$$

当 $$f$$ 全纯时右边为零。但若只从复可微出发，还没有理由预先假定 $$f'$$ 连续。Goursat 的证明避开了这一点。

<div class="theorem">

**定理 5.2（Goursat 引理）**

设闭三角形 $$T$$ 连同内部包含在 $$D$$ 内，$$f\in H(D)$$，则 $$\int_{\partial T}f(z)\,dz=0$$。

</div>

<blockquote markdown="1">

**证明**　记 $$I(T)=\int_{\partial T}f\,dz$$。连接三边中点，四个小三角形的正向边界积分之和为 $$I(T)$$，因为公共边走了两遍且方向相反。至少有一个小三角形 $$T_1$$ 满足 $$\vert I(T_1)\vert\ge \vert I(T)\vert/4$$。反复作下去，得套叠的闭三角形 $$T_n$$，其直径和周长分别是原来的 $$2^{-n}$$ 倍，且 $$\vert I(T)\vert\le4^n\vert I(T_n)\vert$$。

设公共点为 $$p$$。由 $$f$$ 在 $$p$$ 处可微，

$$
\begin{aligned}
&f(z)=f(p)+f'(p)(z-p)\\
&+(z-p)\varepsilon(z),
\end{aligned}
$$

其中 $$\varepsilon(z)\to0$$。前两项有原函数，对积分没有贡献。若原直径、周长分别为 $$d,L$$，则

$$
\vert I(T)\vert\le4^n\frac d{2^n}\frac L{2^n}\sup_{T_n}\vert\varepsilon\vert
\longrightarrow0.
$$

两次缩小恰好抵消了每步选取子三角形时的因子 $$4$$。 $$\square$$

</blockquote>

<div class="center">

![连接三边中点。每次只保留边界积分模最大的一个小三角形。](fig/goursat.png)

**图 5.1**　连接三边中点。每次只保留边界积分模最大的一个小三角形。

</div>

### 原函数与闭路积分

在圆盘内固定 $$a$$，沿直线段定义 $$F(z)=\int_{[a,z]}f(w)\,dw$$。三角形 $$a,z,z+h$$ 的边界积分为零，所以

$$
\begin{aligned}
&\frac{F(z+h)-F(z)}h-f(z)\\
&=\int_0^1\big(f(z+th)-f(z)\big)\,dt\longrightarrow0.
\end{aligned}
$$

因此全纯函数在小圆盘上一定有原函数。

<div class="theorem">

**定理 5.3（Cauchy 积分定理）**

若 $$f\in H(D)$$，则在 $$D$$ 内端点固定同伦的两条道路积分相等。特别地，单连通区域内全纯函数沿任意闭路的积分都是零，且有全局原函数。

</div>

<blockquote markdown="1">

**证明**　用有原函数的圆盘覆盖同伦的像。把参数正方形分得充分细，使每一小格的像落在某一个圆盘内。对每条格边，用这个原函数在两个端点的差作为增量。相邻两圆盘的交集是凸的，两个原函数在交集上之差为常数，故公共边的增量与选用哪个圆盘无关。每格四边增量之和为零，求和后内部抵消，外侧两条固定端点的边增量为零，其余两边给出两条道路的积分之差。即使同伦中间的道路不可求长，这个论证仍然成立。单连通时积分只依赖端点，固定起点即得原函数。 $$\square$$

</blockquote>

## 5.2 Cauchy 积分公式与高阶导数

### 在被积函数的奇点附近挖去小圆

设 $$f$$ 在圆盘 $$B$$ 上全纯，$$z\in B$$。取 $$B$$ 内围住 $$z$$ 的逆时针圆周 $$\Gamma$$。函数 $$w\mapsto f(w)/(w-z)$$ 在去掉 $$z$$ 后全纯。将 $$\Gamma$$ 连续缩成 $$\vert w-z\vert=\rho$$，变形中不经过 $$z$$，由积分定理的同伦形式（闭路的两条侧边相消）得

$$
\begin{aligned}
&\int_\Gamma\frac{f(w)}{w-z}\,dw\\
&=2\pi i f(z)+\int_{\vert w-z\vert=\rho}\frac{f(w)-f(z)}{w-z}\,dw.
\end{aligned}
$$

最后一项的模不超过 $$2\pi\max_{\vert w-z\vert=\rho}\vert f(w)-f(z)\vert$$，由连续性趋于零。于是只要知道圆周上的值，就能求出圆内各点的函数值。

<div class="theorem">

**定理 5.4（Cauchy 积分公式）**

若 $$\overline{B(a,r)}\subset D$$，$$f\in H(D)$$，则对 $$\vert z-a\vert<r$$ 及 $$n=0,1,2,\ldots$$，

$$
f^{(n)}(z)=\frac{n!}{2\pi i}\int_{\vert w-a\vert=r}\frac{f(w)}{(w-z)^{n+1}}dw.
$$

特别地，$$f$$ 的各阶导数都存在且全纯。

</div>

<blockquote markdown="1">

**证明**　$$n=0$$ 的情形已经证过。若 $$z$$ 离圆周的距离为 $$d>0$$，取 $$\vert h\vert<d/2$$，则

$$
\begin{aligned}
&\frac1h\left(\frac1{w-z-h}-\frac1{w-z}\right)\\
&=\frac1{(w-z-h)(w-z)}
\end{aligned}
$$

在圆周上一致趋于 $$1/(w-z)^2$$，误差至多 $$2\vert h\vert/d^3$$。因此可以把求导移入积分号。高次幂的差商用同样的分母下界逐次求导，每次带出一个正整数，乘起来就是 $$n!$$。 $$\square$$

</blockquote>

现在 $$f$$ 已知光滑，可回到 Green 公式。若 $$\Omega\Subset D$$ 的边界由有限条分段光滑简单闭曲线组成，按正向取向，就有 $$\int_{\partial\Omega}f\,dw=0$$。挖去 $$z$$ 附近的小圆盘，用同一论证，导数公式中的圆周也可换成 $$\partial\Omega$$。内边界的符号要按[第 1 章](/complexanalysis/ch01-02.html)的约定取。对于圆盘，若只知 $$f$$ 在内部全纯、在闭圆盘连续，把半径从内部趋近给定半径即可。

<div class="example">

**例 5.5（不要把积分核的次数当作求导次数）**

对逆时针圆 $$\vert w\vert=2$$，

$$
\begin{aligned}
&\int_{\vert w\vert=2}\frac{e^w}{(w-1)^3}\,dw\\
&=\frac{2\pi i}{2!}(e^w)''\big\vert_{w=1}=\pi i e.
\end{aligned}
$$

若圆改为 $$\vert w\vert=1/2$$，被积函数在闭圆盘附近全纯，积分为零。

</div>

### Cauchy 型积分的边界值

给定连续的边界函数 $$\varphi$$，定义

$$
F(z)=\frac1{2\pi i}\int_{\partial\Omega}\frac{\varphi(w)}{w-z}\,dw,
\qquad z\notin\partial\Omega.
$$

上面的求导论证仍成立，故 $$F$$ 在边界以外的每个连通分支上全纯。这个结论并不保证从内部趋向边界时会得到原来的 $$\varphi$$。

在单位圆上取 $$\varphi(w)=\bar w=1/w$$。若 $$0<\vert z\vert<1$$，由

$$
\frac1{w(w-z)}=\frac1z\left(\frac1{w-z}-\frac1w\right)
$$

可知 $$F(z)=0$$，在 $$z=0$$ 也为零。这里 $$F$$ 能连续延到闭圆盘，延拓的边界值却处处不同于 $$\varphi$$。若真有一个连续到边界的全纯函数取这组边值，则 $$\int_{\vert w\vert=1}\varphi(w)\,dw$$ 应为零，实际却是 $$2\pi i$$。

## 5.3 Morera 定理与内闭一致收敛

### 由积分判别全纯性

<div class="theorem">

**定理 5.6（Morera 定理）**

若 $$f\in C(D)$$，对每个连同内部含在 $$D$$ 内的闭三角形 $$T$$ 都有 $$\int_{\partial T}f(z)\,dz=0$$，则 $$f\in H(D)$$。

</div>

<blockquote markdown="1">

**证明**　若 $$f\in C^1$$，由 Green 公式，$$f_{\bar z}$$ 在每个小三角形上的面积积分为零，除以面积再缩到一点便知 $$f_{\bar z}=0$$。一般情形，在每个小圆盘内沿线段定义 $$F$$。[第 5.1 节](/complexanalysis/ch05-01.html)中证明 $$F'=f$$ 只用到了三角形积分为零及 $$f$$ 连续，故在这里仍成立。由 Cauchy 积分公式，$$F$$ 的导数全纯，即 $$f$$ 全纯。 $$\square$$

</blockquote>

<div class="corollary">

**推论 5.7（Weierstrass 收敛定理）**

若 $$f_j\in H(D)$$，且 $$f_j$$ 在 $$D$$ 的每个紧子集上一致收敛于 $$f$$（称为内闭一致收敛或局部一致收敛），则 $$f\in H(D)$$。并且对每个固定的 $$m\ge1$$，$$f_j^{(m)}$$ 也内闭一致收敛于 $$f^{(m)}$$。

</div>

<blockquote markdown="1">

**证明**　极限局部连续。每个三角形的边界是紧集，故

$$
\int_{\partial T} f\,dz=\lim_{j\to\infty}\int_{\partial T}f_j\,dz=0.
$$

应用 Morera 定理。再取紧集 $$K\subset D$$ 和 $$\rho>0$$，使 $$K$$ 的闭 $$\rho$$ 邻域 $$K_\rho$$ 仍在 $$D$$ 内。在每个 $$z\in K$$ 处用半径为 $$\rho$$ 的圆作高阶导数公式，得

$$
\begin{aligned}
&\sup_K\vert f_j^{(m)}-f^{(m)}\vert\\
&\le \frac{m!}{\rho^m}\sup_{K_\rho}\vert f_j-f\vert\longrightarrow0.
\end{aligned}\quad\square
$$

</blockquote>

### 去心圆盘上的有界函数

设 $$f\in H(B^\ast(0,1))$$ 且 $$\vert f\vert\le M$$。置 $$h(z)=zf(z)$$，补 $$h(0)=0$$，则 $$h$$ 在原点连续。若三角形包含原点，挖去半径为 $$\rho$$ 的小圆盘。新增圆弧上的积分模至多为 $$2\pi M\rho^2$$。若原点在边上，被截去的短边上的积分也趋于零。由 Morera 定理 $$h$$ 在整个圆盘全纯。

于是 $$f(z)=h(z)/z\to h'(0)$$。取 $$f(0)=h'(0)$$ 后再用一次同样的挖圆论证，就得到全纯延拓。这里补成零的是 $$h$$，至于 $$f(0)$$，例如 $$f(z)=\sin z/z$$ 时应当补为 $$1$$。

## 5.4 Cauchy 估计与 Liouville 定理

### 从边界控制导数

<div class="proposition">

**命题 5.8（Cauchy 估计）**

若 $$f\in H(B(a,R))$$，$$M_r=\max_{\vert z-a\vert=r}\vert f(z)\vert$$，$$0<r<R$$，则

$$
\vert f^{(n)}(a)\vert\le\frac{n!M_r}{r^n}.
$$

若整个开圆盘内 $$\vert f\vert\le M$$，右边可换成 $$n!M/R^n$$。

</div>

<blockquote markdown="1">

**证明**　高阶导数积分式中，圆周长为 $$2\pi r$$，被积函数的模至多为 $$M_r/r^{n+1}$$，两者相乘后再乘 $$n!/(2\pi)$$ 即得。第二个结论令 $$r\uparrow R$$ 即可，并不需要边界上有定义。 $$\square$$

</blockquote>

<div class="theorem">

**定理 5.9（Liouville 定理）**

有界整函数必为常数。更一般地，若整函数满足 $$\vert f(z)\vert\le C(1+\vert z\vert^m)$$，$$m$$ 为非负整数，则 $$f$$ 是次数至多为 $$m$$ 的多项式。

</div>

<blockquote markdown="1">

**证明**　若 $$\vert f\vert\le M$$，对任意 $$a$$ 用半径为 $$r$$ 的圆得 $$\vert f'(a)\vert\le M/r$$，令 $$r\to\infty$$。一般情形要估计的是第 $$m+1$$ 阶导数，

$$
\begin{aligned}
&\vert f^{(m+1)}(a)\vert\\
&\le
(m+1)!\,C\,\frac{1+(\vert a\vert+r)^m}{r^{m+1}}\longrightarrow0.
\end{aligned}
$$

故 $$f^{(m+1)}\equiv0$$，逐次取原函数即得结论。 $$\square$$

</blockquote>

### 代数基本定理

设 $$P(z)=a_nz^n+\cdots+a_0$$，$$n\ge1,a_n\ne0$$。若 $$P$$ 没有零点，则 $$1/P$$ 为整函数。由于 $$P(z)/z^n\to a_n$$，充分大的 $$\vert z\vert$$ 上有 $$\vert P(z)\vert\ge \vert a_n\vert\vert z\vert^n/2$$，所以 $$1/P$$ 在圆外有界。在剩下的闭圆盘上它连续，也有界。由 Liouville 定理，$$1/P$$ 为常数，又在无穷远处趋于零，矛盾。

找到一个根后除去相应的一次因子，归纳即知 $$n$$ 次多项式在复数域内按重数计恰有 $$n$$ 个根。
