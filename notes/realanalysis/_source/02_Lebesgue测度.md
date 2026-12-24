---
layout: note
kind: note
title: "第二章　Lebesgue 测度"
course: realanalysis
order: 2
date: 2026-11-23
---

## 2.1 Lebesgue 测度的动机

我们希望找到“体积”的推广：一个定义在**全体**子集上的函数

$$
m:\ \mathcal{P}(\mathbb{R}^d)\to[0,\infty],
$$

使之满足：

- **(0)** 长方体（盒）的体积：

    $$
    m\Big(\prod_{i=1}^{d}(a_i,b_i)\Big)=(b_1-a_1)(b_2-a_2)\cdots(b_d-a_d);
    $$

- **(1)** 刚体运动不变：$$m(A)=m(\varphi(A))$$，$$\varphi$$ 是任一刚体运动；
- **(2)** 可数可加性：对任意两两不交的集合列 $$\{A_n\}$$，

    $$
    m\Big(\bigcup_n A_n\Big)=\sum_n m(A_n).
    $$

<div class="proposition">

**命题 2.1（$$(0)(1)(2)$$ 在 $$\mathcal{P}(\mathbb{R})$$ 上不自洽）**

不存在同时满足 $$(0)(1)(2)$$ 的 $$m:\mathcal{P}(\mathbb{R})\to[0,\infty]$$. 以 $$d=1$$ 为例：

</div>

**证明** 在 $$\mathbb{R}$$ 上定义等价关系

$$
x\sim y\iff x-y\in\mathbb{Q},
$$

得到商集 $$\mathbb{R}/{\sim}=\{[x]:\ x\in\mathbb{R}\}$$（每个等价类是可数稠密集）.

由选择公理，对每个等价类 $$[x]$$ 取定 $$\bar{x}\in[x]\cap[0,1)$$，令

$$
A:=\{\bar{x}:\ x\in\mathbb{R}\}\subseteq[0,1).
$$

对每个 $$r\in\mathbb{Q}\cap[0,1)$$，把 $$A$$ 平移 $$r$$，再将越过右端点的部分平移 $$-1$$，记所得集合为

$$
A_r=\big((A\cap[0,1-r))+r\big)\sqcup\big((A\cap[1-r,1))+r-1\big).
$$

两部分分别落在 $$[r,1)$$ 和 $$[0,r)$$ 中. 若 $$m$$ 满足上述条件，由平移不变性和有限可加性便有 $$m(A_r)=m(A)$$.

若 $$x\in A_r\cap A_s$$，则存在 $$a,b\in A$$ 使 $$a+r\equiv b+s\pmod{1}$$，于是 $$a-b\in\mathbb{Q}$$. 由代表元的唯一性，$$a=b$$，故 $$r-s$$ 是整数. 又 $$r,s\in[0,1)$$，从而 $$r=s$$. 反之，对任意 $$x\in[0,1)$$，取其等价类的代表元 $$a\in A$$，令 $$r$$ 为 $$x-a$$ 的小数部分，则 $$r\in\mathbb{Q}\cap[0,1)$$ 且 $$x\in A_r$$. 因此

$$
[0,1)=\bigsqcup_{r\in\mathbb{Q}\cap[0,1)}A_r,\qquad
m([0,1))=\sum_{r\in\mathbb{Q}\cap[0,1)}m(A).
$$

由 (0) 及单调性，单点集被任意短的开区间覆盖，故其测度为零. 所以左边为 $$1$$，右边却只能是 $$0$$ 或 $$+\infty$$，矛盾. $$\square$$

**笔记** 上述 $$A$$ 正是后文构造的 **Vitali 集**（见 §2.6）. 矛盾的出路是**放弃全集 $$\mathcal{P}(\mathbb{R}^d)$$**：在保持 $$(0)$$ 与 $$(2)$$ 的前提下，把 $$m$$ 的定义域缩小到一个合适的 $$\sigma$$ 代数——Lebesgue 可测集类. 这就是本章的纲领.

## 2.2 外测度与 Lebesgue 测度

### 2.2.1 外测度

<div class="definition">

**定义 2.1（Lebesgue 外测度）**

对 $$A\subseteq\mathbb{R}^d$$，定义

$$
m^*(A):=\inf\Big\{\ \sum_{j\ge1}{\vert}I_j{\vert}\ :\ \text{开盒}\ I_j,\ \bigcup_j I_j\supset A\ \Big\},
$$

其中开盒 $$I=\prod_{i=1}^d(a_i,b_i)$$，$${\vert}I{\vert}=\prod_i(b_i-a_i)$$（允许 $${\vert}I{\vert}=+\infty$$；空覆盖之和为 $$0$$）. 则 $$m^*:\mathcal{P}(\mathbb{R}^d)\to[0,\infty]$$ 称为 **Lebesgue 外测度**.

</div>

<div class="example">

**例题 2.1（可数集的外测度为零）**

设 $$A$$ 可数，则 $$m^*A=0$$.

</div>

**证明** 不妨 $$A=\{x_1,x_2,\cdots,x_n,\cdots\}$$. $$\forall\varepsilon>0$$，对每个 $$x_j$$ 取开盒 $$I_j\ni x_j$$，棱长充分小使 $${\vert}I_j{\vert}<\dfrac{\varepsilon}{2^j}$$. 则 $$\{I_j\}$$ 覆盖 $$A$$，且

$$
m^*A\le\sum_{j\ge1}{\vert}I_j{\vert}\le\sum_{j\ge1}\frac{\varepsilon}{2^j}=\varepsilon.
$$

由 $$\varepsilon$$ 任意性，$$m^*A=0$$. $$\square$$

<div class="proposition">

**命题 2.2（外测度的基本性质）**

1. 小盒覆盖极限：$$\forall\delta>0$$，记

    $$
    m^*_\delta(A)=\inf\Big\{\sum_j{\vert}I_j{\vert}\ :\ \bigcup_j I_j\supset A,\ \text{各}\ I_j\ \text{棱长}<\delta\Big\},
    $$

    则 $$\displaystyle\lim_{\delta\to0^+}m^*_\delta(A)=m^*A$$；

2. 单调性：$$A\subseteq B\ \Rightarrow\ m^*A\le m^*B$$；
3. 可数次可加性：$$\forall\{A_j\}\subset\mathcal{P}(\mathbb{R}^d)$$，

    $$
    m^*\Big(\bigcup_j A_j\Big)\le\sum_j m^*A_j ;
    $$

4. 距离可加性：若 $$d(A,B)>0$$，即 $$\inf_{a\in A,\,b\in B}{\vert}a-b{\vert}>0$$，则

    $$
    m^*(A\cup B)=m^*A+m^*B ;
    $$

5. 开集逼近：

    $$
    m^*A=\inf_{\text{开集}\,O\supset A}m^*O .
    $$

</div>

**证明** （1）先注意：对 $$\delta<\delta'$$，棱长 $$<\delta$$ 的覆盖必是棱长 $$<\delta'$$ 的覆盖，故

