---
layout: note
kind: note
title: "第3章　线性微分方程组"
course: ode
order: 3
date: 2026-10-26
---

本章讨论线性微分方程组（linear system of differential equations）的一般理论、常系数方程组的矩阵指数解法、高阶线性方程，以及周期系数方程组的 Floquet 理论（Floquet theory）。

## 3.1 一般理论

设 $$y:I\subseteq\mathbb{R}\to\mathbb{R}^n$$，考虑

$$
\frac{dy}{dx}=A(x)y+f(x),\qquad A,f\in C(a,b).
$$

这里 $$A$$ 是矩阵值函数，$$f$$ 是向量值函数。

> **引理。** 任意初值问题（initial value problem）的解唯一，而且可以延拓到整个区间 $$(a,b)$$。
>
> **证明。** 由局部存在唯一性定理和延拓定理，只需证明解在任意紧子区间上不会变得无界。取 $$[c,d]\subset(a,b)$$，有
>
> $$
> \begin{aligned} \frac{d}{dx}\Vert y(x)\Vert ^2&=\frac{d}{dx}\bigl(y(x)^Ty(x)\bigr)\\ &=y(x)^T\bigl(A(x)y(x)+f(x)\bigr)+\bigl(y(x)^TA(x)^T+f(x)^T\bigr)y(x)\\ &\le 2\Vert y(x)\Vert \bigl(\Vert A(x)\Vert \Vert y(x)\Vert +\Vert f(x)\Vert \bigr). \end{aligned}
> $$
>
> 因而，在 $$\Vert y(x)\Vert \ne0$$ 时，
>
> $$
> \frac{d}{dx}\Vert y(x)\Vert \le\Vert A(x)\Vert \Vert y(x)\Vert +\Vert f(x)\Vert \le M\Vert y(x)\Vert +N.
> $$
>
> 在零点处可用积分不等式，或先对 $$\sqrt{\Vert y\Vert ^2+\varepsilon^2}$$ 作同样的估计，再令 $$\varepsilon\downarrow0$$。由 Gronwall 不等式（Gronwall inequality），解向右延拓时保持有界；反向参数化后同理可得向左的估计。因此解可以延拓到 $$(a,b)$$。$$\square$$

### 3.1.1 齐次方程

> **引理。** 齐次方程（homogeneous equation）$$y'=A(x)y$$ 的解集
>
> $$
> S=\{y\in C^1((a,b),\mathbb{R}^n):y'=A(x)y\}
> $$
>
> 是一个 $$n$$ 维向量空间。
>
> **证明。** $$S$$ 显然是向量空间。固定 $$x_0\in(a,b)$$，考虑映射
>
> $$
> T:\mathbb{R}^n\longrightarrow S,\qquad y_0\longmapsto y,\qquad y(x_0)=y_0.
> $$
>
> 由初值问题的存在唯一性，$$T$$ 是线性双射，所以 $$S\cong\mathbb{R}^n$$，从而 $$\dim S=n$$。$$\square$$

> **引理。** 可以找到 $$n$$ 个线性无关的解 $$\{y_i(x)\}_{i=1}^n$$，使每个 $$y\in S$$ 都能唯一写成
>
> $$
> y(x)=\sum_{i=1}^n a_i y_i(x).
> $$
>
> 称这样的解组为**基本解组（fundamental system of solutions）**。
>
> **证明。** 在 $$\mathbb{R}^n$$ 中选取一组基 $$y_0^{(1)},\ldots,y_0^{(n)}$$，经上述映射 $$T$$ 得到的解 $$y_i(x)$$ 就是所求的基本解组。$$\square$$

> **定义。** 对齐次方程的任意 $$n$$ 个解 $$y_1,\ldots,y_n$$，定义**Wronskian 行列式（Wronskian determinant）**为
>
> $$
> W(y_1,\ldots,y_n)(x):=\det\bigl(y_1(x)\ \cdots\ y_n(x)\bigr).
> $$

> **引理（Liouville 恒等式（Liouville identity））。** 对任意 $$x_0,x\in(a,b)$$，都有
>
> $$
> W(x)=W(x_0)\exp\left(\int_{x_0}^x\operatorname{tr}A(s)\,ds\right).
> $$
>
> **证明。** 先证明 $$W'(x)=\operatorname{tr}A(x)\,W(x)$$。记 $$y_{ki}$$ 为第 $$k$$ 个解的第 $$i$$ 个分量。按行对行列式求导，得到
>
> $$
> W'(x)=\sum_{i=1}^n\begin{vmatrix} y_{11}(x)&y_{21}(x)&\cdots&y_{n1}(x)\\ \vdots&\vdots&&\vdots\\ y'_{1i}(x)&y'_{2i}(x)&\cdots&y'_{ni}(x)\\ \vdots&\vdots&&\vdots\\ y_{1n}(x)&y_{2n}(x)&\cdots&y_{nn}(x) \end{vmatrix}.
> $$
>
> 又因为 $$y_k'=Ay_k$$，所以
>
> $$
> y'_{kl}=\sum_{m=1}^n a_{lm}y_{km}.
> $$

![行列式展开中的行指标与解向量指标示意](fig/ch03_fig_3_1_1.png)

> 将第 $$i$$ 行的导数代入，并按这一行的线性性展开，得到
>
> $$
> \begin{vmatrix} y_{11}&y_{21}&\cdots&y_{n1}\\ \vdots&\vdots&&\vdots\\ \sum_m a_{im}y_{1m}&\sum_m a_{im}y_{2m}&\cdots&\sum_m a_{im}y_{nm}\\ \vdots&\vdots&&\vdots\\ y_{1n}&y_{2n}&\cdots&y_{nn} \end{vmatrix}=a_{ii}W(x).
> $$
>
> 原稿红色箭头说明：当 $$m\ne i$$ 时，行列式中出现两行相同的情形，因而为零；只有 $$m=i$$ 的项可能非零。
>
> 于是 $$W'(x)=\operatorname{tr}A(x)\,W(x)$$，解这个一阶标量方程即可得到
>
> $$
> W(x)=W(x_0)e^{\int_{x_0}^x\operatorname{tr}A(s)\,ds}.
> $$
>
> $$\square$$

> **引理。** 对 $$y_1,\ldots,y_n\in S$$，以下三个条件等价：
>
> 1. $$y_1,\ldots,y_n$$ 线性相关；
> 2. $$W(x)\equiv0$$，$$x\in(a,b)$$；
> 3. 存在 $$x_0\in(a,b)$$，使 $$W(x_0)=0$$。
>
> **证明。** 线性相关显然推出 $$W\equiv0$$。反过来，若 $$W(x_0)=0$$，则存在不全为零的常数 $$c_i$$，使 $$\sum_i c_i y_i(x_0)=0$$。由初值问题的唯一性，$$\sum_i c_i y_i(x)\equiv0$$。第二、第三个条件之间的等价性也可直接由 Liouville 恒等式得到。$$\square$$

> **定义。** 若 $$y_1,\ldots,y_n$$ 是 $$y'=Ay$$ 的基本解组，则称
>
> $$
> Y(x):=\bigl(y_1(x)\ \cdots\ y_n(x)\bigr)
> $$
>
> 为**基本矩阵（fundamental matrix）**。若 $$Y(x_0)=I_n$$，则称它为在 $$x_0$$ 处归一化的**主基本矩阵（principal fundamental matrix）**。

> **引理。**
>
> （1）若 $$\Phi(x)$$ 是基本矩阵，$$C\in M_n(\mathbb{R})$$ 是满足 $$\det C\ne0$$ 的常矩阵，则 $$\Phi(x)C$$ 也是基本矩阵。
>
> （2）任意两个基本矩阵只相差一个右乘的非奇异常矩阵。也就是说，对任意 $$\Phi,\Psi$$，存在 $$\det C\ne0$$ 的常矩阵 $$C$$，使 $$\Psi=\Phi C$$。
>
> （3）给定初值 $$y(x_0)$$，相应的解为 $$y(x)=\Phi(x)\alpha$$，其中常向量 $$\alpha\in\mathbb{R}^n$$ 由 $$y(x_0)=\Phi(x_0)\alpha$$ 确定。
>
> **证明。** （1）由 $$(\Phi C)'=\Phi'C=A\Phi C$$，且 $$\det(\Phi C)\ne0$$，结论成立。
>
> （2）计算乘积 $$\Phi^{-1}(x)\Psi(x)$$ 的导数：
>
> $$
> \begin{aligned} \frac{d}{dx}\bigl(\Phi^{-1}\Psi\bigr)&=-\Phi^{-1}\Phi'\Phi^{-1}\Psi+\Phi^{-1}\Psi'\\ &=-\Phi^{-1}A\Phi\Phi^{-1}\Psi+\Phi^{-1}A\Psi=0. \end{aligned}
> $$
>
> 因此 $$\Phi^{-1}\Psi=C$$ 是常矩阵，且 $$\det C\ne0$$。
>
> （3）取 $$\alpha=\Phi(x_0)^{-1}y(x_0)$$，直接验证 $$\Phi(x)\alpha$$ 满足方程和初值条件即可。$$\square$$

### 3.1.2 非齐次方程 $$y'=A(x)y+f(x)$$

> **引理。** 非齐次方程（inhomogeneous equation）的通解具有形式
>
> $$
> \varphi(x)=\Phi(x)C+\varphi^*(x),
> $$
>
> 其中 $$\Phi$$ 是对应齐次方程的基本矩阵，$$C$$ 是任意常向量，$$\varphi^*$$ 是非齐次方程的任意一个特解。

> **引理。** 非齐次方程的通解还可以写成
>
> $$
> \varphi(x)=\Phi(x)\left(C+\int_{x_0}^x\Phi^{-1}(s)f(s)\,ds\right).
> $$

因此，关键在于求出对应**齐次方程**的基本矩阵。

#### d'Alembert 降阶法（d'Alembert reduction of order）

对于 $$y'=A(x)y$$，若已知一个非零解 $$\varphi_1(x)$$，在某个分量不为零的子区间上，不妨调整分量顺序，使 $$\varphi_{11}(x)\ne0$$，并令

$$
H(x):=\begin{pmatrix} \varphi_{11}(x)&0&\cdots&0\\ \varphi_{12}(x)&1&\cdots&0\\ \vdots&\vdots&\ddots&\vdots\\ \varphi_{1n}(x)&0&\cdots&1 \end{pmatrix}.
$$

作变换 $$y=Hz$$。一方面 $$y'=H'z+Hz'$$，另一方面 $$y'=AH z$$，所以

$$
z'=H^{-1}(AH-H')z=H^{-1}A\begin{pmatrix}0&0\\0&I_{n-1}\end{pmatrix}z.
$$

