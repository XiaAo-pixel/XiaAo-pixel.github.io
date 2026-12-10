---
layout: note
kind: note
title: "第4章　幂级数法"
course: ode
order: 4
date: 2026-10-26
---

本章用幂级数法（power series method）研究常微分方程。首先通过优级数证明解析解的存在性；随后讨论二阶线性方程在常点与正则奇点附近的解，并用几类典型方程说明计算方法。

## 4.1 Cauchy 解析解理论

考虑初值问题（initial value problem）

$$
\begin{cases}
y'=f(x,y),\\
y(x_0)=y_0,
\end{cases}
$$

其中 $$f$$ 在包含 $$(x_0,y_0)$$ 的区域 $$\Omega\subseteq\mathbb{R}\times\mathbb{R}^n$$ 内为解析函数（analytic function）。Picard 定理（Picard theorem）已经保证局部解的存在唯一性；接下来要证明，这个解本身也是解析的。

> **定义：优级数（majorant series）。** 考虑两个幂级数
>
> $$
> \text{(I)}\quad\sum_{i,j}a_{ij}(x-x_0)^i(y-y_0)^j,
> \qquad
> \text{(II)}\quad\sum_{i,j}A_{ij}(x-x_0)^i(y-y_0)^j.
> $$
>
> 这里 $$i\ge0$$，$$j=(j_1,\ldots,j_n)$$ 是多重指标（multi-index），$$(y-y_0)^j=\prod_{k=1}^n(y_k-y_{0k})^{j_k}$$。若 $$\vert a_{ij}\vert \le A_{ij}$$、$$A_{ij}\ge0$$，且级数 (II) 收敛，就称 (II) 为 (I) 的优级数。其作用是用非负系数级数控制原级数的绝对收敛性。

> **引理：解析函数的一个优级数。** 在 $$(x_0,y_0)$$ 附近取一个幂级数收敛的多圆盘，再取较小的半径 $$0<a<\alpha$$、$$0<b<\beta$$。存在 $$M>0$$，使
>
> $$
> F(x,y):=\frac{M}{\left(1-\frac{x-x_0}{a}\right)
> \prod_{k=1}^{n}\left(1-\frac{y_k-y_{0k}}{b}\right)}
> $$
>
> 的幂级数展开逐项控制 $$f$$ 的各分量。在这里，$$\vert x-x_0\vert <a$$，$$\vert y_k-y_{0k}\vert <b$$。
>
> **证明。** 将一个分量写成 $$\sum_{i,j}a_{ij}(x-x_0)^i(y-y_0)^j$$。由较大多圆盘内的绝对收敛性，可选取统一的常数 $$M$$，使所有系数满足
>
> $$
> \vert a_{ij}\vert a^ib^{\vert j\vert }\le M,\qquad \vert j\vert =j_1+\cdots+j_n.
> $$
>
> 令 $$A_{ij}=M/(a^ib^{\vert j\vert })$$，将各个几何级数相乘，得到
>
> $$
> \begin{aligned}
> \sum_{i,j}A_{ij}(x-x_0)^i(y-y_0)^j
> &=M\sum_{i,j}\left(\frac{x-x_0}{a}\right)^i
>   \prod_{k=1}^n\left(\frac{y_k-y_{0k}}{b}\right)^{j_k}\\
> &=F(x,y).
> \end{aligned}
> $$
>
> 又因为 $$\vert a_{ij}\vert \le A_{ij}$$，所以这正是所需的优级数。对有限个分量取共同的 $$M$$ 即可。$$\square$$

