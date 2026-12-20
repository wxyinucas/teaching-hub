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

## 第五次课：反射代换、曲线弧长与变力做功

区间绕中点翻转后，函数值怎样变化？用这个观察可以简化一批定积分。再回到元素法，沿曲线累加每一小段的长度，沿位移累加力在每一小段上做的功。

### 反射代换：把区间绕中点翻转

设积分区间为 $[a,b]$，其中点为

$$
m=\frac{a+b}{2}.
$$

定义关于中点的反射

$$
R(x)=a+b-x.
$$

它把 $a$ 与 $b$ 互换，并满足 $R(R(x))=x$。因为

$$
\frac{x+(a+b-x)}2=m,
$$

$x$ 与 $a+b-x$ 关于直线 $x=m$ 对称。

从原图像上任取一点

$$
P=(t,f(t)).
$$

左右翻转只改变横坐标，不改变高度。若镜像点的横坐标为 $x$，则

$$
x=a+b-t,
\qquad
t=a+b-x.
$$

所以镜像图像对应的新函数为

$$
\boxed{g(x)=f(a+b-x)}.
$$

只有当 $f(a+b-x)=f(x)$ 时，翻转后才仍是同一个函数；一般情况下，$f$ 与 $g$ 是两个不同但互为镜像的函数。

在定积分

$$
\int_a^b f(a+b-x)\,dx
$$

中令 $u=a+b-x$。此时

$$
x:a\to b,
\qquad
u:b\to a,
\qquad
dx=-du.
$$

上下限反转与微分中的负号相消，因此

$$
\boxed{
\int_a^bf(x)\,dx
=
\int_a^bf(a+b-x)\,dx
}.
$$

这条恒等式不要求 $f$ 关于区间中点对称；它只说明，把一张图像关于区间中点翻转后，完整区间上的定积分不变。

可使用[反射代换与镜像积分 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=reflection-substitution)观察一个点怎样翻转，以及镜像前后的积分怎样逐段对应。

#### 奇偶函数是反射代换的特殊情形

在对称区间 $[-c,c]$ 上，反射变成 $R(x)=-x$，所以

$$
\int_{-c}^{c}f(x)\,dx
=
\int_0^c[f(x)+f(-x)]\,dx.
$$

若 $f$ 为偶函数，则

$$
\boxed{
\int_{-c}^{c}f(x)\,dx
=
2\int_0^cf(x)\,dx
}.
$$

若 $f$ 为奇函数，则

$$
\boxed{
\int_{-c}^{c}f(x)\,dx=0
}.
$$

奇偶函数积分不是一套孤立技巧，而是区间中点为 $0$ 时反射代换的两个特殊结果。

#### 常见的三角函数镜像

在 $[0,\pi/2]$ 上，

$$
\sin\left(\frac\pi2-x\right)=\cos x,
\qquad
\cos\left(\frac\pi2-x\right)=\sin x,
$$

因此

$$
\int_0^{\pi/2}
\Phi(\sin x,\cos x)\,dx
=
\int_0^{\pi/2}
\Phi(\cos x,\sin x)\,dx.
$$

在 $[0,\pi]$ 上，

$$
\sin(\pi-x)=\sin x,
\qquad
\cos(\pi-x)=-\cos x.
$$

所以 $\Phi(\sin x)$ 关于 $x=\pi/2$ 对称，而 $\cos x\,\Psi(\sin x)$ 在反射后变号，从而

$$
\int_0^\pi\cos x\,\Psi(\sin x)\,dx=0.
$$

#### 反射后相加

若

$$
I=\int_a^bf(x)\,dx,
$$

则反射代换同时给出

$$
I=\int_a^bf(a+b-x)\,dx.
$$

将两式相加可得

$$
\boxed{
I
=
\frac12
\int_a^b[f(x)+f(a+b-x)]\,dx
}.
$$

若反射前后的两项之和为常数 $C$，则

$$
I=\frac{C(b-a)}2.
$$

#### 2022 年证明题 2

设 $f$ 是以 $\pi$ 为周期的连续函数，证明

$$
\int_0^{2\pi}(\sin x+x)f(x)\,dx
=
\int_0^\pi(2x+\pi)f(x)\,dx.
$$

先按一个周期把左侧拆成两段：

$$
\begin{aligned}
I
&=
\int_0^\pi(\sin x+x)f(x)\,dx\\
&\quad+
\int_\pi^{2\pi}(\sin x+x)f(x)\,dx.
\end{aligned}
$$

对第二段令 $x=t+\pi$。由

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

两段已经位于同一区间。把哑变量统一写回 $x$ 后相加：

$$
\begin{aligned}
I
&=
\int_0^\pi
[(\sin x+x)+(-\sin x+x+\pi)]f(x)\,dx\\
&=
\boxed{
\int_0^\pi(2x+\pi)f(x)\,dx
}.
\end{aligned}
$$

这里使用的是周期平移，而不是关于中点的反射；二者共享同一种处理结构：先把对应部分变换到同一区间，再比较并合并。

#### 总结练习：保留镜像不变的部分

设 $f$ 在 $[0,1]$ 上连续。

1. 证明

   $$
   \int_0^\pi x f(\sin x)\,dx
   =
   \frac\pi2
   \int_0^\pi f(\sin x)\,dx;
   $$

2. 计算

   $$
   \int_0^\pi
   \frac{x\sin x}{2-\sin^2x}\,dx.
   $$

第一问中，记

$$
I=\int_0^\pi x f(\sin x)\,dx.
$$

作反射代换 $x=\pi-t$。因为 $\sin(\pi-t)=\sin t$，所以

$$
I
=
\int_0^\pi(\pi-t)f(\sin t)\,dt.
$$

与原式相加：

$$
2I
=
\pi\int_0^\pi f(\sin x)\,dx,
$$

从而得到第一问结论。

第二问取

$$
f(t)=\frac{t}{2-t^2}.
$$

由第一问，原积分等于

$$
\frac\pi2
\int_0^\pi
\frac{\sin x}{2-\sin^2x}\,dx.
$$

再令 $u=\cos x$：

$$
\begin{aligned}
\int_0^\pi
\frac{\sin x}{2-\sin^2x}\,dx
&=
\int_{-1}^{1}\frac{du}{1+u^2}\\
&=
\frac\pi2.
\end{aligned}
$$

因此

$$
\boxed{
\int_0^\pi
\frac{x\sin x}{2-\sin^2x}\,dx
=
\frac{\pi^2}{4}
}.
$$

题目给出 $f$ 在 $[0,1]$ 上连续，足以保证相关定积分存在；实际证明只需要 $f(\sin x)$ 在 $[0,\pi]$ 上可积。

### 平面曲线的弧长

T05 已经建立了直角坐标下的弧微分

