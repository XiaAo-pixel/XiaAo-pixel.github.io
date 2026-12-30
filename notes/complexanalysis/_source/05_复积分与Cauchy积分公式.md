---
layout: note
kind: note
title: "第五章　复积分与 Cauchy 积分公式"
course: complexanalysis
order: 5
date: 2026-12-30
---

## 5.1 曲线积分与 Cauchy–Goursat 定理

### 复曲线积分的定义与性质

设 $$\gamma:[a,b]\to\mathbb C$$ 为分段光滑曲线，$$f$$ 在 $$\gamma$$ 上连续。取分割 $$a=t_0<\cdots<t_n=b$$ 及 $$\tau_j\in[t_{j-1},t_j]$$。以分割的最大步长趋于零时积分和的极限定义 $$f$$ 沿 $$\gamma$$ 的积分，则

$$
\begin{aligned}
&\int_\gamma f(z)\,dz
\\
&=\lim\sum_{j=1}^n f(\gamma(\tau_j))\big(\gamma(t_j)-\gamma(t_{j-1})\big)\\
&=\int_a^b f(\gamma(t))\gamma'(t)\,dt.
\end{aligned}
$$

其中第二个等式由 $$\gamma(t_j)-\gamma(t_{j-1})=\int_{t_{j-1}}^{t_j}\gamma'(t)\,dt$$ 及 $$f\circ\gamma$$ 的一致连续性得到。对于一般可求长曲线，积分和的极限仍可作为积分的定义。设 $$f=u+iv$$，$$z=x+iy$$，则

$$
\begin{aligned}
&\int_\gamma f\,dz=\int_\gamma(u\,dx-v\,dy)\\
&+i\int_\gamma(v\,dx+u\,dy).
\end{aligned}
$$

保向参数变换不改变积分值，反向参数变换使积分变号。由三角不等式得

$$
\left\vert\int_\gamma f\,dz\right\vert\le\int_\gamma \vert f\vert\,\vert dz\vert
\le\max_\gamma \vert f\vert\cdot\ell(\gamma),
$$

其中 $$\ell(\gamma)$$ 是弧长。若 $$F'=f$$，则 $$\int_\gamma f\,dz=F(\gamma(b))-F(\gamma(a))$$，这由链式法则即得。

<div class="example">

**例 5.1（整数幂沿圆周的积分）**

令 $$z=a+re^{it}$$，$$0\le t\le2\pi$$。对整数 $$m$$，

$$
\begin{aligned}
&\int_{\vert z-a\vert=r}(z-a)^m\,dz\\
&=ir^{m+1}\int_0^{2\pi}e^{i(m+1)t}\,dt\\
&=\begin{cases}2\pi i,&m=-1,\\0,&m\ne-1.\end{cases}
\end{aligned}
$$

特别地，$$1/z$$ 在去心平面上全纯，且沿正向单位圆周的积分为 $$2\pi i$$，故无全局原函数。对任意不经过 $$a$$ 的闭路 $$\gamma$$，沿 $$\gamma$$ 连续选取 $$\log(z-a)$$，逐段应用原函数公式并求和，得 $$\int_\gamma dz/(z-a)=2\pi i\operatorname{Ind}(\gamma,a)$$。

</div>

### Green 公式与 Goursat 引理

设 $$f=u+iv\in C^1(D)$$，$$\Omega\Subset D$$ 为具有分段光滑正向边界的区域。由 Green 公式得

$$
\begin{aligned}
&\int_{\partial\Omega} f\,dz\\
&=\iint_\Omega\big[-(v_x+u_y)+i(u_x-v_y)\big]\,dx\,dy\\
&=2i\iint_\Omega f_{\bar z}\,dx\,dy.
\end{aligned}
$$

若 $$f$$ 全纯，则上式右端为零。下述 Goursat 引理的证明只用到 $$f$$ 的复可微性，无须假定 $$f'$$ 连续。

<div class="theorem">

**定理 5.2（Goursat 引理）**

设 $$f\in H(D)$$，$$T$$ 为包含于 $$D$$ 的闭三角形，则 $$\int_{\partial T}f(z)\,dz=0$$。

</div>

<blockquote markdown="1">

**证明**　记 $$I(T)=\int_{\partial T}f\,dz$$。连接三边中点，所得四个子三角形的正向边界积分之和等于 $$I(T)$$，其中各公共边上的积分因方向相反而相消。故至少存在一个子三角形 $$T_1$$ 满足 $$\vert I(T_1)\vert\ge \vert I(T)\vert/4$$。依此递推，得闭三角形套 $$T\supset T_1\supset\cdots$$，其中 $$T_n$$ 的直径与周长均为 $$T$$ 的 $$2^{-n}$$ 倍，且 $$\vert I(T)\vert\le4^n\vert I(T_n)\vert$$。