> **引理：优级数方程的解析解。** 方程组
>
> $$
> \begin{cases}
> y_k'=F(x,y),&k=1,\ldots,n,\\
> y(x_0)=y_0
> \end{cases}
> $$
>
> 在 $$\vert x-x_0\vert <\rho$$ 内有解析解，其中
>
> $$
> \rho=a\left(1-e^{-b/[aM(n+1)]}\right).
> $$
>
> **证明。** 所有分量的导数相同，因而增量 $$y_k-y_{0k}$$ 相等。记共同增量为 $$z$$，则
>
> $$
> z'=\frac{M}{\left(1-\frac{x-x_0}{a}\right)(1-z/b)^n},\qquad z(x_0)=0.
> $$
>
> 分离变量并积分可得
>
> $$
> \frac{b}{n+1}(1-z/b)^{n+1}-\frac{b}{n+1}
> =aM\ln\left(1-\frac{x-x_0}{a}\right).
> $$
>
> 因此，取在 $$x=x_0$$ 处等于 $$1$$ 的根式分支，有
>
> $$
> z=b-b\left[1+\frac{(n+1)aM}{b}
> \ln\left(1-\frac{x-x_0}{a}\right)\right]^{1/(n+1)}.
> $$
>
> 当 $$\vert x-x_0\vert <\rho$$ 时，具体地有
>
> $$
> \left\vert \frac{(n+1)aM}{b}\ln\left(1-\frac{x-x_0}{a}\right)\right\vert
> \le\frac{(n+1)aM}{b}\left[-\ln\left(1-\frac{\vert x-x_0\vert }{a}\right)\right]<1.
> $$
>
> 因此可以继续对根式作幂级数展开。这就给出了 $$y_k=y_{0k}+z$$ 的解析表达式。$$\square$$

> **定理：Cauchy 解析解定理（Cauchy's analytic existence theorem）。** 若 $$f(x,y)$$ 在 $$(x_0,y_0)$$ 附近解析，则上述初值问题有唯一的局部解析解；选定前述 $$a,b,M$$ 后，解至少在 $$\vert x-x_0\vert <\rho$$ 内解析。
>
> **证明。** 解析性蕴含局部 Lipschitz 条件，故唯一性由 Picard 定理得到。下面证明解析性。
>
> 写成
>
> $$
> f_k(x,y)=\sum_{i,j}a^k_{ij}(x-x_0)^i(y-y_0)^j,
> \qquad
> y_k(x)=y_{0k}+\sum_{m\ge1}c_{k,m}(x-x_0)^m.
> $$
>
> 证明分两步：先按形式幂级数（formal power series）确定系数，再利用优级数证明收敛。
>
> 首先，由方程和链式法则得到
>
> $$
> \begin{aligned}
> c_{k,1}&=f_k(x_0,y_0)=a^k_{0,0},\\
> c_{k,2}&=\frac12\left[
> \frac{\partial f_k}{\partial x}
> +\sum_{l=1}^n\frac{\partial f_k}{\partial y_l}f_l
> \right]_{(x_0,y_0)}.
> \end{aligned}
> $$
>
> 一般地，反复求导或比较系数可得
>
> $$
> c_{k,m}=\frac{y_k^{(m)}(x_0)}{m!}
> =P_{k,m}\left(a^l_{ij}:1\le l\le n,\ i+\vert j\vert \le m-1\right),
> $$
>
> 其中 $$P_{k,m}$$ 是由递推运算确定的多项式。因此每个系数只依赖有限个已知系数。
>
> 其次，对各分量使用上面的共同优级数 $$F$$。优级数方程的解已经解析，其非负系数通过相同的递推过程控制 $$\vert c_{k,m}\vert $$。于是原级数绝对收敛，并且可以逐项求导、代入方程。$$\square$$
>
> **校订说明。** 原笔记的二阶系数中漏写了链式法则的乘积与求和，这里已补全。

> **例：Riccati 方程（Riccati equation）。** 对于 $$y'+y^2=x$$，设 $$y=\sum_{n\ge0}c_nx^n$$。代入后得到
>
> $$
> \sum_{k\ge1}kc_kx^{k-1}
> +\sum_{k\ge0}\left(\sum_{m+n=k}c_mc_n\right)x^k=x.
> $$
>
> 比较各次幂的系数，得到递推式
>
> $$
> \begin{cases}
> c_1+c_0^2=0,\\
> 2c_2+c_0c_1+c_1c_0=1,\\
> (k+1)c_{k+1}+\displaystyle\sum_{m+n=k}c_mc_n=0,&k\ge2.
> \end{cases}
> $$
>
> 给定初值 $$c_0=y(0)$$ 后，所有其余系数都由此确定；解析解定理保证所得级数在原点附近收敛。

## 4.2 用幂级数求解二阶线性方程

考虑 $$A(x)y''+B(x)y'+C(x)y=0$$，其中 $$A,B,C$$ 为解析函数。能否直接使用普通的 Taylor 级数，取决于最高阶导数的系数在展开点是否为零。

### 4.2.1 常点处的幂级数解

若 $$A(x_0)\ne0$$，则称 $$x_0$$ 为常点（ordinary point）。由连续性，附近仍有 $$A(x)\ne0$$，因此可以除以 $$A(x)$$，将方程化为

