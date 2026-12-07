# T08｜定积分及其应用

本页按授课顺序整理定积分的定义、心智模型、基本性质、证明线索与代表性题目，供课后复习和独立核对。第一课的核心不是先记一张性质表，而是理解两件事：定积分怎样由局部贡献的极限和产生，有限和的结构又怎样传递给定积分。

## 第一次课：从局部贡献的极限和到定积分

### 从有限近似到定积分

面对一个不断变化的对象，可以先把它切成许多小块，用简单对象估计每一块，再把局部贡献相加。这个过程包含四个动作：

1. 分割；
2. 局部近似；
3. 求和；
4. 加细。

割圆法先给出一个直观序幕。对同一个圆同时作内接正多边形和外切正多边形，有

$$
A_{\text{内}}
\leq
A_{\text{圆}}
\leq
A_{\text{外}}.
$$

增加边数以后，真正起决定作用的不是“多边形已经很像圆”，而是上下估计之间的缝隙趋于零。这与三明治定理具有相同的夹逼结构。下面保留同一个四分之一圆，把多边形换成更容易推广的窄条模型。

例如，单位圆第一象限的边界为

$$
f(x)=\sqrt{1-x^2},
\qquad
0\leq x\leq1.
$$

把 $[0,1]$ 等分成 $n$ 段，取每段右端点

$$
x_i=\frac in,
\qquad
\Delta x=\frac1n,
\qquad
\xi_i=x_i,
$$

第 $i$ 个窄条的面积可以先用矩形近似为

$$
\Delta A_i\approx f(\xi_i)\Delta x.
$$

把矩形相加并让分割不断加细，得到

$$
A
=
\lim_{n\to\infty}
\sum_{i=1}^n
f\!\left(\frac in\right)\frac1n.
$$

这已经具有定积分的基本结构，但它仍然固定了等分和右端点。正式定义需要解除这些人为选择。

### 任意划分、任意代表点与分割的模

设 $a<b$。在 $[a,b]$ 上任意作划分

$$
P:\quad
a=x_0<x_1<\cdots<x_n=b,
\qquad
\Delta x_i=x_i-x_{i-1},
$$

并在每个小区间内任取一点

$$
\xi_i\in[x_{i-1},x_i].
$$

相应的积分和为

$$
S(P,\xi;f)
=
\sum_{i=1}^nf(\xi_i)\Delta x_i.
$$

用

$$
\boxed{
\lambda(P)
=
\max_{1\leq i\leq n}\Delta x_i
}
$$

表示分割中最宽的小区间。真正的加细过程是

$$
\lambda(P)\to0.
$$

这里有两个容易混淆的地方：

- 不能只要求 $n\to\infty$。小区间数量增加时，仍可能保留一段很宽的区间。
- 也不是让所有 $\xi_i$ 趋向同一个固定点。代表点只需始终留在各自的小区间内。

可以使用[从割圆到定积分 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral)比较不同分割与不同代表点给出的有限估计。

### 达布上下和的夹逼直观

若 $f$ 连续，在第 $i$ 个小区间上记其最小值与最大值为 $m_i,M_i$。任取代表点都有

$$
m_i
\leq
f(\xi_i)
\leq
M_i.
$$

乘以 $\Delta x_i>0$ 并求和：

$$
\sum_{i=1}^nm_i\Delta x_i
\leq
\sum_{i=1}^nf(\xi_i)\Delta x_i
\leq
\sum_{i=1}^nM_i\Delta x_i.
$$

左右两端分别是达布下和与达布上和。当所有小区间同时变细时，连续函数在每一段内的变化也变小，上下估计的总缝隙趋于零。夹在中间的任意积分和只能趋向同一个结果。本课程直接使用结论：连续函数在闭区间上可积，不展开完整的达布可积理论。

### 定积分的正式定义

设 $a<b$，函数 $f$ 在闭区间 $[a,b]$ 上有界。若当 $\lambda(P)\to0$ 时，不论怎样划分、怎样选取代表点，积分和

$$
\sum_{i=1}^nf(\xi_i)\Delta x_i
$$

都趋于同一个常数 $I$，就称 $f$ 在 $[a,b]$ 上可积，并定义

$$
\boxed{
\int_a^bf(x)\,dx
=
\lim_{\lambda(P)\to0}
\sum_{i=1}^nf(\xi_i)\Delta x_i
}.
$$

$f(x)$ 是被积函数，$[a,b]$ 是积分区间，$x$ 是积分变量，定积分是一个确定的数。

### 心智模型：局部贡献之和的极限

可以把定义压缩成

$$
\boxed{
\text{定积分}
=
\text{越来越细的局部贡献之和的极限}
}.
$$

对一维定积分，

$$
\int_a^bf(x)\,dx
=
\lim_{\lambda(P)\to0}
\sum
\underbrace{f(\xi_i)}_{\text{局部强度}}
\underbrace{\Delta x_i}_{\text{小块尺度}}.
$$

这句话在课堂上简称“极限和”，但它是理解定积分的心智模型，不是另一个标准数学术语。

### 变密度细杆中的对象对应

设一根细杆占据区间 $[a,b]$，其连续非负线密度为 $\rho(x)$。第 $i$ 小段的质量近似为

$$
\Delta m_i
\approx
\rho(\xi_i)\Delta x_i.
$$

全部质量为

$$
m
=
\lim_{\lambda(P)\to0}
\sum_{i=1}^n\rho(\xi_i)\Delta x_i
=
\int_a^b\rho(x)\,dx.
$$

三个对象承担不同任务：

- 区间 $[a,b]$ 决定在哪里累加；
- 密度 $\rho(x)$ 表示每单位长度贡献多少；
- $dx$ 表示小块怎样度量。

曲边梯形把局部强度读成高度，细杆把局部强度读成密度。两者使用同一个极限和结构。

### 定积分与不定积分

$$
\int f(x)\,dx=F(x)+C
$$

表示一族原函数，回答“哪些函数求导得到 $f$”。

$$
\int_a^bf(x)\,dx
$$

表示区间上局部贡献累积后的一个确定数。微积分基本公式将在后续课程中连接这两个对象。

## 定义的三种落地方式

### 按定义计算定积分

标准步骤是：

1. 选择方便的划分，通常先等分区间；
2. 选择方便的代表点，例如右端点；
3. 写出并化简积分和；
4. 让分割加细并取极限。

定义要求所有合法选择都趋向同一个结果，因此计算时可以主动选择最方便的方案。

#### 教材第 165 页例 1

利用定义计算

$$
\int_0^1x^2\,dx.
$$

把 $[0,1]$ 等分成 $n$ 段，并取右端点：

$$
\Delta x_i=\frac1n,
\qquad
\xi_i=\frac in.
$$

积分和为

$$
\begin{aligned}
S_n
&=\sum_{i=1}^n
\left(\frac in\right)^2\frac1n\\
&=\frac1{n^3}\sum_{i=1}^ni^2\\
&=\frac{n(n+1)(2n+1)}{6n^3}.
\end{aligned}
$$

因此

$$
\boxed{
\int_0^1x^2\,dx
=
\lim_{n\to\infty}
\frac{n(n+1)(2n+1)}{6n^3}
=
\frac13
}.
$$

### 从规则和式识别定积分

#### 教材第 166 页例 2

用定积分表示极限

$$
\lim_{n\to\infty}
\frac1{n^2}
\left(
\sqrt n+\sqrt{2n}+\cdots+\sqrt{n^2}
\right).
$$

第 $i$ 项可以改写为

$$
\frac{\sqrt{in}}{n^2}
=
\frac1n\sqrt{\frac in}.
$$

所以原极限为

$$
\boxed{
\lim_{n\to\infty}
\frac1n\sum_{i=1}^n\sqrt{\frac in}
=
\int_0^1\sqrt{x}\,dx
}.
$$

$1/n$ 是小块尺度，$\sqrt{i/n}$ 是局部强度，$i/n$ 扫过区间 $[0,1]$。

教材第 166 页例 3 同理：

$$
\lim_{n\to\infty}
\frac1n\sum_{i=1}^n
\sin\left(\pi\frac in\right)
=
\int_0^1\sin(\pi x)\,dx.
$$

### 从图形读取有向面积

当 $f(x)\geq0$ 时，定积分等于图像与 $x$ 轴之间的普通面积；当 $f(x)\leq0$ 时，定积分等于相应普通面积的相反数。一般地，

$$
\boxed{
\int_a^bf(x)\,dx
=
A_{x\text{ 轴上方}}
-
A_{x\text{ 轴下方}}
}.
$$

这是有向面积的代数和，不是所有普通面积的总和。

#### 教材第 168 页习题 5-1 第 4 题（4）

计算

$$
\int_{-\pi}^{\pi}\sin x\,dx.
$$

在 $[-\pi,0]$ 上，$\sin x\leq0$；在 $[0,\pi]$ 上，$\sin x\geq0$。两部分图形关于原点对称，普通面积相等而符号相反，因此

