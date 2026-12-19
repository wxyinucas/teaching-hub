# 一、选择题

## 2022:选择题:1

**B**。当 $x\to0$ 时，三个无穷小依次等价于 $\frac12x^4$、$x^{n+1}$、$x^2$。阶数满足 $4>n+1>2$，故 $n=2$。

## 2022:选择题:2

**C**。令 $g(x)=xf(x)$。由 $g(0)=0$ 和 $f$ 在零点连续，

$$
g'(0)=\lim_{h\to0}\frac{hf(h)-0}{h}
=\lim_{h\to0}f(h)=f(0).
$$

## 2022:选择题:3

**D**。当 $x\to\pm\infty$ 时，$e^{-x^2}\to0$，故 $y\to1$。当 $x\to0$ 时，分子趋于 $2$，分母 $1-e^{-x^2}\sim x^2$，故 $y\to+\infty$。两条渐近线为 $y=1$ 和 $x=0$。

## 2022:选择题:4

**A**。因为 $\dfrac{f'(x)}{x-a}\to2>0$，所以在 $a$ 的充分小的去心邻域内，$f'(x)$ 与 $x-a$ 同号。函数在 $a$ 左侧递减、右侧递增，故 $a$ 是极小值点。

## 2022:选择题:5

**C**。当 $x\to0^+$ 时，$\dfrac1{\sin x}\sim\dfrac1x$，故右半段积分发散。瑕点两侧必须分别收敛，不能利用奇偶性抵消。

A 令 $u=\ln x$，得到 $\int_1^{+\infty}u^{-2}\,du$。B 的被积函数不超过 $x^{-3}$。D 用原函数 $\arcsin x$ 得到有限值 $\pi$。这三项均收敛。

## 2022:选择题:6

**D**。由 $\overrightarrow{AB}=(1,1,0)$、$\overrightarrow{AC}=(1,0,1)$ 得

$$
\cos\angle BAC
=\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}
{|\overrightarrow{AB}|\,|\overrightarrow{AC}|}
=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12.
$$

故 $\angle BAC=\dfrac{\pi}{3}$。

## 2022:选择题:7

**A**。从水面向下量深度 $x$。同一深度处压强为 $\rho gx$，水平窄条面积为 $a\,dx$，故总压力为

$$
P=\rho g\int_0^h ax\,dx=\frac12\rho gah^2.
$$

# 二、计算题

## 2022:计算题:1

分子、分母都趋于零。用洛必达法则，分子按积分上限函数和链式法则求导，得到

$$
\begin{aligned}
\text{原极限}
&=\lim_{x\to0}\frac{\sqrt{1+x^4}\sin(x^2)\cdot2x}{4x^3}\\
&=\frac12\lim_{x\to0}\sqrt{1+x^4}\frac{\sin(x^2)}{x^2}
=\frac12.
\end{aligned}
$$

## 2022:计算题:2

由拉格朗日中值定理，$\dfrac{\arctan b}{b}=\dfrac1{1+\xi^2}$。等式中出现的是 $\xi^2$，先求比值的平方。

$$
\left(\frac{\xi}{b}\right)^2
=\frac{b-\arctan b}{b^2\arctan b}
=\frac{(b-\arctan b)/b^3}{\arctan b/b}.
$$

由 $\arctan b=b-\dfrac{b^3}{3}+o(b^3)$，上式趋于 $\dfrac13$。中值 $\xi$ 在 $0$ 与 $b$ 之间，故 $\xi/b>0$，从而

$$
\lim_{b\to0}\frac{\xi}{b}=\frac1{\sqrt3}.
$$

## 2022:计算题:3

所求微分为 $F''(0)\,dx$。由链式法则和乘积法则，

$$
\begin{aligned}
F'(x)&=-f'(\cos x)\sin x,\\
F''(x)&=f''(\cos x)\sin^2x-f'(\cos x)\cos x.
\end{aligned}
$$

代入 $x=0$，得到 $F''(0)=-f'(1)=2$，故 $\left.d(F'(x))\right|_{x=0}=2\,dx$。

## 2022:计算题:4

$$
f'(x)=\frac{x^2-1}{1+x^2},\qquad
f''(x)=\frac{4x}{(1+x^2)^2}.
$$