$$
ds=\sqrt{1+[f'(x)]^2}\,dx.
$$

定积分阶段只需确定整段曲线由哪个变量描绘，再把每一小段长度沿完整参数区间累加。

弧长没有正负抵消。反向重新参数化时，坐标导数同时变号，但速度大小不变。应用弧长公式时，应按递增参数区间积分，不能只交换同一个非负被积函数的上下限。

#### 三种表示下的弧长公式

若曲线由直角坐标方程

$$
y=f(x),
\qquad
a\leq x\leq b
$$

给出，则

$$
\boxed{
L
=
\int_a^b\sqrt{1+[f'(x)]^2}\,dx
}.
$$

若曲线由参数方程

$$
x=\varphi(t),
\qquad
y=\psi(t),
\qquad
\alpha\leq t\leq\beta
$$

给出，则

$$
\boxed{
L
=
\int_\alpha^\beta
\sqrt{[\varphi'(t)]^2+[\psi'(t)]^2}\,dt
}.
$$

若曲线由极坐标方程

$$
r=r(\theta),
\qquad
\alpha\leq\theta\leq\beta
$$

给出，则

$$
\boxed{
L
=
\int_\alpha^\beta
\sqrt{r^2(\theta)+[r'(\theta)]^2}\,d\theta
}.
$$

后三者的共同本质是计算平面运动的速度大小：

$$
\frac{ds}{dt}
=
\sqrt{
\left(\frac{dx}{dt}\right)^2
+
\left(\frac{dy}{dt}\right)^2
}.
$$

#### 弧长题的识别与处理

1. 识别题目使用直角坐标、参数方程还是极坐标；
2. 写清参数变化区间，并检查该区间是否恰好描绘目标曲线一次；
3. 写出相应的 $ds$，注意根式化简后可能出现绝对值；
4. 若曲线具有对称性，可先计算一部分再乘相应倍数；
5. 完成定积分并核对结果应为非负长度。

#### 教材第 189 页例 9：悬链线

求悬链线

$$
y=a\cosh\frac{x}{a}
=
\frac a2(e^{x/a}+e^{-x/a})
$$

从 $x=-b$ 到 $x=b$ 的一段弧长。

记

$$
\sinh u=\frac{e^u-e^{-u}}2.
$$

由

$$
y'=\sinh\frac{x}{a},
\qquad
1+\sinh^2u=\cosh^2u,
$$

且 $\cosh u>0$，得到

$$
ds=\cosh\frac{x}{a}\,dx.
$$

因此

$$
\begin{aligned}
L
&=
\int_{-b}^{b}\cosh\frac{x}{a}\,dx\\
&=
\boxed{2a\sinh\frac ba}.
\end{aligned}
$$

#### 选做：教材第 192 页习题 5-6 第 12 题（3）——星形线

求星形线

$$
x=a\cos^3t,
\qquad
y=a\sin^3t,
\qquad a>0
$$

的全长。

曲线关于两坐标轴对称，只计算第一象限 $0\leq t\leq\pi/2$：

$$
\frac{dx}{dt}=-3a\cos^2t\sin t,
\qquad
\frac{dy}{dt}=3a\sin^2t\cos t.
$$

在第一象限内 $\sin t,\cos t\geq0$，所以

$$
\begin{aligned}
ds
&=
3a\sin t\cos t\,dt,\\
L_{1/4}
&=
3a\int_0^{\pi/2}\sin t\cos t\,dt
=
\frac{3a}{2}.
\end{aligned}
$$

故全长为

$$
\boxed{L=6a}.
$$

#### 2022 年计算题 7：心形线周长

求心形线

$$
r=1-\cos\theta
$$

的周长。

$0\leq\theta\leq2\pi$ 恰好描绘曲线一周，并且 $r'=\sin\theta$。因此

$$
\begin{aligned}
L
&=
\int_0^{2\pi}
\sqrt{(1-\cos\theta)^2+\sin^2\theta}\,d\theta\\
&=
\int_0^{2\pi}
2\left|\sin\frac\theta2\right|d\theta.
\end{aligned}
$$

因为 $0\leq\theta/2\leq\pi$，所以绝对值内非负：

$$
L
=
2\int_0^{2\pi}\sin\frac\theta2\,d\theta
=
\boxed{8}.
$$

#### 机动阅读：2025 年应用题 1 第（1）问

求曲线

$$
y=1-\ln\cos x,
\qquad
0\leq x\leq\frac\pi6
$$

的弧长。

因为 $y'=\tan x$，并且该区间内 $\cos x>0$，所以

$$
\sqrt{1+\tan^2x}=|\sec x|=\sec x.
$$

从而

$$
\begin{aligned}
L
&=
\int_0^{\pi/6}\sec x\,dx\\
&=
\left.\ln(\sec x+\tan x)\right|_0^{\pi/6}\\
&=
\boxed{\frac12\ln3}.
\end{aligned}
$$

### 变力沿直线做功

恒力沿直线做功为 $W=Fs$。当力随位置变化时，在很短的位移 $dx$ 上，用当前位置的力近似这一小段内的力：

$$
dW=F(x)\,dx.
$$

沿完整运动区间累加得到

$$
\boxed{
W=\int_a^bF(x)\,dx
}.
$$

这里的 $F(x)$ 是力在运动方向上的分量。若力与运动方向相反，力所做的功为负；题目若问“克服阻力或弹力所做的功”，通常求的是外力所做的正功。

#### 已知位置相关的力时怎样建模

1. 选择位置变量，并统一长度单位；
2. 写出沿运动方向的力 $F(x)$；
3. 写出功微元 $dW=F(x)dx$；
4. 用实际起止位置确定积分限；
5. 核对结果的单位为焦耳。

#### 教材第 193 页例 1：弹簧做功

弹簧的弹性系数为

$$
k=10^5\ \mathrm{N/m}.
$$

将弹簧拉长 $0.05\ \mathrm m$，求克服弹力所做的功。

缓慢拉伸时，外力大小为 $kx$，因此

$$
\begin{aligned}
W
&=
\int_0^{0.05}10^5x\,dx\\
&=
\boxed{125\ \mathrm J}.
\end{aligned}
$$

#### 选做：教材第 195 页习题 5-7 第 2 题

弹簧自然长度为 $0.6\ \mathrm m$，$10\ \mathrm N$ 的力使它伸长到 $1\ \mathrm m$。求把弹簧从 $0.9\ \mathrm m$ 拉到 $1.1\ \mathrm m$ 所做的功。

长度为 $1\ \mathrm m$ 时，形变量为 $0.4\ \mathrm m$，所以

$$
k=\frac{10}{0.4}=25\ \mathrm{N/m}.
$$

起止形变量分别为 $0.3\ \mathrm m$ 与 $0.5\ \mathrm m$，故

$$
\begin{aligned}
W
&=
\int_{0.3}^{0.5}25x\,dx\\
&=
\boxed{2\ \mathrm J}.
\end{aligned}
$$

#### 2021 年应用题 2

拉伸某弹簧 $1\ \mathrm{cm}$ 需要 $3\ \mathrm N$ 的力，求把它拉伸 $4\ \mathrm{cm}$ 所做的功。

统一换成国际单位制：

$$
k=\frac{3}{0.01}=300\ \mathrm{N/m}.
$$

因此

$$
W
=
\int_0^{0.04}300x\,dx
=
\boxed{0.24\ \mathrm J}.
$$

#### 机动阅读：点电荷的电场力做功

设场源电荷 $q>0$，且 $0<a<b$。单位正电荷从距场源 $r=a$ 处沿径向移动到 $r=b$ 处。若电场力大小为

$$
F(r)=\frac{kq}{r^2},
$$

则

$$
\begin{aligned}
W
&=
\int_a^b\frac{kq}{r^2}\,dr\\
&=
kq\left(\frac1a-\frac1b\right).
\end{aligned}
$$

这里没有新的积分方法，变化的只是物理定律给出的 $F(r)$。

### 本课结论

- **反射代换**把 $x$ 换成 $a+b-x$。若两处的函数值相同，只需算半个区间。若两处函数值互为相反数，整个积分为零。
- **曲线弧长**沿曲线累加 $ds$。先选好坐标或参数，再检查是否重复描线。
- **变力做功**沿位移累加 $dW=F(x)\,dx$，其中 $F(x)$ 是力在所选坐标方向上的分量。

## 第六次课：抽水做功、水压力、引力与无穷区间上的广义积分

同一池水，抽到池口要算水的重量和提升距离，留在池中则要算池壁上每一块面积受到的压力。两次都沿水平方向切，切出的对象有什么区别？

### 抽水做功：每一层水要抬多高

长 $L$、宽 $B$、深 $H$ 的长方体游泳池装满水。设水的密度为 $\rho$，重力加速度为 $g$。忽略能量损失，求把水全部抽到池口所需的功。

**进水口在池底，为什么只算水面到池口的高度差？** 设当前水面在池口下方 $h$ 处，池中水深为 $H-h$。想象在池底接一根向上开口的透明竖管。即使不开泵，水也会在管内上升到与池中水面齐平的位置。

水面和出水口都与大气相通。忽略损耗和动能变化，池底的水压能提供相当于提升 $H-h$ 的能量。水从池底升到池口总共上升 $H$，抽水机还需补上的高度差为

$$
H-(H-h)=h.
$$

**怎样按水位变化算功？** 水面下降 $dh$，抽出的水量恰好等于一层厚为 $dh$、底面积为 $LB$ 的水的体积。这部分水的体积、重量和抽水机所需做的功依次为

$$
dV=LB\,dh,\qquad dG=\rho gLB\,dh,\qquad dW=h\,dG.
$$

从满池到抽空，$h$ 从 $0$ 增至 $H$，所以

$$
W=\rho gLB\int_0^H h\,dh=\frac12\rho gLBH^2.
$$

这里每层等厚的水一样重。用整池水的重量 $\rho gLBH$ 乘以平均提升距离 $H/2$，恰好得到相同的结果。

#### 容器形状或出口位置改变时

1. 标出水实际占据的高度区间 $[y_1,y_2]$。
2. 在高度 $y$ 处横切，由截面积 $A(y)$ 得到薄层的重量 $\rho gA(y)\,dy$。
3. 用出口高度减去 $y$，得到提升距离 $D(y)$。逐层相加，

$$
W=\rho g\int_{y_1}^{y_2}A(y)D(y)\,dy.
$$

#### 教材第 193 页例 2：圆柱形水池

圆柱形水池深 $4\ \mathrm m$、底面半径 $10\ \mathrm m$，池中装满水。求把水全部抽到池口所需的功。取

$$
\rho=10^3\ \mathrm{kg/m^3},
\qquad
g=10\ \mathrm{N/kg}.
$$

令 $x$ 为水层到池口的深度，则

$$
dV=100\pi\,dx,
\qquad
\rho g\,dV=10^6\pi\,dx,
\qquad
D(x)=x.
$$

因此

$$
W
=
\int_0^4 10^6\pi x\,dx
=
\boxed{8\pi\times10^6\ \mathrm J}.
$$

#### 2023 年选择题 5：旋转抛物面容器

容器外表面由

$$
y=x^2,
\qquad
0\leq x\leq1
$$

绕 $y$ 轴旋转而成，容器盛满水。将水全部抽到容器顶部，判断功的积分表达式。

高度为 $y$ 时，水层半径为 $x=\sqrt y$，所以

$$
A(y)=\pi x^2=\pi y,
\qquad
D(y)=1-y.
$$

因此

$$
\boxed{
W
=
\rho g\int_0^1\pi y(1-y)\,dy
}.
$$

对应选项为 $\mathrm D$。

打开[抽水做功 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=pumping-work)，从容器口向下量 $h=1-y$。随着水面下降，提升距离变大，水层的截面积却变小。比较两种问法。

- **每次抽出等体积的水**，水的重量相同，提升距离越大，所需的功越多。
- **每次让水面下降同样微小的高度**，水层的重量也在变。单位下降高度所需的功为
  $$
  \frac{dW}{dh}=\rho g\pi h(1-h).
  $$
  它在 $h=1/2$ 时最大。此时水位降到一半，剩余水量只有满水时的四分之一。

#### 阅读材料：抽水做功里藏着等差数列

长方体水池和圆柱形水池都装满水，出水口都在池口。对其中任意一个水池，**把水位从满水降到半高，做的功占抽空整池水所需功的几分之几？**

设水平截面积恒为 $S$，水面从池口下降了 $h$。忽略能量损失，看看同一个结果怎样从三种角度得到。

**分层求和。** 把原来位于池口以下深度 $0$ 到 $h$ 的水均分成 $n$ 层，每层厚 $\Delta h=h/n$，重 $\rho gS\Delta h$。每层的重心恰好在这一层的正中间，到池口的距离依次为

$$
\frac12\Delta h,\quad \frac32\Delta h,\quad \ldots,\quad
\frac{2n-1}{2}\Delta h.
$$

各层一样重，提升距离成等差数列，所以各层所需的功也成等差数列。用首末两项的平均数乘以项数，得到

$$
\begin{aligned}
W(h)
&=\rho gS(\Delta h)^2
  \left(\frac12+\frac32+\cdots+\frac{2n-1}{2}\right)\\
&=\rho gS(\Delta h)^2\frac{n^2}{2}
=\frac12\rho gSh^2.
\end{aligned}
$$

**连续累加。** 用 $s$ 表示从池口向下量的深度。等厚的水层越靠下，提升距离越大，单位深度所需的功随 $s$ 线性增长。

$$
W(h)=\rho gS\int_0^h s\,ds=\frac12\rho gSh^2.
$$

为什么前面求和时，连取极限这一步都省了？画出直线 $y=s$，在每一小段上，用中点处的函数值作矩形的高。矩形多算和少算的两个小三角形恰好全等。因此按各层重心求和，**无论分几层都能得到精确值**。

**从整体看重心。** 这部分水的重心在池口下方 $h/2$ 处，直接用总重量乘以重心提升的距离，

$$
W(h)=\underbrace{\rho gSh}_{\text{总重量}}
\cdot\underbrace{\frac h2}_{\text{重心提升的距离}}.
$$

这就看出了平方的来历。水面下降的距离加倍，抽出的水量加倍，平均提升距离也加倍，所需的功就变为原来的四倍。所以**抽出前一半的水只用了总功的四分之一，后一半却要用掉四分之三**。

**从数列求和到定积分。** 把熟悉的求和公式和积分公式并排看，还能发现同样的规律。

| 累加的对象 | 离散求和 | 连续积分 |
| --- | --- | --- |
| 常数 | $\displaystyle\sum_{k=1}^n 1=n$ | $\displaystyle\int_0^n 1\,dx=n$ |
| 一次幂 | $\displaystyle\sum_{k=1}^n k=\frac{n(n+1)}2$ | $\displaystyle\int_0^n x\,dx=\frac{n^2}2$ |
| 平方 | $\displaystyle\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}6$ | $\displaystyle\int_0^n x^2\,dx=\frac{n^3}3$ |

表中把 $[0,n]$ 分成 $n$ 个单位区间，每段都取右端点。求和与积分的结果一般有差别，但把中间一列展开，**最高次项恰好就是右边的积分**。

为什么连最高次项的系数都一样？以平方和为例，除以 $n^3$，就能认出 $[0,1]$ 上的积分和。

$$
\frac{1^2+2^2+\cdots+n^2}{n^3}
=\sum_{k=1}^n\left(\frac{k}{n}\right)^2\frac1n
\longrightarrow \int_0^1 x^2\,dx=\frac13.
$$

左边的低次项除以 $n^3$ 后都趋于零，留下的正是 $n^3$ 的系数 $\frac13$。

再看上面的旋转抛物面容器。深度为 $s$ 处的截面积是 $\pi(1-s)$，等厚的水层越往下越轻。水面从池口下降 $h$ 时，

$$
W(h)=\rho g\pi\int_0^h s(1-s)\,ds
=\rho g\pi\left(\frac{h^2}{2}-\frac{h^3}{3}\right),
\qquad 0\le h\le 1.
$$

提升距离随深度线性增加，截面积随深度线性减小。两者相乘产生了 $s^2$ 项，累加后，功的表达式里就出现了 $h^3$ 项。

#### 选做难题：教材第 196 页习题 5-7 第 5 题——球形水箱

半径为 $3\ \mathrm m$ 的球形水箱装有半箱水，要把水抽到水箱顶部上方 $7\ \mathrm m$ 处，求所需的功。

以球心为原点、竖直向上为 $y$ 轴。水位于 $-3\leq y\leq0$，出口位于 $y=3+7=10$。由球面截面的圆方程可得

$$
A(y)=\pi(9-y^2),
\qquad
D(y)=10-y.
$$

所以

$$
\begin{aligned}
W
&=
\rho g\pi
\int_{-3}^{0}(9-y^2)(10-y)\,dy\\
&=
\boxed{\frac{801}{4}\pi\rho g}.
\end{aligned}
$$

长度采用米、$\rho$ 与 $g$ 采用国际单位制时，结果单位为焦耳。

### 水压力：同一池水对一面长墙的作用

现在把水留在池中，求一面长为 $L$ 的竖直池壁所受的水压力。两侧大气压相互抵消，水面下深度 $h$ 处的压强为 $p(h)=\rho gh$。

沿墙面竖着取一条窄带，带内压强仍然从零变到 $\rho gH$。**横着取一条窄带，同一条带上的压强近似相同**。这条窄带的面积是 $dA=L\,dh$，受到的压力为

$$
dF=p(h)\,dA=\rho ghL\,dh.
$$

水对整面墙的作用力都垂直于墙面，方向相同，故

$$
F=\rho gL\int_0^H h\,dh=\frac12\rho gLH^2.
$$

| 同一深度 $h$ | 取出的对象 | $h$ 的含义 | 累加的量 |
| --- | --- | --- | --- |
| 抽水 | 体积为 $LB\,dh$ 的水层 | 提升距离 | $dW=\rho gLB\,dh\cdot h$，单位为焦耳 |
| 池壁受力 | 面积为 $L\,dh$ 的窄带 | 决定压强的水深 | $dF=\rho gh\cdot L\,dh$，单位为牛顿 |

**如果只把出水口升高 $2\,\mathrm m$**，抽水时每一层水都要多提升 $2\,\mathrm m$，功的增加量等于整池水的重量乘以 $2\,\mathrm m$。同样水位下，池壁所受的压力不变。

#### 竖直平板的水压力怎样计算

1. 从水面向下量深度，找出浸水部分最浅和最深的位置 $h_1,h_2$。
2. 在深度 $h$ 处横切，从轮廓求出条宽 $w(h)$，面积为 $dA=w(h)\,dh$。
3. 乘以该深度处的压强，再沿深度积分，

$$
F=\rho g\int_{h_1}^{h_2}h\,w(h)\,dh.
$$

#### 2022 年选择题 7

宽 $a\ \mathrm m$、高 $h\ \mathrm m$ 的矩形闸门竖直放入水中，上沿与水面平齐，求一侧所受水压力的积分表达式。

深度为 $x$ 处有

$$
p(x)=\rho gx,
\qquad
dA=a\,dx.
$$

所以

$$
\boxed{
F
=
\rho g\int_0^h ax\,dx
=
\frac12\rho gah^2
}.
$$

对应选项为 $\mathrm A$。

若把闸门再向下平移 $2\,\mathrm m$，宽度仍为 $a$，水深范围改为 $[2,2+h]$，于是 $F=\rho ga\int_2^{2+h}x\,dx$。

#### 教材第 194—195 页例 4：半圆端面

半径为 $R$ 的圆柱形水桶横放并盛有半桶水。记 $\gamma=\rho g$，求一个端面所受的水压力。

从水面所在的水平直径向下取深度 $x$。窄条的半宽与深度 $x$ 构成直角三角形的两条直角边，由 $(w/2)^2+x^2=R^2$ 得

$$
w(x)=2\sqrt{R^2-x^2},
\qquad
0\leq x\leq R.
$$

因此

$$
\begin{aligned}
F
&=
2\gamma
\int_0^R x\sqrt{R^2-x^2}\,dx\\
&=
\boxed{\frac{2\gamma R^3}{3}}.
\end{aligned}
$$

若按通常向上的 $y$ 轴计量，桶底和水面的纵坐标分别为 $-R,0$。水深为 $-y$，同一个压力可写成

$$
F=2\gamma\int_{-R}^0(-y)\sqrt{R^2-y^2}\,dy
=\frac{2\gamma}{3}\left[(R^2-y^2)^{3/2}\right]_{-R}^0
=\frac{2\gamma R^3}{3}.
$$

打开[半圆端面上的水压力 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=water-pressure)，将水桶转到正对端面，观察水平水层与端面相交时留下的窄条。第七次课会用两种坐标描述同一条窄带。

#### 教材第 196 页习题 5-7 第 8 题：翻转三角形平板

高为 $a$、底为 $b$ 的三角形平板竖直插入水中。按教材图意，第一次底边与水面重合、顶点向下；翻转后顶点与水面重合、底边向下。求翻转后的水压力是原来的几倍。

翻转后较宽的一端在深水处，预计压力更大。两次的最上端都贴着水面，这一条件决定了积分区间。由相似三角形，第一次放置时深度 $x$ 处的宽度为

$$
w_1(x)=b\left(1-\frac xa\right),
\qquad
0\leq x\leq a.
$$

所以

$$
F_1
=
\rho g
\int_0^a
xb\left(1-\frac xa\right)dx
=
\frac16\rho gba^2.
$$

翻转后，深度 $x$ 处的宽度为

$$
w_2(x)=\frac ba x,
$$

于是

$$
F_2
=
\rho g
\int_0^a x\frac ba x\,dx
=
\frac13\rho gba^2.
$$

因此

$$
\boxed{F_2=2F_1}.
$$

若不说明平板两次的入水深度，就无法仅凭形状确定这个比值。

#### 2025 年应用题 1 第（2）问：游泳池四壁的压力

游泳池宽 $4\,\mathrm m$、长 $10\,\mathrm m$、深 $2\,\mathrm m$，注满水，求游泳池四壁的压力。

任取一面宽为 $w$ 的竖直池壁。各量采用国际单位制，压力大小为

$$
F_w=\rho g\int_0^2 wh\,dh=2w\rho g.
$$

每面长墙承受 $20\rho g\,\mathrm N$，每面短墙承受 $8\rho g\,\mathrm N$。四壁不包括池底，四个力的大小之和为

$$
2F_{10}+2F_4=56\rho g\,\mathrm N.
$$

**如果改问合力**，相对两壁受到的水压力大小相等、方向相反，两对力分别抵消，合力为零。

### 细棒的引力：相加之前先看方向

水池相对两壁受到的力会相互抵消。求一根细棒对质点的引力时，也要先看各段细棒把质点拉向哪个方向。以下用 $\mu$ 表示单位长度的质量，用 $K$ 表示引力常数。

#### 教材第 195 页例 5：质点在细棒的中垂线上

长为 $l$、线密度为 $\mu$ 的均匀细棒，其中垂线上距中点 $a>0$ 处有质量为 $m$ 的质点 $M$。求细棒对 $M$ 的引力。

**先看方向。** 把细棒放在 $x$ 轴上，中点为原点 $O$，两端的横坐标分别为 $-l/2$ 和 $l/2$，质点 $M=(0,a)$。在中点两侧取对称的两小段，它们分别把 $M$ 拉向左下方和右下方。水平分量相互抵消，竖直分量都向下。

**分解一小段的引力。** 在 $Q=(x,0)$ 附近取长为 $dx$ 的一小段，质量为 $dm=\mu\,dx$。从 $M$ 指向 $Q$ 的向量为 $(x,-a)$，距离为 $r=\sqrt{x^2+a^2}$。将引力 $dF=Km\,dm/r^2$ 沿两个坐标轴分解，得到

$$
\begin{cases}
\displaystyle dF_x=dF\cdot\frac{x}{r}
=Km\mu\frac{x\,dx}{(x^2+a^2)^{3/2}},\\[6pt]
\displaystyle dF_y=dF\cdot\frac{-a}{r}
=-Km\mu\frac{a\,dx}{(x^2+a^2)^{3/2}}.
\end{cases}
$$

把 $x$ 换成 $-x$，水平分量变号，竖直分量不变。利用奇、偶函数在对称区间上的积分性质，

$$
\begin{aligned}
F_x&=Km\mu\int_{-l/2}^{l/2}\frac{x\,dx}{(x^2+a^2)^{3/2}}=0,\\
F_y&=-2Kma\mu\int_0^{l/2}\frac{dx}{(x^2+a^2)^{3/2}}.
\end{aligned}
$$

合力沿 $y$ 轴负方向指向细棒中点，大小为 $F=-F_y$。

**用三角代换计算。** 分母 $(x^2+a^2)^{3/2}$ 恰好是直角三角形 $MOQ$ 的斜边长 $r$ 的三次方。在右半根细棒上，取 $t=\angle OMQ$，就能用同一个角表示 $x$ 和 $r$。

1. **变量变换**。由 $\tan t=x/a$、$\cos t=a/r$，得 $x=a\tan t$、$r=a\sec t$。
2. **微元变换**。由 $dx=a\sec^2 t\,dt$，得
   $$
   \frac{dx}{(x^2+a^2)^{3/2}}
   =\frac{a\sec^2 t}{a^3\sec^3 t}\,dt
   =\frac{\cos t}{a^2}\,dt.
   $$
3. **积分区间变换**。当 $x$ 从 $0$ 增至 $l/2$ 时，$t$ 从 $0$ 增至 $\beta=\arctan\dfrac{l}{2a}$。

因此

$$
F=\frac{2Km\mu}{a}\int_0^\beta\cos t\,dt
=\frac{2Km\mu}{a}\sin\beta.
$$

当 $Q$ 位于右端点时，$\sin\beta=\dfrac{l/2}{\sqrt{a^2+l^2/4}}$，代回即得

$$
\boxed{F=\frac{Km\mu l}{a\sqrt{a^2+l^2/4}}}.
$$

#### 三种模型的比较

| 要求的量 | 从图上读什么 | 每一小份的贡献 |
| --- | --- | --- |
| 抽水的功 | 水平截面积、到出口的高度差 | 重量 $\times$ 提升距离 |
| 竖直平板受到的压力 | 水深、该深度的条宽 | 压强 $\times$ 窄带面积 |
| 细棒对质点的引力 | 每段的质量、距离和方向 | 沿同一坐标轴累加力的分量 |

#### 机动阅读：教材第 196 页习题 5-7 第 10 题（情形一）

仍用例 5 的细棒与质点。质点 $M$ 在细棒一端的垂线上，距该端 $a$。令细棒由 $x=0$ 延伸到 $x=l$，$M=(0,a)$。求细棒对质点的引力。

**与例 5 比较。** 从 $M$ 指向 $(x,0)$ 的向量仍为 $(x,-a)$，两个分量的表达式都不变。积分区间从 $[-l/2,l/2]$ 变为 $[0,l]$，各小段的水平分量都向右，合力指向右下方。分别累加得到

$$
\begin{aligned}
F_x
&=
Km\mu
\int_0^l
\frac{x\,dx}{(x^2+a^2)^{3/2}}
=
Km\mu
\left(\frac1a-\frac1{\sqrt{a^2+l^2}}\right),\\
F_y
&=
-Km\mu
\int_0^l
\frac{a\,dx}{(x^2+a^2)^{3/2}}
=
-\frac{Km\mu l}{a\sqrt{a^2+l^2}}.
\end{aligned}
$$

#### 机动阅读：教材第 196 页习题 5-7 第 11 题

半径为 $R$、圆心角为 $\varphi$、线密度为常数 $\mu$ 的圆弧形细棒，圆心 $M$ 处有质量为 $m$ 的质点，求细棒对质点的引力。

关于圆心角平分线成对选取质量元，垂直于角平分线的分量抵消。以角平分线为起始方向，令 $-\varphi/2\leq\theta\leq\varphi/2$，则

$$
dm=\mu R\,d\theta,
\qquad
dF=\frac{Km\mu}{R}\,d\theta.
$$

只累加角平分线方向的分量：

$$
\begin{aligned}
F
&=
\frac{Km\mu}{R}
\int_{-\varphi/2}^{\varphi/2}\cos\theta\,d\theta\\
&=
\boxed{
\frac{2Km\mu}{R}\sin\frac\varphi2
}.
\end{aligned}
$$

当 $0<\varphi<2\pi$ 时，引力从 $M$ 指向圆弧中点。若补成整圆，合力为零。

### 从不断加长的细棒到广义积分

#### 教材第 196 页习题 5-7 第 10 题（情形二）：质点在细棒的延长线上

均匀细棒长 $l$、线密度为 $\mu$。质量为 $m$ 的质点在细棒延长线上，到近端的距离为 $a>0$。求细棒对质点的引力。

**先画有限长的棒**：质点在左，细棒在右。每一小段都把质点向右拉，可以直接相加。由近端向右量 $x$，取长度 $dx$，则

$$
dm=\mu\,dx,\qquad r=a+x,\qquad
dF=K\frac{m\mu\,dx}{(a+x)^2}.
$$

因而

$$
F(l)=Km\mu\int_0^l\frac{dx}{(a+x)^2}
=Km\mu\left(\frac1a-\frac1{a+l}\right).
$$

**再延长远端**。保持近端位置和线密度不变，棒的质量 $\mu l$ 随 $l$ 无限增大。引力也在增加，却趋向有限值。改用到质点的距离 $r=a+x$，令 $b=a+l$ 表示远端距离，则

$$
\lim_{l\to+\infty}F(l)
=Km\mu\lim_{b\to+\infty}\int_a^b\frac{dr}{r^2}
=\frac{Km\mu}a.
$$

去掉常数因子 $Km\mu$，积分的极限记作 $\displaystyle\int_a^{+\infty}\frac{dr}{r^2}=\frac1a$。符号 $+\infty$ 表示有限上限 $b$ 不断向右移动的过程。

### 无穷区间上的广义积分（反常积分）

设 $f$ 在所讨论区间内的每个有限闭子区间上都可积。对只有一个无穷端点的情形，定义

$$
\begin{aligned}
\int_a^{+\infty}f(x)\,dx&=\lim_{b\to+\infty}\int_a^bf(x)\,dx,\\
\int_{-\infty}^bf(x)\,dx&=\lim_{\alpha\to-\infty}\int_\alpha^bf(x)\,dx.
\end{aligned}
$$

相应极限存在且有限时称广义积分**收敛**，其余情形称为**发散**。若 $F$ 是 $f$ 的原函数，且 $\lim_{b\to+\infty}F(b)$ 存在并有限，就可以写成 $[F(x)]_a^{+\infty}=\lim_{b\to+\infty}F(b)-F(a)$。

**机动阅读（教材第 196 页）**。固定点电荷 $q>0$ 对单位正电荷做功。沿径向从距场源 $a>0$ 处移到无穷远时，

$$
W=\lim_{b\to+\infty}\int_a^b\frac{kq}{r^2}\,dr=\frac{kq}a.
$$

#### 比较：对称截取与右端多取一个单位

先判断 $\displaystyle\int_0^{+\infty}x\,dx$ 的敛散性。对 $R>0$，右侧三角形的面积随 $R$ 无限增大，左侧的积分与它符号相反。

$$
\int_0^R x\,dx=\frac{R^2}{2}\to+\infty,\qquad
\int_{-R}^0 x\,dx=-\frac{R^2}{2}\to-\infty.
$$

两侧各自都发散。再看 $\displaystyle\int_{-\infty}^{+\infty}x\,dx$。如果始终让左右端点离原点一样远，两个三角形恰好抵消，

$$
\int_{-R}^R x\,dx=-\frac{R^2}{2}+\frac{R^2}{2}=0.
$$

把右端点多移一个单位，原来的两部分仍然抵消，但多出了一个宽为 $1$、两端高度分别为 $R$ 和 $R+1$ 的梯形。

$$
\int_{-R}^{R+1}x\,dx
=\int_{-R}^R x\,dx+\int_R^{R+1}x\,dx
=0+\frac{R+(R+1)}{2}
=R+\frac12\to+\infty.
$$

两次都让左端趋于 $-\infty$、右端趋于 $+\infty$，结果却不同。要使整个积分有确定的值，两端各自向外移动的快慢就不应影响结果。

#### 双侧无穷区间上的广义积分

固定一个有限点 $c$。当 $\alpha<c<\beta$ 时，

$$
\int_\alpha^\beta f(x)\,dx
=\int_\alpha^c f(x)\,dx+\int_c^\beta f(x)\,dx.
$$

第一段只随 $\alpha$ 变化，第二段只随 $\beta$ 变化。**当且仅当下面两个极限分别存在且有限时，整个广义积分收敛**，其值为

$$
\int_{-\infty}^{+\infty}f(x)\,dx
=\lim_{\alpha\to-\infty}\int_\alpha^c f(x)\,dx
+\lim_{\beta\to+\infty}\int_c^\beta f(x)\,dx.
$$

这样，无论两端各自怎样移向无穷远，两段之和都趋于同一个值。上例中左右两侧都没有有限极限，所以 $\displaystyle\int_{-\infty}^{+\infty}x\,dx$ 发散。

### 本课结论

- 同一深度的水层和池壁窄带可以分别用来计算功和压力。前者用重量乘提升距离，后者用压强乘受力面积。
- 求合力时，先利用对称性判断哪些分量抵消，再累加保留下来的分量。
- 无穷区间上的广义积分先在有限区间上计算，再对每个无穷端点分别取极限。左右两侧都收敛，整个积分才收敛。特定的截取方式可能掩盖发散。

## 第七次课：广义积分的收敛与计算

上次课把细棒无限延长，得到的引力仍然有限。反过来，即使区间只有一个单位长，曲线下方的面积也可能无限大。判断时，先在数轴上标出哪些位置需要取极限。

### 复习：同一池水，按水层算功还是按路程算功

#### 两桶水，竖着加与横着加

甲桶重 $10\,\mathrm N$，放在池口下方 $1\,\mathrm m$ 的台阶上。乙桶重 $20\,\mathrm N$，放在深 $3\,\mathrm m$ 的池底。把两桶水都提到池口，克服重力做多少功？

打开[两桶水与一池水 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=lifting-work)，选择“两桶水 · 按路程”。先把乙桶提到台阶处，再把两桶一起提到池口。下表每一格都记录一桶水在一段路上所做的功。

| 路段 | 甲桶 | 乙桶 | 按路程相加 |
| --- | ---: | ---: | ---: |
| 上段 $1\,\mathrm m$ | $10$ | $20$ | $30\,\mathrm J$ |
| 下段 $2\,\mathrm m$ | $0$ | $40$ | $40\,\mathrm J$ |
| 按桶相加 | $10\,\mathrm J$ | $60\,\mathrm J$ | $70\,\mathrm J$ |

- **竖着加**。固定一桶水，看它要提升多远。总功为 $10\times1+20\times3=70\,\mathrm J$。
- **横着加**。固定一段路，看有多重的水要经过。总功为 $(10+20)\times1+20\times2=70\,\mathrm J$。

#### 把两桶水换成一整池水

在 Demo 中点“停在 1 m”，再切换到“一池水 · 按路程”。紫线正好到达台阶，原来在台阶下方的水都要经过这里。继续向上，左右两侧的水也逐渐加入。图中用竖直提升来计算水增加的重力势能。

台阶上方的水深 $1\,\mathrm m$，下方的水深 $2\,\mathrm m$，上下两层各重 $20\,\mathrm{kN}$。每一段内的水平截面积都保持不变。

- **按水层算，取平均提升距离**。上层水的提升距离在 $0$ 到 $1\,\mathrm m$ 之间，平均为 $0.5\,\mathrm m$。下层水的提升距离在 $1$ 到 $3\,\mathrm m$ 之间，平均为 $2\,\mathrm m$。
- **按路程算，取平均经过的水重**。紫线从池底升到台阶，经过的水重从 $0$ 线性增至 $20\,\mathrm{kN}$，平均为 $10\,\mathrm{kN}$。再升到池口，水重从 $20$ 线性增至 $40\,\mathrm{kN}$，平均为 $30\,\mathrm{kN}$。

$$
\begin{aligned}
\text{按水层}\quad W&=20\times0.5+20\times2=50\,\mathrm{kJ},\\
\text{按路程}\quad W&=30\times1+10\times2=50\,\mathrm{kJ}.
\end{aligned}
$$

#### 截面积随深度变化时，两种积分怎样写

设池深为 $H$，水的密度为 $\rho$，总质量为 $M$。从池口向下量深度 $h$，在抽水前的图上画一条水平线。把水全部提升到池口，忽略能量损失和动能变化。

深度 $h$ 处的水要提升的距离为 $h$。记水平截面积为 $S(h)$，水平线**上方**的水的质量为 $m(h)$，则

$$
m(h)=\rho\int_0^h S(t)\,dt,\qquad m(0)=0,\quad m(H)=M.
$$

**按水层算**。取深度 $h$ 到 $h+\Delta h$ 之间的水，质量为 $m(h+\Delta h)-m(h)$，提升距离都接近 $h$。在 $S$ 连续处，$m'(h)=\rho S(h)$。这一层的质量微元为 $dm=m'(h)\,dh$，所以

$$
dW=g\,dm\cdot h,\qquad W=g\int_0^H h\,m'(h)\,dh.
$$

**按路程算**。原来在水平线下方的水都要经过这条线，质量为 $M-m(h)$。把各段路从池口向下依次相加，$dh$ 表示这一小段路的长度，所以

$$
dW=g[M-m(h)]\,dh,\qquad W=g\int_0^H[M-m(h)]\,dh.
$$

在池口附近，**一层水**几乎不用提升，而**一小段路**几乎全池水都要经过。同一深度处，两种算法算的是不同的贡献。

#### 分部积分为什么能把两种算法联系起来

取 $u=h$，$dv=m'(h)\,dh$，则 $du=dh$，可取 $v=m(h)$。于是

$$
\begin{aligned}
W&=g\int_0^H h\,m'(h)\,dh\\
 &=g\bigl[h\,m(h)\bigr]_0^H-g\int_0^H m(h)\,dh\\
 &=gHM-g\int_0^H m(h)\,dh\\
 &=g\int_0^H[M-m(h)]\,dh.
\end{aligned}
$$

第一项 $gHM$ 先让全部的水走完全程。每经过一小段路，就要扣掉原本在它上方的水被多算的功 $g\,m(h)\,dh$。回到两桶水，这相当于先让两桶都走 $3\,\mathrm m$，再扣掉甲桶多走的 $2\,\mathrm m$，即 $(10+20)\times3-10\times2=70\,\mathrm J$。

阶梯池在台阶处的截面积发生跳变，可以在台阶上下分别做分部积分。$m(h)$ 在台阶处连续，两段在该处的边界项相互抵消。

### 复习：选好积分微元，怎样确定上下限

#### 教材第 194—195 页例 4：同一个半圆端面的两种扫法

半径为 $R$ 的圆柱形水桶横放，里面装了半桶水。求水对一个端面的压力。取圆心为原点，水面恰好经过圆心。在浸水的下半圆内画一条水平窄带。

**第一步，选积分微元。** 压强是单位面积所受的压力，所以要把受力面积分成小块，写出 $dF=p\,dA$。经过圆心的竖条无论多窄，上下两端的压强仍相差很大。改成水平窄带，同一深度的压强处处相等，带内压强的差异随厚度减小而趋于零。

打开[半圆端面上的水压力 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=water-pressure)，选“只看厚度”，固定窄带再切换坐标。向下量水深 $h$，向上量纵坐标 $y$。水面处两者都为零，水面以下有 $h=-y$。

**第二步，沿坐标增加的方向读上下限。** 这样，坐标增量就直接给出窄带的厚度。扫描起点的坐标写在下限，终点的坐标写在上限。

| 积分微元 | 扫描方向 | 起点 | 终点 | 只累加厚度 |
| --- | --- | --- | --- | --- |
| $dh$ | 向下 | 水面 $h=0$ | 桶底 $h=R$ | $\displaystyle\int_0^R 1\,dh=R$ |
| $dy$ | 向上 | 桶底 $y=-R$ | 水面 $y=0$ | $\displaystyle\int_{-R}^0 1\,dy=R$ |

坐标的正负和增量的正负要分开看。从 $y=-3R/4$ 移到 $y=-R/2$，两个纵坐标都为负，增量却是 $R/4$。如果坚持从水面向下扫，纵坐标减小，厚度就要写成 $dh=-dy$。仅累加厚度时，仍有

$$
\int_0^R dh=\int_0^{-R}(-dy)=\int_{-R}^0dy=R.
$$

**第三步，确定被积函数。** 设窄带的宽度为 $w(u)$，水的压强为 $p(u)$。宽度乘厚度得到面积，压强乘面积得到压力。于是

$$
dA=w(u)\,du,\qquad
dF=p(u)\,dA=\underbrace{p(u)w(u)}_{q(u)}\,du.
$$

由圆的方程，水平弦长是半弦长的两倍。记 $\gamma=\rho g$，水深分别写成 $h$ 和 $0-y$，就得到

$$
\begin{aligned}
F&=\int_0^R \underbrace{\gamma h}_{\text{压强}}
     \underbrace{2\sqrt{R^2-h^2}}_{\text{宽度}}\,dh\\[4pt]
 &=\int_{-R}^0 \underbrace{\gamma(-y)}_{\text{压强}}
     \underbrace{2\sqrt{R^2-y^2}}_{\text{宽度}}\,dy
 =\boxed{\frac{2\gamma R^3}{3}}.
\end{aligned}
$$

**可以用压强给窄带标位置吗？** 可以。水深 $h$ 与压强 $p=\gamma h$ 一一对应。若用 $w(h)$ 表示水深 $h$ 处的弦长，则窄带的厚度为 $dh=dp/\gamma$，所以

$$
F=\int_0^R\gamma h\,w(h)\,dh
=\int_0^{\gamma R}p\,w\!\left(\frac{p}{\gamma}\right)\frac{dp}{\gamma}.
$$

两次拆的都是同一块受力面积。用水深标位置更方便，因为水深的增量直接给出了窄带的厚度。

### 双侧无穷积分：两个端点独立移动

设 $f$ 在每个有限闭区间上可积。把两端的变化写在同一个极限里，得到

$$
\int_{-\infty}^{+\infty} f(x)\,dx
=\lim_{\substack{\alpha\to-\infty\\ \beta\to+\infty}}
\int_\alpha^\beta f(x)\,dx.
$$

这里要求左右端点无论各自走多快，都有同一个有限极限。取任意固定的有限点 $c$，左段只随 $\alpha$ 变化，右段只随 $\beta$ 变化。**两侧分别收敛时才能相加**，

$$
\int_{-\infty}^{+\infty} f(x)\,dx
=\lim_{\alpha\to-\infty}\int_\alpha^c f(x)\,dx
+\lim_{\beta\to+\infty}\int_c^\beta f(x)\,dx.
$$

#### 教材第 197 页例 1：为什么只算一边就够了

计算 $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}$。

在原点分开。被积函数是偶函数，因此对任意 $R>0$，

$$
\int_{-R}^0\frac{dx}{1+x^2}
=\int_0^R\frac{dx}{1+x^2}
=\arctan R.
$$

这条等式分别给出了左段、右段在长度为 $R$ 时的积分。无论哪一段，只要它自己的长度趋于无穷，积分就趋于 $\pi/2$。偶性让我们用一次计算证明两侧各自收敛。

$$
\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}
=\int_{-\infty}^0\frac{dx}{1+x^2}
+\int_0^{+\infty}\frac{dx}{1+x^2}
=\frac{\pi}{2}+\frac{\pi}{2}=\boxed{\pi}.
$$

#### 对照：对称截取也得到 π，原积分就收敛吗

在任意有限的对称区间 $[-R,R]$ 上，若被积函数可积，奇函数的积分恒为零，单看这个和无法判断每一侧是否收敛。偶函数的积分恰好等于右半段的两倍，能从这个和判断每一侧的敛散性。

把上次课的反例 $x$ 加到例 1 的被积函数上，得到 $f(x)=x+\dfrac{1}{1+x^2}$。它既非奇函数，也非偶函数。对称截取时，

$$
\int_{-R}^R f(x)\,dx
=\underbrace{\int_{-R}^R x\,dx}_{=0}
+\int_{-R}^R\frac{dx}{1+x^2}
=2\arctan R\longrightarrow\pi.
$$

结果和例 1 一样。但单看右侧，

$$
\int_0^R f(x)\,dx=\frac{R^2}{2}+\arctan R\longrightarrow+\infty.
$$

只要一侧发散，整个广义积分就发散。这里对称截取恰好把 $x$ 这一项在两侧的贡献抵消了。

#### 教材第 198 页例 2：有原函数也可能发散

判断 $\displaystyle\int_0^{+\infty}\arctan x\,dx$ 的敛散性。

**方法一，估计面积。** 当 $x\ge1$ 时，$\arctan x\ge\arctan 1=\pi/4$。在曲线下方，从 $1$ 到 $b$ 可以放进一个高为 $\pi/4$ 的矩形。

$$
\int_0^b\arctan x\,dx\ge\frac{\pi}{4}(b-1)\longrightarrow+\infty.
$$

当 $b\to+\infty$ 时，仅矩形的面积就会无限增大，故原积分发散。

**方法二，分部积分后比较无穷大量的阶。** 先在有限区间上计算，

$$
\begin{aligned}
I(b)&=\int_0^b\arctan x\,dx
=\left[x\arctan x\right]_0^b-\int_0^b\frac{x}{1+x^2}\,dx\\
&=b\arctan b-\frac12\ln(1+b^2).
\end{aligned}
$$

当 $b\to+\infty$ 时，两项都趋于 $+\infty$。要判断相减时主部会不会抵消，先比较两项的阶。

- 第一项中，$\arctan b\to\pi/2$，所以 $b\arctan b\sim\dfrac{\pi}{2}b$。
- 第二项中，先从 $1+b^2$ 提出 $b^2$，再用 T04 学过的 $\ln b\ll b$（教材第 100 页例 6），

  $$
  \frac12\ln(1+b^2)
  =\ln b+\underbrace{\frac12\ln\left(1+\frac1{b^2}\right)}_{\to\,0}
  \sim\ln b\ll b.
  $$

对数项比第一项低阶，无法抵消第一项的主部。因此

$$
I(b)\sim b\arctan b\sim\frac{\pi}{2}b\longrightarrow+\infty.
$$

### 无穷远处的幂函数与比较判别法

#### 教材第 198 页例 3

设 $a>0$，讨论

$$
\int_a^{+\infty}\frac{dx}{x^p}.
$$

- 当 $p=1$ 时，

  $$
  \int_a^b\frac{dx}{x}
  =
  \ln b-\ln a
  \to+\infty.
  $$

- 当 $p\neq1$ 时，

  $$
  \int_a^b\frac{dx}{x^p}
  =
  \frac{b^{1-p}-a^{1-p}}{1-p}.
  $$

  - 若 $p>1$，则 $b^{1-p}\to0$；
  - 若 $p<1$，则 $b^{1-p}\to+\infty$。

因此

$$
\boxed{
\begin{array}{c|c}
p>1 & \displaystyle\int_a^{+\infty}\frac{dx}{x^p}
\text{ 收敛}\\[6pt]
p\leq1 & \displaystyle\int_a^{+\infty}\frac{dx}{x^p}
\text{ 发散}
\end{array}
}
$$

并且在 $p>1$ 时，

$$
\boxed{
\int_a^{+\infty}\frac{dx}{x^p}
=
\frac{a^{1-p}}{p-1}
}.
$$

细棒引力对应 $p=2$。即使远端无限延伸，积分仍有有限值。

#### 推广到负无穷处

把曲线 $y=1/x^p$ 从正半轴关于 $y$ 轴翻折。横坐标变了号，曲线上的点到 $y$ 轴的距离仍为 $|x|$。负半轴上的曲线写成 $y=1/|x|^p$，对任意实数 $p$ 都有意义。

设 $b<0$，取 $R>|b|$。在 $[-R,b]$ 上令 $t=-x=|x|$，则 $dx=-dt$。当 $x$ 从 $-R$ 走到 $b$ 时，$t$ 从 $R$ 走到 $|b|$，于是

$$
\int_{-R}^b\frac{dx}{|x|^p}
=-\int_R^{|b|}\frac{dt}{t^p}
=\int_{|b|}^R\frac{dt}{t^p}.
$$

令 $R\to+\infty$，右侧就是例 3 中取 $a=|b|$ 的情形。**在正负无穷处，收敛条件相同**。

$$
\int_{-\infty}^b\frac{dx}{|x|^p}
=\begin{cases}
\dfrac{|b|^{1-p}}{p-1},& p>1 \quad\text{收敛}\\[6pt]
+\infty,& p\le1 \quad\text{发散}
\end{cases}
$$

#### 非负函数广义积分的比较判别法

**为什么只比较尾部？** 在例 3 中取 $a=1$，在 $x=R$ 处画一条竖线（$R>1$）。竖线右边一直延伸到正无穷的部分称为**尾部**。先取 $b>R$，有

$$
\int_1^b\frac{dx}{x^p}
=\underbrace{\int_1^R\frac{dx}{x^p}}_{\text{固定的有限面积}}
+\underbrace{\int_R^b\frac{dx}{x^p}}_{\text{尾部截到 }b\text{ 的面积}}.
$$

固定 $R$，让 $b\to+\infty$，整个积分是否收敛只取决于尾部面积是否有限。若积分收敛，再把竖线 $x=R$ 向右移，剩下的面积就趋于零。

**用发散的积分作比较。** 当 $p=1$ 时，曲线越来越低，但每次将右端点翻倍，新增的面积都一样大。

$$
\int_R^{2R}\frac{dx}{x}
=\int_{2R}^{4R}\frac{dx}{x}
=\int_{4R}^{8R}\frac{dx}{x}
=\ln 2.
$$

这样的面积有无穷多块，所以积分发散。当 $p<1$ 时，在 $x\ge1$ 上有 $1/x^p\ge1/x$，每块面积都至少为 $\ln 2$，积分也发散。

**低于 $1/x$ 就能保证收敛吗？** 不能。把曲线的高度减半，得到 $y=1/(2x)$。每块面积仍有 $(\ln 2)/2$，加起来仍然发散。

**用收敛的积分作比较。** 当 $p>1$ 时，例 3 给出的尾部面积为 $1/[(p-1)R^{p-1}]$。取 $p=2$，就能给例 1 的右侧积分找到一个上界。

$$
0\le\frac1{1+x^2}\le\frac1{x^2}\quad(x\ge1),
\qquad \int_R^{+\infty}\frac{dx}{x^2}=\frac1R.
$$

例 1 中从 $R$ 往右的面积至多为 $1/R$，所以右侧积分收敛。

**比较判别法。** 设 $f,g$ 在 $[a,+\infty)$ 的每个有限闭子区间上可积，从某个 $R\ge a$ 起满足 $0\le f(x)\le g(x)$。

- **小的发散，大的也发散。** 若 $\int_R^{+\infty}f(x)\,dx$ 发散，则 $\int_R^{+\infty}g(x)\,dx$ 发散。
- **大的收敛，小的也收敛。** 若 $\int_R^{+\infty}g(x)\,dx$ 收敛，则 $\int_R^{+\infty}f(x)\,dx$ 收敛。

为什么这个比较能保证极限存在？设较大的积分收敛。对每个 $b>R$，有

$$
0\le I(b)=\int_R^b f(x)\,dx
\le\int_R^b g(x)\,dx
\le\int_R^{+\infty}g(x)\,dx.
$$

由于 $f\ge0$，上限越往右，$I(b)$ 越大或保持不变。最右端的数给出了与 $b$ 无关的上界。先只取整数上限，由单调有界准则知数列 $I(n)$（$n\ge R$）收敛，记极限为 $L$。再取充分大的实数 $b$，选整数 $n$ 使 $n\le b<n+1$，于是

$$
I(n)\le I(b)\le I(n+1).
$$

当 $b\to+\infty$ 时，左右两端都趋于 $L$。由夹逼准则，$I(b)\to L$。这就证明了第二条，第一条是它的逆否命题。

#### 回到例 1：确认收敛后，用原函数的两个极限作差

由比较判别法，$\displaystyle\int_1^{+\infty}\frac{dx}{1+x^2}$ 收敛。补上 $[0,1]$ 上的普通定积分，再利用偶性，便知道两侧都收敛。

取 $F(x)=\arctan x$。在 $c$ 处分开，两段中出现的 $F(c)$ 恰好抵消，

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}
&=\left[F(c)-\lim_{\alpha\to-\infty}F(\alpha)\right]
 +\left[\lim_{\beta\to+\infty}F(\beta)-F(c)\right]\\
&=\left[\arctan x\right]_{-\infty}^{+\infty}
=\frac\pi2-\left(-\frac\pi2\right)=\boxed{\pi}.
\end{aligned}
$$

上下限处的两个无穷符号各代表一次独立的取极限。

### 无穷区间上的积分怎样计算

1. 先确认每个有限闭子区间上的积分都存在。若积分区间是 $(-\infty,+\infty)$，先在一个有限点拆开。此时若被积函数具有奇偶性，取分点 $0$，由一侧的结果判断另一侧的敛散性。
2. 用有限变量替代每个无穷端点。在有限区间上换元、分部积分或直接求原函数。只需判敛时，也可以将非负函数的尾部与已知的幂函数比较。
3. 分别取极限，只有每个极限都存在且有限，才能得到广义积分的值。

#### 教材第 200 页习题 5-8 第 1 题（1）（2）

比较

$$
\int_1^{+\infty}\frac{dx}{x^4},
\qquad
\int_1^{+\infty}\frac{dx}{\sqrt{x}}.
$$

由 $p$ 型积分结论，

$$
\int_1^{+\infty}\frac{dx}{x^4}
=
\boxed{\frac13},
$$

而

$$
\int_1^{+\infty}\frac{dx}{\sqrt{x}}
$$

对应 $p=\frac12\leq1$，因此发散。

#### 2023 年填空题 3：换元后用 $p$ 型积分

计算

$$
\int_2^{+\infty}
\frac{dx}{x(\ln x)^2}.
$$

先取有限上限 $b>2$。令 $u=\ln x$，则 $du=dx/x$，积分区间由 $[2,b]$ 变为 $[\ln 2,\ln b]$。于是

$$
\begin{aligned}
\int_2^b\frac{dx}{x(\ln x)^2}
&=\int_{\ln 2}^{\ln b}\frac{du}{u^2}\\
&=\frac1{\ln2}-\frac1{\ln b}.
\end{aligned}
$$

最后令 $b\to+\infty$，得到 $\boxed{1/\ln 2}$。

$\ln x$ 与 $dx/x$ 同时出现，令 $u=\ln x$，就得到了 $p=2$ 的积分。

#### 2024 年选择题 4

求 $\displaystyle\int_e^{+\infty}\frac{dx}{x\ln^2 x}$。

$$
\mathrm A.\ 0\qquad
\mathrm B.\ 1\qquad
\mathrm C.\ \frac12\qquad
\mathrm D.\ \text{不存在}
$$

与上题相比，只有下限从 $2$ 变为 $e$。同样令 $u=\ln x$，可得

$$
\lim_{b\to+\infty}\int_1^{\ln b}\frac{du}{u^2}
=\lim_{b\to+\infty}\left(1-\frac1{\ln b}\right)=1.
$$

选 $\boxed{\mathrm B}$。

#### 选做：教材第 200 页习题 5-8 第 1 题（3）

设 $a>0$，计算

$$
\int_0^{+\infty}e^{-ax}\,dx.
$$

由定义，

$$
\begin{aligned}
\int_0^{+\infty}e^{-ax}\,dx
&=
\lim_{b\to+\infty}
\left[-\frac1ae^{-ax}\right]_0^b\\
&=
\boxed{\frac1a}.
\end{aligned}
$$

### 无界函数的广义积分（瑕积分）

#### 教材第 198 页引例 2：同一条曲线的两端

曲线 $y=1/\sqrt{x}$、两条坐标轴和直线 $x=1$ 围成的开口曲边梯形，面积有多大？

在 $x=1$ 处把图分成两部分。向右看，曲线越来越低，面积却无限增大。向左看，曲线无限升高，先用 $x=\varepsilon$ 截去紧靠纵轴的窄带。

$$
\begin{aligned}
\text{右侧}\quad &\int_1^b\frac{dx}{\sqrt{x}}
=2\sqrt b-2\longrightarrow+\infty
&& (b\to+\infty),\\
\text{左侧}\quad &\int_\varepsilon^1\frac{dx}{\sqrt{x}}
=2-2\sqrt{\varepsilon}\longrightarrow 2
&& (\varepsilon\to0^+).
\end{aligned}
$$

所以所求面积为 $\boxed{2}$。把 $\varepsilon$ 从 $10^{-2}$ 减到 $10^{-4}$，截线的高度从 $10$ 增至 $100$，留在左边的面积 $2\sqrt{\varepsilon}$ 却从 $0.2$ 减至 $0.02$。只看曲线的高度，无法判断面积是否有限。

#### 瑕点在端点：从区间内部逼近

若在所考察的区间内，无论把某点附近的范围缩得多小，函数在其中仍然无界，就称该点为**瑕点**（奇点）。在这个点补上一个有限值，也改变不了附近无界的事实。

设 $a<b$，只有一个端点是瑕点，$f$ 在去掉该端点后的区间上连续。先把瑕点换成区间内的一个点，计算普通定积分，再让这个点逼近瑕点。

$$
\begin{aligned}
\text{左端 }a\quad &\int_a^b f(x)\,dx
=\lim_{u\to a^+}\int_u^b f(x)\,dx,\\[4pt]
\text{右端 }b\quad &\int_a^b f(x)\,dx
=\lim_{v\to b^-}\int_a^v f(x)\,dx.
\end{aligned}
$$

相应的单侧极限存在且有限时，称广义积分**收敛**，该极限就是积分值。否则称为**发散**。

#### 教材第 199 页例 4：被积函数无界，原函数有有限极限

设 $a>0$，计算 $\displaystyle\int_0^a\frac{dx}{\sqrt{a^2-x^2}}$。

右端 $a$ 是瑕点。取 $0<v<a$，利用 $\left(\arcsin\dfrac xa\right)'=1/\sqrt{a^2-x^2}$，有

$$
\begin{aligned}
\int_0^a\frac{dx}{\sqrt{a^2-x^2}}
&=\lim_{v\to a^-}\left[\arcsin\frac xa\right]_0^v\\
&=\lim_{v\to a^-}\arcsin\frac va
=\boxed{\frac\pi2}.
\end{aligned}
$$

最后能算 $\arcsin 1$，是因为原函数可以连续延伸到端点 $a$。被积函数在该点附近依然无界。

#### 教材第 199—200 页例 5：瑕点在区间内部

判断 $\displaystyle\int_{-1}^1\frac{dx}{x^2}$ 的敛散性。

若直接将两个端点代入 $-1/x$ 作差，会得到 $-1-1=-2$。曲线在横轴上方，即使积分收敛，结果也不可能为负。问题在于中途经过了瑕点 $0$，原函数只能在两侧分别使用。

一般地，若 $a<c<b$，$c$ 是瑕点，且 $f$ 在 $[a,c)$ 和 $(c,b]$ 上连续，就要考察两个独立的极限。两者都存在且有限时，才有

$$
\int_a^b f(x)\,dx
=\lim_{u\to c^-}\int_a^u f(x)\,dx
+\lim_{v\to c^+}\int_v^b f(x)\,dx.
$$

回到例 5，只看右侧就发现

$$
\int_\varepsilon^1\frac{dx}{x^2}
=\frac1\varepsilon-1\longrightarrow+\infty
\qquad(\varepsilon\to0^+).
$$

因此原积分发散。**证明收敛要检查每一侧，证明发散只需找到一处发散。**

### 同一个幂函数，为什么两端的收敛条件相反

#### 把零点附近的面积翻到无穷远处

从 $0$ 积到 $1$，$1/\sqrt{x}$ 的积分为 $2$，$1/x^2$ 的积分却发散。两条曲线靠近零点时都无限升高。能否用例 3 已经得到的无穷远处的判据，判断这里的面积是否有限？

**用竖条的高度换元。** 设 $p>0$，令 $y=x^{-p}$。当 $x\to0^+$ 时，$y\to+\infty$。先取 $0<\varepsilon<1$，在 $[\varepsilon,1]$ 上换元。由 $x=y^{-1/p}$ 得

$$
dx=-\frac1p y^{-1/p-1}\,dy.
$$

当 $x$ 从 $\varepsilon$ 增到 $1$ 时，高度 $y$ 从 $Y=\varepsilon^{-p}$ 降到 $1$。于是

$$
\begin{aligned}
\int_\varepsilon^1\frac{dx}{x^p}
&=\int_Y^1 y\left(-\frac1p y^{-1/p-1}\right)dy\\
&=\frac1p\int_1^Y\frac{dy}{y^{1/p}}.
\end{aligned}
$$

令 $\varepsilon\to0^+$，则 $Y\to+\infty$。正常数 $1/p$ 不影响敛散性。由例 3，无穷远处的指数必须大于 $1$，所以

$$
\int_0^1\frac{dx}{x^p}\ \text{收敛}
\iff \frac1p>1
\iff \boxed{p<1}.
$$

**从图上看指数为什么变成倒数。** 打开[幂函数与反函数 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=power-reflection)，由“竖切”切换到“横切”，再选“沿 $y=x$ 翻折”。

- 在 $y=1$ 下方，单位正方形的面积是 $1$。总面积是否有限，只看上方那一块。
- 在高度 $y>1$ 处，横条的宽度是 $x=y^{-1/p}$。沿 $y=x$ 翻折后，宽度变成高度，上方的区域恰好变成曲线 $y=x^{-1/p}$ 从 $x=1$ 开始的尾部。

回到刚才的两个例子，$p=1/2<1$ 时积分收敛，$p=2>1$ 时积分发散。抽同一池水，可以按水层算功，也可以按路程算功。求同一块面积，也可以沿两个方向分别切片求和。

#### 教材第 200 页例 6：瑕点移到左端点 $a$

设 $a<b$，讨论 $\displaystyle\int_a^b\frac{dx}{(x-a)^p}$ 的敛散性。

令 $t=(x-a)/(b-a)$。当 $x$ 从 $a$ 走到 $b$ 时，$t$ 从 $0$ 走到 $1$。由 $x-a=(b-a)t$ 和 $dx=(b-a)\,dt$，先在截短后的区间上换元，再让左端趋于 $a$，得到

$$
\int_a^b\frac{dx}{(x-a)^p}
=(b-a)^{1-p}\int_0^1\frac{dt}{t^p}.
$$

前面的因子是正常数，所以 $p\ge1$ 时积分发散。$p<1$ 时，$t^{1-p}\to0$（$t\to0^+$），因此

$$
\int_a^b\frac{dx}{(x-a)^p}
=(b-a)^{1-p}\lim_{\varepsilon\to0^+}
\left[\frac{t^{1-p}}{1-p}\right]_\varepsilon^1
=\boxed{\frac{(b-a)^{1-p}}{1-p}}.
$$

其中 $p=0$ 时在 $a$ 处补值 $1$，$p<0$ 时补值 $0$，即可按普通定积分处理。

#### 把例 3 与例 6 放在一起

所有曲线 $y=x^{-p}$ 都经过 $(1,1)$，但增大 $p$ 对两侧的影响正好相反。

| 积分 | 增大指数时 | 收敛的充要条件 | 收敛时的值 |
| --- | --- | --- | --- |
| $\displaystyle\int_0^1 x^{-p}\,dx$ | 在 $0<x<1$ 上曲线升高 | $p<1$ | $1/(1-p)$ |
| $\displaystyle\int_1^{+\infty}x^{-p}\,dx$ | 在 $x>1$ 上曲线降低 | $p>1$ | $1/(p-1)$ |

分界处 $p=1$，$y=1/x$ 的反函数仍是它自己。在无穷远处把右端点翻倍，或在零点附近把左端点减半，每次新增的面积都是 $\ln 2$，两端都发散。

**自测**。有没有实数 $p$ 使 $\displaystyle\int_0^{+\infty}x^{-p}\,dx$ 收敛？

在 $1$ 处分开，左段要求 $p<1$，右段要求 $p>1$，所以不存在这样的 $p$。

### 怎样找全需要取极限的位置

1. **标位置。** 先标出无穷端点，再检查分母为零处、根式和对数的定义域，判断函数在可疑点附近是否无界。
2. **分区间。** 每个内部瑕点都要分开。若同一段两端都要取极限，在中间找一个普通点再分一次。
3. **分别取极限。** 把端点暂时换成区间内的点，在有限闭区间上计算，再从对应的一侧逼近。只需判敛时，可以直接比较。
4. **下结论。** 有一段发散，原积分就发散。所有部分都收敛，才能相加。

#### 教材第 200 页习题 5-8 第 1 题（7）：两个端点都无界

判断 $\displaystyle\int_0^2\frac{dx}{\sqrt{x(2-x)}}$ 是否收敛。若收敛，求出积分值。

两个端点 $0,2$ 都是瑕点。把 $x$ 换成 $2-x$，根号内的乘积不变，因此在 $1$ 处分开后，两段可以通过反射代换相互对应。

**在左半段认出例 4。** 由 $x(2-x)=1-(x-1)^2$，令 $u=1-x$，则 $dx=-du$。取 $0<\varepsilon<1$。当 $x$ 从 $\varepsilon$ 走到 $1$ 时，$u$ 从 $1-\varepsilon$ 走到 $0$。交换积分上下限，恰好消去负号。

$$
\int_0^1\frac{dx}{\sqrt{x(2-x)}}
=\lim_{\varepsilon\to0^+}\int_0^{1-\varepsilon}
\frac{du}{\sqrt{1-u^2}}.
$$

**再令 $u=\sin t$ 消去根式。** 当 $u$ 从 $0$ 增至 $1-\varepsilon$ 时，$t$ 从 $0$ 增至 $\arcsin(1-\varepsilon)<\pi/2$。在这段区间上 $\cos t>0$，所以

$$
du=\cos t\,dt,\qquad
\sqrt{1-u^2}=\sqrt{1-\sin^2 t}=|\cos t|=\cos t.
$$

微元中的 $\cos t$ 恰好与分母约去，得到

$$
\begin{aligned}
\int_0^1\frac{dx}{\sqrt{x(2-x)}}
&=\lim_{\varepsilon\to0^+}\int_0^{\arcsin(1-\varepsilon)}
\frac{\cos t}{\cos t}\,dt\\
&=\lim_{\varepsilon\to0^+}\arcsin(1-\varepsilon)
=\frac{\pi}{2}.
\end{aligned}
$$

右半段由反射代换也收敛且等于 $\pi/2$，原积分为 $\boxed{\pi}$。

#### 2025 年选择题 5：裂项后识别发散的 $p$ 型积分

计算 $\displaystyle\int_0^4\frac{dx}{x^2-x-6}$，或判断它是否发散。

$$
\mathrm A.\ 0\qquad
\mathrm B.\ \frac\pi4\qquad
\mathrm C.\ \text{发散}\qquad
\mathrm D.\ \frac15\ln\frac37
$$

**先找瑕点。** 由 $x^2-x-6=(x-3)(x+2)$，分母的两个零点中只有 $3$ 在积分区间内，必须在这里分开。

**用待定系数法裂项。** 这是有理真分式，分母有两个不同的一次因式，每个因式对应一个常数分子。设

$$
\frac1{(x-3)(x+2)}
=\frac{A}{x-3}+\frac{B}{x+2}.
$$

通分后比较分子，得到多项式恒等式 $1=A(x+2)+B(x-3)$。在这个恒等式中分别取 $x=3$ 和 $x=-2$，每次都能消去一项。

$$
\begin{cases}
x=3 &\Rightarrow 1=5A\Rightarrow A=\tfrac15,\\[3pt]
x=-2 &\Rightarrow 1=-5B\Rightarrow B=-\tfrac15.
\end{cases}
$$

因此

$$
\frac1{x^2-x-6}
=\frac15\left(\frac1{x-3}-\frac1{x+2}\right).
$$

**先查右侧。** 在 $(3,4]$ 上，$x-3$ 正好是到瑕点的距离。取 $0<\varepsilon<1$，有

$$
\int_{3+\varepsilon}^4\frac{dx}{x^2-x-6}
=\frac15\left(
\int_{3+\varepsilon}^4\frac{dx}{x-3}
-\int_{3+\varepsilon}^4\frac{dx}{x+2}
\right).
$$

- 第一项是例 6 中 $p=1$ 的情形，$\varepsilon\to0^+$ 时趋于 $+\infty$。
- 第二项的被积函数在 $[3,4]$ 上连续，没有瑕点，积分趋于有限值。

右侧积分发散，原积分就发散，选 $\boxed{\mathrm C}$。

#### 2022 年选择题 5：相同区间内的瑕点可能在不同位置

以下广义积分中发散的是哪一个？

$$
\begin{array}{ll}
\mathrm A.\ \displaystyle\int_e^{+\infty}\frac{dx}{x\ln^2 x}
&
\mathrm B.\ \displaystyle\int_1^{+\infty}\frac{dx}{x(1+x^2)}\\[10pt]
\mathrm C.\ \displaystyle\int_{-1}^1\frac{dx}{\sin x}
&
\mathrm D.\ \displaystyle\int_{-1}^1\frac{dx}{\sqrt{1-x^2}}
\end{array}
$$

先比较 C 和 D。积分区间都是 $[-1,1]$，但 C 的瑕点在中间，D 的瑕点在两端。

- **C**。虽然 $1/\sin x$ 是奇函数，仍要检查 $0$ 的右侧。对 $0<x\le1$，由 $0<\sin x\le x$ 得

  $$
  \int_\varepsilon^1\frac{dx}{\sin x}
  \ge\int_\varepsilon^1\frac{dx}{x}
  =-\ln\varepsilon\longrightarrow+\infty
  \qquad(\varepsilon\to0^+).
  $$

  一侧已经发散，选 $\boxed{\mathrm C}$。对称截取时左右抵消，无法据此判定原积分收敛。
- **D**。在 $0$ 处分开。右半段是例 4 中 $a=1$ 的情形，左半段由偶性得到，两段各为 $\pi/2$。

再看两个无穷区间上的积分。

- **A**。令 $u=\ln x$，得到 $\displaystyle\lim_{b\to+\infty}\int_1^{\ln b}\frac{du}{u^2}=1$。
- **B**。当 $x\ge1$ 时，$0<\dfrac1{x(1+x^2)}\le\dfrac1{x^3}$。由比较判别法，B 收敛。

  如果还要求积分值，可令 $u=1/x$，则 $du=-dx/x^2$，有

  $$
  \begin{aligned}
  \int_1^b\frac{dx}{x(1+x^2)}
  &=\int_{1/b}^1\frac{u}{1+u^2}\,du\\
  &=\frac12\ln\frac{2}{1+b^{-2}}
  \longrightarrow\frac12\ln2.
  \end{aligned}
  $$

#### 教材第 200 页习题 5-8 第 3 题：一个有限瑕点和一个无穷端点

计算 $\displaystyle\int_1^{+\infty}\frac{dx}{x\sqrt{x-1}}$。

**先在区间内选一个分点。** 左端 $1$ 是瑕点，右端是 $+\infty$。取 $x=2$ 为分点，左段只让下限趋于 $1$，右段只让上限趋于 $+\infty$。

**两段用同一个换元。** 令 $t=\sqrt{x-1}$，则 $x=1+t^2$，$dx=2t\,dt$。在截短后的区间上，$t>0$，可以约去因子 $t$。

$$
\frac{dx}{x\sqrt{x-1}}
=\frac{2t\,dt}{(1+t^2)t}
=\frac{2\,dt}{1+t^2}.
$$

**分别取极限。** 分点 $x=2$ 对应 $t=1$。左段的下限 $1+\varepsilon$ 变成 $\sqrt{\varepsilon}$，右段的上限 $b$ 变成 $\sqrt{b-1}$。

$$
\begin{aligned}
\int_1^2\frac{dx}{x\sqrt{x-1}}
&=\lim_{\varepsilon\to0^+}\int_{\sqrt{\varepsilon}}^1\frac{2\,dt}{1+t^2}\\
&=\lim_{\varepsilon\to0^+}2\left(\frac\pi4-\arctan\sqrt{\varepsilon}\right)
=\frac\pi2,\\
\int_2^{+\infty}\frac{dx}{x\sqrt{x-1}}
&=\lim_{b\to+\infty}\int_1^{\sqrt{b-1}}\frac{2\,dt}{1+t^2}\\
&=\lim_{b\to+\infty}2\left(\arctan\sqrt{b-1}-\frac\pi4\right)
=\frac\pi2.
\end{aligned}
$$

换元后，左段的被积函数在 $t=0$ 处连续，右段仍需考察无穷远处的尾部。两段各自收敛，原积分为 $\boxed{\pi}$。

### 本课结论

- **定积分建模**。先说清每一份算什么。抽水时，按水层算要看这一层走多远，按路程算要看这段路有多重的水经过。求水压力时，固定同一条水平窄带，换坐标后厚度、上下限和被积函数要一起改写。
- **广义积分判敛**。先找无穷端点和瑕点，每个需要逼近的位置都要从相应的一侧单独检查。对称性可以减少计算，但不能用正负抵消代替判敛。
- **幂函数比较**。$\int_0^1 x^{-p}\,dx$ 收敛当且仅当 $p<1$，$\int_1^{+\infty}x^{-p}\,dx$ 收敛当且仅当 $p>1$。比较非负函数时，较大的收敛能推出较小的收敛，较小的发散能推出较大的发散。

## 第八次课：学生答疑与第五章专题复习

先看[本专题知识地图](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/85)，再打开[学生习题](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/86)独立作答，对照下面的解法。复习时，试着在动笔计算前说清楚两件事。换元以后，哪些量保持不变？积分上限移动以后，哪个函数的值在变？

### 答疑一：反射代换与完整周期

#### 已知积分等式，求另一个定积分

设连续函数 $f$ 满足

$$
\int_0^x f(x-t)\,dt=e^{-2x}-1.
$$

求 $\displaystyle\int_0^1 f(x)\,dx$。

**先对齐区间。** 所求的积分上限为 $1$。把已知等式中的 $x$ 取为 $1$，得到

$$
\int_0^1 f(1-t)\,dt=e^{-2}-1.
$$

**再对齐被积函数。** 当 $t$ 从 $0$ 走到 $1$ 时，$u=1-t$ 从 $1$ 走到 $0$。由 $dt=-du$，

$$
\int_0^1 f(1-t)\,dt
=-\int_1^0 f(u)\,du
=\int_0^1 f(u)\,du.
$$

积分变量换个名字不改变积分值，所以 $\displaystyle\int_0^1 f(x)\,dx=\boxed{e^{-2}-1}$。这里只用到了区间上的反射代换，$f$ 本身可以没有对称性。

#### 例 7｜根号与绝对值

设 $n$ 为正整数，求 $\displaystyle I_n=\int_0^{n\pi}\sqrt{1+\sin 2x}\,dx$。

被积函数以 $\pi$ 为周期，因而 $I_n=nI_1$。利用 $1=\sin^2x+\cos^2x$，

$$
\begin{aligned}
\sqrt{1+\sin 2x}
&=\sqrt{(\sin x+\cos x)^2}\\
&=|\sin x+\cos x|
=\sqrt2\left|\sin\left(x+\frac\pi4\right)\right|.
\end{aligned}
$$

在 $x=\pi$ 处，$\sin x+\cos x=-1$，所以不能直接去掉绝对值。若保留原来的变量，要在 $x=3\pi/4$ 处分段。还可以令 $u=x+\pi/4$，利用 $|\sin u|$ 在任一完整周期上的积分都相等，把积分区间移到正弦非负的 $[0,\pi]$，

$$
\begin{aligned}
I_n&=n\sqrt2\int_{\pi/4}^{5\pi/4}|\sin u|\,du\\
&=n\sqrt2\int_0^\pi\sin u\,du
=\boxed{2\sqrt2\,n}.
\end{aligned}
$$

### 答疑二：极坐标下两个区域的公共面积

回看[极坐标与面积元演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=polar-area)，想象从极点向外画一条射线。下面两问里，在两个区域共同覆盖的方向上，每个区域都从极点一直延伸到自己的边界。因此，**先离开哪个区域，公共部分就在哪里结束**。

1. 取 $\rho\ge0$，确定两个区域共同覆盖的角度。能否只算一半，要看公共部分保留了哪条对称轴。
2. 令两个极径相等，找到可能切换边界的角度，再分段比较。
3. 每段选较小的极径，用 $dS=\tfrac12\rho^2\,d\theta$ 累加，最后补回对称的部分。

#### 第 9 题（1）｜圆与心形线

求 $\rho=3\cos\theta$ 和 $\rho=1+\cos\theta$ 各自所围区域的公共面积。

![圆与心形线的公共部分](assets/2026-fall/calculus-i/topic-08/circle-cardioid.svg)

圆的方程为 $(x-\tfrac32)^2+y^2=\tfrac94$。它在 $y$ 轴右侧，公共部分关于 $x$ 轴对称。只看上半部分，角度为 $0\le\theta\le\pi/2$。

在 $\theta=0$ 时，圆的极径为 $3$，心形线的极径为 $2$，先到心形线。随着角度增大，两个极径之差 $2\cos\theta-1$ 在 $\theta=\pi/3$ 处变号，此后先到圆。上下对称带来的系数 $2$ 恰好抵消面积公式中的 $1/2$，

$$
\begin{aligned}
S_1
&=\int_0^{\pi/3}(1+\cos\theta)^2\,d\theta
  +\int_{\pi/3}^{\pi/2}9\cos^2\theta\,d\theta\\
&=\left[\frac32\theta+2\sin\theta+\frac14\sin2\theta\right]_0^{\pi/3}
  +9\left[\frac\theta2+\frac{\sin2\theta}4\right]_{\pi/3}^{\pi/2}\\
&=\left(\frac\pi2+\frac{9\sqrt3}{8}\right)
  +\left(\frac{3\pi}4-\frac{9\sqrt3}{8}\right)
  =\boxed{\frac{5\pi}{4}}.
\end{aligned}
$$

#### 第 9 题（2）｜圆与双纽线

求 $\rho=\sqrt2\sin\theta$ 和 $\rho^2=\cos2\theta$ 各自所围区域的公共面积。

![圆与双纽线的公共部分](assets/2026-fall/calculus-i/topic-08/circle-lemniscate.svg)

圆的方程为 $x^2+(y-1/\sqrt2)^2=1/2$，整个圆位于上半平面。双纽线虽有左右两瓣，公共部分只在上方，关于 $y$ 轴对称。**第一象限的面积乘 $2$ 就够了。**

在第一象限内，双纽线要求 $\cos2\theta\ge0$，所以只看 $0\le\theta\le\pi/4$。圆的极径平方 $2\sin^2\theta=1-\cos2\theta$ 从 $0$ 增至 $1$，双纽线的极径平方 $\cos2\theta$ 从 $1$ 减至 $0$。两者在 $\theta=\pi/6$ 处相等。先取圆，再取双纽线，

$$
\begin{aligned}
S_2
&=\int_0^{\pi/6}(1-\cos2\theta)\,d\theta
  +\int_{\pi/6}^{\pi/4}\cos2\theta\,d\theta\\
&=\left[\theta-\frac{\sin2\theta}{2}\right]_0^{\pi/6}
  +\left[\frac{\sin2\theta}{2}\right]_{\pi/6}^{\pi/4}\\
&=\frac\pi6-\frac{\sqrt3}{4}+\frac12-\frac{\sqrt3}{4}
=\boxed{\frac{\pi+3-3\sqrt3}{6}}.
\end{aligned}
$$

两问中的极点都是公共点。在极点处，极角并不唯一。令两个极径相等，主要是为了找出沿同一条射线前进时，公共部分的边界在哪里切换。

### 答疑三：同一区域绕不同的轴旋转

#### 从一条线段看圆盘与圆环

沿旋转轴前进，在位置 $s$ 处垂直于轴切一刀。绕 $x$ 轴时取竖条，用 $dx$。绕 $y$ 轴时取横条，用 $dy$。

1. **读出积分限。** 把区域投影到旋转轴上，确定从哪里开始切、在哪里结束，记为 $[a,b]$。
2. **找出扫过的半径。** 把线段沿轴对折，重叠部分只算一次。若线段穿过轴，内半径为 $0$，外半径取两端到轴的距离中较大的一个。
3. **计算截面积。** 若折叠后半径取遍一段 $[r(s),R(s)]$，转一周得到圆环，$r(s)=0$ 时就是圆盘。若仍有几段互不相连，分别计算各圆环的面积再相加。

只有一段时，截面积乘厚度再累加，得到

$$
\boxed{V=\pi\int_a^b\bigl[R^2(s)-r^2(s)\bigr]\,ds}.
$$

#### 例题｜正弦曲线与横轴

求 $y=2\sin x$（$0\le x\le\pi$）与 $x$ 轴所围区域分别绕 $x$ 轴、$y$ 轴旋转一周所得的体积。

打开[旋转体与动态截面演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=revolution)，把转角调回 $0^\circ$，先看垂直于旋转轴的线段是否碰到轴，再观察它转一周扫出的截面。

**绕 $x$ 轴。** 竖线段的一端在轴上，截面是半径为 $2\sin x$ 的圆盘，

$$
V_x=\pi\int_0^\pi(2\sin x)^2\,dx
=2\pi\int_0^\pi(1-\cos2x)\,dx
=\boxed{2\pi^2}.
$$

**绕 $y$ 轴。** 取 $y=1$，横线段从 $x=\pi/6$ 到 $x=5\pi/6$，转一周得到圆环。打开俯视图和动态截面，整个立体的投影是实心的，单独取出这一层仍有孔。

固定 $0\le y\le2$，解 $2\sin x=y$。左端点在 $[0,\pi/2]$ 上，右端点与它关于 $x=\pi/2$ 对称，故

$$
r(y)=\arcsin\frac y2,\qquad R(y)=\pi-\arcsin\frac y2.
$$

把两项的平方展开，反正弦的平方恰好抵消，

$$
\begin{aligned}
V_y&=\pi\int_0^2\left[\left(\pi-\arcsin\frac y2\right)^2
          -\left(\arcsin\frac y2\right)^2\right]dy\\
   &=2\pi^3-2\pi^2\int_0^2\arcsin\frac y2\,dy.
\end{aligned}
$$

令 $y=2\sin t$，则 $dy=2\cos t\,dt$。当 $y$ 从 $0$ 增至 $2$，$t$ 从 $0$ 增至 $\pi/2$。换元后再分部积分，

$$
\begin{aligned}
\int_0^2\arcsin\frac y2\,dy
&=2\int_0^{\pi/2}t\cos t\,dt\\
&=2[t\sin t]_0^{\pi/2}-2\int_0^{\pi/2}\sin t\,dt
=\pi-2.
\end{aligned}
$$

所以 $V_y=2\pi^3-2\pi^2(\pi-2)=\boxed{4\pi^2}$。

与教材例 7 比较，把 $y=\sin x$ 拉高为 $y=2\sin x$，绕 $x$ 轴时圆盘半径加倍，体积变成四倍。绕 $y$ 轴时对应的圆环半径不变，高度加倍，体积也加倍。

#### 推论｜内、外半径之和不变时，可以用平面面积求体积

若区域跨过旋转轴，先沿轴对折，重叠部分只保留一份。记所得平面区域的面积为 $S$。若每层只截得一条线段，且 **$R(s)+r(s)$ 在整个积分区间上为常数**，就有

$$
\boxed{V=\pi(R+r)S}.
$$

看同一条薄片。旋转前，线段长为 $R-r$。转一周后，截面积为 $\pi(R^2-r^2)$。把平方差拆开，

$$
\begin{aligned}
dS&=(R-r)\,ds,\\
dV&=\pi(R+r)(R-r)\,ds=\pi(R+r)\,dS.
\end{aligned}
$$

只要每一层的 $R+r$ 都相同，累加时就可以把 $\pi(R+r)$ 提到积分号外。

**回到正弦曲线题。** 绕 $x$ 轴时，$R(x)+r(x)=2\sin x$，从 $x=\pi/6$ 到 $x=\pi/2$，半径之和从 $1$ 变到 $2$，不能用这个推论。

绕 $y$ 轴时，横条两端都在动，但中点始终在直线 $x=\pi/2$ 上。于是

$$
\frac{R(y)+r(y)}2=\frac\pi2
\quad\Longrightarrow\quad R(y)+r(y)=\pi
\quad\Longrightarrow\quad V_y=\pi^2 S.
$$

**横切是为了发现关系，竖切是为了方便计算。** 求同一个平面区域的面积，竖条的高度可以直接读出来，

$$
S=\int_0^\pi 2\sin x\,dx=4,\qquad
V_y=\pi^2 S=\boxed{4\pi^2}.
$$

#### 拓展｜综合题 649 · 半圆与抛物线

求 $y=\sqrt{1-(x-2)^2}$ 与 $y=x^2-4x+3$ 围成的平面图形分别绕 $x$ 轴和 $y$ 轴旋转一周所形成的旋转体的体积 $V_x$ 和 $V_y$。

![左图的竖线段穿过横轴，右图两条水平线段的中点都在直线 x=2 上](assets/2026-fall/calculus-i/topic-08/revolution-649.svg)

**先判断两件事。** 绕哪根轴时会有重叠？横切时，线段的端点在哪里从一条曲线换到另一条曲线？

把抛物线写成 $y=(x-2)^2-1$。它和上半圆相交于 $(1,0)$、$(3,0)$，所围区域关于 $x=2$ 对称。

**绕 $x$ 轴，竖条的上下两段会扫过重叠的区域。** 打开[第 649 题的旋转体演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=revolution&problem=649)，选「两部分」。在 $x=2$ 处，上下两段等长，转半周就扫满一个圆盘。在 $x=2.6$ 处，两段分别长 $0.8$ 和 $0.64$，转半周只能得到两个大小不同的半圆。

转满一周后，对任意 $1\le x\le3$，令 $u=1-(x-2)^2$。两端的纵坐标为 $-u$ 和 $\sqrt u$。由于 $0\le u\le1$，有 $u\le\sqrt u$，下半段扫出的圆盘完全落在上半段扫出的圆盘内。令 $t=x-2$，得到

$$
V_x=\pi\int_1^3\bigl[1-(x-2)^2\bigr]\,dx
=2\pi\int_0^1(1-t^2)\,dt
=\boxed{\frac{4\pi}{3}}.
$$

在演示中切换到「仅上半部」，立体的外形不变。上半圆绕直径旋转已经扫出了整个单位球。

**绕 $y$ 轴，横条两端在哪里换边界？** 整个区域都在轴的右侧。把横条从下往上移动，

- $-1<y<0$ 时，两端在抛物线上。
- $y=0$ 时，两端正好是两条曲线的交点 $(1,0)$ 和 $(3,0)$。
- $0<y<1$ 时，两端在上半圆上。

**边界换了，横条的中点始终在 $x=2$ 上。** 于是 $R(y)+r(y)=4$，直接用推论得 $V_y=4\pi S$。

上半圆面积为 $\pi/2$。下半部分的面积正好是前面算过的 $V_x/\pi$，因此

$$
\begin{aligned}
S&=\frac{\pi}{2}+\int_1^3\bigl[1-(x-2)^2\bigr]\,dx
=\frac{\pi}{2}+\frac43,\\
V_y&=4\pi S=\boxed{2\pi^2+\frac{16\pi}{3}}.
\end{aligned}
$$

### 答疑四：半球形雪堆的融化

**例 4。** 半球形雪堆的体积融化率与半球面面积成正比，比例系数 $k>0$。雪堆始终保持半球形，初始半径为 $r_0$，前三小时融化了原体积的 $7/8$。从开始到全部融化需要多少时间？

**体积减少得越来越慢，半径呢？** 设 $t$ 小时后剩余体积为 $V(t)$，半径为 $r(t)$，弯曲的半球面面积为 $A(t)$。题设给出 $-V'(t)=kA(t)$。表面积越小，每小时融掉的体积也越少。

想象融掉的是一层很薄的雪壳。融掉的体积约等于半球面面积乘以这层雪的厚度。表面积越大，融掉同样厚的一层雪需要融掉的体积越多，恰好融化速率也按相同的比例增大。

**用链式法则求出半径缩短的速率。** 由 $V(t)=\tfrac23\pi[r(t)]^3$，

$$
-\frac{dV}{dt}
=\underbrace{2\pi[r(t)]^2}_{A(t)}
 \left(-\frac{dr}{dt}\right).
$$

雪还没有融尽时 $A(t)>0$，所以

$$
-r'(t)=\frac{-V'(t)}{A(t)}=\frac{kA(t)}{A(t)}=k,
\qquad r(t)=r_0-kt.
$$

半径匀速缩小。再用半球体积与半径的三次方成正比这一点，

$$
\left(\frac{r(3)}{r_0}\right)^3
=\frac{V(3)}{V(0)}=\frac18
\quad\Longrightarrow\quad r(3)=\frac{r_0}{2}.
$$

前三小时半径缩短了 $r_0/2$。剩下的 $r_0/2$ 还需要三小时，所以从开始到全部融化共需 $\boxed{6\,\mathrm h}$。**前后两个三小时融掉的体积分别占原体积的 $7/8$ 和 $1/8$，融掉的厚度却相同。**

### 专题一：抽象函数与具体函数相乘

[专题一题面](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/93) · [反射与镜像积分演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=reflection-substitution)

遇到 $\displaystyle I=\int_a^b\varphi(x)g(x)\,dx$，先找一对横坐标，再逐个比较两个位置上的因子。哪些不变？哪些变号？把两项放在同一区间，能提出哪些公因子，能消去哪一项？

| 配对方式 | 怎样选横坐标 | 相加得到什么 |
| --- | --- | --- |
| 整个区间反射 | $x$ 与 $a+b-x$ | 同一个积分的两种写法相加，得到 $2I$ |
| 两个周期合并 | 当 $b-a=2T$ 且 $g$ 以 $T$ 为周期时，配 $x$ 与 $x+T$ | 后半段平移到前半段，两段相加得到 $I$ |

#### 反射后，两个横坐标的和是常数

设 $f$ 在 $[0,1]$ 上连续。证明

$$
\int_0^\pi x f(\sin x)\,dx
=\frac\pi2\int_0^\pi f(\sin x)\,dx.
$$

由 $\sin(\pi-x)=\sin x$ 得 $f(\sin(\pi-x))=f(\sin x)$。这个对称性来自内层的正弦函数，对 $f$ 本身没有对称性要求。

记 $F(x)=xf(\sin x)$。直接用第五次课的反射后相加公式，

$$
\begin{aligned}
I&=\frac12\int_0^\pi \bigl[F(x)+F(\pi-x)\bigr]\,dx\\
 &=\int_0^\pi\frac{x+(\pi-x)}2 f(\sin x)\,dx\\
 &=\frac\pi2\int_0^\pi f(\sin x)\,dx.
\end{aligned}
$$

配对后，两个横坐标的平均值恰好是区间中点 $\pi/2$。

#### 2022 年证明题 2｜平移一个周期

设 $f$ 是以 $\pi$ 为周期的连续函数。证明

$$
\int_0^{2\pi}(\sin x+x)f(x)\,dx
=\int_0^\pi(2x+\pi)f(x)\,dx.
$$

已知 $f(x+\pi)=f(x)$，但乘上的因子会变成 $\sin(x+\pi)+x+\pi=-\sin x+x+\pi$。因此平移时还要跟踪这个因子的变化。先在 $\pi$ 处分段，在后一段令 $x=t+\pi$，再统一积分变量，

$$
\begin{aligned}
I&=\int_0^\pi(\sin x+x)f(x)\,dx
  +\int_\pi^{2\pi}(\sin x+x)f(x)\,dx\\
 &=\int_0^\pi\big[(\sin x+x)+(-\sin x+x+\pi)\big]f(x)\,dx\\
 &=\int_0^\pi(2x+\pi)f(x)\,dx.
\end{aligned}
$$

这次相加的是原积分的两段，合起来就是 $I$，不再除以 $2$。

#### 综合练习（自拟）｜先平移再反射，还是连续反射两次

设 $f$ 在 $[0,1]$ 上连续。证明

$$
\int_0^{2\pi}(\cos x+x)f(|\sin x|)\,dx
=\pi\int_0^{2\pi}f(|\sin x|)\,dx.
$$

**给 $|\sin x|$ 套上一层 $f$，哪些性质一定保留下来？** 只要 $g(x_1)=g(x_2)$，就有 $f(g(x_1))=f(g(x_2))$。因此，内层函数已有的周期和对称轴都会保留下来。先观察内层函数，表中 $k\in\mathbb Z$。

| 函数 | 最小正周期 | 对称轴 |
| --- | --- | --- |
| $\sin x$ | $2\pi$ | $x=\dfrac{\pi}{2}+k\pi$ |
| $\lvert\sin x\rvert$ | $\pi$ | $x=\dfrac{k\pi}{2}$ |
| $\sin 2x$ | $\pi$ | $x=\dfrac{\pi}{4}+\dfrac{k\pi}{2}$ |

后两个函数都以 $\pi$ 为周期。试着把 $[0,\pi]$ 沿中点对折，$|\sin x|$ 的左右两半恰好重合，而 $\sin 2x$ 的左右两半一正一负。

**周期决定横坐标之差，对称轴决定横坐标之和。**

- 平移一个周期 $T$，有 $x_2-x_1=T$，即 $x_2=x_1+T$。
- 关于直线 $x=m$ 反射，有 $(x_1+x_2)/2=m$，即 $x_2=2m-x_1$。

对 $|\sin x|$，可以试 $x\mapsto x+k\pi$ 或 $x\mapsto k\pi-x$。取 $0<x<\pi/2$，从表中挑一对横坐标，比较它们的余弦值。

| 横坐标 | 余弦值 | 内层函数值 $\lvert\sin x\rvert$ |
| --- | --- | --- |
| $x$ | $\cos x$ | $\sin x$ |
| $\pi-x$ | $-\cos x$ | $\sin x$ |
| $\pi+x$ | $-\cos x$ | $\sin x$ |
| $2\pi-x$ | $\cos x$ | $\sin x$ |

**方法一｜先平移，再反射。** 记左端为 $I$。把后半段向左平移 $\pi$，给 $x$ 配上 $x+\pi$，余弦项相消。在 $[0,\pi]$ 上有 $|\sin x|=\sin x$，于是

$$
\begin{aligned}
I&=\int_0^\pi[(\cos x+x)+(-\cos x+x+\pi)]f(\sin x)\,dx\\
 &=2\int_0^\pi x f(\sin x)\,dx+\pi\int_0^\pi f(\sin x)\,dx.
\end{aligned}
$$

对第一项用前面证明过的反射公式。$x$ 与 $\pi-x$ 的平均值是 $\pi/2$。再把两个完整周期拼回去，得到

$$
I=2\pi\int_0^\pi f(\sin x)\,dx
=\pi\int_0^{2\pi} f(|\sin x|)\,dx.
$$

**方法二｜连续反射两次。** 给 $x$ 配上 $2\pi-x$，余弦项会加倍，两个横坐标的和却是常数 $2\pi$。这次先消去 $x$。

**第一次，关于 $x=\pi$ 反射。** 记 $F(x)=(\cos x+x)f(|\sin x|)$。整个区间反射后相加，积分限仍是 $0$ 和 $2\pi$，

$$
I=\frac12\int_0^{2\pi}G(x)\,dx,\qquad
G(x)=F(x)+F(2\pi-x).
$$

**为什么现在可以只算一半？** 即使 $F$ 本身不对称，把 $x$ 与 $2\pi-x$ 交换也只会对调两项的位置，所以 $G(2\pi-x)=G(x)$。左右两半的积分相等，系数 $\tfrac12$ 与下面的 $2$ 恰好抵消。

$$
\begin{aligned}
I&=\frac12\cdot 2\int_0^\pi G(x)\,dx\\
 &=\int_0^\pi[(\cos x+x)+(\cos x+2\pi-x)]f(\sin x)\,dx\\
 &=2\int_0^\pi(\pi+\cos x)f(\sin x)\,dx.
\end{aligned}
$$

**第二次，关于 $x=\pi/2$ 反射。** 在 $[0,\pi]$ 上把 $x$ 换成 $\pi-x$，正弦值不变，余弦值变号，于是同一个积分又可以写成

$$
I=2\int_0^\pi(\pi-\cos x)f(\sin x)\,dx.
$$

两式相加再除以 $2$，余弦项抵消，得到

$$
I=2\pi\int_0^\pi f(\sin x)\,dx
=\pi\int_0^{2\pi}f(|\sin x|)\,dx.
$$

**两种解法怎样联系起来？** 跟着后半段的一个点 $x+\pi$ 走一遍，

$$
x+\pi
\xrightarrow{\text{关于 }x=\pi\text{ 反射}}
\pi-x
\xrightarrow{\text{关于 }x=\pi/2\text{ 反射}}
x.
$$

**关于两条平行直线连续做两次轴对称，等于一次平移。** 两条对称轴相距 $\pi/2$，按这个顺序反射，恰好向左平移 $\pi$。

### 专题二：用微分学研究积分上限函数

[专题二题面](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/97)

把积分上限改成变量 $x$，就定义了函数 $F(x)=\int_a^x f(t)\,dt$。求差商时，两个积分重合的部分消去，

$$
\frac{F(x+\Delta x)-F(x)}{\Delta x}
=\frac1{\Delta x}\int_x^{x+\Delta x} f(t)\,dt.
$$

左边是 $F$ 的差商，右边是 $f$ 在两个端点之间的平均值。即使 $\Delta x<0$，交换积分限后，分母也会同时变成正的区间长度。$f$ 在 $x$ 处连续时，这个平均值趋于 $f(x)$，于是 $F'(x)=f(x)$。

#### 2021 年证明题 1｜跳跃间断点处的左右导数

已知

$$
f(x)=
\begin{cases}
x,&x<0,\\
x+1,&x\ge0,
\end{cases}
\qquad F(x)=\int_{-1}^x f(t)\,dt.
$$

求 $F$ 在 $[-1,1]$ 上的表达式，并证明它在 $0$ 处不可导。

**先判断能否按普通定积分计算。** $f$ 在 $[-1,1]$ 上有界且只有一个跳跃间断点，普通定积分存在。与第七次课的 $1/x^2$ 在零点附近无界的情形不同，这里分段只为选对表达式。

$$
F(x)=
\begin{cases}
\displaystyle\int_{-1}^x t\,dt=\frac{x^2-1}{2},&-1\le x<0,\\[6pt]
\displaystyle\int_{-1}^0 t\,dt+\int_0^x(t+1)\,dt
=\frac{x^2-1}{2}+x,&0\le x\le1.
\end{cases}
$$

两段在 $(0,-1/2)$ 接上了。$f$ 在 $0$ 处不连续，求导公式的条件不满足，是否可导还要检查差商。由 $F(0)=-1/2$，

$$
\frac{F(\Delta x)-F(0)}{\Delta x}
=\begin{cases}
\Delta x/2,&\Delta x<0,\\
1+\Delta x/2,&\Delta x>0.
\end{cases}
$$

左导数为 $0$，右导数为 $1$，所以 $F$ 在 $0$ 处不可导。把 $f(0)$ 改成别的有限值，也无法改变这两个数，因为改变单点的函数值不影响任何一段的积分。

#### 2023 年填空题 4｜固定的积分限里藏着一个平均值

设 $g$ 连续，$f(x)=\displaystyle\int_0^1 g(xt)\,dt$，且 $\displaystyle\lim_{x\to0}g(x)/\sin x=6$，求 $f'(0)$。

**先看 $xt$ 走过哪一段。** 当 $x\ne0$ 时，令 $u=xt$。由 $dt=du/x$ 得

$$
f(x)=\frac1x\int_0^x g(u)\,du.
$$

当 $x=0$ 时，上面的换元不能用。由连续性与已知极限得 $g(0)=0$，代入原式得 $f(0)=0$。

**为什么要除两次 $x$？** 上一题的差商是平均值，这一题的 $f(x)$ 本身就是平均值。换元得到一个 $1/x$，求平均值的变化率还要再除以 $x$。用洛必达法则，

$$
\begin{aligned}
f'(0)
&=\lim_{x\to0}\frac{f(x)-f(0)}x
=\lim_{x\to0}\frac{\int_0^x g(u)\,du}{x^2}\\
&=\lim_{x\to0}\frac{g(x)}{2x}
=\frac12\lim_{x\to0}\frac{g(x)}{\sin x}\frac{\sin x}{x}
=\boxed{3}.
\end{aligned}
$$

从图上也能解释这个 $1/2$。由 $g(0)=0$ 和 $\lim_{u\to0}g(u)/u=6$，知 $g'(0)=6$，原点处的切线为 $y=6u$。对 $x>0$，这条直线在 $[0,x]$ 上的平均高度是三角形面积除以底边长，恰好等于 $3x$。

#### 怎样由被积函数的展开得到积分上限函数的展开

当 $u(x)\to0$ 时，积分区间也缩向 $0$。先展开被积函数，暂时把上限写成 $u$，逐项积分后再代回 $u(x)$。如果积分外还有加减项，先看哪一项会被抵消。

设 $h$ 在 $0$ 附近连续，$n$ 为非负整数。若有第一行的展开式，积分就有第二行的展开式，

$$
\begin{aligned}
h(t)&=a_0+a_1t+\cdots+a_nt^n+o(t^n),\\
\int_0^u h(t)\,dt
&=a_0u+\frac{a_1}2u^2+\cdots+\frac{a_n}{n+1}u^{n+1}+o(u^{n+1}).
\end{aligned}
$$

**为什么余项也升一阶？** 记 $r(t)=o(t^n)$。对任意 $\varepsilon>0$，只要 $|u|$ 足够小，$0$ 与 $u$ 之间就有 $|r(t)|\le\varepsilon|t|^n\le\varepsilon|u|^n$。整段的误差不超过这个高度乘区间长度，

$$
\left|\int_0^u r(t)\,dt\right|\le\varepsilon |u|^n\cdot |u|
=\varepsilon |u|^{n+1}.
$$

除以 $|u|^{n+1}$，利用 $\varepsilon$ 的任意性就得到 $\int_0^u r(t)\,dt=o(u^{n+1})$。这个估计对正、负两侧都成立。

#### 2021 年选择题 5｜首项抵消后还剩几阶

设 $f(x)=x^2-\displaystyle\int_0^{x^2}\cos t\,dt$，$g(x)=\sin^6x$。当 $x\to0$ 时，判断 $f(x)$ 相对于 $g(x)$ 的阶。

$\cos t$ 的常数项积分后得到 $x^2$，恰好与外面的 $x^2$ 抵消。因此还要保留 $\cos t$ 的二次项，

$$
\begin{aligned}
\cos t&=1-\frac{t^2}{2}+o(t^2),\\
\int_0^u\cos t\,dt&=u-\frac{u^3}{6}+o(u^3),\\
f(x)&=x^2-\left[x^2-\frac{x^6}{6}+o(x^6)\right]
=\frac{x^6}{6}+o(x^6).
\end{aligned}
$$

由于 $g(x)\sim x^6$，有 $\displaystyle\lim_{x\to0}f(x)/g(x)=1/6$。极限非零且不等于 $1$，故选 **D，同阶但非等价无穷小**。也可先算出积分为 $\sin(x^2)$，再用正弦函数的展开式验证。

#### 2020 年计算题 1｜上限为复合函数的极限

求 $\displaystyle\lim_{x\to0}\frac{\int_0^{\sin^2 x}\ln(1+t^2)\,dt}{x^2(e^{2x}-1)}$。

分子没有其他项与积分相减，保留被积函数的首个非零项即可。

$$
\begin{aligned}
\ln(1+t^2)&=t^2+o(t^2),\\
\int_0^u\ln(1+t^2)\,dt&=\frac{u^3}{3}+o(u^3),\\
\int_0^{\sin^2 x}\ln(1+t^2)\,dt
&=\frac{\sin^6 x}{3}+o(\sin^6 x)\sim\frac{x^6}{3}.
\end{aligned}
$$

分母 $x^2(e^{2x}-1)\sim2x^3$，原式趋于 $\boxed{0}$。

**怎样快速判断阶数？** 若 $h(t)\sim At^m$，其中 $A\ne0$，$m$ 为非负整数，则

$$
\int_0^u h(t)\,dt\sim\frac{A}{m+1}u^{m+1}.
$$

被积函数的首项从 $m$ 次积成 $m+1$ 次。若上限 $u(x)\sim Bx^k$（$B\ne0$，$k$ 为正整数），代入后得到 $k(m+1)$ 阶无穷小。本题先从 $2$ 次积到 $3$ 次，再代入二阶无穷小 $\sin^2 x$，所以分子是六阶无穷小。

#### 2024 年选择题 3｜面积与平均高度

求 $\displaystyle\lim_{x\to\infty}\frac{\int_0^{x^2}\arctan t\,dt}{x^2}$。

前两题的积分区间都缩向零点。这次上限 $b=x^2\to+\infty$，只看 $\arctan t$ 在零点附近的展开，无法判断整个区间的平均值。当 $b\ge1$ 时，

$$
\int_0^b\arctan t\,dt
\ge\int_1^b\frac\pi4\,dt=\frac\pi4(b-1).
$$

面积趋于正无穷，但题目还除以了区间长度 $b$。这是 $\infty/\infty$ 型，由洛必达法则得

$$
\lim_{b\to+\infty}\frac{\int_0^b\arctan t\,dt}{b}
=\lim_{b\to+\infty}\arctan b=\boxed{\frac\pi2}.
$$

选 **C**。面积可以无限增大，平均高度却趋于有限值。

#### 怎样由被积函数判断积分上限函数的最值与拐点

设 $F(x)=\int_a^{u(x)}f(t)\,dt$。当 $f$ 连续、$u$ 可导时，先写 $F'(x)=f(u(x))u'(x)$。

- 求最值，检查 $F'$ 的符号、单调区间及边界。先确认题目要求的是 $f$ 还是 $F$ 的最值。
- 求拐点，能求出 $F''$ 时，检查候选点两侧凹凸性是否改变。确定横坐标后，把它代回 $F$ 补全纵坐标。

#### 2021 年计算题 5 第（1）问｜不先算出积分，也能找拐点

设 $F(x)=\displaystyle\int_0^{x^2}e^{-t^2}\,dt$，求曲线 $y=F(x)$ 的拐点。

由积分上限函数求导公式和链式法则，

$$
\begin{aligned}
F'(x)&=2xe^{-x^4},\\
F''(x)&=2e^{-x^4}+2xe^{-x^4}(-4x^3)
=2(1-4x^4)e^{-x^4}.
\end{aligned}
$$

指数因子恒正。$|x|<1/\sqrt2$ 时 $F''>0$，$|x|>1/\sqrt2$ 时 $F''<0$，所以两个零点处凹凸性都改变。横坐标的平方都等于 $1/2$，两个拐点等高，可直接写成

$$
\boxed{\left(\pm\frac1{\sqrt2},\ \int_0^{1/2}e^{-t^2}\,dt\right)}.
$$

#### 2023 年应用与证明题 1｜哪个函数取得最大值

设曲线 $y=f(x)$（$x>0$）经过点 $(1,2)$，$f$ 可导，且对任意 $t\in\mathbb R$ 有 $f'(e^t)=1-t$。求 $f(x)$ 以及 $F(x)=\int_1^x f(u)\,du$ 在 $(0,+\infty)$ 上的最大值。

**先恢复 $f$。** 令 $u=e^t$，则 $u$ 取遍正实数，$t=\ln u$。因此 $f'(u)=1-\ln u$。由 $\int\ln u\,du=u\ln u-u+C$ 得 $f(u)=2u-u\ln u+C$。再由 $f(1)=2$ 确定 $C=0$，所以

$$
\boxed{f(x)=x(2-\ln x)}.
$$

**再看谁在取最大值。** 对照两个导数，

$$
\begin{aligned}
f'(x)&=1-\ln x,&f'(e)&=0,\\
F'(x)&=f(x)=x(2-\ln x),&F'(e^2)&=0.
\end{aligned}
$$

在 $x=e$ 处，$f$ 由增转减，但 $F'(e)=f(e)=e>0$。只要 $f$ 仍为正，积分就继续增加。到 $x=e^2$ 处，$f$ 才由正变负，所以 $F$ 在这里取得最大值。

用分部积分 $\int u\ln u\,du=\tfrac12u^2\ln u-\tfrac14u^2+C$，得到

$$
\begin{aligned}
F(e^2)&=\int_1^{e^2}(2u-u\ln u)\,du\\
&=\left[\frac54u^2-\frac{u^2}{2}\ln u\right]_1^{e^2}
=\boxed{\frac{e^4-5}{4}}.
\end{aligned}
$$

### 补充练习：黎曼和、微元法与旋转体最值

[三道练习的题面](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/105)

#### 黎曼和（自拟）｜代表点的间距与求和式中的系数

求 $\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+(2k-1)^2}$。