设 $$\{p\}=\bigcap_{n=1}^\infty T_n$$。由 $$f$$ 在 $$p$$ 处复可微，得

$$
\begin{aligned}
&f(z)=f(p)+f'(p)(z-p)\\
&+(z-p)\varepsilon(z),
\end{aligned}
$$

其中 $$\varepsilon(z)\to0$$（$$z\to p$$），并令 $$\varepsilon(p)=0$$。前两项均有原函数，沿 $$\partial T_n$$ 的积分为零。设 $$T$$ 的直径与周长分别为 $$d,L$$，则

$$
\vert I(T)\vert\le4^n\frac d{2^n}\frac L{2^n}\sup_{T_n}\vert\varepsilon\vert
\longrightarrow0.
$$

故 $$I(T)=0$$。 $$\square$$

</blockquote>

<div class="center">

![Goursat 引理证明中的闭三角形套](fig/goursat.png)

**图 5.1**　Goursat 引理证明中的闭三角形套

</div>

### 原函数与闭路积分

设 $$f$$ 在圆盘 $$B$$ 内全纯。固定 $$a\in B$$，沿线段定义 $$F(z)=\int_{[a,z]}f(w)\,dw$$。由三角形 $$a,z,z+h$$ 的边界积分为零，得

$$
\begin{aligned}
&\frac{F(z+h)-F(z)}h-f(z)\\
&=\int_0^1\big(f(z+th)-f(z)\big)\,dt\longrightarrow0.
\end{aligned}
$$

因此 $$F'=f$$，即全纯函数在每一包含于其定义域的圆盘内均有原函数。

<div class="theorem">

**定理 5.3（Cauchy 积分定理）**

设 $$f\in H(D)$$。若 $$D$$ 内两条分段光滑道路端点固定同伦，则 $$f$$ 沿这两条道路的积分相等。特别地，单连通区域内全纯函数沿任意分段光滑闭路的积分均为零，且存在全局原函数。

</div>

<blockquote markdown="1">

**证明**　用包含于 $$D$$ 的开圆盘覆盖同伦的像。将参数正方形充分细分，使每个小矩形的像均包含于某一圆盘。对小矩形的每条有向边，定义其增量为该圆盘内原函数在边的终点像与起点像处的值之差。相邻两圆盘的交集为凸集，两个原函数在交集上之差为常数，故公共边的增量与圆盘的选取无关。每个小矩形四边的增量之和为零。对所有小矩形求和，公共边上的增量相消。参数正方形中对应于固定端点的两边增量为零，其余两边的增量之和即为两条道路的积分之差。因此两积分相等。

若 $$D$$ 单连通，则积分仅依赖于起点和终点。固定 $$a\in D$$，令 $$F(z)=\int_a^z f(w)\,dw$$。由局部原函数的构造可知 $$F'=f$$。 $$\square$$

</blockquote>

## 5.2 Cauchy 积分公式与高阶导数

### 圆盘上的积分公式

设 $$f$$ 在圆盘 $$B$$ 内全纯，$$\Gamma$$ 为 $$B$$ 内的正向圆周，$$z$$ 为 $$\Gamma$$ 所围圆盘的内点。函数 $$w\mapsto f(w)/(w-z)$$ 在 $$B\setminus\{z\}$$ 上全纯。当 $$\rho>0$$ 充分小时，$$\Gamma$$ 与正向圆周 $$\vert w-z\vert=\rho$$ 在 $$B\setminus\{z\}$$ 内闭路同伦。此时同伦参数矩形两侧的增量相消，由 Cauchy 积分定理得

$$
\begin{aligned}
&\int_\Gamma\frac{f(w)}{w-z}\,dw\\
&=2\pi i f(z)+\int_{\vert w-z\vert=\rho}\frac{f(w)-f(z)}{w-z}\,dw.
\end{aligned}
$$

右端第二项的模不超过 $$2\pi\max_{\vert w-z\vert=\rho}\vert f(w)-f(z)\vert$$，由 $$f$$ 的连续性知其随 $$\rho\to0$$ 趋于零。

<div class="theorem">

**定理 5.4（Cauchy 积分公式）**

若 $$\overline{B(a,r)}\subset D$$，$$f\in H(D)$$，则对 $$\vert z-a\vert<r$$ 及 $$n=0,1,2,\ldots$$，

$$
f^{(n)}(z)=\frac{n!}{2\pi i}\int_{\vert w-a\vert=r}\frac{f(w)}{(w-z)^{n+1}}dw.
$$

特别地，$$f$$ 的各阶导数都存在且全纯。

</div>

<blockquote markdown="1">

**证明**　由上式得 $$n=0$$ 时的结论。设 $$z$$ 与圆周的距离为 $$d>0$$。当 $$0<\vert h\vert<d/2$$ 时，差商

