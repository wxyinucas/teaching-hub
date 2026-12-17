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

---
<!-- lesson: 第六次课 -->
<!-- layout: cover -->
# 从一池水到无限长的细棒
> 第六次课

高等数学（上） · T08

---
<!-- layout: agenda -->
# 本次课的内容

1. 同一池水，抽水做功与池壁受力
2. 同一根细棒，距离与方向怎样影响引力
3. 无穷区间上的广义积分

---
<!-- section: 抽水做功 -->

---
# 进水口在池底，水泵要补上多大的高度差？

![池底接通开口竖管，管内水面与池内水面齐平。池深 H，水深 H−h，当前水面到池口的高度差为 h](assets/2026-fall/calculus-i/topic-08/pump-layer-model.svg)

<!-- footer -->
水压能把水推到当前水面。两端都通大气，忽略损耗和动能变化，水泵只需补上 $H-(H-h)=h$。

---
<!-- layout: columns -->
# 从一层水到整池水

长方体水池长 $L$、宽 $B$、深 $H$。把满池水抽到池口，水面每下降 $dh$ 要做多少功？

<!-- column -->
## 体积
**底面积 × 厚度**

$$
dV=LB\,dh
$$

<!-- column -->
## 重量
**单位体积重量 × 体积**

$$
dG=\rho g\,dV
$$

<!-- column -->
## 功
**重量 × 提升距离**

$$
dW=h\,dG
$$

<!-- footer -->
$\displaystyle W=\rho gLB\int_0^Hh\,dh=\rho gLBH\cdot\frac H2$

---
# 教材第 193 页例 2

深 $4\,\mathrm m$、底面半径 $10\,\mathrm m$ 的圆柱形水池装满水。求把水全部抽到池口所需的功。

从池口向下量深度 $x$，每层水的截面积都相同。

$$
A(x)=100\pi,\qquad D(x)=x,\qquad 0\le x\le4
$$

$$
W=\rho g\int_0^4 100\pi x\,dx
$$

<!-- footer -->
$\rho=10^3\,\mathrm{kg/m^3}\qquad g=10\,\mathrm{N/kg}$

---
# 换一个容器，截面积和提升距离怎样变

![满水圆柱、满水旋转抛物面容器、半箱水的球形水箱，比较水层与出口位置](assets/2026-fall/calculus-i/topic-08/pump-comparison.svg)

<!-- footer -->
从下往上量高度 $y$，水层的功为 $dW=\rho g\,A(y)D(y)\,dy$。

---
# 2023 年选择题 5

将 $y=x^2$（$0\le x\le1$）绕 $y$ 轴旋转。所得容器盛满水，求把水抽到顶部所需的功。

$$
x=\sqrt y\quad\Longrightarrow\quad A(y)=\pi x^2=\pi y
$$

$$
D(y)=1-y,\qquad 0\le y\le1
$$

$$
W=\rho g\int_0^1\pi y(1-y)\,dy
$$

<!-- footer -->
水面每下降相同的微小高度，水层越来越轻，提升距离 $h=1-y$ 越来越大。　[打开抽水做功 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=pumping-work)

---
# 机动 · 教材第 196 页习题 5-7 第 5 题

半径为 $3\,\mathrm m$ 的球形水箱装有半箱水。把水抽到水箱顶部上方 $7\,\mathrm m$ 处，求所需的功。

以球心为原点，竖直向上量高度 $y$，出口高度为 $3+7=10$。

$$
-3\le y\le0,\qquad A(y)=\pi(9-y^2),\qquad D(y)=10-y
$$

$$
W=\rho g\pi\int_{-3}^0(9-y^2)(10-y)\,dy
$$

---
<!-- section: 水压力 -->

---
# 水留在池中，长边池壁受到多大的力

![池壁正面显示深度和水平窄带，侧面显示水对池壁的压力垂直于池壁](assets/2026-fall/calculus-i/topic-08/hydrostatic-strip-model.svg)