这里利用了 $$H$$ 的第一列是原方程的解，而其余各列均为常向量。新系数矩阵的第一列为零，所以 $$z_2,\ldots,z_n$$ 构成封闭的 $$(n-1)$$ 维方程组；解出它们后，再积分求出 $$z_1$$。这就把原问题降了一维。

> **例。** 考虑 $$y'=A(x)y$$，其中
>
> $$
> A(x)=\begin{pmatrix}x^2&-1\\2x&0\end{pmatrix}.
> $$
>
> **解。** 观察可知 $$\varphi(x)=(1,x^2)^T$$ 是一个解。取
>
> $$
> H(x)=\begin{pmatrix}1&0\\x^2&1\end{pmatrix},\qquad y(x)=H(x)z(x).
> $$
>
> 于是
>
> $$
> z'=H^{-1}A\begin{pmatrix}0&0\\0&1\end{pmatrix}z,\qquad \begin{cases}z_1'=-z_2,\\z_2'=x^2z_2.\end{cases}
> $$
>
> 先求解第二个标量方程，再由第一个方程求 $$z_1$$，即实现降阶。

## 3.2 常系数线性微分方程组

考虑

$$
y'=Ay+f(x),
$$

其中 $$A$$ 是常矩阵。根据上一节，只需寻找 $$y'=Ay$$ 的一个基本矩阵。

> **定义。** 在矩阵空间 $$M_n(\mathbb{R})$$ 上取范数
>
> $$
> \Vert A\Vert :=\sum_{1\le i,j\le n}\vert a_{ij}\vert .
> $$
>
> 这是一个完备的赋范空间。定义**矩阵指数（matrix exponential）**为
>
> $$
> e^A:=\sum_{k=0}^{\infty}\frac{A^k}{k!},\qquad e^{Ax}:=\sum_{k=0}^{\infty}\frac{(Ax)^k}{k!}.
> $$

> **命题。** 若 $$[A,B]:=AB-BA=0$$，即 $$A$$ 与 $$B$$ 可交换，则
>
> $$
> e^{A+B}=e^Ae^B.
> $$
>
> **证明。** 利用可交换矩阵的二项式展开，得到
>
> $$
> \begin{aligned} e^{A+B}&=\sum_{n=0}^{\infty}\frac{(A+B)^n}{n!}\\ &=\sum_{n=0}^{\infty}\frac{1}{n!}\sum_{k=0}^n\binom nk A^kB^{n-k}\\ &=\sum_{n=0}^{\infty}\sum_{k=0}^n\frac{A^k}{k!}\frac{B^{n-k}}{(n-k)!}\\ &=\left(\sum_{k=0}^{\infty}\frac{A^k}{k!}\right)\left(\sum_{l=0}^{\infty}\frac{B^l}{l!}\right). \end{aligned}
> $$
>
> 严格论证时可先考虑有限部分和，再利用绝对收敛性取极限。$$\square$$

