<!-- lesson: 第一次课 -->
<!-- layout: cover -->
# 一个整体总量怎样从有限近似中产生
> 定积分第一课

高等数学（上） · T08

---
<!-- layout: agenda -->
# 本次课的两条主线

1. 从有限近似建立定积分
2. 从有限和解释定积分的性质

---
<!-- section: 从有限近似建立定积分 -->

---
# 局部贡献怎样成为整体

面对不断变化的对象，先把它切成许多小块：

$$
\text{整体总量}
\approx
\sum\text{局部贡献}.
$$

真正需要回答的是：

$$
\boxed{
\text{怎样让有限近似最终确定一个精确总量？}
}
$$

---
# 割圆中的上下估计

$$
A_{\text{内}}
\leq
A_{\text{圆}}
\leq
A_{\text{外}}.
$$

- 内接多边形给出下估计，外切多边形给出上估计。
- 上下估计之间的缝隙趋于零，圆面积才被唯一确定。
- [打开“从割圆到定积分” Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral)

<!-- footer -->
这里先观察用有限对象夹住未知总量的思想。

---
# 四分之一圆改写为曲边梯形

单位圆第一象限的边界为

$$
y=\sqrt{1-x^2},
\qquad
0\leq x\leq1.
$$

- 圆的四分之一面积也可以看成曲线下方的面积。
- 接下来沿 $x$ 轴分割，用窄矩形估计每一小块。

<!-- footer -->
同一个面积换一种切法，得到能够推广到一般函数的模型。

---
<!-- layout: agenda -->
# 定积分的四个动作

1. 分割
2. 局部近似
3. 求和
4. 加细

---
# 一种方便的分割与取点

把 $[0,1]$ 等分成 $n$ 段，并取每段右端点：

$$
x_i=\frac in,
\qquad
\Delta x=\frac1n,
\qquad
\xi_i=x_i.
$$

第 $i$ 个窄条先用矩形估计：

$$
\Delta A_i\approx f(\xi_i)\Delta x.
$$

---
# 有限估计的极限

矩形面积相加得到

$$
S_n
=\sum_{i=1}^n
f\!\left(\frac in\right)\frac1n.
$$

让所有小块同时变细：

$$
\boxed{
A
=\lim_{n\to\infty}
\sum_{i=1}^n
f\!\left(\frac in\right)\frac1n
}.
$$

<!-- footer -->
这里仍然固定了等分和右端点。

---
<!-- layout: columns -->
# 从固定选择到任分任取

<!-- column -->
## 方便的起点
**固定方案**

- 等分区间
- 取右端点
- 用 $n\to\infty$ 加细

<!-- column -->
## 正式的定义
**解除限制**

- 任意划分
- 任意代表点
- 用最宽小段控制加细

<!-- footer -->
定义需要保证人为选择改变以后，仍走向同一个结果。

---
# 任分任取

允许任意划分区间：

$$
P:\quad
a=x_0<x_1<\cdots<x_n=b,
\qquad
\Delta x_i=x_i-x_{i-1}.
$$

在每个小区间内任取代表点：

$$
\xi_i\in[x_{i-1},x_i],
\qquad
S(P,\xi)=\sum_{i=1}^nf(\xi_i)\Delta x_i.
$$

<!-- footer -->
[打开 Demo，分别改变分割与代表点](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=riemann)

---
# 分割的模

记分割中最宽的小区间为

$$
\boxed{
\lambda(P)
=\max_{1\leq i\leq n}\Delta x_i
}.
$$

- 只写 $n\to\infty$，仍可能保留一段很宽的小区间。
- 代表点只需留在各自的小区间内，不趋向同一个固定点。

$$
\text{真正的极限过程是}\qquad \lambda(P)\to0.
$$

---
# 上下估计夹住任意积分和

在第 $i$ 个小区间上记最低高度为 $m_i$，最高高度为 $M_i$，则

$$
\boxed{
\sum_{i=1}^n m_i\Delta x_i
\leq
\sum_{i=1}^n f(\xi_i)\Delta x_i
\leq
\sum_{i=1}^n M_i\Delta x_i
}.
$$

<!-- footer -->
连续函数上、下估计的缝隙随分割加细而消失。本节只使用这个夹逼直观。

---
# 定积分的定义

若 $a<b$，且当 $\lambda(P)\to0$ 时，任意划分、任意代表点给出的积分和都趋于同一个常数，则

$$
\boxed{
\int_a^bf(x)\,dx
=
\lim_{\lambda(P)\to0}
\sum_{i=1}^nf(\xi_i)\Delta x_i
}.
$$

<!-- footer -->
这里还要求 $f$ 在 $[a,b]$ 上有界。本节直接接受：连续函数在闭区间上可积。

---
# 定积分的心智模型

$$
\boxed{
\text{定积分}
=
\text{越来越细的局部贡献之和的极限}
}
$$

$$
\int_a^bf(x)\,dx
=
\lim_{\lambda(P)\to0}
\sum
\underbrace{f(\xi_i)}_{\text{局部强度}}
\underbrace{\Delta x_i}_{\text{小块尺度}}.
$$

