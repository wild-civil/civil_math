---
title: 相平面与稳定性：不解方程看长期行为
description: 对二维自治系统，不求解也能判断解的长期行为：相平面与轨线、平衡点、雅可比线性化、迹与行列式分类（结点、鞍点、焦点、中心），以及李雅普诺夫稳定性、阻尼振子、单摆与捕食者–被捕食模型和极限环。
stages: [本科]
branches: [微分方程, 数学分析]
level: 进阶
studyTime: 5–6 小时
prerequisites: [常微分方程与数值方法, 特征值与特征向量, 拉普拉斯变换与线性系统, 向量分析：从偏导到积分定理]
next: [偏微分方程初步, 非线性动力学, 混沌与分形, 控制理论]
previousArticle: differential-equations/laplace-transforms
nextArticle: differential-equations/pde-intro
order: 71
status: ready
references:
  - title: MIT OCW 18.03 Differential Equations
    url: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/
    note: 相平面、线性化与稳定性判据的课程讲义，配合几何图像理解。
  - title: Jiří Lebl, Notes on Diffy Qs
    url: https://www.jirka.org/diffyqs/
    note: 开放教材，含二维自治系统、平衡点分类与非线性振子的章节。
  - title: LibreTexts — Differential Equations
    url: https://math.libretexts.org/Bookshelves/Differential_Equations
    note: 可查相图、稳定性与数值实验的补充材料。
recommendedReading:
  - title: MIT OCW 18.03SC Differential Equations (recitations)
    url: https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/
    note: 通过习题课把轨迹草图、线性化和稳定性判断练熟。
---

## 引子：不求解，也能知道解会去哪

很多微分方程——尤其是非线性方程——根本写不出初等解。但工程和自然问题往往不需要精确公式，只需要回答：

- 系统长时间后会停在某个平衡状态吗？
- 稍微扰动一下，会回到原状还是越跑越远？
- 会周期振荡，还是螺旋发散？

对于二维自治系统 $x'=f(x,y)$、$y'=g(x,y)$，把解 $(x(t),y(t))$ 画在平面上，就得到**相图**。相图不依赖具体求解，却能直观显示所有初值的长期命运。本文用线性代数的特征值给平衡点分类，再把这些局部信息推广到单摆、阻尼振子和生态模型。

## 读前须知：符号与基础术语

- $x,y$ 是系统的两个状态变量（例如位置与速度），$t$ 是时间；$\dot x$ 表示 $\mathrm dx/\mathrm dt$，$\dot y$ 表示 $\mathrm dy/\mathrm dt$（物理学中的“点记号”）。
- $\mathbb R^2$ 是平面上的点集；相图把 $(x(t),y(t))$ 画成平面上的曲线，称为**轨线**（trajectory）；由许多轨线组成的方向图称为**相图**（phase portrait）。
- 平衡点记作 $(x_*,y_*)$，满足 $f(x_*,y_*)=g(x_*,y_*)=0$；$f_x,f_y,g_x,g_y$ 是偏导数，雅可比矩阵 $J=\begin{bmatrix}f_x&f_y\\g_x&g_y\end{bmatrix}$ 在平衡点处取值。
- 迹 $\tau=\operatorname{tr}J$，行列式 $\Delta=\det J$；$J$ 的特征值为 $\lambda_1,\lambda_2$；$\operatorname{Re}\lambda$ 表示实部，$\operatorname{Im}\lambda$ 表示虚部。
- 术语：自治系统（autonomous system）、线性化（linearization）、鞍点（saddle）、结点（node）、焦点/螺旋（focus/spiral）、中心（center）、李雅普诺夫稳定（Lyapunov stable）、渐近稳定（asymptotically stable）、极限环（limit cycle）、分岔（bifurcation）。

## 相平面、轨线与平衡点

考虑自治系统

$$\dot x=f(x,y),\qquad \dot y=g(x,y),$$

其中右端不显含 $t$。以 $(x,y)$ 为坐标，每个点处画一个速度向量 $(f(x,y),g(x,y))$，就得到**方向场**；沿着方向场积分得到的曲线称为**轨线**。

满足 $f(x_*,y_*)=g(x_*,y_*)=0$ 的点称为**平衡点**（奇点）：放在那里不动，系统永远停在那里。相图分析的核心任务，就是判断每个平衡点附近的轨线是汇聚、发散、绕圈还是先靠近再离开。

工具中心里的[方向场与积分曲线](/tools/ode-direction-field/)展示的是标量一阶方程的方向场；对二维系统，可以把 $x,y$ 看成平面坐标，在纸上或数值软件中画方向场与轨线，思想是一样的。

## 线性化：在平衡点附近“用切线替代”

设 $(x_*,y_*)$ 是平衡点。把右端在这一点做一阶泰勒展开：