> **命题。**
>
> （1）对任意 $$A\in M_n(\mathbb{R})$$，$$e^A$$ 可逆，且 $$(e^A)^{-1}=e^{-A}$$。
>
> （2）若 $$[A,B]=0$$，则 $$[e^A,B]=0$$。
>
> （3）若 $$P$$ 可逆，则 $$e^{PAP^{-1}}=Pe^AP^{-1}$$。

> **定理。** $$e^{Ax}$$ 是 $$y'=Ay$$ 在 $$x=0$$ 处归一化的主基本矩阵。
>
> **证明。** 定义 $$e^{Ax}$$ 的级数及其逐项求导后的级数在任意紧区间上一致收敛，因此可以逐项求导，得到 $$(e^{Ax})'=Ae^{Ax}$$。再由 $$e^{A\cdot0}=I$$ 及其可逆性，结论成立。$$\square$$

**情形1：对角矩阵。** 若 $$A=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$$，则

$$
e^{Ax}=\operatorname{diag}(e^{\lambda_1x},\ldots,e^{\lambda_nx}).
$$

**情形2：单个 Jordan 块（Jordan block）。** 设

$$
A=\begin{pmatrix}\lambda&1&&\\&\ddots&\ddots&\\&&\ddots&1\\&&&\lambda\end{pmatrix}=:A_1+N,\qquad A_1=\lambda I.
$$

注意 $$[A_1,N]=0$$ 且 $$N^n=0$$，所以

$$
\begin{aligned} e^{Nx}&=\sum_{k=0}^{n-1}\frac{(Nx)^k}{k!}\\ &=I+\begin{pmatrix}0&x&&\\&\ddots&\ddots&\\&&\ddots&x\\&&&0\end{pmatrix}+\begin{pmatrix}0&0&\frac{x^2}{2}&\\&\ddots&\ddots&\frac{x^2}{2}\\&&\ddots&0\\&&&0\end{pmatrix}+\cdots+\begin{pmatrix}0&\cdots&0&\frac{x^{n-1}}{(n-1)!}\\0&\cdots&0&0\\\vdots&&\vdots&\vdots\\0&\cdots&0&0\end{pmatrix}. \end{aligned}
$$

因此

$$
e^{Ax}=\begin{pmatrix}e^{\lambda x}&xe^{\lambda x}&\cdots&\frac{x^{n-1}}{(n-1)!}e^{\lambda x}\\&e^{\lambda x}&\cdots&\frac{x^{n-2}}{(n-2)!}e^{\lambda x}\\&&\ddots&\vdots\\&&&e^{\lambda x}\end{pmatrix}.
$$

**情形3：Jordan 标准形（Jordan canonical form）。** 若 $$A=\operatorname{diag}(J_1,\ldots,J_k)$$，其中 $$J_i$$ 为 Jordan 块，则

$$
e^{Ax}=\operatorname{diag}(e^{J_1x},\ldots,e^{J_kx}).
$$

**情形4：一般矩阵。** 若 $$A=PBP^{-1}$$，则 $$e^{Ax}=Pe^{Bx}P^{-1}$$，从而可以通过 Jordan 标准形计算。

**进一步简化计算**

**情形1：特征值互异。** 若 $$A$$ 有 $$n$$ 个互异的特征值（eigenvalue）$$\lambda_1,\ldots,\lambda_n$$，相应特征向量（eigenvector）为 $$\vec\xi_i$$，令 $$P=(\vec\xi_1,\ldots,\vec\xi_n)$$，则

$$
e^{Ax}P=\bigl(e^{\lambda_1x}\vec\xi_1,\ldots,e^{\lambda_nx}\vec\xi_n\bigr)
$$

已经是一个基本矩阵，不必再计算 $$P^{-1}$$。这个矩阵可能取复数值；对于实矩阵 $$A$$，把共轭解相加，得到实解

$$
e^{\lambda_i x}\vec\xi_i+e^{\overline{\lambda_i}x}\overline{\vec\xi_i}.
$$

同样可取实部和虚部来构造实基本解组。

**情形2：有重特征值。** 设互异特征值为 $$\lambda_1,\ldots,\lambda_s$$，其中 $$\lambda_j$$ 的代数重数（algebraic multiplicity）为 $$n_j$$。函数

$$
\varphi(x)=e^{\lambda_jx}\left(\vec\xi_0+x\vec\xi_1+\cdots+\frac{x^{n_j-1}}{(n_j-1)!}\vec\xi_{n_j-1}\right)
$$

是 $$y'=Ay$$ 的解，当且仅当

$$
(A-\lambda_jI)^{n_j}\vec\xi_0=0,
$$

且

$$
\vec\xi_1=(A-\lambda_jI)\vec\xi_0,\quad \vec\xi_2=(A-\lambda_jI)^2\vec\xi_0,\quad\ldots,\quad\vec\xi_{n_j-1}=(A-\lambda_jI)^{n_j-1}\vec\xi_0.
$$

因此可构造基本矩阵

$$
\Phi(x)=\bigl(e^{\lambda_1x}P_1^{(1)}(x),\ldots,e^{\lambda_1x}P_{n_1}^{(1)}(x),\ldots,e^{\lambda_sx}P_1^{(s)}(x),\ldots,e^{\lambda_sx}P_{n_s}^{(s)}(x)\bigr),
$$

其中，对 $$1\le i\le s$$、$$1\le j\le n_i$$，

$$
P_j^{(i)}(x)=\vec\xi_{j,0}^{(i)}+x\vec\xi_{j,1}^{(i)}+\cdots+\frac{x^{n_i-1}}{(n_i-1)!}\vec\xi_{j,n_i-1}^{(i)},\qquad \vec\xi_{j,m}^{(i)}=(A-\lambda_iI)^m\vec\xi_{j,0}^{(i)}.
$$

这里 $$\vec\xi_{1,0}^{(i)},\ldots,\vec\xi_{n_i,0}^{(i)}$$ 是广义特征空间（generalized eigenspace）$$\ker(A-\lambda_iI)^{n_i}$$ 的一组基。

