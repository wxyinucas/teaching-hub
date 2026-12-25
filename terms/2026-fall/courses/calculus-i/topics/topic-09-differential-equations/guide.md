# T09｜微分方程

已知一个函数的导数，可以通过积分找回原函数。如果导数的表达式里又出现了待求的函数，先看两者满足什么关系，再想办法把它化成熟悉的积分。

每次课末的类型表会保留此前学过的方程。复习全章时，可对照 [T10 完整类型表与公式速查](#/terms/2026-fall/courses/calculus-i/topics/topic-10-course-review/guide)。

## 第一次课：微分方程的对象与可分离变量方程

### 从维纳的两次经历看变化规律

维纳一战期间参与过[弹道表的计算](https://www.nasonline.org/wp-content/uploads/2024/06/wiener-norbert.pdf#page=10)，二战期间又研究过[怎样根据已有观测预测未来](https://www.nasonline.org/wp-content/uploads/2024/06/wiener-norbert.pdf#page=19)。下面的两个简化模型用来观察同一件事——当前的状态怎样影响下一刻的变化。

- **[弹着点演示](#/terms/2026-fall/courses/calculus-i/topics/topic-09-differential-equations/demos/differential-equations?scene=projectile)**。比较相同时间内走过的水平距离。忽略阻力时，这些距离相等。加入与速率成正比、方向与速度相反的阻力后，间距逐渐缩短。图中的水平速度 $v(t)$ 满足 $v'=-kv$，$k>0$。
- **[飞机轨迹演示](#/terms/2026-fall/courses/calculus-i/topics/topic-09-differential-equations/demos/differential-equations?scene=aircraft)**。三条曲线在此刻有相同的高度和切线，以后却可以匀速爬升、逐渐改平或转为下降。它们遵循的后续变化规律不同。

如果已知此后每一刻的竖直速度 $w(t)$，上一章的定积分就能给出高度，

$$
h(t)=h_0+\int_0^t w(s)\,\mathrm ds.
$$

现在看“逐渐改平”。假设目标高度是 $H$，**剩余高度差减半，爬升速度也减半**。用 $k>0$ 表示比例系数，得到

$$
h'=k(H-h),\qquad h(0)=h_0<H.
$$

我们知道了如何根据高度计算爬升速度，却还不知道每一时刻的高度。要求的是满足这条关系、又从指定高度出发的整个函数 $h(t)$。

### 方程、解与初值条件

**方程**是含有未知量的等式。解 $x^2=4$，要找的是数 $x$。解 $y'=x^2$，要找的是函数 $y=y(x)$，它在每一点的切线斜率都等于该点横坐标的平方。

含有未知函数的导数或微分的方程称为**微分方程**。这里只研究未知函数依赖一个自变量的**常微分方程**。方程中出现的最高阶导数决定它的**阶数**。例如 $y(y')^2=1$ 只有一阶导数，$yy''=2y'$ 则含有二阶导数。

把函数及相应的导数代入方程，若等式在所讨论的区间上恒成立，就称这个函数是方程在该区间上的**解**。

#### 教材第 205 页例 1｜切线斜率确定了，曲线还可以怎样移动？

求一条经过原点的曲线，使它在每一点的切线斜率都等于该点横坐标的平方。

先只看斜率，$y'=x^2$，于是

$$
y=\frac{x^3}{3}+C.
$$

改变 $C$，曲线上下平移。同一横坐标处的切线始终平行。再用“经过原点”给出的 $y(0)=0$，得到 $C=0$，所求曲线为 $y=x^3/3$。

#### 教材第 205—206 页例 2｜加速度确定了，还要知道什么？

物体初始高度为 $h_0$，初速度为 $v_0$，只受重力作用。求它在时刻 $t$ 的高度。取竖直向上为正，$v_0$ 是带符号的竖直速度。

$$
\begin{aligned}
h''(t)&=-g,\\
h'(t)&=-gt+C_1,\\
h(t)&=-\tfrac12gt^2+C_1t+C_2.
\end{aligned}
$$

第一次积分留下的常数是初速度，第二次留下的是初始高度。代入 $h'(0)=v_0$、$h(0)=h_0$，得到

$$
\boxed{h(t)=h_0+v_0t-\tfrac12gt^2}.
$$

**比较两个例子。**

| 概念 | 一阶方程 $y'=x^2$ | 二阶方程 $h''=-g$ |
| --- | --- | --- |
| 通解 | $y=x^3/3+C$ | $h=-gt^2/2+C_1t+C_2$ |
| 初始条件 | $y(0)=0$ | $h(0)=h_0,\ h'(0)=v_0$ |
| 满足条件的特解 | $y=x^3/3$ | $h=h_0+v_0t-gt^2/2$ |

按教材的定义，$n$ 阶方程含有 $n$ 个相互独立的任意常数的解称为**通解**。把这些常数取定，就得到一个**特解**。两个常数若只通过 $C_1+C_2$ 出现，可以合并成一个常数，不能算作两个独立的任意常数。

在指定位置给出函数值，必要时再给出若干阶导数值，就是给出**初始条件**。求同时满足方程和初始条件的解，称为求解**初值问题**。

### 怎样验证一个函数是不是解

先求导，代回方程检查整个区间。再代入初始条件，检查指定的点。要否定一个候选函数，找到一个不符合要求的点就够了。

#### 飞机的切线通过了起点，为什么仍不符合要求？

在“逐渐改平”的模型中，给出 $H,k,h_0$，起点处的斜率就已经确定为 $k(H-h_0)$。沿切线一直飞，得到

$$
\ell(t)=h_0+k(H-h_0)t.
$$

这条直线在 $t=0$ 处的高度和斜率都对。可是，随着高度增加，方程要求爬升速度减小，直线的斜率却保持不变，

$$
\begin{aligned}
\ell'(t)&=k(H-h_0),\\
k[H-\ell(t)]&=k(H-h_0)-k^2(H-h_0)t.
\end{aligned}
$$

对任何 $t>0$，两式都不相等。只检验起点会把这条直线误判为解。

#### 教材第 207—208 页例 3｜验证通解并确定特解

验证 $y=C\mathrm e^{-3x}+\mathrm e^{-2x}$ 是 $y'+3y=\mathrm e^{-2x}$ 的通解，并求满足 $y(0)=0$ 的特解。

先保留任意常数 $C$，

$$
\begin{aligned}
y'&=-3C\mathrm e^{-3x}-2\mathrm e^{-2x},\\
y'+3y&=(-3C+3C)\mathrm e^{-3x}+(-2+3)\mathrm e^{-2x}\\
&=\mathrm e^{-2x}.
\end{aligned}
$$

任取 $C$ 等式都成立，且解中有一个独立的任意常数，符合一阶方程通解的定义。再由 $0=y(0)=C+1$ 得 $C=-1$，所以 $y=\mathrm e^{-2x}-\mathrm e^{-3x}$。

#### 习题 6-1 第 2 题（3）｜常数放在括号内外有什么区别？

判断 $(x+2)^3$、$x^3+C$、$(x+C)^3$ 是否为 $y'=3y^{2/3}$ 的解。这里 $y^{2/3}=(\sqrt[3]y)^2$。

- **水平平移**。把 $y=(x+C)^3$ 代回，左右两边都等于 $3(x+C)^2$。这是教材意义下的通解，取 $C=2$ 就得到特解 $y=(x+2)^3$。
- **竖直平移**。把 $y=x^3+C$ 代回，令 $x=0$ 就要求 $0=3C^{2/3}$。只有 $C=0$ 时成立，此时 $y=x^3$ 确实是解。

例 1 的右边只看横坐标，竖直平移不改变斜率。这里右边还看高度 $y$，高度改变后，方程要求的斜率也可能改变。

**通解未必包含所有解。** $y\equiv0$ 也满足方程，但没有一个固定的 $C$ 能使 $(x+C)^3$ 在整个区间上恒为零。

#### 补充练习｜习题 6-1 第 7 题，已知曲线族，怎样找方程？

目标是找出所有成员都满足的关系。对原式求导，把仍然出现的常数用原式或导数消去。

| 曲线族 | 消去常数的办法 | 得到的方程 |
| --- | --- | --- |
| （4）$y=C+\ln x$ | 常数求导为零 | $y'=1/x,\ x>0$ |
| （2）$y=Cx+C^2$ | 用 $y'=C$ 替换原式中的两处 $C$ | $y=xy'+(y')^2$ |
| （6）$y=C_1\cos 2x+C_2\sin 2x$ | 求两次导数，两项都乘上 $-4$ | $y''+4y=0$ |

### 从两个运动模型得到分离变量法

炮弹的水平速度在减小，飞机的高度在增加。要比较它们，先看飞机还有多少高度要爬升。令 $z=H-h$，飞机每上升一米，剩余高度差就减少一米。

$$
\begin{aligned}
v'&=-kv,& v(0)&=v_0>0,\\
z'&=-h'=-k(H-h)=-kz,& z(0)&=H-h_0>0.
\end{aligned}
$$

两题中的比例系数可以不同。把待求的量统一记为 $y$，都归结为

$$
y'=-ky,\qquad y(0)=y_0>0.
$$

直接积分得到 $y(t)=y_0-k\int_0^t y(s)\,\mathrm ds$，积分号里仍有未知的 $y(s)$。回到原方程，利用 $y(0)>0$ 和连续性，先在起点附近 $y>0$ 的区间上同除以 $y$。左边恰好是一个复合函数的导数，

$$
\begin{aligned}
\frac{y'}{y}&=(\ln y)'=-k,\\
\ln y(t)-\ln y_0&=-kt,\\
y(t)&=y_0\mathrm e^{-kt}.
\end{aligned}
$$

结果始终为正，代回可验证它对 $t\ge0$ 成立。还原两个问题中的未知函数，

$$
\begin{aligned}
v(t)&=v_0\mathrm e^{-kt},\\
H-h(t)&=(H-h_0)\mathrm e^{-kt},\\
h(t)&=H-(H-h_0)\mathrm e^{-kt}.
\end{aligned}
$$

再看[逐渐改平的曲线](#/terms/2026-fall/courses/calculus-i/topics/topic-09-differential-equations/demos/differential-equations?scene=aircraft)。它从 $h_0$ 出发，越来越接近 $H$，且始终有 $h'=k(H-h)$。先前沿切线直飞的方案只在起点处满足这个等式。

#### 怎样识别，为什么能分别积分？

若一阶方程可以整理成 $y'=p(x)q(y)$，其中 $p,q$ 在所讨论的范围内连续，就可以考虑**分离变量法**。

1. **查常值解**。若 $q(c)=0$，先把 $y\equiv c$ 代回原方程检查。
2. **分离并积分**。在 $q(y)\ne0$ 的区间上，把 $y$ 的因子和 $\mathrm dy$ 放在一起，把 $x$ 的因子和 $\mathrm dx$ 放在一起，

   $$
   \frac{\mathrm dy}{q(y)}=p(x)\,\mathrm dx
   \quad\Longrightarrow\quad
   \int\frac{\mathrm dy}{q(y)}=\int p(x)\,\mathrm dx.
   $$

3. **整理并核验**。两边的积分常数合并为一个 $C$，检查常值解是否已包含在结果里。若给出初值，再确定常数、分支和解所在的区间。

这一步积分的依据是链式法则。取 $G'(y)=1/q(y)$、$P'(x)=p(x)$，就有

$$
\frac{\mathrm d}{\mathrm dx}G(y(x))
=\frac{y'(x)}{q(y(x))}
=p(x)=P'(x).
$$

两函数的导数相同，故 $G(y(x))=P(x)+C$。如果这样已经确定了 $x,y$ 的关系，可以保留隐式形式。

#### 教材第 209—210 页｜除法漏掉的零解能否补进公式？

**例 1，$y'=y$。** 先验出 $y\equiv0$ 是解。在 $y\ne0$ 的区间上，

$$
\ln|y|=x+C_1
\quad\Longrightarrow\quad
y=\pm\mathrm e^{C_1}\mathrm e^x.
$$

这里 $\pm\mathrm e^{C_1}$ 可以是任意非零实数。把它记成 $C$，再允许 $C=0$，就把零解也补进了 $y=C\mathrm e^x$。

**引例，$-y'=y^2$。** 同样先验出零解。若 $y\ne0$，

$$
-\frac{\mathrm dy}{y^2}=\mathrm dx
\quad\Longrightarrow\quad
\frac1y=x+C
\quad\Longrightarrow\quad
y=\frac1{x+C}.
$$

令 $C=0$ 得到的是 $1/x$。这个分式无论怎样选取常数都不会等于零，所以要把 $y\equiv0$ 单列。分式解所在的区间不能跨过 $x=-C$。

### 分离变量的两道练习

#### 教材第 213 页习题 6-2 第 1 题（4）｜从微分形式识别因子

求解 $\sin x\cos y\,\mathrm dx-\cos x\sin y\,\mathrm dy=0$。

移项后，$\mathrm dx$ 旁多了 $\cos y$，$\mathrm dy$ 旁多了 $\cos x$。当 $\cos x\cos y\ne0$ 时，同除以这两个因子的乘积，

$$
\begin{aligned}
\sin x\cos y\,\mathrm dx&=\cos x\sin y\,\mathrm dy,\\
\tan x\,\mathrm dx&=\tan y\,\mathrm dy,\\
-\ln|\cos x|&=-\ln|\cos y|+C_1,\\
\ln\left|\frac{\cos y}{\cos x}\right|&=C_1.
\end{aligned}
$$

把比值的正负号并入常数，得到 $\cos y=C\cos x$。被除去的 $\cos y=0$ 对应常值解 $y\equiv\pi/2+k\pi$，$k\in\mathbb Z$，可以补入 $C=0$。

**隐式核验**。在这个关系确定可导函数的区间内，两边求微分得到 $\sin y\,\mathrm dy=C\sin x\,\mathrm dx$。乘上 $\cos x$，再用 $C\cos x=\cos y$，就得到原方程。

#### 教材第 213 页习题 6-2 第 2 题（3）｜初值要用两次

求满足 $y(1)=1$ 的特解，方程为 $(1+\mathrm e^x)yy'=\mathrm e^x$。

先把 $y$ 留在 $\mathrm dy$ 旁边，右边恰好是对数的微分，

$$
\begin{aligned}
y\,\mathrm dy
&=\frac{\mathrm e^x}{1+\mathrm e^x}\,\mathrm dx
=\mathrm d\ln(1+\mathrm e^x),\\
\frac{y^2}{2}&=\ln(1+\mathrm e^x)+C.
\end{aligned}
$$

**第一次用初值，定常数。** 令 $x=1,\ y=1$，得 $C=\frac12-\ln(1+\mathrm e)$，故

$$
y^2=1+2\ln\frac{1+\mathrm e^x}{1+\mathrm e}.
$$

**第二次用初值，选正负。** 对平方关系求导，正负两支都能满足微分方程。只有正支经过 $(1,1)$，所以

$$
\boxed{y=\sqrt{1+2\ln\frac{1+\mathrm e^x}{1+\mathrm e}}}.
$$

取包含 $x=1$ 且根号内严格为正的区间。根号内为零时，$y=0$，原方程左边会等于零，右边却始终为正。

### 从变化率建立方程

#### 教材第 211—213 页例 3｜盐水一直抽出，为什么盐量不会匀速减少？

容器里有 $100\,\mathrm L$ 盐水，含盐 $10\,\mathrm{kg}$。每分钟流入 $3\,\mathrm L$ 清水，抽出 $2\,\mathrm L$ 盐水。假设容器足够大，盐水始终混合均匀。求 $60$ 分钟后剩余的盐量。

**先检查一次简单估计。** 起初每升含盐 $0.1\,\mathrm{kg}$，每分钟流出 $0.2\,\mathrm{kg}$ 盐。一直照此计算，$60$ 分钟后竟然剩 $10-0.2\times60=-2$ 千克。问题出在把初始浓度沿用了整整一小时。

**写出任意时刻的浓度。** 设 $t$ 分钟后剩余盐量为 $x(t)$ 千克。每分钟盐水净增 $1$ 升，因此

$$
V(t)=100+t,\qquad \rho(t)=\frac{x(t)}{100+t}.
$$

**从一小段时间内的变化量求导数。** 流入的清水不带盐。记这 $\Delta t$ 分钟内抽出的盐水的平均浓度为 $\bar\rho$，抽出的体积为 $2\Delta t$ 升。流出多少盐，容器里就少多少盐，

$$
\frac{x(t+\Delta t)-x(t)}{\Delta t}
=-\frac{2\Delta t\cdot\bar\rho}{\Delta t}
=-2\bar\rho.
$$

时间段缩短时，由浓度的连续性，平均浓度趋于 $\rho(t)$，于是

$$
x'(t)=-2\rho(t)=-\frac{2x(t)}{100+t},\qquad x(0)=10.
$$

**分离变量并核验。** 这里自变量是 $t$，未知函数是 $x(t)$。初始盐量为正，先在 $x(t)>0$ 的区间上计算，

$$
\begin{aligned}
\frac{\mathrm dx}{x}&=-\frac{2\,\mathrm dt}{100+t},\\
\ln x&=-2\ln(100+t)+C_1,\\
x(t)&=\frac{C}{(100+t)^2}.
\end{aligned}
$$

由 $x(0)=10$ 得 $C=10^5$。求导可得 $x'(t)=-2\cdot10^5/(100+t)^3$，起初正是每分钟减少 $0.2$ 千克，随后减少得越来越慢。全程盐量保持为正，

$$
x(60)=10\left(\frac{100}{160}\right)^2\approx\boxed{3.91\,\mathrm{kg}}.
$$

#### 补充练习｜教材第 210—211 页例 2，暖水瓶降温

室温恒为 $20\,^\circ\mathrm C$。水温的降低率与水温和室温之差成正比。初始水温为 $100\,^\circ\mathrm C$，$24$ 小时后为 $50\,^\circ\mathrm C$。求温度随时间的变化规律，以及降到 $95\,^\circ\mathrm C$ 需要的时间。

飞机从下方接近目标高度，水温从上方接近室温。取正的温差 $z=T-20$，仍有

$$
T'=-k(T-20)
\quad\Longrightarrow\quad
z'=-kz
\quad\Longrightarrow\quad
T(t)=20+C\mathrm e^{-kt}.
$$

两次测量各有一个用途。

- 初始水温给出 $C=100-20=80$。
- $24$ 小时后，温差缩小到原来的 $(50-20)/(100-20)=3/8$。因此 $\mathrm e^{-24k}=3/8$，得到 $k=\frac1{24}\ln(8/3)$。

以小时为单位，$T(t)=20+80(3/8)^{t/24}$。水温降到 $95\,^\circ\mathrm C$ 时，温差还剩最初的 $15/16$，故

$$
t=\frac{24\ln(16/15)}{\ln(8/3)}\approx\boxed{1.58\,\mathrm h}.
$$

$C$ 是积分产生的常数，$k$ 是原方程中的比例系数。需要两次测温来确定这两个量，方程本身仍然是一阶的。

### 特解和常值解可以是同一个解吗？

可以。对 $y'=y$，从通解 $y=C\mathrm e^x$ 中取 $C=1$ 和 $C=0$，得到两个特解 $y=\mathrm e^x$ 和 $y\equiv0$。其中只有后者是常值解。

- 从通解取**特解**，看任意常数是否已经取定。
- 判断**常值解**，看自变量变化时，函数值是否始终相同。

再看 $-y'=y^2$。常值解 $y\equiv0$ 无法从 $y=1/(x+C)$ 中取出。这就是分离变量前要先回到原方程检查常值解的原因。

## 第二次课：两种一阶结构怎样回到已知算法

这一课有两个名字里都带“齐次”的方程。先看同一道初值题。学完两种方法后，回头再看这道题能用几种方法解。

### 从分离变量到比值代换

#### 教材第 213 页习题 6-2 第 3 题｜先用分离变量法

求满足 $y(1)=1/3$ 的方程 $y'=2y/x$ 的特解。

右边是 $2/x$ 与 $y$ 的乘积。常值解 $y\equiv0$ 不满足初值。在 $x=1$ 附近，$x>0$ 且 $y\ne0$，分离变量得

$$
\frac{y'}y=\frac2x
\quad\Longrightarrow\quad
\ln|y|=2\ln x+C_1
\quad\Longrightarrow\quad
y=Cx^2.
$$

由 $y(1)=1/3$ 得 $C=1/3$，所求特解为 $y=x^2/3$，$x>0$。

#### 教材第 214—215 页例 1｜多出一项后，为什么想到换比值？

求方程 $\displaystyle y'=\frac{y^2+2xy}{x^2}$ 的通解，其中 $x\ne0$。

仿照上一题，在 $y\ne0$ 时两边除以 $y$，得到 $y'/y=y/x^2+2/x$。右边仍有 $y$，变量没有分开。把原式的分子逐项除以 $x^2$，就能看出两项都只用到同一个比值。

$$
y'=\left(\frac yx\right)^2+2\frac yx.
$$

**把比值当作新函数。** 令 $u(x)=y(x)/x$。由 $y=xu$ 得 $y'=u+xu'$，代回原式，

$$
u+xu'=u^2+2u
\quad\Longrightarrow\quad
xu'=u(u+1).
$$

**除法前先找直线解。** 现在未知函数是 $u$。取 $u\equiv0$ 或 $u\equiv-1$，等式两边都为零。对应的解分别为 $y=0$ 和 $y=-x$。只检查 $y$ 的常值解就会漏掉第二条直线。

在 $u\ne0$ 且 $u\ne-1$ 的区间上，分离变量并裂项，

$$
\begin{aligned}
\left(\frac1u-\frac1{u+1}\right)\mathrm du&=\frac{\mathrm dx}{x},\\
\ln\left|\frac{u}{u+1}\right|&=\ln|x|+C_1,\\
\frac{u}{u+1}&=Cx.
\end{aligned}
$$

正负号并入非零常数 $C$。解出 $u=Cx/(1-Cx)$，再乘回 $x$。允许 $C=0$ 就能补回 $y=0$。若要补回 $u=-1$，则须有 $Cx=-(1-Cx)$，这是不可能的。因此答案还要单列一支。

$$
\boxed{y=\frac{Cx^2}{1-Cx}}\quad(x\ne0,\ 1-Cx\ne0),
\qquad
\boxed{y=-x}\quad(x\ne0).
$$

### 一阶齐次方程与齐次函数

在 $x\ne0$ 的区间上，能写成 $y'=F(y/x)$ 的方程叫作**一阶齐次方程**。这里 $F$ 是一元函数。开场题对应 $F(u)=2u$，例 1 对应 $F(u)=u^2+2u$。

设 $f$ 是二元函数。若存在常数 $k$，使得对任意 $(x,y)$ 和任意非零实数 $t$，只要等式两边在实数范围内都有定义，就有

$$
f(tx,ty)=t^k f(x,y)
$$

则称 $f$ 为关于 $x,y$ 的 **$k$ 次齐次函数**。特别地，$k=0$ 时，同时放大或缩小两个输入，函数值保持不变。

**这两个定义怎样联系起来？** 把方程的右端记作 $f(x,y)$。

- 若 $f(x,y)=F(y/x)$，则 $f(tx,ty)=F(ty/(tx))=F(y/x)$。右端是零次齐次函数。例 1 的分子和分母都多出因子 $t^2$，相除后正好约掉。
- 反过来，若 $f$ 是零次齐次函数，取 $t=1/x$。在前后都有定义时，$f(x,y)=f(1,y/x)$。记 $F(u)=f(1,u)$，就找到了所需的比值形式。

#### 沿射线走与沿解曲线走，分别有什么不变？

回到习题 6-2 第 3 题。曲线经过 $(1,1/3)$，任一点处的切线斜率是该点与原点连线斜率的两倍。这句话写成方程就是 $y'=2y/x$。

打开[一阶齐次方程演示](#/terms/2026-fall/courses/calculus-i/topics/topic-09-differential-equations/demos/differential-equations?scene=homogeneous)，固定 $M(1,1/3)$，把动点 $N$ 的横坐标设为 $3$，切换两种走法。

| 动点怎样走 | $N$ 的位置 | 两点的切线斜率 | 两点所在的解曲线 |
| --- | --- | --- | --- |
| 沿射线 $y=x/3$ | $(3,1)$ | 都是 $2/3$ | 分别为 $y=x^2/3$ 和 $y=x^2/9$ |
| 沿解曲线 $y=x^2/3$ | $(3,3)$ | 分别为 $2/3$ 和 $2$ | 同一条抛物线 |

沿射线取点，$y/x$ 不变，所以方程给出的切线方向相同。沿一条解曲线取点，$u=y/x$ 一般会变化。由 $y=xu$ 可得

$$
xu'=\underbrace{y'}_{\text{切线斜率}}-\underbrace{y/x}_{\text{连线斜率}}.
$$

两种走法什么时候重合？若 $u\equiv c$，则 $y=cx$，切线斜率和连线斜率都等于 $c$。代回方程就得到直线解的条件 $F(c)=c$。

### 用比值代换求解一阶齐次方程

1. **识别比值。** 把 $y'$ 单独写出来，看右边能否只用 $y/x$ 表示。微分式 $M\,\mathrm dx+N\,\mathrm dy=0$ 中，若 $M,N$ 是同次齐次函数，可在 $N\ne0$ 处考察 $-M/N$。
2. **换未知函数。** 令 $u=y/x$，把 $y'=u+xu'$ 代入，得 $xu'=F(u)-u$。
3. **查直线解，再分离变量。** 先解 $F(c)=c$，记下 $y=cx$。在 $F$ 连续、$F(u)-u\ne0$ 且各式有意义的区间上，积分得

   $$
   \int\frac{\mathrm du}{F(u)-u}=\int\frac{\mathrm dx}{x}.
   $$

4. **还原并核验。** 代回 $u=y/x$，检查直线解是否已包含在所得公式中。有初值时还要确定常数、分支和区间。

#### 教材第 219 页习题 6-3 第 2 题（2）｜一个初值用两次

求 $y'=x/y+y/x$ 满足 $y(1)=2$ 的特解。

令 $u=y/x$，则 $x/y=1/u$，$u(1)=2$。原方程要求 $x,y$ 都非零，所以 $u\ne0$。

$$
u+xu'=\frac1u+u
\quad\Longrightarrow\quad
xu'=\frac1u.
$$

$1/u$ 不可能为零，故没有直线解。在包含 $x=1$ 的区间上，$u\,\mathrm du=\mathrm dx/x$，积分得 $u^2=2\ln x+C$。

第一次用 $u(1)=2$，确定 $C=4$。第二次用它选出平方根的正支，得到

$$
\boxed{y=x\sqrt{4+2\ln x}},\qquad x>\mathrm e^{-2}.
$$

端点 $x=\mathrm e^{-2}$ 处根式有意义，但此时 $y=0$，原方程中的 $x/y$ 无意义。

#### 教材第 216—217 页例 3｜鸭子始终朝着正对岸游

河宽 $h$，水流速度为 $a$。鸭子从 $A$ 出发，相对水的游速为 $b$，方向始终朝着正对岸的 $O$，其中 $b>a>0$。求运动轨迹。

取 $O$ 为原点，顺水流为 $x$ 轴正向，$A=(0,h)$。在 $P(x,y)$ 处记 $r=\sqrt{x^2+y^2}$。鸭子朝向 $O$ 的单位向量为 $(-x/r,-y/r)$。加上水流速度 $(a,0)$，得到

$$
\frac{\mathrm dx}{\mathrm dt}=a-\frac{bx}{r},
\qquad
\frac{\mathrm dy}{\mathrm dt}=-\frac{by}{r}.
$$

**为什么改求 $x=x(y)$？** 鸭子先被冲向下游，再向目标游回，同一个横坐标可能经过两次。只要 $y>0$，就有 $\mathrm dy/\mathrm dt<0$，到对岸的距离一直减小。将两式相除，消去时间，

$$
\frac{\mathrm dx}{\mathrm dy}
=\frac xy-\frac ab\sqrt{1+\left(\frac xy\right)^2},
\qquad x(h)=0.
$$

仍然用**未知函数除以自变量**。这次令 $u=x/y$，则 $x=yu$，$u(h)=0$。代入得

$$
\begin{aligned}
u+y\frac{\mathrm du}{\mathrm dy}&=u-\frac ab\sqrt{1+u^2},\\
\int_0^u\frac{\mathrm dv}{\sqrt{1+v^2}}&=-\frac ab\int_h^y\frac{\mathrm ds}{s},\\
\ln\left(u+\sqrt{1+u^2}\right)&=\frac ab\ln\frac hy.
\end{aligned}
$$

去掉对数，得到 $\sqrt{1+u^2}+u=(h/y)^{a/b}$。由于 $(\sqrt{1+u^2}+u)(\sqrt{1+u^2}-u)=1$，又有 $\sqrt{1+u^2}-u=(y/h)^{a/b}$。两式相减得到 $2u$，乘回 $y$ 后，

$$
\boxed{x=\frac h2\left[
\left(\frac yh\right)^{1-a/b}
-\left(\frac yh\right)^{1+a/b}
\right]},\qquad 0<y\le h.
$$

出发时 $y=h$，有 $x=0$。在河中 $0<y<h$，有 $x>0$。条件 $b>a$ 保证第一项的指数也为正，所以当 $y\to0^+$ 时，$x\to0$，轨迹回到正对岸的 $O$。

#### 补充练习｜教材第 219 页习题 6-3 第 1 题（5）

求 $x\,\mathrm dy=y(1+\ln y-\ln x)\,\mathrm dx$ 的通解。

由对数的定义域知 $x,y>0$。合并对数后，$y'=(y/x)(1+\ln(y/x))$。令 $u=y/x$，得 $xu'=u\ln u$。先记下 $u=1$ 给出的直线解 $y=x$。在 $u\ne1$ 时，

$$
\int\frac{\mathrm du}{u\ln u}=\int\frac{\mathrm dx}{x}
\quad\Longrightarrow\quad
\ln|\ln u|=\ln x+C_1
\quad\Longrightarrow\quad
\ln u=Cx.
$$

故 $y=x\mathrm e^{Cx}$。取 $C=0$ 即可找回直线解 $y=x$。

### 两道题都能作比值代换，为什么只有一道是一阶齐次方程？

#### 教材第 222 页例 1｜找出换元后能抵消的两项

求 $\displaystyle y'=\frac{y+x\ln x}{x}$ 的通解，其中 $x>0$。把右端拆开，与习题 6-3 第 2 题（2）比较。

$$
\begin{aligned}
\text{习题}\qquad y'&=\frac yx+\frac xy,\\
\text{例 1}\qquad y'&=\frac yx+\ln x.
\end{aligned}
$$

**只知道 $y/x$，能不能确定切线斜率？** 习题中 $x/y$ 是 $y/x$ 的倒数，知道一个比值就够了。例 1 中，沿 $y=x$ 取 $(1,1)$ 和 $(\mathrm e,\mathrm e)$，两点的 $y/x$ 都是 $1$，斜率却分别是 $1$ 和 $2$。所以只有习题符合一阶齐次方程的定义。

**为什么例 1 也能用同一个代换？** 令 $u=y/x$，则 $y=xu$。用乘积法则求导，得 $y'=u+xu'$。把两题的左右两边同时换掉，

$$
\begin{aligned}
\text{习题}\qquad u+xu'&=u+\frac1u,\\
\text{例 1}\qquad u+xu'&=u+\ln x.
\end{aligned}
$$

左边的 $u$ 来自对 $xu$ 求导，右边的 $u$ 来自原方程中的 $y/x$。最后一项虽然变了，**能够抵消的两项都还在**。两边减去 $u$，习题还要分离变量，例 1 已经可以直接积分。

$$
\begin{aligned}
xu'&=\ln x,\qquad u'=\frac{\ln x}{x},\\
u&=\int\ln x\,\mathrm d(\ln x)=\frac12\ln^2x+C,\\
y&=\boxed{x\left(\frac12\ln^2x+C\right)}.
\end{aligned}
$$

再把两道题中的 $y/x$ 移到左边。习题右端的 $x/y$ 仍含未知函数，例 1 右端的 $\ln x$ 只含自变量。这个区别决定了哪一道是一阶线性方程。

### 一阶线性方程怎样识别？

设 $a,b,c$ 是 $x$ 的已知函数，$a$ 不恒为零。形如 $a(x)y'+b(x)y+c(x)=0$ 的方程称为**一阶线性方程**。在 $a(x)\ne0$ 的区间上，同除以 $a(x)$，得到标准形式

$$
\boxed{y'+P(x)y=Q(x)},\qquad
P(x)=\frac{b(x)}{a(x)},\qquad Q(x)=-\frac{c(x)}{a(x)}.
$$

以下在 $P,Q$ 连续的区间上讨论。

- **一阶**看最高阶导数。这里最高阶的导数是 $y'$。
- **线性**看未知函数怎样出现。写成 $y'=-P(x)y+Q(x)$ 后，右边关于 $y$ 至多一次。$P,Q$ 可以含有 $x^2$、$\ln x$ 等。$P$ 也可以恒为零，例如 $y'=x^2$。
- **齐次与非齐次**看标准形式的右端。把含 $y$ 和 $y'$ 的项都移到左边，右端恒为零，即 $y'+P(x)y=0$，叫作**一阶齐次线性方程**。若右端的自由项 $Q(x)$ 不恒为零，叫作**一阶非齐次线性方程**。线性代数中判断线性方程组是否齐次，也看右端是否全为零。

例 1 中 $y'=y/x+\ln x$ 关于 $y$ 至多一次。移项得 $y'-y/x=\ln x$。虽然 $\ln 1=0$，但 $\ln x$ 在 $x>0$ 上不恒为零，所以这是非齐次线性方程。

| 方程 | 判断依据 | 分类 |
| --- | --- | --- |
| $y'=y/x$ | 移项后 $y'-y/x=0$ | 齐次线性 |
| $y'=3x^2y+\ln x$ | $3x^2$ 是已知系数，右端剩下 $\ln x$ | 非齐次线性 |
| $y'=3xy^2+\ln x$ | 含未知函数的平方 | 非线性 |
| $y'-y/x=x/y$ | 含未知函数的倒数 | 非线性 |
| $(y')^2-xy=1$ | 导数出现平方 | 非线性 |

### 教材例 1 的两种解法

刚才求得 $y'-y/x=\ln x$ 在 $x>0$ 上的通解为

$$
y=\frac{x}{2}\ln^2x+Cx.
$$

#### 为什么先解对应的齐次方程？

改变 $C$，解就变了，右端的 $\ln x$ 却不变。因为把 $Cx$ 单独代入左端，恰好得到 $(Cx)'-Cx/x=0$。

即使不知道通解，也可以把任意两个解满足的方程相减。右端相减为零，所以两解之差满足对应的齐次方程。仍令 $u=y/x$，

$$
y'-\frac yx=0
\quad\Longrightarrow\quad xu'=0
\quad\Longrightarrow\quad u=C
\quad\Longrightarrow\quad y=Cx.
$$

这就解释了为什么知道一个解以后，让 $C$ 取遍实数，把 $Cx$ 加到这个解上就能得到全部解。在线性代数中，齐次线性方程组的全部解可以由一组线性无关的解作线性组合得到，这组解称为**基础解系**。这里一个非零解 $y=x$ 就够了，取它的所有常数倍就能得到全部齐次解。

#### 常数变易法｜怎样保留抵消，又多出一项？

把右端换回 $\ln x$。无论 $C$ 取什么常数，代入 $y=Cx$ 后左端都等于零。利用乘积求导，把常数 $C$ 换成函数 $C(x)$，求导时就会多出一项。

$$
\begin{aligned}
y&=C(x)x,\\
y'&=C'(x)x+C(x),\\
y'-\frac yx&=C'(x)x+C(x)-C(x)=xC'(x).
\end{aligned}
$$

只需让 $xC'(x)=\ln x$。这与开头的 $xu'=\ln x$ 完全相同，$C(x)=y/x=u(x)$。由先前的积分结果，$C(x)=\tfrac12\ln^2x+C_1$，再乘回 $x$ 即得通解。

#### 积分因子法｜怎样从原方程凑出同一个导数？

要直接求出 $y/x=(1/x)y$ 的导数，乘积求导得到的第一项是 $(1/x)y'$。给原方程两边同乘 $1/x$，看看第二项能否配上。

$$
\frac1x\,y'-\frac{y}{x^2}=\frac{\ln x}{x}.
$$

对左端第一项用分部积分，注意 $y'\,\mathrm dx=\mathrm dy$。暂略积分常数，

$$
\begin{aligned}
\int\frac1x\,\mathrm dy-\int\frac{y}{x^2}\,\mathrm dx
&=\frac yx-\int y\,\mathrm d\left(\frac1x\right)-\int\frac{y}{x^2}\,\mathrm dx\\
&=\frac yx+\int\frac{y}{x^2}\,\mathrm dx-\int\frac{y}{x^2}\,\mathrm dx\\
&=\frac yx.
\end{aligned}
$$

分部积分多出的一项恰好被第二项抵消。倒过来看，积分前就能写成

$$
\left(\frac1x\,y\right)'=\frac{\ln x}{x}.
$$

这里 $1/x$ 是方程的**积分因子**。齐次方程给出一个非零解 $x$。常数变易法把 $y$ 写成 $C(x)x$，积分因子法把 $y$ 乘上 $x$ 的倒数。两种方法求的都是 $C(x)=y/x$。

### 推广到一般的一阶线性方程

考虑 $y'+P(x)y=Q(x)$，取 $P$ 的一个原函数 $A$，即 $A'=P$。

#### 先找一个处处非零的齐次解

把右端换成零，在 $y\ne0$ 的区间上分离变量，

$$
y'+Py=0
\quad\Longrightarrow\quad
\frac{y'}y=-P
\quad\Longrightarrow\quad
\ln|y|=-A(x)+C_1.
$$

由此得到 $y=C\mathrm e^{-A(x)}$。取 $C=1$，就找到一个处处非零的齐次解 $\mathrm e^{-A(x)}$。

#### 恢复右端，怎样确定变化的系数？

令 $y=C(x)\mathrm e^{-A(x)}$。因为 $\mathrm e^{-A(x)}$ 处处非零，任意 $y$ 都能这样写。由 $A'=P$，

$$
\begin{aligned}
y'+Py
&=C'(x)\mathrm e^{-A}-C(x)P\mathrm e^{-A}+PC(x)\mathrm e^{-A}\\
&=C'(x)\mathrm e^{-A}=Q.
\end{aligned}
$$

所以 $C'(x)=\mathrm e^A Q$。当 $Q\equiv0$ 时，$C'(x)=0$，这就说明全部齐次解都是 $C\mathrm e^{-A(x)}$，其中 $C=0$ 给出分离变量时暂时排除的零解。

#### 为什么可以用这个齐次解的倒数作积分因子？

由 $y=C(x)\mathrm e^{-A(x)}$ 解出 $C(x)=\mathrm e^{A(x)}y$。为了直接凑出 $C'(x)$，取 $\mu(x)=\mathrm e^{A(x)}$。由链式法则，$\mu'=A'\mathrm e^A=P\mu$，于是

$$
\mu(y'+Py)=\mu y'+\underbrace{\mu P}_{\mu'}y=(\mu y)'.
$$

能使左端变为 $(\mu y)'$ 的处处非零的可导函数 $\mu$，称为这个方程的**积分因子**。两种做法都得到同一个等式，

$$
\begin{aligned}
(\mathrm e^{A(x)}y)'&=\mathrm e^{A(x)}Q(x),\\
\mathrm e^{A(x)}y&=\int\mathrm e^{A(x)}Q(x)\,\mathrm dx+C.
\end{aligned}
$$

所以通解为

$$
\boxed{y=\mathrm e^{-A(x)}
\left[\int\mathrm e^{A(x)}Q(x)\,\mathrm dx+C\right]}.
$$

方括号内的积分取一个原函数。实际计算时，凑出乘积导数就可以直接积分。

### 用积分因子求解一阶线性方程

1. **整理。** 确定未知函数，把导数的系数化为 $1$，从 $y'+P(x)y=Q(x)$ 读出带符号的 $P$。
2. **凑乘积导数。** 取 $A'=P$，两边同乘 $\mathrm e^A$，写成 $(\mathrm e^A y)'=\mathrm e^A Q$。
3. **积分还原。** 两边积分后除以 $\mathrm e^A$，再用初值确定常数并检查区间。

#### 回看教材第 207 页例 3｜从方程求出上次验证过的解

求 $y'+3y=\mathrm e^{-2x}$ 的通解及满足 $y(0)=0$ 的特解。

$P=3$，取积分因子 $\mathrm e^{3x}$。于是

$$
\begin{aligned}
(\mathrm e^{3x}y)'&=\mathrm e^{3x}\mathrm e^{-2x}=\mathrm e^x,\\
\mathrm e^{3x}y&=\mathrm e^x+C,\\
y&=\mathrm e^{-2x}+C\mathrm e^{-3x}.
\end{aligned}
$$

代入 $y(0)=0$ 得 $C=-1$，故 $y=\mathrm e^{-2x}-\mathrm e^{-3x}$。把通解的两项分别代入 $y'+3y$，第一项给出 $\mathrm e^{-2x}$，第二项给出 $0$。这解释了为什么可以改变 $C$ 来满足初值，同时保持右端不变。

#### 补充比较｜2021 年证明题 2（6 分），怎样想到辅助函数？

设 $f$ 在 $[1,2]$ 上连续，在 $(1,2)$ 内可导，且 $f(1)=f(2)=0$。证明存在 $\xi\in(1,2)$，使得 $f'(\xi)+3f(\xi)=0$。

看到 $f'+3f$，仍乘以 $\mathrm e^{3x}$。令 $G(x)=\mathrm e^{3x}f(x)$，则

$$
G'(x)=\mathrm e^{3x}\bigl[f'(x)+3f(x)\bigr].
$$

$G(1)=G(2)=0$，由拉格朗日中值定理，存在 $\xi\in(1,2)$ 使 $G'(\xi)=0$。除以 $\mathrm e^{3\xi}$ 即得结论。这里从端点条件推出**某一点**满足导数关系。解微分方程时，导数关系在区间内**每一点**都成立。

#### 教材第 222 页例 2｜换谁作自变量？

求 $x\,\mathrm dy-y\,\mathrm dx=y^2\mathrm e^y\,\mathrm dy$ 的通解，其中 $y>0$。

- 求 $y(x)$ 时，$(x-y^2\mathrm e^y)y'=y$。当 $x-y^2\mathrm e^y\ne0$ 时，$y'=y/(x-y^2\mathrm e^y)$，右边关于 $y$ 非线性。
- 求 $x(y)$ 时，$-y\,\mathrm dx/\mathrm dy+x=y^2\mathrm e^y$。同除以 $-y$ 后，未知函数 $x$ 只出现一次。

$$
\frac{\mathrm dx}{\mathrm dy}-\frac1y x=-y\mathrm e^y.
$$

这是一阶非齐次线性方程。$P(y)=-1/y$，取积分因子 $1/y$，得到

$$
\frac{\mathrm d}{\mathrm dy}\left(\frac xy\right)=-\mathrm e^y
\quad\Longrightarrow\quad
\boxed{x=y(C-\mathrm e^y)}.
$$

核验时将原式两边同除以 $-y^2$，恰得 $\mathrm d(x/y)=-\mathrm e^y\,\mathrm dy$。

#### 教材第 225 页习题 6-4 第 3 题（3）｜先把导数的系数化为 1

求 $(1-x^2)y'+xy=1$ 满足 $y(0)=1$ 的特解。

初值点 $0$ 在 $(-1,1)$ 内。在这个区间上先除以 $1-x^2$，再读出 $P$。

$$
\begin{aligned}
y'+\frac{x}{1-x^2}y&=\frac1{1-x^2},\\
A(x)&=-\frac12\ln(1-x^2),\qquad \mu(x)=\frac1{\sqrt{1-x^2}},\\
\left(\frac y{\sqrt{1-x^2}}\right)'&=\frac1{(1-x^2)^{3/2}}.
\end{aligned}
$$

令 $x=\sin t$，取 $-\pi/2<t<\pi/2$，则 $\sqrt{1-x^2}=\cos t$。于是

$$
\int\frac{\mathrm dx}{(1-x^2)^{3/2}}
=\int\frac{\cos t}{\cos^3t}\,\mathrm dt
=\tan t+C
=\frac{x}{\sqrt{1-x^2}}+C.
$$

乘回 $\sqrt{1-x^2}$，得 $y=x+C\sqrt{1-x^2}$。由 $y(0)=1$ 得 $C=1$，故

$$
\boxed{y=x+\sqrt{1-x^2}},\qquad -1<x<1.
$$

代回左边，$x$ 这一项给出 $1$，根式这一项给出 $0$。在两个端点处，函数值虽有有限极限，导数却发散。

#### 教材第 225 页习题 6-4 第 5 题｜从积分上限函数找出初值问题

已知连续函数 $f$ 满足

$$
f(x)=\int_0^{3x} f\left(\frac t3\right)\mathrm dt+\mathrm e^{2x},
$$

求 $f(x)$。

**先代入，再求导。** 取 $x=0$，得 $f(0)=1$。由 $f$ 连续，原式右端可导，因此 $f$ 也可导。将上限代入被积函数，还要乘上限的导数。

$$
f'(x)=f\left(\frac{3x}{3}\right)\cdot3+2\mathrm e^{2x}
=3f(x)+2\mathrm e^{2x}.
$$

移项得 $f'-3f=2\mathrm e^{2x}$，积分因子为 $\mathrm e^{-3x}$。直接从 $0$ 积到 $x$，

$$
\begin{aligned}
(\mathrm e^{-3x}f(x))'&=2\mathrm e^{-x},\\
\mathrm e^{-3x}f(x)-1&=2\int_0^x\mathrm e^{-s}\,\mathrm ds=2(1-\mathrm e^{-x}),\\
f(x)&=\boxed{3\mathrm e^{3x}-2\mathrm e^{2x}}.
\end{aligned}
$$

**初值为什么能补回求导丢掉的信息？** 记原等式左端减右端为 $D(x)$。微分方程保证 $D'(x)=0$，所以 $D$ 是常数。由 $f(0)=1$ 得 $D(0)=0$，因此原等式处处成立。

#### 补充练习｜教材第 222—223 页例 3，通电后的电流

闭合回路中电感为 $L$，电阻为 $R$，电动势 $E$ 恒定，$L,R>0$。已知 $I(0)=I_0$，求 $t\ge0$ 时的电流。

电感和电阻上的电压降之和等于电源电动势，故 $LI'+RI=E$。同除以 $L$，再乘以积分因子 $\mathrm e^{Rt/L}$，

$$
\begin{aligned}
(\mathrm e^{Rt/L}I)'&=\frac EL\mathrm e^{Rt/L},\\
\mathrm e^{Rt/L}I&=\frac ER\mathrm e^{Rt/L}+C,\\
I(t)&=\frac ER+\left(I_0-\frac ER\right)\mathrm e^{-Rt/L}.
\end{aligned}
$$

令 $I'=0$，得到稳定值 $E/R$。和第一次课的冷却问题一样，取与稳定值的差 $z=I-E/R$，就得到 $z'=-(R/L)z$。无论从上方还是下方出发，差值都趋于零。

### 两种“齐次”能同时成立吗？

在 $x>0$ 上，分别看右端能否只用 $y/x$ 表示，以及方程是否线性、线性方程移项后的右端是否恒为零。

| 方程 | 一阶齐次方程 | 按线性方程的形式判断 |
| --- | --- | --- |
| $y'=2y/x$ | 是 | $y'-2y/x=0$，齐次线性 |
| $y'=(y/x)^2+2y/x$ | 是 | 含 $y^2$，非线性 |
| $y'=xy$ | 否，沿 $y=x$ 斜率为 $x^2$ | $y'-xy=0$，齐次线性 |
| $y'=y/x+x/y$ | 是 | 含 $1/y$，非线性 |
| $y'=y/x+\ln x$ | 否，斜率还依赖 $x$ | $y'-y/x=\ln x$，非齐次线性 |

回到开场题 $y'=2y/x$，$y(1)=1/3$。同一道方程可以从三个角度识别。

- **可分离变量。** 在 $y\ne0$ 时，$\mathrm dy/y=2\,\mathrm dx/x$，得到 $y=Cx^2$，允许 $C=0$ 可补回零解。
- **一阶齐次。** 令 $u=y/x$，得 $xu'=u$，于是 $u=Cx$，还原得 $y=Cx^2$。
- **一阶齐次线性。** 将 $y'-2y/x=0$ 两边同乘 $x^{-2}$，得 $(y/x^2)'=0$，所以 $y=Cx^2$。

三种方法都由初值得到 $C=1/3$。一个方程可以同时属于几类，识别出可用的方法后，选择计算最简便的一种即可。
