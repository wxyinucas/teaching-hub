# 一、选择题

## 2025:选择题:1

**D**。连续使用两次第一重要极限，得

$$
\frac{\sin(\sin x)}x
=\frac{\sin(\sin x)}{\sin x}\cdot\frac{\sin x}x
\longrightarrow 1\cdot1=1.
$$

A 的极限为 $0$，B 的极限为 $\sin 6/6$，C 中的式子与 $1/x$ 等价，左右极限不同。

## 2025:选择题:2

**B**。当 $x<1$ 时，$\dfrac{x^2-1}{x-1}=x+1$。左、右极限都等于 $2$，但题面两个分支均不含 $x=1$，故这是可去间断点。

原卷所附答案为 A。若补充定义 $f(1)=2$，才可选 A。

## 2025:选择题:3

**B**。切线斜率为 $f'(1)=12$。由 $dy=f'(1)\,dx$ 和 $dx=\Delta x$ 得 $6=12\Delta x$，故 $\Delta x=\tfrac12$。

## 2025:选择题:4

**A**。展开 $(2-x)^4=16-32x+24x^2-8x^3+x^4$，减去三阶麦克劳林多项式，余下 $R_3(x)=x^4$。

## 2025:选择题:5

**C**。分母为 $(x-3)(x+2)$，在积分区间内有零点 $3$。裂项得

$$
\frac1{x^2-x-6}=\frac15\left(\frac1{x-3}-\frac1{x+2}\right).
$$

第二项在 $[0,4]$ 上连续，第一项在 $3$ 的右侧对应 $p=1$ 的发散积分。只要一侧发散，原广义积分就发散。

## 2025:选择题:6

**B**。特征方程 $r^2-4r+5=0$ 有一对共轭复根 $2\pm i$，所以通解为 $y=e^{2x}(C_1\cos x+C_2\sin x)$。

# 二、计算题

## 2025:计算题:1

$\ln(1-x^3)$ 的首项与 $x^3$ 抵消，需再保留一项。将 $u=x^3$ 代入 $\ln(1-u)$ 的二阶麦克劳林展开，得

$$
\begin{aligned}
\ln(1-x^3)+x^3
&=-x^3-\tfrac12 x^6+o(x^6)+x^3\\
&=-\tfrac12 x^6+o(x^6).
\end{aligned}
$$

比较首个非零项的系数与次数，得 $\boxed{a=-\tfrac12,\ n=6}$。

## 2025:计算题:2

$t>0$ 时，$dx/dt=1/t+2t>0$，所以 $x=1$ 唯一对应 $t=1$。先求一阶导数，再对 $t$ 求导并除以 $dx/dt$。

$$
\begin{aligned}
\frac{dy}{dx}
&=\frac{4t^3+2t}{1/t+2t}=2t^2,\\
\frac{d^2y}{dx^2}
&=\frac{4t}{1/t+2t}
=\frac{4t^2}{1+2t^2}.
\end{aligned}
$$

代入 $t=1$ 得 $\boxed{y'(1)=2,\ y''(1)=\tfrac43}$。

## 2025:计算题:3

两个点都在曲线上，驻点还满足 $y'(-2)=0$，拐点还满足 $y''(1)=0$。由此得

$$
\begin{cases}
-8a+4b-2c+d=44,\\
a+b+c+d=-10,\\
12a-4b+c=0,\\
6a+2b=0.
\end{cases}
$$

后两式给出 $b=-3a,\ c=-24a$。代回前两式，得到 $28a+d=44$ 和 $-26a+d=-10$，相减得 $a=1$。因此

$$
\boxed{a=1,\quad b=-3,\quad c=-24,\quad d=16}.
$$

此时 $y''=6(x-1)$ 在 $x=1$ 两侧变号，确为拐点。

## 2025:计算题:4

由 $dx/x^2=-d(1/x)$ 想到倒代换。先在 $x>3$ 上令 $t=1/x$，此时 $\sqrt{x^2-9}=\sqrt{1-9t^2}/t$，所以

$$
\begin{aligned}
I&=-\int\frac{t}{\sqrt{1-9t^2}}\,dt\\
&=\frac1{18}\int\frac{d(1-9t^2)}{\sqrt{1-9t^2}}\\
&=\frac19\sqrt{1-9t^2}+C
=\boxed{\frac{\sqrt{x^2-9}}{9x}+C}.
\end{aligned}
$$

直接求导可验证，在 $x<-3$ 时同一表达式的导数也等于 $\dfrac1{x^2\sqrt{x^2-9}}$。两个区间的积分常数可分别取值。

## 2025:计算题:5

方程中没有显含 $y$，令 $p=y'$ 降阶，得 $xp'-p=-x^2$。两边除以 $x^2$，左边恰为商的导数。

$$
\left(\frac{p}{x}\right)'=-1
\quad\Longrightarrow\quad
p=-x^2+Cx.
$$

再积分一次，将 $C/2$ 记作 $C_1$，得到通解

$$
\boxed{y=-\frac{x^3}{3}+C_1x^2+C_2},\qquad x>0.
$$

# 三、证明题

## 2025:证明题:1

先求 $f'(0)$。左差商恒为零，右差商为 $\sin 2x\to0$，所以 $f'(0)=0$。分段求导得

$$
f'(x)=
\begin{cases}
\sin 2x+2x\cos 2x,&x>0,\\
0,&x\le0.
\end{cases}
$$

再对 $f'$ 在零点作差商，得

$$
\begin{aligned}
\lim_{x\to0^-}\frac{f'(x)-f'(0)}x&=0,\\
\lim_{x\to0^+}\frac{f'(x)-f'(0)}x
&=\lim_{x\to0^+}\left(\frac{\sin 2x}{x}+2\cos 2x\right)=4.
\end{aligned}
$$

左右极限不等，故 $f''(0)$ 不存在。

## 2025:证明题:2

由 $f(0)=0$ 和已知极限，得

$$
f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}x=0.
$$

在 $[0,1]$ 上对 $f$ 使用拉格朗日中值定理，存在 $\eta\in(0,1)$，使得 $f'(\eta)=f(1)-f(0)=0$。

这样 $f'$ 在 $0$ 与 $\eta$ 处取值相等。因 $f$ 二阶可导，可在 $[0,\eta]$ 上对 $f'$ 再用一次拉格朗日中值定理，得到 $\xi\in(0,\eta)\subset(0,1)$，满足

$$
f''(\xi)=\frac{f'(\eta)-f'(0)}{\eta}=0.
$$

# 四、应用

## 2025:应用题:1

**（1）弧长。** 由 $y'=\tan x$ 及区间上 $\sec x>0$，得

$$
\begin{aligned}
L&=\int_0^{\pi/6}\sqrt{1+\tan^2 x}\,dx
=\int_0^{\pi/6}\sec x\,dx\\
&=\left[\ln|\sec x+\tan x|\right]_0^{\pi/6}
=\boxed{\tfrac12\ln 3}.
\end{aligned}
$$

**（2）四壁的水压力。** 对宽为 $w$ 米的一面池壁，在水深 $h$ 处取面积为 $w\,dh$ 的水平窄条。压强为 $\rho gh$，故该壁受到的压力大小为

$$
F_w=\int_0^2\rho gh\,w\,dh=2w\rho g.
$$

每面短墙受力 $8\rho g\,\mathrm N$，每面长墙受力 $20\rho g\,\mathrm N$。四壁受到的压力大小之和为 $\boxed{56\rho g\,\mathrm N}$。若求合力，相对两壁的力方向相反，合力为零。