从分母中提出 $n^2$，第 $k$ 项变为

$$
\frac{n}{n^2+(2k-1)^2}
=\frac1n\frac1{1+\xi_k^2},\qquad \xi_k=\frac{2k-1}{n}.
$$

先看代表点 $1/n,3/n,\ldots,2-1/n$。相邻两点间距为 $2/n$，它们恰好是把 $[0,2]$ 等分为 $n$ 段后各段的中点。每项前面的系数却只有 $1/n$，因此

$$
\begin{aligned}
\sum_{k=1}^n\frac1n\frac1{1+\xi_k^2}
&=\frac12\sum_{k=1}^n\frac2n\frac1{1+\xi_k^2}\\
&\longrightarrow\frac12\int_0^2\frac{dx}{1+x^2}
=\boxed{\frac12\arctan 2}.
\end{aligned}
$$

也可以在 $[0,1]$ 上取中点 $t_k=(2k-1)/(2n)$。此时 $\xi_k=2t_k$，对应的积分为 $\displaystyle\int_0^1\frac{dt}{1+4t^2}$。令 $x=2t$，即得上面的结果。

#### 2023 年选择题 5 拓展｜同一条水平窄带能算什么

区域 $D$ 由 $y=x^2$ 与 $y=1$ 围成，长度以米计。水的密度为 $\rho$，重力加速度为 $g$。求下列四个量。