$$
\boxed{
\int_{-\pi}^{\pi}\sin x\,dx=0
}.
$$

这不表示图形没有普通面积，只表示有向面积相互抵消。

#### 选做：教材第 166—167 页例 4、例 5

- **例 4**：计算 $\int_0^1\sqrt{2x-x^2}\,dx$。由 $(x-1)^2+y^2=1$ 可知，它表示半径为 $1$ 的四分之一圆面积，结果为 $\pi/4$。
- **例 5**：设

  $$
  f(x)=
  \begin{cases}
  x,&0\leq x<2,\\
  4-x,&2\leq x\leq4,
  \end{cases}
  $$

  计算 $\int_0^4f(x)\,dx$。分段直线图形组成底为 $4$、高为 $2$ 的三角形，因此积分值为 $4$。

## 定积分性质的三种证明原型

有限积分和中已经存在三种结构：

| 有限和中的结构 | 定积分中的结论 |
| --- | --- |
| 数乘与相加 | 线性性质 |
| 从某一点分组 | 区间可加性 |
| 每一项非负 | 定积分非负 |

证明的共同思路是先在同一个分割上写出有限和的等式或不等式，再让 $\lambda(P)\to0$。

### 线性性质

若 $f,g$ 在 $[a,b]$ 上可积，$\alpha,\beta$ 是常数，则

$$
\boxed{
\int_a^b[\alpha f(x)+\beta g(x)]\,dx
=
\alpha\int_a^bf(x)\,dx
+
\beta\int_a^bg(x)\,dx
}.
$$

对同一个分割和同一组代表点，

$$
\begin{aligned}
S(P,\xi;\alpha f+\beta g)
&=
\sum_{i=1}^n
[\alpha f(\xi_i)+\beta g(\xi_i)]\Delta x_i\\
&=
\alpha S(P,\xi;f)
+
\beta S(P,\xi;g).
\end{aligned}
$$

两端在 $\lambda(P)\to0$ 时取极限，即得结论。

对常数函数，任意分割都满足

$$
\sum_{i=1}^n1\cdot\Delta x_i
=
\sum_{i=1}^n\Delta x_i
=b-a,
$$

所以

$$
\boxed{
\int_a^b1\,dx=b-a,
\qquad
\int_a^bc\,dx=c(b-a)
}.
$$

### 区间可加性

若 $a<c<b$，且 $f$ 在 $[a,b]$ 上可积，则

$$
\boxed{
\int_a^bf(x)\,dx
=
\int_a^cf(x)\,dx
+
\int_c^bf(x)\,dx
}.
$$

分别在 $[a,c]$ 与 $[c,b]$ 上任意作划分，把两组分点合并成 $[a,b]$ 上一个包含 $c$ 的划分。有限积分和严格满足

$$
S_{[a,b]}(P,\xi;f)
=
S_{[a,c]}(P_1,\xi;f)
+
S_{[c,b]}(P_2,\xi;f).
$$

左右两组划分任意，合并后得到的正是包含 $c$ 的划分；共同极限当然也适用于这一类划分。让左右两组小区间的最大宽度同时趋于零，便得到区间可加性。

### 积分限的方向

原始黎曼定义先处理 $a<b$。为了统一积分区间的方向，补充规定

$$
\boxed{
\int_a^af(x)\,dx=0,
\qquad
\int_a^bf(x)\,dx=-\int_b^af(x)\,dx
}.
$$

于是，只要相关区间上的积分存在，对任意 $a,b,c$ 都可以统一写成

$$
\int_a^bf(x)\,dx
=
\int_a^cf(x)\,dx
+
\int_c^bf(x)\,dx.
$$

### 非负性

若 $a<b$，$f$ 在 $[a,b]$ 上可积，且 $f(x)\geq0$，则

$$
\boxed{
\int_a^bf(x)\,dx\geq0
}.
$$

对任意分割和代表点，

$$
f(\xi_i)\geq0,
\qquad
\Delta x_i>0,
$$

因此每一个积分和都满足

$$
S(P,\xi;f)
=
\sum_{i=1}^nf(\xi_i)\Delta x_i
\geq0.
$$

非负过程的极限仍非负，结论成立。

## 从非负性推出估值关系

以下均假定 $a<b$，并假定所出现的函数与积分存在。

### 保序性

若 $f(x)\leq g(x)$，则 $g(x)-f(x)\geq0$。由非负性和线性性质，

$$
0
\leq
\int_a^b[g(x)-f(x)]\,dx
=
\int_a^bg(x)\,dx
-
\int_a^bf(x)\,dx.
$$

所以

$$
\boxed{
f(x)\leq g(x)
\quad\Longrightarrow\quad
\int_a^bf(x)\,dx
\leq
\int_a^bg(x)\,dx
}.
$$

### 绝对值估计

由

$$
-|f(x)|\leq f(x)\leq|f(x)|
$$

和保序性，得到

$$
-\int_a^b|f(x)|\,dx
\leq
\int_a^bf(x)\,dx
\leq
\int_a^b|f(x)|\,dx.
$$

因此

$$
\boxed{
\left|\int_a^bf(x)\,dx\right|
\leq
\int_a^b|f(x)|\,dx
}.
$$

左侧允许正负局部贡献相互抵消；右侧先把局部贡献都变成非负再累积，因此不会更小。

### 上下界估计

若

$$
m\leq f(x)\leq M,
$$

则由保序性与常数函数的积分，

$$
\boxed{
m(b-a)
\leq
\int_a^bf(x)\,dx
\leq
M(b-a)
}.
$$

#### 教材第 170 页例 1

当 $x\in[0,1/2]$ 时，

$$
e^{-1/4}\leq e^{-x^2}\leq1.
$$

乘以区间长度 $1/2$，得到

$$
\boxed{
\frac12e^{-1/4}
\leq
\int_0^{1/2}e^{-x^2}\,dx
\leq
\frac12
}.
$$

这里不需要先找到 $e^{-x^2}$ 的原函数。

## 连续性怎样把非严格结论升级

### 单个正值为什么不够

单个点没有宽度，对积分没有可见的累积贡献。若要从“某一点为正”推出积分严格大于零，还需要连续性把这个正值扩散到一段正长度区间。

#### 教材第 171 页习题 5-2 第 4 题（1）

设 $a<b$，函数 $f$ 在 $[a,b]$ 上连续，$f(x)\geq0$，并且

$$
\int_a^bf(x)\,dx=0.
$$

证明 $f(x)\equiv0$。

反设存在 $x_0\in[a,b]$，使 $f(x_0)>0$。由连续性，存在区间

$$
[u,v]\subseteq[a,b],
\qquad
u<v,
$$

以及常数 $c>0$，使得

$$
f(x)\geq c,
\qquad
x\in[u,v].
$$

于是

$$
\int_u^vf(x)\,dx
\geq
c(v-u)
>0.
$$

其余区间上的积分非负，再用区间可加性，得到 $\int_a^bf(x)\,dx>0$，与已知矛盾。因此 $f\equiv0$。

直接得到两个常用推论：

- 若连续函数 $f\geq0$ 且 $f\not\equiv0$，则 $\int_a^bf(x)\,dx>0$。
- 若连续函数 $f\leq g$，且两者定积分相等，则 $f\equiv g$。

#### 选做：教材第 171 页习题 5-2 第 3 题（1）

证明

$$
\frac12
<
\int_{\pi/4}^{\pi/2}\frac{\sin x}{x}\,dx
<
\frac{\sqrt2}{2}.
$$

令 $h(x)=\sin x/x$。由

$$
h'(x)
=
\frac{x\cos x-\sin x}{x^2}
$$

令

$$
q(x)=\sin x-x\cos x.
$$

由于 $q(0)=0$，且当 $x>0$ 时

$$
q'(x)=x\sin x>0,
$$

所以 $q(x)>0$，即 $x\cos x-\sin x<0$。因此 $h'(x)<0$，$h$ 在 $[\pi/4,\pi/2]$ 上严格递减，从而

$$
\frac2\pi
\leq
\frac{\sin x}{x}
\leq
\frac{2\sqrt2}{\pi}.
$$

先用上下界估计得到非严格不等式，再利用连续性和差函数不恒为零，把两端升级为严格不等式。

## 积分中值定理

若 $a<b$，且 $f$ 在 $[a,b]$ 上连续，则至少存在一点 $\xi\in[a,b]$，使

$$
\boxed{
\int_a^bf(x)\,dx
=
f(\xi)(b-a)
}.
$$

因此

$$
\boxed{
\overline f
=
\frac1{b-a}\int_a^bf(x)\,dx
}
$$

可以理解为 $f$ 在 $[a,b]$ 上的平均值。

### 证明

设 $m,M$ 分别为 $f$ 在 $[a,b]$ 上的最小值与最大值。由上下界估计，

