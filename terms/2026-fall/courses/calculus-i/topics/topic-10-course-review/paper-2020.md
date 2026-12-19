# 一、选择题

## 2020:选择题:1

**D**。把题设极限换成与 $x$ 的比较，得到

$$
\frac{f(x)}x=1+\frac{f(x)-x}{\sin x}\frac{\sin x}{x}
\longrightarrow 1-1=0.
$$

因此 $f(x)=o(x)$。题目没有给出 $f(0)$ 的值，无法确定它在零点是否连续。

## 2020:选择题:2

**B**。令 $F(x)=x^7+2x^5+3x-2020$。由于 $F(0)<0<F(3)$，至少有一个零点。又 $F'(x)=7x^6+10x^4+3>0$，故零点唯一。

## 2020:选择题:3

**A**。四个叙述都正确。令 $y=f(x)$，则

$$
e^y=\sqrt{1+x^2}+x,\qquad e^{-y}=\sqrt{1+x^2}-x.
$$

把 $x$ 换成 $-x$ 可知 $f(-x)=-f(x)$。两式相减得 $x=(e^y-e^{-y})/2$，即得反函数。

直接求导得 $f'(x)=1/\sqrt{1+x^2}$。再对④中的函数求导，附加的两项 $xf'(x)$ 与 $-x/\sqrt{1+x^2}$ 正好抵消，只剩 $f(x)$。

## 2020:选择题:4

**B**。利用和差化积，

$$
\cos x-\cos 2x
=2\sin\frac{3x}{2}\sin\frac{x}{2}
\sim\frac32x^2.
$$

故 $k=2$。

## 2020:选择题:5

**C**。竖切时小条的高度为 $4-x^2$，横切时宽度为 $2\sqrt y$，所以

$$
S=2\int_0^2(4-x^2)\,dx=2\int_0^4\sqrt y\,dy.
$$

D 只更换了积分变量的名称。C 算的是在 $[-2,2]$ 上抛物线与 $x$ 轴之间的面积。

# 二、填空题

## 2020:填空题:1

**$1$**。和式共有 $n$ 项，用其中最小和最大的两项分别估计，

$$
\frac{n}{\sqrt{n^2+n}}
\leq\sum_{k=1}^n\frac{1}{\sqrt{n^2+k}}
\leq\frac{n}{\sqrt{n^2+1}}.
$$

两端都趋于 $1$，由夹逼准则得结论。

## 2020:填空题:2

**$e^x(x^2+20x+90)$**。用乘积的高阶求导公式。$x^2$ 求三次导数就为零，所以只剩

$$
y^{(10)}
=e^x\left(x^2+\binom{10}{1}2x+\binom{10}{2}2\right).
$$

## 2020:填空题:3

取经过 $(0,1)$ 的连续隐函数分支。由方程知 $f(0)=1$，故 $f(2/n)\to1$。将 $x=2/n$ 代入原方程，得到

$$
n\left[f\left(\frac2n\right)-1\right]
=2e^{f(2/n)}\longrightarrow \boxed{2e}.
$$

## 2020:填空题:4

**$x^2+y^2+3z^2=1$**。绕 $z$ 轴旋转时，高度 $z$ 和到 $z$ 轴的距离保持不变。原曲线上该距离的平方为 $1-3z^2$，旋转后为 $x^2+y^2$。

## 2020:填空题:5

**$\sqrt2/4$**。由 $y'=1/x$、$y''=-1/x^2$，在 $x=1$ 处有