1. $D$ 的面积。
2. $D$ 绕 $y$ 轴旋转一周所得立体的体积。
3. 将该立体作为敞口容器并装满水，忽略损耗，把水全部抽到容器口所做的功。
4. 把 $D$ 做成竖直平板，上沿与水面齐平，平板一侧所受的水压力。

在高度 $y$ 处，水平窄带的左右端点分别为 $-\sqrt y$ 和 $\sqrt y$。窄带全宽为 $2\sqrt y$，绕 $y$ 轴旋转一周得到的圆盘半径为 $\sqrt y$。左右两半扫过同一个圆盘，只算一次。

$$
\begin{aligned}
S&=\int_0^1 2\sqrt y\,dy=\frac43\,\mathrm{m^2},\\
V&=\int_0^1\pi y\,dy=\frac{\pi}{2}\,\mathrm{m^3}.
\end{aligned}
$$

**抽水时看水层的体积。** 薄层水重 $\rho g\pi y\,dy$，要提升 $1-y$ 米，故

$$
W=\rho g\int_0^1\pi y(1-y)\,dy
=\frac{\pi\rho g}{6}\,\mathrm J.
$$

**求压力时看平板的受力面积。** 窄带面积为 $2\sqrt y\,dy$，所在深度的压强为 $\rho g(1-y)$，故