$$
m(b-a)
\leq
\int_a^bf(x)\,dx
\leq
M(b-a).
$$

除以 $b-a>0$：

$$
m
\leq
\frac1{b-a}\int_a^bf(x)\,dx
\leq
M.
$$

连续函数取得 $m$ 与 $M$ 之间的每一个值，所以存在 $\xi\in[a,b]$，使

$$
f(\xi)
=
\frac1{b-a}\int_a^bf(x)\,dx.
$$

整理即得定理。

### 教材第 171 页习题 5-2 第 5 题

设 $f$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且

$$
f(1)
=
2\int_0^{1/2}xf(x)\,dx.
$$

证明存在 $\xi\in(0,1)$，使

$$
f(\xi)+\xi f'(\xi)=0.
$$

目标式是

$$
[xf(x)]'
=
f(x)+xf'(x),
$$

因此令 $H(x)=xf(x)$。对连续函数 $xf(x)$ 在 $[0,1/2]$ 上使用积分中值定理，存在 $\eta\in[0,1/2]$，使

$$
\int_0^{1/2}xf(x)\,dx
=
\frac12\eta f(\eta).
$$

结合已知条件，

$$
f(1)=\eta f(\eta),
$$

即

$$
H(1)=H(\eta).
$$

对 $H$ 在 $[\eta,1]$ 上使用罗尔定理，存在 $\xi\in(\eta,1)\subset(0,1)$，使

$$
0
=
H'(\xi)
=
f(\xi)+\xi f'(\xi).
$$

这里两个中值定理承担不同任务：积分中值定理把区间上的极限和压缩成一个函数值，罗尔定理再把两个相等的函数值变成一个导数为零的点。

## 本课结论

本课的证明依赖可以整理为

$$
\boxed{
\text{有限和的结构}
\longrightarrow
\text{定积分的性质}
\longrightarrow
\text{严格估值与中值结论}
}.
$$

- 黎曼和的线性推出定积分的线性。
- 黎曼和的分组推出区间可加性。
- 逐项非负推出积分非负，再推出保序、绝对值估计与上下界估计。
- 连续性把单点正值扩散到正长度区间，并保证平均值真正被函数取到。

下一次课将回答：能否利用原函数，避免每次都从积分和的极限重新计算定积分？

## 第二次课：积分上限函数与微积分基本定理

本次课建立一条双向关系：连续函数经过定积分累积成一个新函数，对这个新函数求导又恢复原来的函数；反过来，只要找到一个原函数，就可以直接计算固定区间上的定积分。

### 积分上限函数

设 $f$ 在闭区间 $[a,b]$ 上连续。对每一个 $x\in[a,b]$，定义

$$
\boxed{
\Phi(x)
=
\int_a^xf(t)\,dt
}.
$$

$\Phi$ 称为 $f$ 的**积分上限函数**；这种积分表达也常被称为变上限积分。本课程后续统一使用教材术语“积分上限函数”。

三个符号承担不同任务：

- $a$ 是固定起点；
- $x$ 是移动终点，也是 $\Phi$ 的自变量；
- $t$ 是积分变量，只在积分号内部工作。

特别地，

$$
\Phi(a)
=
\int_a^af(t)\,dt
=0.
$$

当 $f\geq0$ 时，$\Phi(x)$ 可以读成从 $a$ 到 $x$ 的曲边梯形面积；一般情况下，它表示从 $a$ 到 $x$ 的有向累计量。

### 积分上限函数的导数

若 $f$ 在 $[a,b]$ 上连续，则对任意 $x\in(a,b)$，

$$
\boxed{
\Phi'(x)
=
\frac d{dx}\int_a^xf(t)\,dt
=
f(x)
}.
$$

在端点 $a,b$ 处，相应结论理解为右导数与左导数。

证明只需观察增量。由区间可加性，

$$
\frac{\Delta\Phi}{\Delta x}
=
\frac1{\Delta x}
\int_x^{x+\Delta x}f(t)\,dt.
$$

对端点为 $x$ 与 $x+\Delta x$ 的小区间使用积分中值定理，存在位于两端之间的 $\xi_{\Delta x}$，使

$$
\int_x^{x+\Delta x}f(t)\,dt
=
f(\xi_{\Delta x})\Delta x.
$$

因此

$$
\frac{\Delta\Phi}{\Delta x}
=
f(\xi_{\Delta x}).
$$

当 $\Delta x\to0$ 时，$\xi_{\Delta x}\to x$。由 $f$ 的连续性，

$$
\Phi'(x)
=
\lim_{\Delta x\to0}f(\xi_{\Delta x})
=
f(x).
$$

这个定理可以压缩为

$$
\boxed{
\text{局部强度 }f
\xrightarrow{\text{累计}}
\Phi
\xrightarrow{\text{求导}}
f
}.
$$

它还说明：每一个连续函数都存在原函数，积分上限函数就是其中一个。

可以打开[原函数族与积分上限函数 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=antiderivative-family)比较这两种观察方式：先把所有原函数看成 $F_0(x)+C$ 的竖直平移，再移动累计起点 $a$，观察条件 $\Phi_a(a)=0$ 如何从整族原函数中选出唯一一条。曲线在 $y$ 轴上的截距正是随 $a$ 改变的积分常数。

#### 教材第 172 页例 1

设

$$
F(x)
=
\int_0^x\ln(2+t)\,dt.
$$

直接在移动端点处读取被积函数：

$$
\boxed{
F'(x)=\ln(2+x)
}.
$$

### 积分号内外的变量

在

$$
\Phi(x)=\int_a^xf(t)\,dt
$$

中，$t$ 是积分变量，$dt$ 是相应的积分微元。积分完成后，$t$ 不再保留；把它连同微元一起改名，不会改变积分：

$$
\int_a^xf(t)\,dt
=
\int_a^xf(u)\,du.
$$

$x$ 则是积分上限函数的自变量，决定积分区间在哪里结束，积分完成后仍然保留。回看例 1：

- 求导前，$t$ 在 $[0,x]$ 内变化，$x$ 决定积分到哪里停止；
- 求导后，积分变量 $t$ 消失，被积函数在当前端点 $t=x$ 处取值。

因此，不能简单地把这个过程描述成“求导时把 $t$ 换成 $x$”。准确地说，是积分上限函数的导数等于被积函数在当前上限处的值。

有时会见到

$$
\int_0^xf(x)\,dx
$$

这样的写法。积分号内的 $x$ 与上限位置的 $x$ 实际承担不同角色，容易混淆；更清楚的写法是

$$
\int_0^xf(t)\,dt.
$$

补充地，若被积表达式本身还依赖外部变量 $x$，在相应的连续与可导条件下，

$$
\boxed{
\frac d{dx}\int_0^xq(x,t)\,dt
=
q(x,x)
+
\int_0^x\frac{\partial q}{\partial x}(x,t)\,dt
}.
$$

这个补充公式只用于辨认变量角色，本课程不要求证明。

### 积分上限是复合函数

设

$$
G(x)
=
\int_c^{g(x)}f(t)\,dt.
$$

先定义

$$
\Phi(u)=\int_c^uf(t)\,dt,
$$

则 $G(x)=\Phi(g(x))$。由 $\Phi'(u)=f(u)$ 和链式法则，

$$
\boxed{
G'(x)
=
f(g(x))g'(x)
}.
$$

这里 $t$ 是积分变量，$u$ 是积分上限函数的临时自变量，$x$ 是最终函数 $G$ 的自变量。

标准步骤是：

1. 确认积分变量；
2. 在移动端点 $g(x)$ 处读取被积函数；
3. 乘以内层函数的导数 $g'(x)$；
4. 检查被积函数的定义域与积分区间。

#### 教材第 172—173 页例 2

设 $b>0$，求

$$
\frac d{dx}
\int_b^{x^2}
\frac{\sin\sqrt t}{t}\,dt.
$$

在上限 $x^2$ 处读取被积函数，再乘 $(x^2)'$：

$$
\begin{aligned}
\frac d{dx}
\int_b^{x^2}
\frac{\sin\sqrt t}{t}\,dt
&=
\frac{\sin\sqrt{x^2}}{x^2}\cdot2x\\
&=
\boxed{
\frac{2\sin|x|}{x}
},
\qquad x\ne0.
\end{aligned}
$$

在实数范围内 $\sqrt{x^2}=|x|$，不能直接写成 $x$。

### 两个积分限同时变化

选择一个固定点 $c$，把积分拆成

$$
\int_{u(x)}^{v(x)}f(t)\,dt
=
\int_c^{v(x)}f(t)\,dt
-
\int_c^{u(x)}f(t)\,dt.
$$

分别使用复合函数求导法则，得到

$$
\boxed{
\frac d{dx}
\int_{u(x)}^{v(x)}f(t)\,dt
=
f(v(x))v'(x)
-
f(u(x))u'(x)
}.
$$

上限贡献为正，下限贡献为负；每一项还要乘相应积分限的导数。