<!-- footer -->
在深度 $h$ 处，压强 $p(h)=\rho gh$，窄带面积 $dA=L\,dh$。

---
<!-- layout: columns -->
# 同一深度，两种作用

<!-- column -->
## 水平水层
**抽水做功**

$$
dG=\rho g LB\,dh
$$

$$
dW=h\,dG
$$

$h$ 是到池口的提升距离。

<!-- column -->
## 竖直池壁上的水平窄带
**水对池壁的压力**

$$
dA=L\,dh
$$

$$
dF=\rho gh\,dA
$$

$h$ 是决定压强的水深。

<!-- footer -->
同样一池水，若把出水口抬高 $2\,\mathrm m$，抽水的功和抽水前的池壁压力，哪一个会变？

---
# 竖直平板上的水压力

从水面向下量深度 $h$。平板浸水部分的上、下沿分别在 $h_1$ 和 $h_2$ 处。

$$
dF=\underbrace{\rho gh}_{\text{压强}}
\cdot\underbrace{w(h)\,dh}_{\text{窄带面积}}
$$

$$
F=\rho g\int_{h_1}^{h_2}h\,w(h)\,dh
$$

<!-- footer -->
同一块平板上，水的压力都垂直于板面，方向相同。

---
# 2022 年选择题 7

宽 $a\,\mathrm m$、高 $h\,\mathrm m$ 的矩形闸门竖直放入水中，上沿与水面平齐。求一侧所受水压力。

用 $x$ 表示深度。每条窄带的宽度都是 $a$。

$$
dF=\rho gx\cdot a\,dx,\qquad F=\rho g\int_0^h ax\,dx
$$

<!-- footer -->
若把闸门整体下移 $2\,\mathrm m$，积分的上下限怎样变？

---
# 教材第 194—195 页例 4

半径为 $R$ 的圆柱形水桶横放并盛有半桶水。求一个端面所受的水压力。

水面经过圆心。向下量深度 $x$，水平弦长为 $w(x)$。

$$
\left(\frac{w(x)}2\right)^2+x^2=R^2
\quad\Longrightarrow\quad w(x)=2\sqrt{R^2-x^2}
$$

$$
F=2\rho g\int_0^R x\sqrt{R^2-x^2}\,dx
$$

---
# 同一块三角形平板，哪种摆法受力更大

![底边与顶点分别贴水面，同一深度处右图窄带更宽](assets/2026-fall/calculus-i/topic-08/triangle-pressure-flip.svg)

<!-- footer -->
两次都让平板最上端贴着水面。比较深度 $x=3a/4$ 处的条宽。

---
# 教材第 196 页习题 5-7 第 8 题
高 $a$、底 $b$ 的三角板竖直放置。先让底边贴水面，再翻转成顶点贴水面，水压力变为原来的几倍？

$$
w_1(x)=b\left(1-\frac xa\right),
\qquad
w_2(x)=\frac ba x.
$$

$$
F_1=\rho g\int_0^a xw_1(x)\,dx,
\qquad
F_2=\rho g\int_0^a xw_2(x)\,dx.
$$

$$
\boxed{F_2=2F_1}.
$$

---
# 2025 年应用题 1（2）

长 $10\,\mathrm m$、宽 $4\,\mathrm m$、深 $2\,\mathrm m$ 的游泳池注满水，求游泳池四壁的压力。

$$
F_w=\rho g\int_0^2 wh\,dh=2w\rho g
$$

$$
F_{10}=20\rho g,\qquad F_4=8\rho g
$$

$$
2F_{10}+2F_4=56\rho g
$$

<!-- footer -->
各量取国际单位制数值，四个力的大小之和为 $56\rho g\,\mathrm N$。这些力的合力是多少？

---
<!-- section: 细棒的引力 -->

---
# 教材第 195 页例 5 · 细棒怎样吸引质点

![细棒沿 x 轴放置，质点 M 位于 y 轴上。左右对称的两段细棒把质点分别拉向左下和右下，合力竖直向下](assets/2026-fall/calculus-i/topic-08/gravity-mass-element.svg)

