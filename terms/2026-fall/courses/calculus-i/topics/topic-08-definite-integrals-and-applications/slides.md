<!-- lesson: 第一次课 -->
<!-- layout: cover -->
# 从有限近似到累积总量
> 定积分第一课

高等数学（上） · T08

---
<!-- layout: columns -->
# 不定积分与定积分在回答不同问题

<!-- column -->
## 不定积分
**反求函数**

已知导数 $f(x)$，寻找一族原函数：

$$
\int f(x)\,dx=F(x)+C.
$$

<!-- column -->
## 定积分
**累积总量**

局部贡献不断变化，怎样把整个区间上的贡献相加？

$$
\text{总量}=\lim\sum\text{局部贡献}.
$$

<!-- footer -->
后面的微积分基本公式将把这两个问题连接起来。

---
<!-- layout: agenda -->
# 本次课的两个重点

1. 极限怎样逼近面积
2. 这个极限究竟对谁取

---
<!-- section: 极限怎样逼近面积 -->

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
- 增加边数后，两个有限估计之间的缝隙逐渐消失。
- [打开“从割圆到定积分” Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral)

<!-- footer -->
边数增加是操作；上下估计的缝隙趋于零，才使目标面积被唯一确定。

---
# 四分之一圆也是曲边梯形

单位圆第一象限的边界为

$$
y=\sqrt{1-x^2},
\qquad
0\leq x\leq1.
$$

- 圆的四分之一面积，可以改读为曲线下方的面积。
- 沿 $x$ 轴把区域切成许多窄条，用简单图形估计每一小块。

<!-- footer -->
同一个面积换一种读法，割圆中的“夹住目标”将变成小块面积的求和。

---
# 一种便于计算的分割与取点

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

<!-- footer -->
等分与右端点只是第一种方便的选择。

---
# 有限估计的极限

矩形面积相加得到

$$
S_n
=\sum_{i=1}^n
f\!\left(\frac in\right)\frac1n.
$$

分割不断加细时，有限估计逼近曲边梯形面积：

$$
\boxed{
A
=\lim_{n\to\infty}
\sum_{i=1}^n
f\!\left(\frac in\right)\frac1n
}.
$$

<!-- footer -->
这个公式仍固定了等分、右端点和 $n\to\infty$；下一部分将逐一解除这些限制。

---
<!-- layout: columns -->
# 三种局部模型

保持同一条曲线与同一组分点，只改变每个小区间上的近似方式。

<!-- column -->
## 矩形
**常量近似**

用一个代表高度代替这一小段曲线。

<!-- column -->
## 梯形
**直线近似**

用连接两个端点的线段代替曲线。

<!-- column -->
## 抛物线
**二次近似**

用端点与中点确定的二次函数代替曲线。

<!-- footer -->
[打开曲边梯形 Demo，比较三种局部模型](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=riemann)

---
<!-- section: 这个极限究竟对谁取 -->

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
S(P,\xi)=\sum_{i=1}^n f(\xi_i)\Delta x_i.
$$

<!-- footer -->
[打开 Demo，分别尝试“重新分割”和“重新取样”](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/demos/definite-integral?scene=riemann)

---
# 分割的模

记分割中最宽的小区间为

$$
\boxed{
\lambda(P)
=\max_{1\leq i\leq n}\Delta x_i
}.
$$

- $n\to\infty$ 仍可能保留一段很宽的小区间。
- 代表点 $\xi_i$ 只需留在各自的小区间内，不趋向某个共同的固定点。

$$
\text{真正的极限过程是}\qquad \lambda(P)\to0.
$$

<!-- footer -->
最宽的一段也趋于零，才能保证整个区间上的所有小段同时变细。

---
# 上下估计夹住所有矩形和

在第 $i$ 个小区间上记

$$
m_i=\min f(x),
\qquad
M_i=\max f(x).
$$

则任取代表点 $\xi_i$ 都有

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
两端分别称为达布下和与达布上和；本节只使用夹逼直观。

---
# 定积分的定义