#### 教材第 175 页习题 5-3 第 1 题（3）

设

$$
y
=
\int_{\sin x}^{\cos x}
\cos(\pi t^2)\,dt.
$$

则

$$
\begin{aligned}
y'
&=
\cos(\pi\cos^2x)(-\sin x)
-
\cos(\pi\sin^2x)\cos x\\
&=
\boxed{
(\sin x-\cos x)\cos(\pi\sin^2x)
}.
\end{aligned}
$$

第二个等号使用了

$$
\cos(\pi\cos^2x)
=
\cos(\pi-\pi\sin^2x)
=
-\cos(\pi\sin^2x).
$$

### 被积表达式还含外部变量

#### 教材第 173 页例 3

设

$$
F(x)
=
\int_0^x(x-t)e^{-t^2}\,dt.
$$

这里 $x$ 不只出现在上限中，还出现在被积表达式里，不能直接把上限代入被积表达式。先使用积分的线性性质：

$$
F(x)
=
x\int_0^xe^{-t^2}\,dt
-
\int_0^xte^{-t^2}\,dt.
$$

再分别使用乘积法则和积分上限函数求导定理：

$$
\begin{aligned}
F'(x)
&=
\int_0^xe^{-t^2}\,dt
+xe^{-x^2}
-xe^{-x^2}\\
&=
\boxed{
\int_0^xe^{-t^2}\,dt
}.
\end{aligned}
$$

#### 选做：2022 年计算题 1

求

$$
\lim_{x\to0}
\frac{
\displaystyle\int_0^{x^2}
\sqrt{1+t^2}\sin t\,dt
}{x^4}.
$$

令

$$
H(x)
=
\int_0^{x^2}\sqrt{1+t^2}\sin t\,dt.
$$

由积分上限函数求导定理和链式法则，

$$
H'(x)
=
2x\sqrt{1+x^4}\sin(x^2).
$$

使用一次洛必达法则：

$$
\begin{aligned}
\lim_{x\to0}\frac{H(x)}{x^4}
&=
\lim_{x\to0}
\frac{2x\sqrt{1+x^4}\sin(x^2)}{4x^3}\\
&=
\frac12
\lim_{x\to0}
\sqrt{1+x^4}\frac{\sin(x^2)}{x^2}\\
&=
\boxed{\frac12}.
\end{aligned}
$$

### 历史插曲：同一个公式，为什么写着两个人的名字

- 这条公式并不是牛顿与莱布尼茨坐在一起写出来的。在他们之前，巴罗等人已经用几何语言看到了“求切线”与“求面积”之间的逆关系；牛顿和莱布尼茨则沿着不同道路，分别把这些想法发展成了可以系统运算的微积分。
- **牛顿的课堂版风评是“想得早、物理感强、公开得晚”**：他在 17 世纪 60 年代已经用“流数法”研究变化率与面积，并用 $\dot x$ 一类记号描述随时间变化的量；这些记号今天仍常见于力学，但他的许多微积分工作长期只在手稿和通信中流传。
- **莱布尼茨的课堂版风评是“发表早、符号强、传播快”**：他较晚独立发展出微积分，却在 1684 年率先正式发表；今天使用的 $d$、$dx$ 与 $\int$ 这一套符号主要来自他的设计，更适合把求导、积分和换元写成可反复调用的规则。
- **这场优先权争论并不光彩，双方也都使用了公式之外的手段**：
  - 莱布尼茨曾在匿名书评中影射牛顿的“流数法”借用了自己的微分方法，后来也借助伯努利等支持者，以匿名信件和传单为自己声援；
  - 牛顿一方随后公开指控莱布尼茨抄袭。更严重的是，牛顿当时正担任皇家学会会长：皇家学会组织调查后，对牛顿有利的报告实际上由牛顿亲自执笔，所公布的材料也经过他的选择；此后他又匿名撰文评论并支持这份名义上“独立”的报告。
- 如果用今天的课堂口语，说牛顿对莱布尼茨有明显的“霸凌”色彩并非毫无根据；更准确的说法是：**牛顿利用自己掌握的制度权力，参与了一场权力明显不对等的有组织打压**。莱布尼茨的反击同样不总是光明正大，但他并没有一套与皇家学会相当的制度机器。
- 现代数学史通常承认二人**独立发展了微积分**：牛顿更早形成方法，莱布尼茨更早公开发表并留下了影响更深远的符号体系。因此，“牛顿—莱布尼茨公式”更像是对两条道路最终汇合的纪念，而不是一次共同署名。
- **这段历史并不会让他们不再伟大**：一个人可以做出改变世界的发现，同时仍然会自负、嫉妒、使用不光彩的手段。承认伟人犯过错，不等于否定他的成就；恰恰是把伟人重新看成完整的人。

## 微积分基本定理

如果 $F$ 是连续函数 $f$ 在闭区间 $[a,b]$ 上的一个原函数，即 $F'=f$，那么

$$
\boxed{
\int_a^bf(x)\,dx
=
F(b)-F(a)
}.
$$

这就是牛顿—莱布尼茨公式，也常写成

$$
\boxed{
\int_a^bf(x)\,dx
=
[F(x)]_a^b
}.
$$

### 为什么公式成立

积分上限函数

$$
\Phi(x)=\int_a^xf(t)\,dt
$$

也是 $f$ 的一个原函数。因此 $\Phi$ 与任意一个原函数 $F$ 只差常数：

$$
\Phi(x)=F(x)+C.
$$

令 $x=a$，由 $\Phi(a)=0$ 得到 $C=-F(a)$，所以

$$
\Phi(x)=F(x)-F(a).
$$

再令 $x=b$：

$$
\int_a^bf(x)\,dx
=
F(b)-F(a).
$$

#### 教材第 174—175 页例 6

计算

$$
\int_{-1}^{\sqrt3}\frac{dx}{1+x^2}.
$$

因为 $\arctan x$ 是 $1/(1+x^2)$ 的一个原函数，

$$
\begin{aligned}
\int_{-1}^{\sqrt3}\frac{dx}{1+x^2}
&=
[\arctan x]_{-1}^{\sqrt3}\\
&=
\frac\pi3-\left(-\frac\pi4\right)\\
&=
\boxed{\frac{7\pi}{12}}.
\end{aligned}
$$

### 三个相似符号表示三种对象

| 写法 | 得到的对象 | 核心含义 |
| --- | --- | --- |
| $\displaystyle\int f(x)\,dx=F(x)+C$ | 一族函数 | 寻找 $f$ 的所有原函数 |
| $\displaystyle\Phi(x)=\int_a^xf(t)\,dt$ | 一个特定函数 | 从固定起点累计到移动终点，且 $\Phi(a)=0$ |
| $\displaystyle\int_a^bf(x)\,dx$ | 一个确定的数 | 从 $a$ 到 $b$ 的总累计量，等于 $F(b)-F(a)$ |

牛顿—莱布尼茨公式并没有把定积分与不定积分变成同一个对象；它只说明可以借助任意一个原函数计算定积分的数值。

### 直接使用牛顿—莱布尼茨公式

标准步骤是：

1. 在整个积分区间上找到被积函数的一个原函数；
2. 计算上端点处的函数值；
3. 减去下端点处的函数值；
4. 检查原函数公式在整个积分区间上是否成立。

#### 教材第 175 页例 7

计算

$$
\int_{-2}^{-1}\frac1x\,dx.
$$

在不经过 $0$ 的负区间上，$1/x$ 的原函数是 $\ln|x|$：

$$
\begin{aligned}
\int_{-2}^{-1}\frac1x\,dx
&=
[\ln|x|]_{-2}^{-1}\\
&=
\ln1-\ln2\\
&=
\boxed{-\ln2}.
\end{aligned}
$$

不能使用 $\ln x$，因为整个积分区间位于负半轴；也不能让积分区间跨过 $x=0$。

### 从规则和式走到原函数

#### 教材第 175 页例 9

求

$$
\lim_{n\to\infty}
\left(
\frac1{n+1}
+
\frac1{n+2}
+\cdots+
\frac1{n+n}
\right).
$$

将第 $i$ 项改写为

$$
\frac1{n+i}
=
\frac1n\frac1{1+i/n}.
$$

$1/n$ 是小块尺度，$i/n$ 是代表点，因此

$$
\begin{aligned}
\lim_{n\to\infty}
\sum_{i=1}^n\frac1n\frac1{1+i/n}
&=
\int_0^1\frac{dx}{1+x}\\
&=
[\ln(1+x)]_0^1\\
&=
\boxed{\ln2}.
\end{aligned}
$$

定积分定义负责把极限和识别成积分，微积分基本公式负责把积分计算出来。

### 被积函数分段时先拆区间

标准步骤是：

1. 找出表达式变化点或绝对值的符号变化点；
2. 按这些点利用区间可加性拆分积分；
3. 在每个子区间上使用正确的函数表达式；
4. 分别寻找原函数并计算，最后相加。

