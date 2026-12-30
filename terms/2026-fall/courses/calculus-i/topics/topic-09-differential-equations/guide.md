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

### 比较教材第 222 页例 1 与习题 6-3 第 2 题（2）

求 $\displaystyle y'=\frac{y+x\ln x}{x}$ 的通解，其中 $x>0$。两题都将 $y/x$ 移到左边，比较右端。

$$
\begin{aligned}
\text{习题}\qquad y'-\frac yx&=\frac xy,\\
\text{例 1}\qquad y'-\frac yx&=\ln x.
\end{aligned}
$$

**只知道 $y/x$，能不能确定切线斜率？** 习题中 $x/y$ 是 $y/x$ 的倒数，知道一个比值就够了。例 1 中，沿 $y=x$ 取 $(1,1)$ 和 $(\mathrm e,\mathrm e)$，两点的 $y/x$ 都是 $1$，斜率却分别是 $1$ 和 $2$。所以只有习题符合一阶齐次方程的定义。

再看未知函数出现在哪里。习题右端的 $x/y$ 仍含未知函数，例 1 的右端只含自变量，左端的 $y$ 和 $y'$ 都只以一次幂出现。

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

### 一阶线性方程的两种解法

把方程整理为 $y'+P(x)y=Q(x)$，从这一行读出带符号的 $P(x),Q(x)$。以下指数中的 $\int P(x)\,\mathrm dx$ 始终取同一个原函数。

#### 方法一｜常数变易法

原方程任意两个解相减，右端的 $Q(x)$ 就抵消了。先求对应齐次方程的通解。在 $y\ne0$ 的区间上分离变量，