<!-- footer -->
课堂上简称“极限和”，它是理解定积分的心智模型。

---
<!-- layout: columns -->
# 变密度细杆是同一模型的翻译

$$
\Delta m_i\approx\rho(\xi_i)\Delta x_i,
\qquad
m=\int_a^b\rho(x)\,dx.
$$

<!-- column -->
## 在哪里累加
**积分区域**

细杆所在的区间 $[a,b]$。

<!-- column -->
## 每单位贡献多少
**被积函数**

位置 $x$ 处的连续非负线密度 $\rho(x)$。

<!-- column -->
## 怎样衡量小块
**小块尺度**

小段长度 $dx$。

<!-- footer -->
曲边梯形把局部强度读成高度，细杆把它读成密度。

---
<!-- layout: columns -->
# 定积分与不定积分

<!-- column -->
## 不定积分
**一族函数**

$$
\int f(x)\,dx=F(x)+C.
$$

它回答：哪些函数求导得到 $f$？

<!-- column -->
## 定积分
**一个确定的数**

$$
\int_a^bf(x)\,dx.
$$

它回答：区间上的局部贡献累积成多少？

<!-- footer -->
微积分基本公式将在下一课连接这两个对象。

---
<!-- section: 定义怎样落到题目 -->

---
# 按定义计算定积分

1. 选择方便的划分
2. 选择方便的代表点
3. 写出并化简积分和
4. 让分割加细并取极限

<!-- footer -->
定义要求任分任取，计算时可以主动选择最方便的方案。

---
# 教材第 165 页例 1

利用定义计算

$$
\int_0^1x^2\,dx.
$$

板书起点：

$$
\Delta x_i=\frac1n,
\qquad
\xi_i=\frac in,
\qquad
S_n=\frac1{n^3}\sum_{i=1}^ni^2.
$$

---
# 教材第 166 页例 2

用定积分表示极限

$$
\lim_{n\to\infty}
\frac1{n^2}
\left(
\sqrt n+\sqrt{2n}+\cdots+\sqrt{n^2}
\right).
$$

先把第 $i$ 项整理成

$$
\frac1n\sqrt{\frac in}.
$$

<!-- footer -->
辨认小块尺度、局部强度和积分区间。

---
# 定积分记录有向面积

在 $a<b$ 时，

$$
\boxed{
\int_a^bf(x)\,dx
=
A_{x\text{ 轴上方}}
-
A_{x\text{ 轴下方}}
}.
$$

- $x$ 轴上方的小块贡献为正。
- $x$ 轴下方的小块贡献为负。
- 定积分是有向面积的代数和。

---
# 教材第 168 页习题 5-1 第 4 题（4）

利用定积分的几何意义计算

$$
\int_{-\pi}^{\pi}\sin x\,dx.
$$

<!-- footer -->
图形关于原点对称，两侧普通面积相等，局部贡献的符号相反。

---
# 课堂检查：教材第 166 页例 3

将和式极限

$$
\lim_{n\to\infty}
\frac1n
\left(
\sin\frac\pi n
+\sin\frac{2\pi}n
+\cdots
+\sin\frac{n\pi}n
\right)
$$

表示成定积分。

---
# 机动检查：教材第 166 页例 4

利用定积分的几何意义计算

$$
\int_0^1\sqrt{2x-x^2}\,dx.
$$

---
# 机动检查：教材第 167 页例 5

计算

$$
\int_0^4f(x)\,dx,
\qquad
f(x)=
\begin{cases}
x,&0\leq x<2,\\
4-x,&2\leq x\leq4.
\end{cases}
$$

---
# 从定义进入性质

$$
S(P,\xi;f)
=
\sum_{i=1}^nf(\xi_i)\Delta x_i.
$$

有限和已经具有三类熟悉的结构：

- 局部贡献可以进行数乘与相加。
- 区间可以从某一点拆成两段。
- 每一项的大小关系可以传给总和。

---
<!-- section: 定积分的性质：有限和的规律怎样穿过极限 -->

---
<!-- layout: agenda -->
# 三种证明原型与连续性

1. 代数结构
2. 区间结构
3. 次序结构
4. 连续性结构

---
# 线性性质

若 $f,g$ 在 $[a,b]$ 上可积，则

$$
\boxed{
\int_a^b[\alpha f(x)+\beta g(x)]\,dx
=
\alpha\int_a^bf(x)\,dx
+
\beta\int_a^bg(x)\,dx
}.
$$

证明起点：

$$
S(P,\xi;\alpha f+\beta g)
=
\alpha S(P,\xi;f)+\beta S(P,\xi;g).
$$

---
# 常数函数的积分

对任何分割，

$$
\sum_{i=1}^n1\cdot\Delta x_i
=
\sum_{i=1}^n\Delta x_i
=b-a.
$$

因此

$$
\boxed{
\int_a^b1\,dx=b-a,
\qquad
\int_a^bc\,dx=c(b-a)
}.
$$

---
# 区间可加性

若 $f$ 在 $[a,b]$ 上可积，且 $a<c<b$，则