如果当 $\lambda(P)\to0$ 时，不论怎样划分、怎样选择代表点，积分和都趋向同一个常数 $I$，就定义

$$
\boxed{
\int_a^b f(x)\,dx
=
\lim_{\lambda(P)\to0}
\sum_{i=1}^n f(\xi_i)\Delta x_i
}.
$$

- 任意划分；
- 任意代表点；
- 同一个共同极限。

<!-- footer -->
本节直接接受：连续函数在闭区间上可积。

---
# 定积分中的四个对象

| 记号 | 含义 |
| --- | --- |
| $f(x)$ | 被积函数：每单位小块贡献多少 |
| $[a,b]$ | 积分区间：在哪里累加 |
| $x$ | 积分变量：怎样描述小块的位置 |
| $\displaystyle\int_a^b f(x)\,dx$ | 积分和的共同极限，是一个确定的数 |

<!-- footer -->
$\int f(x)\,dx$ 表示一族原函数；它与定积分不是同一个对象。

---
<!-- layout: columns -->
# 密度模型把区域与函数分开

$$
\Delta m_i\approx\rho(\xi_i)\Delta x_i.
$$

<!-- column -->
## 在哪里累加
**积分区域**

细杆所在的区间 $D$。

<!-- column -->
## 每单位贡献多少
**被积函数**

位置 $x$ 处的线密度 $\rho(x)$。

<!-- column -->
## 怎样衡量小块
**积分微元**

小段长度 $dx$。

<!-- footer -->
积分区域与被积函数承担不同的建模角色。

---
<!-- table-style: comparison -->
# 积分区域决定小块的尺度

| 承载区域 | 局部尺度 | 总量写法 |
| --- | --- | --- |
| 数轴区间 $D$ | $dx$ | $\displaystyle\int_D\rho\,dx$ |
| 空间曲线 $C$ | $ds$ | $\displaystyle\int_C\rho\,ds$ |
| 曲面 $S$ | $dS$ | $\displaystyle\iint_S\rho\,dS$ |
| 三维实体 $\Omega$ | $dV$ | $\displaystyle\iiint_\Omega\rho\,dV$ |

<!-- footer -->
$\displaystyle\text{总量}=\lim\sum\text{局部强度}\times\text{小块尺度}$

---
<!-- table-style: comparison -->
# 机动例题

| 题目 | 类型 | 课堂作用 |
| --- | --- | --- |
| [例 1](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/19) | 用定义计算 | 从分割写出积分和 |
| [例 2](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/20) | 和式极限 | 根式和改写为定积分 |
| [例 3](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/21) | 和式极限 | 三角和改写为定积分 |
| [例 4](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/22) | 几何意义 | 识别四分之一圆 |
| [例 5](#/terms/2026-fall/courses/calculus-i/topics/topic-08-definite-integrals-and-applications/slides/23) | 几何意义 | 读取分段函数面积 |

<!-- footer -->
按剩余时间选择题目；具体求解使用板书。

---
# 教材第 165 页例 1

利用定义计算

$$
\int_0^1x^2\,dx.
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

---
# 教材第 166 页例 3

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
# 教材第 166 页例 4

计算

$$
\int_0^1\sqrt{2x-x^2}\,dx.
$$

---
# 教材第 167 页例 5

计算

$$
\int_0^4 f(x)\,dx,
\qquad
f(x)=
\begin{cases}
x, & 0\leq x<2,\\
4-x, & 2\leq x\leq4.
\end{cases}
$$

---
<!-- layout: columns -->
# 能否用原函数计算定积分

<!-- column -->
## 按定义计算
**积分和的极限**

$$
\int_0^1x^2\,dx
=\lim_{n\to\infty}
\frac1{n^3}\sum_{i=1}^n i^2.
$$

<!-- column -->
## 利用原函数
**不定积分**

$$
\int x^2\,dx
=\frac{x^3}{3}+C.
$$

<!-- footer -->
能否利用原函数，避免每次都从积分和的极限重新计算定积分？
