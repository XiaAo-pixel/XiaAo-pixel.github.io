---
layout: note
kind: note
title: "第5章　Sturm–Liouville 理论"
course: ode
order: 5
date: 2026-10-26
---

本章研究二阶常微分方程（ordinary differential equation，ODE）的边值问题（boundary value problem，BVP）：Sturm 分离定理与比较定理、Sturm–Liouville 问题及其特征值理论（Prüfer 变换）、周期 Sturm–Liouville 问题，以及非线性方程的边值问题（打靶法、Poincaré 映射与隐函数定理）。

## 5.1 Sturm 分离定理与比较定理

考虑方程

$$
y''+p(x)y'+q(x)y=0, \qquad J\subseteq\mathbb{R},\quad p,q\in C(J),
$$

其中 $$J$$ 为区间。

**原稿旁注：非齐次方程的常数变易法。** 设 $$\varphi_1,\varphi_2$$ 是齐次方程的一组基本解，则 $$y''+py'+qy=f(x)$$ 的通解为

$$
y=c_1\varphi_1+c_2\varphi_2
+\varphi_1(x)\int_{x_0}^x\frac{W_1(s)}{W(s)}f(s)\,ds
+\varphi_2(x)\int_{x_0}^x\frac{W_2(s)}{W(s)}f(s)\,ds,
$$

其中 $$W=\varphi_1\varphi_2'-\varphi_1'\varphi_2$$、$$W_1=-\varphi_2$$、$$W_2=\varphi_1$$。
对应的一阶系统矩阵是

$$
A(x)=\begin{pmatrix}0&1\\-q(x)&-p(x)\end{pmatrix}.
$$