原稿红色旁注给出的步骤是：① 由 $$A$$ 求特征多项式（characteristic polynomial）$$f_A$$，确定特征值 $$\lambda_i$$ 及其重数 $$n_i$$；② 求 $$\ker(A-\lambda_iI)^{n_i}$$ 的一组基 $$\vec\xi_{i,1},\ldots,\vec\xi_{i,n_i}$$，再计算各基向量在 $$(A-\lambda_iI)^m$$ 下的像，$$0\le m\le n_i-1$$；③ 将它们代入上述多项式表达式，组成解。

> **注。**
>
> （1）$$\Phi$$ 可能是复矩阵，但 $$e^{Ax}=\Phi(x)C$$ 是实矩阵。令 $$x=0$$，便得到
>
> $$
> e^{Ax}=\Phi(x)\Phi(0)^{-1}.
> $$
>
> （2）$$A$$ 的每个特征值都满足 $$\operatorname{Re}\lambda_i<0$$，当且仅当 $$y'=Ay$$ 的每个解都在 $$x\to+\infty$$ 时趋于零。

## 3.3 高阶常微分方程

### 3.3.1 一般理论

考虑高阶线性方程（higher-order linear equation）

$$
y^{(n)}+a_1(x)y^{(n-1)}+\cdots+a_n(x)y=f(x).\tag{*}
$$

记

$$
Y(x)=\begin{pmatrix}y(x)\\\vdots\\y^{(n-1)}(x)\end{pmatrix},\quad A(x)=\begin{pmatrix}0&1&&&0\\0&0&1&&\\\vdots&&\ddots&\ddots&\\0&\cdots&&0&1\\-a_n(x)&-a_{n-1}(x)&\cdots&&-a_1(x)\end{pmatrix},\quad F(x)=\begin{pmatrix}0\\\vdots\\0\\f(x)\end{pmatrix}.
$$

则原方程等价于 $$Y'=AY+F$$。因此，关于解的**存在性、延拓性和线性无关性**的结论，都可以由一阶方程组的理论得到。

> **定理。**
>
> （1）若 $$a_1,\ldots,a_n,f\in C(a,b)$$，则方程 $$(*)$$ 配以 $$x_0\in(a,b)$$ 处的 $$n$$ 个初值后，存在唯一解，并可延拓到整个 $$(a,b)$$。
>
> （2）对于齐次方程，即 $$f\equiv0$$，其解集构成 $$n$$ 维线性空间。

> **定义。** 高阶方程的 Wronskian 行列式为
>
> $$
> W(\varphi_1,\ldots,\varphi_n)(x)=\det\begin{pmatrix}\varphi_1&\cdots&\varphi_n\\\varphi_1'&\cdots&\varphi_n'\\\vdots&&\vdots\\\varphi_1^{(n-1)}&\cdots&\varphi_n^{(n-1)}\end{pmatrix}.
> $$

> **引理（Liouville 恒等式）。** 对齐次方程的 $$n$$ 个解，由 $$\operatorname{tr}A=-a_1$$ 可得
>
> $$
> W(x)=W(x_0)\exp\left(-\int_{x_0}^x a_1(s)\,ds\right).
> $$

> **定理。** 给定 $$\varphi_1,\ldots,\varphi_n\in C^\infty(a,b)$$，若它们的 Wronskian 行列式在 $$(a,b)$$ 上处处非零，则存在唯一一个首项系数为 $$1$$ 的 $$n$$ 阶齐次线性方程，使它们构成基本解组。
>
> **校勘说明。** 原稿只假设这些函数线性无关；对任意光滑函数而言，这还不够，必须补上 $$W(x)\ne0$$ 的条件。例如 $$1,x^2$$ 在包含 $$0$$ 的区间上线性无关，但其 Wronskian 行列式在 $$0$$ 处为零，不能成为该区间上连续系数二阶正规方程的基本解组。
>
> **证明。** 若这些函数都满足 $$y^{(n)}+a_1y^{(n-1)}+\cdots+a_ny=0$$，则系数必须满足
>
> $$
> \begin{pmatrix}\varphi_1^{(n-1)}&\varphi_1^{(n-2)}&\cdots&\varphi_1\\\varphi_2^{(n-1)}&\varphi_2^{(n-2)}&\cdots&\varphi_2\\\vdots&\vdots&&\vdots\\\varphi_n^{(n-1)}&\varphi_n^{(n-2)}&\cdots&\varphi_n\end{pmatrix}\begin{pmatrix}a_1\\a_2\\\vdots\\a_n\end{pmatrix}=-\begin{pmatrix}\varphi_1^{(n)}\\\varphi_2^{(n)}\\\vdots\\\varphi_n^{(n)}\end{pmatrix}.
> $$
>
> 左侧系数矩阵的行列式仅与 $$W$$ 相差一个符号，因此处处可逆，可以唯一解出光滑系数 $$a_i(x)$$。这就构造出所求方程。$$\square$$

> **命题★。** 对二阶方程 $$y''+p(x)y'+q(x)y=0$$，设 $$p,q\in C(a,b)$$，并已知一个在所考虑区间上处处非零的解 $$\varphi$$，则通解为
>
> $$
> y=c_1\varphi(x)+c_2\varphi(x)\int_{x_0}^x\frac{1}{\varphi(s)^2}\exp\left(-\int_{x_0}^s p(t)\,dt\right)ds.
> $$
>
> **证明。** 设 $$\psi$$ 是另一个与 $$\varphi$$ 线性无关的解。由 Liouville 恒等式，
>
> $$
> W(x)=\begin{vmatrix}\varphi&\psi\\\varphi'&\psi'\end{vmatrix}=W(x_0)\exp\left(-\int_{x_0}^x p(s)\,ds\right).
> $$
>
> 因此
>
> $$
> \left(\frac\psi\varphi\right)'=\frac{W(x_0)}{\varphi(x)^2}\exp\left(-\int_{x_0}^x p(s)\,ds\right),
> $$
>
> 积分得到
>
> $$
> \frac{\psi(x)}{\varphi(x)}=\frac{\psi(x_0)}{\varphi(x_0)}+W(x_0)\int_{x_0}^x\frac{1}{\varphi(s)^2}\exp\left(-\int_{x_0}^s p(t)\,dt\right)ds.
> $$
>
> 将积分常数并入 $$c_1$$，便得到通解。$$\square$$
>
> 原稿红色旁注：这是 Wronskian 方法（Wronskian method），在幂级数解法中也很有用。