#### 教材第 175 页例 10

设

$$
f(x)
=
\begin{cases}
2x,&0\leq x\leq1,\\
5,&1<x\leq2,
\end{cases}
$$

求 $\int_0^2f(x)\,dx$。在 $x=1$ 处分段：

$$
\begin{aligned}
\int_0^2f(x)\,dx
&=
\int_0^12x\,dx
+
\int_1^25\,dx\\
&=
[x^2]_0^1+[5x]_1^2\\
&=
\boxed{6}.
\end{aligned}
$$

#### 2023 年计算题 5

设

$$
f(x)
=
\begin{cases}
1+x^2,&x<0,\\
e^{-x},&x\geq0,
\end{cases}
$$

求

$$
\int_{1/2}^2f(x-1)\,dx.
$$

把平移后的输入重新作为积分变量，并把换元完整拆成三步：

1. **明确变量变换**：令

   $$
   u=x-1,
   \qquad
   x=u+1.
   $$

   这样 $f(x-1)$ 就恢复为 $f(u)$。
2. **明确积分微元变换**：

   $$
   du=dx.
   $$

3. **明确积分区域变换**：一维定积分的积分区域就是区间，并且两个端点必须随同一个变换移动：

   $$
   x=\frac12
   \Longrightarrow
   u=-\frac12,
   \qquad
   x=2
   \Longrightarrow
   u=1.
   $$

因此

$$
\int_{1/2}^2f(x-1)\,dx
=
\int_{-1/2}^1f(u)\,du.
$$

变量平移以后，$f$ 的分界点重新回到题目给出的 $u=0$。再按分段定义计算：

$$
\begin{aligned}
\int_{1/2}^2f(x-1)\,dx
&=
\int_{-1/2}^1f(u)\,du\\
&=
\int_{-1/2}^0(1+u^2)\,du
+
\int_0^1e^{-u}\,du\\
&=
\left[u+\frac{u^3}{3}\right]_{-1/2}^0
+
\left[-e^{-u}\right]_0^1\\
&=
\frac{13}{24}
+
\left(1-\frac1e\right)\\
&=
\boxed{
\frac{37}{24}-\frac1e
}.
\end{aligned}
$$

本题中的代换只是平移，所以 $du=dx$，微元没有额外伸缩。下一次课会把换元正式推广为同时追踪

$$
\boxed{
\text{变量变换}
+
\text{积分微元变换}
+
\text{积分区域变换}
}.
$$

将来进入多元积分时，积分区域会从区间变成平面或空间区域，微元也会从长度微元变成面积或体积微元，但需要同时追踪的仍然是这三个对象。

#### 选做：教材第 175 页例 8

$$
\int_0^\pi\sin x\,dx
=
[-\cos x]_0^\pi
=2.
$$

第一课用有向面积解释这个数，本次课用原函数计算这个数；对象没有改变，只是计算方式改变。

## 本课结论

本次课形成了两条互相连接的关系：

$$
\boxed{
\text{局部强度 }f
\xrightarrow{\text{累计}}
\Phi
\xrightarrow{\text{求导}}
f
}
$$

以及

$$
\boxed{
\int_a^bf(x)\,dx
=
F(b)-F(a),
\qquad
F'=f
}.
$$

- 定积分定义回答：什么样的局部贡献之和能够形成一个确定总量；
- 积分上限函数回答：累计量对移动端点的变化率是什么；
- 牛顿—莱布尼茨公式回答：怎样借助原函数高效计算固定区间上的总量。

下一次课将研究：不定积分中的换元法与分部积分法，怎样带着积分限和边界项迁移到定积分。

## 第三次课：换元法与分部积分法怎样带着边界迁移

不定积分中已经使用过换元法和分部积分法。进入定积分以后，寻找原函数的基本思想没有改变，但必须额外记录积分限和边界项：

$$
\boxed{
\text{不定积分中的旧算法}
+
\text{定积分中的边界信息}
}.
$$

本次课重点回答两个问题：

- 换元以后，变量、积分微元与积分区域怎样同步改变；
- 分部积分以后，乘积项怎样在两个端点作差。

### 定积分的换元公式

设 $f$ 在包含 $\varphi([\alpha,\beta])$ 的区间上连续，$\varphi\in C^1[\alpha,\beta]$，则

$$
\boxed{
\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,dx
=
\int_\alpha^\beta
f(\varphi(t))\varphi'(t)\,dt
}.
$$

在常见例题中，换元需要同时写清三件事：

1. **变量变换**：$x=\varphi(t)$；
2. **积分微元变换**：$dx=\varphi'(t)\,dt$；
3. **积分区域变换**：把原积分的两个端点代入同一个变量关系，得到新的积分限。

证明仍然来自复合函数求导与牛顿—莱布尼茨公式。若 $F'=f$，则

$$
\frac d{dt}F(\varphi(t))
=
f(\varphi(t))\varphi'(t),
$$

所以

$$
\begin{aligned}
\int_\alpha^\beta
f(\varphi(t))\varphi'(t)\,dt
&=
[F(\varphi(t))]_\alpha^\beta\\
&=
F(\varphi(\beta))-F(\varphi(\alpha))\\
&=
\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,dx.
\end{aligned}
$$

#### 教材第 177 页例 1

设 $a>0$，计算

$$
I=\int_0^a\sqrt{a^2-x^2}\,dx.
$$

令 $x=a\sin t$，则

$$
dx=a\cos t\,dt,
\qquad
x:0\to a
\Longrightarrow
t:0\to\frac\pi2.
$$

在 $0\leq t\leq\pi/2$ 上，$\cos t\geq0$，因此

$$
\sqrt{a^2-a^2\sin^2t}
=a\cos t.
$$

于是

$$
\begin{aligned}
I
&=a^2\int_0^{\pi/2}\cos^2t\,dt\\
&=\frac{a^2}{2}\int_0^{\pi/2}(1+\cos2t)\,dt\\
&=\boxed{\frac{\pi a^2}{4}}.
\end{aligned}
$$

结果等于半径为 $a$ 的四分之一圆面积，也为计算提供了几何核对。

### 显式换元与直接寻找原函数

计算

$$
\int_0^{\pi/2}\cos^5x\sin x\,dx.
$$

若显式令 $t=\cos x$，则 $dt=-\sin x\,dx$，并且积分限由 $x:0\to\pi/2$ 变成 $t:1\to0$：

$$
\int_0^{\pi/2}\cos^5x\sin x\,dx
=-
\int_1^0t^5\,dt
=\boxed{\frac16}.
$$

也可以仍在原变量中寻找原函数：

$$
\int_0^{\pi/2}\cos^5x\sin x\,dx
=
\left[-\frac{\cos^6x}{6}\right]_0^{\pi/2}
=\frac16.
$$

两条路线的区别在于：

- 一旦被积式已经写成新变量 $t$ 与 $dt$，积分限也必须改成 $t$ 的取值；
- 若只是借 $d(\cos x)$ 找到关于 $x$ 的原函数，最后仍使用原来的 $x$ 积分限；
- 不能在同一个定积分中混用新变量的被积式与旧变量的积分限。

### 对称性与周期性的换元结论

以下结论假设相关定积分存在。

- 对称区间：

  $$
  \int_{-a}^af(x)\,dx
  =
  \int_0^a[f(x)+f(-x)]\,dx.
  $$

  因此，偶函数在 $[-a,a]$ 上的积分为 $2\int_0^af(x)\,dx$，奇函数在 $[-a,a]$ 上的积分为 $0$。

- 区间反射：

  $$
  \int_a^bf(x)\,dx
  =
  \int_a^bf(a+b-x)\,dx.
  $$

- 周期平移：若 $f$ 以 $T$ 为周期，则

  $$
  \int_a^{a+T}f(x)\,dx
  =
  \int_b^{b+T}f(x)\,dx
  =
  \int_0^Tf(x)\,dx.
  $$

  三个积分区间的起点不同，但长度都等于一个周期 $T$；积分值由“完整走过一个周期”决定，与从哪里开始无关。

这些公式都来自同一个动作：选择合适的变量变换，重新摆放积分区间。

#### 选做：教材第 178 页例 4

计算

$$
I=\int_0^\pi\sqrt{\sin^3x-\sin^5x}\,dx.
$$

先整理被积函数：

$$
\sqrt{\sin^3x-\sin^5x}
=
\sin^{3/2}x\,|\cos x|.
$$

$\cos x$ 在 $x=\pi/2$ 处变号，因此必须先拆分区间：

$$
\begin{aligned}
I
&=
\int_0^{\pi/2}\sin^{3/2}x\cos x\,dx
-
\int_{\pi/2}^{\pi}\sin^{3/2}x\cos x\,dx\\
&=
\left[\frac25\sin^{5/2}x\right]_0^{\pi/2}
-
\left[\frac25\sin^{5/2}x\right]_{\pi/2}^{\pi}\\
&=\boxed{\frac45}.
\end{aligned}
$$