$$
m^*A\ \le\ m^*_{\delta'}(A)\ \le\ m^*_\delta(A),
$$

事实上，对每个固定的 $$\delta>0$$ 都有 $$m^*_\delta(A)=m^*A$$. 当 $$m^*A=+\infty$$ 时已由上式得到. 否则，给定 $$\varepsilon>0$$，取开盒覆盖 $$\{I_j\}$$ 使 $$\sum_j\vert I_j\vert<m^*A+\varepsilon$$.

把每个 $$\overline{I_j}$$ 剖分为有限个内部不交的闭子盒，各棱长小于 $$\delta/2$$，体积之和为 $$\vert I_j\vert$$. 把全部子盒依次编号为 $$K_1,K_2,\ldots$$，再将 $$K_i$$ 略微放大为开盒，使各棱长仍小于 $$\delta$$，且体积增加量小于 $$\varepsilon/2^i$$. 这样分割面上的点也被覆盖，故

$$
m^*_\delta(A)\le\sum_j\vert I_j\vert+\varepsilon<m^*A+2\varepsilon .
$$

令 $$\varepsilon\downarrow0$$ 即得.

（2）覆盖 $$B$$ 的开盒列也覆盖 $$A$$，取下确界即得.

（3）$$\forall\varepsilon>0$$，对每个 $$A_j$$ 取开盒列 $$\{I_{j,k}\}_{k\ge1}$$ 覆盖 $$A_j$$，使

$$
\sum_k{\vert}I_{j,k}{\vert}\le m^*A_j+\frac{\varepsilon}{2^j}.
$$

因 $$\bigcup_j A_j\subseteq\bigcup_k\bigcup_j I_{j,k}$$，从而

$$
m^*\Big(\bigcup_j A_j\Big)
\le\sum_j\sum_k{\vert}I_{j,k}{\vert}
\le\sum_j m^*A_j+\sum_j\frac{\varepsilon}{2^j}
=\sum_j m^*A_j+\varepsilon .
$$

令 $$\varepsilon\to0$$ 即得.

（4）由（3）只需证反向不等式. 设两集均非空，记 $$\rho=d(A,B)>0$$. 取 $$\delta=\rho/\sqrt d$$，用各棱长小于 $$\delta$$ 的开盒覆盖 $$A\cup B$$. 每个盒的直径小于 $$\rho$$，因而与 $$A$$ 相交的盒和与 $$B$$ 相交的盒分属两组，分别覆盖 $$A$$ 与 $$B$$. 总体积至少为 $$m^*A+m^*B$$. 取下确界，再由（1）即得

$$
m^*(A\cup B)=m^*_\delta(A\cup B)\ge m^*A+m^*B .
$$



（5）一方面，对任意开集 $$O\supset A$$，由单调性 $$m^*A\le m^*O$$，故 $$m^*A\le\inf_{O\supset A}m^*O$$. 另一方面，$$\forall\varepsilon>0$$，取开盒列 $$\{I_j\}$$ 覆盖 $$A$$ 使 $$\sum{\vert}I_j{\vert}\le m^*A+\varepsilon$$；令 $$O=\bigcup_j I_j$$，则 $$O$$ 为开集、$$O\supset A$$，且

$$
m^*O\le\sum_j{\vert}I_j{\vert}\le m^*A+\varepsilon
\quad\Longrightarrow\quad
\inf_{O\supset A}m^*O\le m^*A+\varepsilon .
$$

令 $$\varepsilon\to0$$ 即得. $$\square$$

### 2.2.2 Carathéodory 条件与 Lebesgue 可测集

<div class="definition">

**定义 2.2（Carathéodory 条件（$$L$$-可测集））**

设 $$A\subseteq\mathbb{R}^d$$. 若 $$A$$ 满足：对任意测试集 $$T\subseteq\mathbb{R}^d$$，

$$
m^*T=m^*(T\cap A)+m^*(T\cap A^c),
$$

则称 $$A$$ 为 **Lebesgue 可测集**. 可测集全体记作 $$\mathscr{A}$$（不等式“$$\le$$”恒由次可加性成立，故条件等价于“$$\ge$$”）.

</div>

这里不要求测试集 $$T$$ 可测. 若 $$m^*T=+\infty$$，则由次可加性，等式右边也是 $$+\infty$$. 因而只需对外测度有限的 $$T$$ 证明反向不等式. 这一条件的作用是让 $$A$$ 与 $$A^c$$ 把任意集合分成外测度可加的两部分.

<div class="theorem">

**定理 2.1（Lebesgue 可测集构成 $$\sigma$$ 代数）**

Lebesgue 可测集全体 $$\mathscr{A}$$ 构成 $$\sigma$$ 代数.

</div>

**证明** 记 $$\mathscr{A}=\{A:\ A\ \text{是}\ L\text{-可测集}\}$$.

（i）$$\varnothing\in\mathscr{A}$$：对任意 $$T$$，$$m^*(T\cap\varnothing)+m^*(T\cap\mathbb{R}^d)$$ $$=0+m^*T=m^*T$$.

（ii）$$A\in\mathscr{A}\Rightarrow A^c\in\mathscr{A}$$：Carathéodory 条件关于 $$A\leftrightarrow A^c$$ 对称.

（iii）$$A,B\in\mathscr{A}\Rightarrow A\cup B\in\mathscr{A}$$：对任意 $$T$$，逐次用 $$A$$、$$B$$ 的可测性剖分 $$T$$：

$$
\begin{aligned}
m^*T&=m^*(T\cap A)+m^*(T\cap A^c)\\
&=m^*(T\cap A\cap B)+m^*(T\cap A\cap B^c)\\
&\quad+m^*(T\cap A^c\cap B)+m^*(T\cap A^c\cap B^c)\\
&\ge m^*\big(T\cap(A\cup B)\big)+m^*\big(T\cap(A\cup B)^c\big),
\end{aligned}
$$

末步用次可加性（$$T\cap(A\cup B)=T\cap\big((A\cap B)$$ $$\cup(A\cap B^c)\cup(A^c\cap B)\big)$$）. 另一方面 $$m^*T\le m^*(T\cap(A\cup B))$$ $$+m^*(T\cap(A\cup B)^c)$$ 恒成立，故 $$A\cup B\in\mathscr{A}$$；归纳知有限并亦可测.

（iv）两两不交列 $$\{A_j\}_{j\ge1}\subset\mathscr{A}$$，则 $$S=\bigsqcup_{j\ge1}A_j\in\mathscr{A}$$：记 $$S_n=\bigsqcup_{j=1}^n A_j\in\mathscr{A}$$. 先证**递归公式**

$$
m^*(T\cap S_n)=\sum_{j=1}^{n}m^*(T\cap A_j).
$$

$$n=1$$ 平凡；若对 $$n-1$$ 成立，对测试集 $$T\cap S_n$$ 用 $$A_n$$ 的可测性：

$$
m^*(T\cap S_n)=m^*(T\cap S_n\cap A_n)+m^*(T\cap S_n\cap A_n^c)
=m^*(T\cap A_n)+m^*(T\cap S_{n-1}),
$$

（$$S_n\cap A_n=A_n$$，$$S_n\cap A_n^c=S_{n-1}$$）归纳完成.

于是对任意 $$T$$ 与任意 $$n$$：

$$
m^*T=m^*(T\cap S_n)+m^*(T\cap S_n^c)
\ge\sum_{j=1}^{n}m^*(T\cap A_j)+m^*(T\cap S^c),
$$

（$$S_n^c\supseteq S^c$$，用单调性）. 令 $$n\to\infty$$：

$$
m^*T\ \ge\ \sum_{j\ge1}m^*(T\cap A_j)+m^*(T\cap S^c)
\ \ge\ m^*(T\cap S)+m^*(T\cap S^c),
$$

末步用次可加性. 结合恒成立的反向不等式，得 $$S\in\mathscr{A}$$，且取 $$T=S$$ 还给出可数可加性

$$
m^*\Big(\bigsqcup_{j\ge1}A_j\Big)=\sum_{j\ge1}m^*A_j .
$$

（v）一般可数并：$$\bigcup_j A_j=\bigsqcup_j B_j$$，其中 $$B_j=A_j\setminus\bigcup_{i<j}A_i$$ 是有限个可测集之差，故可测，由（iv）知并集可测.

综上 $$\mathscr{A}$$ 是 $$\sigma$$ 代数. $$\square$$

<div class="proposition">

**命题 2.3（零测集可测）**

外测度为零的集合 $$L$$ 可测：

$$
\mathscr{A}\supset\{A\subseteq\mathbb{R}^d:\ m^*A=0\}.
$$

</div>

**证明** 设 $$m^*A=0$$. 对任意 $$T$$：

$$
m^*T\le m^*(T\cap A)+m^*(T\cap A^c)
\le m^*A+m^*T=m^*T,
$$

故等号成立，$$A\in\mathscr{A}$$. $$\square$$

**注** 设 $$A\subseteq B$$，$$A\in\mathscr{A}$$，$$m^*(B\setminus A)=0$$，则

$$
m^*B\le m^*(B\setminus A)+m^*A=m^*A\le m^*B,
$$

故 $$m^*A=m^*B$$：可测集添加或去掉一个零测集不改变外测度. 特别地 $$B\setminus A$$（零测）可测，从而 $$B=A\cup(B\setminus A)$$ 可测.

<div class="definition">

**定义 2.3（Lebesgue 测度）**

定义

$$
m:=m^*\big{\vert}_{\mathscr{A}}:\ \mathscr{A}\to[0,\infty],
$$

称为（Lebesgue）**测度**. 由定理 2.1 的证明，$$m$$ 在 $$m^*$$ 各性质的基础上还满足**可数可加性**：

$$
\forall\ \text{两两不交的}\ \{A_j\}_{j\ge1}\subset\mathscr{A},\qquad
m\Big(\bigsqcup_{j\ge1}A_j\Big)=\sum_{j\ge1}m(A_j).
$$

此外 $$m$$ 是**平移不变的**：$$m^*(A+a)=m^*(A)$$（开盒平移后仍是开盒、体积不变），且 $$A\in\mathscr{A}\Rightarrow A+a\in\mathscr{A}$$（对测试集 $$T$$ 有 $$T\cap(A+a)=\big((T-a)\cap A\big)+a$$ 及相应的补集等式，故 Carathéodory 条件在平移下保持）.

</div>

**测度空间与完备性**　一般地，在集合 $$X$$ 的 $$\sigma$$ 代数 $$\mathscr{A}$$ 上，若 $$\mu:\mathscr{A}\to[0,+\infty]$$ 满足 $$\mu(\varnothing)=0$$ 且对两两不交的集合列可数可加，就称 $$\mu$$ 为测度，称 $$(X,\mathscr{A},\mu)$$ 为测度空间. 若每个零测集的任意子集仍可测，则称该测度空间完备. 对 Lebesgue 测度，若 $$N\subseteq E$$ 且 $$mE=0$$，由单调性得 $$m^*N=0$$，再由零测集可测知 $$N$$ 可测，故它是完备的.

## 2.3 测度的基本性质

<div class="lemma">

**引理 2.1（有限可加 $$\Rightarrow$$ 可数可加）**

设外测度 $$m^*$$ 在两两不交的集簇 $$\{A_j\}_{j\ge1}$$ 上有限可加（任意有限不交并的外测度等于外测度之和），则

$$
m^*\Big(\bigsqcup_{j\ge1}A_j\Big)=\sum_{j\ge1}m^*(A_j).
$$

</div>

**证明** “$$\le$$”由可数次可加性. 反之，由单调性与有限可加性，对任意 $$n$$：

$$
m^*\Big(\bigsqcup_{j\ge1}A_j\Big)\ge m^*\Big(\bigsqcup_{j=1}^{n}A_j\Big)=\sum_{j=1}^{n}m^*(A_j).
$$

令 $$n\to\infty$$（级数 = 部分和的极限，允许 $$+\infty$$）即得. $$\square$$

<div class="lemma">

**引理 2.2（递增集列的下连续性）**

设 $$E_k\subseteq E_{k+1}$$，$$E=\bigcup_k E_k$$，$$A_k:=E_{k+1}\setminus E_k$$. 若集簇 $$\{A_k\}_{k\ge1}$$ 可以写成有限个子簇之并 $$P_1\cup\cdots\cup P_n$$，使得 $$m^*$$ 在每个子簇 $$P_i$$ 上有限可加，则

$$
m^*E=\lim_{k\to\infty}m^*E_k .
$$

</div>

**证明** $$E_k$$ 递增保证 $$m^*E_k$$ 递增，极限（可能为 $$+\infty$$）存在.

若对某个 $$i$$ 有 $$\sum_{A_j\in P_i}m^*A_j=+\infty$$，只取这一子簇的前若干项. 因 $$j<k$$ 时 $$A_j\subseteq E_k$$，由有限可加性

$$
m^*E_k\ge m^*\Big(\bigsqcup_{\substack{j<k\\ A_j\in P_i}} A_j\Big)
=\sum_{\substack{j<k\\ A_j\in P_i}}m^*A_j\longrightarrow+\infty.
$$

此时 $$m^*E=+\infty$$，结论成立.

否则各子簇的级数都收敛，因为子簇只有有限个，所以 $$\sum_jm^*A_j<\infty$$. 由 $$E\setminus E_k=\bigsqcup_{j\ge k}A_j$$ 与次可加性，

$$
m^*E_k\le m^*E\le m^*E_k+\sum_{j\ge k}m^*A_j.\qquad\text{(2.1)}
$$

右端级数的尾和趋于零，于是 $$m^*E=\lim_k m^*E_k$$. 这种写法也涵盖 $$m^*E_k=+\infty$$ 的情形，无须作无穷量的减法. $$\square$$

<div class="lemma">

**引理 2.3（Carathéodory 引理（卡氏引理））**

约定 $$d(x,\varnothing)=+\infty$$.
设 $$G\subseteq\mathbb{R}^n$$ 是开集，$$E\subseteq G$$，定义

$$
E_k=\Big\{x\in E:\ d(x,G^c)\ge\frac1k\Big\},\qquad k=1,2,\cdots .
$$

则 $$\displaystyle\lim_{k\to\infty}m^*E_k=m^*E$$.

</div>

**证明** $$E_k\subseteq E_{k+1}$$，$$\bigcup_k E_k=E$$（$$x\in E\subseteq G$$ 开 $$\Rightarrow d(x,G^c)>0$$），令 $$A_k:=E_{k+1}\setminus E_k$$，则 $$A_k\subseteq\{x:\ \frac{1}{k+1}\le d(x,G^c)<\frac1k\}$$.

若 $${\vert}i-j{\vert}\ge2$$（不妨 $$i<j$$），则对 $$x\in A_i$$、$$y\in A_j$$：

$$
\vert x-y\vert\ge d(x,G^c)-d(y,G^c)>\frac{1}{i+1}-\frac{1}{j}>0,
$$

故 $$d(A_i,A_j)>0$$. 于是由命题 2.2(4)，$$m^*$$ 在

$$
P_1=\{A_{2j-1}\}_{j\ge1},\qquad P_2=\{A_{2j}\}_{j\ge1}
$$

上都有限可加（同子簇内任意两个成员下标相差 $$\ge2$$）. 根据引理 2.2，

$$
\lim_{k\to\infty}m^*E_k=m^*E.
$$

$$\square$$

<div class="proposition">

**命题 2.4（闭集可测）**

任意闭集 $$F\subseteq\mathbb{R}^n$$ 都是 Lebesgue 可测集：$$F\in\mathscr{A}$$.

</div>

**证明** 对任意测试集 $$T\subseteq\mathbb{R}^n$$，令

$$
E_k:=\Big\{x\in F^c:\ d(x,F)\ge\frac1k\Big\}.
$$

则 $$d(F,E_k)\ge\frac1k$$，从而 $$d(F\cap T,\,E_k\cap T)\ge\frac1k>0$$，由命题 2.2(4) 得有限可加性：

$$
m^*\big(T\cap(F\cup E_k)\big)=m^*(T\cap F)+m^*(T\cap E_k).
$$

式中 $$E_k\uparrow F^c$$（$$F^c$$ 开），且由卡氏引理（引理 2.3 应用于 $$E=T\cap F^c\subseteq G=F^c$$，其 $$E_k$$ 恰为 $$T\cap E_k$$）

$$
m^*(T\cap E_k)\ \longrightarrow\ m^*(T\cap F^c).
$$

又 $$T\cap(F\cup E_k)\subseteq T$$，故

$$
m^*T\ \ge\ m^*(T\cap F)+m^*(T\cap E_k)\ \xrightarrow[k\to\infty]{}\ m^*(T\cap F)+m^*(T\cap F^c).
$$

结合次可加性给出的反向不等式，得

$$
m^*T=m^*(T\cap F)+m^*(T\cap F^c),
$$

即 $$F\in\mathscr{A}$$. $$\square$$

<div class="proposition">

**命题 2.5（Borel 集可测）**

任意 Borel 集 $$G$$ 都属于 $$\mathscr{A}$$，即 $$\mathscr{B}\subseteq\mathscr{A}$$.

</div>

**证明** 闭集 $$F\in\mathscr{A}$$，且 $$\mathscr{A}$$ 是 $$\sigma$$ 代数（定理 2.1）$$\Rightarrow$$ 开集 $$G=F^c\in\mathscr{A}$$；包含所有开集的最小 $$\sigma$$ 代数是 Borel $$\sigma$$ 代数，故 Borel 集 $$G\in\mathscr{A}$$. $$\square$$

**为什么盒的测度等于体积？**　设 $$I$$ 是有界长方体，其边平行于坐标轴，端点可取可不取. 它是 Borel 集. 用稍大的开盒覆盖 $$I$$，即得 $$mI\le\vert I\vert$$. 反过来，在 $$I$$ 内取闭盒 $$K$$，使 $$\vert K\vert$$ 任意接近 $$\vert I\vert$$. 任给 $$I$$ 的开盒覆盖，由紧性可选出有限个开盒 $$I_1,\ldots,I_N$$ 覆盖 $$K$$.

沿这些盒及 $$K$$ 的各面所在的坐标超平面分割 $$K$$. 每个小盒的内部只要与某个 $$I_j$$ 相交，就整个包含在 $$I_j$$ 中. 把每个小盒分给这样一个 $$I_j$$，按边长乘积计算体积，得 $$\vert K\vert\le\sum_{j=1}^N\vert I_j\vert$$. 先让 $$\vert K\vert$$ 趋于 $$\vert I\vert$$，再对覆盖取下确界，便有 $$\vert I\vert\le mI$$. 特别地，盒的边界是有限个退化盒的并，测度为零.

## 2.4 测度的正则性

<div class="proposition">

**命题 2.6（外正则性与内正则性）**

$$\forall E\in\mathscr{A}$$，$$\forall\varepsilon>0$$：

1. 存在开集 $$G\supset E$$，使得 $$m(G\setminus E)<\varepsilon$$（**外正则性**）；
2. 存在闭集 $$F\subseteq E$$，使得 $$m(E\setminus F)<\varepsilon$$（**内正则性**）.

</div>

**证明** （1）先设 $$E$$ 有界（从而 $$mE<\infty$$）. 由命题 2.2(5)，存在开集 $$G\supset E$$ 使

$$
mE\le mG\le mE+\varepsilon,
$$

由可加性（$$E\subseteq G$$ 均可测，$$G=E\sqcup(G\setminus E)$$）得 $$m(G\setminus E)=mG-mE<\varepsilon$$.

若 $$E$$ 无界：对每个 $$k$$，$$E\cap B_k(0)$$ 有界可测，取开集 $$G_k\supset E\cap B_k(0)$$ 使

$$
m\big(G_k\setminus(E\cap B_k(0))\big)<\frac{\varepsilon}{2^k}.
$$

令 $$G=\bigcup_{k\ge1}G_k$$，则 $$G$$ 为开集，$$G\supset E$$，且

$$
m(G\setminus E)\le\sum_{k\ge1}m\big(G_k\setminus(E\cap B_k(0))\big)
<\sum_{k\ge1}\frac{\varepsilon}{2^k}=\varepsilon .
$$

（2）对 $$E^c$$ 用（1）：存在开集 $$G\supset E^c$$ 使 $$m(G\setminus E^c)<\varepsilon$$. 令 $$F=G^c$$，则 $$F$$ 闭且 $$F\subseteq E$$，而

$$
m(E\setminus F)=m(E\cap G)=m(G\setminus E^c)<\varepsilon .
$$

$$\square$$

<div class="proposition">

**命题 2.7（$$G_\delta$$ 与 $$F_\sigma$$ 逼近）**

1. $$\forall E\subseteq\mathbb{R}^n$$，存在 $$G_\delta$$ 集 $$G\supset E$$，使得 $$m^*G=m^*E$$（外测度的外正则性）；
2. $$\forall E\in\mathscr{A}$$，存在 $$G_\delta$$ 集 $$G\supset E$$ 与 $$F_\sigma$$ 集 $$F\subseteq E$$，使得 $$m(G\setminus F)=0$$（$$L$$-测度的正则性）.

</div>

**证明** （1）若 $$m^*E=+\infty$$，取 $$G=\mathbb{R}^n$$ 即可. 以下设 $$m^*E<\infty$$. 对每个 $$k$$，由开集逼近取 $$G_k\supseteq E$$，使

$$
m^*E\le m^*G_k\le m^*E+\frac1k .
$$

令 $$G=\bigcap_{k\ge1}G_k$$，则 $$G$$ 是 $$G_\delta$$ 集，$$G\supset E$$，且

$$
m^*E\le mG=m^*G\le m^*G_k\le m^*E+\frac1k\qquad\forall k .
$$

令 $$k\to\infty$$ 得 $$m^*E=m^*G$$.

（2）由命题 2.6，对每个 $$k$$ 取

$$
G_k\supset E\supset F_k,\qquad
m(G_k\setminus E)<\frac1k,\quad m(E\setminus F_k)<\frac1k .
$$

令 $$G:=\bigcap_k G_k$$（$$G_\delta$$ 集），$$F:=\bigcup_k F_k$$（$$F_\sigma$$ 集），则 $$G\supset E\supset F$$，且对每个 $$k$$：

$$
0\le m(G\setminus F)\le m(G_k\setminus F_k)
=m(G_k\setminus E)+m(E\setminus F_k)<\frac{2}{k}\xrightarrow[k\to\infty]{}0 .
$$

$$\square$$

<div class="theorem">

**定理 2.2（可测集的结构）**

$$\forall A\in\mathscr{A}$$，存在 Borel 集 $$F\in\mathscr{B}$$ 与零测集 $$O\in\mathscr{A}$$（$$mO=0$$），使得

$$
A=F\cup O,\qquad\text{即}\qquad \mathscr{A}=\sigma(\mathscr{B}\cup\mathscr{N}),
$$

其中 $$\mathscr{N}$$ 为零测集全体. 也就是说，每个 Lebesgue 可测集都能由一个 Borel 集添上一个零测集得到.

</div>

**证明** 由命题 2.7(2)，取 $$G_\delta$$ 集 $$G\supset A$$ 与 $$F_\sigma$$ 集 $$F\subseteq A$$ 使 $$m(G\setminus F)=0$$. 令 $$O:=A\setminus F$$，则 $$O\subseteq G\setminus F$$ 可测且 $$mO=0$$，而 $$A=F\cup O$$. 反向包含 $$\sigma(\mathscr{B}\cup\mathscr{N})\supseteq\mathscr{A}$$ 显然（$$A=F\cup O$$ 且 $$F$$ Borel、$$O$$ 零测）；正向：$$\mathscr{A}$$ 是包含 $$\mathscr{B}$$ 与 $$\mathscr{N}$$ 的 $$\sigma$$ 代数（命题 2.5、命题 2.3），故 $$\mathscr{A}\supseteq\sigma(\mathscr{B}\cup\mathscr{N})$$. $$\square$$

<div class="proposition">

**命题 2.8（测度的两侧正则表示）**

若 $$A\in\mathscr{A}$$，则

$$
mA=\sup_{\text{闭}\,F\subseteq A}mF=\inf_{\text{开}\,G\supset A}mG .
$$

</div>

**证明** inf 部分：由命题 2.2(5) 与 $$m=m^*\big{\vert}_{\mathscr{A}}$$，

$$
mA=m^*A=\inf_{\text{开}\,G\supset A}m^*G=\inf_{\text{开}\,G\supset A}mG .
$$

sup 部分：由内正则性（命题 2.6(2)），$$\forall\varepsilon>0$$ 存在闭集 $$F\subseteq A$$ 使 $$m(A\setminus F)<\varepsilon$$，于是

$$
mA=mF+m(A\setminus F)\le mF+\varepsilon
\quad\Longrightarrow\quad
\sup_{\text{闭}\,F\subseteq A}mF\ge mA-\varepsilon,
$$

令 $$\varepsilon\to0$$；而 $$mF\le mA$$ 显然，故等号成立. $$\square$$

<div class="proposition">

**命题 2.9（测度的连续性）**

1. 设可测集列 $$E_k\subseteq E_{k+1}$$，则 $$\displaystyle\lim_k mE_k=m\Big(\lim_k E_k\Big)=m\Big(\bigcup_k E_k\Big)$$；
2. 设可测集列 $$E_k\supseteq E_{k+1}$$ 且 $$mE_1<\infty$$，则 $$\displaystyle\lim_k mE_k=m\Big(\bigcap_k E_k\Big)$$；
3. 设 $$\{E_k\}$$ 是可测集列，则

    $$
    m\,\underline{\lim} E_k\ \le\ \underline{\lim} mE_k\ \le\ \overline{\lim} mE_k\ \le\ m\,\overline{\lim} E_k,
    $$

    其中最后一个不等号需在条件 $$m\big(\bigcup_k E_k\big)<\infty$$ 下成立.

</div>

**证明** （1）记 $$A_1=E_1$$，$$A_k=E_k\setminus E_{k-1}$$（$$k\ge2$$），则 $$\{A_k\}$$ 两两不交且 $$\bigcup_k E_k=\bigsqcup_k A_k$$. 由可数可加性

$$
m\Big(\bigcup_k E_k\Big)=\sum_{k\ge1}m(A_k)
=\lim_{n\to\infty}\sum_{k=1}^{n}m(A_k)
=\lim_{n\to\infty}mE_n .
$$

（2）令 $$F_k=E_1\setminus E_k$$，则 $$F_k\subseteq F_{k+1}$$ 递增，且 $$\bigcup_k F_k=E_1\setminus\bigcap_k E_k$$. 由（1）：

$$
mE_1-m\Big(\bigcap_k E_k\Big)=m\Big(\bigcup_k F_k\Big)=\lim_k mF_k
=mE_1-\lim_k mE_k,
$$

（$$mE_1<\infty$$ 保证减法合法）故 $$\lim_k mE_k=m\big(\bigcap_k E_k\big)$$.

（3）记 $$G_n:=\bigcap_{k\ge n}E_k\uparrow\underline{\lim} E_k$$，$$H_n:=\bigcup_{k\ge n}E_k\downarrow\overline{\lim} E_k$$. 由（1）与 $$G_n\subseteq E_k$$（$$k\ge n$$）：

$$
m\,\underline{\lim} E_k=\lim_n mG_n\le\lim_n\ \inf_{k\ge n}mE_k=\underline{\lim} mE_k ;
$$

$$\underline{\lim} mE_k\le\overline{\lim} mE_k$$ 显然. 最后，在 $$m\big(\bigcup_kE_k\big)<\infty$$ 下对 $$H_n$$ 用（2）（$$H_1\subseteq\bigcup_kE_k$$ 测度有限）：

$$
\overline{\lim} mE_k\le\lim_n m\Big(\bigcup_{k\ge n}E_k\Big)
=m\Big(\bigcap_{n\ge1}\bigcup_{k\ge n}E_k\Big)=m\,\overline{\lim} E_k .
$$

$$\square$$

**注** $$\overline{\lim} E_k=\{x:\ x\in E_k\ \text{对无穷多个}\ k\}$$（“$$E_k$$ 发生无穷多次”，i.o.），$$\underline{\lim} E_k=\{x:\ x\in E_k$$ $$\text{对至多有限个}\ k\ \text{不成立}\}$$（“$$E_k$$ 最终恒发生”，a.a.）.

上连续性中的有限性条件不可省去. 例如 $$E_k=[k,+\infty)$$ 递减到空集，而每个 $$mE_k=+\infty$$. 同一例子也说明（3）中最后一个不等式在没有有限测度控制时可能失效.

<div class="proposition">

**命题 2.10（紧集的 $$\delta$$-邻域）**

设 $$K\subseteq\mathbb{R}^n$$ 是紧集（有界闭），记 $$K_\delta=\{x\in\mathbb{R}^n:\ d(x,K)<\delta\}$$，则

$$
mK=\lim_{\delta\to0^+}mK_\delta .
$$

</div>

**证明** 因 $$0<\delta_1<\delta_2$$ 时 $$K\subseteq K_{\delta_1}\subseteq K_{\delta_2}$$，故当 $$\delta\downarrow0$$ 时 $$mK_\delta$$ 单调不增. 只需考察 $$\delta=1/j$$. 记 $$E_j=K_{1/j}$$，则 $$E_j$$ 递减，且 $$mE_1<\infty$$（$$K$$ 有界）. 由测度的上连续性

$$
\lim_{j\to\infty}mE_j=m\Big(\bigcap_j E_j\Big).
$$

下证 $$\bigcap_j E_j=K$$：显然 $$K\subseteq\bigcap_j E_j$$；反之若 $$x\in\bigcap_j K_{1/j}\setminus K$$，取 $$\bar{\delta}=d(x,K)>0$$（$$K$$ 闭），则当 $$1/j<\bar{\delta}$$ 时 $$x\notin K_{1/j}$$，矛盾. 故

$$
mK=\lim_{j\to\infty}mK_{1/j}=\lim_{\delta\to0^+}mK_\delta .
$$

$$\square$$

<div class="proposition">

**命题 2.11（内正则性（紧集版本））**

（内正则性）$$\forall A\in\mathscr{A}$$，

$$
mA=\sup_{\text{紧}\,K\subseteq A}mK .
$$

</div>

**证明** 一方面，紧集是闭集，故 $$\sup_{\text{紧}K\subseteq A}mK\le\sup_{\text{闭}F\subseteq A}mF=mA$$. 另一方面，由命题 2.8 与闭集的连续性（命题 2.9(1)），

$$
mA=\sup_{\text{闭}\,F\subseteq A}mF
=\sup_{\text{闭}\,F\subseteq A}\ \sup_{r>0}m\big(F\cap\overline{B_r(0)}\big)
\le\sup_{\text{紧}\,K\subseteq A}mK,
$$

其中 $$F\cap\overline{B_r(0)}$$ 是有界闭集即紧集，且 $$m\big(F\cap\overline{B_r(0)}\big)\uparrow mF$$（$$r\to\infty$$）. 故等号成立. $$\square$$

## 2.5 正测度集的性质

本节的**正测集**均指 Lebesgue 可测且测度大于零的集合，允许测度为 $$+\infty$$. 对 $$A,B\subseteq\mathbb{R}^n$$，约定

$$
A+B=\{x+y:x\in A,\ y\in B\},\qquad
A-B=\{x-y:x\in A,\ y\in B\}.
$$

这里 $$A-B$$ 表示所有点差组成的集合，集合运算中的相对补集始终写成 $$A\setminus B$$. 记 $$A+\vec a=\{x+\vec a:x\in A\}$$.

<div class="lemma">

**引理 2.4（重叠引理）**

设 $$A_1,\cdots,A_k$$ 可测，$$A_i\subseteq B$$（$$B$$ 可测且测度有限）. 若

$$
\sum_{i=1}^{k}mA_i>(k-1)\,mB,
$$

则 $$\bigcap_{i=1}^{k}A_i\neq\varnothing$$.

</div>

**证明** 若 $$\bigcap_{i=1}^k A_i=\varnothing$$，则 $$B=\bigcup_{i=1}^k(B\setminus A_i)$$. 由次可加性和 $$mB<\infty$$，

$$
mB\le\sum_{i=1}^k m(B\setminus A_i)=k\,mB-\sum_{i=1}^k mA_i .
$$

移项得 $$\sum_{i=1}^k mA_i\le(k-1)mB$$，矛盾. $$\square$$

<div class="theorem">

**定理 2.3（Steinhaus 定理 1）**

设 $$A\subseteq\mathbb{R}^n$$ 是正测集（$$mA>0$$），$$k\in\mathbb{Z}_+$$，则存在 $$\delta>0$$，使得只要 $${\vert}\vec{a}{\vert}<\delta$$，就有

$$
\bigcap_{j=0}^{k}(A+j\vec{a})\neq\varnothing .
$$

等价形式：存在 $$\tilde{x}\in A$$，使得 $$\{\tilde{x},\ \tilde{x}-\vec{a},\ \cdots,\ \tilde{x}-k\vec{a}\}\subseteq A$$.

</div>

<div class="center">

![Steinhaus 定理 1 示意](fig/steinhaus.png)

**图 2.1**　Steinhaus 定理 1。图中从左至右依次为 $$K$$、$$K+\vec{a}$$ 和 $$K+2\vec{a}$$。对正测度紧集 $$K$$，平移步长足够小时，$$K$$ 与它的有限次平移有公共点。

</div>

**证明** 由紧集内正则性，取紧集 $$K\subseteq A$$ 使 $$mK>0$$. 要找出 $$k+1$$ 个等距点，须把 $$K$$ 本身也算进去. 由 $$mK_r\to mK$$（$$r\downarrow0$$），可取 $$r>0$$ 使

$$
k\,mK_r<(k+1)mK .
$$

令 $$\delta=r/k$$. 若 $$\vert\vec a\vert<\delta$$，则对 $$0\le j\le k$$ 有 $$K+j\vec a\subseteq K_r$$，因 $$d(x+j\vec a,K)\le j\vert\vec a\vert<r$$ 对每个 $$x\in K$$ 成立. 这 $$k+1$$ 个集合的测度之和为 $$(k+1)mK>k\,mK_r$$，由重叠引理可取

$$
\tilde x\in\bigcap_{j=0}^{k}(K+j\vec a)\subseteq\bigcap_{j=0}^{k}(A+j\vec a).
$$

于是 $$\tilde x-j\vec a\in A$$ 对 $$j=0,1,\ldots,k$$ 都成立. $$\square$$

<div class="theorem">

**定理 2.4（Steinhaus 定理 2）**

设 $$mA>0$$，则 $$A-A:=\{\tilde{x}-\tilde{y}:\ \tilde{x},\tilde{y}\in A\}$$ 包含 $$0$$ 的一个邻域.

</div>

**证明** 首先注意恒等式

$$
A-A=\{a\in\mathbb{R}^n:\ A\cap(A+a)\neq\varnothing\}:
$$

若 $$a=x-y$$，其中 $$x,y\in A$$，则 $$x=y+a\in A\cap(A+a)$$. 反之若 $$z\in A\cap(A+a)$$，则 $$z,z-a\in A$$，所以 $$a=z-(z-a)\in A-A$$.

由 Steinhaus 定理 1（取 $$k=1$$），存在 $$\delta>0$$，只要 $${\vert}a{\vert}<\delta$$ 就有 $$A\cap(A+a)\neq\varnothing$$，即 $$a\in A-A$$. 故 $$B_\delta(0)\subseteq A-A$$. $$\square$$

<div class="lemma">

**引理 2.5（密度引理）**

若 $$mA>0$$，则 $$\forall\varepsilon\in(0,1)$$，存在方体 $$I$$，使得

$$
\frac{m(I\cap A)}{mI}>1-\varepsilon .
$$

</div>

<div class="center">

![密度引理示意](fig/density-lemma.png)

**图 2.2**　密度引理：存在方体 $$I$$ 使 $$A$$ 在 $$I$$ 中的占比任意接近 $$1$$

</div>

**证明** 由内正则性，取紧集 $$K\subseteq A$$ 使 $$0<mK<+\infty$$. 选 $$\delta>0$$ 使 $$(1-\varepsilon)mK_\delta<mK$$. 用边长为 $$h$$ 的半开立方体把 $$\mathbb{R}^n$$ 分成互不相交的格子，其中 $$0<h<\delta/\sqrt n$$. 记与 $$K$$ 相交的格子为 $$I_1,\ldots,I_N$$，因 $$K$$ 有界，它们只有有限个. 由直径的选择，

$$
K\subseteq\bigcup_{j=1}^N I_j\subseteq K_\delta.
$$

若每个格子都满足 $$m(A\cap I_j)\le(1-\varepsilon)mI_j$$，则

$$
mK\le\sum_{j=1}^N m(A\cap I_j)
\le(1-\varepsilon)\sum_{j=1}^N mI_j
\le(1-\varepsilon)mK_\delta<mK ,
$$

矛盾. 取一个不满足该不等式的格子即可. $$\square$$

**注** 证明还表明，边长 $$h$$ 可任取为充分小的正数. 若格网以原点为顶点并取有理数 $$h$$，便得到有理顶点的方体. 由于边界的测度为零，换成开方体或闭方体均不影响占比.

<div class="theorem">

**定理 2.5（Steinhaus 定理 3）**

设 $$mA,\ mB>0$$，则 $$A-B$$ 有内点.

</div>

**证明** **Step 1.** 存在方体 $$Q$$、$$Q'$$ 与平移向量 $$\vec{a}'\in\mathbb{R}^n$$，使 $$Q=Q'+\vec{a}'$$（即 $$Q'$$ 平移 $$\vec{a}'$$ 后与 $$Q$$ 重合），且

$$
\frac{m(B\cap Q')}{mQ'}>\frac23
\qquad\text{且}\qquad
\frac{m(A\cap Q)}{mQ}>\frac23 .
$$

对 $$A,B$$ 分别应用密度引理，取 $$\varepsilon=1/3$$. 由上面的注记，只要边长 $$h$$ 同时小于两次证明中得到的上界，就能分别取到满足条件的同样大小的立方体 $$Q,Q'$$. 令 $$\vec a'$$ 为从 $$Q'$$ 的中心到 $$Q$$ 的中心的向量，即得 $$Q'+\vec a'=Q$$.

**Step 2.** 在同一个立方体 $$Q$$ 内比较 $$U=A\cap Q$$ 与 $$V=(B\cap Q')+\vec a'$$. 由平移不变性，$$mU$$ 和 $$mV$$ 都大于 $$\frac23mQ$$，而 $$U\cup V\subseteq Q$$，故

$$
m\big(A\cap(B+\vec a')\big)\ge m(U\cap V)
=mU+mV-m(U\cup V)>\tfrac13mQ>0 .
$$



**Step 3.** $$A-B$$ 有内点. 记 $$D:=(B+\vec{a}')\cap A$$，则 $$mD>0$$. 由 Steinhaus 定理 2，$$D-D$$ 以 $$0$$ 为内点；而

$$
D-D=\big(A\cap(B+\vec{a}')\big)-\big(A\cap(B+\vec{a}')\big)
\subseteq A-(B+\vec{a}')=(A-B)-\vec{a}' ,
$$

故 $$(A-B)-\vec{a}'$$ 包含 $$0$$ 的邻域，即 $$A-B$$ 以 $$\vec{a}'$$ 为内点. $$\square$$

<div class="theorem">

**定理 2.6（Brunn–Minkowski 不等式）**

设 $$A,B\subseteq\mathbb{R}^n$$ 是正测集，则

$$
\big(m^*(A+B)\big)^{\frac1n}\ge(mA)^{\frac1n}+(mB)^{\frac1n}.
$$

</div>

这里用外测度，是因为并未假定 $$A+B$$ 可测. 下面所说的**方体**是边平行于坐标轴的有界长方体，即有限个有界区间的直积，各边长度可以不同. 切分后允许端点开闭不同，边界的测度为零.

<div class="lemma">

**引理 2.6（方体族的超平面分拆）**

设 $$A=\bigcup_{i=1}^N Q_i$$ 是 $$N\ge2$$ 个非退化方体之并，诸 $$Q_i$$ 的内部两两不交. 则存在坐标轴方向 $$k$$ 与实数 $$t$$，使得

$$
A_+:=A\cap\{x_k>t\},\qquad A_-:=A\cap\{x_k<t\}
$$

都能表示为至多 $$N-1$$ 个内部不交的非退化方体之并，且均非空（从而测度为正）.

</div>

**证明** 任取两个方体 $$Q_1,Q_2$$. 若它们在每个坐标轴上的投影都有公共内点，逐坐标选取这样的点，便得到 $$Q_1,Q_2$$ 的公共内点，矛盾. 因此在某个方向 $$k$$ 上，两投影区间的内部不交. 交换编号后，可取

$$
\sup_{x\in Q_1}x_k\le t\le\inf_{x\in Q_2}x_k .
$$

这样 $$Q_1$$ 在正侧没有贡献，$$Q_2$$ 在负侧没有贡献，且每侧至少包含其中一个方体的内部. 其余每个方体即使被切开，在每侧也至多贡献一个非退化方体. 故每侧至多有 $$N-1$$ 个方体，且内部仍两两不交. $$\square$$

<hr>

**证明**（定理 2.6 的证明） **Step 1.** $$A,B$$ 都是方体. 端点是否取到不影响各边的长度，故只写闭方体的情形. 设 $$A=\prod_i[a_i,b_i]$$，$$B=\prod_i[c_i,d_i]$$，记 $$L_i=(b_i-a_i)+(d_i-c_i)>0$$，$$\alpha_i=(b_i-a_i)/L_i\in(0,1)$$. 由算术与几何平均不等式，

$$
\Big(\prod_i\alpha_i\Big)^{\frac1n}+\Big(\prod_i(1-\alpha_i)\Big)^{\frac1n}
\le\frac{\sum_i\alpha_i}{n}+\frac{\sum_i(1-\alpha_i)}{n}=1,
$$

从而

$$
\big(\textstyle\prod_i L_i\big)^{\frac1n}
\ge\big(\prod_i(b_i-a_i)\big)^{\frac1n}+\big(\prod_i(d_i-c_i)\big)^{\frac1n},
$$

此即 $$m(A+B)^{\frac1n}\ge(mA)^{\frac1n}+(mB)^{\frac1n}$$（$$A+B=\prod_i[a_i+c_i,\ b_i+d_i]$$）.

**Step 2.** $$A,B$$ 都是有限个内部不交方体之并，对 $$M:=N_A+N_B$$ 作归纳（$$M\ge2$$）. 由 Step 1 知 $$M=2$$ 时成立.

设 $$M\ge3$$. 不妨 $$N_A\ge2$$（否则 $$N_B\ge2$$，而不等式关于 $$A,B$$ 对称，交换角色即可）. 由引理 2.6，取轴 $$k$$ 与 $$t$$，使

$$
A_+=A\cap\{x_k>t\},\quad A_-=A\cap\{x_k<t\}
$$

均为至多 $$N_A-1$$ 个内部不交非退化方体之并且均非空.

沿 $$x_k$$ 轴平移 $$B$$：$$B_s=B+s\vec{e}_k$$. 函数

$$
\rho(s):=\frac{m\big(B_s\cap\{x_k>t\}\big)}{mB}
$$

连续. 事实上，若某个方体在第 $$k$$ 轴上的投影端点为 $$u,v$$，则平移后落在正侧的长度为 $$\max\{0,v+s-\max\{u+s,t\}\}$$，是 $$s$$ 的连续函数. 乘以其余边长，再对各方体求和即可. 因 $$\rho$$ 从 $$0$$ 连续增至 $$1$$，可取 $$s^*$$ 使

$$
\rho(s^*)=\alpha:=\frac{mA_+}{mA}\in(0,1).
$$

记 $$B_+:=B_{s^*}\cap\{x_k>t\}$$，$$B_-:=B_{s^*}\cap\{x_k<t\}$$，则 $$B_\pm$$ 均非空、可测，各为至多 $$N_B$$ 个内部不交方体之并，且

$$
mB_+=\alpha\,mB,\qquad mB_-=(1-\alpha)\,mB .
$$

注意

$$
A_++B_+\subseteq\{x_k>2t\},\qquad
A_-+B_-\subseteq\{x_k<2t\},
$$

这两个和集不交，都是有限个方体之并，故可测. 记 $$S=(mA)^{1/n}+(mB)^{1/n}$$. 两侧各自的方体总数都不超过 $$(N_A-1)+N_B<M$$，可以应用归纳假设. 注意超平面截口是零测集，故 $$mA_-=(1-\alpha)mA$$. 于是

$$
\begin{aligned}
m(A_++B_+)&\ge\big((mA_+)^{1/n}+(mB_+)^{1/n}\big)^n=\alpha S^n,\\
m(A_-+B_-)&\ge\big((mA_-)^{1/n}+(mB_-)^{1/n}\big)^n=(1-\alpha)S^n .
\end{aligned}
$$

这正是将 $$B$$ 平移到两边体积比例与 $$A$$ 相同的用意. 两式相加，由平移不变性得 $$m(A+B)=m(A+B_{s^*})\ge S^n$$.

**Step 3.** $$A,B$$ 是非空紧集. 固定 $$\varepsilon>0$$，取直径小于 $$\varepsilon$$ 的闭立方体格网. 记与 $$A$$ 或 $$B$$ 相交的格胞分别组成的并为 $$U,V$$，二者都是有限个内部不交方体的并. 于是 $$A\subseteq U$$，$$B\subseteq V$$，且 $$U+V\subseteq(A+B)_{2\varepsilon}$$. 由 Step 2，

$$
\begin{aligned}
\big(m((A+B)_{2\varepsilon})\big)^{1/n}
&\ge\big(m(U+V)\big)^{1/n}\\
&\ge(mU)^{1/n}+(mV)^{1/n}\\
&\ge(mA)^{1/n}+(mB)^{1/n}.
\end{aligned}
$$

$$A+B$$ 是紧集 $$A\times B$$ 在连续映射 $$(x,y)\mapsto x+y$$ 下的像，故也是紧集. 令 $$\varepsilon\downarrow0$$，由紧集邻域的测度收敛性即得结论.

**Step 4.** $$A,B$$ 是一般正测集. 由紧集内正则性，以下可对非空紧集 $$K_A\subseteq A$$，$$K_B\subseteq B$$ 分别取上确界，允许上确界为 $$+\infty$$，于是

$$
\begin{aligned}
(mA)^{\frac1n}+(mB)^{\frac1n}
&=\Big(\sup_{\text{紧}K_A\subseteq A}mK_A\Big)^{\frac1n}
+\Big(\sup_{\text{紧}K_B\subseteq B}mK_B\Big)^{\frac1n}\\
&=\sup_{K_A,K_B}\Big((mK_A)^{\frac1n}+(mK_B)^{\frac1n}\Big)\\
&\overset{\text{Step 3}}{\le}\ \sup_{K_A,K_B}\big(m(K_A+K_B)\big)^{\frac1n}\\
&\le\ \sup_{\text{紧}K\subseteq A+B}(mK)^{\frac1n}
\ \le\ \big(m^*(A+B)\big)^{\frac1n},
\end{aligned}
$$

其中末步用 $$K_A+K_B\subseteq A+B$$ 与外测度的单调性. 综上定理得证. $$\square$$

## 2.6 不可测集（以 Vitali 集为例）

<div class="definition">

**定义 2.4（Vitali 集）**

称 $$A\subseteq\mathbb{R}$$ 是 **Vitali 集**（$$V$$ 集），若

1. $$\forall r\neq s\in\mathbb{Q}$$，$$(A+r)\cap(A+s)=\varnothing$$；
2. $$\mathbb{R}=A+\mathbb{Q}$$.

$$\mathbb{R}^n$$ 中的 Vitali 集 $$V$$ 定义为：

1. $$\forall\vec{r}\neq\vec{s}\in\mathbb{Q}^n$$，$$(V+\vec{r})\cap(V+\vec{s})=\varnothing$$；
2. $$\mathbb{R}^n=V+\mathbb{Q}^n$$.

</div>

由选择公理（从 $$\mathbb{R}/\mathbb{Q}$$ 的每个等价类中取一点），Vitali 集存在.

<div class="proposition">

**命题 2.12（Vitali 集的等价刻画）**

设 $$A\subseteq\mathbb{R}$$，记 $$[x]=x+\mathbb{Q}$$. 则 $$A$$ 是 Vitali 集，当且仅当对每个 $$x\in\mathbb{R}$$，$$A\cap[x]$$ 恰有一个元素.

</div>

**证明** 若 $$A$$ 是 Vitali 集，由覆盖性，每个 $$x$$ 可写成 $$a+q$$，其中 $$a\in A$$，$$q\in\mathbb{Q}$$，故 $$a\in A\cap[x]$$. 若 $$a,a'\in A\cap[x]$$，则 $$r=a-a'\in\mathbb{Q}$$ 且 $$a\in A\cap(A+r)$$. 由不交性得 $$r=0$$，即 $$a=a'$$.

反之，在每个等价类中恰取一个代表元就保证 $$\mathbb{R}=A+\mathbb{Q}$$. 若 $$a+r=a'+s$$，其中 $$a,a'\in A$$，$$r,s\in\mathbb{Q}$$，则 $$a-a'=s-r\in\mathbb{Q}$$. 由代表元的唯一性得 $$a=a'$$，从而 $$r=s$$，故不同有理平移两两不交. $$\square$$

<div class="proposition">

**命题 2.13（Vitali 集 $$L$$-不可测）**

Vitali 集是 $$L$$-不可测集.

</div>

**证明** 反设 Vitali 集 $$A$$ 可测.

**Case 1.** $$mA>0$$. 由 Steinhaus 定理 2（定理 2.4），$$A-A$$ 以 $$0$$ 为内点，故存在 $$r\in\mathbb{Q}\setminus\{0\}$$ 充分小使 $$A\cap(A+r)\neq\varnothing$$，与定义 (1) 矛盾.

**Case 2.** $$mA=0$$. 由 $$\mathbb{R}=A+\mathbb{Q}=\bigsqcup_{r\in\mathbb{Q}}(A+r)$$（不交性由 (1) 给出）与可数可加性、平移不变性：

$$
m\mathbb{R}=\sum_{r\in\mathbb{Q}}m(A+r)=\sum_{r\in\mathbb{Q}}mA=0,
$$

与 $$m\mathbb{R}=+\infty$$ 矛盾.

故 $$A$$ 不可测. $$\square$$

**注**（由 Hamel 基到 Vitali 集） 把 $$\mathbb{R}$$ 看作 $$\mathbb{Q}$$ 上的向量空间。若 $$H\subseteq\mathbb{R}$$ 在 $$\mathbb{Q}$$ 上线性无关，且 $$\operatorname{span}_{\mathbb{Q}}H=\mathbb{R}$$，称 $$H$$ 为 **Hamel 基**。这等价于每个实数都有唯一的有限支撑有理系数表示 $$x=\sum_{h\in H}q_h h$$，即只有有限个 $$q_h$$ 非零。

从 $$\{1\}$$ 出发，将含 $$1$$ 的线性无关集按包含关系排序。链的并仍线性无关，因为任意有限个元素都落在链的同一成员中。由 Zorn 引理存在极大元 $$H$$。若某个实数不在其张成空间中，加入它仍线性无关，与极大性矛盾。故 $$H$$ 是含 $$1$$ 的 Hamel 基。令

$$
A:=\operatorname{span}_{\mathbb{Q}}(H\setminus\{1\}).
$$

这是余维为 $$1$$ 的有理线性子空间。分解 $$\mathbb{R}=A\oplus\mathbb{Q}\cdot1$$ 表明 $$A$$ 恰好从每个模 $$\mathbb{Q}$$ 的等价类中选出一个代表，因此它是 Vitali 集。下面分别验证不交性与覆盖性。

- 若 $$r\neq s\in\mathbb{Q}$$ 且 $$(A+r)\cap(A+s)\neq\varnothing$$，则 $$a+r=a'+s$$，$$a,a'\in A$$，故 $$r-s=a'-a\in\operatorname{span}_\mathbb{Q}(H\setminus\{1\})$$；又 $$r-s=(r-s)\cdot 1$$，由基的唯一表示性得 $$r-s=0$$，矛盾.
- 任取 $$x=\sum q_ix_i\in\mathbb{R}$$（Hamel 表示），把含 $$1$$ 的项单独写出 $$x=a+q_0\cdot1$$，其中 $$a\in A$$，$$q_0\in\mathbb{Q}$$，故 $$\mathbb{R}=A+\mathbb{Q}$$.

<div class="proposition">

**命题 2.14（正测集必含不可测集）**

$$\forall$$ 正测集 $$E\subseteq\mathbb{R}^n$$，存在不可测集 $$A\subseteq E$$.

</div>

**证明** 取 $$\mathbb{R}^n$$ 中的 Vitali 集 $$V$$，即按 $$x\sim y\iff x-y\in\mathbb{Q}^n$$ 划分等价类，每一类取一个代表。由于各有理平移 $$V+r$$ 两两不交且覆盖全空间，外测度的可数次可加性给出

$$
E=\bigsqcup_{r\in\mathbb{Q}^n}\big((V+r)\cap E\big),\qquad
0<m^*E\le\sum_{r\in\mathbb{Q}^n}m^*((V+r)\cap E).
$$

故某个 $$A=(V+r)\cap E$$ 满足 $$m^*A>0$$。若 $$A$$ 可测，则由 Steinhaus 定理，$$A-A$$ 包含原点的某个邻域，因此含有非零向量 $$q\in\mathbb{Q}^n$$。写成 $$q=a-b$$，其中 $$a,b\in A$$，则 $$a-r$$ 和 $$b-r$$ 是 $$V$$ 中两个不同的代表，但它们的差属于 $$\mathbb{Q}^n$$，矛盾。故 $$A$$ 不可测。 $$\square$$