$$
F=\rho g\int_0^1 2\sqrt y(1-y)\,dy
=2\rho g\left(\frac23-\frac25\right)
=\frac{8\rho g}{15}\,\mathrm N.
$$

四个积分都从 $0$ 积到 $1$。同一个 $1-y$，在做功时表示提升距离，在求压力时表示决定压强的水深。

#### 2022 年应用题｜移动分界线，两个旋转体的总体积何时最大

设 $0<a<2$。在 $0\le x\le2$ 上，直线 $x=a$ 将 $y=2x^2$ 与 $x$ 轴之间的区域分成右侧的 $D_1$ 和左侧的 $D_2$。求 $D_1$ 绕 $x$ 轴、$D_2$ 绕 $y$ 轴旋转一周所得的体积 $V_1,V_2$，并求 $V_1+V_2$ 的最大值及对应的 $a$。

**右侧取竖条。** 横坐标从 $a$ 到 $2$，旋转后得到半径为 $2x^2$ 的圆盘，

$$
V_1(a)=\pi\int_a^2 (2x^2)^2\,dx
=\frac{4\pi}{5}(32-a^5).
$$

**左侧取横条。** 取 $0<y<2a^2$，从 $y$ 轴向右走，先到 $x=\sqrt{y/2}$ 才进入 $D_2$，走到 $x=a$ 就离开。旋转后圆环的外半径为 $a$，内半径为 $\sqrt{y/2}$，