$$
\boxed{
\int_a^bf(x)\,dx
=
\int_a^cf(x)\,dx
+
\int_c^bf(x)\,dx
}.
$$

证明起点：把包含 $c$ 的划分分成左右两组，积分和严格满足

$$
S_{[a,b]}
=
S_{[a,c]}+S_{[c,b]}.
$$

---
# 积分限的方向

补充规定

$$
\boxed{
\int_a^af(x)\,dx=0,
\qquad
\int_a^bf(x)\,dx=-\int_b^af(x)\,dx
}.
$$

有了方向以后，对任意 $a,b,c$ 都可以统一写成

$$
\int_a^bf(x)\,dx
=
\int_a^cf(x)\,dx
+
\int_c^bf(x)\,dx.
$$

<!-- footer -->
这里要求 $f$ 在包含 $a,b,c$ 的相应区间上可积。

---
# 非负性

若 $a<b$，$f$ 在 $[a,b]$ 上可积，且 $f(x)\geq0$，则

$$
\boxed{
\int_a^bf(x)\,dx\geq0
}.
$$

证明只需沿着有限和逐步传递：

$$
f(\xi_i)\geq0,
\quad
\Delta x_i>0
\quad\Longrightarrow\quad
S(P,\xi;f)\geq0
\quad\Longrightarrow\quad
\int_a^bf(x)\,dx\geq0.
$$

---
# 非负性推出一组估值关系

以下假定 $a<b$，并且所涉及的积分都存在。

$$
f\leq g
\quad\Longrightarrow\quad
\int_a^bf\,dx\leq\int_a^bg\,dx.
$$

$$
\left|\int_a^bf(x)\,dx\right|
\leq
\int_a^b|f(x)|\,dx.
$$

$$
m\leq f(x)\leq M
\quad\Longrightarrow\quad
m(b-a)
\leq
\int_a^bf(x)\,dx
\leq
M(b-a).
$$

---
# 教材第 170 页例 1

当 $x\in[0,1/2]$ 时，

$$
e^{-1/4}\leq e^{-x^2}\leq1.
$$

因此

$$
\boxed{
\frac12e^{-1/4}
\leq
\int_0^{1/2}e^{-x^2}\,dx
\leq
\frac12
}.
$$

<!-- footer -->
不先求原函数，也可以控制整个区间上的累积量。

---
<!-- section: 连续性、严格性与平均值 -->

---
# 一个点为正还不够

单个点没有宽度，不能形成可见的累积贡献。

若 $f$ 连续且 $f(x_0)>0$，则存在一段真正的区间 $[u,v]$ 和常数 $c>0$，使

$$
f(x)\geq c,
\qquad
x\in[u,v].
$$

于是

$$
\int_u^vf(x)\,dx
\geq c(v-u)>0.
$$

---
# 教材第 171 页习题 5-2 第 4 题（1）

设 $a<b$，函数 $f$ 在 $[a,b]$ 上连续，且

$$
f(x)\geq0,
\qquad
\int_a^bf(x)\,dx=0.
$$

证明

$$
f(x)\equiv0.
$$

<!-- footer -->
反设某一点为正，再用连续性把单点扩散成正长度区间。

---
# 机动例题：教材第 171 页习题 5-2 第 3 题（1）

证明

$$
\frac12
<
\int_{\pi/4}^{\pi/2}
\frac{\sin x}{x}\,dx
<
\frac{\sqrt2}{2}.
$$

<!-- footer -->
先控制被积函数的上下界，再说明为什么不等号可以升级为严格不等号。

---
# 积分中值定理

若 $a<b$，且 $f$ 在 $[a,b]$ 上连续，则存在 $\xi\in[a,b]$，使

$$
\boxed{
\int_a^bf(x)\,dx
=
f(\xi)(b-a)
}.
$$

因此

$$
\overline f
=
\frac1{b-a}\int_a^bf(x)\,dx
$$

可以理解为区间上的平均高度。

---
# 积分中值定理的证明链

设 $m,M$ 是 $f$ 在 $[a,b]$ 上的最小值与最大值：

$$
m
\leq
\frac1{b-a}\int_a^bf(x)\,dx
\leq
M.
$$

连续函数取得 $m$ 与 $M$ 之间的每个值，因此存在 $\xi\in[a,b]$，使

$$
f(\xi)
=
\frac1{b-a}\int_a^bf(x)\,dx.
$$

---
# 教材第 171 页习题 5-2 第 5 题

设 $f$ 在 $[0,1]$ 上可微，且

$$
f(1)
=
2\int_0^{1/2}xf(x)\,dx.
$$

证明存在 $\xi\in(0,1)$，使

$$
f(\xi)+\xi f'(\xi)=0.
$$

<!-- footer -->
先用积分中值定理制造两个相等的 $xf(x)$，再对 $xf(x)$ 使用罗尔定理。

---
# 从极限和到微积分基本公式

本节得到的链条是

$$
\boxed{
\text{有限和的结构}
\longrightarrow
\text{定积分的性质}
\longrightarrow
\text{严格估值与中值结论}
}.
$$

下一次课要回答：

$$
\text{能否利用原函数，避免每次都从积分和重新计算？}
$$