> **命题。** 若 $$\varphi_1,\ldots,\varphi_n$$ 是齐次方程 $$y^{(n)}+a_1(x)y^{(n-1)}+\cdots+a_n(x)y=0$$ 的基本解组，则对应非齐次方程的通解为
>
> $$
> y(x)=\sum_{i=1}^n c_i\varphi_i(x)+\varphi^*(x),
> $$
>
> 其中 $$\varphi^*$$ 为任意一个特解。
>
> **证明。** 将方程写成 $$Y'=AY+F$$。前面已经证明
>
> $$
> Y(x)=\Phi(x)\left(C+\int_{x_0}^x\Phi^{-1}(s)F(s)\,ds\right),
> $$
>
> 其中 $$Y=(y,\ldots,y^{(n-1)})^T$$，$$A$$ 如上，$$F=(0,\ldots,0,f)^T$$，而 $$\Phi$$ 的各列为 $$(\varphi_i,\ldots,\varphi_i^{(n-1)})^T$$。取等式的第一个分量，即得
>
> $$
> y(x)=\sum_{i=1}^n c_i\varphi_i(x)+\varphi^*(x).
> $$
>
> $$\square$$

**另一种方法：常数变易法（variation of parameters）**

设特解具有形式 $$y=\sum_{j=1}^n c_j(x)\varphi_j(x)$$。先求导：

$$
y'=\sum_j c_j'\varphi_j+\sum_j c_j\varphi_j'.
$$

附加条件 $$\sum_j c_j'\varphi_j=0$$ 后，再求导得到

$$
y''=\sum_j c_j'\varphi_j'+\sum_j c_j\varphi_j''.
$$

当 $$n\ge3$$ 时，再附加条件 $$\sum_j c_j'\varphi_j'=0$$。如此继续，到第 $$n-1$$ 阶时有

$$
y^{(n-1)}=\sum_j c_j'\varphi_j^{(n-2)}+\sum_j c_j\varphi_j^{(n-1)}.
$$

附加条件 $$\sum_j c_j'\varphi_j^{(n-2)}=0$$ 后，最后得到

$$
y^{(n)}=\sum_j c_j'\varphi_j^{(n-1)}+\sum_j c_j\varphi_j^{(n)}.
$$

这里总共施加 $$n-1$$ 个条件，即 $$\sum_j c_j'\varphi_j^{(r)}=0$$，$$0\le r\le n-2$$。将以上各式代入非齐次方程，利用每个 $$\varphi_j$$ 满足齐次方程，得到

$$
\sum_j c_j'(x)\varphi_j^{(n-1)}(x)=f(x).
$$

于是 $$c_j'$$ 满足线性方程组

$$
\underbrace{\begin{pmatrix}\varphi_1&\cdots&\varphi_n\\\vdots&&\vdots\\\varphi_1^{(n-1)}&\cdots&\varphi_n^{(n-1)}\end{pmatrix}}_{\Phi(x)}\begin{pmatrix}c_1'\\\vdots\\c_n'\end{pmatrix}=\begin{pmatrix}0\\\vdots\\0\\f(x)\end{pmatrix}.
$$

原稿旁注提示：把 $$\Phi$$ 的第 $$j$$ 列替换为右端向量，并按该列展开，得到

$$
\widehat\Phi_j(x)=\begin{vmatrix}\varphi_1&\cdots&\varphi_{j-1}&0&\varphi_{j+1}&\cdots&\varphi_n\\\vdots&&\vdots&\vdots&\vdots&&\vdots\\\varphi_1^{(n-1)}&\cdots&\varphi_{j-1}^{(n-1)}&f(x)&\varphi_{j+1}^{(n-1)}&\cdots&\varphi_n^{(n-1)}\end{vmatrix}=f(x)A_{nj}(x)=f(x)W_j(x),
$$

其中 $$A_{nj}=W_j$$ 表示 $$\Phi$$ 的第 $$(n,j)$$ 个代数余子式。注意，$$\widehat\Phi_j(x)$$ 是一个标量，而不是矩阵。由 Cramer 法则（Cramer's rule），

$$
\vec C'=\Phi^{-1}(x)\begin{pmatrix}0\\\vdots\\0\\f(x)\end{pmatrix}=\frac1{W(x)}\begin{pmatrix}\widehat\Phi_1(x)\\\vdots\\\widehat\Phi_n(x)\end{pmatrix}.
$$

因此可取

$$
c_j(x)=\int_{x_0}^x\frac{\widehat\Phi_j(s)}{W(s)}\,ds=\int_{x_0}^x\frac{W_j(s)f(s)}{W(s)}\,ds,
$$

代回 $$y=\sum_jc_j\varphi_j$$，即可得到一个特解。

### 3.3.2 常系数 $$n$$ 阶方程

考虑

$$
y^{(n)}+a_1y^{(n-1)}+\cdots+a_ny=0,\qquad a_i\in\mathbb{R}.
$$

记特征多项式（characteristic polynomial）及微分算子（differential operator）为

$$
p(\lambda)=\lambda^n+a_1\lambda^{n-1}+\cdots+a_n,\qquad L=\frac{d^n}{dx^n}+a_1\frac{d^{n-1}}{dx^{n-1}}+\cdots+a_n.
$$

> **引理。** 对任意 $$\lambda$$，都有 $$L(e^{\lambda x})=p(\lambda)e^{\lambda x}$$。

> **引理。** 若 $$\lambda_j$$ 是 $$p$$ 的 $$n_j$$ 重根，则
>
> $$
> L(x^{k_j}e^{\lambda_jx})=0,\qquad k_j=0,\ldots,n_j-1.
> $$
>
> 原稿旁注：直接计算即可证明。

这表明，只要求出特征方程 $$p(\lambda)=0$$ 的根，就可以构造全部解。

