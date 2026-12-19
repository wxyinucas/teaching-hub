# 一、选择题

## 2023:选择题:1

**C**。由 $\sin x=x-\dfrac{x^3}{6}+o(x^3)$，得到 $x-\sin x\sim\dfrac{x^3}{6}$，故 $n=3$。

## 2023:选择题:2

**B**。因 $x\arctan x\sim x^2$，所以 $f(x)\sim -x^2$。由连续性得 $f(0)=0$，而当 $x$ 充分接近 $0$ 且 $x\ne0$ 时，$f(x)<0$，故 $0$ 是极大值点。

## 2023:选择题:3

**A**。奇函数 $f$ 从 $0$ 积到 $x$ 得到偶函数。令 $G(x)=\int_0^x f(t)\,dt$，换元 $t=-u$ 得

$$
G(-x)=-\int_0^x f(-u)\,du=G(x).
$$

A 中的 $\sin x$ 与积分变量 $t$ 无关，提出后得到 $\sin x\cdot G(x)$，是奇函数。B、C 的被积函数为奇函数，积分后为偶函数。D 中 $f'$ 为偶函数，故 $\sin[f'(x)]$ 也为偶函数。

零函数既奇又偶，所以还要排除“恒为零”的可能。取 $f(x)=x$，B、C、D 都是非零偶函数。只有 A 对任意符合题设的 $f$ 都是奇函数。

## 2023:选择题:4

**C**。由 $dx=\Delta x$，$dy=2\Delta x$，得到

$$
\lim_{\Delta x\to0}\frac{\Delta y+dx}{dy}
=\frac12\left(\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}+1\right)
=\frac32.
$$

## 2023:选择题:5

**D**。高度为 $y$ 时，水层半径为 $\sqrt y$，截面积为 $\pi y$，提升到容器口的距离为 $1-y$。因此

$$
W=\rho g\int_0^1\pi y(1-y)\,dy.
$$

# 二、填空题

## 2023:填空题:1

$10$。用最大的一项估计总和，再开 $n$ 次方，得

$$
10\le(1^n+2^n+\cdots+10^n)^{1/n}\le10\cdot10^{1/n}.
$$

两端都趋于 $10$，由夹逼准则即得。

## 2023:填空题:2

$\dfrac{\sqrt2}{4}$。由 $y'=1/x$、$y''=-1/x^2$，在 $x=1$ 处有

