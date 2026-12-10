---
layout: note
kind: note
title: "第2章　存在性与唯一性"
course: ode
order: 2
date: 2026-10-26
---

本章建立一阶常微分方程解的存在性与唯一性理论。先介绍 Gronwall 不等式与 Arzelà–Ascoli 引理，再证明 Picard–Lindelöf 定理、Peano 定理与 Osgood 唯一性定理，随后讨论解的延拓、比较原理，以及解对初始数据和参数的连续依赖与 $$C^1$$ 依赖。

## 2.1 预备知识

### 2.1.1 Gronwall 不等式

> **形式 1：Gronwall 不等式（Gronwall inequality）。** 设 $$f\in C^1[a,b]$$、$$g\in C[a,b]$$，且对任意 $$x\in[a,b]$$ 都有 $$f'\le gf$$。
>
> 则对 $$x_0\in[a,b]$$ 及 $$x\in[x_0,b]$$，有 $$f(x)\le f(x_0)\exp\bigl(\int_{x_0}^x g(s)\,ds\bigr)$$。
>
> **证明。** $$\bigl(e^{-\int_{x_0}^x g(s)\,ds}f\bigr)'=e^{-\int_{x_0}^x g(s)\,ds}(f'-gf)\le0$$，
> 因此 $$e^{-\int_{x_0}^x g(s)\,ds}f(x)\le f(x_0)$$，即得结论。$$\square$$

> **形式 2。** 设 $$f\in C^1[a,b]$$、$$g,h\in C[a,b]$$，且 $$f'\le h+gf$$。
>
> 则对 $$x\in[x_0,b]$$，有 $$f(x)\le e^{\int_{x_0}^x g(s)\,ds}\bigl(f(x_0)+\int_{x_0}^x e^{-\int_{x_0}^t g(s)\,ds}h(t)\,dt\bigr)$$。
>
> **证明。** $$\bigl(e^{-\int_{x_0}^x g(s)\,ds}f(x)\bigr)'=e^{-\int_{x_0}^x g(s)\,ds}(f'-fg)\le e^{-\int_{x_0}^x g(s)\,ds}h(x)$$。
> 从 $$x_0$$ 到 $$x$$ 积分，再乘以积分因子的倒数，即得结论。这与形式 1 使用的是同一积分因子方法。$$\square$$

> **形式 3。** 设 $$f,g\in C[a,b]$$、$$g\ge0$$，且 $$f(x)\le C+\int_a^x g(s)f(s)\,ds$$。
>
> 则 $$f(x)\le C\exp\bigl(\int_a^x g(s)\,ds\bigr)$$。
>
> **证明。** 令 $$\Phi(x):=C+\int_a^x g(s)f(s)\,ds$$，则 $$\Phi'(x)=g(x)f(x)\le g(x)\Phi(x)$$。由形式 1，
>
> $$
> \Rightarrow\ f(x)\le\Phi(x)\overset{\text{形式 1}}{\le}C\exp\Bigl(\int_a^x g(s)\,ds\Bigr).\qquad\square
>
> $$

> **形式 4。** 设 $$f,g,h\in C[a,b]$$、$$g\ge0$$，且 $$f(x)\le h(x)+\int_a^x g(s)f(s)\,ds$$。
>
> 则 $$f(x)\le h(x)+e^{\int_a^x g(s)\,ds}\bigl[\int_a^x e^{-\int_a^t g(s)\,ds}g(t)h(t)\,dt\bigr]$$。
>
> **证明。** 令 $$\Phi(x):=\int_a^x g(s)f(s)\,ds$$，则 $$\Phi'=gf\le g(h+\Phi)=gh+g\Phi$$，且 $$\Phi(a)=0$$。由形式 2，
>
> $$
> f(x)\le h(x)+\Phi(x)\overset{\text{形式 2}}{\le}h(x)+e^{\int_a^x g(s)\,ds}\Bigl[\int_a^x e^{-\int_a^t g(s)\,ds}g(t)h(t)\,dt\Bigr].\qquad\square
>
> $$

### 2.1.2 Arzelà–Ascoli 引理

> **定义。** 若存在常数 $$K>0$$，使 $$\vert f_n(x)\vert <K$$ 对所有 $$x\in[a,b]$$ 和所有 $$n$$ 都成立，则称函数列 $$f_n\in C[a,b]$$ **一致有界（uniformly bounded）**。

> **定义。** 若对任意 $$\varepsilon>0$$，都存在 $$\delta>0$$，使任意 $$x,y\in[a,b]$$ 只要满足 $$\vert x-y\vert <\delta$$，就有 $$\vert f_n(x)-f_n(y)\vert <\varepsilon$$，且同一个 $$\delta$$ 对所有 $$n$$ 都适用，则称该函数列**等度连续（equicontinuous）**。

> **引理：Arzelà–Ascoli。**
> 若 $$f_n\in C[a,b]$$ 一致有界且等度连续，则存在子列 $$f_{n_j}\Rightarrow f\in C[a,b]$$。这里 $$\Rightarrow$$ 表示一致收敛（uniform convergence）。
>
> **证明。** 将 $$\mathbb{Q}\cap[a,b]$$ 枚举为 $$\{x_n\}$$。在 $$x_1$$ 处，数列 $$\{f_n(x_1)\}_{n=1}^{\infty}$$ 有界，因而可选出子列 $$f_{1,1},f_{1,2},\ldots$$，使 $$\{f_{1,n}(x_1)\}$$ 收敛。
>
> 在 $$x_2$$ 处，$$\{f_{1,n}(x_2)\}$$ 也有界，因此可再选出子列 $$\{f_{2,n}\}\subseteq\{f_{1,n}\}$$，使其在 $$x_2$$ 处收敛。
>
> 重复这一过程，得到逐层嵌套的子列：当 $$l\le k-1$$ 时，$$\{f_{k,n}\}\subseteq\{f_{l,n}\}$$。
>
> 取对角子列 $$\{f_{n,n}\}$$，则对每个固定的 $$x_j$$，数列 $$f_{n,n}(x_j)$$ 都收敛。
>
> 由于原函数列等度连续，对任意 $$\varepsilon>0$$，存在 $$\delta>0$$，使 $$\vert x-y\vert <\delta$$ 时，$$\vert f_n(x)-f_n(y)\vert <\varepsilon/3$$ 对所有 $$n$$ 成立。
>
> 利用紧性，选取有限覆盖 $$[a,b]\subseteq\bigcup_{k=1}^K B(x_{j_k},\delta)$$。在每个中心 $$x_{j_k}$$ 处，存在 $$N=N(\varepsilon,j_k)$$，使 $$n,m>N$$ 时有
> $$\vert f_{n,n}(x_{j_k})-f_{m,m}(x_{j_k})\vert <\varepsilon/3$$。令 $$N_0=\max_k N(\varepsilon,j_k)$$。任取 $$x\in[a,b]$$，选择满足 $$\vert x-x_{j_k}\vert <\delta$$ 的中心，则当 $$n,m>N_0$$ 时，
>
> $$
> \vert f_{n,n}(x) - f_{m,m}(x)\vert
> \le \vert f_{n,n}(x)-f_{n,n}(x_{j_k})\vert +\vert f_{n,n}(x_{j_k})-f_{m,m}(x_{j_k})\vert +\vert f_{m,m}(x_{j_k})-f_{m,m}(x)\vert <\varepsilon.
>
> $$
>
> 因此 $$\{f_{n,n}\}$$ 一致 Cauchy，从而一致收敛于某个连续函数。$$\square$$

> **注。**
> 若 $$M$$ 是 $$\mathbb{R}^n$$ 中的紧集，该引理同样适用于 $$\{f_n\}\subseteq C(M,\mathbb{R})$$。更一般地，若 $$X,Y$$ 为完备度量空间，$$X$$ 紧，且函数族在一致度量下完全有界（totally bounded），则它在 $$C(X,Y)$$ 中的任意序列都有一致收敛子列。度量空间版本也常以“等度连续且逐点相对紧”表述。

## 2.2 Picard–Lindelöf 定理

考虑如下初值问题（initial value problem，IVP），并取闭矩形 $$D$$：