> **定理。** 设 $$p(\lambda)=0$$ 的互异根为 $$\lambda_1,\ldots,\lambda_s$$，重数分别为 $$n_1,\ldots,n_s$$，且 $$n_1+\cdots+n_s=n$$。则 $$Ly=0$$ 有如下 $$n$$ 个线性无关的解：
>
> $$
> x^{k_j}e^{\lambda_jx},\qquad 0\le k_j\le n_j-1,\quad 1\le j\le s.
> $$
>
> **证明。** 只需证明线性无关。反设存在不全为零的常数 $$c_{j,k_j}$$，使得在 $$(a,b)$$ 上
>
> $$
> \sum_{j=1}^s\sum_{k_j=0}^{n_j-1}c_{j,k_j}x^{k_j}e^{\lambda_jx}\equiv0.
> $$
>
> 也就是 $$\sum_{j=1}^sP_j(x)e^{\lambda_jx}\equiv0$$，其中 $$P_j$$ 为次数不超过 $$n_j-1$$ 的多项式。略去恒为零的项并重新编号，可设各 $$P_j$$ 均非零；若只剩一项，则立即矛盾。否则先除以 $$e^{\lambda_1x}$$：
>
> $$
> P_1(x)+\sum_{j=2}^sP_j(x)e^{(\lambda_j-\lambda_1)x}\equiv0.
> $$
>
> 对两边求 $$n_1$$ 阶导数，得到
>
> $$
> \sum_{j=2}^sQ_j(x)e^{(\lambda_j-\lambda_1)x}\equiv0.
> $$
>
> 若 $$P_s$$ 的首项为 $$cx^k$$，则 $$Q_s$$ 的首项为 $$c(\lambda_s-\lambda_1)^{n_1}x^k$$，仍然非零。其余非零多项式同理。再除以 $$e^{(\lambda_2-\lambda_1)x}$$，得到
>
> $$
> Q_2(x)+\sum_{j=3}^sQ_j(x)e^{(\lambda_j-\lambda_2)x}\equiv0.
> $$
>
> 继续求 $$n_2$$ 阶导数，得到
>
> $$
> \sum_{j=3}^s\widetilde Q_j(x)e^{(\lambda_j-\lambda_2)x}\equiv0.
> $$
>
> 重复这一过程，最终得到 $$R(x)e^{(\lambda_s-\lambda_{s-1})x}\equiv0$$，其中 $$R$$ 是非零多项式，矛盾。$$\square$$

> **注。** 若特征方程有非实根 $$\lambda_0$$，则取 $$x^ke^{\lambda_0x}$$ 的实部与虚部，可得到相应的实解。

> **例。** 求解初值问题
>
> $$
> \begin{cases}y''+\alpha^2y=f(x),\\y(0)=y_0,\quad y'(0)=y_1.\end{cases}
> $$
>
> 先设 $$\alpha\ne0$$。特征方程为 $$p(\lambda)=\lambda^2+\alpha^2=0$$，故 $$\lambda=\pm i\alpha$$。由 $$e^{i\alpha x}=\cos(\alpha x)+i\sin(\alpha x)$$，可知 $$\{\cos(\alpha x),\sin(\alpha x)\}$$ 是齐次方程的基本解组。
>
> $$
> W=\begin{vmatrix}\cos(\alpha x)&\sin(\alpha x)\\-\alpha\sin(\alpha x)&\alpha\cos(\alpha x)\end{vmatrix}=\alpha,\qquad W_1=-\sin(\alpha x),\quad W_2=\cos(\alpha x).
> $$
>
> 因此通解为
>
> $$
> \begin{aligned}y(x)={}&C_1\cos(\alpha x)+C_2\sin(\alpha x)\\ &+\cos(\alpha x)\int_0^x\frac{W_1(s)}{W(s)}f(s)\,ds+\sin(\alpha x)\int_0^x\frac{W_2(s)}{W(s)}f(s)\,ds.\end{aligned}
> $$
>
> 代入初值，得到 $$C_1=y_0$$、$$C_2=y_1/\alpha$$，也就是
>
> $$
> y(x)=y_0\cos(\alpha x)+\frac{y_1}{\alpha}\sin(\alpha x)+\int_0^x\frac{\sin(\alpha(x-s))}{\alpha}f(s)\,ds.
> $$
>
> 当 $$\alpha=0$$ 时直接积分，得到 $$y(x)=y_0+y_1x+\int_0^x(x-s)f(s)\,ds$$。

> **例。** 设 $$u:\mathbb{R}\times\mathbb{R}^n\to\mathbb{R}$$，考虑波动方程（wave equation）的初值问题
>
> $$
> \begin{cases}(\partial_t^2-\Delta_x)u=f(t,x),\\u(0,x)=u_0(x),\quad\partial_tu(0,x)=u_1(x).\end{cases}
> $$
>
> **解。** 采用 Fourier 变换（Fourier transform）及其逆变换的约定
>
> $$
> \widehat h(\xi)=(\mathcal Fh)(\xi)=\int_{\mathbb R^n}h(x)e^{-ix\cdot\xi}\,dx,\qquad \breve g(x)=(\mathcal F^{-1}g)(x)=\frac1{(2\pi)^n}\int_{\mathbb R^n}g(\xi)e^{ix\cdot\xi}\,d\xi.
> $$
>
> 在函数具有足够正则性、上述运算有意义的条件下，对空间变量作 Fourier 变换，得到
>
> $$
> \begin{cases}\widehat u_{tt}(t,\xi)+\vert \xi\vert ^2\widehat u(t,\xi)=\widehat f(t,\xi),\\\widehat u(0,\xi)=\widehat u_0(\xi),\quad\partial_t\widehat u(0,\xi)=\widehat u_1(\xi).\end{cases}
> $$
>
> 利用上一例，
>
> $$
> \widehat u(t,\xi)=\widehat u_0(\xi)\cos(t\vert \xi\vert )+\widehat u_1(\xi)\frac{\sin(t\vert \xi\vert )}{\vert \xi\vert }+\int_0^t\frac{\sin((t-s)\vert \xi\vert )}{\vert \xi\vert }\widehat f(s,\xi)\,ds.
> $$
>
> 在 $$\xi=0$$ 处，正弦商按其连续极限解释。再作逆 Fourier 变换，得到
>
> $$
> u(t,x)=\cos(t\vert \nabla\vert )u_0+\frac{\sin(t\vert \nabla\vert )}{\vert \nabla\vert }u_1+\int_0^t\frac{\sin((t-s)\vert \nabla\vert )}{\vert \nabla\vert }f(s,x)\,ds.
> $$
>
> 这里 $$\vert \nabla\vert $$ 表示 Fourier 符号为 $$\vert \xi\vert $$ 的算子。

### 3.3.3 非齐次方程的特殊情形

以下用待定系数法（method of undetermined coefficients）寻找特解。

**情形1。** $$Ly=P_m(x)e^{\mu x}$$，其中 $$P_m$$ 为次数不超过 $$m$$ 的多项式。

**（a）** 若 $$p(\mu)\ne0$$，可设特解为 $$Q_m(x)e^{\mu x}$$，代入方程确定 $$Q_m$$ 的系数。

**（b）** 若 $$\mu$$ 是 $$p$$ 的 $$k$$ 重根，先设特解为 $$g(x)e^{\mu x}$$。由 $$L(e^{\lambda x})=p(\lambda)e^{\lambda x}$$ 对参数 $$\lambda$$ 求 $$l$$ 阶导数，得到

$$
L(x^le^{\lambda x})=\sum_{j=0}^l\binom lj p^{(j)}(\lambda)x^{l-j}e^{\lambda x}.
$$

代入 $$p(\mu)=p'(\mu)=\cdots=p^{(k-1)}(\mu)=0$$，当 $$l\ge k$$ 时有