<!-- footer -->
均匀细棒长 $l$，线密度为 $\mu$。质量为 $m$ 的质点 $M$ 在中垂线上，距中点 $a$。求细棒对它的引力。

---
<!-- layout: columns -->
# 水平分量抵消，竖直分量都向下

取 $Q=(x,0)$ 附近的一小段，$dm=\mu\,dx$，$r=\sqrt{x^2+a^2}$，$dF=Km\,dm/r^2$。

<!-- column -->
## 水平分量

$$
dF_x=\frac{x}{r}\,dF
$$

把 $x$ 换成 $-x$，分量变号。

<!-- column -->
## 竖直分量

$$
dF_y=-\frac{a}{r}\,dF
$$

把 $x$ 换成 $-x$，分量不变。

<!-- footer -->
$\displaystyle F_x=0,\qquad F_y=-2Kma\mu\int_0^{l/2}\frac{dx}{(x^2+a^2)^{3/2}}$

---
# 每一小份对总量贡献多少

| 问题 | 从图上读什么 | 怎样累加 |
| --- | --- | --- |
| 抽水做功 | 水层截面积、提升距离 | 重量 $\times$ 提升距离 |
| 池壁受力 | 水深、窄带宽度 | 压强 $\times$ 窄带面积 |
| 细棒引力 | 质量、距离、方向 | 分别累加各方向的分量 |

---
<!-- section: 反常积分 -->

---
<!-- layout: cover -->
# 无穷区间上的广义积分
> 反常积分

把细棒的远端一直向右延长

---
# 习题 5-7 第 10 题 · 质点移到延长线上

![质点在左端外，质量元与质点相距 a+x，细棒沿水平方向向右延长](assets/2026-fall/calculus-i/topic-08/gravity-extension.svg)

<!-- footer -->
每段引力都向右。近端不动，远端不断右移，引力会无限增大吗？

---
# 先算有限长的棒，再让远端移走

$$
dm=\mu\,dx,\qquad r=a+x,\qquad 0\le x\le l
$$

$$
F(l)=Km\mu\int_0^l\frac{dx}{(a+x)^2}
=Km\mu\left(\frac1a-\frac1{a+l}\right)
$$

$$
\lim_{l\to+\infty} F(l)=\frac{Km\mu}{a}
$$

<!-- footer -->
近端距离 $a>0$、线密度 $\mu$ 固定。细棒的质量无限增大，引力趋向有限值。

---
# 用距离作变量，远端就在上限处

![反平方曲线下从固定起点 a 到三个不同有限端点的面积](assets/2026-fall/calculus-i/topic-08/improper-moving-endpoint.svg)

<!-- footer -->
$\displaystyle r=a+x,\quad b=a+l,\quad y=\frac1{r^2},\qquad \lim_{b\to+\infty}\int_a^b\frac{dr}{r^2}=\frac1a$

---
# 单侧无穷区间的定义

设 $f$ 在每一段有限闭区间上都可积。把有限端点移向无穷远。

$$
\int_a^{+\infty}f(x)\,dx=\lim_{b\to+\infty}\int_a^bf(x)\,dx
$$

$$
\int_{-\infty}^bf(x)\,dx=\lim_{\alpha\to-\infty}\int_\alpha^bf(x)\,dx
$$

<!-- footer -->
相应极限存在且有限时称为收敛，否则称为发散。

---
<!-- layout: columns -->
# 对称截取得到零，能说明积分收敛吗？

$\displaystyle \int_{-R}^{0}x\,dx=-\frac{R^2}{2}\to-\infty,\qquad \int_0^R x\,dx=\frac{R^2}{2}\to+\infty$

<!-- column -->
## 对称截取

$$
\int_{-R}^R x\,dx=0
$$

两个三角形面积相等，符号相反。

<!-- column -->
## 右端多取一个单位