$$
\begin{cases}\dfrac{dy}{dx}=f(x,y),\\y(x_0)=y_0,\end{cases}\qquad D=\{(x,y)\in\mathbb{R}^2:\vert x-x_0\vert \le a,\ \vert y-y_0\vert \le b\}.
$$

> **定义：Lipschitz 条件（Lipschitz condition）。**
> 若存在常数 $$L\ge0$$，使任意 $$(x,y_1),(x,y_2)\in D$$ 都满足
>
> $$
> \vert f(x,y_1)-f(x,y_2)\vert \le L\vert y_1-y_2\vert ,
>
> $$
>
> 则称 $$f$$ 在 $$D$$ 上关于 $$y$$ 满足 Lipschitz 条件。若对 $$\Omega$$ 中任意一点，都存在一个邻域 $$D$$，使上述条件成立，则称 $$f$$ 关于 $$y$$ 局部 Lipschitz（locally Lipschitz）。

> **定理：Picard–Lindelöf。**
> 若 $$f\in C(D)$$，且在 $$D$$ 上关于 $$y$$ 满足 Lipschitz 条件，则上述 Cauchy 问题（Cauchy problem）在 $$[x_0-h,x_0+h]$$ 上存在唯一解，其中 $$M:=\max_D\vert f\vert $$，$$h:=\min\{a,b/M\}$$；$$M=0$$ 时约定 $$b/M=+\infty$$。
>
> **证明。**
>
> **第 1 步：化为积分方程（integral equation）。**
>
> $$
> y(x) = y_0 + \int_{x_0}^{x} f(s, y(s))\, ds. \tag{*}
>
> $$
>
> 原初值问题与 $$(*)$$ 等价，具体地说：
>
> 若 $$y\in C^1$$ 解原初值问题，则积分后得到 $$(*)$$；
>
> 若连续函数 $$y$$ 满足 $$(*)$$，则由微积分基本定理可知 $$y\in C^1$$，且满足原初值问题。
>
> 记 $$\Phi(y)(x):=y_0+\int_{x_0}^x f(s,y(s))\,ds$$，于是只需寻找 $$y=\Phi(y)$$。
> 这也提示我们可以通过 Banach 不动点定理（Banach fixed-point theorem）研究该问题；下面直接构造迭代。
>
> **第 2 步：构造 Picard 迭代序列（Picard iteration）。**
>
> $$
> y_0(x) \equiv y_0, \quad y_1(x) := \Phi(y_0) = y_0 + \int_{x_0}^{x} f(s, y_0(s))\, ds, \quad \ldots, \quad y_n := \Phi(y_{n-1}).
>
> $$
>
> 先验证 $$\vert y_1-y_0\vert =\bigl\vert \int_{x_0}^x f(s,y_0(s))\,ds\bigr\vert \le Mh\le b$$；
> $$\vert y_n - y_0\vert  \le b \implies \vert y_{n+1} - y_0\vert  \le b$$.
>
> **第 3 步：证明 $$y_n$$ 在 $$[x_0-h,x_0+h]$$ 上一致收敛。**
> 这样就可以在 $$y_n=\Phi(y_{n-1})$$ 中取极限。首先，
>
> $$
> \vert y_1(x) - y_0(x)\vert  \le M \cdot \vert x - x_0\vert ,
>
> $$
>
> $$
>
> \vert y_2(x)-y_1(x)\vert =\Bigl\vert \int_{x_0}^x\bigl(f(s,y_1(s))-f(s,y_0(s))\bigr)\,ds\Bigr\vert \le\Bigl\vert \int_{x_0}^x L\vert y_1(s)-y_0(s)\vert \,ds\Bigr\vert \le LM\frac{\vert x-x_0\vert ^2}{2}.
>
> $$
>
> 类似地，归纳得到
>
> $$
> \vert y_n(x) - y_{n-1}(x)\vert  \ \le\ M \cdot \frac{L^{n-1}}{n!}\ \vert x - x_0\vert ^n.
>
> $$
>
> 注意 $$\vert y_k(x)-y_{k-1}(x)\vert \le ML^{k-1}h^k/k!$$，且右端组成的数项级数收敛，
> 因此 $$y_n(x)=y_0+\sum_{k=1}^n(y_k-y_{k-1})$$ 一致收敛。
>
> 令 $$y:=\lim_{n\to\infty}y_n$$。在积分式中取极限，得到 $$y=\Phi(y)$$，
> 故 $$y(x)$$ 解原 Cauchy 问题。
>
> **第 4 步：证明唯一性（uniqueness）。**
>
> 设 $$\varphi_1,\varphi_2$$ 是同一初值问题的两个解，则
>
> $$
> \vert \varphi_1(x) - \varphi_2(x)\vert  \le \Bigl\vert \int_{x_0}^{x} L \cdot \vert \varphi_1(s) - \varphi_2(s)\vert \, ds\Bigr\vert .
>
> $$
>
> 对 $$x\ge x_0$$ 应用 Gronwall 不等式，得到
>
> $$
> \vert \varphi_1(x)-\varphi_2(x)\vert \le Ce^{L(x-x_0)},\qquad C=0,
> \quad\Rightarrow\quad\varphi_1(x)=\varphi_2(x)\quad(x\ge x_0).
>
> $$
>
> 对 $$x\le x_0$$，令 $$\widetilde\varphi_i(t)=\varphi_i(-t)$$，则新方程为 $$\widetilde\varphi_i'(t)=-f(-t,\widetilde\varphi_i(t))$$，初始时刻为 $$-x_0$$。这样就将左侧唯一性化为右侧唯一性。$$\square$$

![通过时间反射证明初始时刻左侧的唯一性](fig/ch02_fig_2_2_1.png)

> **推论：收敛速度（convergence rate）。**
> 在相同条件下，Picard 迭代满足误差估计
>
> $$
> \vert y_n(x) - y(x)\vert  \le \frac{ML^n}{(n+1)!}\ \vert x - x_0\vert ^{n+1}, \quad \forall\, x \in [x_0 - h,\ x_0 + h].
>
> $$

> **例。** 对方程 $$\dfrac{dy}{dx}=x^2+y^2$$，经过任意点 $$(x_0,y_0)$$ 都有唯一局部解，
> 因为 $$f(x,y)=x^2+y^2$$ 在每个有界矩形上关于 $$y$$ 满足 Lipschitz 条件。

> **例。** 对方程 $$\dfrac{dy}{dx}=y^{1/3}$$，若 $$y_0\neq0$$，则经过 $$(x_0,y_0)$$ 有唯一局部解，
> 因为 $$f(x,y)=y^{1/3}$$ 在每个与 $$y=0$$ 保持正距离的邻域上关于 $$y$$ 满足 Lipschitz 条件。

> **注。** 在适当的连续性和局部 Lipschitz 条件下，Picard–Lindelöf 定理也适用于 $$y:I\subseteq\mathbb{R}\to X$$，其中 $$X$$ 为 Banach 空间（Banach space）。原笔记写作“完备度量空间”，但普通导数与向量积分还需要线性结构，不能仅凭度量完备性直接套用上述方程形式。

> **例：Miller（1923）。**
>
> $$
> y' = f(x,y), \quad y(0) = 0, \qquad f(x,y) = \begin{cases} 0 & ,\ x = 0,\ y \in \mathbb{R} \\ 2x & ,\ 0 \le x \le 1,\ y \le 0 \\ 2x - \dfrac{4y}{x} & ,\ 0 < x \le 1,\ 0 < y < x^2 \\ -2x & ,\ 0 < x \le 1,\ y \ge x^2 \end{cases}
> $$
>
![Miller 例中的解曲线示意](fig/ch02_fig_2_3_1.png)

$$f(x,y)$$ 连续，但在包含原点的邻域内不满足关于 $$y$$ 的 Lipschitz 条件；注意中间区域内的差商含有 $$4/\vert x\vert $$。

Picard 迭代为 $$y_0(x)\equiv0$$、$$y_1(x)=x^2$$、$$y_2(x)=-x^2$$、$$y_3(x)=x^2$$，如此交替，并不收敛。