$$
\begin{aligned}
&\frac1h\left(\frac1{w-z-h}-\frac1{w-z}\right)\\
&=\frac1{(w-z-h)(w-z)}
\end{aligned}
$$

在圆周上一致趋于 $$1/(w-z)^2$$，其误差不超过 $$2\vert h\vert/d^3$$，故可在积分号下求导。一般地，对每个正整数 $$k$$，$$(w-z)^{-k}$$ 关于 $$z$$ 的导数为 $$k(w-z)^{-k-1}$$，且差商在圆周上一致收敛。逐次求导即得结论。 $$\square$$

</blockquote>

设 $$\Omega\Subset D$$ 的边界由有限条分段光滑简单闭曲线组成，按[第 1.2 节](/complexanalysis/ch01-02.html)的约定取正向。由于 $$f$$ 的一阶偏导数连续，由 Green 公式得 $$\int_{\partial\Omega}f\,dw=0$$。对 $$z\in\Omega$$，在 $$\Omega\setminus\overline{B(z,\rho)}$$ 上对 $$f(w)/(w-z)$$ 应用此结论，并令 $$\rho\downarrow0$$，可知定理中的积分公式对 $$\partial\Omega$$ 仍成立。对圆盘而言，若 $$f$$ 在开圆盘内全纯且在闭圆盘上连续，则由内接同心圆上的积分公式取极限，结论仍成立。

<div class="example">

**例 5.5（高阶导数公式的应用）**

在正向圆周 $$\vert w\vert=2$$ 上积分，得

$$
\begin{aligned}
&\int_{\vert w\vert=2}\frac{e^w}{(w-1)^3}\,dw\\
&=\frac{2\pi i}{2!}(e^w)''\big\vert_{w=1}=\pi i e.
\end{aligned}
$$

在 $$\vert w\vert=1/2$$ 上的相应积分为零，因为被积函数在所围闭圆盘的邻域内全纯。

</div>

### Cauchy 型积分

设 $$\varphi\in C(\partial\Omega)$$，定义

$$
F(z)=\frac1{2\pi i}\int_{\partial\Omega}\frac{\varphi(w)}{w-z}\,dw,
\qquad z\notin\partial\Omega.
$$

由积分号下求导法，$$F$$ 在 $$\mathbb C\setminus\partial\Omega$$ 的每一连通分支上全纯。一般而言，$$F$$ 在 $$\Omega$$ 内的边界值与 $$\varphi$$ 未必相同。

在单位圆上取 $$\varphi(w)=\bar w=1/w$$。若 $$0<\vert z\vert<1$$，由

$$
\frac1{w(w-z)}=\frac1z\left(\frac1{w-z}-\frac1w\right)
$$

得 $$F(z)=0$$。由连续性亦有 $$F(0)=0$$。因此 $$F$$ 在圆盘内恒为零，其边界值处处异于 $$\varphi$$。若存在 $$g\in H(\mathbb D)\cap C(\overline{\mathbb D})$$ 以 $$\varphi$$ 为边界值，则由 Cauchy 积分定理及连续性得 $$\int_{\vert w\vert=1}\varphi(w)\,dw=0$$，与该积分等于 $$2\pi i$$ 矛盾。

## 5.3 Morera 定理与内闭一致收敛

### 全纯性的积分判别法

<div class="theorem">

**定理 5.6（Morera 定理）**

设 $$f\in C(D)$$。若对任意闭三角形 $$T\subset D$$ 均有 $$\int_{\partial T}f(z)\,dz=0$$，则 $$f\in H(D)$$。

</div>

<blockquote markdown="1">

**证明**　在 $$D$$ 内任取一个圆盘。由 $$f$$ 的连续性和三角形边界积分为零，按[第 5.1 节](/complexanalysis/ch05-01.html)的方法沿线段积分，得原函数 $$F$$。由 Cauchy 积分公式，$$f=F'$$ 在此圆盘内全纯，故 $$f\in H(D)$$。

当 $$f\in C^1(D)$$ 时，亦可由 Green 公式证明。此时 $$f_{\bar z}$$ 在每个小三角形上的面积积分为零。令三角形的直径趋于零，由积分平均值的极限得 $$f_{\bar z}=0$$。 $$\square$$

</blockquote>

<div class="corollary">

**推论 5.7（Weierstrass 收敛定理）**

设 $$f_j\in H(D)$$，且 $$f_j$$ 在 $$D$$ 上内闭一致收敛于 $$f$$，则 $$f\in H(D)$$。对每个固定的正整数 $$m$$，$$f_j^{(m)}$$ 在 $$D$$ 上内闭一致收敛于 $$f^{(m)}$$。

</div>

<blockquote markdown="1">