$$
\int_{-R}^{R+1}x\,dx=R+\frac12
$$

多出的梯形宽为 $1$，面积却趋于 $+\infty$。

<!-- footer -->
两种取法都让左端趋于 $-\infty$、右端趋于 $+\infty$，结果却不同。

---
# 双侧广义积分要看两个独立的极限

固定一个有限点 $c$，取 $\alpha<c<\beta$。

$$
\int_\alpha^\beta f(x)\,dx
=\int_\alpha^c f(x)\,dx+\int_c^\beta f(x)\,dx
$$

当左右两个极限都存在且有限时，定义

$$
\int_{-\infty}^{+\infty} f(x)\,dx
=\lim_{\alpha\to-\infty}\int_\alpha^c f(x)\,dx
+\lim_{\beta\to+\infty}\int_c^\beta f(x)\,dx.
$$

<!-- footer -->
只要有一侧发散，整个积分就发散。因此 $\displaystyle\int_{-\infty}^{+\infty}x\,dx$ 发散。

---
<!-- layout: columns -->
# 教材第 197 页例 1 · 两侧为什么都收敛？

计算 $\displaystyle\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}$。

<!-- column -->
## 看原函数的两个极限

$$
\begin{aligned}
\lim_{x\to-\infty}\arctan x&=-\frac{\pi}{2},\\
\lim_{x\to+\infty}\arctan x&=\frac{\pi}{2}.
\end{aligned}
$$

两个极限都有限，可以直接作差。

<!-- column -->
## 利用偶函数的对称性

$$
\int_{-R}^0\frac{1}{1+x^2}\,dx
=\int_0^R\frac{1}{1+x^2}\,dx
$$

两侧的积分都等于 $\arctan R$，都趋于 $\pi/2$。

<!-- footer -->
$\displaystyle \left[\arctan x\right]_{-\infty}^{+\infty}=\frac{\pi}{2}-\left(-\frac{\pi}{2}\right)=2\int_0^{+\infty}\frac{dx}{1+x^2}=\pi$

---
<!-- layout: columns -->
# 对称截取也得到 π，积分就收敛吗？

把前两个例子的被积函数相加，得到 $\displaystyle f(x)=x+\frac{1}{1+x^2}$。

<!-- column -->
## 对称截取

$$
\int_{-R}^R f(x)\,dx
=0+2\arctan R
$$

$x$ 这一项恰好抵消，结果仍趋于 $\pi$。

<!-- column -->
## 单看右侧

$$
\int_0^R f(x)\,dx
=\frac{R^2}{2}+\arctan R
$$

右侧积分趋于 $+\infty$，原积分发散。

<!-- footer -->
这个函数既非奇函数也非偶函数。对称截取仍能掩盖发散，判断收敛要分别看左右两侧。

---
<!-- layout: columns -->
# 教材第 198 页例 2 · 尾部还剩多少面积？

判断 $\displaystyle\int_0^{+\infty}\arctan x\,dx$ 的敛散性。

<!-- column -->
## 截取尾部的一段
![从 R 到 b，曲线 y = arctan x 下方能放入一个高为 π/4、宽为 b − R 的矩形](assets/2026-fall/calculus-i/topic-08/improper-arctan-tail.svg)

<!-- column -->
## 收敛对尾部的要求

从 $R$ 到 $+\infty$ 的部分称为**尾部**。对非负函数，若积分收敛，随着 $R$ 向右移动，尾部的总面积必趋于零。

当 $x\ge R\ge 1$ 时，$\arctan x\ge \arctan 1=\pi/4$。
因此对任意 $b>R$，

$$
\int_R^b \arctan x\,dx \ge \frac{\pi}{4}(b-R).
$$

<!-- footer -->
固定任意 $R\ge 1$，让 $b\to+\infty$。矩形的高保持不变，宽无限增大，故原积分**发散**。

---
# 教材第 198 页例 3 · 幂函数的衰减速度

设 $a>0$，先取有限上限 $b>a$。