$$
\kappa=\frac{|y''|}{[1+(y')^2]^{3/2}}
=\frac{1}{2^{3/2}}=\frac{\sqrt2}{4}.
$$

# 三、计算题

## 2020:计算题:1

求极限 $\displaystyle\lim_{x\to0}\frac{\int_0^{\sin 2x}\ln(1+t^2)\,dt}{x^2(e^{2x}-1)}$。

### 参考答案

当 $x\to0$ 时，$e^{2x}-1\sim2x$，先把分母换成 $2x^3$。对这个零比零型极限使用洛必达法则，分子按积分上限函数求导，

$$
\begin{aligned}
L&=\lim_{x\to0}\frac{\int_0^{\sin 2x}\ln(1+t^2)\,dt}{2x^3}\\
&=\lim_{x\to0}\frac{2\cos 2x\cdot\ln(1+\sin^2 2x)}{6x^2}.
\end{aligned}
$$

由 $\ln(1+\sin^2 2x)\sim\sin^2 2x\sim4x^2$，得 $L=\boxed{\frac43}$。

## 2020:计算题:2

在 $x'(t)=a(1-\cos t)\ne0$ 处，先对参数求导，

$$
\frac{dy}{dx}=\frac{a\sin t}{a(1-\cos t)}
=\frac{\sin t}{1-\cos t}.
$$

再对 $t$ 求导并除以 $x'(t)$，得到

$$
\begin{aligned}
\frac{d^2y}{dx^2}
&=\frac{1}{a(1-\cos t)}
  \frac{\cos t(1-\cos t)-\sin^2t}{(1-\cos t)^2}\\
&=\boxed{-\frac{1}{a(1-\cos t)^2}}.
\end{aligned}
$$

## 2020:计算题:3

（1）$f'(x)=3(x+1)(x-2)$。在 $(-\infty,-1)$ 和 $(2,+\infty)$ 上导数为正，函数递增。在 $(-1,2)$ 上导数为负，函数递减。

因此极大值为 $f(-1)=23/2$，极小值为 $f(2)=-2$。

（2）$f''(x)=6x-3$ 在 $x=1/2$ 处由负变正。曲线在 $(-\infty,1/2)$ 上向上凸，在 $(1/2,+\infty)$ 上向上凹，拐点为 $\left(\frac12,\frac{19}{4}\right)$。

## 2020:计算题:4

分子的 $2x+1$ 比分母的导数少 $1$。拆成两项，再将第二项的分母配方，

$$
\begin{aligned}
I&=\int\frac{2x+2}{x^2+2x+2}\,dx
-\int\frac{dx}{(x+1)^2+1}\\
&=\boxed{\ln(x^2+2x+2)-\arctan(x+1)+C}.
\end{aligned}
$$

## 2020:计算题:5

令 $t=x-1$，则 $dt=dx$，积分区间由 $[0,2]$ 变成 $[-1,1]$。在分界点 $t=0$ 处分开，

$$
\begin{aligned}
I&=\int_{-1}^0\frac{dt}{1+e^t}+\int_0^1\frac{dt}{1+t}\\
&=\left[t-\ln(1+e^t)\right]_{-1}^0+\ln 2\\
&=1+\ln(1+e^{-1})=\boxed{\ln(e+1)}.
\end{aligned}
$$

## 2020:计算题:6

设 $\displaystyle\lim_{x\to+\infty}\left(\frac{1-ax}{1+ax}\right)^{\frac2x}=\int_a^{+\infty}xe^{-4x}\,dx$，求 $a$。

### 参考答案

**无实数解。** 当 $a=0$ 时，左边为 $1$，而右边分部积分得

$$
\int_0^{+\infty}xe^{-4x}\,dx
=\left[-\left(\frac{x}{4}+\frac1{16}\right)e^{-4x}\right]_0^{+\infty}
=\frac1{16}.
$$

当 $a\ne0$ 时，记 $b(x)=(1-ax)/(1+ax)$。此时 $b(x)\to-1$，充分大的 $x$ 对应负底数，不能直接套用正底数的幂指函数极限。

即使只取幂有实数意义的点，也有两种不同的结果。令 $m=2n+1$，当 $n\to\infty$ 时，

$$
\begin{aligned}
x=m&\colon\quad b(m)^{2/m}=|b(m)|^{2/m}\to1,\\
x=2m&\colon\quad b(2m)^{1/m}=-|b(2m)|^{1/m}\to-1.
\end{aligned}
$$

故左边的极限不存在，等式也不能成立。

## 2020:计算题:7

直线过 $P(2,1,3)$，方向向量为 $\boldsymbol v=(1,2,3)$。平面内另一个方向为 $\overrightarrow{MP}=(0,1,2)$，故可取法向量

$$
\boldsymbol n=\boldsymbol v\times\overrightarrow{MP}=(1,-2,1).
$$

过 $M$ 的平面满足 $(x-2)-2y+(z-1)=0$，即 $\boxed{x-2y+z=3}$。

# 四、应用与证明题

## 2020:应用与证明题:1

设围成正方形的铁丝长为 $x$，则圆的周长为 $1-x$。面积之和为

$$
S(x)=\frac{x^2}{16}+\frac{(1-x)^2}{4\pi},\qquad 0<x<1.
$$

令 $S'(x)=x/8-(1-x)/(2\pi)=0$，得 $x=4/(\pi+4)$。因 $S''(x)=1/8+1/(2\pi)>0$，此处取得最小值。

故正方形用 $\boxed{\frac4{\pi+4}}$，圆用 $\boxed{\frac{\pi}{\pi+4}}$。

## 2020:应用与证明题:2

要得到导数值 $3$，先找一条斜率为 $3$、经过原点的割线。令 $F(x)=f(x)-3x$，则

$$
F(0)=0,\qquad F(1/2)=1/2>0,\qquad F(1)=-3<0.
$$

由零点定理，存在 $c\in(1/2,1)$ 使 $F(c)=0$，即 $f(c)=3c$。在 $[0,c]$ 上对 $f$ 用拉格朗日中值定理，存在 $\xi\in(0,c)$ 使

$$
f'(\xi)=\frac{f(c)-f(0)}{c-0}=3.
$$