不过，$$f(x,y)$$ 关于 $$y$$ 单调不增。后面的单调性命题仍可保证向前解的唯一性。

## 2.3 Peano 定理与 Osgood 唯一性

> **定理：Peano。**
>
> $$
> \begin{cases} y' = f(x,y) \\ y(x_0) = y_0 \end{cases}, \qquad D := \{(x,y) :\ \vert x - x_0\vert  \le a,\ \vert y - y_0\vert  \le b\}.
> $$
>
> 若 $$f\in C(D)$$，则该 Cauchy 问题在
> $$[x_0-h,x_0+h]$$ 上**至少存在一个解**，其中 $$h:=\min\{a,b/M\}$$、$$M:=\max_D\vert f(x,y)\vert $$；$$M=0$$ 时仍约定 $$b/M=+\infty$$。
>
> **证明。** 为简化记号，只构造 $$[x_0,x_0+h]$$ 上的解；左侧可用反射处理，再在初始点拼接。
>
> 对任意正整数 $$n$$，将 $$[x_0,x_0+h]$$ 等分为 $$n$$ 段，令 $$x_k:=x_0+kh/n$$。
>
> 在每段 $$[x_k,x_{k+1}]$$ 上构造 Euler 折线（Euler polygonal approximation）：
>
> $$
> y_n(x) = y_0 + \sum_{j=0}^{k-1} f(x_j, y_j)(x_{j+1} - x_j) + f(x_k, y_k)(x - x_k),
> \qquad y_j := y_n(x_j).
>
> $$

![Peano 存在性证明中的 Euler 折线近似](fig/ch02_fig_2_3_2.png)

函数 $$y_n$$ 具有以下性质：

(1) $$y_n \in C\,[x_0,\ x_0 + h]$$, $$\forall\, n$$.

(2) $$\vert y_n(x)-y_0\vert \le Mh$$，对所有 $$n$$ 成立，因而函数列一致有界。

(3) 对所有 $$n$$ 及 $$x,\widetilde x\in[x_0,x_0+h]$$，都有 $$\vert y_n(x)-y_n(\widetilde x)\vert \le M\vert x-\widetilde x\vert $$，因而函数列等度连续。
这是因为每一段折线的斜率绝对值不超过 $$M$$；从 $$x$$ 出发，到 $$\widetilde x$$ 的纵向变化量至多为 $$M\vert x-\widetilde x\vert $$。

![由统一斜率界确定的锥形约束](fig/ch02_fig_2_3_3.png)

(4) 验证 $$y_n$$ 近似满足积分方程：

$$
\Bigl\vert \, y_n(x) - \Bigl[\, y_0 + \int_{x_0}^{x} f(s, y_n(s))\, ds\, \Bigr]\,\Bigr\vert
\le \sum_{j=0}^{k-1} \int_{x_j}^{x_{j+1}} \bigl\vert f(x_j, y_j) - f(s, y_n(s))\bigr\vert \, ds \ + \int_{x_k}^{x} \bigl\vert f(x_k, y_k) - f(s, y_n(s))\bigr\vert \, ds
< \varepsilon h.
$$

由于 $$f$$ 在紧集 $$D$$ 上连续，故一致连续；当 $$n$$ 足够大时，上述误差小于 $$\varepsilon h$$。

由 Arzelà–Ascoli 引理，可选取子列，使 $$y_{n_k}(x)\Rightarrow y(x)$$，$$x\in[x_0,x_0+h]$$。结合一致收敛与 $$f$$ 的一致连续性，可得

$$
\Bigl\vert \, y(x) - \Bigl[\, y_0 + \int_{x_0}^{x} f(s, y(s))\, ds\, \Bigr]\,\Bigr\vert  < \varepsilon \cdot (1 + 2h).
$$

由于 $$\varepsilon>0$$ 任意，极限函数 $$y$$ 满足积分方程，因而是原方程的解。$$\square$$

> **定义：Osgood 条件（Osgood condition）。**
> 设 $$f\in C(\Omega)$$。若对 $$y_1\neq y_2$$ 有 $$\vert f(x,y_1)-f(x,y_2)\vert \le F(\vert y_1-y_2\vert )$$，
> 其中 $$F\in C(0,+\infty)$$、$$F(r)>0$$，且对任意 $$\varepsilon>0$$ 都有 $$\int_0^\varepsilon dr/F(r)=+\infty$$，
>
> 则称 $$f$$ 在 $$\Omega$$ 上关于 $$y$$ 满足 Osgood 条件。

> **定理：Osgood。**
> 在 Peano 定理的条件下，若 $$f$$ 还满足 Osgood 条件，则初值问题的解唯一。
>
> **证明。** 假设存在两个不同的解 $$\varphi_1,\varphi_2$$。
>
> 它们满足 $$\varphi_1(x_0)=\varphi_2(x_0)$$，但在某个 $$x_1$$ 处取值不同。先考虑 $$x_1>x_0$$，并不妨设 $$\varphi_1(x_1)>\varphi_2(x_1)$$。令
>
> $$
> r(x) := \varphi_1(x) - \varphi_2(x), \quad x^* := \sup\{x \in [x_0, x_1]\ : r(x) = 0\},
>
> $$
>
> $$
>
> \implies r(x^*)=0,\qquad r(x)>0\quad(x\in(x^*,x_1]).
>
> $$
>
> $$
>
> r'(x) = \varphi_1'(x) - \varphi_2'(x) = f(x, \varphi_1(x)) - f(x, \varphi_2(x))
> \le F(\vert \varphi_1(x) - \varphi_2(x)\vert ) \ = \ F(r(x)), \quad x \in (x^*, x_1].
>
> $$
>
> $$
>
> \frac{r'(x)}{F(r(x))}\le1\quad\Rightarrow\quad\int_{x^*}^{x_1}\frac{r'(x)}{F(r(x))}\,dx=\int_0^{r(x_1)}\frac{du}{F(u)}\le x_1-x^*\quad\Rightarrow\quad+\infty\le x_1-x^*.
>
> $$
>
> 这里的积分在 $$x^*$$ 处按反常积分理解，故得到矛盾。左侧情形通过反射同样处理。$$\square$$

> **命题（向前唯一性）。** 在 Peano 定理的条件下，若 $$f(x,y)$$ 关于 $$y$$ 单调不增，则相同初值的解在 $$x\ge x_0$$ 的共同存在区间内唯一。仅有这一单调性假设不能保证向后唯一性。
>
> **证明。** 沿用上面的 $$\varphi_1,\varphi_2,r(x),x^*$$，并考虑 $$x_1>x_0$$，则
>
> $$
> r'(x) = \varphi_1' - \varphi_2' \ = \ f(x, \varphi_1) - f(x, \varphi_2) \ \le 0, \quad x \in [x^*, x_1].
>
> $$
>
> 因此 $$r$$ 单调不增，却又满足 $$r(x^*)=0$$、$$r(x_1)>0$$，矛盾。$$\square$$