$$
V_2(a)=\pi\int_0^{2a^2}\left(a^2-\frac y2\right)\,dy
=\pi\left[a^2y-\frac{y^2}{4}\right]_0^{2a^2}
=\pi a^4.
$$

**移动分界线。** $a$ 增大时，右侧体积减少，左侧体积增加。令 $V=V_1+V_2$，比较两边的变化率，

$$
V'(a)=-4\pi a^4+4\pi a^3=4\pi a^3(1-a).
$$

在 $(0,1)$ 上 $V'>0$，在 $(1,2)$ 上 $V'<0$，所以 $a=1$ 时总体积最大，

$$
\boxed{V(1)=\frac{124\pi}{5}+\pi=\frac{129\pi}{5}}.
$$

此时 $V_1$ 和 $V_2$ 相差很大，相等的是 $|V_1'(1)|$ 和 $|V_2'(1)|$。

### 本课结论

- **化简定积分**。周期决定横坐标之差，对称轴决定横坐标之和。配对后，逐个检查哪些因子不变，哪些变号。记清相加的是同一积分的两种写法，还是同一积分的两段。
- **研究积分上限函数**。差商可以读作短区间上的平均值。若 $F(x)=\int_a^x f(t)\,dt$ 且 $f$ 连续，$f$ 的正负决定 $F$ 的增减。若 $f$ 还可导，$f'$ 的正负可用来判断 $F$ 的凹凸。
- **从图形列式**。求公共面积时，先沿射线确定公共部分的起点和终点。求旋转体体积时，沿垂直于轴的方向截取线段。若线段穿过轴，取较远一端到轴的距离作圆盘半径，重叠部分只算一次。
- **从变化率恢复函数**。融雪题把体积和半径的关系转化为 $r'(t)=-k$，再利用初始半径求出 $r(t)$。下一章将继续研究怎样从含有未知函数及其导数的方程中求出这个函数。