$$\begin{bmatrix}\dot x\\\dot y\end{bmatrix}\approx J\begin{bmatrix}x-x_*\\y-y_*\end{bmatrix},\qquad J=\begin{bmatrix}f_x&f_y\\g_x&g_y\end{bmatrix}\Bigg\rvert_{(x_*,y_*)}.$$

$J$ 称为**雅可比矩阵**。对 $2\times2$ 矩阵，特征值 $\lambda_1,\lambda_2$ 完全决定线性系统的行为。它们的特征方程是

$$\lambda^2-\tau\lambda+\Delta=0,\qquad \tau=\operatorname{tr}J,\ \Delta=\det J,$$

所以

$$\lambda_{1,2}=\frac{\tau\pm\sqrt{\tau^2-4\Delta}}{2},\qquad \lambda_1+\lambda_2=\tau,\quad \lambda_1\lambda_2=\Delta.$$

判别式 $\tau^2-4\Delta$ 的符号决定特征值是实根还是共轭复根，$\tau$ 的符号决定实部之和的正负，$\Delta$ 的符号决定两根是否异号——下面这张表就是这三句话的展开：

| 条件 | 特征值 | 平衡点类型 | 稳定性 |
| --- | --- | --- | --- |
| $\Delta<0$ | 一正一负实根 | 鞍点 | 不稳定 |
| $\Delta>0,\ \tau^2-4\Delta\ge0,\ \tau<0$ | 两个负实根 | 稳定结点 | 渐近稳定 |
| $\Delta>0,\ \tau^2-4\Delta\ge0,\ \tau>0$ | 两个正实根 | 不稳定结点 | 不稳定 |
| $\Delta>0,\ \tau^2-4\Delta<0,\ \tau<0$ | 共轭复根，实部为负 | 稳定焦点（螺旋） | 渐近稳定 |
| $\Delta>0,\ \tau^2-4\Delta<0,\ \tau>0$ | 共轭复根，实部为正 | 不稳定焦点 | 不稳定 |
| $\Delta>0,\ \tau=0$ | 纯虚根 | 中心 | 李雅普诺夫稳定，非渐近稳定 |
| $\Delta=0$ | 至少一个零特征值 | 退化情形 | 需具体分析 |

对非线性系统，线性化给出的是**局部**结论：

- 若 $J$ 的所有特征值实部都小于 $0$，平衡点局部渐近稳定；
- 若存在特征值实部大于 $0$，平衡点不稳定；
- 若最大实部等于 $0$（例如中心），线性化无法下结论，必须看高阶项。

## 例子一：阻尼振子

弹簧质量系统在阻尼下满足

$$x''+2\zeta\omega x'+\omega^2x=0.$$

令 $y=x'$，化为一阶系统

$$\dot x=y,\qquad \dot y=-\omega^2x-2\zeta\omega y.$$

平衡点只有 $(0,0)$，雅可比

$$J=\begin{bmatrix}0&1\\-\omega^2&-2\zeta\omega\end{bmatrix},\qquad \tau=-2\zeta\omega,\quad \Delta=\omega^2.$$

- $0<\zeta<1$（欠阻尼）：特征值 $-\zeta\omega\pm\mathrm i\omega\sqrt{1-\zeta^2}$，实部为负的共轭复根 → 稳定焦点，轨迹螺旋进入原点；
- $\zeta>1$（过阻尼）：两个不同的负实根 → 稳定结点，轨迹不振荡地趋于原点；
- $\zeta=0$（无阻尼）：纯虚根 $\pm\mathrm i\omega$ → 中心，轨迹是椭圆，能量守恒；
- $\zeta<0$：特征值实部为正 → 不稳定焦点，振幅指数增长。

于是“阻尼比 $\zeta$”不再是抽象参数，而是相图上“螺旋/结点/中心/发散”的直接开关。这也和拉普拉斯变换的极点判据完全一致：特征值就是极点。

## 例子二：单摆

长度为 $L$ 的单摆满足

$$\theta''+\frac{g}{L}\sin\theta=0,$$

其中 $\theta$ 是摆角。令 $\omega=\theta'$，得到

$$\dot\theta=\omega,\qquad \dot\omega=-\frac{g}{L}\sin\theta.$$

平衡点为 $\theta=k\pi$（$k\in\mathbb Z$）。雅可比为

$$J=\begin{bmatrix}0&1\\-\frac{g}{L}\cos\theta&0\end{bmatrix}.$$

- 在 $\theta=0$（最低点）：$J=\begin{bmatrix}0&1\\-\frac{g}{L}&0\end{bmatrix}$，特征值 $\pm\mathrm i\sqrt{g/L}$，线性化是中心。非线性系统没有阻尼，能量守恒，所以最低点确实是稳定中心（李雅普诺夫稳定但非渐近稳定）；
- 在 $\theta=\pi$（最高点）：$J=\begin{bmatrix}0&1\\ \frac{g}{L}&0\end{bmatrix}$，特征值 $\pm\sqrt{g/L}$，一正一负 → 鞍点。最高点的稳定流形是“恰好停在最高点”的极端情况，任何微小扰动都会让摆落下。