> **例。** 方程 $$y'=\begin{cases}0,&y=0,\\y\ln\vert y\vert ,&y\neq0\end{cases}$$ 的初值问题存在唯一解。
>
> **证明。** 任取初值 $$(x_0,y_0)\in\mathbb{R}^2$$。
>
> 若 $$y_0\neq0$$，则由 Picard–Lindelöf 定理可得局部存在唯一性。
>
> 若 $$y_0=0$$，则由 Peano 定理可得存在性。
>
> 注意 $$y\equiv0$$ 已经是一个解。若还存在另一个解 $$\varphi$$，可选取它离开零值后的一个非零区间 $$(x^*,x_1]$$，并使 $$0<\vert \varphi\vert <1$$。此时
>
> $$
> \varphi'(x)=\varphi(x)\ln\vert \varphi(x)\vert ,\qquad x\in(x^*,x_1],
>
> $$
>
> $$
>
> x_1-t=\int_t^{x_1}\frac{\varphi'(x)}{\varphi(x)\ln\vert \varphi(x)\vert }\,dx=\ln\bigl\vert \ln\vert \varphi(x_1)\vert \bigr\vert -\ln\bigl\vert \ln\vert \varphi(t)\vert \bigr\vert \longrightarrow-\infty\quad(t\downarrow x^*).
>
> $$
>
> 左端趋于有限值，右端却趋于 $$-\infty$$，矛盾。对于初始点左侧的非零区间，反向积分同样出现有限时间与发散积分的矛盾。因此零初值的解也唯一。$$\square$$

## 2.4 解的延拓

> **定理：解的延拓（extension of solutions）。**
>
> $$
> \begin{cases}y'=f(x,y),\\y(x_0)=y_0,\end{cases}\qquad f\in C(\Omega),\quad\Omega\subseteq\mathbb{R}\times\mathbb{R}^n.
> $$
>
> 设 $$\Omega$$ 为区域，则任意解曲线 $$\Gamma$$ 都可以继续延拓，直至离开 $$\Omega$$ 内的任意紧集；通常将这一性质表述为“延拓到区域边界”。
> 具体地，对任意包含 $$(x_0,y_0)$$ 的紧集 $$\Omega_1\subset\Omega$$，都可将解曲线延拓到 $$\Omega\setminus\Omega_1$$。这里也包含向无穷远延伸的情形，并不要求曲线在有限时刻到达某个边界点。

![解曲线从区域内部紧集继续向外延拓](fig/ch02_fig_2_4_1.png)

> **定义。** 设 $$y_1,y_2$$ 是同一初值问题 $$y'=f(x,y)$$、$$y(x_0)=y_0$$ 的两个解。若 $$\operatorname{dom}(y_2)\supseteq\operatorname{dom}(y_1)$$，且在共同定义域上 $$y_2=y_1$$，则称 $$y_2$$ 为 $$y_1$$ 的延拓（extension）。

> **定义。** 若解 $$y(x)$$ 定义在开区间上，且不能再向更大的区间延拓，则称它为最大解（maximal solution）。记其最大存在区间为 $$(T_-,T_+):=\operatorname{dom}(y)$$。

> **定理。**
> 设 $$\Omega$$ 为区域，$$f\in C(\Omega)$$。对任意 $$(x_0,y_0)\in\Omega$$，Cauchy 问题 $$y'=f(x,y)$$、$$y(x_0)=y_0$$ 都存在最大解。
>
> **证明。** 先证明较简单的情形：假设解具有局部唯一性。
>
> 令 $$S$$ 为所有在包含 $$x_0$$ 的开区间上解该初值问题的函数所组成的集合。
>
> 对任意 $$\varphi\in S$$，记它的定义区间为 $$I_\varphi$$。
>
> 令 $$I=\bigcup_{\varphi\in S}I_\varphi$$，显然 $$I$$ 是开集。
>
> 下面说明 $$I$$ 还是一个区间。令 $$a:=\inf I$$、$$b:=\sup I$$。
>
> 任取 $$x^*\in(a,b)$$。若 $$x^*\ge x_0$$，则由上确界的定义，存在 $$x_1\in I$$，使 $$x^*<x_1<b$$。
>
> 取 $$\varphi\in S$$ 使 $$x_1\in I_\varphi$$。由于 $$I_\varphi$$ 同时包含 $$x_0$$ 与 $$x_1$$，也就包含位于二者之间的 $$x^*$$。
>
> 若 $$x^*<x_0$$，则同理由下确界选取 $$x_1<x^*$$，得到 $$x^*\in I_\varphi$$。
> 因此所有 $$x^*\in(a,b)$$ 都属于 $$I$$。
>
> 于是 $$I=(a,b)$$。在每个 $$I_\varphi$$ 上定义 $$y_m=\varphi$$；由局部唯一性，各解在重叠区间上一致，所以定义无歧义。若没有唯一性，可改用 Zorn 引理（Zorn's lemma），对按延拓关系排序的解集选取极大元。
>
> 容易验证 $$y_m$$ 是最大解。$$\square$$

> **推论。**
> 若最大存在区间为 $$(T_-,T_+)$$ 且 $$T_+<+\infty$$，则对任何满足 $$[x_0,T_+]\times C\subseteq\Omega$$ 的紧集 $$C$$，解曲线必定离开 $$[x_0,T_+]\times C$$。也就是说，只要解留在区域内部的紧柱体中，就还能继续延拓。

> **例。** 方程 $$y'=(x^2+y^2+1)\sin\pi y$$ 的每个最大解都在整个 $$\mathbb{R}$$ 上存在，并且单调。
>
> **证明。** $$f(x,y)=(x^2+y^2+1)\sin\pi y\in C^1(\mathbb{R}^2)$$，因而关于 $$y$$ 局部 Lipschitz。
>
> 对任意整数 $$n$$，$$y=n$$ 时右端为零，故 $$y\equiv n$$ 是常值解。

![相邻整数高度的平衡解之间的解曲线条带](fig/ch02_fig_2_4_2.png)

若初值 $$y_0=n$$，则唯一解为 $$y\equiv n$$，它是整体解（global solution）。

若 $$n<y_0<n+1$$，则由唯一性，解不能穿过 $$y=n$$ 或 $$y=n+1$$，因而始终有界。由延拓定理可知，它也在整个实轴上存在。

在这一条带内，$$y'$$ 的符号仅由 $$\sin\pi y$$ 决定且不改变，因此解单调。$$\square$$

> **例。** 对方程 $$y'=(y^2-2y-3)e^{(x+y)^2}$$，任意最大解的存在区间 $$(T_-,T_+)$$ 都满足 $$T_-=-\infty$$ 或 $$T_+=+\infty$$。
>
> **证明。** $$f(x,y)=(y^2-2y-3)e^{(x+y)^2}\in C^1(\mathbb{R}^2)$$，因而关于 $$y$$ 局部 Lipschitz。
>
> 此外，$$y\equiv3$$ 与 $$y\equiv-1$$ 都是整体解。

![两个平衡解附近的解曲线与延拓方向](fig/ch02_fig_2_4_3.png)

若 $$y_0>3$$，解不能穿过 $$y=3$$，并且随 $$x$$ 增大而递增。因此向左延拓时它保持有界，故 $$T_-=-\infty$$。

若 $$y_0<-1$$，解不能穿过 $$y=-1$$，并且递增。因此向右延拓时它保持有界，故 $$T_+=+\infty$$。若 $$-1<y_0<3$$，解始终夹在两条常值解之间，因而双向整体存在。$$\square$$

> **例：Liouville。** 方程 $$y'=x^2+y^2$$ 的每个解都有有界的最大存在区间，即其存在时限（lifespan）有限。
>
> **证明。** 先证右端点 $$T_+<+\infty$$。若 $$T_+\le0$$，结论显然；否则可在解的存在区间内重新选取非负初始时刻 $$x_0$$。设解为 $$\varphi$$，存在区间为 $$(T_-,T_+)$$。
>
> 固定 $$x_1\in(x_0,T_+)$$，于是 $$x_1>0$$。当 $$x>x_1$$ 时，$$\varphi'(x)=x^2+\varphi^2(x)\ge x_1^2+\varphi^2(x)$$，
>
> $$
> \implies \frac{\varphi'(x)}{x_1^2 + \varphi^2(x)} \ge 1 \quad \implies \int_{x_1}^{z} \frac{\varphi'(x)}{x_1^2 + \varphi^2(x)}\, dx \ \ge\ z - x_1, \quad \forall\, z \in (x_1, T_+),
>
> $$
>
> $$
>
> \frac{\pi}{x_1}>\frac{1}{x_1}\arctan\frac{\varphi(z)}{x_1}-\frac{1}{x_1}\arctan\frac{\varphi(x_1)}{x_1}\ge z-x_1
> \ \implies\ z \le x_1 + \frac{\pi}{x_1}.
>
> $$
>
> 这里也可以用后面的比较引理来理解这一估计。
>
> 令 $$z\to T_+$$，得到 $$T_+<+\infty$$。对 $$v(t)=-\varphi(-t)$$ 应用同样论证，因为 $$v'=t^2+v^2$$，便得 $$T_->-\infty$$。$$\square$$

> **例。** 考虑初值问题 $$y'=f(x,y)$$、$$y(x_0)=y_0$$，其中 $$f\in C(\mathbb{R}^2)$$，且
>
> $$
> \vert f(x,y)\vert  \le M(T) + L(T)\,\vert y\vert , \quad \forall\, T, \ \forall\, (x,y) \in [-T, T] \times \mathbb{R},
>
> $$
>
> 这里 $$M(T),L(T)>0$$ 为连续函数。则每个解都可延拓为整体解。
>
> **证明。** 固定充分大的 $$T>\vert x_0\vert $$，在解与 $$[x_0,T]$$ 的共同定义区间内，有
>
> $$
> y(x) = y_0 + \int_{x_0}^{x} f(s, y(s))\, ds
> \ \implies\ \vert y(x)\vert  \le \vert y_0\vert  + \int_{x_0}^{x} \bigl(M(T) + L(T)\,\vert y(s)\vert \bigr) ds,
>
> $$
>
> $$
>
> \implies \vert y(x)\vert \le\bigl(\vert y_0\vert +M(T)(T-x_0)\bigr)e^{L(T)(x-x_0)}\qquad\text{（Gronwall 不等式）}.
>
> $$
>
> 因而解在每个有限时间区间内有界，可以向右延拓至 $$+\infty$$；向左的证明类似。$$\square$$

## 2.5 比较引理

> **引理：第一比较原理（first comparison principle）。**
> 设 $$\Omega$$ 为区域，$$f,F\in C(\Omega)$$，且在 $$\Omega$$ 上严格满足 $$F>f$$。
>
> $$
> \begin{cases}y'=f(x,y),\\y(x_0)=y_0\end{cases}\ \text{的解为 }\varphi,\qquad\begin{cases}y'=F(x,y),\\y(x_0)=y_0\end{cases}\ \text{的解为 }\psi,
>
> $$
>
> 假设两解都在 $$(a,b)\ni x_0$$ 上存在，则 $$x\in(a,x_0)$$ 时 $$\varphi(x)>\psi(x)$$，而 $$x\in(x_0,b)$$ 时 $$\varphi(x)<\psi(x)$$。
>
> **证明。** 令 $$h(x):=\psi(x)-\varphi(x)$$。由于 $$h(x_0)=0$$ 且 $$h'(x_0)=F(x_0,y_0)-f(x_0,y_0)>0$$，存在 $$\delta>0$$，使 $$h$$ 在 $$(x_0,x_0+\delta)$$ 上为正、在 $$(x_0-\delta,x_0)$$ 上为负。这里用到了严格不等式。
>
> 假设 $$h(x)>0$$ 并非在整个 $$(x_0,b)$$ 上成立，则存在 $$x_1>x_0$$ 使 $$h(x_1)\le0$$。取
>
> $$
> x^* = \inf\{x \in (x_0, b) : h(x) \le 0\},
>
> $$
>
> 则 $$h(x^*)=0$$，且由左侧的正值可知 $$h'(x^*)\le0$$。另一方面，两解在 $$x^*$$ 处相等，因此 $$h'(x^*)=F(x^*,\varphi(x^*))-f(x^*,\varphi(x^*))>0$$，矛盾。
>
> 左侧结论同理可证。$$\square$$

> **例。** 考虑 $$y'=f(x,y)$$，其中 $$f\in C(\Omega)$$、$$\Omega=(a,b)\times\mathbb{R}$$，且 $$\vert f(x,y)\vert \le A(x)\vert y\vert +B(x)$$。若 $$A,B$$ 是 $$(a,b)$$ 上的正连续函数，则每个最大解的存在区间都是 $$(a,b)$$。
> 原笔记旁注：这里并不知道原方程的解是否唯一，因此要另行构造可比较的方程。
>
> **证明。** 令 $$F:=A(x)\vert y\vert +B(x)+1$$、$$G:=-F$$。
> 初值问题 $$y'=F(x,y)$$、$$y(x_0)=y_0$$ 有唯一局部解，因为 $$F$$ 关于 $$y$$ 局部 Lipschitz。该解严格递增，因此在最大存在区间内至多有一个零点。
>
> 情形 1：解没有零点。若 $$y(x)>0$$，则满足一阶线性方程 $$y'=A(x)y+B(x)+1$$、$$y(x_0)=y_0$$，故可在 $$(a,b)$$ 上延拓；若 $$y(x)<0$$，则改用 $$y'=-A(x)y+B(x)+1$$，结论相同。
>
> 情形 2：解恰有一个零点 $$x_1$$。在该点两侧分别满足
>
> $$
> \begin{cases}y'=A(x)y+B(x)+1,\\y(x_1)=0\end{cases}\quad(x>x_1),\qquad\begin{cases}y'=-A(x)y+B(x)+1,\\y(x_1)=0\end{cases}\quad(x<x_1).
>
> $$
>
> 两侧线性方程都能在相应区间上延拓，且在 $$x_1$$ 处拼接，故 $$F$$ 方程的解在整个 $$(a,b)$$ 上存在。
>
> 对 $$G$$ 同理。由第一比较原理，原方程的解在任意紧区间 $$C\subseteq(a,b)$$ 上都被这两个辅助解夹住，因而有界；于是其最大存在区间为 $$(a,b)$$。$$\square$$

> **定义。**
> 对标量方程 $$y'=f(x,y)$$，若 $$f\in C(\Omega)$$，则由 Peano 定理可知解局部存在。
> 固定同一初值。若区间 $$I$$ 上的两个解 $$y_1,y_2$$ 满足：
>
> $$
> y_1(x)\le y(x)\le y_2(x)\quad\text{对该初值问题在 }I\text{ 上的每个解 }y\text{ 及每个 }x\in I\text{ 成立},
>
> $$
>
> 则称 $$y_2$$ 为最大值解（greatest solution，原笔记称 sup-solution），$$y_1$$ 为最小值解（least solution，原笔记称 sub-solution）。这里它们本身是原方程的解，不是一般微分不等式意义下的上解与下解；也应与上一节按延拓关系定义的“最大解”区分。

![所有解夹在最小值解与最大值解之间](fig/ch02_fig_2_5_1.png)

> **定理。**
> 在 Peano 定理的闭矩形 $$D$$ 上，若 $$f\in C(D)$$，则存在 $$\tau>0$$，使同一初值问题在 $$\vert x-x_0\vert <\tau$$ 上存在最大值解与最小值解。
> 原笔记旁注：构造 $$f_n$$，以便使用严格的比较原理。
>
> **证明。** 令 $$f_n(x,y)=f(x,y)+\varepsilon_n$$，其中 $$\varepsilon_n\downarrow0+$$。
>
> 由 Peano 定理，初值问题 $$y'=f_n(x,y)$$、$$y(x_0)=y_0$$ 在 $$[x_0-h_n,x_0+h_n]$$ 上有解 $$\varphi_n$$，其中
>
> $$
> h_n := \min\Bigl\{a,\ \frac{b}{M_n}\Bigr\}, \quad M_n := \sup_D \vert f_n(x,y)\vert .
>
> $$
>
> 有 $$M_n\to M:=\sup_D\vert f\vert $$，$$h_n\to h:=\min\{a,b/M\}$$。此外 $$\vert \varphi_n(x)-y_0\vert \le b$$，故一致有界；当 $$\varepsilon_n\le1$$ 时，
>
> $$
> \vert \varphi_n(x)-\varphi_n(x')\vert =\Bigl\vert \int_x^{x'}f_n(s,\varphi_n(s))\,ds\Bigr\vert \le M_n\vert x-x'\vert \le(M+1)\vert x-x'\vert ,
>
> $$
>
> 所以函数列等度连续。
>
> 取 $$0<\tau<h$$，则当 $$n$$ 足够大时，$$[x_0-\tau,x_0+\tau]\subseteq[x_0-h_n,x_0+h_n]$$。
>
> 在 $$[x_0-\tau,x_0+\tau]$$ 上应用 Arzelà–Ascoli 引理，可选出一致收敛子列 $$\varphi_{n_k}\Rightarrow\varphi$$。在积分方程中取极限可知，$$\varphi$$ 解原初值问题。
>
> $$
> \begin{cases} y' = f_n \\ y(x_0) = y_0 \end{cases} \ (\varphi_n), \qquad \begin{cases} y' = f \\ y(x_0) = y_0 \end{cases} \ (\varphi), \qquad f_n = f + \varepsilon_n \to f.
>
> $$
>
> 更一般地，对原初值问题的任意解 $$y$$，第一比较原理给出：$$x>x_0$$ 时 $$\varphi_n(x)>y(x)$$，$$x<x_0$$ 时 $$\varphi_n(x)<y(x)$$。
>
> 沿子列取极限，便知 $$\varphi$$ 在右侧是最大值解，在左侧是最小值解。
>
> 再取 $$\varepsilon_n\uparrow0-$$ 重复上述过程，得到右侧的最小值解与左侧的最大值解。将左右同类的解在 $$x_0$$ 处拼接；两侧导数都等于 $$f(x_0,y_0)$$，故拼接后仍为解，从而得到整个邻域上的最大值解和最小值解。$$\square$$

> **定理：第二比较原理（second comparison principle）。**
> 考虑如下两个初值问题，其中 $$f,F$$ 连续，且满足非严格不等式 $$f\le F$$：
>
> $$
> \begin{cases}y'=f(x,y),\\y(x_0)=y_0\end{cases}\quad(\times),\qquad\begin{cases}y'=F(x,y),\\y(x_0)=y_0\end{cases}\quad(\times\times),\qquad f(x,y)\le F(x,y).
>
> $$
>
> 对 $$(\times)$$，取 $$\varphi$$ 为右侧 $$[x_0,b)$$ 上的最小值解、左侧 $$(a,x_0]$$ 上的最大值解；
> 对 $$(\times\times)$$，取 $$\psi$$ 为右侧的最大值解、左侧的最小值解。
>
> 则在共同存在区间内，$$x\ge x_0$$ 时 $$\varphi(x)\le\psi(x)$$，而 $$x\le x_0$$ 时 $$\varphi(x)\ge\psi(x)$$。
>
> **证明。** 取 $$\varepsilon_n\downarrow0$$，分别构造 $$y'=F(x,y)+\varepsilon_n$$、$$y(x_0)=y_0$$ 的解 $$\psi_n$$，以及 $$y'=f(x,y)-\varepsilon_n$$、$$y(x_0)=y_0$$ 的解 $$\varphi_n$$。
> 原笔记旁注：此处必须先构造严格不等式。
>
> 按最大值解、最小值解的存在性证明，可在共同紧区间上选取子列，使 $$\psi_{n_k}\Rightarrow\psi$$、$$\varphi_{n_k}\Rightarrow\varphi$$。
>
> 对近似方程应用第一比较原理，再取极限，即得结论；在较大的共同存在区间上逐段应用同一论证即可。$$\square$$

> **例 ★。** 初值问题 $$y'=x^2+(y+1)^2$$、$$y(0)=0$$ 的最大存在区间 $$(T_-,T_+)$$ 满足 $$T_+\in(\pi/4,1)$$。
>
> **证明。** 该问题的解唯一。令 $$z=y+1$$，则 $$z'=x^2+z^2$$，由前面的 Liouville 例可知最大存在区间有界。
>
> **第 1 步：证明 $$T_+\in[\pi/4,1]$$。** 在 $$\vert x\vert \le1$$ 时比较以下三个方程：
>
> $$
> \begin{cases} y' = (y+1)^2 \\ y(0) = 0 \end{cases} \qquad \begin{cases} y' = x^2 + (y+1)^2 \\ y(0) = 0 \end{cases} \qquad \begin{cases} y' = 1 + (y+1)^2 \\ y(0) = 0 \end{cases}
>
> $$
>
> 由比较原理，在各解的共同存在区间内有
>
> $$
> \frac{-1}{x-1} - 1 \ \le\ y(x) \ \le\ \tan\Bigl(x + \frac{\pi}{4}\Bigr) - 1.
>
> $$
>
> 原笔记旁注：左端比较函数在 $$[0,1)$$ 上存在，右端比较函数在 $$[0,\pi/4)$$ 上存在。
>
> 结合延拓定理与两端比较函数的发散时刻，得到 $$T_+\in[\pi/4,1]$$。
>
> **第 2 步：证明两个端点均不能取到。**
>
> 因为 $$y'>0$$，可将解反解为 $$x=\varphi(y)$$，于是
>
> $$
> \varphi'(y)=\frac{1}{\varphi(y)^2+(y+1)^2},\qquad\lim_{y\to+\infty}\varphi(y)=T_+.
>
> $$
>
> 因此 $$\varphi(y)-\varphi(0)=\int_0^y ds/[\varphi(s)^2+(s+1)^2]$$。令 $$y\to+\infty$$，得到 $$T_+=\int_0^{+\infty}ds/[\varphi(s)^2+(s+1)^2]$$。
>
> 第 1 步给出 $$0<\varphi(s)<T_+\le1$$（$$s>0$$），从而
>
> $$
> \int_0^{+\infty} \frac{ds}{1 + (s+1)^2} < T_+ < \int_0^{+\infty} \frac{ds}{(s+1)^2} \quad \Rightarrow \quad \frac{\pi}{4} < T_+ < 1. \qquad \square
>
> $$

## 2.6 解对数据与参数的依赖

> **问题。** 初始数据或参数发生微小变化时，解的变化是小还是大？

这两类问题可以相互转化，并纳入统一的框架。

考虑原问题：$$y'=f(x,y,\lambda)$$，$$y(x_0)=y_0$$。

**化简方法 1。** 令 $$u:=y-y_0$$、$$t:=x-x_0$$，则

$$
\begin{cases} u'(t) = g(u, t, \Lambda) \\ u(0) = 0 \end{cases}, \qquad \Lambda := (x_0, y_0, \lambda).
$$

其中 $$g(u,t,\Lambda)=f(t+x_0,u+y_0,\lambda)$$，这样就把初始时刻和初值都并入了参数。
**化简方法 2。** 令 $$U(x)=(y(x)\ \ z(x))^T$$，考虑

$$
\begin{cases} y' = f(x,y,\lambda) \\ y(x_0) = y_0 \end{cases} \qquad \begin{cases} z' = 0 \\ z(x_0) = \lambda \end{cases}
$$

于是得到 $$U'(x)=F(x,U)=\begin{pmatrix}f(x,y,z)\\0\end{pmatrix}$$，$$U(x_0)=\begin{pmatrix}y_0\\\lambda\end{pmatrix}$$，即将参数作为导数为零的附加未知量。

因此需要考虑 $$y\in\mathbb{R}^n$$ 的方程组：

$$
y : \mathbb{R} \to \mathbb{R}^n, \qquad f : \mathbb{R} \times \mathbb{R}^n \to \mathbb{R}^n, \qquad \begin{cases} y' = f(x,y) \\ y(x_0) = y_0 \end{cases}
$$

前面证明的结论仍适用，包括：

(1) Picard–Lindelöf 定理；(2) Peano 定理；(3) 解的延拓定理。

下面再补充线性方程组的一个基本结论。

(4) 对 $$y'=A(x)y+b(x)$$，若矩阵 $$A$$ 和向量 $$b$$ 在区间 $$(a,b)$$ 上连续，则每个初值问题都有唯一解，并可延拓到整个 $$(a,b)$$。

**证明。** 只需证明解在任意紧子区间 $$[c,d]\subset(a,b)$$ 上有界。计算得

$$
\frac{d}{dx}\, \Vert  y(x) \Vert ^2 = \frac{d}{dx}\, y(x)^T y(x) = y(x)^T \bigl( A(x)y + b(x) \bigr) + \bigl( y^T A^T + b^T \bigr) y(x)
\le 2\, \Vert  y(x) \Vert  \cdot \bigl( \Vert  A(x) \Vert  \cdot \Vert  y(x) \Vert  + \Vert  b(x) \Vert  \bigr),
$$

$$
\Rightarrow \frac{d}{dx}\, \Vert  y(x) \Vert  \le \Vert  A(x) \Vert  \cdot \Vert  y(x) \Vert  + \Vert  b(x) \Vert  \le M \cdot \Vert  y(x) \Vert  + N.
$$

当 $$y\neq0$$ 时，上式可直接由 $$\Vert y\Vert ^2$$ 的导数推出；在零点处可使用上右导数，或以 $$\sqrt{\Vert y\Vert ^2+\epsilon}$$ 正则化后令 $$\epsilon\downarrow0$$。由 Gronwall 不等式，$$\Vert y(x)\Vert $$ 在该紧区间内有界。$$\square$$

### 2.6.1 连续依赖

> **定理：连续依赖（continuous dependence）。**
> 设 $$\Omega\subseteq\mathbb{R}\times\mathbb{R}^n$$ 为有界区域，考虑 $$y'=f(x,y)$$、$$y(x_0)=y_0$$。
>
> 假设 $$f\in C(\Omega)$$，且各初值问题的解局部唯一。固定一个解及其存在区间内部的紧区间 $$I_0$$，并假定该解在 $$I_0$$ 上的图像包含于 $$\Omega$$ 中。
>
> 则充分接近 $$(x_0,y_0)$$ 的初值所对应的解也在 $$I_0$$ 上存在，且 $$\varphi(x;x_0,y_0)$$ 关于初值连续。更准确地说，
> 对任意 $$\varepsilon>0$$，存在 $$\delta>0$$，使 $$\vert x_0-\widetilde x_0\vert +\Vert y_0-\widetilde y_0\Vert <\delta$$ 时，有
>
> $$
> \Rightarrow \Vert  \varphi(x\,;\, x_0, y_0) - \varphi(x\,;\, \tilde{x}_0, \tilde{y}_0) \Vert  < \varepsilon, \quad \forall x \in I_0.
>
> $$
>
> **证明。** 先在参考解图像附近取一个紧管状邻域，使其仍包含于 $$\Omega$$；在该邻域上 $$f$$ 有统一界 $$M$$。以下紧性论证先用于邻近解离开该邻域之前的区间；若存在提前离开的序列，其极限由唯一性只能是参考解，与离开边界矛盾。因此可取得共同的 $$I_0$$。现在反设连续依赖不成立，则存在 $$\varepsilon_0>0$$，对每个 $$n$$，
> 都可找到满足 $$\Vert (x_0^{(n)},y_0^{(n)})-(x_0,y_0)\Vert <1/n$$ 的初值，以及 $$x_n\in I_0$$，使
> $$\Vert  \varphi(x_n\,;\, x_0^{(n)}, y_0^{(n)}) - \varphi(x_n\,;\, x_0, y_0) \Vert  \ge \varepsilon_0$$.
>
> 由于 $$I_0$$ 紧，可取子列使 $$x_{n_k}\to x^*\in I_0$$。
>
> 检查函数列 $$\varphi(x;x_0^{(n)},y_0^{(n)})$$ 一致有界且等度连续：
>
> (1) 由积分表示 $$\varphi(x;x_0^{(n)},y_0^{(n)})=y_0^{(n)}+\int_{x_0^{(n)}}^x f(s,\varphi(s))\,ds$$ 及统一界 $$M$$，得到一致有界性。
>
> (2) $$\vert  \varphi(x\,;\, x_0^{(n)}, y_0^{(n)}) - \varphi(\tilde{x}\,;\, x_0^{(n)}, y_0^{(n)}) \vert  = \bigl\vert  \int_x^{\tilde{x}} f(s, \varphi(s))\, ds \bigr\vert  \le M\, \vert x - \tilde{x}\vert $$.
>
> 由 Arzelà–Ascoli 引理，再取子列，使 $$\varphi(x;x_0^{(n_k)},y_0^{(n_k)})\Rightarrow\widetilde\varphi(x)$$。
>
> 在积分式中取极限，得到 $$\widetilde\varphi$$ 解原初值问题；由唯一性，$$\widetilde\varphi(x)=\varphi(x;x_0,y_0)$$。
>
> 结合一致收敛、$$x_{n_k}\to x^*$$ 和极限函数的连续性，令 $$k\to\infty$$，得到
>
> $$
> 0=\Vert \varphi(x^*;x_0,y_0)-\varphi(x^*;x_0,y_0)\Vert \ge\varepsilon_0,
>
> $$
>
> 矛盾。$$\square$$
> **引理：定量估计（quantitative bound）。**
> 设 $$\varphi,\psi$$ 分别是 $$y'=f(x,y)$$ 在初值 $$y(x_0)=y_0$$ 和 $$y(x_0)=\widetilde y_0$$ 下的解，且都在区间 $$I$$ 上存在。
>
> 若 $$f$$ 在包含两条解曲线的区域内关于 $$y$$ 满足 Lipschitz 条件，常数为 $$L$$，则 $$\vert \varphi(x)-\psi(x)\vert \le\vert y_0-\widetilde y_0\vert e^{L\vert x-x_0\vert }$$。
>
> **证明。** 平移后不妨设 $$x_0=0$$。由积分表示，
>
> $$
> \vert \varphi(x)-\psi(x)\vert =\Bigl\vert y_0-\widetilde y_0+\int_{x_0}^x\bigl(f(s,\varphi(s))-f(s,\psi(s))\bigr)\,ds\Bigr\vert .
>
> $$
>
> 使用 Lipschitz 条件，再应用 Gronwall 不等式，即得结论；左侧区间用反射处理。$$\square$$

### 2.6.2 对数据与参数的 $$C^1$$ 依赖

> **定理：$$C^1$$ 依赖（$$C^1$$ dependence）。**
> $$\begin{cases} y' = f(x,y,\lambda) \\ y(0) = 0 \end{cases}$$, $$\quad \Omega = \{ \Vert x\Vert  \le a,\ \Vert y\Vert  \le b,\ \Vert \lambda\Vert  \le c \}$$, $$f \in C(\Omega)$$, $$f_y, f_\lambda \in C(\Omega)$$.
>
> 令 $$M_f:=\max_\Omega\Vert f\Vert $$。则解 $$y=\varphi(x,\lambda)$$ 在下述区域内部关于 $$(x,\lambda)$$ 为 $$C^1$$，并在时间端点具有相应的单侧导数：
>
> $$
> D:=\{\vert x\vert \le h,\ \Vert \lambda\Vert <c\},\qquad h:=\min\{a,b/M_f\}.
>
> $$
>
> 当 $$M_f=0$$ 时约定 $$b/M_f=+\infty$$。这里 $$f_y$$、$$f_\lambda$$ 分别表示对状态变量、参数的导数。
> **证明。** 由方程已知 $$\varphi$$ 关于 $$x$$ 为 $$C^1$$，只需证明它关于 $$\lambda$$ 的可微性及导数的连续性。
>
> 解满足积分方程 $$\varphi(x,\lambda)=\int_0^x f(s,\varphi(s,\lambda),\lambda)\,ds$$。
>
> 若暂时假设 $$\varphi$$ 关于 $$\lambda$$ 可微，则形式求导得到
>
> $$
> \frac{\partial\varphi}{\partial\lambda}=\int_0^x\Bigl[\frac{\partial f}{\partial y}(s,\varphi,\lambda)\frac{\partial\varphi}{\partial\lambda}+\frac{\partial f}{\partial\lambda}(s,\varphi,\lambda)\Bigr]\,ds.
>
> $$
>
> 因此 $$u:=\partial\varphi/\partial\lambda$$ 应满足以下一阶线性方程，称为变分方程（variational equation）：
>
> $$
> \begin{cases} \dfrac{du}{dx} = \dfrac{\partial f}{\partial y}(x, \varphi(x,\lambda), \lambda) \cdot u + \dfrac{\partial f}{\partial \lambda}(x, \varphi(x,\lambda), \lambda) \\ u(0, \lambda) = 0 \end{cases} \quad (\times)
>
> $$
>
> 所以只需完成以下两点：
>
> ① 证明 $$(\times)$$ 在 $$\vert x\vert \le h$$、$$\Vert \lambda\Vert <c$$ 上具有唯一解。
>
> ② 证明该解确实是所求导数，即
>
> $$
> \vert  \varphi(x, \lambda) - \varphi(x, \lambda_0) - u(x, \lambda_0)(\lambda - \lambda_0) \vert  = o(\vert \lambda - \lambda_0\vert ).
>
> $$
>
> ① 由一阶线性方程理论得到。下面证明 ②。利用积分表示及沿线段的积分中值公式，逐步计算：
>
> $$
> \varphi(x, \lambda) - \varphi(x, \lambda_0) - u(x, \lambda_0)(\lambda - \lambda_0)
>
> $$
>
> $$
>
> = \int_0^x f(s, \varphi(s, \lambda), \lambda)\, ds - \int_0^x f(s, \varphi(s, \lambda_0), \lambda_0)\, ds
> - \int_0^x \Bigl[ \frac{\partial f}{\partial y}(s, \varphi(s, \lambda_0), \lambda_0)\, u(s, \lambda_0) + \frac{\partial f}{\partial \lambda}(s, \varphi(s, \lambda_0), \lambda_0) \Bigr] (\lambda - \lambda_0)\, ds
>
> $$
>
> $$
>
> = \int_0^x \int_0^1 \frac{\partial f}{\partial \lambda}(s, \varphi(s, \lambda),\, \theta\lambda + (1-\theta)\lambda_0)\, d\theta\, (\lambda - \lambda_0)\, ds
> + \int_0^x \int_0^1 \frac{\partial f}{\partial y}(s,\, \theta\varphi(s, \lambda) + (1-\theta)\varphi(s, \lambda_0),\, \lambda_0)\, d\theta\, \bigl( \varphi(s, \lambda) - \varphi(s, \lambda_0) \bigr) ds
>
> $$
>
> $$
>
> - \int_0^x \frac{\partial f}{\partial y}(s, \varphi(s, \lambda_0), \lambda_0)\, u(s, \lambda_0)\, (\lambda - \lambda_0)\, ds
> - \int_0^x \frac{\partial f}{\partial \lambda}(s, \varphi(s, \lambda_0), \lambda_0)\, (\lambda - \lambda_0)\, ds
>
> $$
>
> $$
>
> = \int_0^x \int_0^1 \Bigl[ \frac{\partial f}{\partial \lambda}(s, \varphi(s, \lambda),\, \theta\lambda + (1-\theta)\lambda_0) - \frac{\partial f}{\partial \lambda}(s, \varphi(s, \lambda_0), \lambda_0) \Bigr] d\theta\, ds\, (\lambda - \lambda_0)
>
> $$
>
> $$
>
> + \int_0^x \int_0^1 \frac{\partial f}{\partial y}(s,\, \theta\varphi(s, \lambda) + (1-\theta)\varphi(s, \lambda_0),\, \lambda_0)\, d\theta\, \bigl[ \varphi(s, \lambda) - \varphi(s, \lambda_0) - u(s, \lambda_0)(\lambda - \lambda_0) \bigr] ds
>
> $$
>
> $$
>
> + \int_0^x \int_0^1 \Bigl[ \frac{\partial f}{\partial y}(s,\, \theta\varphi(s, \lambda) + (1-\theta)\varphi(s, \lambda_0),\, \lambda_0) - \frac{\partial f}{\partial y}(s, \varphi(s, \lambda_0), \lambda_0) \Bigr] d\theta\, u(s, \lambda_0)(\lambda - \lambda_0)\, ds
>
> $$
>
> 记 $$\Delta(x):=\vert \varphi(x,\lambda)-\varphi(x,\lambda_0)-u(x,\lambda_0)(\lambda-\lambda_0)\vert $$。由 $$f_y$$、$$f_\lambda$$ 和 $$\varphi$$ 的连续性，在固定参数的紧邻域内，可以选取统一常数 $$K$$ 控制有关导数及 $$u$$；当 $$\lambda$$ 足够接近 $$\lambda_0$$ 时，差值由任意给定的 $$\varepsilon_1>0$$ 控制，故
>
> $$
> \Delta(x) \le \Bigl\vert  \int_0^x \int_0^1 \varepsilon_1\, d\theta\, ds\, (\lambda - \lambda_0) \Bigr\vert  + \Bigl\vert  \int_0^x \int_0^1 K\, d\theta\, \Delta(s)\, ds \Bigr\vert  + \Bigl\vert  \int_0^x \int_0^1 \varepsilon_1\, d\theta\, K(\lambda - \lambda_0)\, ds \Bigr\vert
>
> $$
>
> 对 $$x\in[0,h]$$，有 $$\Delta(x)\le\varepsilon_1h\vert \lambda-\lambda_0\vert +\varepsilon_1Kh\vert \lambda-\lambda_0\vert +K\int_0^x\Delta(s)\,ds$$。
>
> 由 Gronwall 不等式，$$\Delta(x)\le\varepsilon_1(K+1)h\vert \lambda-\lambda_0\vert e^{Kx}$$，于是
>
> $$
> \frac{\Delta(x)}{\vert \lambda - \lambda_0\vert } \le \varepsilon_1 (K+1)\, h\, e^{Kh} < \varepsilon \quad \Rightarrow \quad \lim_{\lambda \to \lambda_0} \frac{\Delta(x)}{\vert \lambda - \lambda_0\vert } = 0.
>
> $$
>
> 对 $$x\in[-h,0]$$ 的证明类似。最后，变分方程的系数和非齐次项随参数连续变化，由前面的连续依赖定理，其解 $$u$$ 也连续，故 $$\varphi$$ 确为 $$C^1$$。$$\square$$

> **推论。**
> 在该定理中，若 $$f\in C^k(\Omega)$$，则 $$\varphi(x,\lambda)$$ 也具有相应的 $$C^k$$ 正则性。证明可对导数阶数归纳进行。

> **定理：解析依赖（analytic dependence）。**
> 若 $$f$$ 在 $$\Omega$$ 内关于全部变量解析，则解在相应存在区域的内部解析。原笔记还附有“若仅关于 $$\lambda$$ 解析，则解也关于 $$\lambda$$ 解析”的表述；这一参数版本的条件不完整，通常还需对状态变量 $$y$$ 的解析性作相应假设，故此处保留为待核说明，不将其作为已经证明的结论。

> **例。** 对初值问题 $$\dfrac{dy}{dx}=y+\lambda(x+y^2)$$、$$y(0)=1$$，求 $$\left.\dfrac{\partial y}{\partial\lambda}\right\vert _{\lambda=0}$$。
>
> **解。** 由积分表示，$$y(x,\lambda)=1+\int_0^x[y(s,\lambda)+\lambda(s+y^2(s,\lambda))]\,ds$$，故
>
> $$
> \frac{\partial y}{\partial\lambda}(x,\lambda)=\int_0^x\Bigl[\frac{\partial y}{\partial\lambda}(s,\lambda)+s+y^2(s,\lambda)+2\lambda y(s,\lambda)\frac{\partial y}{\partial\lambda}(s,\lambda)\Bigr]\,ds.
>
> $$
>
> 因此 $$u(x,\lambda):=\partial y/\partial\lambda$$ 满足一阶线性方程
>
> $$
> \begin{cases} \dfrac{d}{dx}\, u(x, \lambda) = (1 + 2\lambda\, y(x, \lambda))\, u(x, \lambda) + (x + y^2(x, \lambda)) \\ u(0, \lambda) = 0 \end{cases}
>
> $$
>
> 用积分因子法求解得
>
> $$
> e^{-\int_0^x A(s)\, ds}\ u(x, \lambda) = \int_0^x e^{-\int_0^z A(s)\, ds}\ B(z)\, dz,
> \qquad A(x, \lambda) = 1 + 2\lambda\, y(x, \lambda), \quad B(x, \lambda) = x + y^2(x, \lambda).
>
> $$
>
> 当 $$\lambda=0$$ 时，原方程给出 $$y(x,0)=e^x$$。代入上式，得到
>
> $$
> e^{-x}\ u(x, 0) = \int_0^x (z e^{-z} + e^z)\, dz = e^x - e^{-x}(x+1),
>
> $$
>
> 因而 $$u(x,0)=e^{2x}-(x+1)$$。$$\square$$