$$
\int_a^b\frac{dx}{x^p}
=\begin{cases}
\ln b-\ln a,&p=1,\\[6pt]
\displaystyle\frac{b^{1-p}-a^{1-p}}{1-p},&p\ne1.
\end{cases}
$$

$$
\int_a^{+\infty}\frac{dx}{x^p}\ \text{收敛}
\quad\Longleftrightarrow\quad p>1
$$

<!-- footer -->
当 $p>1$ 时，$b^{1-p}\to0$，积分值为 $\displaystyle\frac{a^{1-p}}{p-1}$。

---
# 教材第 200 页习题 5-8 第 1 题

判断下列积分的敛散性，若收敛，求出积分值。

$$
\int_1^{+\infty}\frac{dx}{x^4}
\qquad\qquad
\int_1^{+\infty}\frac{dx}{\sqrt{x}}
$$

<!-- footer -->
两条曲线都趋于零。各自的幂指数是多少？

---
# 2023 年填空题 3

计算 $\displaystyle\int_2^{+\infty}\frac{dx}{x(\ln x)^2}$。先把上限换成有限的 $b>2$。

$$
u=\ln x,\qquad du=\frac{dx}{x},\qquad [2,b]\ \longrightarrow\ [\ln2,\ln b]
$$

$$
\int_2^b\frac{dx}{x(\ln x)^2}
=\int_{\ln2}^{\ln b}\frac{du}{u^2}
=\frac1{\ln2}-\frac1{\ln b}
$$

<!-- footer -->
令 $b\to+\infty$，得到 $\displaystyle\frac1{\ln2}$。

---
# 2024 年选择题 4

下限换成 $e$，求积分值。

$$
\int_e^{+\infty}\frac{dx}{x\ln^2x}
$$

<!-- footer -->
令 $u=\ln x$，新下限是多少？

---
# 机动 · 教材第 200 页习题 5-8 第 1 题（3）

设 $a>0$，计算 $\displaystyle\int_0^{+\infty}e^{-ax}\,dx$。

$$
\int_0^b e^{-ax}\,dx=\frac{1-e^{-ab}}a
$$

<!-- footer -->
当 $b\to+\infty$ 时，哪一项趋于零？

---
# 机动 · 2020 年计算题 6

已知

$$
\lim_{x\to0}\left(\frac{1-ax}{1+ax}\right)^{2/x}
=\int_a^{+\infty}xe^{-4x}\,dx
$$

求常数 $a$。

<!-- footer -->
左侧作指数对数变换，右侧在有限区间上分部积分，再让上限趋于无穷。

---
# 细棒无限延长，引力为什么有极限

引力按距离的平方衰减。由于 $p=2>1$，细棒无限延长时，引力仍有有限的极限。

$$
F=Km\mu\int_a^{+\infty}\frac{dr}{r^2}=\frac{Km\mu}{a},\qquad a>0
$$

<!-- footer -->
一个无穷端点对应一个极限。两端都无限延伸时，两个极限要分别检查。

---
<!-- lesson: 第八次课 -->
# 定积分及其应用 · 知识地图

![从黎曼和与元素法到定积分，移动上限后借助微积分基本定理回到计算，截断并取极限得到广义积分](assets/2026-fall/calculus-i/topic-08/definite-integral-map.svg)

---
<!-- layout: exercise -->
<!-- timer: 120 -->
<!-- formulas: none -->
# 已知积分等式，求定积分

设连续函数 $f(x)$ 满足 $\displaystyle\int_0^x f(x-t)\,\mathrm{d}t=\mathrm{e}^{-2x}-1$。

求定积分 $\displaystyle\int_0^1 f(x)\,\mathrm{d}x$。

<!-- footer -->
[镜像函数与积分演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=reflection-substitution)

---
<!-- layout: exercise -->
<!-- timer: 180 -->
<!-- formulas: none -->
# 例 7 · 含根式的定积分

设 $n$ 为正整数，计算定积分