**证明**　由内闭一致收敛性知 $$f$$ 连续。对任意闭三角形 $$T\subset D$$，由 $$f_j$$ 在 $$\partial T$$ 上一致收敛得

$$
\int_{\partial T} f\,dz=\lim_{j\to\infty}\int_{\partial T}f_j\,dz=0.
$$

由 Morera 定理得 $$f\in H(D)$$。任取紧集 $$K\subset D$$ 及 $$\rho>0$$，使 $$K$$ 的闭 $$\rho$$ 邻域 $$K_\rho$$ 包含于 $$D$$。对每个 $$z\in K$$，在圆周 $$\vert w-z\vert=\rho$$ 上应用高阶导数公式，得

$$
\begin{aligned}
&\sup_K\vert f_j^{(m)}-f^{(m)}\vert\\
&\le \frac{m!}{\rho^m}\sup_{K_\rho}\vert f_j-f\vert\longrightarrow0.
\end{aligned}\quad\square
$$

</blockquote>

### Riemann 可去奇点定理

设 $$f\in H(B^\ast(0,1))$$ 且 $$\vert f\vert\le M$$，则 $$f$$ 可全纯延拓至原点。令 $$h(z)=zf(z)$$，$$h(0)=0$$。由于 $$\vert h(z)\vert\le M\vert z\vert$$，$$h$$ 在原点连续。设闭三角形 $$T$$ 包含原点，在 $$T$$ 中除去半径为 $$\rho$$ 的原点邻域。由 Cauchy 积分定理，余下部分的边界积分为零。圆弧上的积分的模不超过 $$2\pi M\rho^2$$。若原点在边上，则所截去的线段上的积分亦趋于零。令 $$\rho\downarrow0$$，得 $$\int_{\partial T}h(z)\,dz=0$$。由 Morera 定理，$$h$$ 在整个圆盘上全纯。

于是 $$\lim_{z\to0}f(z)=\lim_{z\to0}h(z)/z=h'(0)$$。定义 $$f(0)=h'(0)$$，则延拓后的 $$f$$ 连续。同理可证 $$f$$ 沿任意三角形边界的积分为零，故 $$f$$ 全纯。例如，$$f(z)=\sin z/z$$ 在原点的延拓值为 $$1$$。

## 5.4 Cauchy 估计与 Liouville 定理

### 全纯函数的导数估计

<div class="proposition">

**命题 5.8（Cauchy 估计）**

若 $$f\in H(B(a,R))$$，$$M_r=\max_{\vert z-a\vert=r}\vert f(z)\vert$$，$$0<r<R$$，则

$$
\vert f^{(n)}(a)\vert\le\frac{n!M_r}{r^n}.
$$

若在 $$B(a,R)$$ 内恒有 $$\vert f\vert\le M$$，则 $$\vert f^{(n)}(a)\vert\le n!M/R^n$$。

</div>

<blockquote markdown="1">

**证明**　在高阶导数公式中，积分路径长为 $$2\pi r$$，被积函数的模不超过 $$M_r/r^{n+1}$$，故第一式成立。若 $$M_r\le M$$，令 $$r\uparrow R$$ 即得第二式。 $$\square$$

</blockquote>

<div class="theorem">

**定理 5.9（Liouville 定理）**

有界整函数必为常数。更一般地，若整函数满足 $$\vert f(z)\vert\le C(1+\vert z\vert^m)$$，$$m$$ 为非负整数，则 $$f$$ 是次数至多为 $$m$$ 的多项式。

</div>

<blockquote markdown="1">

**证明**　若 $$\vert f\vert\le M$$，则对任意 $$a\in\mathbb C$$ 及 $$r>0$$ 有 $$\vert f'(a)\vert\le M/r$$。令 $$r\to\infty$$，得 $$f'\equiv0$$。一般地，由 Cauchy 估计得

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

复系数一元 $$n$$ 次多项式（$$n\ge1$$）在复数域中按重数计恰有 $$n$$ 个根。

设 $$P(z)=a_nz^n+\cdots+a_0$$，$$a_n\ne0$$。若 $$P$$ 无零点，则 $$1/P$$ 为整函数。由于 $$P(z)/z^n\to a_n$$，当 $$\vert z\vert$$ 充分大时，有 $$\vert P(z)\vert\ge \vert a_n\vert\vert z\vert^n/2$$，故 $$1/P$$ 在某圆盘外有界。在该闭圆盘上，$$1/P$$ 由连续性亦有界。由 Liouville 定理，$$1/P$$ 为常数，且在无穷远处趋于零，矛盾。

因此存在 $$z_1\in\mathbb C$$ 使 $$P(z_1)=0$$。将 $$P(z)$$ 分解为 $$(z-z_1)P_1(z)$$，对次数作归纳即得结论。