这里真正需要检查的是 $\sqrt{\cos^2x}=|\cos x|$ 在整个积分区间内能否使用同一个表达式。

### 用变量代换把不同区间对齐

当同一个函数出现在相邻区间、平移区间或对称区间上时，可以用换元把它们统一到同一个积分区间。

标准步骤是：

1. 找出希望统一到的目标区间；
2. 对其余区间选择平移或反射代换；
3. 同步改变变量、微元和积分限；
4. 使用周期性、奇偶性或对称性化简被积函数；
5. 合并已经对齐的积分。

#### 2022 年证明题 2

设 $f$ 是以 $\pi$ 为周期的连续函数，证明

$$
\int_0^{2\pi}(\sin x+x)f(x)\,dx
=
\int_0^\pi(2x+\pi)f(x)\,dx.
$$

把左侧按一个周期拆开：

$$
\begin{aligned}
I
&=\int_0^\pi(\sin x+x)f(x)\,dx\\
&\quad+
\int_\pi^{2\pi}(\sin x+x)f(x)\,dx.
\end{aligned}
$$

对第二个积分令 $x=t+\pi$。由

$$
\sin(t+\pi)=-\sin t,
\qquad
f(t+\pi)=f(t),
$$

得到

$$
\int_\pi^{2\pi}(\sin x+x)f(x)\,dx
=
\int_0^\pi[-\sin t+t+\pi]f(t)\,dt.
$$

两个积分已经位于同一区间，合并后正弦项抵消：

$$
\begin{aligned}
I
&=\int_0^\pi
[(\sin x+x)+(-\sin x+x+\pi)]f(x)\,dx\\
&=\int_0^\pi(2x+\pi)f(x)\,dx.
\end{aligned}
$$

#### 选做：2021 年计算题 5 第（2）问

设

$$
F(x)=\int_0^{x^2}e^{-t^2}\,dt,
$$

求 $\int_0^1x^2F'(x)\,dx$。由

$$
F'(x)=2xe^{-x^4}
$$

并令 $u=x^4$，得到

$$
\boxed{
\int_0^1x^2F'(x)\,dx
=
\frac{1-e^{-1}}2
}.
$$

### 定积分的分部积分公式

设 $u=u(x)$、$v=v(x)$ 在 $[a,b]$ 上可导，且 $u'$、$v'$ 连续。由乘积求导公式

$$
[u(x)v(x)]'
=
u'(x)v(x)+u(x)v'(x),
$$

在 $[a,b]$ 上积分并移项，得到

$$
\boxed{
\int_a^bu(x)v'(x)\,dx
=
[u(x)v(x)]_a^b
-
\int_a^bu'(x)v(x)\,dx
}.
$$

也可以写成

$$
\boxed{
\int_a^bu\,dv
=
[uv]_a^b
-
\int_a^bv\,du
}.
$$

选择谁作 $u$、谁作 $dv$ 的原则与不定积分相同；新增的信息是

$$
[uv]_a^b=u(b)v(b)-u(a)v(a).
$$

边界项即使最后为 $0$，也应先写出并代入端点核对。

#### 2024 年计算题 5

计算

$$
I=\int_0^12x\arctan x\,dx.
$$

令

$$
u=\arctan x,
\qquad
dv=2x\,dx,
$$

则

$$
du=\frac{dx}{1+x^2},
\qquad
v=x^2.
$$

所以

$$
\begin{aligned}
I
&=[x^2\arctan x]_0^1
-\int_0^1\frac{x^2}{1+x^2}\,dx\\
&=\frac\pi4
-\int_0^1\left(1-\frac1{1+x^2}\right)dx\\
&=\frac\pi4-[x-\arctan x]_0^1\\
&=\boxed{\frac\pi2-1}.
\end{aligned}
$$

#### 教材第 181 页例 2

计算

$$
I=\int_0^1e^{\sqrt x}\,dx.
$$

先令 $t=\sqrt x$，则 $x=t^2$、$dx=2t\,dt$，积分限仍为 $0$ 到 $1$：

$$
I=2\int_0^1te^t\,dt.
$$

再使用分部积分：

$$
\begin{aligned}
I
&=2[te^t]_0^1-2\int_0^1e^t\,dt\\
&=2e-2[e^t]_0^1\\
&=\boxed{2}.
\end{aligned}
$$

第一次换元生成适合分部积分的乘积结构，第二步分部积分才真正降低复杂度。

### 积分上限函数与分部积分结合

若积分中出现

$$
\int_a^bp(x)\Phi(x)\,dx,
$$

其中 $\Phi(x)$ 本身由积分上下限定义。若 $p(x)$ 容易求原函数，$\Phi'(x)$ 又明显比 $\Phi(x)$ 简单，就可以用分部积分把求导转移给 $\Phi$，再用积分上限函数求导公式把它还原成普通函数。

标准步骤是：

1. 选择 $u=\Phi(x)$，使分部积分产生 $\Phi'(x)$；
2. 计算边界项，检查移动积分限是否使 $\Phi$ 在端点取零；
3. 使用积分上限函数求导公式计算 $\Phi'(x)$；
4. 对得到的普通定积分继续使用换元或分部积分；
5. 根据被积函数在积分区间上的符号或大小关系核对结果。

#### 2023 年计算题 6

设

$$
f(x)=\int_x^{x^2}e^{-t^2}\,dt,
$$

计算

$$
J=\int_0^1xf(x)\,dx.
$$

令 $u=f(x)$、$dv=x\,dx$，则

$$
J
=
\left[\frac{x^2}{2}f(x)\right]_0^1
-
\frac12\int_0^1x^2f'(x)\,dx.
$$

因为 $f(1)=0$，下端点又带有 $x^2$，所以边界项为 $0$。由两个积分限同时变化的求导公式，

$$
f'(x)=2xe^{-x^4}-e^{-x^2}.
$$

因此

$$
J
=-
\int_0^1x^3e^{-x^4}\,dx
+
\frac12\int_0^1x^2e^{-x^2}\,dx.
$$

分别计算：

$$
\int_0^1x^3e^{-x^4}\,dx
=
\frac14(1-e^{-1}),
$$

以及

$$
\begin{aligned}
\int_0^1x^2e^{-x^2}\,dx
&=
\left[-\frac{x}{2}e^{-x^2}\right]_0^1
+
\frac12\int_0^1e^{-x^2}\,dx\\
&=-\frac1{2e}
+
\frac12\int_0^1e^{-x^2}\,dx.
\end{aligned}
$$

代回后，含 $e^{-1}$ 的两项抵消：

$$
\boxed{
J
=
\frac14
\left(
\int_0^1e^{-x^2}\,dx-1
\right)
}.
$$

当 $0<x<1$ 时，$x^2<x$，所以 $f(x)<0$；最终结果也应为负数。

### 阅读材料：用分部积分建立递推关系

当积分依赖整数参数时，可以用分部积分把高阶积分化为同一积分族中的低阶积分，再结合初始值逐级计算。一般需要检查：

1. 哪个因子求导后能使幂次下降；
2. 边界项怎样变化；
3. 剩余积分能否整理回同一积分族；
4. 递推每次降低一阶还是两阶；
5. 应连接到哪一个初始值。

#### 每次降低一阶：$\int_0^1x^ne^x\,dx$

令

$$
A_n=\int_0^1x^ne^x\,dx,
\qquad n\in\mathbb N.
$$

当 $n\geq1$ 时，取 $u=x^n$、$dv=e^x\,dx$：

$$
\begin{aligned}
A_n
&=[x^ne^x]_0^1
-n\int_0^1x^{n-1}e^x\,dx\\
&=e-nA_{n-1}.
\end{aligned}
$$

因此

$$
\boxed{A_n=e-nA_{n-1}},
\qquad
A_0=e-1.
$$

例如

$$
A_1=1,
\qquad
A_2=e-2.
$$

#### 两次分部降低两阶：$\int_0^\pi x^n\sin x\,dx$

令

$$
B_n=\int_0^\pi x^n\sin x\,dx,
\qquad n\in\mathbb N.
$$

对 $n\geq2$，第一次分部得到

$$
B_n
=
\pi^n
+n\int_0^\pi x^{n-1}\cos x\,dx.
$$

对剩余积分再次分部：

$$
\begin{aligned}
\int_0^\pi x^{n-1}\cos x\,dx
&=[x^{n-1}\sin x]_0^\pi
-(n-1)\int_0^\pi x^{n-2}\sin x\,dx\\
&=-(n-1)B_{n-2}.
\end{aligned}
$$

所以

$$
\boxed{
B_n=\pi^n-n(n-1)B_{n-2}
},
\qquad
B_0=2,
\quad
B_1=\pi.
$$

例如

$$
B_2=\pi^2-4.
$$

这类积分常见于傅里叶正弦级数。若把 $(0,\pi)$ 上的 $f(x)=x^n$ 作奇延拓，则

