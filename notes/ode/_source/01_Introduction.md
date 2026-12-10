---
layout: note
kind: note
title: "第1章　绪论"
course: ode
order: 1
date: 2026-10-26
---

本章从常微分方程及其古典解的定义出发，介绍一阶方程的常用初等解法，包括恰当方程、分离变量法、积分因子法、隐式方程与参数法，并讨论 Bernoulli 方程、Riccati 方程等典型例子。

## 1.1 什么是常微分方程

> **定义：常微分方程（ordinary differential equation，简称 ODE）。**
> 设 $$F$$ 为给定函数，$$x\in\mathbb{R}$$，未知函数为 $$y(x)\colon I\subseteq\mathbb{R}\to V\subseteq\mathbb{R}^m$$，其中 $$m<\infty$$。形如
>
> $$
> F(x, y(x), y'(x), \dots, y^{(n)}(x)) = 0
> $$
>
> 的方程称为常微分方程；若其中出现的最高阶导数为 $$y^{(n)}$$，则称其阶数（order）为 $$n$$。

> **定义：古典解（classical solution）。**
> 设
>
> $$
> \varphi(x)\colon J\subseteq\mathbb{R}\to V,\quad \varphi\in D^n(J),
> $$
>
> 其中 $$D^n(J)$$ 表示在 $$J$$ 上 $$n$$ 次可微的函数类。若对每个 $$x\in J$$ 都有
>
> $$
> F(x, \varphi(x), \varphi'(x), \dots, \varphi^{(n)}(x)) = 0,
> $$
>
> 则称 $$\varphi$$ 为方程的古典解。

> **注。** 若 $$F$$ 满足隐函数定理（implicit function theorem）的条件，特别是在所考察点对最高阶导数变量的偏导数不为零，则可在该点附近将方程写成
>
> $$
> y^{(n)} = f(x, y, y', \dots, y^{(n-1)}).
> $$

**例 1.5 的补充说明：长期行为（long-time behavior）。**

![指数增长方程在增长率为正、负与零时的解](fig/ch01_fig_1_1_1.png)

$$r = 0$$ 是一个**分岔点（bifurcation point）**。

> **定义：通解（general solution）。**
> 对于方程 $$F(x, y, y', \dots, y^{(n)}) = 0$$，若 $$\varphi(x, C_1, \dots, C_n)$$ 是它的解，且 $$C_i$$ 是相互独立的参数（independent parameters），则称 $$\varphi$$ 为通解。
>
> 这里，参数相互独立是指
>
> $$
> \det\frac{\partial(\varphi, \varphi', \dots, \varphi^{(n-1)})}{\partial(C_1, C_2, \dots, C_n)} \neq 0.
> $$

> **注。** 若 $$\varphi$$ 是通解，则在上述行列式非零的参数点附近，由反函数定理（inverse function theorem），对于相应初值附近的任意初始数据
>
> $$
> (y(0), y'(0), \dots, y^{(n-1)}(0)) = (a_0, a_1, \dots, a_{n-1}),
> $$
>
> 都可以局部选取参数 $$C_i$$，使 $$\varphi(x, C_1, \dots, C_n)$$ 解相应的初值问题（initial value problem，简称 IVP）。这里的结论是局部的，并不保证一个参数表达式覆盖所有初值。

## 1.2 常微分方程的显式求解

### 1.2.1 恰当方程

考虑方程 $$P(x,y)\,dx + Q(x,y)\,dy = 0$$。

> **定义：总积分（general integral）。**
> 若存在 $$\Phi(x,y)\in C^1$$，使得
>
> $$
> d\Phi = P(x,y)\,dx + Q(x,y)\,dy,
> $$
>
> 则称该方程为**恰当方程（exact equation）**，称 $$\Phi$$ 为方程的总积分。其解由等值线
>
> $$
> \Phi(x,y) = C
> $$
>
> 给出。

> **引理（恰当方程的判别）。** 原笔记注明“证明见 PDF”，此处未附证明。
>
> 假设 $$P$$、$$Q$$ 及 $$\dfrac{\partial P}{\partial y}$$、$$\dfrac{\partial Q}{\partial x}$$ 在一个单连通区域（simply connected domain）内连续，则方程恰当当且仅当
>
> $$
> \frac{\partial P}{\partial y} = \frac{\partial Q}{\partial x}.
> $$
>
> 此时，若从 $$(x_0,y_0)$$ 先水平、再竖直到达 $$(x,y)$$ 的折线路径位于区域内，则可取
>
> $$
> \Phi(x,y) = \int_{x_0}^{x} P(s,y_0)\,ds + \int_{y_0}^{y} Q(x,\theta)\,d\theta + C.
> $$
>
> 对一般的单连通区域，可沿区域内连接两点的任意分段光滑路径积分。

> **注。** 这与下面的结论相对应：在上述单连通区域与连续性假设下，曲线积分 $$\int_\gamma P\,dx + Q\,dy$$ 与路径无关，当且仅当 $$\dfrac{\partial P}{\partial y} = \dfrac{\partial Q}{\partial x}$$。

### 1.2.2 分离变量法

若 $$P(x,y) = X(x)\,Y(y)$$，$$Q(x,y) = X_1(x)\,Y_1(y)$$，则在 $$X_1(x)Y(y)\neq0$$ 的区域内，可将方程改写为

$$
\frac{X(x)}{X_1(x)}\,dx + \frac{Y_1(y)}{Y(y)}\,dy = 0.
$$

改写后的方程显然是恰当的，这就是分离变量法（separation of variables）。除法可能遗漏解，因此还须回到原方程检查：若 $$X_1(a_1)=0$$，则竖直直线 $$x=a_1$$ 是微分形式方程的积分曲线；若 $$Y(b_1)=0$$，则 $$y\equiv b_1$$ 是常值解。注意应检查的是被除去的 $$Y(y)$$，而不是 $$Y_1(y)$$；竖直积分曲线也不是以 $$x$$ 为自变量的函数解。

> **例：逻辑斯蒂种群模型（logistic population model）。** 取 $$r>0$$、$$N>0$$，有
>
> $$
> \frac{dy}{dt} = ry\,(N-y)
> \ \Rightarrow\ \frac{dy}{y(N-y)} = r\,dt.
> $$
>
> 除法之外还须保留常值解 $$y\equiv0$$ 与 $$y\equiv N$$。对于非平衡解，积分得
>
> $$
> \frac{y}{N-y} = k\,e^{Nrt}\quad (k\in\mathbb{R}),
> $$
>
> 从而
>
> $$
> y(t) = \frac{Nke^{Nrt}}{1+ke^{Nrt}} = N - \frac{N\,(N-y(0))}{(N-y(0)) + y(0)\,e^{Nrt}}.
> $$
>
> 表达式在分母不为零的区间内成立；$$k=0$$ 还给出 $$y\equiv0$$，而 $$y\equiv N$$ 须单独列出。

![逻辑斯蒂模型在不同初始种群规模下的解](fig/ch01_fig_1_2_1.png)

平衡解（equilibrium solution）为 $$y=0$$ 与 $$y=N$$；在 $$r,N>0$$ 时，$$y=N$$ 是稳定的。

> **例。** 对方程 $$(x^2+1)(y^2-1)\,dx + xy\,dy = 0$$，分离变量并积分得
>
> $$
> y^2 - 1 = k\,\frac{1}{x^2 e^{x^2}}\quad (k\in\mathbb{R},\ x\neq0).
> $$
>
> 此外还应保留竖直积分曲线 $$x\equiv0$$；常值解 $$y\equiv\pm1$$ 对应 $$k=0$$，且可延伸经过 $$x=0$$。

![可分离变量方程的积分曲线族及两处奇点](fig/ch01_fig_1_2_2.png)

除 $$(0,\pm1)$$ 外，经过每个点都有唯一的局部积分曲线。这里说的是微分形式方程的积分曲线，不一定都能写成 $$y=y(x)$$ 的图像。

> **例。** 对方程 $$y' = \dfrac{3}{2}\,y^{1/3}$$，有
>
> $$
> y^2 = (x+C)^3,\qquad y\equiv0.
> $$

![半三次抛物线解族与零初值下的非唯一性](fig/ch01_fig_1_2_3.png)

经过任意满足 $$y_0\neq0$$ 的点 $$(x_0,y_0)$$，都有唯一的局部解；若 $$y_0=0$$，则可将零解与上述分支在不同时间拼接，从而得到无穷多个解。

> **例（系数为 $$n$$ 次齐次函数的方程）。**
> 若
>
> $$
> f(tx, ty) = t^n f(x,y),
> $$
>
> 对定义域允许的缩放因子 $$t$$ 均成立，则称 $$f$$ 为 $$n$$ 次齐次函数（homogeneous function）。
>
> 考虑 $$M(x,y)\,dx + N(x,y)\,dy = 0$$，其中 $$M$$、$$N$$ 都是 $$n$$ 次齐次函数。
>
> 在 $$x\neq0$$ 时令 $$y=ux$$，则 $$M(x,y)=x^nM(1,u)$$，$$dy=x\,du+u\,dx$$，于是
>
> $$
> x^n\bigl(M(1,u) + uN(1,u)\bigr)\,dx + x^{n+1}\,N(1,u)\,du = 0.
> $$

> **例。** 求解 $$\dfrac{dy}{dx} = \dfrac{x+y}{x-y}$$。
>
> **解。** 令 $$y=ux$$，则 $$dy=u\,dx+x\,du$$，因此
>
> $$
> \frac{u\,dx + x\,du}{dx} = \frac{x+ux}{x-ux} = \frac{1+u}{1-u},
> $$
>
> $$
> \frac{(1-u)\,du}{1+u^2} = \frac{dx}{x}.
> $$
>
> 这里须另行检查 $$x\equiv0$$；它不是原方程的积分曲线。积分后得到
>
> $$
> \arctan u - \frac{1}{2}\ln(1+u^2) = \ln\vert x\vert  + C.
> $$

### 1.2.3 积分因子法

寻找一个非零函数 $$a(x,y)$$，使 $$aP(x,y)\,dx+aQ(x,y)\,dy=0$$ 成为恰当方程。这样的函数称为积分因子（integrating factor）。

此时存在 $$\Phi$$ 使 $$d\Phi=aP\,dx+aQ\,dy$$，因此

$$
\frac{\partial(aP)}{\partial y} = \frac{\partial^2\Phi}{\partial x\,\partial y} = \frac{\partial(aQ)}{\partial x}.
$$

> **引理。** 在 $$Q\neq0$$ 的区域内，$$P\,dx+Q\,dy=0$$ 存在仅依赖 $$x$$ 的积分因子 $$a(x)$$，当且仅当
>
> $$
> G = \frac{\dfrac{\partial P}{\partial y} - \dfrac{\partial Q}{\partial x}}{Q}
> $$
>
> 与 $$y$$ 无关。此时可取 $$a(x)=e^{\int_{x_0}^{x}G(t)\,dt}$$。
>
> 类似地，在 $$P\neq0$$ 的区域内，存在仅依赖 $$y$$ 的积分因子 $$a(y)$$，当且仅当
>
> $$
> H = \frac{\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}}{P}
> $$
>
> 与 $$x$$ 无关。此时可取 $$a(y)=e^{\int_{y_0}^{y}H(t)\,dt}$$。

> **例。** 考虑 $$(3x^2y+2xy+y^3)\,dx+(x^2+y^2)\,dy=0$$。计算得
>
> $$
> \frac{\partial P}{\partial y}=3x^2+2x+3y^2,\qquad
> \frac{\partial Q}{\partial x}=2x,\qquad
> \frac{\dfrac{\partial P}{\partial y}-\dfrac{\partial Q}{\partial x}}{Q}=3.
> $$
>
> 因此可取 $$e^{3x}$$ 为积分因子；该因子在原点也有定义。

> **例。** 回到齐次方程
>
> $$
> x^n\bigl(M(1,u)+uN(1,u)\bigr)\,dx+x^{n+1}N(1,u)\,du=0.
> $$
>
> 注意到
>
> $$
> \frac{1}{x^{n+1}\bigl(M(1,u)+uN(1,u)\bigr)}=\frac{1}{xM(x,y)+yN(x,y)},
> $$
>
> 猜测右端是一个积分因子，即在分母非零处，$$\dfrac{M}{xM+yN}\,dx+\dfrac{N}{xM+yN}\,dy$$ 是恰当的。
>
> **证明。** 利用齐次函数的 Euler 公式，得到
>
> $$
> \begin{aligned}
> &\partial_y\Bigl(\frac{M}{xM+yN}\Bigr)-\partial_x\Bigl(\frac{N}{xM+yN}\Bigr)\\
> &\quad=\frac{N(xM_x+yM_y)-M(xN_x+yN_y)}{(xM+yN)^2}=0.
> \end{aligned}
> $$
>
> 证毕。$$\square$$

### 1.2.4 一阶线性方程

考虑一阶线性方程（first-order linear equation）$$\dfrac{dy}{dx}+p(x)y-q(x)=0$$，其中 $$p,q$$ 在所讨论区间内连续。将其改写为

$$
\bigl(p(x)y-q(x)\bigr)\,dx+dy=0. \tag{*}
$$

取积分因子 $$a(x)=e^{\int_{x_0}^{x}p(s)\,ds}$$，得到

$$
e^{\int_{x_0}^{x}p(s)\,ds}\bigl(p(x)y-q(x)\bigr)\,dx+e^{\int_{x_0}^{x}p(s)\,ds}\,dy=0,
$$

从而

$$
e^{\int_{x_0}^{x}p(s)\,ds}y-\int_{x_0}^{x}e^{\int_{x_0}^{t}p(s)\,ds}q(t)\,dt=C.
$$

解出 $$y$$，即得

$$
y=e^{-\int_{x_0}^{x}p(s)\,ds}\Bigl(C+\int_{x_0}^{x}q(t)e^{\int_{x_0}^{t}p(s)\,ds}\,dt\Bigr).
$$

> **命题。** 方程 $$(*)$$ 的任意解 $$y(x)$$ 都具有上述形式。
>
> **证明。**
>
> $$
> \Bigl(y(x)e^{\int_{x_0}^{x}p(s)\,ds}\Bigr)'
> =e^{\int_{x_0}^{x}p(s)\,ds}\bigl(y'(x)+p(x)y(x)\bigr)
> =e^{\int_{x_0}^{x}p(s)\,ds}q(x).
> $$
>
> 两端积分即可。$$\square$$

> **引理。**
> (1) 齐次方程（homogeneous equation）$$y'+p(x)y=0$$ 的解构成一维向量空间。
>
> (2) 非齐次方程（inhomogeneous equation）的通解等于对应齐次方程的通解与一个特解（particular solution）之和。
>
> (3) 在系数连续的区间内，一阶线性方程的初值问题有唯一解。

> **例。** 设 $$\dfrac{dy}{dx}+ay=f(x)$$，其中 $$f$$ 连续，且 $$f(x+2\pi)=f(x)$$，$$x\in\mathbb{R}$$。求该方程的一个 $$2\pi$$ 周期解（periodic solution）。
>
> **解。** 首先说明：若一个解满足 $$y(0)=y(2\pi)$$，则它就是 $$2\pi$$ 周期解。
>
> 因为 $$y(x)$$ 是解，所以 $$y(x+2\pi)$$ 也是解。由上面的引理，$$z(x)=y(x+2\pi)-y(x)$$ 满足 $$z'+az=0$$，故 $$z(x)=e^{-ax}z(0)$$。
>
> 若 $$y(0)=y(2\pi)$$，则 $$z(0)=0$$，从而 $$z(x)\equiv0$$，即对任意 $$x$$ 都有 $$y(x+2\pi)=y(x)$$。
>
> 因此，只需先解方程，再令 $$y(0)=y(2\pi)$$：
>
> $$
> y'=-ay+f(x)\quad\Rightarrow\quad y=e^{-ax}\Bigl(C+\int_0^x f(s)e^{as}\,ds\Bigr).
> $$
>
> 当 $$a\neq0$$ 时，周期条件给出
>
> $$
> C=\frac{e^{-2\pi a}\int_0^{2\pi}f(x)e^{ax}\,dx}{1-e^{-2\pi a}}.
> $$
>
> 当 $$a=0$$ 时，周期解存在当且仅当 $$\int_0^{2\pi}f(x)\,dx=0$$；若此条件成立，则任意积分常数 $$C$$ 都给出周期解。

### 1.2.5 隐式一阶常微分方程

考虑隐式方程（implicit equation）$$F(x,y',y)=0$$，记为 $$(*)$$。

> **特殊情形。** 若可从方程中解出 $$y=f(x,y')$$，令 $$p:=\dfrac{dy}{dx}$$，则
>
> $$
> p=\frac{dy}{dx}=\frac{\partial f}{\partial x}+\frac{\partial f}{\partial p}\frac{dp}{dx}
> \quad\Rightarrow\quad
> \frac{\partial f}{\partial p}(x,p)\frac{dp}{dx}=p-\frac{\partial f}{\partial x}(x,p).
> $$
>
> 若 $$p=p(x)$$ 是后一个方程的解，则 $$y=f(x,p(x))$$ 解原方程 $$(*)$$。

> **例：Clairaut 方程（Clairaut equation）。** $$y=xp+f(p)$$，其中 $$p:=\dfrac{dy}{dx}$$。
>
> **解。** 求导得
>
> $$
> \frac{dy}{dx}=p+x\frac{dp}{dx}+f'(p)\frac{dp}{dx}
> \quad\Rightarrow\quad (x+f'(p))\frac{dp}{dx}=0.
> $$
>
> 因而得到直线解族，或以下以 $$p$$ 为参数的曲线：
>
> $$
> y=cx+f(c)\quad\text{或}\quad
> \begin{cases}x=-f'(p),\\y=-f'(p)p+f(p).\end{cases}
> $$
>
> 参数曲线须在能够局部表示为可微函数 $$y(x)$$ 的部分理解为解。

**参数法（method of parameters）。** 对曲面 $$F(x,y,p)=0$$，可尝试取参数表示 $$x=x(u,v)$$、$$y=y(u,v)$$、$$p=p(u,v)$$，并利用 $$dy=p\,dx$$ 求解。

> **例。** 考虑 $$x=(y')^3+y'$$，将 $$p=y'$$ 看作参数。于是
>
> $$
> x=p^3+p,\qquad dy=p\,dx=p(3p^2+1)\,dp,
> $$
>
> 得到
>
> $$
> \begin{cases}x=p^3+p,\\y=\dfrac34p^4+\dfrac12p^2+C.\end{cases}
> $$

### 1.2.6 其他例子

> **例 1。** 考虑 $$\dfrac{dy}{dx}=f(x+y)$$。令 $$z=x+y(x)$$，则
>
> $$
> \frac{dz}{dx}=1+\frac{dy}{dx}=1+f(z),
> $$
>
> 从而化为可分离变量的方程。

> **例 2。** 考虑 $$\dfrac{dy}{dx}=f\Bigl(\dfrac{ax+by+c}{mx+ky+l}\Bigr)$$。
>
> 情形 1：$$c=l=0$$。右端是零次齐次函数，可使用齐次方程的解法。
>
> 情形 2：$$(c,l)\neq(0,0)$$，且 $$\Delta=\begin{vmatrix}a&b\\m&k\end{vmatrix}\neq0$$。
>
> 此时可选取常数 $$x_0,y_0$$，令 $$\widetilde{x}=x+x_0$$、$$\widetilde{y}=y+y_0$$，消去分子、分母的常数项，得到
>
> $$
> \frac{d\widetilde{y}}{d\widetilde{x}}=f\Bigl(\frac{a\widetilde{x}+b\widetilde{y}}{m\widetilde{x}+k\widetilde{y}}\Bigr).
> $$
>
> 情形 3：$$(c,l)\neq(0,0)$$，且 $$\Delta=0$$。若 $$(a,b)\neq(0,0)$$，则存在 $$\lambda$$ 使 $$(m,k)=\lambda(a,b)$$，因此
>
> $$
> f\Bigl(\frac{ax+by+c}{mx+ky+l}\Bigr)=f\Bigl(\frac{ax+by+c}{\lambda(ax+by)+l}\Bigr).
> $$
>
> 令 $$z=ax+by$$，便可分离变量。若 $$(a,b)=(0,0)$$，可改用 $$z=mx+ky$$；若两组系数都为零，右端在有定义时为常数。

> **例 3（Bernoulli 方程，Bernoulli equation）。** 考虑 $$\dfrac{dy}{dx}+p(x)y=q(x)y^n$$。
>
> 当 $$n\neq1$$ 且 $$y\neq0$$、有关幂函数有定义时，两边除以 $$y^n$$：
>
> $$
> \frac{1}{y^n}\frac{dy}{dx}+p(x)y^{1-n}=q(x).
> $$
>
> 令 $$z=y^{1-n}(x)$$，得到
>
> $$
> \frac{dz}{dx}=(1-n)\bigl(q(x)-p(x)z\bigr),
> $$
>
> 这是关于 $$z$$ 的一阶线性方程。$$n=1$$ 时原方程已经线性；因除法排除的 $$y=0$$ 须代回原方程检查。

> **例 4（Riccati 方程，Riccati equation）。** 考虑 $$\dfrac{dy}{dx}=a(x)y^2+b(x)y+c(x)$$。
>
> **引理。** (1) 若已知一个解 $$\Phi(x)$$，便可将求其他解的问题化为 Bernoulli 方程。
>
> **证明。** 令 $$y(x)=\Phi(x)+u(x)$$，则
>
> $$
> y'=\Phi'(x)+u'(x)=a(\Phi+u)^2+b(\Phi+u)+c
> =\Phi'+2a\Phi u+au^2+bu,
> $$
>
> 因而
>
> $$
> \frac{du}{dx}=(2a\Phi+b)u+au^2.
> $$
>
> 这就是 Bernoulli 方程；其中 $$u=0$$ 对应已知解 $$\Phi$$。
>
> (2) 若已知两个不同的解 $$\varphi_1,\varphi_2$$，则在分母非零的区间内，任意解 $$y(x)$$ 满足
>
> $$
> \frac{y-\varphi_1}{y-\varphi_2}=C\exp\Bigl(\int_{x_0}^x a(s)(\varphi_1-\varphi_2)(s)\,ds\Bigr).
> $$
>
> 解 $$y=\varphi_2$$ 须单独保留。
>
> (3) 若 $$\varphi_1,\varphi_2,\varphi_3$$ 是三个互异的解，则在各分母非零处有
>
> $$
> \frac{y-\varphi_1}{y-\varphi_2}\ \Big/\ \frac{\varphi_3-\varphi_1}{\varphi_3-\varphi_2}=C.
> $$

> **定理：Bernoulli–Liouville（原笔记表述待核）。** 对方程
>
> $$
> \frac{dy}{dx}=ay^2+bx^m\qquad(a,b,m\in\mathbb{R},\ a\neq0),
> $$
>
> 原笔记称其“可求解”当且仅当
>
> $$
> m=0,\ -2,\ \frac{-4k}{2k+1},\ \frac{-4k}{2k-1}\qquad(k\in\mathbb{Z}).
> $$
>
> **待核说明。** 原页未说明“可求解”所允许的函数或求积范围，也未排除 $$b=0$$。当 $$b=0$$ 时，方程对任意 $$m$$ 都可分离变量，因此不能按字面把上述条件当作无附加假设的充要条件。这里保留原列举，暂不补写未经核实的定理版本。