$$
L(x^le^{\mu x})=\sum_{j=k}^l\binom lj p^{(j)}(\mu)x^{l-j}e^{\mu x}=e^{\mu x}Q_{l-k}(x).
$$

因此可以设特解为 $$x^kQ_m(x)e^{\mu x}$$。

**情形2。**

$$
Ly=e^{\alpha x}\bigl(A_m(x)\sin(\beta x)+B_l(x)\cos(\beta x)\bigr).
$$

可以设特解为

$$
x^ke^{\alpha x}\bigl(C_N(x)\sin(\beta x)+D_N(x)\cos(\beta x)\bigr),
$$

其中 $$N=\max\{m,l\}$$，$$k$$ 是 $$\mu=\alpha+i\beta$$ 作为特征方程根的重数；若它不是根，则取 $$k=0$$。

> **例。** 求解 $$y''+y=xe^x$$。
>
> 特征根为 $$\pm i$$，所以 $$\{\cos x,\sin x\}$$ 是齐次方程的基本解组。设特解为 $$y=(Ax+B)e^x$$，代入得到 $$A=\frac12$$、$$B=-\frac12$$。因此通解为
>
> $$
> y=\frac12(x-1)e^x+C_1\cos x+C_2\sin x.
> $$
>
> $$\square$$