## 第九次课：定积分复习——从对称性化简积分，从变化率还原函数

### 旋转体的截线对折后，还是原来那一根吗？

#### 正弦曲线围成的区域｜同一条对称轴，两种用途

[题目](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/90)。把 $y=2\sin x$（$0\le x\le\pi$）与 $x$ 轴围成的区域分别绕 $y$ 轴和 $x$ 轴旋转一周，求体积。

打开[旋转体与动态截面演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=revolution)，先把转角调到 $0^\circ$。图形的对称轴是 $x=\pi/2$。在高为 $1$ 的地方画一根横条，左右端点的横坐标恰好是 $\pi/6$ 和 $5\pi/6$。

**绕 $y$ 轴，用横条。** 沿对称轴翻折，这根横条回到原处，两个端点恰好互换。把横条往上移，长度在变，中点仍在 $x=\pi/2$ 上。转一周后，两个端点到 $y$ 轴的距离就是内、外半径。知道它们的和，便可以省去分别求解两个端点的步骤，

$$
\begin{aligned}
r(y)+R(y)&=\pi,\\
V_y&=\pi\int_0^2[R(y)+r(y)][R(y)-r(y)]\,dy\\
   &=\pi^2\underbrace{\int_0^2[R(y)-r(y)]\,dy}_{\text{原区域面积 }S}.
\end{aligned}
$$

横切时认出了面积，求这个面积时可以改用竖条。直接读出高度 $2\sin x$，得

$$
S=\int_0^\pi 2\sin x\,dx=4,\qquad \boxed{V_y=4\pi^2}.
$$

**绕 $x$ 轴，用竖条。** 在 $x=\pi/6$ 处画一根竖条。沿同一条对称轴翻折，它落到了 $x=5\pi/6$ 处。两根竖条等长，转成的两个圆盘面积相等。此时 $R(x)+r(x)=2\sin x$ 随 $x$ 变化，对称性仍能帮我们只算一半，

$$
V_x=2\pi\int_0^{\pi/2}(2\sin x)^2\,dx
=4\pi\int_0^{\pi/2}(1-\cos 2x)\,dx
=\boxed{2\pi^2}.
$$

#### 怎样判断能不能直接用平面面积求体积

区域跨过旋转轴时，先沿旋转轴对折，重叠部分只计一次。记保留在一侧的区域面积为 $S$。以下假设垂直于旋转轴的每条非空截线都是一条线段，端点处允许退化为一点。