## 例子三：捕食者与被捕食者

设 $x$ 为食饵数量，$y$ 为捕食者数量，经典 Lotka–Volterra 模型为

$$\dot x=x(\alpha-\beta y),\qquad \dot y=y(\delta x-\gamma),\qquad \alpha,\beta,\gamma,\delta>0.$$

平衡点：

- $(0,0)$：雅可比 $\operatorname{diag}(\alpha,-\gamma)$，鞍点；
- $\left(\frac{\gamma}{\delta},\frac{\alpha}{\beta}\right)$：雅可比 $\begin{bmatrix}0&-\beta\gamma/\delta\\ \delta\alpha/\beta&0\end{bmatrix}$，迹为 $0$，行列式 $\alpha\gamma>0$，线性化是中心。

这个系统有一个守恒量

$$H(x,y)=\delta x-\gamma\ln x+\beta y-\alpha\ln y,$$

沿解保持常数。因此每条轨线都被限制在闭合等值线上，非零平衡点实际上是**非线性中心**：种群数量周期性振荡，但不会收敛到某个固定值。这提醒我们：线性化得到中心时，非线性项既可能让它变成焦点，也可能保持中心，需要额外论证。

## 李雅普诺夫稳定性与极限环

为了严格描述“稳定”，需要区分两种概念：

- **李雅普诺夫稳定**：任意小的容差 $\varepsilon$，都能找到足够小的初值邻域 $\delta$，使得初值在这个邻域内时，解永远停留在 $\varepsilon$ 内；
- **渐近稳定**：不仅停留，还随着 $t\to\infty$ 回到平衡点；若对整个相空间都成立，称为全局渐近稳定。

线性化的局部判据只覆盖双曲平衡点（没有零实部特征值）。非线性系统还可能出现线性化完全看不到的长期行为：**极限环**。

**范德波尔振子**

$$x''-\mu(1-x^2)x'+x=0$$

在 $\mu>0$ 时，原点是不稳定的（线性化特征值实部为正），但轨线并不会无限发散，而是趋向一个孤立的闭轨（稳定极限环）。这类“自激振荡”解释了心脏起搏、电路振荡和某些机械振动：系统没有外部周期输入，却能产生稳定的周期输出。

对平面自治系统，庞加莱–本迪克松定理给出判定闭轨存在的几何条件（有界区域内没有平衡点时，轨线的极限集必为闭轨）。三维及更高维系统则复杂得多，可能出现混沌：例如洛伦兹系统对初值极端敏感，其相图是著名的“蝴蝶”。

## 常见误区

- **把线性化的结论当成全局结论**：所有特征值实部为负只保证**局部**渐近稳定；远离平衡点可能有另一个平衡点或极限环。
- **在中心处直接下结论**：特征值实部为零时，线性化不能判断非线性系统是中心、焦点还是更复杂结构。
- **把“李雅普诺夫稳定”与“渐近稳定”混为一谈**：中心是稳定的，但轨迹不趋于原点；渐近稳定要求收敛。
- **只看迹或只看行列式**：必须同时结合 $\tau,\Delta$ 与判别式；$\Delta>0$ 且 $\tau=0$ 是中心，$\Delta>0$ 且 $\tau<0$ 才是稳定。
- **把平衡点当成唯一的长期行为**：非线性系统还可以有周期轨、同宿/异宿轨道甚至混沌。
- **把时间 $t$ 和空间坐标混在一起**：相平面的坐标是状态变量，不是时间；轨线可以自交吗？自治系统轨线不自交（唯一性），但投影到二维后可能重叠。
- **忽略参数的临界值**：$\zeta=0$、$\Delta=0$ 等临界情形会发生分岔，稍微改变参数，相图定性就会改变。

## 知识脉络

1. 自治系统、相平面、方向场与轨线；平衡点是速度为零的点；
2. 雅可比矩阵线性化，特征值决定局部行为；
3. 迹与行列式分类：鞍点、结点、焦点、中心、退化情形；
4. 阻尼振子展示 $\zeta$ 如何改变相图类型；
5. 单摆展示中心与鞍点的共存，能量守恒与非线性中心；
6. 捕食者–被捕食模型的守恒量与周期轨；
7. 线性化失效时：李雅普诺夫稳定、极限环与混沌。

## 练习