> **例（Euler 方程（Euler equation））★。**
>
> $$
> x^ny^{(n)}+a_1x^{n-1}y^{(n-1)}+\cdots+a_{n-1}xy'+a_ny=0.
> $$
>
> 以下先在 $$x>0$$ 的区间上讨论。
>
> **方法（1）。** 令 $$x=e^t$$，$$\widetilde y(t)=y(e^t)$$。则
>
> $$
> \frac{d\widetilde y}{dt}=xy',\qquad\frac{d^2\widetilde y}{dt^2}=\frac{d}{dt}(xy')=(xy''+y')x=x^2y''+xy'.
> $$
>
> 依次计算更高阶导数，即可将原方程化为常系数方程。
>
> **方法（2）。** 尝试幂函数 $$x^\lambda$$。记
>
> $$
> D_n:=x^n\frac{d^n}{dx^n}+a_1x^{n-1}\frac{d^{n-1}}{dx^{n-1}}+\cdots+a_n.
> $$
>
> 因为
>
> $$
> (x^\lambda)^{(k)}=\lambda(\lambda-1)\cdots(\lambda-k+1)x^{\lambda-k},\qquad x^k(x^\lambda)^{(k)}=\lambda(\lambda-1)\cdots(\lambda-k+1)x^\lambda,
> $$
>
> 所以
>
> $$
> D_n(x^\lambda)=\bigl[\lambda(\lambda-1)\cdots(\lambda-n+1)+a_1\lambda(\lambda-1)\cdots(\lambda-n+2)+\cdots+a_n\bigr]x^\lambda=:q(\lambda)x^\lambda.
> $$
>
> 若 $$q(\lambda_0)=0$$，则 $$x^{\lambda_0}$$ 是一个解。若 $$\lambda_0$$ 为 $$k$$ 重根，对参数 $$\lambda$$ 求 $$l$$ 阶导数，得到
>
> $$
> D_n\bigl(x^\lambda(\ln x)^l\bigr)=\sum_{j=0}^l\binom lj q^{(j)}(\lambda)(\ln x)^{l-j}x^\lambda.
> $$
>
> 因而对 $$0\le l\le k-1$$，都有 $$D_n(x^{\lambda_0}(\ln x)^l)=0$$。若 $$q$$ 的互异根为 $$\lambda_1,\ldots,\lambda_s$$，重数为 $$n_1,\ldots,n_s$$，便得到解组
>
> $$
> x^{\lambda_j}(\ln x)^{k_j},\qquad 0\le k_j\le n_j-1,\quad1\le j\le s.
> $$
>
> $$\square$$

## 3.4 周期系数线性微分方程组（Floquet 理论）

设 $$A$$ 是连续实矩阵值函数，考虑

$$
y'=A(x)y,\qquad y:\mathbb R\to\mathbb R^n,\qquad A(x+w)=A(x),\quad w>0.
$$

> **定理。**
>
> （1）若 $$\Phi$$ 是满足 $$\Phi(0)=I$$ 的基本矩阵，则 $$\Phi(x+w)$$ 也是基本矩阵，并存在非奇异常矩阵 $$C$$，使
>
> $$
> \Phi(x+w)=\Phi(x)C,\qquad C=\Phi(w).
> $$
>
> （2）对任意非零实数 $$w$$ 和非奇异实矩阵 $$C$$：
>
> （a）存在一个可能为复矩阵的 $$R$$，使 $$e^{wR}=C$$；
>
> （b）存在实矩阵 $$\widetilde R$$，使 $$e^{2w\widetilde R}=C^2$$。
>
> （3）取（1）中的 $$C$$ 和（2）（a）中的 $$R$$，令 $$P(x)=\Phi(x)e^{-xR}$$，则 $$P$$ 为 $$w$$ 周期矩阵。作变换 $$y=Pz$$ 后，方程化为 $$z'=Rz$$。
>
> （4）取（2）（b）中的实矩阵 $$\widetilde R$$，令 $$\widetilde P(x)=\Phi(x)e^{-x\widetilde R}$$，则 $$\widetilde P$$ 是实的 $$2w$$ 周期矩阵；作变换 $$y=\widetilde P\widetilde z$$ 后，方程化为 $$\widetilde z'=\widetilde R\widetilde z$$。
>
> **校勘说明。** 原稿（2）（b）写作 $$e^{w\widetilde R}=C^2$$，却在（4）中直接使用 $$\Phi(x)e^{-x\widetilde R}$$；两者相差一个因子 $$2$$。这里统一为 $$e^{2w\widetilde R}=C^2$$，从而与 $$2w$$ 周期分解一致。
>
> **证明。** 主要证明（2），其余结论可直接计算验证。
>
> （a）先化到复 Jordan 标准形。对一个 Jordan 块 $$J=\lambda I+N$$，由于 $$C$$ 非奇异，$$\lambda\ne0$$。选择 $$\log\lambda$$ 的一个值，定义
>
> $$
> J=\lambda I\left(I+\frac N\lambda\right),\qquad \log J=(\log\lambda)I+\log\left(I+\frac N\lambda\right)=(\log\lambda)I+\sum_{m\ge1}\frac{(-1)^{m+1}}m\left(\frac N\lambda\right)^m.
> $$
>
> 原稿旁注：$$N$$ 为幂零矩阵（nilpotent matrix），所以这个和实际上只有有限项。比较系数即可验证 $$e^{\log J}=J$$。对各 Jordan 块分别取对数，再作相似变换，便得到 $$C$$ 的复对数；除以 $$w$$ 即得 $$R$$。
>
> （b）先看正实特征值：若 $$\lambda>0$$，则 $$\log\lambda$$ 可取实数，相应 Jordan 块也就有实对数。
>
> 若 $$\lambda$$ 是 $$C$$ 的特征值，则 $$\lambda^2$$ 是 $$C^2$$ 的特征值。实矩阵的非实特征值成共轭对出现。因此，在 $$C^2$$ 的实标准形中，除了正实特征值的 Jordan 块外，其余部分可按共轭对或成对的负实特征值块组合成如下实块：
>
> $$
> J=\begin{pmatrix}T&E&&\\&T&E&\\&&\ddots&E\\&&&T\end{pmatrix},\qquad E=I_2,\qquad T=r\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\quad r>0.
> $$
>
> 这里，负实特征值对应 $$\theta=\pi$$；它们来自 $$C$$ 的纯虚共轭特征值，因而能够按相同大小配对。直接验证可得
>
> $$
> Q:=\log T=\begin{pmatrix}\log r&0\\0&\log r\end{pmatrix}+\begin{pmatrix}0&-\theta\\\theta&0\end{pmatrix},\qquad e^Q=T.
> $$
>
> 令
>
> $$
> D=\operatorname{diag}(T,\ldots,T),\qquad K=\begin{pmatrix}0&T^{-1}&&\\&0&\ddots&\\&&\ddots&T^{-1}\\&&&0\end{pmatrix}.
> $$
>
> 则 $$J=D(I+K)$$。由于相应矩阵可交换，且 $$K$$ 幂零，
>
> $$
> \log J=\operatorname{diag}(Q,\ldots,Q)+\sum_{h\ge1}\frac{(-1)^{h+1}}hK^h.
> $$
>
> 右端是实矩阵，且其指数为 $$J$$。故 $$C^2$$ 有实对数 $$L$$，取 $$\widetilde R=L/(2w)$$ 即得结论。
>
> 最后，$$C=e^{wR}$$ 与 $$R$$ 可交换，因此 $$P(x+w)=P(x)$$；类似地，利用 $$\Phi(x+2w)=\Phi(x)C^2$$ 可得 $$\widetilde P(x+2w)=\widetilde P(x)$$。对 $$y=Pz$$ 或 $$y=\widetilde P\widetilde z$$ 求导，即得相应常系数方程。$$\square$$

> **注。** 对数的选择一般不唯一。例如，对任意 $$k\in\mathbb Z$$，
>
> $$
> C=e^{wR}=e^{w(R+\frac{2k\pi i}{w}I)}.
> $$
>
> 这说明复矩阵 $$R$$ 不唯一。实矩阵 $$\widetilde R$$ 也可能不唯一，但不能直接用上述复数平移说明实对数的不唯一性。

> **定义。** 称 $$C$$ 的特征值为方程组的**特征乘子（characteristic multiplier）**，称 $$R$$ 的特征值为**特征指数（characteristic exponent）**。特征指数依赖对数分支的选择，因此并不唯一。

> **定理。** 对任意特征乘子 $$\lambda$$，存在一个非零解（可能为复值），使 $$y(x+w)=\lambda y(x)$$。等价地，取满足 $$e^{\mu w}=\lambda$$ 的相应特征指数 $$\mu$$，则存在形如 $$y(x)=h(x)e^{\mu x}$$ 的解，其中 $$h$$ 为 $$w$$ 周期函数。
>
> **证明。** 取 $$R$$ 对应于 $$\mu$$ 的非零特征向量 $$y_0$$。则 $$y(x)=\Phi(x)y_0$$ 是一个解。利用 $$\Phi(x)=P(x)e^{xR}$$，得到
>
> $$
> y(x)=P(x)e^{xR}y_0=P(x)e^{x\mu}y_0=e^{x\mu}P(x)y_0.
> $$
>
> 令 $$h(x)=P(x)y_0$$，则 $$h$$ 是 $$w$$ 周期函数。原稿红色旁注给出另一种验证：由 $$Cy_0=\lambda y_0$$，
>
> $$
> \Phi(x+w)y_0=\Phi(x)Cy_0=\lambda\Phi(x)y_0,
> $$
>
> 即 $$y(x+w)=\lambda y(x)$$。$$\square$$

> **推论。** 方程组存在非零的 $$w$$ 周期解，当且仅当 $$1$$ 是特征乘子。
>
> **证明。** 充分性由上一条定理取 $$\lambda=1$$ 即得。反过来，若 $$y$$ 是非零的 $$w$$ 周期解，写作 $$y(x)=\Phi(x)y_0$$，则 $$y_0\ne0$$，并且
>
> $$
> \begin{cases}y(x)=\Phi(x)y_0,\\y(x+w)=\Phi(x+w)y_0=\Phi(x)Cy_0.\end{cases}
> $$
>
> 由周期性及 $$\Phi(x)$$ 的可逆性，得到 $$Cy_0=y_0$$，所以 $$1$$ 是特征乘子。这也就是原稿红色旁注中的计算。$$\square$$

> **推论。**
>
> （1）若所有特征乘子都满足 $$\vert \lambda\vert <1$$，等价地所有特征指数都满足 $$\operatorname{Re}\mu<0$$，则所有解在 $$x\to+\infty$$ 时趋于零，即零解**渐近稳定（asymptotically stable）**。
>
> **证明。** 写成 $$y=Pz$$。由于 $$P$$ 连续且具有周期 $$w$$，所以它有界。另一方面，$$z'=Rz$$，其解可以写为
>
> $$
> z(x)=\sum_i e^{\mu_i x}P_{i,n_i}(x),
> $$
>
> 其中 $$P_{i,n_i}$$ 是向量值多项式。由 $$\operatorname{Re}\mu_i<0$$，可知 $$z(x)\to0$$，从而 $$y(x)\to0$$。$$\square$$
>
> （2）若存在特征乘子满足 $$\vert \lambda\vert >1$$，则零解不稳定（unstable）。
>
> （3）若所有特征乘子都满足 $$\vert \lambda\vert \le1$$，且各特征乘子的代数重数（algebraic multiplicity）等于几何重数（geometric multiplicity），则零解稳定（stable）。实际上，只需对 $$\vert \lambda\vert =1$$ 的特征乘子要求这一重数条件。
>
> **术语说明。** 原稿将（2）称为“渐近不稳定”，将（3）称为“轨道稳定（orbitally stable）”。这里分别采用通常的“不稳定”和“稳定”；对这里的零平衡解，轨道就是单点。