$$
b_k
=
\frac2\pi
\int_0^\pi x^n\sin(kx)\,dx.
$$

$B_n$ 对应 $k=1$ 时的系数积分。积分负责计算展开系数，它本身并不是延拓操作。

#### 华里士型递推

令

$$
I_n=\int_0^{\pi/2}\sin^nx\,dx.
$$

对 $n\geq2$，写成

$$
I_n
=
\int_0^{\pi/2}\sin^{n-1}x\,d(-\cos x).
$$

分部积分后边界项为 $0$：

$$
\begin{aligned}
I_n
&=(n-1)
\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx\\
&=(n-1)(I_{n-2}-I_n).
\end{aligned}
$$

移项得到

$$
\boxed{
I_n=\frac{n-1}{n}I_{n-2}
},
$$

其中

$$
I_0=\frac\pi2,
\qquad
I_1=1.
$$

偶数次幂最终回到 $I_0$，奇数次幂最终回到 $I_1$。例如

$$
\int_0^{\pi/2}\sin^4x\,dx
=
\frac34\cdot\frac12\cdot\frac\pi2
=
\boxed{\frac{3\pi}{16}}.
$$

教材第 182 页例 4 给出另一种递推。若

$$
J_n=\int_0^1(1-x^2)^n\,dx,
$$

则

$$
\boxed{
J_n=\frac{2n}{2n+1}J_{n-1}
}.
$$

### 补充练习：教材第 183 页习题 5-5 第 2～5 题

#### 第 2 题

设 $f$ 为连续函数，证明

$$
\int_0^xf(t)(x-t)\,dt
=
\int_0^x
\left[
\int_0^tf(u)\,du
\right]dt.
$$

令

$$
F(t)=\int_0^tf(u)\,du,
$$

则 $F'(t)=f(t)$、$F(0)=0$。因此

$$
\begin{aligned}
\int_0^xf(t)(x-t)\,dt
&=\int_0^x(x-t)\,dF(t)\\
&=[(x-t)F(t)]_0^x+\int_0^xF(t)\,dt\\
&=\int_0^x
\left[
\int_0^tf(u)\,du
\right]dt.
\end{aligned}
$$

#### 第 3 题

设

$$
f(x)=\int_1^{x^2}e^{-t^2}\,dt,
$$

求 $J=\int_0^1xf(x)\,dx$。本题与前面的 2023 年真题使用同一方法，但下限固定为 $1$。由

$$
f'(x)=2xe^{-x^4},
\qquad
f(1)=0,
$$

得到

$$
\begin{aligned}
J
&=\left[\frac{x^2}{2}f(x)\right]_0^1
-\frac12\int_0^1x^2f'(x)\,dx\\
&=-\int_0^1x^3e^{-x^4}\,dx\\
&=\boxed{\frac{e^{-1}-1}{4}}.
\end{aligned}
$$

#### 第 4 题

设 $f''$ 在 $[a,b]$ 上连续，证明

$$
\int_a^bxf''(x)\,dx
=
[bf'(b)-f(b)]-[af'(a)-f(a)].
$$

取 $u=x$、$dv=f''(x)\,dx$：