$$
\kappa=\frac{|y''(1)|}{[1+(y'(1))^2]^{3/2}}
=\frac1{2^{3/2}}=\frac{\sqrt2}{4}.
$$

## 2023:填空题:3

$\dfrac1{\ln2}$。令 $u=\ln x$，$du=dx/x$，则

$$
\int_{\ln2}^{+\infty}\frac{du}{u^2}
=\lim_{b\to+\infty}\left[-\frac1u\right]_{\ln2}^b
=\frac1{\ln2}.
$$

## 2023:填空题:4

$3$。由已知极限及连续性，$g(0)=0$，于是 $f(0)=0$。当 $x\ne0$ 时，令 $u=xt$，得 $f(x)=\dfrac1x\int_0^x g(u)\,du$。由导数定义和洛必达法则，

$$
\begin{aligned}
f'(0)&=\lim_{x\to0}\frac{\int_0^x g(u)\,du}{x^2}
=\lim_{x\to0}\frac{g(x)}{2x}\\
&=\frac12\lim_{x\to0}\frac{g(x)}{\sin x}\frac{\sin x}{x}=3.
\end{aligned}
$$

## 2023:填空题:5

$8x+y-2z=29$。直线方程中分母的 $0$ 表示方向向量的第一分量为零，即 $x=4$。直线过点 $P(4,-3,0)$，方向向量为 $(0,2,1)$。由 $P$ 指向给定点的向量是 $(-1,4,-2)$。平面法向量可取

$$
(-1,4,-2)\times(0,2,1)=(8,1,-2).
$$

代入点法式 $8(x-3)+(y-1)-2(z+2)=0$，整理即得。

# 三、计算题

## 2023:计算题:1

当 $x\to0$ 时，$\dfrac{\sin x}{x}=1-\dfrac{x^2}{6}+o(x^2)$。先作指数对数变换，再用 $\ln(1+u)=u+o(u)$，得

$$
\begin{aligned}
\left(\frac{\sin x}{x}\right)^{1/x^2}
&=\exp\left(\frac{\ln(\sin x/x)}{x^2}\right)\\
&=\exp\left(\frac{-x^2/6+o(x^2)}{x^2}\right)
\longrightarrow e^{-1/6}.
\end{aligned}
$$

## 2023:计算题:2

由 $\dfrac{dx}{dt}=\dfrac{t}{\sqrt{1+t^2}}$、$\dfrac{dy}{dt}=\dfrac1{\sqrt{1+t^2}}$，在 $t=1$ 附近有

$$
\frac{dy}{dx}=\frac{dy/dt}{dx/dt}=\frac1t.
$$

再对 $x$ 求导，须将对 $t$ 的导数除以 $dx/dt$。

$$
\frac{d^2y}{dx^2}
=\frac{-1/t^2}{t/\sqrt{1+t^2}}
=-\frac{\sqrt{1+t^2}}{t^3}.
$$

代入 $t=1$，得 $-\sqrt2$。

## 2023:计算题:3

定义域为 $(0,+\infty)$。求导得

$$
y'=1+\frac{1-\ln x}{x^2},\qquad
y''=\frac{2\ln x-3}{x^3}.
$$

令 $c=e^{3/2}$。在 $(0,c)$ 上，$y''<0$，图像向上凸。在 $(c,+\infty)$ 上，$y''>0$，图像向上凹。因此拐点为 $\left(c,c+\dfrac{3}{2c}\right)$。

当 $x\to0^+$ 时，$y\to-\infty$，故铅直渐近线为 $x=0$。当 $x\to+\infty$ 时，$y-x=\dfrac{\ln x}{x}\to0$，故斜渐近线为 $y=x$。

## 2023:计算题:4

分子次数高于分母，先做多项式除法，再把余项拆开。

$$
\frac{x^3+1}{x^2+4}=x-\frac{4x}{x^2+4}+\frac1{x^2+4}.
$$

第二项凑 $d(x^2+4)$，第三项用反正切的积分公式，得到

$$
I=\frac{x^2}{2}-2\ln(x^2+4)+\frac12\arctan\frac{x}{2}+C.
$$

原卷所附答案将反正切项写成了负号。这里应取正号，因为 $\left(\frac12\arctan\frac{x}{2}\right)'=\dfrac1{x^2+4}$。

## 2023:计算题:5

令 $u=x-1$，$du=dx$。当 $x$ 从 $\frac12$ 变到 $2$ 时，$u$ 从 $-\frac12$ 变到 $1$。在分段点 $u=0$ 处拆开，得

$$
\begin{aligned}
I&=\int_{-1/2}^{0}(1+u^2)\,du+\int_0^1e^{-u}\,du\\
&=\left[u+\frac{u^3}{3}\right]_{-1/2}^0
+\left[-e^{-u}\right]_0^1\\
&=\frac{13}{24}+1-\frac1e=\frac{37}{24}-\frac1e.
\end{aligned}
$$

## 2023:计算题:6

设 $f(x)=\displaystyle\int_1^{x^2}e^{-t^2}\,dt$，计算 $\displaystyle\int_0^1 xf(x)\,dx$。

### 参考答案

积分下限为常数 $1$，所以 $f'(x)=2xe^{-x^4}$，且 $f(1)=0$。分部积分时让 $f(x)$ 求导，消去内层积分。

$$
\begin{aligned}
I&=\left[\frac{x^2}{2}f(x)\right]_0^1
-\frac12\int_0^1x^2f'(x)\,dx\\
&=-\int_0^1x^3e^{-x^4}\,dx.
\end{aligned}
$$

令 $u=x^4$，得到 $I=-\dfrac14\int_0^1 e^{-u}\,du=\dfrac{e^{-1}-1}{4}$。

## 2023:计算题:7

当 $\theta$ 从 $0$ 变到 $2\pi$ 时，心形线恰好描出一周。将 $r=a(1+\cos\theta)$ 代入极坐标面积公式，得

$$
\begin{aligned}
S&=\frac12\int_0^{2\pi}r^2\,d\theta\\
&=\frac{a^2}{2}\int_0^{2\pi}
\left(\frac32+2\cos\theta+\frac12\cos2\theta\right)d\theta\\
&=\frac{3\pi a^2}{2}.
\end{aligned}
$$

# 四、应用与证明题

## 2023:应用与证明题:1

**（1）** 按原卷解答，$x>0$ 指 $f$ 的自变量为正。把给定关系写成 $f'(e^t)=1-t$，其中 $t\in\mathbb R$。令 $u=e^t$，则 $u$ 遍历 $(0,+\infty)$，从而 $f'(u)=1-\ln u$。利用 $f(1)=2$，得到

$$
f(x)=2+\int_1^x(1-\ln u)\,du=x(2-\ln x).
$$

**（2）** $F'(x)=f(x)=x(2-\ln x)$。当 $0<x<e^2$ 时 $F'>0$，当 $x>e^2$ 时 $F'<0$，故 $F$ 在 $x=e^2$ 处取得最大值。

$$
\begin{aligned}
F(e^2)&=\int_1^{e^2}(2t-t\ln t)\,dt\\
&=\left[\frac54t^2-\frac{t^2}{2}\ln t\right]_1^{e^2}
=\frac{e^4-5}{4}.
\end{aligned}
$$

## 2023:应用与证明题:2

由题设，$f(1)$ 与 $f(0)$、$f(2)$ 都异号。分别在 $[0,1]$ 和 $[1,2]$ 上用零点定理，得到 $u\in(0,1)$、$v\in(1,2)$，使 $f(u)=f(v)=0$。

将目标式移项为 $f'(\xi)-f(\xi)=0$。因 $(e^{-x})'=-e^{-x}$，令 $G(x)=e^{-x}f(x)$，则

$$
G'(x)=e^{-x}[f'(x)-f(x)].
$$

$G$ 在 $[u,v]$ 上连续，在 $(u,v)$ 内可导，且 $G(u)=G(v)=0$。由拉格朗日中值定理，存在 $\xi\in(u,v)$ 使 $G'(\xi)=0$。因 $e^{-\xi}>0$，得 $f'(\xi)=f(\xi)$。