1. 求系统 $\dot x=x$、$\dot y=-y$ 的平衡点，判断类型并画出示意图。
2. 判断 $J=\begin{bmatrix}-2&1\\-1&-2\end{bmatrix}$ 对应的平衡点类型与稳定性。
3. 对阻尼振子 $x''+4x'+3x=0$，化为二维系统，求平衡点并用 $\tau,\Delta$ 判断类型。
4. 求 Lotka–Volterra 模型中 $(0,0)$ 与正平衡点的雅可比矩阵，并判断线性化类型。
5. 设 $\dot x=x^3$、$\dot y=-y$。求平衡点，雅可比在原点是什么？说明为什么线性化无法判断稳定性。
6. 解释为什么无阻尼单摆的最低点是“稳定但非渐近稳定”的。

<details><summary>展开参考解答</summary>

1. 平衡点 $(0,0)$，$J=\operatorname{diag}(1,-1)$，特征值 $1,-1$，一正一负，是鞍点。稳定流形为 $y$ 轴，不稳定流形为 $x$ 轴，轨线沿双曲线 $xy=C$ 远离或趋向原点。

2. $\tau=-4$，$\Delta=(-2)(-2)-1\cdot(-1)=4+1=5>0$，判别式 $\tau^2-4\Delta=16-20=-4<0$，共轭复根实部为负，稳定焦点。

3. 令 $y=x'$，系统为 $\dot x=y$，$\dot y=-4x-3y$，平衡点 $(0,0)$。$J=\begin{bmatrix}0&1\\-3&-4\end{bmatrix}$，$\tau=-4$，$\Delta=3$，$\tau^2-4\Delta=16-12=4>0$，两个负实根（$-1,-3$），稳定结点。

4. 对 $(0,0)$：$J=\begin{bmatrix}\alpha&0\\0&-\gamma\end{bmatrix}$，鞍点。对正平衡点 $(x_*,y_*)=(\gamma/\delta,\alpha/\beta)$：
$$J=\begin{bmatrix}0&-\beta x_*\\ \delta y_*&0\end{bmatrix}=\begin{bmatrix}0&-\beta\gamma/\delta\\ \delta\alpha/\beta&0\end{bmatrix},$$
迹 $0$，行列式 $\alpha\gamma>0$，特征值 $\pm\mathrm i\sqrt{\alpha\gamma}$，线性化是中心（结合守恒量可知非线性系统也是中心）。

5. 平衡点满足 $x^3=0$ 与 $-y=0$，只有 $(0,0)$。$f(x)=x^3$ 的导数 $3x^2$ 在 $0$ 处为 $0$，$J=\begin{bmatrix}0&0\\0&-1\end{bmatrix}$，特征值为 $0,-1$，有零实部，线性化不能判定。直接解 $x'=x^3$ 得 $x(t)=\dfrac{x(0)}{\sqrt{1-2x(0)^2t}}$：只要 $x(0)\ne0$，解在有限时间 $t=\frac{1}{2x(0)^2}$ 就会爆破到无穷，因此原点是**不稳定**的（尽管雅可比有一个零特征值，线性化看不出来），这说明线性化判据失效时必须做非线性分析。

6. 无阻尼单摆 $ \theta''+\frac{g}{L}\sin\theta=0$ 有能量 $\frac12\theta'^2+\frac{g}{L}(1-\cos\theta)$ 守恒。在最低点附近，能量等值线是闭合曲线，轨线永远绕原点周期性运动、不会趋于原点，所以是稳定（轨道不跑远）但不是渐近稳定；若加入阻尼，能量耗散，中心会变成稳定焦点。

</details>

## 想一想

1. 对线性系统，中心（纯虚特征值）意味着周期运动；对非线性系统，中心可能变成稳定焦点。为什么高阶项能改变“绕圈是否衰减”？
2. 三维系统无法直接画相平面，我们还能怎样理解它的长期行为？极限环与混沌在三维里为什么更容易出现？

<details class="think-fold"><summary>展开提示</summary>

第 1 题可以看极坐标下的径向方程 $\dot r=ar^3+\dots$：若低阶径向项为零，高阶项的符号决定 $r$ 增大还是减小，而线性化看不到它。第 2 题想想三维空间中轨线不能相交，但可以绕成纽结；二维里闭轨会分离平面，三维里却有足够空间产生拉伸与折叠——这正是洛伦兹和斯梅尔马蹄的机制。

</details>

## 向前连接

- **偏微分方程初步**：把空间离散成多个状态，PDE 也可看成高维动力系统；
- **拉普拉斯变换与线性系统**：线性系统的极点就是特征值，稳定性判据两处相通；
- **混沌与分形**：三维自治系统（洛伦兹、Rössler）出现对初值敏感的奇异吸引子；
- **控制理论**：反馈通过改变雅可比矩阵特征值来移动平衡点与稳定性；
- **特征值与特征向量**：从线性化到线性化后的坐标变换，所有分类最终都回到特征值。