$$
\begin{aligned}
\int_a^bxf''(x)\,dx
&=[xf'(x)]_a^b-\int_a^bf'(x)\,dx\\
&=[xf'(x)-f(x)]_a^b\\
&=[bf'(b)-f(b)]-[af'(a)-f(a)].
\end{aligned}
$$

#### 第 5 题

设

$$
I_m=\int_0^\pi\sin^mx\,dx,
\qquad m\in\mathbb N.
$$

由 $\sin(\pi-x)=\sin x$，

$$
I_m
=
2\int_0^{\pi/2}\sin^mx\,dx.
$$

当 $m=0$ 时，$I_0=\pi$。对 $m\geq1$，直接使用前面的华里士型结论：

$$
I_m
=
\begin{cases}
\displaystyle
\frac{(m-1)(m-3)\cdots1}
{m(m-2)\cdots2}\,\pi,
&m\geq2\text{ 为偶数},\\[1.1em]
\displaystyle
\frac{(m-1)(m-3)\cdots2}
{m(m-2)\cdots1}\cdot2,
&m\geq1\text{ 为奇数}.
\end{cases}
$$

## 本课结论

$$
\boxed{
\text{求导法则}
\longrightarrow
\text{不定积分法则}
\longrightarrow
\text{牛顿—莱布尼茨公式}
\longrightarrow
\text{定积分法则}
}.
$$

- 定积分换元必须同时追踪变量、积分微元与积分区域；
- 换元不仅用于简化被积函数，还能平移、反射或对齐积分区间；
- 分部积分的选择原则没有改变，但乘积项必须在两个端点作差；
- 边界项有时直接给出数值，有时消失，有时帮助建立递推关系。

## 第四次课：用元素法建立平面面积与体积积分

前面三次课解决的是“怎样计算一个已经写好的定积分”。这一课反过来处理：面对一个几何对象，怎样选择积分变量、写出局部贡献，再把总量表示成定积分。

先复习一个减少计算的入口：在对称区间上，先判断奇偶性，再决定剩余部分使用原函数还是几何意义。例如

$$
\begin{aligned}
\int_{-2}^{2}
\left(x^3+\sqrt{4-x^2}\right)dx
&=
0+2\int_0^2\sqrt{4-x^2}\,dx\\
&=
\boxed{2\pi}.
\end{aligned}
$$

### 元素法的共同结构

若一个总量 $U$ 分布在区间 $[a,b]$ 上，并且很短一段上的局部贡献具有线性主部

$$
\Delta U
\approx
q(\xi)\Delta x,
$$

就把

$$
dU=q(x)\,dx
$$

称为相应的量元素，并沿整个区间累加：

$$
\boxed{
U
=
\int_a^b dU
=
\int_a^b q(x)\,dx
}.
$$

这个模型也可以读成

$$
\boxed{
\text{总量}
=
\lim\sum
\bigl(\text{局部强度}\bigr)
\bigl(\text{局部尺度}\bigr)
}.
$$

例如：

$$
\begin{array}{c|c|c|c}
\text{模型} & \text{累加区域} & \text{局部强度} & \text{局部贡献}\\
\hline
\text{曲边面积} & [a,b] & f(x) & f(x)\,dx\\
\text{细杆质量} & [a,b] & \rho(x) & \rho(x)\,dx
\end{array}
$$

区间说明**在哪里累加**，函数说明**每个位置贡献多少**，微元说明**局部小块怎样取出**。三者不能混为同一个对象。

建立积分时依次完成四个动作：

1. 明确所求总量，并确认它可以按局部区域相加；
2. 选择积分变量，确定局部小块怎样移动以及移动范围；
3. 截取一个代表性小块，写出局部贡献的线性主部；
4. 在完整区间上积分，并核对是否漏算或重复计算。

元素法是一条建模规则。严格性仍要回到黎曼和或上下估计，验证所有局部误差之和趋于 $0$；不能只凭一个点上的近似便自动得到总积分。

### 直角坐标下的面积元素

若区域可以稳定地写成

$$
a\leq x\leq b,
\qquad
y_{\mathrm{下}}(x)
\leq y\leq
y_{\mathrm{上}}(x),
$$

铅直窄条给出

$$
dA
=
\bigl[y_{\mathrm{上}}(x)-y_{\mathrm{下}}(x)\bigr]dx,
$$

因而

$$
\boxed{
A
=
\int_a^b
\bigl[y_{\mathrm{上}}(x)-y_{\mathrm{下}}(x)\bigr]dx
}.
$$

若区域更容易写成

$$
c\leq y\leq d,
\qquad
x_{\mathrm{左}}(y)
\leq x\leq
x_{\mathrm{右}}(y),
$$

则改用水平窄条：

$$
\boxed{
A
=
\int_c^d
\bigl[x_{\mathrm{右}}(y)-x_{\mathrm{左}}(y)\bigr]dy
}.
$$

两个公式的共同原型都是

$$
\boxed{
\text{局部面积}
=
\text{垂直于积分方向的长度}
\times
\text{沿积分方向的微元}
}.
$$

#### 教材第 184 页例 1

求曲线

$$
y^2=x,
\qquad
y=x^2
$$

所围成图形的面积。

两曲线交于 $(0,0)$ 与 $(1,1)$。在 $0\leq x\leq1$ 上，

$$
y_{\mathrm{上}}=\sqrt{x},
\qquad
y_{\mathrm{下}}=x^2.
$$

所以

$$
\begin{aligned}
A
&=
\int_0^1(\sqrt{x}-x^2)\,dx\\
&=
\left[
\frac23x^{3/2}-\frac13x^3
\right]_0^1
=
\boxed{\frac13}.
\end{aligned}
$$

本题横切会得到同样形状的积分表达式，是因为图形关于 $y=x$ 对称；这不是一般规律。

#### 教材第 185 页例 3

求曲线 $y=x^2-1$、$x$ 轴及直线 $x=2$ 所围图形的面积。

在 $[-1,1]$ 上曲线位于 $x$ 轴下方，在 $[1,2]$ 上曲线位于 $x$ 轴上方。普通面积必须在上下关系改变处拆开：

$$
\begin{aligned}
A
&=
\int_{-1}^{1}\bigl[0-(x^2-1)\bigr]dx
+
\int_{1}^{2}(x^2-1)\,dx\\
&=
\frac43+\frac43
=
\boxed{\frac83}.
\end{aligned}
$$

直接计算 $\int_{-1}^{2}(x^2-1)dx=0$，得到的是有向面积的代数和，而不是普通几何面积。

#### 2020 年选择题 5

设曲线 $y=x^2$ 与 $y=4$ 所围成图形的面积为 $S$。下列各式中错误的是（　）。

$$
\begin{array}{ll}
\mathrm{A}. S=2\displaystyle\int_0^2(4-x^2)\,dx,
&
\mathrm{B}. S=2\displaystyle\int_0^4\sqrt{y}\,dy,
\\[0.9em]
\mathrm{C}. S=2\displaystyle\int_0^2x^2\,dx,
&
\mathrm{D}. S=2\displaystyle\int_0^4\sqrt{x}\,dx.
\end{array}
$$

A 来自竖切；B 来自横切；D 只是把 B 的积分变量改名。C 计算的是抛物线下方的另一块面积，因此

$$
\boxed{\mathrm C}.
$$

### 选择切法，并识别边界切换

面对由多条曲线围成的区域，可以按以下顺序判断：

1. 求出所有相关交点，确定目标区域真正的边界；
2. 分别想象铅直窄条和水平窄条穿过区域；
3. 检查上下边界或左右边界是否在途中更换来源；
4. 比较两种切法的分段数量与边界表达式；
5. 选择较清楚的切法，每一段重新核对“上减下”或“右减左”。

需要分段或重新选择切法的常见信号包括：

- 局部窄条的一端从一条曲线切换到另一条曲线；
- 曲线穿过作为参照的坐标轴，普通面积与有向积分开始不同；
- 同一条竖线或横线与目标区域相交成不连续的多段。

#### 教材第 184—185 页例 2

求抛物线

$$
y^2=2x
$$

与直线

$$
y=x-4
$$

所围图形的面积。

改写为

$$
x=\frac{y^2}{2},
\qquad
x=y+4.
$$

交点的纵坐标为 $-2,4$。在整个区间上，直线始终是右边界，抛物线始终是左边界，因此横切只需要一个积分：

$$
\begin{aligned}
A
&=
\int_{-2}^{4}
\left(y+4-\frac{y^2}{2}\right)dy\\
&=
\left[
\frac{y^2}{2}+4y-\frac{y^3}{6}
\right]_{-2}^{4}
=
\boxed{18}.
\end{aligned}
$$

可使用[教材例 2：横切与竖切对比 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=textbook-area-slicing)观察同一区域在两种切法下为什么分别需要一个或两个积分。

教材第 191 页习题 5-6 第 1 题（4）可作同类检查。曲线 $x=2y-y^2$ 与 $y=2+x$ 围成的区域，在 $-1\leq y\leq2$ 上始终满足

$$
x_{\mathrm{右}}=2y-y^2,
\qquad
x_{\mathrm{左}}=y-2,
$$

所以

$$
A
=
\int_{-1}^{2}(-y^2+y+2)\,dy
=
\boxed{\frac92}.
$$

#### 再比较一个边界会切换的区域

曲线

$$
y=x,
\qquad
y^2=x+1
$$

交于

$$
(\alpha,\alpha),
\qquad
(\beta,\beta),
\qquad
\alpha=\frac{1-\sqrt5}{2},
\quad
\beta=\frac{1+\sqrt5}{2}.
$$

竖切时，下边界在 $x=\alpha$ 处由抛物线下支换成直线：

$$
A
=
\int_{-1}^{\alpha}2\sqrt{x+1}\,dx
+
\int_{\alpha}^{\beta}
\bigl(\sqrt{x+1}-x\bigr)dx.
$$

横切时左右边界始终稳定，所以

$$
\begin{aligned}
A
&=
\int_{\alpha}^{\beta}
\bigl[y-(y^2-1)\bigr]dy\\
&=
\boxed{\frac{5\sqrt5}{6}}.
\end{aligned}
$$

可使用[竖切区域与上下边界 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=area-slicing)移动和缩小局部窄条，观察边界来源怎样发生变化。

### 参数方程没有创造新的面积元素

若椭圆写成

$$
x=a\cos t,
\qquad
y=b\sin t,
$$

可以利用对称性，只算第一象限：

$$
A=4\int_0^a y\,dx.
$$

第一象限对应 $t$ 从 $\pi/2$ 变到 $0$，且 $dx=-a\sin t\,dt$，所以

$$
\begin{aligned}
A
&=
4\int_{\pi/2}^{0}
b\sin t(-a\sin t)dt\\
&=
4ab\int_0^{\pi/2}\sin^2t\,dt
=
\boxed{\pi ab}.
\end{aligned}
$$

参数方程只是改变变量表示；面积元素仍来自“局部高度乘 $dx$”。

### 极坐标下的面积元素

若区域由

$$
0\leq r\leq r(\theta),
\qquad
\alpha\leq\theta\leq\beta
$$

描述，沿角度方向切出的局部小块近似为小扇形。半径为 $r$、圆心角为 $\Delta\theta$ 的扇形面积是

$$
\frac12r^2\Delta\theta,
$$

因此

$$
dA
=
\frac12r^2(\theta)\,d\theta,
\qquad
\boxed{
A
=
\frac12
\int_{\alpha}^{\beta}
r^2(\theta)\,d\theta
}.
$$

可使用[极坐标表示与面积元 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=polar-area)同时观察：

- $\theta$ 决定射线方向；
- $r(\theta)$ 决定射线沿该方向走到哪里；
- 边界点的直角坐标为 $(r\cos\theta,r\sin\theta)$；
- 当 $\Delta\theta\to0$ 时，真实角度窄条由小扇形近似，得到面积元素。

#### 2023 年计算题 7：心形线面积

求心形线

$$
r=a(1+\cos\theta),
\qquad
a>0
$$

所围图形的面积。

当 $\theta$ 从 $0$ 变到 $2\pi$ 时，曲线恰好描绘一周：

$$
\begin{aligned}
S
&=
\frac12
\int_0^{2\pi}
a^2(1+\cos\theta)^2\,d\theta\\
&=
\frac{a^2}{2}
\int_0^{2\pi}
\bigl(1+2\cos\theta+\cos^2\theta\bigr)d\theta\\
&=
\boxed{\frac32\pi a^2}.
\end{aligned}
$$

也可以先利用图形关于极轴的对称性，只计算上半部分再乘 $2$。

#### 机动阅读：阿基米德螺线第一圈

若

$$
r=a\theta,
\qquad
0\leq\theta\leq2\pi,
$$

则第一圈所围面积为

$$
\begin{aligned}
A
&=
\frac12\int_0^{2\pi}(a\theta)^2\,d\theta\\
&=
\boxed{\frac43\pi^3a^2}.
\end{aligned}
$$

### 从面积元素提升到体积元素

沿一个方向把立体切成薄片。若位置 $x$ 处、垂直于积分方向的截面积为 $A(x)$，则

$$
dV=A(x)\,dx,
\qquad
\boxed{
V=\int_a^b A(x)\,dx
}.
$$

若平面区域绕 $x$ 轴旋转，截面是圆盘或圆环。外半径为 $R(x)$、内半径为 $r(x)$ 时，

$$
A(x)
=
\pi\bigl[R^2(x)-r^2(x)\bigr].
$$

外半径与内半径必须来自同一个 $x$ 位置的同一张截面。

例如，将

$$
0\leq y\leq\sqrt{x},
\qquad
0\leq x\leq1
$$

围成的区域绕 $x$ 轴旋转。截面是半径为 $\sqrt{x}$ 的圆盘，所以

$$
\begin{aligned}
V
&=
\pi\int_0^1(\sqrt{x})^2\,dx\\
&=
\pi\int_0^1x\,dx
=
\boxed{\frac\pi2}.
\end{aligned}
$$

## 本课结论

$$
\boxed{
\text{选变量与区间}
\longrightarrow
\text{截取局部小块}
\longrightarrow
\text{写局部贡献}
\longrightarrow
\text{积分累加}
}.
$$

- 竖切看“上减下”，横切看“右减左”；边界换人时需要分段或改换切法；
- 极坐标用小扇形，局部面积为 $\frac12r^2(\theta)d\theta$；
- 体积继续使用同一个元素法，只是局部贡献改成“截面积乘厚度”；
- 图形没有规定必须怎样切，真正的要求是每一小块对应清楚、不能漏算、不能重复计算。