$$
\int_0^{n\pi}\sqrt{1+\sin 2x}\,\mathrm{d}x.
$$

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 第 9 题（1） · 圆与心形线

求曲线 $\rho=3\cos\theta$ 与 $\rho=1+\cos\theta$ 各自所围区域的公共面积。

![圆、心形线及两者的公共部分](assets/2026-fall/calculus-i/topic-08/circle-cardioid.svg)

<!-- footer -->
[极坐标与面积元演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=polar-area)

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 第 9 题（2） · 圆与双纽线

求曲线 $\rho=\sqrt{2}\sin\theta$ 与 $\rho^2=\cos 2\theta$ 各自所围区域的公共面积。

![圆、双纽线及两者的公共部分](assets/2026-fall/calculus-i/topic-08/circle-lemniscate.svg)

<!-- footer -->
[极坐标与面积元演示](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=polar-area)

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 同一区域绕两根坐标轴旋转

求 $y=2\sin x$（$0\le x\le\pi$）与 $x$ 轴所围区域分别绕 $x$ 轴、$y$ 轴旋转一周所得的体积。

<!-- footer -->
[打开 3D 演示 · 旋转体与动态截面](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=revolution)

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 综合题 649 · 半圆与抛物线

求 $y=\sqrt{1-(x-2)^2}$ 与 $y=x^2-4x+3$ 围成的平面图形分别绕 $x$ 轴和 $y$ 轴旋转一周所形成的旋转体的体积 $V_x$ 和 $V_y$。

![半圆与抛物线所围区域，左图标出穿过横轴的竖线段，右图标出横轴上、下方的两条水平线段](assets/2026-fall/calculus-i/topic-08/revolution-649.svg)

<!-- footer -->
[打开 3D 演示 · 半圆与抛物线](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=revolution&problem=649)

---
<!-- layout: exercise -->
<!-- timer: 180 -->
<!-- formulas: none -->
# 例 4 · 半球形雪堆的融化

雪堆在融化过程中始终保持半球形。体积融化率与半球面面积 $A$ 成正比，比例系数为 $k>0$。

雪堆的初始半径为 $r_0$，开始融化的 $3$ 小时内，融化了原体积的 $\dfrac78$。

从开始到全部融化需要多少时间？

---
<!-- layout: question -->
# 专题一 · 反射与周期平移
> 抽象函数与具体函数相乘的定积分

---
<!-- layout: exercise -->
<!-- timer: 120 -->
<!-- formulas: none -->
# 复习例题

设 $f$ 在 $[0,1]$ 上连续。证明

$$
\int_0^\pi x f(\sin x)\,\mathrm{d}x
=\frac{\pi}{2}\int_0^\pi f(\sin x)\,\mathrm{d}x.
$$

---
<!-- layout: exercise -->
<!-- timer: 180 -->
<!-- formulas: none -->
# 2022 年证明题 2（7 分）

设 $f$ 是以 $\pi$ 为周期的连续函数。证明

$$
\int_0^{2\pi}(\sin x+x)f(x)\,\mathrm{d}x
=\int_0^\pi(2x+\pi)f(x)\,\mathrm{d}x.
$$

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 综合练习（自拟）

设 $f$ 在 $[0,1]$ 上连续。证明

$$
\int_0^{2\pi}(\cos x+x)f(|\sin x|)\,\mathrm{d}x
=\pi\int_0^{2\pi}f(|\sin x|)\,\mathrm{d}x.
$$

---
<!-- layout: question -->
# 专题二 · 积分上限函数与微分学
> 可导性、极限、拐点与最值

---
<!-- layout: exercise -->
<!-- timer: 180 -->
<!-- formulas: none -->
# 2021 年证明题 1（9 分）

已知

$$
f(x)=\begin{cases}
x,& x<0,\\
x+1,& x\ge 0,
\end{cases}
\qquad F(x)=\int_{-1}^x f(t)\,\mathrm{d}t.
$$