| 保留下来的区域 | 沿对称轴翻折时 | 可以简化哪一步 |
| --- | --- | --- |
| 对称轴平行于旋转轴 | 每根截线的两端互换 | 中点到旋转轴的距离固定，$R+r$ 为常数 |
| 对称轴垂直于旋转轴 | 对称轴两侧的截线成对互换 | 对应的截面积相等，算半段再乘 $2$ |

第一行也可以反过来看。若每层都有 $R+r=2m$，所有截线的中点都在距旋转轴 $m$ 的同一条平行线上。沿这条直线翻折，每根截线都与自身重合，它就是区域的对称轴。于是

$$
\pi(R^2-r^2)=2\pi m(R-r)
\quad\Longrightarrow\quad
\boxed{V=2\pi m S}.
$$

#### 综合题 649｜边界换了，截线中点还在原来的直线上吗？

[题目](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/91)。求 $y=\sqrt{1-(x-2)^2}$ 与 $y=x^2-4x+3$ 所围区域分别绕两根坐标轴旋转一周所得的体积。

在[第 649 题演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=revolution&problem=649)中选择绕 $y$ 轴。横条从下往上移，两端从抛物线换到上半圆，中点一直在 $x=2$ 上，故 $R+r=4$。令 $u=x-2$，直接用上半圆和下方抛物线围出的两块面积，

$$
S=\frac{\pi}{2}+\int_{-1}^1(1-u^2)\,du=\frac{\pi}{2}+\frac43,
\qquad V_y=4\pi S=\boxed{2\pi^2+\frac{16\pi}{3}}.
$$

改绕 $x$ 轴，先检查重叠。在 $-1\le u\le1$ 上，$q=1-u^2$ 满足 $0\le q\le\sqrt q$。竖条下段长 $q$，上段长 $\sqrt q$，下段翻上去完全被上段盖住。上半圆转一周已扫出整个单位球，

$$
V_x=\pi\int_{-1}^1(1-u^2)\,du=\boxed{\frac{4\pi}{3}}.
$$

### 乘积的积分怎样配对

#### 两个点等高，为什么还要看它们附近的曲线？

在[图像配对与整段重合演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=graph-pairing)里看 $g(x)=|\sin x|$。$x=\pi/4$ 与 $3\pi/4$ 处等高。把第一点移到 $\pi/3$，试两种配法。

| 配法 | 配到的横坐标 | 两点高度 |
| --- | --- | --- |
| 向右平移 $\pi/2$ | $5\pi/6$ | $\sqrt3/2$ 与 $1/2$ |
| 沿 $x=\pi/2$ 对折 | $2\pi/3$ | 都是 $\sqrt3/2$ |

平移和反射都保持每个小区间的宽度。要在整个积分里用 $g(x)$ 替换 $g(u)$，还要确认配对的两段图像能逐点重合。上面的反射符合要求。若想用平移，把第一拱向右移 $\pi$，也能和第二拱完全重合。

**周期决定横坐标之差，对称轴决定横坐标之和。** 平移一个周期 $T$，配 $x$ 与 $x+T$。关于直线 $x=m$ 反射，配 $x$ 与 $2m-x$。验证整段都有 $g(u)=g(x)$ 后，在积分号内合并，

$$
\varphi(x)g(x)+\varphi(u)g(u)=[\varphi(x)+\varphi(u)]g(x).
$$

#### 反射后相加，什么时候除以二？

设 $F$ 在 $[a,b]$ 上可积，$m=(a+b)/2$，$I=\int_a^b F(x)\,dx$。令 $u=a+b-x$，微分中的负号与交换积分限产生的负号相消。

- **整段反射。** 原式和反射式各是一份 $I$，相加后取平均。

  $$
  I=\int_a^b F(a+b-x)\,dx
   =\frac12\int_a^b[F(x)+F(a+b-x)]\,dx.
  $$

- **只把一段翻到另一段。** 从两端各取等长的一段，对任意 $a\le c\le b$，

  $$
  \int_a^c F(x)\,dx=\int_{a+b-c}^b F(a+b-x)\,dx.
  $$

  取 $c=m$，左半段翻到右半段。加上原来的右半段，正好是一份 $I$，

  $$
  I=\int_m^b[F(x)+F(a+b-x)]\,dx.
  $$

两式都不要求 $F$ 本身对称。若还有 $F(a+b-x)=F(x)$，才能直接把半段的积分乘 $2$。

**[复习例题](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/94)。** 设 $f$ 在 $[0,1]$ 上连续。由 $\sin(\pi-x)=\sin x$，把整个区间反射后取平均，

$$
\int_0^\pi x f(\sin x)\,dx
=\int_0^\pi\frac{x+(\pi-x)}2 f(\sin x)\,dx
=\frac\pi2\int_0^\pi f(\sin x)\,dx.
$$

这里的 $\pi/2$ 正是前面正弦曲线下横条的中点横坐标。

**[2022 年证明题 2](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/95)。** 设 $f$ 是以 $\pi$ 为周期的连续函数。把后半段平移到前半段，$f(x+\pi)=f(x)$，而 $\sin(x+\pi)=-\sin x$。两段拼成一份积分，

$$
\begin{aligned}
\int_0^{2\pi}(\sin x+x)f(x)\,dx
&=\int_0^\pi[(\sin x+x)+(-\sin x+x+\pi)]f(x)\,dx\\
&=\int_0^\pi(2x+\pi)f(x)\,dx.
\end{aligned}
$$

#### 综合练习｜为什么整段对折只能消去一项？

[题目](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/96)。设 $f$ 在 $[0,1]$ 上连续，证明

$$
I=\int_0^{2\pi}(\cos x+x)f(|\sin x|)\,dx
=\pi\int_0^{2\pi} f(|\sin x|)\,dx.
$$

右边的 $\pi$ 是区间中点。记 $g(x)=f(|\sin x|)$，把右边移到左边，目标变成

$$
\int_0^{2\pi}(x-\pi)g(x)\,dx+\int_0^{2\pi}\cos x\,g(x)\,dx=0.
$$

**先看整段。** 在[换个原点看奇偶性演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=reflection-parity)中选“整段对折”。在 $\pi$ 左右各走同样远，$|\sin x|$ 的值相同，代入同一个 $f$ 后，$g$ 的值仍然相同。$x-\pi$ 的两个值互为相反数，所以第一项为零。可 $\cos(2\pi-x)=\cos x$，第二项的两个值相等。直接把原题的两个系数相加也能看出这一点，

$$
(\cos x+x)+[\cos(2\pi-x)+2\pi-x]=2\pi+2\cos x.
$$

**再看两半。** 要让余弦在中点左右取相反数，中点本身的余弦值必须为零。它的两个零点 $\pi/2$、$3\pi/2$ 正好各在半段中央。隐藏 $x-\pi$，切换到“分两段对折”。设 $0\le t\le\pi/2$，比较 $m-t$ 和 $m+t$。

| 中点 $m$ | $\cos(m-t)$ | $\cos(m+t)$ | 两点的 $\lvert\sin x\rvert$ |
| --- | --- | --- | --- |
| $\pi/2$ | $\sin t$ | $-\sin t$ | 都是 $\cos t$ |
| $3\pi/2$ | $-\sin t$ | $\sin t$ | 都是 $\cos t$ |

两点送进 $f$ 的数都是 $\cos t$。于是每个半段上，$\cos x\,g(x)$ 在中点左右的值互为相反数，

$$
\int_0^\pi \cos x\,g(x)\,dx
=\int_\pi^{2\pi}\cos x\,g(x)\,dx=0.
$$

两项分别为零，原等式得证。**一次项看整段，余弦项分两段看。** 同样以 $\pi$ 为周期的 $\sin 2x$ 却有 $\sin(2(\pi-x))=-\sin 2x$。只知道周期，无法断定关于哪条直线对称。

**与第八次课的两种做法对照。**

- 先平移再反射。配 $x$ 与 $x+\pi$，余弦项先抵消。剩下 $\int_0^\pi(2x+\pi)g(x)\,dx$，再配 $x$ 与 $\pi-x$，系数的平均值为 $2\pi$。
- 连续反射两次。整段反射取平均后，$I=\int_0^{2\pi}(\pi+\cos x)g(x)\,dx$。此时被积函数关于 $x=\pi$ 对称，才可以只算左半段再乘 $2$。左半段沿 $x=\pi/2$ 对折取平均，余弦项消去。

两条路线都得到 $I=2\pi\int_0^\pi g(x)\,dx=\pi\int_0^{2\pi}g(x)\,dx$。跟踪右半段的点 $x+\pi$，先关于 $x=\pi$ 反射到 $\pi-x$，再关于 $x=\pi/2$ 反射到 $x$。**关于两条平行直线连续做两次轴对称，等于一次平移。** 这里恰好向左平移 $\pi$。

### 融雪问题中的负号和初值

[例 4](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/92)。半球形雪堆始终保持半球形，体积融化率与半球面面积 $A$ 成正比，比例系数 $k>0$。初始半径为 $r_0$，前三小时融掉原体积的 $7/8$。从开始到全部融化要多久？

#### 先认清积分算出了什么

设初始体积为 $V_0$，$t$ 小时后已经融掉的体积为 $M(t)$，剩余体积为 $V(t)$。前三小时若融掉了 $7$ 份，$M$ 增加了 $7$ 份，$V$ 就减少了 $7$ 份。由 $M(t)+V(t)=V_0$ 得

$$
M'(t)=kA(t),\qquad V'(t)=-kA(t).
$$

$k$ 始终为正。负号来自对剩余体积求导。由牛顿–莱布尼茨公式，

$$
\begin{aligned}
V(t)&=V_0+\underbrace{\int_0^t V'(s)\,ds}_{\text{剩余体积的变化量}}\\
    &=V_0-\underbrace{\int_0^t kA(s)\,ds}_{\text{已经融掉的体积}}.
\end{aligned}
$$

把初始体积看成 $8$ 份，前三小时的两种写法就是 $8+(-7)=8-7=1$。

#### 为什么最后八分之一还要三小时？

$A(t)$ 随雪堆缩小而减小，不能按前三小时的平均融化率推算。改看表面向内退了多厚。融掉一层薄壳，体积约等于半球面面积乘以厚度。这个面积也恰好出现在融化率中。

$$
V(t)=\frac23\pi [r(t)]^3,\qquad A(t)=2\pi[r(t)]^2.
$$

用链式法则，$V'(t)=A(t)r'(t)=-kA(t)$。融尽前 $A(t)>0$，约去便得 $r'(t)=-k$。这次变化率已知，可以直接求出

$$
r(t)=r_0+\int_0^t(-k)\,ds=r_0-kt.
$$

由 $[r(3)/r_0]^3=V(3)/V_0=1/8$ 得 $r(3)=r_0/2$。前三小时半径缩短了一半，另一半也要三小时。全部融化共需 $\boxed{6\,\mathrm h}$。

### 从导数还原函数，再研究积分上限函数

已知 $f(a)$ 和连续的导函数 $f'$，用初值加上变化量还原 $f$。反过来，若 $f$ 可积，$F(x)=\int_a^x f(t)\,dt$，则 $F$ 的差商是 $f$ 在一小段上的平均值，

$$
f(x)=f(a)+\int_a^x f'(t)\,dt,\qquad
\frac{F(x+\Delta x)-F(x)}{\Delta x}
=\frac1{\Delta x}\int_x^{x+\Delta x}f(t)\,dt.
$$

在 $f$ 连续的内点，右边的平均值趋于 $f(x)$，所以 $F'(x)=f(x)$。

#### 2023 年应用与证明题 1｜最大值在 $e$ 还是 $e^2$ 处取得？

[题目](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/104)。设曲线 $y=f(x)$（$x>0$）经过 $(1,2)$，$f$ 可导，对任意实数 $t$ 都有 $f'(e^t)=1-t$。求 $f(x)$ 的表达式，再求 $F(x)=\int_1^x f(u)\,du$ 在 $(0,+\infty)$ 上的最大值。

**先求 $f$ 的表达式。** 题设给的是导函数在 $e^t$ 处的值。对任意 $u>0$，取 $t=\ln u$，得 $f'(u)=1-\ln u$。只有对复合函数 $f(e^t)$ 关于 $t$ 求导，才需要乘上 $e^t$。

由分部积分 $\int_1^x\ln u\,du=[u\ln u]_1^x-(x-1)$，结合 $f(1)=2$ 得

$$
\begin{aligned}
f(x)&=2+\int_1^x(1-\ln u)\,du\\
    &=2+(x-1)-[x\ln x-(x-1)]\\
    &=\boxed{x(2-\ln x)}.
\end{aligned}
$$

**再求 $F$ 的最大值。** $f'(x)=1-\ln x$，而 $F'(x)=f(x)=x(2-\ln x)$。把两个导数的符号放在一起看。

| 区间 | $f'$ 的符号 | $f$ 的变化 | $F'=f$ 的符号 | $F$ 的变化 |
| --- | --- | --- | --- | --- |
| $(0,e)$ | 正 | 递增 | 正 | 递增 |
| $(e,e^2)$ | 负 | 递减 | 正 | 递增 |
| $(e^2,+\infty)$ | 负 | 递减 | 负 | 递减 |

在 $e<x<e^2$ 上，新加的窄条越来越矮，高度却仍为正。因此 $f$ 在 $e$ 处已经达到最大值，$F$ 一直增加到 $e^2$ 处才达到最大值。用分部积分算这一处的值，

$$
\begin{aligned}
F(e^2)&=\int_1^{e^2}(2u-u\ln u)\,du\\
&=\left[u^2-\frac{u^2}{2}\ln u\right]_1^{e^2}
  +\int_1^{e^2}\frac u2\,du\\
&=-1+\frac{e^4-1}{4}=\boxed{\frac{e^4-5}{4}}.
\end{aligned}
$$

### 选做练习：积分上限函数求导的两个检查

#### 2021 年证明题 1｜被积函数在零点不连续

[题目](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/98)。设 $x<0$ 时 $f(x)=x$，$x\ge0$ 时 $f(x)=x+1$。求 $F(x)=\int_{-1}^x f(t)\,dt$ 在 $[-1,1]$ 上的表达式，证明 $F$ 在 $0$ 处不可导。

$f$ 在 $0$ 处跳跃，不能直接用 $F'(0)=f(0)$。还要检查差商。单点的取值不影响积分，越过 $0$ 时保留左半段积出的 $-1/2$，

$$
F(x)=\begin{cases}
\dfrac{x^2-1}{2},&-1\le x<0,\\[4pt]
-\dfrac12+\dfrac{x^2}{2}+x,&0\le x\le1.
\end{cases}
$$

因此

$$
\frac{F(\Delta x)-F(0)}{\Delta x}
=\begin{cases}
\Delta x/2,&\Delta x<0,\\
1+\Delta x/2,&\Delta x>0.
\end{cases}
$$

左导数为 $0$，右导数为 $1$，两者不等，故 $F$ 在 $0$ 处不可导。

#### 2021 年计算题 5 第（1）问｜上限是 $x^2$

[题目](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/103)。设 $F(x)=\int_0^{x^2}e^{-t^2}\,dt$，求曲线 $y=F(x)$ 的拐点。

把 $F(x)$ 写成 $G(x^2)$，其中 $G(u)=\int_0^u e^{-t^2}\,dt$。上限处的函数值要乘以上限的导数，

$$
F'(x)=G'(x^2)\cdot 2x=2xe^{-x^4},\qquad
F''(x)=2(1-4x^4)e^{-x^4}.
$$

在 $|x|<1/\sqrt2$ 时 $F''>0$，在 $|x|>1/\sqrt2$ 时 $F''<0$。两处凹凸性都改变，代回 $F$ 时积分上限都是 $1/2$。两个拐点为

$$
\boxed{\left(\pm\frac1{\sqrt2},\ \int_0^{1/2}e^{-t^2}\,dt\right)}.
$$

### 本课结论

- 图形有对称轴，先看一根截线翻过去落在哪里。同一根截线的两端互换，就检查半径之和。两根截线互换，就比较截面积。
- 化简乘积的积分，先检查一个因子在整段上怎样对应，再合并另一个因子。最后看相加的是两份完整的积分，还是一份积分的两部分。
- 从导数恢复函数，初值决定从哪里出发。融雪题还多了一步，剩余体积决定表面积，表面积又决定体积变化率。下一章会继续研究变化率取决于未知函数本身的情形。

## 补充题目

### 2020 年计算题 6：幂指函数极限与广义积分

设

$$
\lim_{x\to0}
\left(
\frac{1-ax}{1+ax}
\right)^{2/x}
=
\int_a^{+\infty}xe^{-4x}\,dx,
$$

求常数 $a$。

对固定的 $a$，当 $x$ 充分接近 $0$ 时，$1\pm ax>0$。先求左侧幂指函数取对数后的极限，

$$
\begin{aligned}
&\lim_{x\to0}
\frac2x
\bigl[\ln(1-ax)-\ln(1+ax)\bigr]\\
&=
\lim_{x\to0}
\frac2x
\bigl[-2ax+o(x)\bigr]\\
&=
-4a,
\end{aligned}
$$

所以左侧极限为 $e^{-4a}$。

右侧先在有限区间 $[a,b]$ 上积分，再令 $b\to+\infty$：

$$
\begin{aligned}
\int_a^{+\infty}xe^{-4x}\,dx
&=
\lim_{b\to+\infty}
\left[
-\left(\frac{x}{4}+\frac1{16}\right)e^{-4x}
\right]_a^b\\
&=
\left(\frac a4+\frac1{16}\right)e^{-4a}.
\end{aligned}
$$

由于 $e^{-4a}\neq0$，两侧相等给出

$$
1=\frac a4+\frac1{16},
$$

因此

$$
\boxed{a=\frac{15}{4}}.
$$
