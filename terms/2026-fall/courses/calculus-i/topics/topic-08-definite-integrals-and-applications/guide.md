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

分界点不是 $x=0$，而由 $x-1=0$ 得到 $x=1$。因此

$$
f(x-1)
=
\begin{cases}
1+(x-1)^2,&\dfrac12\leq x<1,\\
e^{1-x},&1\leq x\leq2.
\end{cases}
$$

按 $x=1$ 拆分：

$$
\begin{aligned}
\int_{1/2}^2f(x-1)\,dx
&=
\int_{1/2}^1[1+(x-1)^2]\,dx
+
\int_1^2e^{1-x}\,dx\\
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