求 $F(x)$ 在 $[-1,1]$ 上的表达式，并证明它在 $x=0$ 处不可导。

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 2023 年填空题 4（3 分）

设 $g$ 连续，且

$$
f(x)=\int_0^1 g(xt)\,\mathrm{d}t,\qquad
\lim_{x\to0}\frac{g(x)}{\sin x}=6.
$$

求 $f'(0)$。

---
<!-- layout: exercise -->
<!-- timer: 120 -->
<!-- formulas: none -->
# 2021 年选择题 5（3 分）

设 $f(x)=\displaystyle x^2-\int_0^{x^2}\cos t\,\mathrm{d}t$，$g(x)=\sin^6 x$。

当 $x\to0$ 时，$f(x)$ 是 $g(x)$ 的（　　）。

A. 高阶无穷小　　　B. 低阶无穷小

C. 等价无穷小　　　D. 同阶但非等价无穷小

---
<!-- layout: exercise -->
<!-- timer: 180 -->
<!-- formulas: none -->
# 2020 年计算题 1（8 分）

求极限

$$
\lim_{x\to0}
\frac{\displaystyle\int_0^{\sin^2 x}\ln(1+t^2)\,\mathrm{d}t}
{x^2(\mathrm{e}^{2x}-1)}.
$$

---
<!-- layout: exercise -->
<!-- timer: 120 -->
<!-- formulas: none -->
# 2024 年选择题 3（3 分）

极限 $\displaystyle\lim_{x\to\infty}\frac{\displaystyle\int_0^{x^2}\arctan t\,\mathrm{d}t}{x^2}$ 的值为（　　）。

A. $0$　　　　B. $1$　　　　C. $\dfrac{\pi}{2}$　　　　D. $\infty$

---
<!-- layout: exercise -->
<!-- timer: 180 -->
<!-- formulas: none -->
# 2021 年计算题 5 第（1）问

设

$$
F(x)=\int_0^{x^2}\mathrm{e}^{-t^2}\,\mathrm{d}t.
$$

求曲线 $y=F(x)$ 的拐点。

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 2023 年应用与证明题 1（7 分）

设曲线 $y=f(x)$（$x>0$）经过点 $(1,2)$，$f$ 可导且满足

$$
f'(\mathrm{e}^t)=1-t,\qquad t\in\mathbb R.
$$

1. 求 $f(x)$。
2. 求 $F(x)=\displaystyle\int_1^x f(t)\,\mathrm{d}t$ 在 $(0,+\infty)$ 上的最大值。

---
<!-- layout: question -->
# 机动练习
> 黎曼和、微元法与旋转体最值

---
<!-- layout: exercise -->
<!-- timer: 180 -->
<!-- formulas: none -->
# 机动一 · 黎曼和（自拟）

求极限

$$
\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+(2k-1)^2}.
$$

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 机动二 · 2023 年选择题 5 拓展

区域 $D$ 由 $y=x^2$ 和 $y=1$ 围成，长度以米计。设水的密度为 $\rho$，重力加速度为 $g$。

1. 求 $D$ 的面积。
2. 求 $D$ 绕 $y$ 轴旋转一周所得立体的体积。
3. 将该立体视为敞口容器，装满水。忽略损耗，求把水全部抽到容器口所做的功。
4. 平板 $D$ 竖直放置，上沿与水面齐平。求一侧的水压力。

---
<!-- layout: exercise -->
<!-- timer: 240 -->
<!-- formulas: none -->
# 机动三 · 2022 年应用题（9 分）

设 $0<a<2$。直线 $x=a$ 将曲线 $y=2x^2$ 与 $x$ 轴在 $[0,2]$ 上围成的区域分成两部分，右侧记为 $D_1$，左侧记为 $D_2$。

1. 求 $D_1$ 绕 $x$ 轴、$D_2$ 绕 $y$ 轴旋转一周所得的体积 $V_1$、$V_2$。
2. $a$ 为何值时，$V_1+V_2$ 取得最大值？求该最大值。