$$
y''+p(x)y'+q(x)y=0.
$$

> **定理。** 若 $$p,q$$ 在以 $$x_0$$ 为中心、半径为 $$r$$ 的圆盘内解析，则对任意给定的 $$y(x_0),y'(x_0)$$，初值问题的唯一解也在该圆盘内解析。相应地，它的 Taylor 级数在 $$\vert x-x_0\vert <r$$ 内收敛。
>
> **证明思路。** 令 $$w=(y,y')^{\mathsf T}$$，则
>
> $$
> w'=\begin{pmatrix}0&1\\-q(x)&-p(x)\end{pmatrix}w.
> $$
>
> 前一节的定理给出局部解析解。由于这是系数解析的线性系统，解可以沿系数解析圆盘内的任意有限路径继续延拓；线性增长估计排除了路径内部的有限时爆破。再由唯一性与圆盘的单连通性，这些局部解析解拼接成整个圆盘内的解析解。$$\square$$
>
> **校订说明。** 这里的半径指系数幂级数的解析半径，而不是仅指实轴上的区间。原笔记试图让前一节估计中的 $$\beta\to\infty$$，但其中的 $$M$$ 也可能依赖 $$\beta$$，不能直接据此取极限。

> **例：Hermite 方程（Hermite equation）。** 考虑 $$y''-2xy'+\lambda y=0$$。设 $$y=\sum_{n\ge0}c_nx^n$$，则
>
> $$
> \sum_{k\ge0}(k+2)(k+1)c_{k+2}x^k
> -2x\sum_{k\ge1}kc_kx^{k-1}
> +\lambda\sum_{k\ge0}c_kx^k=0.
> $$
>
> 比较系数，等价地有 $$n(n-1)c_n+[\lambda-2(n-2)]c_{n-2}=0$$，于是
>
> $$
> c_{n+2}=\frac{2n-\lambda}{(n+2)(n+1)}c_n,\qquad n\ge0.
> $$
>
> 当 $$\lambda=2N$$、$$N\in\mathbb{Z}_{\ge0}$$ 时，与 $$N$$ 同奇偶的那一支级数可以终止；将另一支的初始系数置零，就得到一个 $$N$$ 次多项式解。经通常的归一化后，它称为 Hermite 多项式（Hermite polynomial）。注意：并非任意偶整数 $$\lambda$$ 都产生多项式解，也不是此时的每个解都是多项式。

> **例：Legendre 方程（Legendre equation）。** 在 $$x=0$$ 附近考虑
>
> $$
> (1-x^2)y''-2xy'+\lambda(\lambda+1)y=0.
> $$
>
> 设 $$y=\sum_{n\ge0}c_nx^n$$，逐项求导有 $$y'=\sum_{n\ge1}nc_nx^{n-1}$$、$$y''=\sum_{n\ge2}n(n-1)c_nx^{n-2}$$。代入并合并同次幂，得到
>
> $$
> (k+2)(k+1)c_{k+2}+(\lambda+k+1)(\lambda-k)c_k=0.
> $$
>
> 因而，偶次和奇次系数分别构成一条递推链。

### 4.2.2 奇点与 Frobenius 方法

若 $$A(x_0)=0$$，则需要研究奇点（singular point）附近的解。普通幂级数往往不足以描述它们；下面两个例子说明为何要引入更一般的幂。

> **例：Euler 方程（Euler equation）。** 对于 $$x^2y''-2y=0$$，尝试 $$y=x^\rho$$，得到
>
> $$
> \rho(\rho-1)-2=0,\qquad \rho=2\ \text{或}\ -1.
> $$
>
> 因此通解为 $$y=c_1x^2+c_2/x$$。其中 $$1/x$$ 这一支在原点不解析。

> **例：半整数幂。** 对于
>
> $$
> x^2y''+xy'+\left(x^2-\frac14\right)y=0,
> $$
>
> 在 $$x>0$$ 上令 $$u=y\sqrt{x}$$，方程化为 $$u''+u=0$$。于是得到两个线性无关的解
>
> $$
> \begin{aligned}
> y_1&=\frac{\cos x}{\sqrt{x}}
> =\sum_{k\ge0}\frac{(-1)^k}{(2k)!}x^{2k-1/2},\\
> y_2&=\frac{\sin x}{\sqrt{x}}
> =\sum_{k\ge0}\frac{(-1)^k}{(2k+1)!}x^{2k+1/2}.
> \end{aligned}
> $$

> **定义：广义幂级数（generalized power series）。** 形如
>
> $$
> f(x)=\sum_{n\ge0}a_n(x-x_0)^{n+\rho}
> $$
>
> 的表达式称为指数为 $$\rho$$ 的广义幂级数。涉及非整数幂或对数时，需要选定 $$x_0$$ 一侧的区间，或在复平面中选定一个分支。以下平移至 $$x_0=0$$ 后，默认在 $$x>0$$ 上讨论。

> **Frobenius 定理（Frobenius theorem）。** 设方程可写成
>
> $$
> (x-x_0)^2P(x)y''+(x-x_0)Q(x)y'+R(x)y=0,
> $$
>
> 其中 $$P,Q,R$$ 在 $$x_0$$ 附近解析且 $$P(x_0)\ne0$$。若 $$x_0$$ 确实是奇点，这种奇点称为正则奇点（regular singular point）。原笔记采用的条件“$$Q(x_0)$$、$$R(x_0)$$ 至少一个非零”是保证它为奇点的一个充分条件。
>
> 除以 $$P$$ 后，将方程写成
>
> $$
> (x-x_0)^2y''+p(x)(x-x_0)y'+q(x)y=0.
> $$
>
> 方程至少有一个局部解形如
>
> $$
> y=\sum_{n\ge0}c_n(x-x_0)^{n+\rho},\qquad c_0\ne0.
> $$

> **说明。** 先回忆常系数的 Euler 型方程 $$x^2y''+p_0xy'+q_0y=0$$。代入 $$y=x^\rho$$，可得
>
> $$
> \rho(\rho-1)+p_0\rho+q_0=0.
> $$
>
> 这个方程称为指标方程（indicial equation），它决定解的最低次幂。

> **证明。** 平移坐标后设 $$x_0=0$$，并展开 $$p(x)=\sum_{n\ge0}p_nx^n$$、$$q(x)=\sum_{n\ge0}q_nx^n$$。令
>
> $$
> y(x,\rho)=\sum_{n\ge0}c_n(\rho)x^{n+\rho},\qquad c_0(\rho)=1,
> \qquad L=x^2\frac{d^2}{dx^2}+xp(x)\frac{d}{dx}+q(x).
> $$
>
> 定义 $$f_0(s)=s(s-1)+p_0s+q_0$$，以及 $$f_j(s)=p_js+q_j$$（$$j\ge1$$）。逐项代入后有
>
> $$
> Ly=\sum_{n\ge0}x^{n+\rho}
> \left[c_n f_0(n+\rho)+\sum_{l=0}^{n-1}c_l\bigl(p_{n-l}(l+\rho)+q_{n-l}\bigr)\right].
> $$
>
> 这里 $$n=0$$ 时内层求和为空。前三种系数关系依次为
>
> $$
> \begin{aligned}
> n=0:&\quad c_0f_0(\rho),\\
> n=1:&\quad c_1f_0(\rho+1)+c_0f_1(\rho),\\
> n\ge1:&\quad c_nf_0(\rho+n)+c_{n-1}f_1(\rho+n-1)+\cdots+c_0f_n(\rho).
> \end{aligned}
> $$
>
> 因为 $$c_0\ne0$$，必须先有 $$f_0(\rho)=0$$。若对所选的根始终有 $$f_0(n+\rho)\ne0$$（$$n\ge1$$），便可依次求出每个 $$c_n$$。对于实系数方程，分为以下三种情形。
>
> 1. **两个非实共轭根。** 两个根都可以用于递推，得到两个复解；再取实部、虚部即可得到实解。
> 2. **两个实根 $$\rho_1>\rho_2$$，且差不为整数。** 两个根都可以用于递推，得到两个线性无关的广义幂级数解。
> 3. **重根，或两实根相差正整数。** 较大的根 $$\rho_1$$ 总能用于递推。较小根的递推可能遇到零分母，因此这一过程首先只保证构造出一个解，第二个解需要另行处理。
>
> 最后证明级数收敛。任取小于 $$p,q$$ 的幂级数收敛半径的 $$r_1>0$$，存在 $$M>0$$ 使
>
> $$
> \vert p_n\vert r_1^n\le M,\qquad \vert q_n\vert r_1^n\le M.
> $$
>
> 对满足非共振条件的根，$$f_0(n+\rho)$$ 是关于 $$n$$ 的首一二次多项式且在正整数处不为零。因此存在 $$c>0$$，使 $$\vert f_0(n+\rho)\vert \ge cn^2$$。例如第一步为
>
> $$
> \vert c_1\vert =\frac{\vert p_1\rho+q_1\vert }{\vert f_0(1+\rho)\vert }\vert c_0\vert .
> $$
>
> 将这些估计代入递推式，并取充分大的常数 $$K>1$$，归纳可得 $$\vert c_n\vert \le(K/r_1)^n$$。从而 $$\sum c_nx^n$$ 至少在 $$\vert x\vert <r_1/K$$ 内收敛，证明了所需的局部解析因子。$$\square$$
>
> **校订说明。** 原展开式中 $$q_{n-l}$$ 漏在括号外，现已恢复为与 $$c_l$$ 相乘的项。对于任意非共振根，分母下界应写成 $$cn^2$$，而不应一律声称大于等于 $$n^2$$。

> **重根情形。** 若 $$\rho_1=\rho_2$$，先得到
>
> $$
> y_1(x)=\sum_{n\ge0}c_n(\rho_1)x^{n+\rho_1}.
> $$
>
> 保留 $$\rho$$ 为参数，按同样的递推式确定 $$c_n(\rho)$$，使 $$c_0=1$$。此时
>
> $$
> Ly(x,\rho)=x^\rho f_0(\rho).
> $$
>
> 对 $$\rho$$ 求导，可得
>
> $$
> L\frac{\partial y}{\partial\rho}
> =x^\rho f_0'(\rho)+x^\rho f_0(\rho)\ln x.
> $$
>
> 在重根处，$$f_0(\rho_1)=f_0'(\rho_1)=0$$，所以另一个解为
>
> $$
> y_2=\left.\frac{\partial y}{\partial\rho}\right\vert _{\rho=\rho_1}
> =y_1(x)\ln x+\sum_{n\ge0}b_nx^{n+\rho_1},
> \qquad b_n=c_n'(\rho_1).
> $$
>
> 对数项使它与 $$y_1$$ 线性无关。

> **两根相差正整数的情形。** 若 $$\rho_1>\rho_2$$ 且 $$\rho_1-\rho_2\in\mathbb{Z}_{>0}$$，第二个解一般具有形式
>
> $$
> y_2(x)=C\,y_1(x)\ln x+\sum_{n\ge0}b_nx^{n+\rho_2}.
> $$
>
> 这里的常数 $$C$$ 可能为零，不能预先将其固定为 $$1$$；半整数阶 Bessel 方程就是不需要对数项的例子。

### 4.2.3 Bessel 方程与 Bessel 函数

考虑 Bessel 方程（Bessel equation）

$$
x^2y''+xy'+(x^2-\alpha^2)y=0,\qquad \alpha\ge0.
$$

此时 $$p(x)=1$$，所以 $$p_0=1$$、$$p_j=0$$（$$j\ge1$$）；同时 $$q(x)=x^2-\alpha^2$$，所以 $$q_0=-\alpha^2$$、$$q_2=1$$，其余 $$q_j=0$$。令 $$y=\sum_{n\ge0}c_nx^{n+\rho}$$，得到

$$
f_0(\rho)=\rho^2-\alpha^2,
\qquad
f_j(\rho)=\begin{cases}0,&j=1,\\1,&j=2,\\0,&j\ge3.\end{cases}
$$

因而指标根为 $$\rho_1=\alpha$$、$$\rho_2=-\alpha$$，其差为 $$2\alpha$$。约定 $$c_{-1}=0$$，递推式为

$$
c_{n-2}+n(n+2\rho)c_n=0\quad(n\ge2),
\qquad (1+2\rho)c_1=0.
$$

**情形一：$$2\alpha\notin\mathbb{Z}$$。** 对两个根及每个正整数 $$n$$，分母均不为零，因此

$$
c_n=-\frac{c_{n-2}}{n(n+2\rho)},\qquad n\ge2.
$$

由 $$c_1=0$$ 得到所有奇次系数为零，而偶次系数为

$$
c_{2k}=\frac{(-1)^kc_0}{2^{2k}(\rho+1)(\rho+2)\cdots(\rho+k)\,k!}.
$$

取 $$c_0=1/[2^\rho\Gamma(\rho+1)]$$，便得到第一类 Bessel 函数（Bessel function of the first kind）

$$
J_\rho(x)=\sum_{k=0}^{\infty}
\frac{(-1)^k}{\Gamma(k+1+\rho)\Gamma(k+1)}
\left(\frac{x}{2}\right)^{2k+\rho}.
$$

其中 $$\Gamma$$ 是 伽马函数（Gamma function）。分别取 $$\rho=\alpha$$ 与 $$\rho=-\alpha$$，得到两个线性无关的解。

**情形二：$$2\alpha\in\mathbb{Z}$$。** 这时需要进一步区分零阶、半整数阶和正整数阶。

1. **$$\alpha=0$$：重根。** 第一个解是 $$J_0(x)$$。沿用前面固定方程、令 $$c_0(\rho)=1$$ 的参数递推法，对 $$\rho$$ 求导后可选取第二个解

   $$
   \begin{aligned}
   y_2(x)
   &=J_0(x)\ln x
   +\sum_{k\ge1}\frac{(-1)^k}{2^{2k}(k!)^2}
   \left[-\left(1+\frac12+\cdots+\frac1k\right)\right]x^{2k}\\
   &=J_0(x)\ln x-\sum_{k\ge1}\frac{(-1)^kH_k}{(k!)^2}
   \left(\frac{x}{2}\right)^{2k},
   \end{aligned}
   $$

   其中 $$H_k=1+1/2+\cdots+1/k$$ 是调和数（harmonic number）。这里的参数族采用 $$c_0=1$$ 的归一化，不应直接等同于全部阶数下的 $$J_\rho$$；若直接对 $$J_\rho$$ 的阶数求导，所得解与上式相差 $$J_0$$ 的一个常数倍。

2. **$$2\alpha$$ 为奇数：半整数阶。** 写成 $$\alpha=m+1/2$$（$$m\ge0$$）。对较小根 $$\rho=-\alpha$$，偶次递推的分母仍不为零；奇次递推在 $$n=2m+1$$ 处出现自由系数。将这个自由系数取为零后，所有奇次系数仍可取零。因此第一种情形中的 $$J_\alpha,J_{-\alpha}$$ 仍给出两个线性无关的解。

3. **$$2\alpha$$ 为正偶数：正整数阶。** 此时 $$\alpha\in\mathbb{Z}_{>0}$$，第二个解需要对数项，其形式为

   $$
   y_2(x)=C\,J_\alpha(x)\ln x+\sum_{n\ge0}b_nx^{n-\alpha}.
   $$

> **说明：第二类 Bessel 函数（Bessel function of the second kind）。** 当 $$\alpha\notin\mathbb{Z}$$ 时，定义 Neumann 函数（Neumann function）
>
> $$
> Y_\alpha(x)=\frac{J_\alpha(x)\cos(\pi\alpha)-J_{-\alpha}(x)}{\sin(\pi\alpha)}.
> $$
>
> 当 $$\alpha=n\in\mathbb{Z}_{\ge0}$$ 时，分母为零，必须用极限
>
> $$
> Y_n(x)=\lim_{\nu\to n}
> \frac{J_\nu(x)\cos(\pi\nu)-J_{-\nu}(x)}{\sin(\pi\nu)}
> $$
>
> 来定义，不能直接把整数代入商式。这样，在各个阶数下 $$J_\alpha$$ 与 $$Y_\alpha$$ 都构成一组基本解。
>
> 半整数阶给出初等函数的特例，例如
>
> $$
> J_{1/2}(x)=\sqrt{\frac{2}{\pi x}}\sin x,
> \qquad Y_{1/2}(x)=-\sqrt{\frac{2}{\pi x}}\cos x.
> $$
>
> 对固定实数 $$\alpha$$，当 $$x\to+\infty$$ 时有渐近展开（asymptotic expansion）
>
> $$
> \begin{aligned}
> J_\alpha(x)&=\sqrt{\frac{2}{\pi x}}
> \left[\cos\left(x-\frac{\alpha\pi}{2}-\frac\pi4\right)+o(1)\right],\\
> Y_\alpha(x)&=\sqrt{\frac{2}{\pi x}}
> \left[\sin\left(x-\frac{\alpha\pi}{2}-\frac\pi4\right)+o(1)\right].
> \end{aligned}
> $$
>
> **校订说明。** 原笔记未说明整数阶 $$Y_n$$ 的极限定义；此处已补充。最后的渐近式也改用等号加余项，以免在三角函数的零点附近误读为两个函数的比值趋于 $$1$$。