$$
y'+P(x)y=0
\quad\Longrightarrow\quad
\frac{y'}y=-P(x)
\quad\Longrightarrow\quad
\ln|y|=-\int P(x)\,\mathrm dx+\text{常数}.
$$

把正负号并入任意常数，补上零解，得到 $y=C\mathrm e^{-\int P(x)\,\mathrm dx}$。

常数 $C$ 取任何值，代入左端都得到零。为了恢复右端的 $Q(x)$，把常数换为函数，令 $y=C(x)\mathrm e^{-\int P(x)\,\mathrm dx}$。乘积求导后，

$$
y'+P(x)y=C'(x)\mathrm e^{-\int P(x)\,\mathrm dx}=Q(x).
$$

求出 $C'(x)=Q(x)\mathrm e^{\int P(x)\,\mathrm dx}$，积分得到 $C(x)$，再乘回 $\mathrm e^{-\int P(x)\,\mathrm dx}$ 即可。

#### 方法二｜公式法

将上一步的积分结果直接代回 $y$，得到

$$
\boxed{y=\mathrm e^{-\int P(x)\,\mathrm dx}
\left(\int Q(x)\mathrm e^{\int P(x)\,\mathrm dx}\,\mathrm dx+C\right)}.
$$

先算指数中的积分，再取括号内的一个原函数，最后把整个括号乘以外面的指数因子。

#### 教材第 222 页例 1｜比较两种方法

求 $y'-y/x=\ln x$ 的通解，其中 $x>0$。读出 $P(x)=-1/x$，$Q(x)=\ln x$，取 $\int P(x)\,\mathrm dx=-\ln x$。

**常数变易法。** 齐次通解为 $y=Cx$。在线性代数中，齐次线性方程组的任意解可由一组线性无关的解作线性组合得到，这组解称为基础解系。这里一个非零解 $x$ 就够了，取它的所有常数倍即可。令 $y=C(x)x$，

$$
\begin{aligned}
y'-\frac yx&=C'(x)x+C(x)-C(x)=xC'(x)=\ln x,\\
C(x)&=\int\frac{\ln x}{x}\,\mathrm dx+C=\frac12\ln^2x+C.
\end{aligned}
$$

**公式法。** 将 $-\ln x$ 代入公式的两处指数。

$$
\begin{aligned}
y&=\mathrm e^{-(-\ln x)}\left(\int\ln x\cdot\mathrm e^{-\ln x}\,\mathrm dx+C\right)\\
&=x\left(\frac12\ln^2x+C\right).
\end{aligned}
$$

括号里的结果就是 $C(x)$。这个例子中，$C(x)=y/x$ 恰好也是前面用过的比值 $u$，所以两种方法都能解释比值代换为什么有效。

#### 公式法的等价写法｜用积分因子凑出乘积的导数

由 $y=C(x)\mathrm e^{-\int P(x)\,\mathrm dx}$ 解出 $C(x)=\mathrm e^{\int P(x)\,\mathrm dx}y$，对两边求导，

$$
\left(\mathrm e^{\int P(x)\,\mathrm dx}y\right)'
=\mathrm e^{\int P(x)\,\mathrm dx}[y'+P(x)y]
=\mathrm e^{\int P(x)\,\mathrm dx}Q(x).
$$

这个能把左端凑成乘积导数的非零乘数 $\mathrm e^{\int P(x)\,\mathrm dx}$ 称为**积分因子**。认出乘积导数后，可以直接积分。

回到例 1。要直接求出 $y/x=(1/x)y$ 的导数，乘积求导得到的第一项是 $(1/x)y'$。给原方程两边同乘 $1/x$，看看第二项能否配上。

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

这里 $1/x$ 是积分因子，正好是齐次解 $x$ 的倒数。两边积分得到 $y/x=\tfrac12\ln^2 x+C$，与公式法的结果相同。

### 一阶线性方程的练习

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
\int\frac{x}{1-x^2}\,\mathrm dx&=-\frac12\ln(1-x^2),\qquad
\mathrm e^{-\frac12\ln(1-x^2)}=\frac1{\sqrt{1-x^2}},\\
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

## 第三次课：换一个未知函数——伯努利方程与降阶

方程 $y'+y=y^2$ 和 $y''=(y')^2$ 的右端都有平方。第一题把 $1/y$ 当作新函数，可以把非线性方程化为线性方程。第二题把 $y'$ 当作新函数，可以把二阶方程化为一阶方程。先看清楚平方落在谁身上。

### 一阶线性方程的通解里，为什么常数写在括号内？

求 $y'+P(x)y=Q(x)$ 的通解。对应齐次方程的通解是 $y=C\mathrm e^{-\int P(x)\,\mathrm dx}$。固定 $P$ 的同一个原函数，比较常数和函数参与乘积求导的结果。

$$
\begin{aligned}
y=C\mathrm e^{-\int P(x)\,\mathrm dx}
 &\quad\Longrightarrow\quad y'=-P(x)y,\\
y=C(x)\mathrm e^{-\int P(x)\,\mathrm dx}
 &\quad\Longrightarrow\quad y'=-P(x)y+C'(x)\mathrm e^{-\int P(x)\,\mathrm dx}.
\end{aligned}
$$

两行加上 $P(x)y$ 后，第一行得零，第二行只剩下多出来的一项。令这一项等于 $Q(x)$，就得到了常数变易法中的方程。

$$
\begin{aligned}
C'(x)&=Q(x)\mathrm e^{\int P(x)\,\mathrm dx},\\
C(x)&=\int Q(x)\mathrm e^{\int P(x)\,\mathrm dx}\,\mathrm dx+C,\\
y&=\mathrm e^{-\int P(x)\,\mathrm dx}
\underbrace{\left(\int Q(x)\mathrm e^{\int P(x)\,\mathrm dx}\,\mathrm dx+C\right)}_{C(x)}.
\end{aligned}
$$

**常数来自对 $C'(x)$ 的积分。** 还原 $y$ 时，整个 $C(x)$ 都要乘以外面的指数因子，所以任意常数贡献的正是齐次通解。

例如 $y'-y/x=\ln x$，$x>0$。由 $y/x=\tfrac12\ln^2x+C$ 得 $y=\tfrac x2\ln^2x+Cx$。加上 $Cx$ 时，左端增加 $C-C=0$。若直接在最后加 $C$，左端会增加 $-C/x$。

### 伯努利方程怎样识别和求解？

设 $P,Q$ 在所讨论的区间上连续。形如

$$
y'+P(x)y=Q(x)y^n,\qquad n\ne0,1
$$

的方程称为**伯努利方程**，其中 $n$ 是常数。$n=0$ 时右端是 $Q(x)$，$n=1$ 时移项可得 $y'+[P(x)-Q(x)]y=0$，这两种情形用一阶线性方程的公式即可。

1. **化为一阶线性方程。** 先认清未知函数，把它的一次项移到左边。右端应是未知函数的一个幂，乘上只依赖自变量的系数。检查 $y\equiv0$ 是否满足原方程。在 $y\ne0$ 且相关幂函数有定义、可导的区间上，除以 $y^n$，令 $z=y^{1-n}$。

   $$
   \begin{aligned}
   y^{-n}y'+P(x)y^{1-n}&=Q(x),\\
   z'&=(1-n)y^{-n}y',\\
   z'+\underbrace{(1-n)P(x)}_{\widetilde P(x)}z
   &=\underbrace{(1-n)Q(x)}_{\widetilde Q(x)}.
   \end{aligned}
   $$

2. **用公式法求 $z$。** 从新方程读出 $\widetilde P,\widetilde Q$。两个系数都乘过 $1-n$，两处指数也都要换成新系数。

   $$
   z=\mathrm e^{-\int\widetilde P(x)\,\mathrm dx}
   \left(\int\widetilde Q(x)\mathrm e^{\int\widetilde P(x)\,\mathrm dx}\,\mathrm dx+C\right).
   $$

3. **还原 $y$。** 取倒数时检查分母，开方时检查取值范围和符号。代回原式，核对零解和初值。

#### 教材第 214—215 页例 1｜同一道方程，为什么单列的解不同？

求 $y'=(y^2+2xy)/x^2$ 的通解，$x\ne0$。上次从 $y/x$ 出发，这次先移项。

$$
y'-\frac2x y=\frac1{x^2}y^2.
$$

$y\equiv0$ 是解。对非零分支，$n=2$，令 $z=1/y$，则 $z'=-y'/y^2$。用 $1-n=-1$ 同时改变两个系数的符号，得到

$$
z'+\frac2x z=-\frac1{x^2},\qquad
\widetilde P(x)=\frac2x,\quad \widetilde Q(x)=-\frac1{x^2}.
$$

取 $\int\widetilde P(x)\,\mathrm dx=2\ln|x|$，代入公式，

$$
z=\frac1{x^2}\left(\int-\frac1{x^2}\cdot x^2\,\mathrm dx+C\right)
=\frac{C-x}{x^2}
\quad\Longrightarrow\quad
y=\frac{x^2}{C-x},\qquad x\ne C.
$$

| 代换 | 含任意常数的解 | 常数取零时 | 还要单列 |
| --- | --- | --- | --- |
| $u=y/x$ | $y=Kx^2/(1-Kx)$ | $y=0$ | $y=-x$ |
| $z=1/y$ | $y=x^2/(C-x)$ | $y=-x$ | $y=0$ |

当 $K\ne0$ 时令 $C=1/K$，两行的分式相同。分别补齐最后一列，两种方法得到的解完全一致。

#### 教材第 224 页例 4｜三分之二次幂怎样还原？

求 $xy'+\tfrac32y=x^2\sqrt[3]y$ 的通解。先记下零解。在 $x\ne0$、$y\ne0$ 的区间上，

$$
y'+\frac{3}{2x}y=xy^{1/3}
\quad\Longrightarrow\quad
n=\frac13,\qquad z=y^{2/3}=(\sqrt[3]y)^2.
$$

两个系数同乘 $2/3$，得 $z'+z/x=2x/3$。此时 $\widetilde P=1/x$，$\widetilde Q=2x/3$。先取 $x>0$，

$$
z=\frac1x\left(\int\frac23x\cdot x\,\mathrm dx+C\right)
=\frac29x^2+\frac Cx.
$$

当 $x<0$ 时，$\mathrm e^{\ln|x|}=-x$。括号内外各多一个负号，重新记任意常数后得到同一形式。

$z$ 是实数立方根的平方。由 $\sqrt[3]y=\pm\sqrt z$，在 $z>0$ 的区间上得到

$$
y=\pm\left(\frac29x^2+\frac Cx\right)^{3/2}.
$$

另有 $y\equiv0$。上面的除法只适用于非零分支，不能据此判断经过零点的解怎样拼接。

#### 教材第 225 页习题 6-4 第 8 题（2）｜两个系数都要变号

求 $y'-y\tan x+y^2\cos x=0$ 的通解。原式要求 $\cos x\ne0$。移项得 $y'-y\tan x=-y^2\cos x$，先记下零解。对非零分支，

$$
n=2,\quad z=1/y,\quad
\widetilde P=\tan x,\quad\widetilde Q=\cos x
\quad\Longrightarrow\quad z'+z\tan x=\cos x.
$$

取 $\int\tan x\,\mathrm dx=-\ln|\cos x|$。当 $\cos x>0$ 时，

$$
z=\cos x\left(\int\frac{\cos x}{\cos x}\,\mathrm dx+C\right)=(x+C)\cos x.
$$

当 $\cos x<0$ 时，算得 $z=(-\cos x)(-x+C)$，把 $-C$ 重新记作 $C$ 即可。故 $y=1/[(x+C)\cos x]$，其中 $x+C\ne0$，另有 $y\equiv0$。

#### 教材第 225 页习题 6-4 第 8 题（6）｜看到 $y^3$，为什么幂次却是 2？

求 $\displaystyle\frac{\mathrm dy}{\mathrm dx}=\frac1{xy+x^2y^3}$ 的通解。

分母是两项之和，不能把它的倒数拆开。原式有意义时 $xy(1+xy^2)\ne0$，且 $y'\ne0$，可以局部改求 $x(y)$。

$$
\frac{\mathrm dx}{\mathrm dy}=yx+y^3x^2
\quad\Longrightarrow\quad
\frac{\mathrm dx}{\mathrm dy}-yx=y^3x^2.
$$

**现在未知函数是 $x$。** $y^3$ 是已知系数，幂次由 $x^2$ 决定。令 $z=1/x$，除以 $x^2$ 并变号，

$$
\frac{\mathrm dz}{\mathrm dy}+yz=-y^3,\qquad
\widetilde P(y)=y,\quad \widetilde Q(y)=-y^3.
$$

这次对 $y$ 积分。由公式法和分部积分，

$$
\begin{aligned}
z&=\mathrm e^{-y^2/2}\left(-\int y^3\mathrm e^{y^2/2}\,\mathrm dy+C\right),\\
-\int y^3\mathrm e^{y^2/2}\,\mathrm dy
&=-\int y^2\,\mathrm d(\mathrm e^{y^2/2})\\
&=-y^2\mathrm e^{y^2/2}+2\int y\mathrm e^{y^2/2}\,\mathrm dy\\
&=(2-y^2)\mathrm e^{y^2/2}.
\end{aligned}
$$

因此 $\boxed{1/x=2-y^2+C\mathrm e^{-y^2/2}}$。保留隐式关系即可。交换变量后出现的 $x\equiv0$ 会使原式分母为零，须舍去。

#### 对照教材第 224 页例 5｜交换自变量就一定能用伯努利代换吗？

对 $(1+x^2y^2)y+(1+xy)^2xy'=0$，在可以局部反解的非零分支上，展开 $(1+xy)^2=1+x^2y^2+2xy$。

$$
\frac{\mathrm dx}{\mathrm dy}
=-\frac xy\frac{(1+xy)^2}{1+x^2y^2}
=-\frac xy-\frac{2x^2}{1+x^2y^2}.
$$

移项后右端也有 $x^2$，但它的系数 $-2/(1+x^2y^2)$ 还含未知函数 $x$，不能写成 $Q(y)x^n$。这道题的另一种代换见下面的补充练习。

#### 教材第 219 页习题 6-3 第 2 题（2）｜两种代换在哪里会合？

求 $y'=x/y+y/x$ 满足 $y(1)=2$ 的特解。原式要求 $x,y$ 都非零。

- **换比值。** 令 $u=y/x$，则 $xu'=1/u$，分离变量得 $u^2=2\ln x+C$。由 $u(1)=2$ 得 $u^2=4+2\ln x$。
- **换幂。** 整理为 $y'-y/x=xy^{-1}$，故 $n=-1$。令 $z=y^2$，则 $z'=2yy'$，得到 $z'-2z/x=2x$。

在初始点所在的正半轴上，$\widetilde P=-2/x$，$\widetilde Q=2x$，于是

$$
z=x^2\left(\int 2x\cdot\frac1{x^2}\,\mathrm dx+C\right)=x^2(2\ln x+C).
$$

由 $z(1)=4$ 得 $C=4$。现在 $z/x^2=(y/x)^2=u^2$，两条路线给出同一个平方。再用 $y(1)=2$ 选正支，

$$
\boxed{y=x\sqrt{4+2\ln x}},\qquad x>\mathrm e^{-2}.
$$

#### 补充练习｜教材第 224 页例 5，换掉反复出现的乘积

再看 $(1+x^2y^2)y+(1+xy)^2xy'=0$。令 $u=xy$，有 $xy'=u'-y$，而 $x^2y^2=u^2$。原式乘以 $x$ 后，

$$
(1+u^2)u+(1+u)^2(xu'-u)=0
\quad\Longrightarrow\quad x(1+u)^2u'=2u^2.
$$

$u=0$ 对应零解，$u=-1$ 不能满足方程。对 $x\ne0$ 且 $u\ne0,-1$ 的分支，分离变量并积分，

$$
\begin{aligned}
\frac12\left(1+\frac2u+\frac1{u^2}\right)\mathrm du&=\frac{\mathrm dx}{x},\\
\frac12\left(u-\frac1u\right)+\ln|u|&=\ln|x|+C_1.
\end{aligned}
$$

代回 $u=xy$，利用 $\ln|xy|-\ln|x|=\ln|y|$，将符号并入非零常数，得

$$
y\exp\left[\frac12\left(xy-\frac1{xy}\right)\right]=C,\qquad C\ne0,\quad xy\ne0,-1.
$$

另有 $y\equiv0$。

### 三类可降阶方程怎样识别？

把高阶微分方程化为较低阶的方程，称为**降阶**。先看最高阶导数能否直接积分。若还需要求斜率 $p=y'$，再看原方程少了哪个变量。

#### 第一类｜已知最高阶导数，连续积分

当 $y^{(n)}=f(x)$ 的右端是已知的连续函数时，直接对 $x$ 积分。每次积分都让导数降低一阶，同时多一个任意常数。前一步得到的常数也要参与下一次积分。

#### 第二类｜不显含 $y$，令 $y'=p(x)$

1. **识别。** 方程 $y''=f(x,y')$ 的右端含有斜率 $y'$，没有直接出现函数值 $y$。仍用横坐标 $x$ 作自变量，把斜率记作 $p(x)$。

2. **代换与降阶。** 由 $y'(x)=p(x)$，两边对 $x$ 求导就得到 $y''=\mathrm dp/\mathrm dx$。把两式代回原方程。

   $$
   \begin{cases}
   y'=p(x),\\[4pt]
   y''=\dfrac{\mathrm dp}{\mathrm dx}
   \end{cases}
   \quad\Longrightarrow\quad
   \boxed{\dfrac{\mathrm dp}{\mathrm dx}=f(x,p)}.
   $$

   方程中只剩下 $x$、$p$ 和 $\mathrm dp/\mathrm dx$。先判断这个一阶方程属于哪一类，再选用分离变量法、公式法或伯努利代换等求解。若给定 $y'(x_0)=v_0$，就用 $p(x_0)=v_0$ 确定斜率函数中的常数。

3. **还原。** 已经知道斜率怎样随 $x$ 变化，直接对 $x$ 积分。若给定 $y(x_0)=y_0$，在这一步用它确定 $C_2$。

   $$
   y'=p(x)\quad\Longrightarrow\quad y=\int p(x)\,\mathrm dx+C_2.
   $$

#### 第三类概览｜不显含 $x$，令 $y'=p(y)$

1. **识别与代换。** 原方程为 $y''=f(y,y')$。如果仍令 $y'=p(x)$，就会得到 $p'(x)=f(y,p)$，右端还留着未知的 $y(x)$。

   原方程没有直接出现 $x$，于是改用 $y$ 作自变量，令

   $$
   y'=p(y).
   $$

   在 $y'\ne0$ 的区间上，$y$ 严格单调。给定这一段上的纵坐标 $y$，就能找到唯一对应的横坐标 $x$，从而确定该点的斜率。

2. **表示二阶导数。** 右端已经可以写成 $f(y,p)$，只剩下左端的 $y''$ 需要处理。把代换写全就是 $y'(x)=p(y(x))$。两边仍对 $x$ 求导，这次要用链式法则。

   $$
   \begin{aligned}
   y''&=\frac{\mathrm d}{\mathrm dx}p(y(x))\\
      &=\frac{\mathrm dp}{\mathrm dy}\frac{\mathrm dy}{\mathrm dx}\\
      &=p\frac{\mathrm dp}{\mathrm dy}.
   \end{aligned}
   $$

   最后一行多出的因子 $p$，来自内层函数的导数 $\mathrm dy/\mathrm dx=p(y)$。

3. **完成降阶。** 把一阶、二阶导数的表达式一起代回原方程。

   $$
   \begin{cases}
   y'=p(y),\\[4pt]
   y''=p\dfrac{\mathrm dp}{\mathrm dy}
   \end{cases}
   \quad\Longrightarrow\quad
   \boxed{p\dfrac{\mathrm dp}{\mathrm dy}=f(y,p)}.
   $$

   现在自变量是 $y$，未知函数是 $p(y)$，最高阶导数是 $\mathrm dp/\mathrm dy$。这样就得到一个一阶方程。

4. **求解与还原。** 若初始点在这一段上，已知 $y(x_0)=y_0$、$y'(x_0)=v_0$，先把斜率初值换过来。

   $$
   p\bigl(y(x_0)\bigr)=y'(x_0)
   \quad\Longrightarrow\quad p(y_0)=v_0.
   $$

   解出 $p(y)$ 后，代回 $y'=p(y)$。右端仍含 $y$，需要分离变量才能求出 $y(x)$。

   $$
   \frac{\mathrm dy}{p(y)}=\mathrm dx
   \quad\Longrightarrow\quad
   \int\frac{\mathrm dy}{p(y)}=x+C_2.
   $$

   再用 $y(x_0)=y_0$ 确定 $C_2$。除以 $p$ 前要单独检查常值解。若曲线上有斜率为零的点，须回到原方程核验。

#### 比较｜用哪个坐标查斜率？

| 原方程 | 降阶后的方程 | 斜率初值 | 怎样还原 $y$ |
| --- | --- | --- | --- |
| $y''=f(x,y')$ | $\dfrac{\mathrm dp}{\mathrm dx}=f(x,p)$ | $p(x_0)=v_0$ | 直接对 $x$ 积分 |
| $y''=f(y,y')$ | $p\dfrac{\mathrm dp}{\mathrm dy}=f(y,p)$ | $p(y_0)=v_0$ | 由 $y'=p(y)$ 分离变量 |

若右端只含 $y'$，两种代换都能用。通常保留 $x$ 作自变量更方便，求出 $p(x)$ 后直接积分即可。

### 前两类降阶方程的例题

#### 第一类｜教材第 226 页例 1，四个常数从哪里来？

求 $y^{(4)}=\sin x+x$ 的通解。每积分一次就多一个常数，前面出现的常数也参与下一次积分。

$$
\begin{aligned}
y'''&=-\cos x+\frac{x^2}{2!}+C_1,\\
y''&=-\sin x+\frac{x^3}{3!}+C_1x+C_2,\\
y'&=\cos x+\frac{x^4}{4!}+C_1\frac{x^2}{2!}+C_2x+C_3,\\
y&=\sin x+\frac{x^5}{5!}+C_1\frac{x^3}{3!}+C_2\frac{x^2}{2!}+C_3x+C_4.
\end{aligned}
$$

把 $C_1/3!$ 和 $C_2/2!$ 分别重新记成任意常数，得 $y=\sin x+x^5/5!+Ax^3+Bx^2+Cx+D$。任意三次及以下多项式的四阶导数都是零，而 $x^5$ 的系数必须是 $1/5!$，求四次导数后才会得到 $x$。

#### 第二类｜II-2 真题，2021 年计算题 6、2024 年计算题 5（各 8 分）

求初值问题 $y''=(y')^2$，$y(0)=0$，$y'(0)=-1$ 的解。

**没有出现 $y$。** 令 $p(x)=y'(x)$，得 $p'=p^2$，$p(0)=-1$。零解不符合斜率初值，在 $0$ 附近可以分离变量。

$$
\frac{\mathrm dp}{p^2}=\mathrm dx
\quad\Longrightarrow\quad
-\frac1p=x+C_1
\quad\Longrightarrow\quad
p=-\frac1{1+x}.
$$

还原 $y'=p(x)$，积分得 $y=-\ln(1+x)+C_2$。由 $y(0)=0$ 得

$$
\boxed{y=-\ln(1+x)},\qquad x>-1.
$$

检查 $y''=1/(1+x)^2=(y')^2$。两个初值分别确定了两次积分中的常数。

#### II-2 真题，2019 年计算题 6（9 分）｜降阶后用一阶线性方程的公式

求 $y''=y'+x$ 的通解。教材第 231 页习题 6-5 第 1 题（7）也是这道题。

仍令 $p(x)=y'$，这次得到 $p'-p=x$。读出 $P(x)=-1$，$Q(x)=x$，用公式法与分部积分，

$$
\begin{aligned}
p&=\mathrm e^x\left(\int x\mathrm e^{-x}\,\mathrm dx+C_1\right),\\
\int x\mathrm e^{-x}\,\mathrm dx
&=-x\mathrm e^{-x}+\int\mathrm e^{-x}\,\mathrm dx
=-(x+1)\mathrm e^{-x},\\
p&=C_1\mathrm e^x-x-1.
\end{aligned}
$$

这里取了一个原函数，任意常数已经单列。再积分一次得到

$$
\boxed{y=C_1\mathrm e^x-\frac{x^2}{2}-x+C_2}.
$$

#### II-1 真题，2025 年计算题 5（10 分）｜同一种降阶，系数随 $x$ 变化

求 $xy''-y'+x^2=0$ 的通解，其中 $x>0$。令 $p(x)=y'$，

$$
xp'-p=-x^2
\quad\Longrightarrow\quad p'-\frac1x p=-x.
$$

$P=-1/x$，$Q=-x$，取 $\int P(x)\,\mathrm dx=-\ln x$，得

$$
p=x\left(\int(-x)\cdot\frac1x\,\mathrm dx+C\right)=-x^2+Cx.
$$

也可以从 $xp'-p=-x^2$ 直接认出 $(p/x)'=-1$。对 $p$ 再积分，把 $C/2$ 重新记作 $C_1$，得到

$$
\boxed{y=-\frac{x^3}{3}+C_1x^2+C_2},\qquad x>0.
$$

### 降阶和线性化各改变了什么？

| 原来的题目 | 换元后 | 还要做什么 |
| --- | --- | --- |
| 教材第 224 页例 4 | 令 $z=y^{2/3}$，在非零分支上得到一阶线性方程 | 求出 $z$，按原式的符号条件还原 |
| 2021、2024 年真题 | $p'=p^2$ | 分离变量，再积分一次 |
| 2019 年真题 | $p'-p=x$ | 先解一阶线性方程 |
| 2025 年计算题 5 | $p'-p/x=-x$ | 可认出 $(p/x)'=-1$ |

**降阶看最高阶导数，线性化看未知函数和它的导数怎样参与运算。** 降阶后还要重新判断一次方程类型。下一次课从第三类初值题开始，练习怎样用纵坐标表示斜率。

### 补充练习

#### 教材第 227 页例 3｜先用哪个初值？

求 $(1+x^2)y''=2xy'$ 满足 $y(0)=1$、$y'(0)=3$ 的特解。

令 $p(x)=y'$，则 $(1+x^2)p'=2xp$ 且 $p(0)=3$。在 $0$ 附近 $p>0$，

$$
\frac{\mathrm dp}{p}=\frac{2x}{1+x^2}\,\mathrm dx
\quad\Longrightarrow\quad p=C_1(1+x^2).
$$

由 $p(0)=3$ 得 $C_1=3$。积分后由 $y(0)=1$ 得 $y=x^3+3x+1$。

#### 教材第 231 页习题 6-5 第 6 题｜有界性怎样确定积分常数？

求 $xy''+y'=0$ 满足 $y(1)=ay'(1)$ 且当 $x\to0$ 时 $y(x)$ 有界的解，$a$ 为常数。

取 $x>0$，令 $p=y'$。比较两题的左端。2025 年真题中的 $xp'-p$ 除以 $x^2$ 能凑出 $(p/x)'$，这里的 $xp'+p$ 可以直接写成 $(xp)'$。

$$
(xp)'=0
\quad\Longrightarrow\quad p=\frac{C_1}{x}
\quad\Longrightarrow\quad y=C_1\ln x+C_2.
$$

第一条条件给出 $C_2=aC_1$。当 $x\to0^+$ 时 $\ln x\to-\infty$，要使 $y$ 有界，只能取 $C_1=0$，从而 $C_2=0$，得到 $y\equiv0$。

## 第四次课：从斜率找回解曲线，从几个解写出全部解

### 第三类降阶，初始斜率写给谁？

已知 $y(x_0)=y_0,\ y'(x_0)=v_0$。当方程中含有 $y$ 和 $y'$ 而没有显式出现 $x$ 时，在 $y'\ne0$ 的区间上，沿同一条解曲线用纵坐标查斜率。

$$
y'(x)=p(y(x))
\quad\Longrightarrow\quad
\begin{cases}
y''=p\,\dfrac{\mathrm dp}{\mathrm dy},\\
p(y_0)=v_0.
\end{cases}
$$

第一次积分求 $p(y)$，在高度 $y_0$ 处用斜率 $v_0$。第二次解 $y'=p(y)$，让曲线经过 $(x_0,y_0)$。两次都用到了 $y_0$。

#### 第三类｜教材第 231 页习题 6-5 第 2 题（4），初值写成 $p(-2)$ 还是 $p(1)$？

求 $2y''=3y^2$ 满足 $y(-2)=1$、$y'(-2)=-1$ 的特解。

**没有直接出现 $x$。** 令 $y'=p(y)$。在 $x=-2$ 处，纵坐标是 $1$，斜率为 $-1$，所以 $p(y(-2))=p(1)=-1$。

$$
2p\frac{\mathrm dp}{\mathrm dy}=3y^2
\quad\Longrightarrow\quad p^2=y^3+C_1.
$$

代入 $p(1)=-1$ 得 $C_1=0$。初始斜率为负，取 $p=-y^{3/2}$。换回 $y'$ 后再分离变量，

$$
y^{-3/2}\,\mathrm dy=-\mathrm dx
\quad\Longrightarrow\quad -\frac2{\sqrt y}=-x+C_2.
$$

由 $y(-2)=1$ 得 $C_2=-4$。因此 $2/\sqrt y=x+4$，即

$$
\boxed{y=\frac4{(x+4)^2}},\qquad x>-4.
$$

### 教材第 231 页习题 6-5｜先写三道题的第一步

判断下列各题能用哪一种降阶方法。先只写第一步，再对照表格核验。

$$
\begin{aligned}
\text{甲}\quad &2(y')^2=(y-1)y'',\\
\text{乙}\quad &y''+2y'+4(y')^3=0,\\
\text{丙}\quad &y''=x+\sin x.
\end{aligned}
$$

| 题目 | 判断依据 | 第一步 |
| --- | --- | --- |
| 甲，第 2 题（5） | 不显含 $x$，用 $y'=p(y)$ | $(y-1)p\,\mathrm dp/\mathrm dy=2p^2$ |
| 乙，第 1 题（12） | 不显含 $y$，用 $y'=p(x)$ | $p'+2p=-4p^3$ |
| 丙，第 2 题（1） | 右端只含 $x$ | $y'=x^2/2-\cos x+C_1$ |

#### 甲｜习题 6-5 第 2 题（5），补上 $y(1)=2,\ y'(1)=-1$

这里 $p(2)=-1$。起点附近 $y>1,\ p<0$，可以分离变量。

$$
\begin{aligned}
\frac{\mathrm dp}p&=\frac{2\,\mathrm dy}{y-1},\\
\ln|p|&=2\ln(y-1)+C,\\
p&=C_1(y-1)^2.
\end{aligned}
$$

先代 $p(2)=-1$，得 $C_1=-1$。还原 $y'=-(y-1)^2$，第二次积分得

$$
-\frac1{y-1}=-x+C_2.
$$

再代 $y(1)=2$，得 $C_2=0$。所以 $\boxed{y=1+1/x}$，取包含初始点的区间 $x>0$。斜率为 $-1/x^2$，在 $x=1$ 处正好是 $-1$。

#### II-2 真题，2023 年计算题 6（9 分）｜同一个方程换了初值

求 $(1-y)y''=-2(y')^2$ 满足 $y(0)=y'(0)=2$ 的特解。

若令 $p=p(x)$，会得到 $(1-y)p'=-2p^2$，式中仍有未知函数 $y$。原式不显含 $x$，改令 $y'=p(y)$，初值变为 $p(2)=2$。

**先求斜率与纵坐标的关系。** 初始点附近 $y>1$、$p>0$，所以

$$
\begin{aligned}
(y-1)p\frac{\mathrm dp}{\mathrm dy}&=2p^2,\\
\frac{\mathrm dp}{p}&=2\frac{\mathrm dy}{y-1},\\
p&=C_1(y-1)^2.
\end{aligned}
$$

由 $p(2)=2$ 得 $C_1=2$。**再求纵坐标与横坐标的关系。** 换回 $y'=2(y-1)^2$，分离变量，

$$
\frac{\mathrm dy}{(y-1)^2}=2\,\mathrm dx
\quad\Longrightarrow\quad -\frac1{y-1}=2x+C_2.
$$

由 $y(0)=2$ 得 $C_2=-1$，故

$$
\boxed{y=1+\frac1{1-2x}},\qquad x<\frac12.
$$

代回有 $(1-y)y''=-8/(1-2x)^4=-2(y')^2$。**比较甲和真题。** 同一条公式 $p=C_1(y-1)^2$ 可以沿用。起点高度都是 $2$，斜率从 $-1$ 换成 $2$，改变了 $C_1$。若只把甲的起点改成 $(0,2)$，仍给斜率 $-1$，则 $C_1$ 不变，只有 $C_2$ 变成 $-1$。

#### 另一个比较｜2021、2024 年的初值题为什么用横坐标查斜率？

| 原方程 | 用哪个坐标查斜率 | 二阶导数 | 斜率初值 |
| --- | --- | --- | --- |
| $y''=(y')^2$ | 横坐标 $x$ | $p'(x)$ | $p(0)=-1$ |
| $(1-y)y''=-2(y')^2$ | 纵坐标 $y$ | $p\,\mathrm dp/\mathrm dy$ | $p(2)=2$ |

两题都给了 $x=0$ 时的斜率。**选择用哪个坐标查斜率，同时决定了求导时是否要多乘一个 $p$，以及初值写在哪个点。**

### 乙题降阶后有两条路

#### 教材第 231 页习题 6-5 第 1 题（12）｜先降阶，再用伯努利代换

求 $y''+2y'+4(y')^3=0$ 的通解。

| 代换 | 得到的方程 | 发生的变化 |
| --- | --- | --- |
| 令 $p=y'$ | $p'+2p=-4p^3$ | 二阶降为一阶，三次幂仍在 |
| 对 $p\ne0$ 令 $z=p^{-2}$ | $z'-4z=8$ | 仍是一阶，变为线性方程 |

$p=0$ 对应全部常值解 $y\equiv C$。在 $p\ne0$ 时，第二步来自 $z'=-2p^{-3}p'$。对换元后的一阶线性方程使用公式法。$\widetilde P=-4$，$\widetilde Q=8$，

$$
z=\mathrm e^{4x}\left(\int 8\mathrm e^{-4x}\,\mathrm dx+C_1\right)
=C_1\mathrm e^{4x}-2.
$$

因为 $z=1/p^2>0$，须有 $C_1>0$ 且 $C_1\mathrm e^{4x}>2$。依次还原，

$$
y'=p=\pm\frac1{\sqrt{C_1\mathrm e^{4x}-2}}
=\pm\frac{\mathrm e^{-2x}}{\sqrt{C_1-2\mathrm e^{-4x}}}.
$$

令 $t=\mathrm e^{-2x}$，则 $\mathrm dt=-2\mathrm e^{-2x}\,\mathrm dx$，所以

$$
y=\mp\frac12\int\frac{\mathrm dt}{\sqrt{C_1-2t^2}}
=C_2\mp\frac1{2\sqrt2}\arcsin\left(\sqrt{\frac2{C_1}}\mathrm e^{-2x}\right).
$$

#### 直接分离变量，为什么也会得到斜率的负二次幂？

对 $p\ne0$，由 $p'=-2p(1+2p^2)$ 得

$$
\begin{aligned}
\frac{\mathrm dp}{p(1+2p^2)}
&=\left(\frac1p-\frac{2p}{1+2p^2}\right)\mathrm dp=-2\,\mathrm dx,\\
\ln|p|-\frac12\ln(1+2p^2)&=-2x+C.
\end{aligned}
$$

两边乘 $-2$，合并对数，$\ln[(1+2p^2)/p^2]=4x+K$，所以 $p^{-2}=\mathrm e^K\mathrm e^{4x}-2$。这与取 $z=p^{-2}$ 得到的结果一致。一次换元降低了阶数，再换一次把斜率方程化成线性方程。

### 补充练习｜还原函数时容易丢掉什么

#### 教材第 229—230 页例 5｜斜率为零的点是否也在解曲线上？

求 $\displaystyle y''=\frac{1+(y')^2}{2y}$ 的通解。原式要求 $y\ne0$，常值函数不能满足方程。在 $y'\ne0$ 的区间令 $y'=p(y)$，

$$
p\frac{\mathrm dp}{\mathrm dy}=\frac{1+p^2}{2y}
\quad\Longrightarrow\quad
\ln(1+p^2)=\ln|y|+C.
$$

把 $y$ 的符号并入常数，得 $1+p^2=C_1y$，$C_1\ne0$。还原后分别在两支上计算，

$$
y'=\pm\sqrt{C_1y-1}
\quad\Longrightarrow\quad
\frac{2}{C_1}\sqrt{C_1y-1}=\pm(x-C_2).
$$

平方后得到 $y=1/C_1+C_1(x-C_2)^2/4$。这时 $y''=C_1/2$，且 $1+(y')^2=C_1y$，所以在 $x=C_2$ 处虽然 $y'=0$，原方程仍然成立。

#### 教材第 231 页习题 6-5 第 1 题（2）、（3）｜两道正切积分

**（2）求 $y''=1+(y')^2$ 的通解。** 令 $p(x)=y'$，则 $\mathrm dp/(1+p^2)=\mathrm dx$，所以 $p=\tan(x+C_1)$。再积分得 $y=-\ln|\cos(x+C_1)|+C_2$，取余弦不为零的区间。

**（3）求 $(1+x^2)y''+1+(y')^2=0$ 的通解。** 同样令 $p=y'$，这次有

$$
\arctan p=C_1-\arctan x,\qquad
p=\frac{\sin C_1-x\cos C_1}{\cos C_1+x\sin C_1}.
$$

内层 $\arctan x$ 的导数随 $x$ 变化，先用差角公式把正切化成分式。若 $\sin C_1=0$，得到 $p=-x$，即 $y=-x^2/2+C_2$。否则令 $a=\cot C_1$，

$$
p=-a+\frac{1+a^2}{x+a}
\quad\Longrightarrow\quad
y=-ax+(1+a^2)\ln|x+a|+C_2,\qquad x+a\ne0.
$$

#### 教材第 231 页习题 6-5 第 1 题（5）｜常数为零时还能沿用分部积分吗？

求 $xy''=y'(\ln y'-\ln x)$ 的通解，$x>0$、$y'>0$。先令 $p=y'$，由 $p'=(p/x)\ln(p/x)$ 再令 $u=p/x$。

$$
xu'=u(\ln u-1)
\quad\Longrightarrow\quad
\ln|\ln u-1|=\ln x+C.
$$

这一步除过 $\ln u-1$。将常值解 $u=\mathrm e$ 也补进来，得 $\ln u=1+C_1x$，即 $p=x\mathrm e^{1+C_1x}$。最后对 $x$ 积分，

$$
y=\begin{cases}
\dfrac{C_1x-1}{C_1^2}\mathrm e^{1+C_1x}+C_2,& C_1\ne0,\\[5pt]
\mathrm e x^2/2+C_2,& C_1=0.
\end{cases}
$$

第二行要从 $p=\mathrm e x$ 直接积分。第一行分部积分时除过 $C_1$，不能代零。

### 二阶线性方程怎样组成通解？

在最高阶导数系数不为零的区间上，把这个系数化为 $1$。以下设各系数和自由项连续。

$$
y''+P(x)y'+Q(x)y=f(x).
$$

- **线性**看 $y,y',y''$ 的出现方式。每一项只含它们中的一个，次数为一，系数可以随 $x$ 变化。
- **齐次**看整理后的自由项。$f\equiv0$ 是齐次，$f\not\equiv0$ 是非齐次。
- **常系数**看 $P,Q$ 是否都是常数。自由项随 $x$ 变化并不影响这个判断。

回看 2025 年 II-1 计算题 5。$xy''-y'+x^2=0$ 在 $x>0$ 时化为 $y''-y'/x=-x$。它是二阶变系数非齐次线性方程，又能利用不显含 $y$ 来降阶。把已经算过的答案拆开，

$$
y=\underbrace{C_1x^2+C_2}_{xy''-y'=0}
   +\underbrace{\left(-\frac{x^3}3\right)}_{xy''-y'=-x^2}.
$$

#### 教材第 232—233 页｜线性组合能给出解，怎样保证没有漏解？

若 $y_1,y_2$ 满足同一个齐次线性方程，$C_1,C_2$ 为常数，则 $C_1y_1+C_2y_2$ 仍是解。对线性组合求导，可以把常数提出，代入左端得到 $C_1\cdot0+C_2\cdot0=0$。

但 $x^2,2x^2$ 都满足 $xy''-y'=0$，组合后却只有 $(C_1+2C_2)x^2$，得不到另一个解 $1$。要完整写出二阶齐次线性方程的通解，需要两个**线性无关**的解。

**定义。** 若 $k_1y_1+\cdots+k_my_m\equiv0$ 只有在常数 $k_1,\ldots,k_m$ 全部为零时才成立，这组函数线性无关。若有一组不全为零的常数能使等式恒成立，它们就线性相关。

在[线性无关 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-09-differential-equations/demos/differential-equations?scene=linear-independence)中先对齐两个端点，再看中间的高度。

| 函数组合 | 能否拼出目标 | 怎样证明 |
| --- | --- | --- |
| $ax^2$ 与 $2x^2$ | 能 | $a=2$ 时处处相等 |
| $ax^2$ 与 $1$ | 不能 | $x=1$ 要求 $a=1$，此时 $x=1/2$ 处只有 $1/4$ |
| $a\cos^2x+b\sin^2x$ 与 $1$ | 能 | $a=b=1$，由三角恒等式验证 |
| $a+bx$ 与 $x^2$ | 不能 | 在 $-1,1$ 两处对齐只得 $a=1,b=0$，中点不重合 |

**教材例 1、例 2。** $1,\cos^2x,\sin^2x$ 中任意两个都不互为常数倍，三个放在一起却线性相关。$1,x,x^2$ 线性无关，因为恒为零的多项式每一项系数都为零。取样不一致可以否定某个等式，有限个位置重合一般还要回到恒等式验证。

#### 从已知的两个解写出齐次通解

1. 在同一个区间上分别代回，确认两个函数都是齐次解。
2. 排除零函数，再检验两个解是否互为常数倍。
3. 两个解线性无关时，通解为 $y_h=C_1y_1+C_2y_2$。若给出初值，再对通解求导，联立求常数。

**教材第 233 页例 3。** 已知 $\cos x,\sin x$ 是 $y''+y=0$ 的解，求通解。若 $k_1\cos x+k_2\sin x\equiv0$，代 $0,\pi/2$ 得 $k_1=k_2=0$。因此

$$
y=C_1\cos x+C_2\sin x,\qquad
y(0)=C_1,\quad y'(0)=C_2.
$$

可自由指定这两个初值。换成 $\cos x,2\cos x$，组合后的初始斜率只能为零。

**教材第 233 页例 4。** 已知 $x,\mathrm e^x$ 是 $(x-1)y''-xy'+y=0$ 的解，求通解。分别代入左端得 $-x+x=0$ 和 $(x-1-x+1)\mathrm e^x=0$。若 $k_1x+k_2\mathrm e^x\equiv0$，求两次导数得 $k_2=0$，进而 $k_1=0$。故在 $x<1$ 或 $x>1$ 上有 $y=C_1x+C_2\mathrm e^x$。在 $x=1$ 处最高阶项系数为零，不能直接套用标准形式下的初值结论。

**补充练习，教材第 238 页习题 6-6 第 3 题。** 验证 $\mathrm e^{x^2},x\mathrm e^{x^2}$ 都是 $y''-4xy'+(4x^2-2)y=0$ 的解并写出通解。令 $u=\mathrm e^{x^2}$，则 $u'=2xu$、$u''=(2+4x^2)u$，代回得零。对第二个函数 $xu$ 用乘积法则，

$$
\begin{aligned}
(xu)''-4x(xu)' +(4x^2-2)xu
&=x[u''-4xu'+(4x^2-2)u]\\
&\quad+2u'-4xu=0.
\end{aligned}
$$

两个函数的比值为 $x$，故 $y=(C_1+C_2x)\mathrm e^{x^2}$。乘上变量能否仍得到解，要单独核验。

### 为什么非齐次方程只要找一个特解？

**教材第 233—234 页定理 3。** 设 $y_p$ 是非齐次方程的一个特解，$y_h$ 是对应齐次方程的通解，则 $\boxed{y=y_h+y_p}$。

- **相加**。代入同一个左端，结果是 $0+f(x)=f(x)$，所以写出的函数都是解。
- **相减**。任意另一个解 $y$ 与 $y_p$ 相减，代入左端得到 $f(x)-f(x)=0$，所以 $y-y_p$ 一定在齐次通解中。加回 $y_p$ 就找回了 $y$。

#### 线性代数里的平面平移

在[平面平移 Demo](#/terms/2026-fall/courses/calculus-i/topics/topic-09-differential-equations/demos/differential-equations?scene=plane-translation)中，依次记录 $x=-1,0,1$ 三处的函数值，记为 $(u,v,w)$。给每条直线都加上 $x^2$，三个数就同时加上 $(1,0,1)$。

| 比较 | 齐次 | 非齐次 |
| --- | --- | --- |
| 二阶方程 | $y''=0$ | $y''=2$ |
| 通解 | $a+bx$ | $a+bx+x^2$ |
| 三个函数值 | $(a-b,a,a+b)$ | $(a-b+1,a,a+b+1)$ |
| 满足的方程 | $u-2v+w=0$ | $u-2v+w=2$ |

齐次方程中的三元数组可写成 $a(1,1,1)+b(-1,0,1)$，这两个向量构成一组基础解系。固定 $a,b$ 播放平移。平移完成后调节 $a,b$，两个点的差始终是同一个特解向量 $(1,0,1)$。这两个函数族的形式已知，所以能从三个数还原出 $a=v,\ b=(w-u)/2$。

#### 教材第 234 页例 5｜换一个特解会不会改变通解？

求 $y''+y=x^2$ 的通解。齐次部分沿用例 3。将 $x^2$ 代回左端多出 $2$，减去常数 $2$ 恰好抵消。因此

$$
(x^2-2)''+(x^2-2)=x^2,\qquad
y=C_1\cos x+C_2\sin x+x^2-2.
$$

换用特解 $x^2-2+\cos x$，只会使 $\cos x$ 的系数变成 $C_1+1$，仍能取遍实数。

#### 教材第 238 页习题 6-6 第 4 题（1）、（5）｜怎样验证通解？

**（1）** 验证 $y=C_1\mathrm e^x+C_2\mathrm e^{2x}+\mathrm e^{5x}/12$ 是 $y''-3y'+2y=\mathrm e^{5x}$ 的通解。三个函数分别代入左端，提出各自的指数因子，系数为

$$
1-3+2=0,\quad 4-6+2=0,\quad (25-15+2)/12=1.
$$

前两项给出两个齐次解，比值非常数，所以它们线性无关。第三项是一个特解，两部分相加就是通解。

**（5）** 验证 $y=(C_1\mathrm e^x+C_2\mathrm e^{-x})/x+\mathrm e^x/2$ 是 $xy''+2y'-xy=\mathrm e^x$ 的通解。在 $x\ne0$ 的区间令 $u=xy$，由 $(xy)''=xy''+2y'$ 得 $u''-u=\mathrm e^x$。前两个指数函数是线性无关的齐次解，$(x\mathrm e^x/2)''-x\mathrm e^x/2=\mathrm e^x$。于是 $u=C_1\mathrm e^x+C_2\mathrm e^{-x}+x\mathrm e^x/2$，再除以 $x$ 即得原式。

### 两个特解相加、相减、取平均，分别得到什么？

教材第 234 页定理 4 要求两个方程有**相同的线性左端**。若 $y_1,y_2$ 对应的右端为 $f_1,f_2$，常数倍相加后，$ay_1+by_2$ 对应的右端就是 $af_1+bf_2$。

若两个解来自同一个非齐次方程，$f_1=f_2=f$，相加得到 $2f$，相减得到 $0$，取平均仍得到 $f$。一般地，$ay_1+by_2$ 仍是原非齐次方程的解，当且仅当 $a+b=1$。

#### 2022 年 II-2 选择题 8（3 分）｜从三个特解反推方程

已知某二阶线性微分方程的三个特解为 $\mathrm e^{3x},\ \mathrm e^{3x}+\mathrm e^{2x},\ \mathrm e^{3x}+\mathrm e^{-x}$，选出原方程。

$$
\begin{aligned}
\mathrm A.\quad &y''-4y'+4y=\mathrm e^{3x},\\
\mathrm B.\quad &y''-y'-2y=4\mathrm e^{3x},\\
\mathrm C.\quad &y''-2y'-3y=2\mathrm e^{2x},\\
\mathrm D.\quad &y''-5y'+6y=-\mathrm e^{-x}.
\end{aligned}
$$

1. 后两个解分别减去第一个。差 $\mathrm e^{2x},\mathrm e^{-x}$ 应当都让左端为零。
2. 依次代入 A、B、C、D，约去对应的指数因子。第一组结果为 $0,0,-3,0$，第二组为 $9,0,0,12$。只有 B 两次都得到零。
3. 用第一个特解查右端。$(9-3-2)\mathrm e^{3x}=4\mathrm e^{3x}$，故选 **B**。

两个差的比值随 $x$ 改变，能组成齐次通解。加回第一个特解，得到

$$
y=C_1\mathrm e^{2x}+C_2\mathrm e^{-x}+\mathrm e^{3x}.
$$

第五次课从方程本身算出这两个齐次解，第六次课再把本题倒过来做。

## 第五次课：二阶常系数线性方程——从特征根到待定特解

### 为什么求导问题能化成一元二次方程？

教材第 239—241 页。对 $y''+py'+qy=0$，设 $p,q$ 都是实常数。指数函数每求一次导数只多出一个常数因子。代入 $y=\mathrm e^{rx}$，得到

$$
(r^2+pr+q)\mathrm e^{rx}=0
\quad\Longrightarrow\quad
\boxed{r^2+pr+q=0}.
$$

这个代数方程称为**特征方程**，它的根称为**特征根**。把第四次课 2022 年真题选项 B 的右端改成零后，特征方程为 $r^2-r-2=0$。根为 $2,-1$，正好得到当时用两个解相减找到的 $\mathrm e^{2x}$ 和 $\mathrm e^{-x}$。

#### 三种根，怎样写出两个线性无关的实解？

1. 写出特征方程，求根。首项系数化为 $1$ 后，判别式为 $\Delta=p^2-4q$。
2. 用下表写出齐次通解。二阶看最高阶导数，二重根看两个根是否相等。
3. 若给初值，先对**完整的通解**求导，再代入函数值和斜率，解出两个常数。

| 特征根 | 齐次通解 |
| --- | --- |
| $\Delta>0$，两个实根 $r_1\ne r_2$ | $C_1\mathrm e^{r_1x}+C_2\mathrm e^{r_2x}$ |
| $\Delta=0$，二重实根 $r$ | $(C_1+C_2x)\mathrm e^{rx}$ |
| $\Delta<0$，共轭复根 $\alpha\pm\beta i$，$\beta>0$ | $\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

若系数随 $x$ 变化，代入指数函数后通常不能得到一个对所有 $x$ 都成立的常数根。例如 $y''-xy'-2y=0$ 要求 $r^2-xr-2\equiv0$，比较一次项得 $r=0$，常数项却不为零。这时依然可以使用上一课关于解的结构的结论。

### 只改一个系数，三个答案有什么联系？

考虑 $y''-4y'+qy=0$。把 $y$ 写成 $u(x)\mathrm e^{2x}$，三道题可以共用一次求导。

$$
\begin{aligned}
y'&=(u'+2u)\mathrm e^{2x},\\
y''&=(u''+4u'+4u)\mathrm e^{2x},\\
y''-4y'+qy&=\mathrm e^{2x}[u''+(q-4)u].
\end{aligned}
$$

#### 教材第 240 页例 1｜$q=3$

求 $y''-4y'+3y=0$ 的通解。$(r-1)(r-3)=0$，两个指数解不成常数倍，因此

$$
\boxed{y=C_1\mathrm e^x+C_2\mathrm e^{3x}}.
$$

#### 教材第 243 页习题 6-7 第 2 题（2）｜$q=4$

求 $y''-4y'+4y=0$ 满足 $y(0)=1,\ y'(0)=1$ 的解。根 $2$ 重复两次。如果只写 $(C_1+C_2)\mathrm e^{2x}$，就必有 $y'(0)=2y(0)$，连这组初值都配不出来。

代入上面的共同计算，$u''=0$，所以 $u=C_1+C_2x$。这就是第二个解多出一个 $x$ 的原因。

$$
\begin{aligned}
y&=(C_1+C_2x)\mathrm e^{2x},\\
y'&=[C_2+2(C_1+C_2x)]\mathrm e^{2x}.
\end{aligned}
$$

$C_1=1,\ C_2+2C_1=1$，故 $\boxed{y=(1-x)\mathrm e^{2x}}$。

#### 2025 年 II-1 选择题 6（3 分）｜$q=5$

求 $y''-4y'+5y=0$ 的通解。$(r-2)^2+1=0$，根为 $2\pm i$。实部 $2$ 写进指数，虚部的绝对值 $1$ 给出角频率。选 **B**，

$$
\boxed{y=\mathrm e^{2x}(C_1\cos x+C_2\sin x)}.
$$

用共同计算也能看出原因。$q=5$ 时，$u''+u=0$，正是上次课的教材例 3。一般地，由欧拉公式

$$
\mathrm e^{(\alpha+i\beta)x}=\mathrm e^{\alpha x}(\cos\beta x+i\sin\beta x),
$$

实系数齐次方程的复数解，其实部和虚部分别满足原方程。这里的两个实函数又不成常数倍。

**追加初值（自拟）**。若 $y(0)=1,\ y'(0)=0$，则 $C_1=1$，由乘积法则 $y'(0)=2C_1+C_2=0$，得 $y=\mathrm e^{2x}(\cos x-2\sin x)$。

#### 教材第 240—241 页例 2、例 3｜检验能否独立写通解

- 例 2。求 $4y''-4y'+y=0$ 满足 $y(0)=1,\ y'(0)=3$ 的解。由 $(2r-1)^2=0$ 得 $y=(C_1+C_2x)\mathrm e^{x/2}$。代入初值得 $C_1=1,\ C_2+C_1/2=3$，所以 $y=(1+5x/2)\mathrm e^{x/2}$。
- 例 3。求 $y''+2y'+3y=0$ 的通解。由 $(r+1)^2+2=0$ 得 $-1\pm\sqrt2\,i$。因此 $y=\mathrm e^{-x}[C_1\cos(\sqrt2\,x)+C_2\sin(\sqrt2\,x)]$。与上一道真题比较，这里的振幅随 $x$ 增大而衰减。

#### 教材第 243 页习题 6-7 第 5 题（1）｜两个条件一定能确定两个常数吗？

设 $k>0$。问 $y''+k^2y=0$ 何时有满足 $y(0)=y(1)=0$ 的非零解。由通解 $y=C_1\cos kx+C_2\sin kx$，

$$
C_1=0,\qquad C_2\sin k=0.
$$

要保留非零解，须有 $C_2\ne0$，所以 $k=n\pi$，$n=1,2,\ldots$。此时任取 $C_2\ne0$ 都可以。固定 $k=\pi$，若改为 $y(0)=0,\ y(1)=1$，则无解。若改成同一点的 $y(0)=y'(0)=0$，则只有零解。判断条件时要看给的是两个端点的高度，还是同一点的高度与斜率。

### 待定系数法｜先看多项式次数，再看特征根重数

教材第 243—246 页。对

$$
y''+py'+qy=P_m(x)\mathrm e^{\lambda x}
$$

先解对应齐次方程。右端只有多项式时 $\lambda=0$，仅有非零常数乘指数函数时 $m=0$。

1. 读出 $m$。把从 $x^m$ 到常数项的系数都留出位置，记为 $R_m(x)$。
2. 将 $\lambda$ 与特征根比较。它不是根、是单根、是二重根时，分别取 $k=0,1,2$。
3. 设 $\boxed{y_p=x^k R_m(x)\mathrm e^{\lambda x}}$。代回约去指数因子，按同次幂比较系数。
4. 求一个特解，写到 $y_p$ 即可。求通解，写 $y_h+y_p$。若给初值，最后用整个通解确定常数。

#### 2020 年 II-2 计算题 6（8 分）｜为什么直接试指数得不到右端？

求 $y''-4y'+3y=\mathrm e^x$ 的通解。齐次部分刚在教材第 240 页例 1 求过。若设 $A\mathrm e^x$，代回后 $(1-4+3)A\mathrm e^x=0$，因为它已经是齐次解。$1$ 是单根，改设 $y_p=Ax\mathrm e^x$。

$$
\begin{aligned}
y_p'&=A(x+1)\mathrm e^x,\qquad y_p''=A(x+2)\mathrm e^x,\\
y_p''-4y_p'+3y_p&=A[(x+2)-4(x+1)+3x]\mathrm e^x=-2A\mathrm e^x.
\end{aligned}
$$

故 $A=-1/2$，得 $\boxed{y=C_1\mathrm e^x+C_2\mathrm e^{3x}-x\mathrm e^x/2}$。

**若追加 $y(0)=y'(0)=0$（自拟）**，特解在零点的斜率是 $-1/2$。所以 $C_1+C_2=0,\ C_1+3C_2=1/2$，解得 $C_1=-1/4,\ C_2=1/4$。

#### 教材第 243—246 页例 1、例 3｜同一个多项式，为什么次数不同？

**例 1**。求 $y''+y=2x^2-3$ 的通解。零不是特征根。设 $y_p=Ax^2+Bx+D$，代入得

$$
Ax^2+Bx+(D+2A)=2x^2-3.
$$

于是 $A=2,\ B=0,\ D=-7$，通解为 $y=C_1\cos x+C_2\sin x+2x^2-7$。常数项中的 $4$ 来自二次项求两次导数。

**例 3**。求 $y''+y'=2x^2-3$ 的一个特解。零是单根，设 $y_p=x(Ax^2+Bx+D)$。现在左端每一项都要求导，二次多项式代进去最高只剩一次，所以需要三次项。

$$
3Ax^2+(6A+2B)x+2B+D=2x^2-3.
$$

依次得 $A=2/3,\ B=-2,\ D=1$，故 $y_p=2x^3/3-2x^2+x$。

#### 三道真题对照｜乘在外面的 $x$ 从哪里来？

| 原题 | 右端 | $m$ | $k$ | 待定特解 |
| --- | --- | --- | --- | --- |
| 2022 年 II-2 计算题 5 | $x\mathrm e^{2x}$ | $1$ | $0$ | $(Ax+B)\mathrm e^{2x}$ |
| 2020 年 II-2 计算题 6 | $\mathrm e^x$ | $0$ | $1$ | $Ax\mathrm e^x$ |
| 2018 年 II-2 计算题 5 | $2\mathrm e^{-x}$ | $0$ | $2$ | $Ax^2\mathrm e^{-x}$ |

**2022 年计算题 5（8 分）**。求 $y''-y=x\mathrm e^{2x}$ 的一个特解。根为 $\pm1$。由表中设法，

$$
\begin{aligned}
y_p'&=(2Ax+A+2B)\mathrm e^{2x},\\
y_p''-y_p&=(3Ax+4A+3B)\mathrm e^{2x}.
\end{aligned}
$$

由 $3A=1,\ 4A+3B=0$ 得 $\boxed{y_p=(x/3-4/9)\mathrm e^{2x}}$。右端没有常数项，代回后却要用 $3B$ 抵消 $4A$。

**2018 年计算题 5（8 分）**。求 $y''+2y'+y=2\mathrm e^{-x}$ 的通解。$-1$ 为二重根，$\mathrm e^{-x}$ 和 $x\mathrm e^{-x}$ 都是齐次解。设 $y_p=Ax^2\mathrm e^{-x}$，

$$
y_p''+2y_p'+y_p
=A[(2-4x+x^2)+2(2x-x^2)+x^2]\mathrm e^{-x}
=2A\mathrm e^{-x}.
$$

所以 $A=1$，通解为 $\boxed{y=(C_1+C_2x+x^2)\mathrm e^{-x}}$。

### 为什么特征根的重数决定补几个因子？

令 $y_p=\mathrm e^{\lambda x}u$，求导后约去共同的指数因子，得到

$$
u''+(2\lambda+p)u'+(\lambda^2+p\lambda+q)u=P_m(x).
$$

记 $F(r)=r^2+pr+q$。从 $u$ 到 $u'$ 再到 $u''$，多项式每求一次导数就降一次幂，常数项则消失。

| 条件 | 左端最高次幂来自 | $u$ 如何选取 |
| --- | --- | --- |
| $F(\lambda)\ne0$ | $u$ | $R_m(x)$ |
| 单根，$F(\lambda)=0,\ F'(\lambda)\ne0$ | $u'$ | $xR_m(x)$ |
| 二重根，$F(\lambda)=F'(\lambda)=0$ | $u''$ | $x^2R_m(x)$ |

第一种情形有 $u$ 项，能保住原次数。单根时常数项求导后消失，二重根时常数项和一次项都消失，求一个特解可把这些项取为零。

**教材第 246 页例 4**。求 $y''-2y'+y=4x\mathrm e^x$ 的通解。$1$ 是二重根。令 $y_p=\mathrm e^xu$，$u=x^2(Ax+B)$，得到 $u''=6Ax+2B=4x$。故 $y=(C_1+C_2x+2x^3/3)\mathrm e^x$。

**教材第 247 页习题 6-8 第 2 题（4）**。求 $y''-6y'+9y=(x+1)\mathrm e^{3x}$ 的通解。$3$ 是二重根。改令 $y_p=\mathrm e^{3x}u$，同样设 $u=x^2(Ax+B)$，这次 $6Ax+2B=x+1$，解得 $y=(C_1+C_2x+x^3/6+x^2/2)\mathrm e^{3x}$。上题代回后 $B=0$，这一题的 $B$ 却不能省。

## 第六次课：三角型右端、综合计算与微分方程建模

### 右端只有余弦，特解为什么还要设正弦？

试求 $y''+y'+y=2\cos x$ 的一个特解（自拟）。把 $A\cos x$ 代入，左端只剩 $-A\sin x$。换成 $B\sin x$，左端却是 $B\cos x$。所以取 $2\sin x$ 就可以。求导会让正弦与余弦互换，开始时应当把两项一起保留。

#### 教材第 246—247 页｜怎样写出待定式？

二阶实常系数线性方程右端为

$$
\mathrm e^{\alpha x}\bigl[P(x)\cos\beta x+Q(x)\sin\beta x\bigr],\qquad\beta>0.
$$

1. 求特征根，写出齐次通解。没有指数因子时取 $\alpha=0$。
2. 取 $P,Q$ 中非零多项式的最高次数 $m$。正弦、余弦前各设一个从 $m$ 次到常数项的多项式，系数分开确定。
3. 比较 $\alpha+\beta i$ 和特征根。若是特征根，整组乘一次 $x$，即 $k=1$。否则 $k=0$。这里 $\beta>0$，对应的两个共轭根不同。
4. 设下式，代回后分别比较正弦、余弦前各次幂的系数。

$$
y_p=x^k\mathrm e^{\alpha x}
[R_m(x)\cos\beta x+S_m(x)\sin\beta x].
$$

#### 教材例 5｜哪一个系数等于零？

求 $y''-y=4\cos x$ 的通解。特征根为 $\pm1$，$i$ 不是特征根。设 $y_p=A\cos x+B\sin x$，则 $y_p''-y_p=-2A\cos x-2B\sin x$。所以 $A=-2,\ B=0$，

$$
\boxed{y=C_1\mathrm e^x+C_2\mathrm e^{-x}-2\cos x}.
$$

#### 对照练习（自拟）｜同一个右端，整组要不要乘 $x$？

| 方程 | 齐次部分的频率 | 待定特解 |
| --- | --- | --- |
| 甲，$y''+4y=2\cos x$ | $2$ | $A\cos x+B\sin x$ |
| 乙，$y''+y=2\cos x$ | $1$ | $x(A\cos x+B\sin x)$ |

甲题代回得到 $3A\cos x+3B\sin x=2\cos x$，所以 $y=C_1\cos 2x+C_2\sin 2x+\tfrac23\cos x$。

乙题中 $v=A\cos x+B\sin x$ 已满足 $v''+v=0$。乘上 $x$ 后再求导，

$$
\begin{aligned}
(xv)''+xv&=2v'+x(v''+v)\\
&=-2A\sin x+2B\cos x=2\cos x.
\end{aligned}
$$

因此 $A=0,\ B=1$，通解为 $y=C_1\cos x+C_2\sin x+x\sin x$。若再给 $y(0)=1,\ y'(0)=0$，由 $y'(x)=-C_1\sin x+C_2\cos x+\sin x+x\cos x$ 得 $C_1=1,\ C_2=0$。

**两种常数由谁确定？** $A,B$ 由方程的右端确定。改变初值，特解 $x\sin x$ 仍然可用，重新确定 $C_1,C_2$ 即可。

**教材例 6**。求 $y''+y=4\sin x$ 的通解。沿用乙的计算，只把比较系数这行改成 $-2A\sin x+2B\cos x=4\sin x$，得 $\boxed{y=C_1\cos x+C_2\sin x-2x\cos x}$。

### 教材第 247 页习题 6-8 第 2 题

#### （5）频率和指数系数要一起比较

求 $y''-2y'+5y=\mathrm e^x\sin 2x$ 的通解。特征根 $1\pm2i$ 与右端对应，所以设 $y_p=x\mathrm e^x(A\cos2x+B\sin2x)$。为减少乘积求导，先令 $y=\mathrm e^xu$，

$$
\begin{aligned}
y'&=\mathrm e^x(u'+u),\quad y''=\mathrm e^x(u''+2u'+u),\\
y''-2y'+5y&=\mathrm e^x(u''+4u).
\end{aligned}
$$

约去指数后有 $u''+4u=\sin 2x$。令 $v=A\cos2x+B\sin2x$，则 $v''+4v=0$，所以 $(xv)''+4xv=2v'=-4A\sin2x+4B\cos2x$。比较得 $A=-1/4,\ B=0$。

$$
\boxed{y=\mathrm e^x\left(C_1\cos2x+C_2\sin2x-\frac x4\cos2x\right)}.
$$

若右端改成 $\sin2x$，要比较的是 $2i$ 与 $1\pm2i$。此时只设 $A\cos2x+B\sin2x$，不乘 $x$。

#### （6）多项式要给两组都留位置

求 $y''+4y=x\cos x$ 的通解。特征根为 $\pm2i$，右端对应 $i$。设 $y_p=(Ax+B)\cos x+(Cx+D)\sin x$，则

$$
\begin{aligned}
y_p'&=(Cx+D+A)\cos x+(C-Ax-B)\sin x,\\
y_p''+4y_p&=(3Ax+3B+2C)\cos x\\
&\quad +(3Cx+3D-2A)\sin x.
\end{aligned}
$$

先比较一次项得 $A=1/3,\ C=0$，再比较常数项得 $B=0,\ D=2/9$。所以

$$
\boxed{y=C_1\cos2x+C_2\sin2x+\frac x3\cos x+\frac29\sin x}.
$$

#### （8）右端含平方，先降幂

求 $y''-y=\sin^2x$ 的通解。右端化为 $(1-\cos2x)/2$。设 $y_p=A+B\cos2x+C\sin2x$，由 $-A-5B\cos2x-5C\sin2x=(1-\cos2x)/2$ 得

$$
y=C_1\mathrm e^x+C_2\mathrm e^{-x}-\frac12+\frac1{10}\cos2x.
$$

### 把 2022 年 II-2 选择题 8 倒过来做

这次给定 $y''-y'-2y=4\mathrm e^{3x}$，求通解。由 $(r-2)(r+1)=0$ 得两条齐次解。取 $y_p=A\mathrm e^{3x}$，由 $(9-3-2)A=4$ 得 $A=1$。因此

$$
y=\mathrm e^{3x}+C_1\mathrm e^{2x}+C_2\mathrm e^{-x}.
$$

依次取 $(C_1,C_2)=(0,0),(1,0),(0,1)$，就得到第四次课原题给的三个解。原题用相减找齐次解，这次用相加得到非齐次解。

### 建模｜从一句变化规律写出方程和条件

先写出自变量、单位和起点，再选未知函数。把“变化率”写成导数，把“与什么成正比”写成乘积。用增减方向检查符号，最后区分初始值、用来确定参数的观测值和目标值。

#### 2019 年 II-2 应用题 2（7 分）｜列车制动

列车速度为 $20\,\mathrm{m/s}$，制动时加速度恒为 $-0.4\,\mathrm{m/s^2}$。求停车时间与制动距离。

沿前进方向取正。用速度 $v$ 描述，$v'=-0.4,\ v(0)=20$，所以 $v(t)=20-0.4t$。由 $v(t_*)=0$ 得 $t_*=50\,\mathrm s$。这段时间速度非负，路程为

$$
\int_0^{50}(20-0.4t)\,\mathrm dt=[20t-0.2t^2]_0^{50}=500\,\mathrm m.
$$

也可从位置 $s$ 列式。$s''=-0.4,\ s'(0)=20,\ s(0)=0$，积分两次得 $s(t)=20t-0.2t^2$。停车时满足 $s'(t_*)=0$，行驶距离为 $s(t_*)-s(0)$。两种方法由 $v=s'$ 联系起来。制动规律只用到列车停下的时刻。

#### 2021 年 II-2 应用题 2（7 分）｜咖啡降温

室温 $20\,^\circ\mathrm C$，咖啡开始为 $100\,^\circ\mathrm C$，三分钟后为 $85\,^\circ\mathrm C$。下降速率与温差成正比，问从开始算起约多久降到 $60\,^\circ\mathrm C$？

设 $t$ 以分钟计。与室温相等时温度不再下降。温差为正时，下降速率 $k(T-20)>0$，温度的导数为负。取 $k>0$，

$$
T'=-k(T-20),\qquad T(0)=100.
$$

分离变量得 $\ln[(T-20)/80]=-kt$，所以 $T(t)=20+80\mathrm e^{-kt}$。

| 条件 | 代入后的等式 | 求谁 |
| --- | --- | --- |
| 三分钟后测得 $85$ | $\mathrm e^{-3k}=65/80=13/16$ | $k=\tfrac13\ln(16/13)$ |
| 降至 $60$ 时 | $\mathrm e^{-kt_*}=40/80=1/2$ | $t_*=3\ln2/\ln(16/13)$ |

用题给近似值 $\ln2\approx0.7,\ \ln13\approx2.59$，得到 $t_*\approx10$ 分钟。若从测得 $85$ 时算起，还需约 $7$ 分钟。

**教材第 251 页例 3**。建筑构件在 $20\,^\circ\mathrm C$ 的空气中由 $100\,^\circ\mathrm C$ 经 $600$ 秒降至 $60\,^\circ\mathrm C$，求从开始降到 $25\,^\circ\mathrm C$ 所需时间。按同一冷却规律，每隔 $600$ 秒温差减半。$80\to40\to20\to10\to5$，共 $2400$ 秒。

#### 2020 年 II-2 应用题 2（9 分）｜鱼群增长

池塘最多养鱼 $1000$ 尾。鱼的数量的变化率与现有数量及剩余容量的乘积成正比。初始 $100$ 尾，三个月后为 $250$ 尾，求放养 $t$ 个月后的数量 $y(t)$。

按题意 $y'=ky(1000-y)$，$k>0$。没有鱼或容量已满时导数都是零。初始数量在两者之间，分离变量并裂项，

$$
\begin{aligned}
\left(\frac1y+\frac1{1000-y}\right)\mathrm dy&=1000k\,\mathrm dt,\\
\ln\frac{y}{1000-y}&=1000kt+C.
\end{aligned}
$$

代入 $y(0)=100$ 得 $y/(1000-y)=\mathrm e^{1000kt}/9$，再用 $y(3)=250$ 得 $\mathrm e^{3000k}=3$。解出

$$
\boxed{y(t)=\frac{1000}{1+9\cdot3^{-t/3}}}.
$$

它满足两次观测，并且从下方趋近 $1000$。展开右端得到 $y'-1000ky=-ky^2$，也可以用伯努利代换。

#### 2023 年 II-2 应用题 2（8 分）｜跳伞与阻力

已知跳伞运动员下降时满足 $mv'=-kv+mg$，$m,k>0$。求 $v(t)$ 并说明长期趋势。先看匀速条件 $mg-kv=0$，得到平衡速度 $mg/k$。将速度和这个值的差记作 $w$，

$$
w'=-\frac km w
\quad\Longrightarrow\quad
\boxed{v(t)=\frac{mg}k+C\mathrm e^{-kt/m}}.
$$

题目没有给初速度，应保留 $C$。因为 $k/m>0$，任何固定的 $C$ 都给出同一个极限 $mg/k$。咖啡题的温差趋于零，这里的速度与平衡速度之差也趋于零。

#### 补充练习｜教材里的三种受力模型

**第 252—253 页例 5，潜艇下沉。** 质量为 $m$ 的潜艇从静止下沉，重力减浮力为常数 $F>0$，阻力与速度成正比，比例系数 $h>0$。求下沉深度 $s(t)$。向下为正，$ms''+hs'=F$，$s(0)=s'(0)=0$。先求速度，再积分，

$$
s'(t)=\frac Fh(1-\mathrm e^{-ht/m}),\qquad
s(t)=\frac Fh t+\frac{mF}{h^2}(\mathrm e^{-ht/m}-1).
$$

**第 226—227 页例 2，单位质量的质点。** 受力 $-A\omega^2\sin\omega t$，起点 $x(0)=0$、初速度 $x'(0)=A\omega$。求位置 $x(t)$。加速度等于受力，积分一次用初速度得 $x'=A\omega\cos\omega t$，再积分用起点得 $x=A\sin\omega t$。

**第 227—228 页例 4，悬链线。** 均匀柔软的绳索两端固定，只受自身重力，求平衡时的曲线。以最低点所在的铅直线为纵轴，取右侧一段绳子，弧长为 $s$。设线密度为 $\rho$，张力的水平分量为 $H$。竖直分量等于这段绳子的重力 $\rho gs$。两分量之比给出斜率。取 $a=H/(\rho g)$，由弧微分得到

$$
y'=\frac{s}{a},\qquad
y''=\frac1a\sqrt{1+(y')^2}.
$$

取最低点为 $(0,a)$，则 $p=y'$ 满足 $p(0)=0$。分离变量，

$$
\ln\left(p+\sqrt{1+p^2}\right)=\frac xa.
$$

利用 $(\sqrt{1+p^2}+p)(\sqrt{1+p^2}-p)=1$ 得 $p=(\mathrm e^{x/a}-\mathrm e^{-x/a})/2$。再积分并用 $y(0)=a$，得到 $y=\tfrac a2(\mathrm e^{x/a}+\mathrm e^{-x/a})$。这里计算绳子的质量要用弧长，不能只看它的水平投影。

## 第七次课：第六章总结复习——识别方程，选择算法，代回核验

### 一阶方程｜先自己写出第一步

求下列各题的解。有初值时求满足初值的特解，未给初值时求通解。第一遍只写判断依据和第一步。再选一题，完整算到 $y$。

$$
\begin{aligned}
\text{甲}\quad &y'+3y=8,\qquad y(0)=2,\\
\text{乙}\quad &y'=\mathrm e^{x-y},\\
\text{丙}\quad &y'=\frac xy+\frac yx,\qquad y(1)=2,\\
\text{丁}\quad &y'-\frac y{1+x}+y^2=0,\\
\text{戊}\quad &(x^2+y)\,\mathrm dx-x\,\mathrm dy=0.
\end{aligned}
$$

#### 第一步核对

| 题目 | 式子里的依据 | 第一步 |
| --- | --- | --- |
| 甲 | 一阶线性，$P=3$ | $(\mathrm e^{3x}y)'=8\mathrm e^{3x}$ |
| 乙 | 指数之差可以拆成乘积 | $\mathrm e^y\,\mathrm dy=\mathrm e^x\,\mathrm dx$ |
| 丙 | $x/y$ 与 $y/x$ 互为倒数 | $y=xu,\ u+xu'=1/u+u$ |
| 丁 | 一次项与二次幂并存 | 先查 $y=0$，再令 $z=1/y$ |
| 戊 | $xy'-y$ 是商求导的分子 | $(y/x)'=1$ |

**比较两个容易混淆的名字。** 丙的“一阶齐次”看 $y'$ 能否只用 $y/x$ 表示。甲的“一阶非齐次线性”先看线性，再看右端 $8$ 不为零。丁的右边写着零，但还含有 $y^2$，对 $y$ 非线性。

#### 甲、乙｜可以直接积分到哪一步？

**甲，2018 年 II-2 简答题 5（6 分）**。由 $\mathrm e^{3x}y=\tfrac83\mathrm e^{3x}+C$ 得 $y=\tfrac83+C\mathrm e^{-3x}$。用 $y(0)=2$ 得 $\boxed{y=\tfrac83-\tfrac23\mathrm e^{-3x}}$。也可以写成 $y'=-3(y-8/3)$，分离变量前要检查常值解 $y=8/3$，它不满足本题初值。

**乙，教材第 225 页习题 6-4 第 1 题（4），由判断延伸到求解**。$y$ 出现在指数里，对 $y$ 非线性。由 $(\mathrm e^y)'=\mathrm e^x$ 得 $\mathrm e^y=\mathrm e^x+C$，故 $\boxed{y=\ln(\mathrm e^x+C)}$，须有 $\mathrm e^x+C>0$。

#### 丙｜教材第 219 页习题 6-3 第 2 题（2），两种换元是否得到同一结果？

初值附近 $x>0,\ y>0$。

- **换比值。** 令 $u=y/x$，$u(1)=2$。由 $xu'=1/u$ 得 $u\,\mathrm du=\mathrm dx/x$，所以 $u^2=4+2\ln x$。
- **换幂。** 写成 $y'-y/x=xy^{-1}$。令 $z=y^2$，则 $z'-2z/x=2x$，$z(1)=4$。由一阶线性方程公式，$z=x^2(\int 2/x\,\mathrm dx+C)=x^2(2\ln x+4)$。

两条路在 $u^2=z/x^2$ 会合。初值选正支，原式分母含 $y$，所以 $\boxed{y=x\sqrt{4+2\ln x}}$，区间为 $x>\mathrm e^{-2}$。

#### 丁｜教材第 225 页习题 6-4 第 8 题（4），取倒数会漏掉什么？

先代回确认 $y\equiv0$ 是解。非零时令 $z=1/y$，将原式乘以 $-1/y^2$ 得

$$
z'+\frac{1}{1+x}z=1,\qquad
\widetilde P=\frac1{1+x},\quad \widetilde Q=1.
$$

乘以 $1+x$，得 $[(1+x)z]'=1+x$，于是

$$
z=\frac{1+x}2+\frac{C_1}{1+x}
\quad\Longrightarrow\quad
\boxed{y=\frac{2(1+x)}{(1+x)^2+C}},\qquad C=2C_1.
$$

避开 $x=-1$ 和分母的零点。任取有限的 $C$ 都得不到恒为零的解，须另列 $\boxed{y=0}$。

#### 戊｜2024 年 II-2 填空题 5（3 分），用了比值就一定是一阶齐次吗？

整理得 $xy'-y=x^2$。在 $x\ne0$ 的区间上，

$$
\frac{xy'-y}{x^2}=1
\quad\Longrightarrow\quad \left(\frac yx\right)'=1
\quad\Longrightarrow\quad \boxed{y=x^2+Cx}.
$$

代回 $x(2x+C)-(x^2+Cx)=x^2$，在 $x=0$ 处也成立。原方程整理为 $y'=x+y/x$ 后，还有一个单独的 $x$。能认出商的导数，不代表右端只依赖比值。

### 高阶方程｜先求谁，再用哪个初值？

$$
\begin{aligned}
\text{甲}\quad &y''=x+\sin x,\qquad y(0)=1,\quad y'(0)=-1,\\
\text{乙}\quad &xy''-y'+x^2=0,\qquad x>0,\\
\text{丙}\quad &(1-y)y''=-2(y')^2,\qquad y(0)=y'(0)=2.
\end{aligned}
$$

甲、丙求满足初值的解，乙求通解。先把每道题降一阶，再核对。

#### 甲｜教材第 231 页习题 6-5 第 2 题（1）

直接积分两次。$y'=x^2/2-\cos x+C_1$，由 $y'(0)=-1$ 得 $C_1=0$。再由 $y(0)=1$ 得 $\boxed{y=x^3/6-\sin x+1}$。

#### 乙｜2025 年 II-1 计算题 5（10 分）

缺 $y$，令 $p(x)=y'$。与刚才的填空题比较，

$$
xp'-p=-x^2
\quad\Longrightarrow\quad
(p/x)'=-1
\quad\Longrightarrow\quad
p=-x^2+Cx.
$$

这里得到的是 $y'$，还要再积分一次。故 $\boxed{y=-x^3/3+C_1x^2+C_2}$，其中 $C_1=C/2$。

#### 丙｜2023 年 II-2 计算题 6（9 分）

缺 $x$，初始斜率不为零。令 $p(y)=y'$，则 $y''=p\,\mathrm dp/\mathrm dy$，条件为 $p(2)=2$。初值附近 $p>0,\ y>1$。这次用定积分直接带入条件，

$$
\begin{aligned}
\int_2^{p(y)}\frac{\mathrm du}{u}
&=\int_2^y\frac{2\,\mathrm dv}{v-1}
&&\Longrightarrow\quad p(y)=2(y-1)^2,\\
\int_2^{y(x)}\frac{\mathrm du}{(u-1)^2}
&=\int_0^x 2\,\mathrm dt
&&\Longrightarrow\quad 1-\frac1{y-1}=2x.
\end{aligned}
$$

得 $\boxed{y=1+1/(1-2x)}$，取 $x<1/2$。验算 $y'=2(y-1)^2$，故 $y''=4(y-1)y'$，代回得 $(1-y)y''=-2(y')^2$。

#### 补充｜2021 年 II-2 计算题 6、2024 年 II-2 计算题 5（各 8 分）

求 $y''=(y')^2$ 满足 $y(0)=0,\ y'(0)=-1$ 的解。两种代换都可用。取 $p=p(x)$，由 $p'=p^2,\ p(0)=-1$ 得 $-1/p=x+1$。再由 $y(0)=0$ 得 $\boxed{y=-\ln(1+x)}$，$x>-1$。保留 $x$ 作自变量，最后直接积分即可。

### 二阶常系数线性方程｜同一个左端，换四个右端

**综合练习（自拟，丙为 2020 年 II-2 计算题 6）**。求 $y''-4y'+3y=f(x)$ 的通解。右端依次取 $0,\ \mathrm e^{2x},\ \mathrm e^x,\ \cos x$。最后给第四题追加 $y(0)=y'(0)=0$。

#### 哪些计算只做一次？

特征方程 $(r-1)(r-3)=0$，四题共用 $y_h=C_1\mathrm e^x+C_2\mathrm e^{3x}$。分别求出下表中的 $y_p$，就有 $y=y_h+y_p$。

| 题目 | 如何判断 | 待定式 | $y_p$ |
| --- | --- | --- | --- |
| 甲，$0$ | 已是齐次方程 | 无需另设 | $0$ |
| 乙，$\mathrm e^{2x}$ | $2$ 不是根 | $A\mathrm e^{2x}$ | $-\mathrm e^{2x}$ |
| 丙，$\mathrm e^x$ | $1$ 是单根 | $Ax\mathrm e^x$ | $-x\mathrm e^x/2$ |
| 丁，$\cos x$ | $i$ 不是根 | $A\cos x+B\sin x$ | $\tfrac1{10}\cos x-\tfrac15\sin x$ |

乙、丙代回后分别有 $(4-8+3)A=1$、$-2A=1$。若丙题再乘一个 $x$，右端变成 $x\mathrm e^x$，要设 $x(Ax+B)\mathrm e^x$，其中括号里的 $x$ 来自多项式，括号外的 $x$ 来自单根。

#### 丁题｜零初值为什么不等于两个常数都为零？

由于 $y_p''=-y_p$，代回左端得

$$
2y_p-4y_p'=(2A-4B)\cos x+(4A+2B)\sin x.
$$

与 $\cos x$ 比较，$2A-4B=1,\ 4A+2B=0$，解得 $A=1/10,\ B=-1/5$。特解在零点的函数值和导数都不为零。要让总和的函数值和斜率为零，必须有

$$
\begin{cases}
C_1+C_2=-1/10,\\
C_1+3C_2=1/5.
\end{cases}
$$

因此 $C_1=-1/4,\ C_2=3/20$，所求的解为

$$
\boxed{y=-\frac14\mathrm e^x+\frac3{20}\mathrm e^{3x}
+\frac1{10}\cos x-\frac15\sin x}.
$$

#### 右端相加，齐次通解写几次？

同一个方程的两个解相减，右端为零。相同的线性左端配上不同的右端，每个方程各取一个特解相加，代回就得到右端之和。于是当 $f(x)=\mathrm e^{2x}+\mathrm e^x+\cos x$ 时，通解为

$$
\begin{aligned}
y={}&C_1\mathrm e^x+C_2\mathrm e^{3x}\\
&-\mathrm e^{2x}-\frac x2\mathrm e^x+\frac1{10}\cos x-\frac15\sin x.
\end{aligned}
$$

即使分别写三份齐次通解，合并同类项后仍只有两个独立的常数。

### 综合题｜积分和微分方程，先处理哪一边？

#### 教材第 248 页习题 6-8 第 7 题｜先找出要算的函数值

设 $f'=g,\ g'=2\mathrm e^x-f$，且 $f(0)=0,\ g(0)=2$，求

$$
I=\int_0^\pi\left[\frac{g(x)}{1+x}-\frac{f(x)}{(1+x)^2}\right]\mathrm dx.
$$

**先看积分。** 用 $g=f'$，被积函数正好是 $f(x)/(1+x)$ 的导数，

$$
I=\left[\frac{f(x)}{1+x}\right]_0^\pi=\frac{f(\pi)}{1+\pi}.
$$

**再求 $f(\pi)$。** 对 $f'=g$ 求导，用第二个式子消去 $g'$，得到 $f''+f=2\mathrm e^x$，初值 $f(0)=0,\ f'(0)=2$。特征根为 $\pm i$，设 $f_p=A\mathrm e^x$ 得 $2A=2$。于是

$$
f=C_1\cos x+C_2\sin x+\mathrm e^x.
$$

由 $f(0)=0$ 得 $C_1=-1$。此时 $\sin\pi=0$，所以 $f(\pi)=1+\mathrm e^\pi$，从而 $\boxed{I=(1+\mathrm e^\pi)/(1+\pi)}$。

初始斜率 $g(0)=2$ 确定 $C_2=1$。若积分上限是 $\pi/2$，这条信息就会影响结果。

#### 教材第 248 页习题 6-8 第 5 题｜先从积分等式找方程和初值

设 $\varphi$ 连续，满足

$$
\varphi(x)=\mathrm e^x+\int_0^x t\varphi(t)\,\mathrm dt
-x\int_0^x\varphi(t)\,\mathrm dt.
$$

求 $\varphi(x)$。先代 $x=0$ 得 $\varphi(0)=1$。右端可导，所以左端也可导。注意最后一项用乘积法则，

$$
\begin{aligned}
\varphi'(x)
 &=\mathrm e^x+x\varphi(x)
   -\int_0^x\varphi(t)\,\mathrm dt-x\varphi(x)\\
 &=\mathrm e^x-\int_0^x\varphi(t)\,\mathrm dt.
\end{aligned}
$$

再代 $x=0$ 得 $\varphi'(0)=1$。再求导得 $\varphi''+\varphi=\mathrm e^x$。与上一题比较，特解减半，所以 $\varphi=C_1\cos x+C_2\sin x+\mathrm e^x/2$。两个初值给出 $C_1=C_2=1/2$，

$$
\boxed{\varphi(x)=\frac12(\mathrm e^x+\cos x+\sin x)}.
$$

**回到原式。** 记原等式左端与右端之差为 $D$，则 $D''=\varphi''+\varphi-\mathrm e^x=0$。两条初值保证 $D(0)=D'(0)=0$，所以 $D\equiv0$。每求导一次，都要留意怎样确定可能丢掉的常数。

### 全章自测｜方程名称中的每个词都看哪里？

回看 $y''-4y'+5y=0$。每次从原式出发，只改一处。

| 改动 | 不再满足的特征 | 可以做什么 |
| --- | --- | --- |
| 去掉 $y''$ | 二阶 | 用一阶线性或分离变量法 |
| 把 $-4y'$ 换成 $-4xy'$ | 常系数 | 仍可以组合齐次解，不能直接套常系数特征方程 |
| 把 $-4y'$ 换成 $-4(y')^2$ | 线性 | 不显含 $x$，在 $y'\ne0$ 的区间上试 $y'=p(y)$ |
| 右端改为 $\mathrm e^x$ | 齐次 | 齐次通解不变，另取特解 $\mathrm e^x/2$ |

最后再看 $x>0$ 时的 $y'=2y/x$。可以分离变量，可以换比值，也可以整理成 $y'-(2/x)y=0$。第三种方法乘以 $x^{-2}$，直接得到 $(x^{-2}y)'=0$，所以 $\boxed{y=Cx^2}$，包括零解。

**交卷前的三次检查。** 是否说清了使用这一步的条件？换元后是否已经还原出题目要求的函数？原方程、初值和解区间能否同时满足？若怀疑漏解，先回查除法、开方和取对数的步骤。