**编者校正：** 原旁注把矩阵第二行的 $$p,q$$ 互换；这里按状态向量 $$(y,y')^{\mathsf T}$$ 校正，并补明积分变量与齐次通解项。

> **定理：Sturm 分离定理（Sturm separation theorem）。**
>
> 考虑区间 $$J$$ 上的方程 $$y''+p(x)y'+q(x)y=0$$。
>
> (1) 任一非零解 $$\varphi$$ 的零点都是**孤立的**，而且都是单零点。
>
> (2) 对任意两个非零解 $$\varphi_1,\varphi_2$$：
>
> ① 若它们线性相关，则零点集相同；反之，只要它们有一个公共零点，就必线性相关。
> 因而，在公共零点集非空时，“零点集相同”等价于线性相关。
>
> ② 若它们线性无关，则零点严格交错（interlace）：一个解的任意两个相邻零点之间，恰有另一个解的一个零点，且两解没有公共零点。
>
> **编者校正：** 原稿将上述两项都无条件写成“当且仅当”。
> 当零点集为空时逆命题不成立，例如 $$y''-y=0$$ 的 $$e^x,e^{-x}$$ 线性无关，却有相同的空零点集；“相邻零点之间”的条件也可能空泛成立。
>
> **提示：** 构造 $$\varphi_1'\varphi_2-\varphi_1\varphi_2'$$。
>
> **证明。** (1) 假设有互异零点 $$x_j\to x_0\in J$$，连续性给出 $$\varphi(x_0)=0$$，并且
>
> $$
> \varphi'(x_0)=\lim_{j\to\infty}\frac{\varphi(x_j)-\varphi(x_0)}{x_j-x_0}=0.
> $$
>
> 初值问题（initial value problem，IVP）的唯一性于是给出 $$\varphi\equiv0$$，矛盾。
> 同理，非零解在零点处的导数不能为零。
>
> (2) ① 若 $$\varphi_2=c\varphi_1$$，其中 $$c\ne0$$，则两解的零点集相同。
> 反过来，考虑 Wronskian 行列式（Wronskian）
>
> $$
> W(\varphi_1,\varphi_2)=\varphi_1\varphi_2'-\varphi_1'\varphi_2.
> $$
>
> 原稿旁注的一阶系统与 Abel 公式（Abel formula）为
>
> $$
> \begin{pmatrix}y'\\y''\end{pmatrix}
> =\begin{pmatrix}0&1\\-q&-p\end{pmatrix}\begin{pmatrix}y\\y'\end{pmatrix},
> \qquad
> W(x)=W(x_0)e^{\int_{x_0}^x\operatorname{tr}A(s)\,ds},
> \qquad \operatorname{tr}A=-p.
> $$
>
> 在公共零点 $$x_0$$ 处，$$W(x_0)=0$$，所以 $$W\equiv0$$，两解线性相关。
>
> ② 设两解线性无关，$$x_1<x_2$$ 为 $$\varphi_1$$ 的相邻零点。
> 若 $$\varphi_2$$ 在 $$(x_1,x_2)$$ 中无零点，由①，它在端点也不为零。
> 因而可在 $$[x_1,x_2]$$ 上考虑 $$C^1$$ 函数
>
> $$
> \psi=\frac{\varphi_1}{\varphi_2},\qquad \psi(x_1)=\psi(x_2)=0.
> $$
>
> 由 Rolle 定理（Rolle's theorem），存在 $$c\in(x_1,x_2)$$ 使 $$\psi'(c)=0$$，即
>
> $$
> \varphi_1'(c)\varphi_2(c)-\varphi_1(c)\varphi_2'(c)=0
> \quad\Longrightarrow\quad W(c)=0,
> $$
>
> 这与线性无关矛盾。
> 若区间内有两个 $$\varphi_2$$ 的零点，交换两解使用同一结论，又会迫使 $$\varphi_1$$ 在其间有零点，仍矛盾。
> 因而恰有一个零点。
> 原稿逆向论证所用的①，仅在实际存在零点且严格交错时适用。$$\square$$

> **定理：Sturm 比较定理（Sturm comparison theorem）。**
>
> 在 $$J$$ 上考虑
>
> $$
> y''+P(x)y'+Q_1(x)y=0\quad(*),
> \qquad
> y''+P(x)y'+Q_2(x)y=0\quad(**),
> $$
>
> 其中 $$P,Q_1,Q_2\in C(J)$$。
> 直观上，$$Q_1\le Q_2$$ 时，第二个方程的解振荡得更快，零点更密。
>
> 设非零解 $$\varphi$$ 满足 $$(*)$$，并有相邻零点 $$x_1<x_2$$。
> 若 $$Q_1\le Q_2$$，则 $$(**)$$ 的每个解 $$\psi$$ 都满足
>
> $$
> \exists c\in[x_1,x_2],\qquad \psi(c)=0.
> $$
>
> 若 $$Q_1<Q_2$$，则可取 $$c\in(x_1,x_2)$$。
>
> **证明。** 不妨设 $$\varphi>0$$ 于 $$(x_1,x_2)$$，于是 $$\varphi'(x_1)>0$$、$$\varphi'(x_2)<0$$。
> 假设 $$\psi$$ 在 $$[x_1,x_2]$$ 无零点，不妨设 $$\psi>0$$。
> 对两式
>
> $$
> \begin{cases}
> \varphi''+P\varphi'+Q_1\varphi=0 & \text{（I）},\\
> \psi''+P\psi'+Q_2\psi=0 & \text{（II）}
> \end{cases}
> $$
>
> 作 $$\psi\times\text{（I）}-\varphi\times\text{（II）}$$。
> 记
>
> $$
> v=\varphi'\psi-\varphi\psi',\qquad v'=\varphi''\psi-\varphi\psi''.
> $$
>
> 得到
>
> $$
> v'+Pv=(Q_2-Q_1)\varphi\psi,
> $$
>
> $$
> \left(ve^{\int_{x_1}^xP(s)\,ds}\right)'
> =(Q_2-Q_1)\varphi\psi e^{\int_{x_1}^xP(s)\,ds}\ge0.
> $$
>
> 所以
>
> $$
> v(x_2)e^{\int_{x_1}^{x_2}P(s)\,ds}\ge v(x_1).
> $$
>
> 但 $$v(x_2)=\varphi'(x_2)\psi(x_2)<0$$，而 $$v(x_1)=\varphi'(x_1)\psi(x_1)>0$$，矛盾。
> 对严格不等式情形，若仅假设开区间内无零点，则端点处 $$v(x_2)\le0\le v(x_1)$$，而上式积分后为严格不等式，同样矛盾。$$\square$$
>
> **编者校正：** 原稿 $$v$$ 的定义与随后的微分方程、端点符号相反；这里统一采用 $$v=\varphi'\psi-\varphi\psi'$$。

> **定义。** 考虑微分算子
>
> $$
> \mathcal L=\frac{d^2}{dx^2}+p(x)\frac{d}{dx}+q(x),
> $$
>
> 或更一般的 $$A(x)\frac{d^2}{dx^2}+B(x)\frac{d}{dx}+C(x)$$（在所论区间上可化为上述标准形式）。
> 若非平凡解 $$\varphi$$ 满足 $$\mathcal L\varphi=0$$，且在 $$J$$ 上有无穷多个零点，就称它为**振荡解（oscillating solution）**。

> **注。** 若存在振荡解，则所有非平凡解都振荡：任一其他非平凡解要么是它的常数倍，要么与它的零点交错。
> 因此也称方程或算子 $$\mathcal L$$ 是振荡的。

> **例。** 若 $$q\le0$$ 于 $$J$$，则 $$y''+py'+qy=0$$ 的每个非平凡解在 $$J$$ 上至多有一个零点。
>
> **证明。** 比较
>
> $$
> y''+py'+qy=0\quad\text{（I）},\qquad y''+py'=0\quad\text{（II）}.
> $$
>
> 若（I）的非平凡解有两个相邻零点 $$x_1<x_2$$，比较定理迫使（II）的每个解在 $$[x_1,x_2]$$ 有零点。
> 但 $$y\equiv1$$ 是（II）的解，矛盾。$$\square$$

> **例。** 设 $$Q\in C[a,+\infty)$$ 且 $$Q\ge m>0$$。
> 则 $$y''+Q(x)y=0$$ 的任一非平凡解都振荡，且相邻零点 $$x_1<x_2$$ 满足
>
> $$
> x_2-x_1\le\frac{\pi}{\sqrt m}.
> $$
>
> **证明。** 比较方程 $$y''+my=0$$ 有解 $$\cos(\sqrt m\,x)$$，零点无穷多，间距为 $$\pi/\sqrt m$$。
> 比较定理给出原方程解的振荡性。
> 若原解的某个零点间隔大于此值，就可把比较方程的两个相邻零点平移到该开区间内，再用比较定理得到矛盾。$$\square$$
>
> **编者校正：** 原稿把间距写成 $$x_1-x_2$$，且误用严格小于号；$$Q\equiv m$$ 时应允许等号。

> **例。** 研究 Bessel 方程（Bessel equation）
>
> $$
> x^2y''+xy'+(x^2-\alpha^2)y=0,\qquad \alpha\ge0,
> $$
>
> 在 $$x>0$$ 上的零点。
> 将方程写成
>
> $$
> y''+\frac1xy'+\left(1-\frac{\alpha^2}{x^2}\right)y=0.
> $$
>
> 取 $$c>0$$，比较 Euler 方程（Euler equation）
>
> $$
> y''+\frac1xy'+\frac{c}{x^2}y=0
> \quad\Longleftrightarrow\quad x^2y''+xy'+cy=0.
> $$
>
> 试取 $$y=x^\lambda$$，得
>
> $$
> \lambda(\lambda-1)+\lambda+c=0,\qquad \lambda=\pm i\sqrt c.
> $$
>
> 因而基本解为 $$\cos(\sqrt c\ln x)$$ 与 $$\sin(\sqrt c\ln x)$$。
> 对两方程
>
> $$
> \begin{cases}
> y''+\frac1xy'+(1-\frac{\alpha^2}{x^2})y=0,\\
> y''+\frac1xy'+\frac{c}{x^2}y=0,
> \end{cases}
> $$
>
> 希望有
>
> $$
> 1-\frac{\alpha^2}{x^2}>\frac{c}{x^2}.\qquad(*)
> $$
>
> 只需选 $$N>\sqrt{\alpha^2+c}$$，则 $$(*)$$ 在 $$[N,+\infty)$$ 上成立。
> 比较方程的解有无穷多个零点，所以原方程的每个非平凡解都振荡。$$\square$$

> **例。** 设 $$n\in\{0,1,2,\ldots\}$$、$$p\in C(\mathbb R)$$，且
>
> $$
> n^2<p(x)<(n+1)^2.
> $$
>
> 则 $$y''+p(x)y=0$$ 的非平凡解不可能是 $$2\pi$$ 周期解。
>
> **证明。** 假设存在这样的解 $$\varphi$$。
> 由
>
> $$
> \begin{cases}
> \varphi''(x+2\pi)+p(x+2\pi)\varphi(x+2\pi)=0,\\
> \varphi''(x)+p(x)\varphi(x)=0
> \end{cases}
> $$
>
> 得到 $$\varphi(x)[p(x+2\pi)-p(x)]=0$$。
> 零点集 $$I_\varphi=\{x:\varphi(x)=0\}$$ 中的点都是孤立的，所以在其稠密的补集上 $$p(x+2\pi)=p(x)$$。
> 由连续性，此等式处处成立。
> 因而 $$p$$ 也是 $$2\pi$$ 周期函数，在一个周期上取得最大值和最小值。
> 可选充分小的 $$\delta>0$$，使
>
> $$
> (n+\delta)^2<p(x)<(n+1-\delta)^2.
> $$
>
> 比较三个方程
>
> $$
> \begin{cases}
> y''+(n+\delta)^2y=0,\\
> y''+p(x)y=0,\\
> y''+(n+1-\delta)^2y=0,
> \end{cases}
> $$
>
> 得到相邻零点间距属于
>
> $$
> \left[\frac{\pi}{n+1-\delta},\frac{\pi}{n+\delta}\right].
> $$
>
> 解必振荡。
> 若 $$x^*$$ 是零点，则 $$x^*+2\pi$$ 也是零点；因为 $$\varphi'(x^*)=\varphi'(x^*+2\pi)$$，两点之间的零点间隔数必须为偶数 $$2k$$。
> 因此
>
> $$
> 2\pi=\sum_{i=1}^{2k}(x_i-x_{i-1})
> \in\left[\frac{2k\pi}{n+1-\delta},\frac{2k\pi}{n+\delta}\right],
> $$
>
> $$
> n+\delta\le k\le n+1-\delta.
> $$
>
> 该区间内没有整数，矛盾。$$\square$$
>
> **编者校正：** 原稿求和后的上下界漏掉因子 $$2$$；同时补明 $$n$$ 为非负整数。

## 5.2 Sturm–Liouville 问题

考虑

$$
\mathcal L=A(x)\frac{d^2}{dx^2}+B(x)\frac{d}{dx}+C(x),
\qquad A>0,\quad A,B,C\in C[a,b].
$$

我们希望求解特征值问题（eigenvalue problem）

$$
\mathcal Ly=\sigma y\qquad(*)
$$

以及分离边界条件（separated boundary conditions）

$$
\begin{cases}
Ry(a)+Ly'(a)=0,\\
My(b)+Ny'(b)=0,
\end{cases}
\qquad (R,L)\ne(0,0),\quad(M,N)\ne(0,0).
$$

> **定义。** $$y(a)=0$$ 这样的条件称为 Dirichlet 边界条件（Dirichlet boundary condition）；$$y'(a)=0$$ 称为 Neumann 边界条件（Neumann boundary condition）；同一端点上的一般线性组合 $$Ky(a)+Ly'(a)=0$$ 称为 Robin 边界条件（Robin boundary condition），严格说通常指函数值和导数同时出现的混合情形。
>
> **编者校正：** 原稿 Robin 条件中的 $$y'(b)$$ 应为 $$y'(a)$$；跨两个端点的条件不是这里的分离 Robin 条件。

**化简一。** 可取 $$p\in C^1$$、$$q,r\in C$$，且 $$p,r>0$$，将 $$(*)$$ 写成

$$
\mathcal Ly=\frac1r\bigl((py')'+qy\bigr)=\sigma y.
$$

所需关系及其解为

$$
\begin{cases}
p/r=A,\\
p'/r=B,\\
q/r=C
\end{cases}
\quad\Longleftarrow\quad
\begin{cases}
p(x)=\exp\left(\int_{x_0}^x\frac{B(s)}{A(s)}\,ds\right),\\
r(x)=p(x)/A(x),\\
q(x)=r(x)C(x).
\end{cases}
$$

**化简二。** 作变量代换 $$x=x(t)$$、$$y=y(x(t))$$，使 $$x(0)=a$$、$$x(1)=b$$。
希望 $$dx/dt=c_0p(x)$$，其中常数由

$$
1=\int_a^b\frac{ds}{c_0p(s)},\qquad c_0=\int_a^b\frac{ds}{p(s)}>0
$$

确定。
代入可得

$$
y''_t=\frac{d}{dx}(y'_xx'_t)\frac{dx}{dt}
=\bigl(c_0p(x)y'(x)\bigr)'c_0p(x),
$$

$$
\mathcal Ly=\frac1{r(x)}\left(\frac1{c_0^2p(x)}\frac{d^2y}{dt^2}+q(x)y\right).
$$

于是令

$$
\widetilde{\mathcal L}=\frac1{\widetilde r(t)}\left(\frac{d^2}{dt^2}+\widetilde q(t)\right),
$$

$$
\widetilde r(t)=c_0^2p(x(t))r(x(t))>0,
\qquad \widetilde q(t)=c_0^2p(x(t))q(x(t)).
$$

此后采用 $$\lambda=-\sigma$$ 的符号约定，特征值问题成为

$$
\widetilde{\mathcal L}y=-\lambda y
\quad\Longleftrightarrow\quad
\frac{d^2y}{dt^2}+(\lambda\widetilde r+\widetilde q)y=0.
$$

**编者校正：** 原稿在此直接把 $$\lambda$$ 换成 $$-\lambda$$，且混用变换前后的 $$r,q$$；这里明确改号，并去掉算子定义中多余的 $$y$$。

边界条件经代换、归一化后可写成

$$
\begin{cases}
Ky\vert _{x=a}+Ly'_x\vert _{x=a}=0,\\
My\vert _{x=b}+Ny'_x\vert _{x=b}=0
\end{cases}
\quad\Longrightarrow\quad
\begin{cases}
\cos\alpha\,y(0)-\sin\alpha\,y'_t(0)=0,\\
\cos\beta\,y(1)-\sin\beta\,y'_t(1)=0,
\end{cases}
$$

其中 $$0\le\alpha<\pi$$、$$0\le\beta<\pi$$，导数变换中的常数因子已吸收到边界系数中。
最后将 $$t$$ 重命名为 $$x$$，省去波浪号，得到 **Sturm–Liouville 问题（Sturm–Liouville problem）**：

$$
\begin{cases}
y''+(\lambda r(x)+q(x))y=0, & x\in[0,1],\\
\cos\alpha\,y(0)-\sin\alpha\,y'(0)=0,\\
\cos\beta\,y(1)-\sin\beta\,y'(1)=0.
\end{cases}
$$

设 $$\mathcal F=\mathbb R$$ 或 $$\mathbb C$$，$$X$$ 为 $$\mathcal F$$ 上的向量空间。
若映射 $$\langle\cdot,\cdot\rangle:X\times X\to\mathcal F$$ 满足：

① 实数域上 $$\langle a,b\rangle=\langle b,a\rangle$$；复数域上 $$\langle a,b\rangle=\overline{\langle b,a\rangle}$$；

② $$\langle\lambda_1a_1+\lambda_2a_2,b\rangle=\lambda_1\langle a_1,b\rangle+\lambda_2\langle a_2,b\rangle$$；

③ $$\langle a,a\rangle\ge0$$，等号当且仅当 $$a=0$$ 成立；

则称 $$(X,\langle\cdot,\cdot\rangle)$$ 为**内积空间（inner product space）**。
内积诱导的距离是

$$
d(f,g)=\sqrt{\langle f-g,f-g\rangle}.
$$

若每个 Cauchy 序列（Cauchy sequence）都在 $$X$$ 中收敛，则称 $$X$$ 完备（complete）。
完备内积空间称为**Hilbert 空间（Hilbert space）**。

**编者校正：** 原稿距离公式漏掉平方根；内积平方一般不满足三角不等式。

设 $$T:X\supseteq D(T)\to X$$，其中定义域 $$D(T)$$ 是线性子空间。
若

$$
T(\lambda a+\mu b)=\lambda T(a)+\mu T(b),
$$

则称 $$T$$ 为线性算子（linear operator）。
若对所有 $$a,b\in D(T)$$ 有 $$\langle Ta,b\rangle=\langle a,Tb\rangle$$，则称 $$T$$ 为对称算子（symmetric operator）。

> **例。** 在实向量空间 $$X=C[0,1]$$ 上取 $$\langle f,g\rangle=\int_0^1fg\,dx$$，令 $$T=d^2/dx^2$$。
>
> **编者校正：** 原稿定义域写成 $$\{f\in C^2[0,1]:f'(0)=f(0)=1\}$$，原图第68页也如此。
> 该集合不是线性空间，且没有控制右端点的边界项，所以原稿声称 $$T$$ 对称不成立。
> 无法从原稿确定本想写哪组条件；为展示其分部积分论证，下面明确改用齐次 Dirichlet 条件，而非将其冒充原文：
>
> $$
> D(T)=\{f\in C^2[0,1]:f(0)=f(1)=0\}.
> $$
>
> 对 $$f,g\in D(T)$$，
>
> $$
> \langle Tf,g\rangle=\int_0^1f''g\,dx
> =(f'g-fg')\big\vert _0^1+\int_0^1fg''\,dx
> =\langle f,Tg\rangle.
> $$
>
> 因而 $$T$$ 对称。
> 更一般地，取
>
> $$
> D_1=\left\{f\in C^2[0,1]:
> \begin{array}{l}
> \cos\alpha\,f(0)-\sin\alpha\,f'(0)=0,\\
> \cos\beta\,f(1)-\sin\beta\,f'(1)=0
> \end{array}\right\},
> $$
>
> 同样可验证两端的边界项分别为零，故 $$T$$ 在 $$D_1$$ 上也对称。

回到 Sturm–Liouville 问题，令

$$
\mathcal L=\frac1{r(x)}\left(\frac{d^2}{dx^2}+q(x)\right),
\qquad r,q\in C[0,1],\quad r>0,
$$

并配以上述两个分离边界条件。

> **定义。** 取实内积空间 $$X=C[0,1]$$，
>
> $$
> \langle f,g\rangle_r=\int_0^1r(x)f(x)g(x)\,dx,
> $$
>
> $$
> T=\frac1r\left(\frac{d^2}{dx^2}+q\right),
> \qquad D(T)=\{f\in C^2[0,1]:f\text{ 满足上述边界条件}\}.
> $$
>
> 分部积分可知 $$T$$ 对称。
> 注意 $$C[0,1]$$ 在这一内积范数下并不完备；讨论完备展开时使用其完备化 $$L^2_r[0,1]$$。

> **定理。** 对上述正则 Sturm–Liouville 问题：
>
> (1) 存在可数无穷多个特征值
>
> $$
> \lambda_1<\lambda_2<\cdots<\lambda_n<\cdots,\qquad\lambda_n\to+\infty.
> $$
>
> (2) 每个特征值的特征空间（eigenspace）均为一维；相应的特征函数（eigenfunction）$$\varphi(x,\lambda_n)$$ 在开区间 $$(0,1)$$ 内恰有 $$n-1$$ 个零点。
>
> (3) 不同特征值对应的特征函数正交（orthogonal）：
>
> $$
> \int_0^1r\varphi(x,\lambda_n)\varphi(x,\lambda_m)\,dx
> =\begin{cases}0,&n\ne m,\\\delta_n^2,&n=m,\end{cases}
> \qquad \delta_n>0.
> $$
>
> 该特征函数系完备（complete）：对 $$f\in C[0,1]$$，
>
> $$
> \int_0^1rf\varphi(x,\lambda_n)\,dx=0\quad\text{对所有 }n
> \quad\Longrightarrow\quad f\equiv0.
> $$
>
> 等价地，每个 $$f\in L^2_r[0,1]$$ 都有按加权 $$L^2$$ 范数收敛的展开
>
> $$
> f=\sum_{n=1}^{\infty}c_n\varphi(x,\lambda_n),
> \qquad c_n=\frac{\langle f,\varphi(\cdot,\lambda_n)\rangle_r}{\delta_n^2}.
> $$
>
> 若 $$f\in D(\mathcal L)$$，则该级数一致收敛。
>
> (4) 若 $$\lambda_m>\lambda_n$$，则 $$\varphi(\cdot,\lambda_n)$$ 的任意两个相邻零点之间，至少有一个 $$\varphi(\cdot,\lambda_m)$$ 的零点。
>
> **编者校正：** 原稿混用从 $$0$$、从 $$1$$ 开始的编号，并将零点数写成“$$[0,1]$$ 上有 $$n$$ 个”。
> 本节统一从 $$\lambda_1$$ 开始，计数只针对内零点；端点是否为零取决于边界条件。
> 一般连续函数的展开也不能无条件解释为逐点或一致收敛。
>
> **证明。** 取满足
>
> $$
> \varphi(0,\lambda)=\sin\alpha,\qquad\varphi'(0,\lambda)=\cos\alpha
> $$
>
> 的解。
> Picard 唯一性定理（Picard uniqueness theorem）保证该解唯一，并满足左端边界条件。
> 我们要找使它满足右端边界条件的 $$\lambda$$。
> 作 **Prüfer 变换（Prüfer transform）**：
>
> $$
> \varphi=\rho\sin\theta,\qquad\varphi'=\rho\cos\theta,
> \qquad\theta(0,\lambda)=\alpha\in[0,\pi).
> $$
>
> 非零解的 $$(\varphi,\varphi')$$ 不会同时为零，故 $$\rho>0$$，可连续选取角度 $$\theta$$。
> 局部有 $$\tan\theta=\varphi/\varphi'$$，但不能全局直接取反正切的主值。
> 计算得
>
> $$
> \theta'=\cos^2\theta+(\lambda r+q)\sin^2\theta.
> $$
>
> 因而
>
> $$
> \begin{cases}
> \theta'=\cos^2\theta+(\lambda r+q)\sin^2\theta,\\
> \theta(0,\lambda)=\alpha,
> \end{cases}
> \qquad
> \begin{cases}
> \rho'=\frac12\rho(1-\lambda r-q)\sin2\theta,\\
> \rho(0,\lambda)=1.
> \end{cases}
> $$
>
> 右端边界条件等价于 $$\theta(1,\lambda)=\beta+k\pi$$。

> **引理1。** 对固定 $$x\in(0,1]$$，$$\theta(x,\lambda)$$ 关于 $$\lambda$$ 为 $$C^1$$ 函数，且严格递增。
>
> **证明。** $$C^1$$ 性来自解对参数的光滑依赖。
> 记 $$z=\partial\theta/\partial\lambda$$，有
>
> $$
> \begin{cases}
> z'=(\lambda r+q-1)\sin2\theta\,z+r\sin^2\theta,\\
> z(0,\lambda)=0.
> \end{cases}
> $$
>
> 解得
>
> $$
> z(x,\lambda)=\int_0^x r(s)\sin^2\theta(s,\lambda)
> \exp\left(\int_s^x(\lambda r(t)+q(t)-1)\sin2\theta(t,\lambda)\,dt\right)ds>0.
> $$
>
> 严格正性是因为 $$\sin\theta$$ 不可能在非退化区间上恒为零。$$\square$$
>
> **编者校正：** 原稿变分方程中的 $$\sin\theta$$ 应为 $$\sin2\theta$$。

> **引理2。** 对任意 $$x_0\in(0,1]$$ 及任意 $$\lambda$$，都有 $$\theta(x_0,\lambda)>0$$。
>
> **证明。** 若 $$\alpha>0$$，由连续性，$$\theta$$ 起初为正；若 $$\alpha=0$$，则 $$\theta'(0,\lambda)=1$$，结论仍成立。
> 取 $$x_1>0$$ 使 $$\theta>0$$ 于 $$(0,x_1]$$。
> 若此后有零点，令
>
> $$
> x^*=\inf\{x\in(x_1,1]:\theta(x,\lambda)=0\}.
> $$
>
> 首次到达零点应满足 $$\theta'(x^*,\lambda)\le0$$，而方程给出 $$\theta'(x^*,\lambda)=1$$，矛盾。
> 故 $$\theta>0$$ 于整个 $$(0,1]$$。$$\square$$

> **引理3。** 对固定 $$x_0\in(0,1]$$，
>
> $$
> \theta(x_0,\lambda)\to0\quad(\lambda\to-\infty),
> \qquad\theta(x_0,\lambda)\to+\infty\quad(\lambda\to+\infty).
> $$
>
> **证明。** 取 $$m=\min r>0$$、$$M=\max q$$。
> 当 $$\lambda<0$$ 时，$$\lambda r+q\le\lambda m+M$$。

![角度函数 θ 随参数变化的行为及直线屏障](fig/ch05_fig_5_2_1.png)

> 取 $$0<\varepsilon<\pi/2$$，使 $$\alpha<\pi-\varepsilon$$。
> 令 $$A=(0,\pi-\varepsilon)$$、$$B=(x_0,\varepsilon)$$。
> 我们证明：$$\lambda$$ 充分负时，解曲线在 $$[0,x_0]$$ 上始终位于线段 $$AB$$ 下方。
> 若不然，设 $$x^*$$ 为首次交点，则
>
> $$
> \theta'(x^*,\lambda)\ge k_{AB}=\frac{2\varepsilon-\pi}{x_0}.
> $$
>
> 交点处 $$\varepsilon\le\theta(x^*,\lambda)\le\pi-\varepsilon$$。
> 当 $$\lambda m+M<0$$ 时，方程却给出
>
> $$
> \theta'(x^*,\lambda)\le1+(\lambda m+M)\sin^2\varepsilon.
> $$
>
> 右端随 $$\lambda\to-\infty$$ 趋于 $$-\infty$$，矛盾。
> 因而 $$0<\theta(x_0,\lambda)<\varepsilon$$，得到第一个极限。
>
> 原稿对第二个极限仅写“计算可得”。
> 沿前面的比较法可补明：当 $$\lambda\to+\infty$$ 时，$$\lambda r+q\ge\lambda m+\min q=:K_\lambda\to+\infty$$。
> 与 $$y''+K_\lambda y=0$$ 比较，$$\varphi$$ 在 $$(0,x_0)$$ 内的零点数趋于无穷。
> 而在 $$\theta=j\pi$$ 处总有 $$\theta'=1$$，每跨过一个零点，角度向上跨过一个整倍数 $$\pi$$，故第二个极限成立。$$\square$$

![由角度函数越过各水平线确定特征值](fig/ch05_fig_5_2_2.png)

由三个引理，每个正水平值 $$\beta+k\pi$$ 都唯一对应一个特征值。
为了与从 $$1$$ 开始的编号一致，写成

$$
\theta(1,\lambda_n)=
\begin{cases}
\beta+(n-1)\pi,&0<\beta<\pi,\\
n\pi,&\beta=0,
\end{cases}
\qquad n=1,2,\ldots.
$$

这给出全部特征值，且 $$\lambda_n\nearrow+\infty$$。
满足左端边界条件的初始向量都与 $$(\sin\alpha,\cos\alpha)$$ 共线，故每个特征空间为一维。

接着考察**零点**。
有

$$
\varphi(x^*,\lambda_n)=0\quad\Longleftrightarrow\quad\theta(x^*,\lambda_n)=j\pi
$$

以及

$$
\theta'(x^*,\lambda_n)
=\cos^2\theta(x^*,\lambda_n)+(\lambda_nr+q)\sin^2\theta(x^*,\lambda_n)=1.
$$

所以每个水平 $$j\pi$$ 只能被向上穿过一次。
从 $$\theta(0)=\alpha\in[0,\pi)$$ 和上述终值可知，内点恰好对应 $$j=1,\ldots,n-1$$，共 $$n-1$$ 个零点。
特别地，$$n=1$$ 时无内零点。
原稿此处角度导数中的正弦、余弦还漏了平方，现一并校正。

再考察不同特征函数的零点关系。
若 $$\lambda_m>\lambda_n$$，则

$$
\lambda_mr+q>\lambda_nr+q.
$$

由 Sturm 比较定理，低阶特征函数的两个相邻零点之间至少有一个高阶特征函数的零点。
对相邻两阶，设 $$n\ge2$$，$$\varphi(\cdot,\lambda_n)$$ 的内零点为

$$
0<x_1<\cdots<x_{n-1}<1.
$$

![相邻特征函数零点在区间上的交错示意](fig/ch05_fig_5_2_3.png)

原图采用从 $$0$$ 开始的编号，图中最后一个 $$x_n$$ 对应本文的 $$x_{n-1}$$。
每个 $$(x_k,x_{k+1})$$ 内至少有一个 $$\varphi(\cdot,\lambda_{n+1})$$ 的零点。
在 $$(0,x_1)$$ 内，因为

$$
\theta(x_1,\lambda_{n+1})>\theta(x_1,\lambda_n)=\pi,
\qquad\theta(0,\lambda_{n+1})=\alpha<\pi,
$$

也有一个零点。
最后，在 $$(x_{n-1},1)$$ 内，原稿用比较定理证明中的乘积差论证。
具体地，若高阶解在此无零点，可将两解在该区间内都取为正。
记 $$u=\varphi(\cdot,\lambda_n)$$、$$v=\varphi(\cdot,\lambda_{n+1})$$，则

$$
(u'v-uv')'=(\lambda_{n+1}-\lambda_n)ruv>0.
$$

左端 $$u'(x_{n-1})v(x_{n-1})\ge0$$，右端因共同的分离边界条件而有 $$(u'v-uv')(1)=0$$，矛盾。
所以最后一个区间也有零点。
结合总零点数，以上各区间恰有一个，得到严格交错。

正交性由对称性及特征值互异推出：

$$
-\lambda_n\langle\varphi_n,\varphi_m\rangle_r
=\langle T\varphi_n,\varphi_m\rangle_r
=\langle\varphi_n,T\varphi_m\rangle_r
=-\lambda_m\langle\varphi_n,\varphi_m\rangle_r.
$$

**证明范围说明：** 原稿到此结束证明，并未给出完备性及一致收敛性的证明。
上面保留了这些标准结论，但不能仅由正交性推出它们；其完整证明还需要正则 Sturm–Liouville 算子的谱理论。

## 5.3 周期 Sturm–Liouville 问题

考虑

$$
y''+(\lambda r+q)y=0,\qquad r,q\in C[0,1],\quad r>0.
$$

设 $$r,q$$ 可作连续的 $$1$$ 周期延拓，问是否存在非零的 $$1$$ 周期解。
更一般地，考虑 $$y''=f(x,y,y')$$，其中 $$f$$ 连续，关于 $$y,y'$$ 满足局部 Lipschitz 条件（local Lipschitz condition），关于 $$x$$ 为 $$1$$ 周期函数。

> **引理。** 若解满足
>
> $$
> y(0)=y(1),\qquad y'(0)=y'(1),
> $$
>
> 则它可延拓为 $$1$$ 周期解。
>
> **证明。** $$y(x+1)$$ 与 $$y(x)$$ 满足同一初值问题，由唯一性相等。
> 也可直接将 $$[0,1]$$ 上的解周期拼接；端点条件及方程的周期性保证拼接后仍为解。$$\square$$

考虑

$$
\mathcal L=\frac1r\left(\frac{d^2}{dx^2}+q\right),
\qquad X=C[0,1],\qquad\langle f,g\rangle_r=\int_0^1rfg\,dx,
$$

$$
D(\mathcal L)=\{f\in C^2[0,1]:f(0)=f(1),\ f'(0)=f'(1)\}.
$$

边界项相消，故 $$\mathcal L$$ 在该定义域上对称。
我们研究 $$\mathcal Ly=-\lambda y$$。

**编者校正：** 原稿取 $$X=C^2[0,1]$$，但仅有连续系数时 $$\mathcal Lf$$ 一般只连续，未必仍属 $$C^2$$；这里改用 $$C[0,1]$$，二阶可微性放在算子定义域中。

**特殊情形。** $$r\equiv1$$、$$q\equiv0$$ 时，直接解方程可得：$$\lambda=0$$ 对应常数解，$$\lambda=(2k\pi)^2$$（$$k\ge1$$）对应 $$\cos2k\pi x$$、$$\sin2k\pi x$$，其余参数没有非零 $$1$$ 周期解。

> **定理（周期 Sturm–Liouville 问题）。**
>
> 本节独立采用从 $$\lambda_0$$ 开始、按重数排列的编号。
>
> (1) 特征值可列为
>
> $$
> \lambda_0<\lambda_1\le\lambda_2<\lambda_3\le\lambda_4<\cdots
> <\lambda_{2k-1}\le\lambda_{2k}<\cdots,\qquad\lambda_j\to+\infty.
> $$
>
> (2) $$\lambda_0$$ 的特征空间为一维。
>
> (3) 若 $$\lambda_{2k-1}<\lambda_{2k}$$，则两者的特征空间各为一维。
>
> (4) 若 $$\lambda_{2k-1}=\lambda_{2k}=\lambda$$，则 $$\lambda$$ 的特征空间为二维。
>
> (5) 最低特征值对应的非零特征函数在 $$[0,1)$$ 无零点；对应 $$\lambda_{2k-1}$$ 或 $$\lambda_{2k}$$ 的任一非零特征函数在 $$[0,1)$$ 恰有 $$2k$$ 个零点。
>
> (6) 不同特征值对应的特征函数正交；在每个二维特征空间中选取正交基后，全部特征函数构成 $$L^2_r[0,1]$$ 中的完备正交系。

**证明：第一步，重写边界条件。** 取基本解 $$\varphi,\psi$$，初值为

$$
\begin{pmatrix}\varphi(0)\\\varphi'(0)\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix},
\qquad
\begin{pmatrix}\psi(0)\\\psi'(0)\end{pmatrix}=\begin{pmatrix}0\\1\end{pmatrix}.
$$

任一解可写成 $$y=c_1\varphi+c_2\psi$$。
代入周期边界条件，得

$$
\begin{cases}
c_1\varphi(0)+c_2\psi(0)=c_1\varphi(1)+c_2\psi(1),\\
c_1\varphi'(0)+c_2\psi'(0)=c_1\varphi'(1)+c_2\psi'(1),
\end{cases}
$$

$$
A(\lambda)\begin{pmatrix}c_1\\c_2\end{pmatrix}=0,
\qquad A(\lambda)=\begin{pmatrix}
1-\varphi(1,\lambda)&-\psi(1,\lambda)\\
-\varphi'(1,\lambda)&1-\psi'(1,\lambda)
\end{pmatrix}.
$$

存在非零系数向量当且仅当 $$\det A=0$$。
由 $$W(\varphi,\psi)=1$$，

$$
\Delta=\det A
=1-\varphi-\psi'+\varphi\psi'-\varphi'\psi
=2-\varphi-\psi',
$$

这里右端各函数均在 $$x=1$$ 处取值。
令

$$
f(\lambda)=\varphi(1,\lambda)+\psi'(1,\lambda),
$$

则 $$\lambda$$ 是周期特征值当且仅当 $$f(\lambda)=2$$。
此外，存在两个线性无关的周期解当且仅当

$$
A(\lambda)=0
\quad\Longleftrightarrow\quad
\varphi(1)=1,\quad\psi(1)=0,\quad\varphi'(1)=0,\quad\psi'(1)=1.
$$

**编者校正：** 原稿行列式展开把 $$-\varphi-\psi'$$ 误写成 $$-\psi-\varphi'$$；最终的 $$2-\varphi-\psi'$$ 是正确的。

**第二步，准备两个分离边值问题。** 对

$$
\begin{cases}
y''+(\lambda r+q)y=0,\\
y(0)=y(1)=0
\end{cases}\quad\text{（I）}
$$

由上一节定理可得 $$\mu_0<\mu_1<\cdots\to+\infty$$，对应解为 $$\psi(x,\mu_j)$$。
对

$$
\begin{cases}
y''+(\lambda r+q)y=0,\\
y'(0)=y'(1)=0
\end{cases}\quad\text{（II）}
$$

可得 $$\nu_0<\nu_1<\cdots\to+\infty$$，对应解为 $$\varphi(x,\nu_j)$$。
这里为沿用周期问题原稿的记号，$$\mu_j,\nu_j$$ 从 $$0$$ 开始；对应特征函数在 $$(0,1)$$ 内有 $$j$$ 个零点。

**第三步，研究 $$f$$ 的取值。**

> **引理。**
>
> $$
> \nu_0\le\mu_0,\qquad f(\nu_0)\ge2,\qquad
> f(\mu_{2j+1})\ge2,\qquad f(\mu_{2j})\le-2.
> $$
>
> **证明。** 在 $$x=1$$ 处，
>
> $$
> 1=\varphi(1,\lambda)\psi'(1,\lambda)-\varphi'(1,\lambda)\psi(1,\lambda).
> $$
>
> 当 $$\lambda=\nu_0$$ 时，$$\varphi'(1,\nu_0)=0$$，故 $$\varphi(1,\nu_0)\psi'(1,\nu_0)=1$$。
> 当 $$\lambda=\mu_j$$ 时，$$\psi(1,\mu_j)=0$$，同样有 $$\varphi(1,\mu_j)\psi'(1,\mu_j)=1$$。
> 因而
>
> $$
> f(\mu_j)=\psi'(1,\mu_j)+\frac1{\psi'(1,\mu_j)}.
> $$

![Dirichlet 特征函数在右端点的导数符号](fig/ch05_fig_5_3_1.png)

由 $$\psi'(0,\mu_j)=1$$ 及 $$\psi(\cdot,\mu_j)$$ 的内零点数为 $$j$$，可知

$$
\psi'(1,\mu_{2j})<0\quad\Longrightarrow\quad f(\mu_{2j})\le-2,
$$

$$
\psi'(1,\mu_{2j+1})>0\quad\Longrightarrow\quad f(\mu_{2j+1})\ge2.
$$

另一方面，

$$
f(\nu_0)=\varphi(1,\nu_0)+\frac1{\varphi(1,\nu_0)}.
$$

最低阶 Neumann 特征函数无零点，且 $$\varphi(0,\nu_0)=1$$，故 $$\varphi(1,\nu_0)>0$$，从而 $$f(\nu_0)\ge2$$。
若 $$\nu_0>\mu_0$$，则 $$\psi(\cdot,\mu_0)$$ 的两个端点零点与严格比较定理迫使 $$\varphi(\cdot,\nu_0)$$ 在 $$(0,1)$$ 有零点，矛盾。$$\square$$

**第四步，研究 $$f'$$。** 有

$$
f'(\lambda)=\frac{\partial\varphi}{\partial\lambda}(1,\lambda)
+\frac{\partial\psi'}{\partial\lambda}(1,\lambda).
$$

对初值问题关于 $$\lambda$$ 求导：

$$
\begin{cases}
\varphi''+(\lambda r+q)\varphi=0,\\
\varphi(0,\lambda)=1,\\
\varphi'(0,\lambda)=0
\end{cases}
\quad\Longrightarrow\quad
\begin{cases}
(\partial_\lambda\varphi)''+(\lambda r+q)\partial_\lambda\varphi=-r\varphi,\\
\partial_\lambda\varphi(0,\lambda)=0,\\
(\partial_\lambda\varphi)'(0,\lambda)=0.
\end{cases}
$$

记 $$u=\partial_\lambda\varphi$$。
由常数变易法及 $$W=1$$，

$$
u=c_1\varphi+c_2\psi
-\varphi(x)\int_0^x\psi(s)(-r(s)\varphi(s))\,ds
+\psi(x)\int_0^x\varphi(s)(-r(s)\varphi(s))\,ds.
$$

**编者校正：** 原稿此处用 $$W_1/W_2$$、$$W_2/W_1$$ 作为常数变易系数，分母错误；应统一除以 $$W$$，这里直接代入 $$W=1$$。

由 $$u(0)=u'(0)=0$$，得 $$c_1=c_2=0$$，从而

$$
\partial_\lambda\varphi(1,\lambda)
=\int_0^1[\varphi(1)\psi(s)-\psi(1)\varphi(s)]r(s)\varphi(s)\,ds.
$$

同理，

$$
\partial_\lambda\psi'(1,\lambda)
=\int_0^1[\varphi'(1)\psi(s)-\psi'(1)\varphi(s)]r(s)\psi(s)\,ds.
$$

相加得到

$$
f'(\lambda)=\int_0^1[a\psi^2+b\psi\varphi+c\varphi^2]r\,ds,
$$

$$
a=\varphi'(1,\lambda),\qquad b=\varphi(1,\lambda)-\psi'(1,\lambda),
\qquad c=-\psi(1,\lambda).
$$

注意

$$
\begin{aligned}
b^2-4ac
&=\varphi^2(1)+\psi'^2(1)-2\varphi(1)\psi'(1)+4\varphi'(1)\psi(1)\\
&=\varphi^2(1)+\psi'^2(1)+2\varphi(1)\psi'(1)-4\\
&=f(\lambda)^2-4.
\end{aligned}
$$

当 $$f(\lambda)=2$$ 时，$$b^2-4ac=0$$。
若 $$c\ne0$$，被积二次型可配方为

$$
a\psi^2+b\psi\varphi+c\varphi^2
=c\left(\varphi+\frac b{2c}\psi\right)^2,
$$

故

$$
-\psi(1,\lambda)>0\Longrightarrow f'(\lambda)>0,
\qquad
-\psi(1,\lambda)<0\Longrightarrow f'(\lambda)<0.
$$

若 $$c=0$$，则 $$b=0$$，此时 $$f'=a\int_0^1r\psi^2\,ds$$，其符号由 $$a$$ 决定。
因此，无论哪种情形都有

$$
f'(\lambda)=0\quad\Longleftrightarrow\quad a=b=c=0
\quad\Longleftrightarrow\quad A(\lambda)=0.
$$

换言之，在周期特征值处，$$f'=0$$ 当且仅当特征空间为二维。

**编者校正：** 原稿用 $$c\ge0$$、$$c\le0$$ 同时推断 $$f'$$ 符号，遗漏 $$c=0$$ 时 $$a$$ 可非零的情形；该遗漏恰会影响后面的单特征值分支。

对于满足 $$f(\lambda)=2$$ 且 $$\lambda\ne\mu_j$$ 的点，还有

$$
\lambda<\mu_0\quad\Longrightarrow\quad\psi(1,\lambda)>0
\quad\Longrightarrow\quad f'(\lambda)<0,
$$

$$
\mu_0<\lambda<\mu_1\quad\Longrightarrow\quad\psi(1,\lambda)<0
\quad\Longrightarrow\quad f'(\lambda)>0,
$$

$$
\lambda\in(\mu_j,\mu_{j+1})\quad\Longrightarrow\quad(-1)^jf'(\lambda)>0.
$$

**编者校正：** 原稿第二行的 $$\psi(1,\lambda)>0$$ 以及第三行的不等号均相反；由 $$\psi$$ 的零点数和上面的配方可确定正确符号。

原稿还指出：若 $$f(\mu_{2j+1})=2$$ 且 $$f'(\mu_{2j+1})=0$$，则 $$f''(\mu_{2j+1})<0$$。
为说明该计算，记该参数处

$$
I=\int_0^1r\varphi^2\,dx,\qquad J=\int_0^1r\varphi\psi\,dx,
\qquad K=\int_0^1r\psi^2\,dx.
$$

此时单周期基本矩阵 $$M=\begin{pmatrix}\varphi(1)&\psi(1)\\\varphi'(1)&\psi'(1)\end{pmatrix}$$ 等于单位矩阵，参数变分给出

$$
M'=\begin{pmatrix}J&K\\-I&-J\end{pmatrix}.
$$

由 $$\det M\equiv1$$ 的二阶展开，

$$
f''=\operatorname{tr}M''=2(J^2-IK)<0,
$$

最后的严格不等式来自 Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）及 $$\varphi,\psi$$ 线性无关。
这是对原稿“计算可得”的补充计算。

**第五步，特征值的存在性。** 结合以上取值与穿越方向，得到

$$
\nu_0\le\lambda_0<\mu_0<\lambda_1\le\mu_1\le\lambda_2
<\mu_2<\lambda_3\le\mu_3\le\lambda_4<\cdots.
$$

![周期特征值由判别函数与水平线相交确定](fig/ch05_fig_5_3_2.png)

**情形1。** 若 $$f(\mu_{2j+1})>2$$，则

$$
\mu_{2j}<\lambda_{2j+1}<\mu_{2j+1}<\lambda_{2j+2}<\mu_{2j+2}.
$$

每侧交点均唯一，因为该侧所有 $$f=2$$ 的交点处导数非零且方向相同。

**情形2。** 若 $$f(\mu_{2j+1})=2$$，再分两类。

**情形2.1。** $$f'(\mu_{2j+1})\ne0$$。
若其为正，则取 $$\lambda_{2j+1}=\mu_{2j+1}$$，并在 $$(\mu_{2j+1},\mu_{2j+2})$$ 找到唯一的 $$\lambda_{2j+2}$$。
二者的 $$f'$$ 均非零，故特征空间都是一维。
若导数为负，则左右对调：$$\lambda_{2j+2}=\mu_{2j+1}$$，而 $$\lambda_{2j+1}\in(\mu_{2j},\mu_{2j+1})$$。

![单特征值位于 Dirichlet 特征值处的局部示意](fig/ch05_fig_5_3_3.png)

**图示说明：** 保留原稿示意图；曲线的准确穿越方向以已校正的 $$f'$$ 符号及正文为准。

**情形2.2。** $$f'(\mu_{2j+1})=0$$。
此时特征空间为二维，且 $$f''<0$$，令

$$
\lambda_{2j+1}=\mu_{2j+1}=\lambda_{2j+2}.
$$

在 $$(\mu_{2j},\mu_{2j+1})\cup(\mu_{2j+1},\mu_{2j+2})$$ 中，没有其他满足 $$f=2$$ 的点。
因此，两相邻特征值不等时各为单特征值，相等时对应二维特征空间。

**第六步，零点个数。** 以下用 $$u(x,\lambda)$$ 表示任意非零周期特征函数，避免与第一步中固定初值的基本解 $$\varphi$$ 混淆；该基本解本身未必周期。

> **引理。** 每个非零周期特征函数在 $$[0,1)$$ 内的零点个数为偶数。
>
> **证明。** 零点不能在紧区间内聚集，所以只有有限个；每个零点均为单零点。
> 若 $$u(0)=0$$，则 $$u(1)=0$$ 且 $$u'(0)=u'(1)$$，一个周期后过零方向相同，故半开区间内有偶数个零点。
> 若 $$u(0)\ne0$$，则 $$u(1)=u(0)$$，每经过一个单零点符号反转，因此零点数同样为偶数。$$\square$$

最低特征函数 $$u(\cdot,\lambda_0)$$ 若有零点，就至少有两个。
由于 $$\lambda_0<\mu_0$$，比较定理会迫使 $$\psi(\cdot,\mu_0)$$ 在这两个零点之间有内零点，与最低 Dirichlet 特征函数无内零点矛盾。

对 $$\lambda_{2j+1}$$、$$\lambda_{2j+2}$$，有

$$
\mu_{2j}<\lambda_{2j+1}\le\mu_{2j+1}\le\lambda_{2j+2}<\mu_{2j+2}.
$$

对应的 Dirichlet 特征函数 $$\psi(\cdot,\mu_{2j})$$、$$\psi(\cdot,\mu_{2j+1})$$、$$\psi(\cdot,\mu_{2j+2})$$ 在 $$(0,1)$$ 分别有 $$2j$$、$$2j+1$$、$$2j+2$$ 个零点。
与两侧函数比较可得任一上述周期特征函数在 $$[0,1)$$ 的零点数 $$N$$ 满足

$$
2j+1\le N\le2j+3.
$$

下界来自最低比较函数在 $$[0,1]$$ 的 $$2j+1$$ 个相邻零点区间；上界来自周期特征函数的相邻零点区间，每个都必须含有最高比较函数的零点。
结合 $$N$$ 为偶数，得到 $$N=2j+2$$。$$\square$$

正交性仍由对称性得到。
**证明范围说明：** 与上一节相同，原稿没有给出完备性的证明；这里保留结论并明确其证明缺口。

## 5.4 非线性常微分方程的边值问题

考虑

$$
\begin{cases}
y''=f(x,y,y'),\\
y(0)=a,\quad y(1)=b,
\end{cases}
$$

其中 $$f$$ 连续，关于 $$y,y'$$ 满足 Lipschitz 条件。

### 5.4.1 打靶法

**打靶法（shooting method）**的思路是先指定初始斜率 $$s$$，解初值问题

$$
\begin{cases}
y''=f(x,y,y'),\\
y(0)=a,\quad y'(0)=s,
\end{cases}
\quad\Longrightarrow\quad\varphi(x,s),
$$

再选择 $$s$$，使 $$\varphi(1,s)=b$$。
令 $$F(s)=\varphi(1,s)-b$$。

> **定理。** 若对参数区间 $$[s_2,s_1]$$ 内每个 $$s$$，上述初值解都存在于 $$[0,1]$$，且 $$F(s_1)F(s_2)<0$$，则存在 $$s^*\in(s_2,s_1)$$，使 $$\varphi(\cdot,s^*)$$ 满足边值问题。
>
> 这是解对初值的连续依赖与介值定理的直接推论；若某端点已有 $$F=0$$，也立即得到解。

> **例。**
>
> $$
> \begin{cases}
> x''(t)=\arctan x(t),\quad t\in[0,1],\\
> x(0)=0,\quad x(1)=1.
> \end{cases}
> $$
>
> 考虑初值问题
>
> $$
> \begin{cases}
> x''=\arctan x,\\
> x(0)=0,\quad x'(0)=\lambda,
> \end{cases}
> $$
>
> 记其解为 $$\varphi(t,\lambda)$$。
> 由延拓定理及 $$\vert \arctan x\vert \le\pi/2$$，解存在于整个 $$[0,1]$$。
> 令 $$F(\lambda)=\varphi(1,\lambda)-1$$。
> 当 $$\lambda=0$$ 时，解为 $$x\equiv0$$，故 $$F(0)=-1<0$$。
>
> 当 $$\lambda=1$$ 时，令
>
> $$
> T=\sup\{t_0\in[0,1]:x(t)\ge0\text{ 对所有 }t\in[0,t_0]\}.
> $$
>
> 因 $$x'(0)=1$$，有 $$T>0$$。
> 在 $$[0,T]$$ 上，$$x''\ge0$$，所以 $$x'(t)\ge1$$，并且
>
> $$
> x(t)-x(0)=\int_0^t x'(s)\,ds\ge t.
> $$
>
> 特别地，$$x(T)\ge T>0$$，由连续性知 $$T=1$$。
> 因而 $$x(1)\ge1$$，即 $$F(1)\ge0$$。
> 由介值定理，存在 $$\lambda^*\in[0,1]$$ 使 $$F(\lambda^*)=0$$，所求边值问题有解。$$\square$$

### 5.4.2 周期边值问题

考虑

$$
\begin{cases}
y''=f(x,y,y'),\\
y(0)=y(1),\quad y'(0)=y'(1),
\end{cases}
\qquad f(x+1,\cdot,\cdot)=f(x,\cdot,\cdot).
$$

对初值问题

$$
\begin{cases}
y''=f(x,y,y'),\\
y(0)=\alpha,\quad y'(0)=\beta,
\end{cases}
$$

记解为 $$\varphi(x,\alpha,\beta)$$。
在解可延拓到 $$x=1$$ 的初值集合上，定义**Poincaré 映射（Poincaré map）**

$$
P(\alpha,\beta)=\begin{pmatrix}\varphi(1,\alpha,\beta)\\\varphi'(1,\alpha,\beta)\end{pmatrix}.
$$

所求条件是

$$
\begin{cases}
\varphi(1,\alpha,\beta)=\alpha,\\
\varphi'(1,\alpha,\beta)=\beta,
\end{cases}
\quad\Longleftrightarrow\quad
P(\alpha,\beta)=\begin{pmatrix}\alpha\\\beta\end{pmatrix},
$$

即寻找 $$P$$ 的不动点（fixed point）。

**寻找不动点的方法：**

(1) Banach 不动点定理（Banach fixed-point theorem）：在完备空间的适当闭子集上验证压缩性。

(2) Brouwer 不动点定理（Brouwer fixed-point theorem）：若 $$D\subset\mathbb R^2$$ 非空、紧且凸，且 $$P:D\to D$$ 连续，则存在不动点。

(3) 隐函数定理（implicit function theorem）：在已知解附近作局部延拓。

> **例。** 考虑
>
> $$
> x''+\omega_0^2x=p(t)+\varepsilon f(t,x,x'),
> \qquad\omega_0>0,\quad\frac{\omega_0}{2\pi}\notin\mathbb Z,
> $$
>
> 其中 $$p$$ 连续且为 $$1$$ 周期函数，$$f$$ 关于 $$t$$ 为 $$1$$ 周期函数。
> 为应用以下隐函数定理，补设 $$f$$ 连续且关于 $$(x,x')$$ 为 $$C^1$$，相应偏导数连续。
> 当 $$\vert \varepsilon\vert $$ 足够小时，方程有 $$1$$ 周期解。
>
> **证明。** 给定 $$x(0)=x_0$$、$$x'(0)=v_0$$，记唯一解为 $$\varphi(t;x_0,v_0,\varepsilon)$$。
> 我们要求
>
> $$
> \begin{cases}
> \varphi(1;x_0,v_0,\varepsilon)=x_0,\\
> \varphi'(1;x_0,v_0,\varepsilon)=v_0.
> \end{cases}
> $$
>
> 令
>
> $$
> F(x_0,v_0,\varepsilon)=\varphi(1;x_0,v_0,\varepsilon)-x_0,
> \qquad
> G(x_0,v_0,\varepsilon)=\varphi'(1;x_0,v_0,\varepsilon)-v_0.\qquad(*)
> $$
>
> 当 $$\varepsilon=0$$ 时，可显式解得
>
> $$
> x(t;x_0,v_0,0)=x_0\cos\omega_0t+\frac{v_0}{\omega_0}\sin\omega_0t
> +\frac1{\omega_0}\int_0^t p(s)\sin\omega_0(t-s)\,ds.
> $$
>
> 代入 $$(*)$$，关于 $$(x_0,v_0)$$ 的系数矩阵为
>
> $$
> \begin{pmatrix}
> \cos\omega_0-1&\sin\omega_0/\omega_0\\
> -\omega_0\sin\omega_0&\cos\omega_0-1
> \end{pmatrix},
> \qquad\Delta=2(1-\cos\omega_0)>0.
> $$
>
> 所以存在唯一 $$(x_0^*,v_0^*)$$ 使 $$F=G=0$$。
> 在 $$(x_0^*,v_0^*,0)$$ 处，
>
> $$
> \det\frac{\partial(F,G)}{\partial(x_0,v_0)}=\Delta\ne0.
> $$
>
> 由解对初值和参数的光滑依赖以及隐函数定理，在 $$\varepsilon=0$$ 的某邻域内存在 $$x_0(\varepsilon),v_0(\varepsilon)$$，使
>
> $$
> F(x_0(\varepsilon),v_0(\varepsilon),\varepsilon)=0,
> \qquad G(x_0(\varepsilon),v_0(\varepsilon),\varepsilon)=0.
> $$
>
> 它们给出所需的 $$1$$ 周期解。$$\square$$
>
> **编者校正：** 原稿只写 Lipschitz 条件不足以直接保证此处的 $$C^1$$ 隐函数论证；已补明所需光滑性，并将 Jacobian 矩阵与其行列式区分。

> **例。** 当 $$\vert C\vert >\frac12$$ 时，方程
>
> $$
> x''+x+C\arctan x=\sin t
> $$
>
> 有 $$2\pi$$ 周期解。
>
> **证明：第一步，建立打靶函数。**
> 原稿旁注：齐次方程 $$x''+x=0$$ 的基本解为 $$\sin t,\cos t$$，且
>
> $$
> W(t)=\begin{vmatrix}\sin t&\cos t\\\cos t&-\sin t\end{vmatrix}=-1.
> $$
>
> 取初值解 $$\varphi_b$$，使 $$\varphi_b(0)=0$$、$$\varphi_b'(0)=b$$。
> 方程右端关于状态至多线性增长，故该解可全局延拓。
> 函数 $$-\varphi_b(-t)$$ 满足同一方程和同一初值，由唯一性
>
> $$
> \varphi_b(t)=-\varphi_b(-t).
> $$
>
> 因而 $$\varphi_b$$ 为奇函数、$$\varphi_b'$$ 为偶函数。
> 令
>
> $$
> f(b)=\varphi_b(\pi)-\varphi_b(-\pi).
> $$
>
> 只要 $$f(b)=0$$，两端函数值相等，导数又自动相等，故由周期延拓引理得到 $$2\pi$$ 周期解。
>
> **第二步，研究 $$f$$ 的符号。** 由常数变易法，
>
> $$
> \varphi_b(t)=b\sin t+\int_0^t\sin(t-s)
> [\sin s-C\arctan\varphi_b(s)]\,ds.
> $$
>
> 原稿旁注的展开形式应为
>
> $$
> \begin{aligned}
> \varphi_b(t)=b\sin t
> &+\sin t\int_0^t\cos s[\sin s-C\arctan\varphi_b(s)]\,ds\\
> &-\cos t\int_0^t\sin s[\sin s-C\arctan\varphi_b(s)]\,ds,
> \end{aligned}
> $$
>
> 这里用了 $$\sin(t-s)=\sin t\cos s-\cos t\sin s$$。
> 代入 $$t=\pm\pi$$，得
>
> $$
> f(b)=\int_{-\pi}^{\pi}\sin^2s\,ds
> -C\int_{-\pi}^{\pi}\sin s\arctan\varphi_b(s)\,ds
> =\pi-C\int_{-\pi}^{\pi}\sin s\arctan\varphi_b(s)\,ds.
> $$
>
> 沿原稿的分区积分法，记 $$h_b(s)=\sin s\arctan\varphi_b(s)$$，则
>
> $$
> \begin{aligned}
> \int_{-\pi}^{\pi}h_b(s)\,ds
> &=\int_{-\pi}^{-\pi+\varepsilon}h_b
> +\int_{-\pi+\varepsilon}^{-\varepsilon}h_b
> +\int_{-\varepsilon}^{\varepsilon}h_b
> +\int_{\varepsilon}^{\pi-\varepsilon}h_b
> +\int_{\pi-\varepsilon}^{\pi}h_b\\
> &=\int_{-\pi+\varepsilon}^{-\varepsilon}h_b
> +\int_{\varepsilon}^{\pi-\varepsilon}h_b+O(\varepsilon).
> \end{aligned}
> $$
>
> 由于 $$\vert \arctan z\vert \le\pi/2$$，积分式给出在 $$[-\pi,\pi]$$ 上关于 $$b$$ 一致的估计
>
> $$
> \varphi_b(t)=b\sin t+O(1).
> $$
>
> 固定 $$0<\varepsilon<\pi/2$$，当 $$b\to+\infty$$ 时，$$\varphi_b\to+\infty$$ 在 $$[\varepsilon,\pi-\varepsilon]$$ 上一致成立，因此
>
> $$
> \int_{\varepsilon}^{\pi-\varepsilon}\sin s\arctan\varphi_b(s)\,ds
> =\frac\pi2\int_{\varepsilon}^{\pi-\varepsilon}\sin s\,ds+o_b(1)
> =\pi\cos\varepsilon+o_b(1).
> $$
>
> 由奇对称性，负半轴上的积分相同。
> 因此，对固定 $$\varepsilon$$，
>
> $$
> f(b)=\pi(1-2C\cos\varepsilon)+O(\varepsilon)+o_b(1)
> \qquad(b\to+\infty).
> $$
>
> 先令 $$b\to+\infty$$，再令 $$\varepsilon\to0$$，得
>
> $$
> \lim_{b\to+\infty}f(b)=\pi(1-2C).
> $$
>
> 同理，当 $$b\to-\infty$$ 时，正半轴上的反正切趋于 $$-\pi/2$$，从而
>
> $$
> \lim_{b\to-\infty}f(b)=\pi(1+2C).
> $$
>
> 若 $$\vert C\vert >1/2$$，两个极限异号。
> 由 $$f$$ 连续及打靶法，存在 $$b^*$$ 使 $$f(b^*)=0$$，从而得到周期解。$$\square$$
>
> **编者校正：** 核对原图第84页后，原稿确有三处错误：应比较 $$-\varphi_b(-t)$$ 而非 $$-\varphi_b(t)$$；常数变易展开的最后一项应为负号；末式 $$\pi(1-2\cos C)$$ 应按上述极限改为 $$\pi(1-2C\cos\varepsilon)$$（随后令 $$\varepsilon\to0$$）。
> 原稿的 $$O(s)$$ 未说明极限参数，现改为固定 $$\varepsilon$$ 时的 $$o_b(1)$$，并补出 $$b\to-\infty$$ 分支，保留原有分区积分与打靶证明路线。