- **单调性与极值**。$f'$ 在 $|x|>1$ 时为正，在 $|x|<1$ 时为负。故 $f$ 在 $(-\infty,-1]$ 和 $[1,+\infty)$ 上分别递增，在 $[-1,1]$ 上递减。极大值为 $f(-1)=\frac{\pi}{2}-1$，极小值为 $f(1)=1-\frac{\pi}{2}$。
- **拐点**。$f''$ 在 $0$ 处由负变正，拐点为 $(0,0)$。
- **实根**。$f(-1)>0$，$f(1)<0$，且 $f(x)$ 在两端分别趋于 $-\infty$ 和 $+\infty$。由连续性和严格单调性，三个单调区间内各有一个零点，故方程有 **3 个实根**。

## 2022:计算题:5

先拆出 $\dfrac{x^2}{1+x^2}=1-\dfrac1{1+x^2}$。第一项分部积分，第二项凑出 $d(\arctan x)$。

$$
\begin{aligned}
I&=\int\arctan x\,dx-\int\arctan x\,d(\arctan x)\\
&=x\arctan x-\int\frac{x}{1+x^2}\,dx
-\frac12(\arctan x)^2\\
&=x\arctan x-\frac12\ln(1+x^2)-\frac12(\arctan x)^2+C.
\end{aligned}
$$

## 2022:计算题:6

求不定积分 $\displaystyle\int\frac{1+x}{\sqrt{1-x}}\,dx$。

### 参考答案

令 $t=\sqrt{1-x}$，则 $x=1-t^2$，$dx=-2t\,dt$。分母中的根式恰好约去。

$$
\begin{aligned}
I&=\int\frac{2-t^2}{t}(-2t)\,dt\\
&=\frac23t^3-4t+C\\
&=\frac23(1-x)^{3/2}-4\sqrt{1-x}+C.
\end{aligned}
$$

## 2022:计算题:7

取 $0\le\theta\le2\pi$，曲线恰好走完一周。由 $r'=\sin\theta$ 和 $\sin(\theta/2)\ge0$，

$$
\sqrt{r^2+(r')^2}=\sqrt{2-2\cos\theta}
=2\sin\frac{\theta}{2}.
$$

故周长为

$$
L=\int_0^{2\pi}2\sin\frac{\theta}{2}\,d\theta
=\left[-4\cos\frac{\theta}{2}\right]_0^{2\pi}=8.
$$

# 三、应用题

## 2022:应用题:unnumbered

**（1）** $D_1$ 绕 $x$ 轴旋转，垂直于 $x$ 轴的截面为半径 $2x^2$ 的圆盘，故

$$
V_1=\pi\int_a^2(2x^2)^2\,dx=\frac{4\pi}{5}(32-a^5).
$$

$D_2$ 绕 $y$ 轴旋转。高度为 $y$ 时，水平线段从 $x=\sqrt{y/2}$ 延伸到 $x=a$，旋转后得到圆环，故

$$
V_2=\pi\int_0^{2a^2}\left(a^2-\frac y2\right)dy=\pi a^4.
$$

**（2）** 令 $V(a)=V_1+V_2$，则 $V'(a)=4\pi a^3(1-a)$。在 $(0,1)$ 上 $V$ 递增，在 $(1,2)$ 上 $V$ 递减。因此 $a=1$ 时取得最大值 $V(1)=\dfrac{129\pi}{5}$。

# 四、证明题

## 2022:证明题:1

将目标式除以 $\xi>0$，得到 $f'(\xi)\ln\xi+f(\xi)/\xi=0$。左端符合乘积求导法则，令

$$
F(x)=f(x)\ln x.
$$

$F$ 在 $[1,2]$ 上连续，在 $(1,2)$ 内可导，且 $F(1)=F(2)=0$。由拉格朗日中值定理，存在 $\xi\in(1,2)$ 使得

$$
0=F'(\xi)=f'(\xi)\ln\xi+\frac{f(\xi)}{\xi}.
$$

两边同乘 $\xi$ 即得 $\xi f'(\xi)\ln\xi+f(\xi)=0$。

## 2022:证明题:2

按 $f$ 的周期 $\pi$ 把积分分为两段。后一段令 $x=t+\pi$，则 $f(t+\pi)=f(t)$，而 $\sin(t+\pi)=-\sin t$，所以

$$
\int_\pi^{2\pi}(\sin x+x)f(x)\,dx
=\int_0^\pi(-\sin t+t+\pi)f(t)\,dt.
$$

把后一段的积分变量改记为 $x$。两段相加时，$f(x)$ 的系数为

$$
(\sin x+x)+(-\sin x+x+\pi)=2x+\pi.
$$

于是 $\displaystyle\int_0^{2\pi}(\sin x+x)f(x)\,dx=\int_0^\pi(2x+\pi)f(x)\,dx$。
