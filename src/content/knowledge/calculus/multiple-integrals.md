---
title: 重积分：二重、三重与坐标变换
description: 从曲面下体积与薄板质量出发，讲清二重/三重积分的定义与几何物理意义、累次积分与交换积分次序、极坐标/柱坐标/球坐标、一般换元与雅可比行列式，并用例题覆盖面积、体积、质量、质心、转动惯量与概率密度。
stages: [本科]
branches: [数学分析, 应用数学]
level: 进阶
studyTime: 6–8 小时
prerequisites: [积分学：从面积到微积分基本定理, 积分技巧：换元、分部积分与部分分式, 极坐标与参数方程, 向量分析：从偏导到积分定理]
next: [曲线积分与曲面积分, 柱坐标与球坐标, 数值积分, 概率与随机变量]
previousArticle: geometry/polar-coordinates
nextArticle: analysis/cylindrical-and-spherical
order: 78
status: ready
references:
  - title: OpenStax, Calculus Volume 3, Chapter 5 Multiple Integration
    url: https://openstax.org/books/calculus-volume-3/pages/5-introduction
    note: 二重积分、三重积分、极/柱/球坐标与变量替换的完整开放教材章节。
  - title: OpenStax, Calculus Volume 3, 5.1 Double Integrals over Rectangular Regions
    url: https://openstax.org/books/calculus-volume-3/pages/5-1-double-integrals-over-rectangular-regions
    note: 从黎曼和引出二重积分，并给出矩形区域上累次积分的例题。
  - title: MIT OCW 18.02SC Multivariable Calculus
    url: https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
    note: 多变量微积分公开课，包含重积分、极坐标与变量替换的讲义和习题课。
recommendedReading:
  - title: LibreTexts — Calculus
    url: https://math.libretexts.org/Bookshelves/Calculus
    note: 可按需查阅重积分、坐标变换和物理应用的补充教材与练习。
---

## 引子：为什么一元积分不够用

一元积分算的是“曲线下的面积”或“沿直线的累积”。但现实中的量常常分布在二维或三维区域上：

- 一块密度不均匀的薄板，质量如何在面上累加？
- 一个曲顶柱体，顶是曲面 $z=f(x,y)$，底是平面区域 $D$，体积是多少？
- 一个温度不均匀的物体，总热量或质心在哪？
- 两个随机变量 $(X,Y)$ 落在某区域内的概率是多少？

这些问题都需要**重积分**：把区域切成小块，在每小块上取一个近似值，求和，再让小块尺寸趋于零。这个“分割—近似—求和—取极限”的思想，与一元定积分的黎曼和完全一致，只是积分的“舞台”从区间变成了平面区域或空间体。

## 读前须知：符号与基础术语

- 二重积分记作 $\displaystyle\iint_D f(x,y)\,\mathrm dA$，其中 $D$ 是平面区域，$\mathrm dA=\mathrm dx\,\mathrm dy$ 是**面积元**；在极坐标下 $\mathrm dA=r\,\mathrm dr\,\mathrm d\theta$（多出的 $r$ 是雅可比因子）。
- 三重积分记作 $\displaystyle\iiint_\Omega f(x,y,z)\,\mathrm dV$，$\Omega$ 是空间区域，直角坐标下 $\mathrm dV=\mathrm dx\,\mathrm dy\,\mathrm dz$；柱坐标下 $\mathrm dV=r\,\mathrm dr\,\mathrm d\theta\,\mathrm dz$；球坐标下 $\mathrm dV=\rho^2\sin\varphi\,\mathrm d\rho\,\mathrm d\varphi\,\mathrm d\theta$。
- **区域类型**：$D$ 若可写成 $a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)$，称为 $x$-型（先对 $y$ 积分）；类似地 $y$-型可写成 $c\le y\le d,\ \psi_1(y)\le x\le\psi_2(y)$（先对 $x$ 积分）。
- **累次积分**：把二重积分写成两次一元积分，例如 $\int_a^b\left[\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,\mathrm dy\right]\mathrm dx$；内层积分上限可以依赖外层变量，但不能依赖内层积分变量。
- **雅可比行列式**：二维变换 $(x,y)=(x(u,v),y(u,v))$ 的雅可比为 $J=\det\begin{bmatrix}x_u&x_v\\y_u&y_v\end{bmatrix}$，换元时 $\mathrm dA=\lvert J\rvert\,\mathrm du\,\mathrm dv$。
- 函数 $f$ 连续时一定可积；若 $f\ge0$，二重积分是曲顶柱体体积；一般 $f$ 可为负，积分表示“带符号的体积”。$\lvert D\rvert$ 表示区域 $D$ 的面积，$\lvert\Omega\rvert$ 表示体积；$\bar f=\frac1{\lvert D\rvert}\iint_D f\,\mathrm dA$ 是 $f$ 在 $D$ 上的平均值。
- 术语：黎曼和（Riemann sum）、累次积分（iterated integral）、富比尼定理（Fubini's theorem）、极坐标（polar coordinates）、柱坐标（cylindrical coordinates）、球坐标（spherical coordinates）、雅可比（Jacobian）、质心（centroid）、转动惯量（moment of inertia）。

## 二重积分：从黎曼和到体积

把一个平面区域 $D$ 用平行于坐标轴的网格切成 $n$ 个小块 $\Delta A_i$，在第 $i$ 块中任取一点 $(x_i^*,y_i^*)$，作和

$$\sum_{i=1}^nf(x_i^*,y_i^*)\Delta A_i.$$

当网格的最大直径趋于零时，如果这个和趋于一个与分割和取点无关的极限，就称该极限为 $f$ 在 $D$ 上的**二重积分**：

$$\iint_D f(x,y)\,\mathrm dA=\lim_{\text{网格直径}\to0}\sum_{i=1}^nf(x_i^*,y_i^*)\Delta A_i.$$

**几何意义**：当 $f(x,y)\ge0$ 时，$\iint_D f\,\mathrm dA$ 等于以 $D$ 为底、顶面为曲面 $z=f(x,y)$ 的曲顶柱体体积；当 $f$ 有正有负时，积分是上下方带符号体积之差。取 $f\equiv1$，就得到区域面积：

$$\iint_D1\,\mathrm dA=\lvert D\rvert.$$

由定义可直接得到线性性质、区域可加性与比较性质：

$$\iint_D(\alpha f+\beta g)\,\mathrm dA=\alpha\iint_Df\,\mathrm dA+\beta\iint_Dg\,\mathrm dA,$$

若 $D=D_1\cup D_2$ 且两块只交于边界，则积分等于两块之和；若在 $D$ 上 $m\le f\le M$，则 $m\lvert D\rvert\le\iint_Df\,\mathrm dA\le M\lvert D\rvert$。这些性质和一元积分一一对应。

## 累次积分：把重积分化成两次一元积分

### 矩形区域与富比尼定理

若 $D=[a,b]\times[c,d]$ 且 $f$ 连续，则

$$\iint_Df(x,y)\,\mathrm dA=\int_a^b\left[\int_c^df(x,y)\,\mathrm dy\right]\mathrm dx=\int_c^d\left[\int_a^bf(x,y)\,\mathrm dx\right]\mathrm dy.$$

这就是**富比尼定理**：在连续（更一般地，绝对可积）的前提下，可以先对 $x$ 再对 $y$，也可以反过来，结果相同。

**例**：$\displaystyle\int_0^1\int_0^2(2x+y)\,\mathrm dy\,\mathrm dx$。先对 $y$：

$$\int_0^1\left[2xy+\frac{y^2}{2}\right]_{y=0}^{y=2}\mathrm dx=\int_0^1(4x+2)\,\mathrm dx=\left[2x^2+2x\right]_0^1=4.$$

### 一般区域：先看“从哪进、从哪出”

对 $x$-型区域 $D=\{a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)\}$，

$$\iint_Df(x,y)\,\mathrm dA=\int_a^b\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,\mathrm dy\,\mathrm dx.$$

内层积分表示在固定 $x$ 的竖直切片上，从下边界 $y=\varphi_1(x)$ 积到上边界 $y=\varphi_2(x)$，然后外层把所有 $x$ 切片累加。

**例（三角形区域）**：$D$ 由 $x=0$、$y=0$、$x+y=1$ 围成，即 $0\le x\le1,\ 0\le y\le1-x$。求 $\iint_Dxy\,\mathrm dA$：

$$\int_0^1\int_0^{1-x}xy\,\mathrm dy\,\mathrm dx=\int_0^1x\cdot\frac{(1-x)^2}{2}\,\mathrm dx=\frac12\int_0^1(x-2x^2+x^3)\,\mathrm dx=\frac12\left(\frac12-\frac23+\frac14\right)=\frac1{24}.$$

### 交换积分次序

有时按给定次序积不出来，换一个次序就迎刃而解。交换次序的关键是**把区域重新画一遍**：找出 $x$ 与 $y$ 的各自范围，再确定内外层。

**例**：计算 $\displaystyle\int_0^1\int_{\sqrt x}^1\mathrm e^{y^3}\,\mathrm dy\,\mathrm dx$。

内层 $\int\mathrm e^{y^3}\,\mathrm dy$ 没有初等原函数，不能直接算。区域为

$$D=\{(x,y):0\le x\le1,\ \sqrt x\le y\le1\}.$$

由 $y\ge\sqrt x$ 得 $x\le y^2$；$y$ 的范围是 $0\le y\le1$。交换次序：

$$\int_0^1\int_{\sqrt x}^1\mathrm e^{y^3}\,\mathrm dy\,\mathrm dx=\int_0^1\int_0^{y^2}\mathrm e^{y^3}\,\mathrm dx\,\mathrm dy=\int_0^1y^2\mathrm e^{y^3}\,\mathrm dy=\frac13\left[\mathrm e^{y^3}\right]_0^1=\frac{\mathrm e-1}{3}.$$

## 极坐标下的二重积分

当区域是圆、扇形或环形，或被积函数含 $x^2+y^2$ 时，极坐标往往把边界变成常数。令

$$x=r\cos\theta,\qquad y=r\sin\theta,\qquad r\ge0.$$

面积元要从直角坐标换到极坐标：小矩形在极坐标下对应半径方向长 $\Delta r$、弧长 $r\Delta\theta$ 的曲边小片，面积约为 $r\,\Delta r\,\Delta\theta$，因此

$$\mathrm dA=r\,\mathrm dr\,\mathrm d\theta.$$

**例 1（圆盘面积）**：$x^2+y^2\le R^2$ 即 $0\le r\le R,\ 0\le\theta\le2\pi$：

$$\iint_D1\,\mathrm dA=\int_0^{2\pi}\int_0^Rr\,\mathrm dr\,\mathrm d\theta=2\pi\cdot\frac{R^2}{2}=\pi R^2.$$

**例 2（高斯型积分）**：在单位圆盘上积分 $\mathrm e^{-(x^2+y^2)}$：

$$\iint_{x^2+y^2\le1}\mathrm e^{-(x^2+y^2)}\,\mathrm dA=\int_0^{2\pi}\int_0^1\mathrm e^{-r^2}r\,\mathrm dr\,\mathrm d\theta=2\pi\cdot\frac12(1-\mathrm e^{-1})=\pi(1-\mathrm e^{-1}).$$

**例 3**：$\displaystyle\iint_{x^2+y^2\le1}(x^2+y^2)\,\mathrm dA=\int_0^{2\pi}\int_0^1r^2\cdot r\,\mathrm dr\,\mathrm d\theta=2\pi\cdot\frac14=\frac\pi2$。

## 一般变量替换与雅可比行列式

一元换元 $\int f(x)\,\mathrm dx=\int f(\varphi(u))\varphi'(u)\,\mathrm du$ 中的 $\varphi'(u)$ 可以看成“长度缩放因子”。二维换元时，面积缩放因子由**雅可比行列式**给出：若

$$x=x(u,v),\qquad y=y(u,v),$$

则（变换在区域内部一一对应且可微时）

$$\iint_Df(x,y)\,\mathrm dx\,\mathrm dy=\iint_{D'}f(x(u,v),y(u,v))\left\lvert\frac{\partial(x,y)}{\partial(u,v)}\right\rvert\,\mathrm du\,\mathrm dv,$$

其中

$$\frac{\partial(x,y)}{\partial(u,v)}=\det\begin{bmatrix}\dfrac{\partial x}{\partial u}&\dfrac{\partial x}{\partial v}\\[6pt]\dfrac{\partial y}{\partial u}&\dfrac{\partial y}{\partial v}\end{bmatrix}.$$

**极坐标**：$x=r\cos\theta,\ y=r\sin\theta$，雅可比行列式为

$$\det\begin{bmatrix}\cos\theta&-r\sin\theta\\ \sin\theta&r\cos\theta\end{bmatrix}=r(\cos^2\theta+\sin^2\theta)=r,$$

所以 $\mathrm dA=r\,\mathrm dr\,\mathrm d\theta$。负号与绝对值的问题要在变换的定向中讨论，面积元取 $\lvert J\rvert$。

**线性缩放**：$x=au,\ y=bv$ 的雅可比为 $ab$，面积为原来的 $ab$ 倍。

**椭圆面积**：$x^2/a^2+y^2/b^2\le1$。令 $x=ar\cos\theta,\ y=br\sin\theta$，雅可比为 $abr$，区域 $0\le r\le1,\ 0\le\theta\le2\pi$：

$$\text{面积}=\int_0^{2\pi}\int_0^1abr\,\mathrm dr\,\mathrm d\theta=2\pi\cdot ab\cdot\frac12=\pi ab.$$

## 三重积分

三重积分定义与二重积分相同：把空间区域 $\Omega$ 切成小体积块 $\Delta V_i$，取点 $P_i$，作黎曼和 $\sum f(P_i)\Delta V_i$，取极限得

$$\iiint_\Omega f(x,y,z)\,\mathrm dV.$$

当 $f$ 是密度时，积分表示总质量；当 $f\equiv1$ 时，积分表示体积。若 $\Omega$ 是盒子 $[a,b]\times[c,d]\times[p,q]$，可以先对 $z$ 再对 $y$ 再对 $x$（顺序在连续前提下可交换）。

**例（四面体）**：$\Omega=\{x\ge0,y\ge0,z\ge0,x+y+z\le1\}$ 的体积为

$$\int_0^1\int_0^{1-x}\int_0^{1-x-y}\mathrm dz\,\mathrm dy\,\mathrm dx=\frac16,$$

这正是棱长为 $1$ 的单位四面体。若密度为 $\rho=z$，则它的质量为

$$\int_0^1\int_0^{1-x}\int_0^{1-x-y}z\,\mathrm dz\,\mathrm dy\,\mathrm dx=\frac1{24}.$$

（由对称性可知质心的 $z$ 坐标为 $\frac{1/24}{1/6}=\frac14$。）密度不均匀时，质量、质心与转动惯量的计算都要用到三重积分。

## 柱坐标与球坐标

### 柱坐标

$$x=r\cos\theta,\qquad y=r\sin\theta,\qquad z=z,$$

其中 $r\ge0,\ 0\le\theta\le2\pi,\ z\in\mathbb R$。雅可比行列式为 $r$，因此

$$\mathrm dV=r\,\mathrm dr\,\mathrm d\theta\,\mathrm dz.$$

圆柱 $\{0\le r\le R,\ 0\le z\le H\}$ 的体积为 $\int_0^{2\pi}\int_0^R\int_0^Hr\,\mathrm dz\,\mathrm dr\,\mathrm d\theta=\pi R^2H$。

**例（密度随高度增加）**：圆柱 $0\le r\le1,\ 0\le z\le1$ 上密度 $\rho=z$，总质量

$$M=\int_0^{2\pi}\int_0^1\int_0^1z\,r\,\mathrm dz\,\mathrm dr\,\mathrm d\theta=2\pi\cdot\frac12\cdot\frac12=\frac\pi2.$$

### 球坐标

$$x=\rho\sin\varphi\cos\theta,\qquad y=\rho\sin\varphi\sin\theta,\qquad z=\rho\cos\varphi,$$

其中 $\rho\ge0$ 是到原点的距离，$\varphi\in[0,\pi]$ 是向量与 $z$ 轴正方向的夹角（极角），$\theta\in[0,2\pi]$ 是方位角。此时

$$\mathrm dV=\rho^2\sin\varphi\,\mathrm d\rho\,\mathrm d\varphi\,\mathrm d\theta.$$

> **约定提醒：** 不同教材对 $\theta,\varphi$ 的命名可能相反（物理常用 $\theta$ 为极角），做题前先看定义。关键是：从 $z$ 轴量起的角，其正弦出现在体积元里。

**例（单位球体积）**：

$$\iiint_{\rho\le1}\mathrm dV=\int_0^{2\pi}\int_0^\pi\int_0^1\rho^2\sin\varphi\,\mathrm d\rho\,\mathrm d\varphi\,\mathrm d\theta=2\pi\cdot2\cdot\frac13=\frac{4\pi}{3}.$$

**例（球的转动惯量）**：单位球绕 $z$ 轴的转动惯量（取密度 $1$）为

$$\iiint_{\rho\le1}(x^2+y^2)\,\mathrm dV=\int_0^{2\pi}\int_0^\pi\int_0^1(\rho^2\sin^2\varphi)\rho^2\sin\varphi\,\mathrm d\rho\,\mathrm d\varphi\,\mathrm d\theta=2\pi\cdot\frac43\cdot\frac15=\frac{8\pi}{15}.$$

## 物理与概率中的应用

- **质量**：密度 $\rho(x,y,z)$ 在体 $\Omega$ 上的质量为 $M=\iiint_\Omega\rho\,\mathrm dV$；薄板则是 $\iint_D\rho\,\mathrm dA$。
- **质心**：$\bar x=\frac1M\iiint_\Omega x\rho\,\mathrm dV$，$\bar y,\bar z$ 类似。
- **转动惯量**：绕 $z$ 轴 $I_z=\iiint_\Omega(x^2+y^2)\rho\,\mathrm dV$。
- **平均值**：$\bar f=\frac1{\lvert\Omega\rvert}\iiint_\Omega f\,\mathrm dV$；例如平均温度、平均速度。
- **概率**：若 $(X,Y)$ 的联合密度为 $f(x,y)$，则 $P((X,Y)\in D)=\iint_Df(x,y)\,\mathrm dx\,\mathrm dy$；在独立情形 $f(x,y)=f_X(x)f_Y(y)$ 时积分可以分离成两个一元积分的乘积。

## 常见误区

- **把二重积分当成两次独立的一元积分**：内层积分上下限可以依赖外层变量，不能把 $\iint_D$ 写成两个互不相关的一元积分相乘（除非区域是矩形且被积函数可分离）。
- **内层积分限写了内层变量**：如 $\int_0^1\int_0^x f\,\mathrm dy\,\mathrm dx$ 中内层上下限不能含 $y$；先画区域再写限。
- **换序时照抄原来的上下限**：交换次序必须重新描述区域；最稳的做法是画出区域，用“竖切/横切”重新写。
- **极坐标忘记 $r$**：$\mathrm dA=r\,\mathrm dr\,\mathrm d\theta$，漏掉 $r$ 是最常见的计算错误；它来自面积元在极坐标下的缩放。
- **球坐标漏掉 $\rho^2\sin\varphi$**：球坐标体积元是 $\rho^2\sin\varphi$，不是 $\rho^2$ 或 $\sin\theta$；还要确认 $\varphi$ 的取值范围是 $[0,\pi]$。
- **雅可比取错符号或忘绝对值**：换元后面积/体积缩放要用 $\lvert J\rvert$；如果变换不是一一对应，要确保区域不被重复计算（例如 $\theta$ 只取一个 $2\pi$ 周期）。
- **富比尼定理无条件使用**：连续函数或有界区域上的绝对可积函数没有问题；对于反常重积分，条件收敛时交换次序可能改变结果。
- **用对称性时不检查区域**：奇函数在对称区域积分为零，前提是区域关于相应坐标（或原点）对称；区域不对称时不能直接判零。

## 知识脉络

1. 二重积分由黎曼和定义，$f\ge0$ 时表示曲顶柱体体积，$f=1$ 时表示面积；
2. 富比尼定理把二重积分化为累次积分，区域类型决定积分限；
3. 交换积分次序要重画区域，常用于内层“积不出”的情形；
4. 极坐标 $\mathrm dA=r\,\mathrm dr\,\mathrm d\theta$ 处理圆与旋转对称区域；
5. 一般换元的面积缩放因子是雅可比行列式 $\lvert\partial(x,y)/\partial(u,v)\rvert$；
6. 三重积分对应体积、质量与平均值的累加；柱坐标 $\mathrm dV=r\,\mathrm dr\,\mathrm d\theta\,\mathrm dz$，球坐标 $\mathrm dV=\rho^2\sin\varphi\,\mathrm d\rho\,\mathrm d\varphi\,\mathrm d\theta$；
7. 质量、质心、转动惯量与概率密度是重积分的直接应用。

## 练习

1. 计算 $\displaystyle\iint_D(2x+y)\,\mathrm dA$，其中 $D=[0,1]\times[0,2]$。
2. 交换积分次序并计算 $\displaystyle\int_0^1\int_x^1\mathrm e^{-y^2}\,\mathrm dy\,\mathrm dx$。
3. 用极坐标计算 $\displaystyle\iint_{x^2+y^2\le4}(x^2+y^2)\,\mathrm dA$。
4. 用变量替换求椭圆 $x^2/a^2+y^2/b^2\le1$ 的面积。
5. 计算 $\displaystyle\iiint_\Omega z\,\mathrm dV$，其中 $\Omega=\{0\le r\le1,\ 0\le z\le1\}$ 是柱坐标下的圆柱（$r$ 为到 $z$ 轴的距离）。
6. 计算单位球上的积分 $\displaystyle\iiint_{\rho\le1}z^2\,\mathrm dV$。
7. 判断：若 $f$ 在 $[0,1]\times[0,1]$ 上连续，则 $\int_0^1\int_0^1f(x,y)\,\mathrm dy\,\mathrm dx=\int_0^1\int_0^1f(x,y)\,\mathrm dx\,\mathrm dy$。如果 $f$ 在正方形上不绝对可积，这个等式是否仍一定成立？

<details><summary>展开参考解答</summary>

1. 被积函数可分离相加，直接在矩形上累次积分：
$$\int_0^1\int_0^2(2x+y)\,\mathrm dy\,\mathrm dx=\int_0^1(4x+2)\,\mathrm dx=\left[2x^2+2x\right]_0^1=4.$$

2. 区域 $0\le x\le1,\ x\le y\le1$ 等价于 $0\le y\le1,\ 0\le x\le y$。交换次序：
$$\int_0^1\int_0^y\mathrm e^{-y^2}\,\mathrm dx\,\mathrm dy=\int_0^1y\mathrm e^{-y^2}\,\mathrm dy=\left[-\frac12\mathrm e^{-y^2}\right]_0^1=\frac{1-\mathrm e^{-1}}2.$$

3. $x^2+y^2\le4$ 对应 $0\le r\le2,\ 0\le\theta\le2\pi$，被积函数 $x^2+y^2=r^2$：
$$\int_0^{2\pi}\int_0^2r^2\cdot r\,\mathrm dr\,\mathrm d\theta=2\pi\cdot\frac{2^4}{4}=8\pi.$$

4. 令 $x=ar\cos\theta,\ y=br\sin\theta$，则 $\lvert J\rvert=abr$，区域变为 $0\le r\le1,\ 0\le\theta\le2\pi$：
$$\int_0^{2\pi}\int_0^1abr\,\mathrm dr\,\mathrm d\theta=2\pi ab\cdot\frac12=\pi ab.$$

5. 柱坐标下 $\mathrm dV=r\,\mathrm dr\,\mathrm d\theta\,\mathrm dz$：
$$\int_0^{2\pi}\int_0^1\int_0^1z\,r\,\mathrm dz\,\mathrm dr\,\mathrm d\theta=2\pi\cdot\frac12\cdot\frac12=\frac\pi2.$$

6. 球坐标下 $z=\rho\cos\varphi$，$z^2=\rho^2\cos^2\varphi$，$\mathrm dV=\rho^2\sin\varphi\,\mathrm d\rho\,\mathrm d\varphi\,\mathrm d\theta$：
$$\int_0^{2\pi}\int_0^\pi\int_0^1\rho^2\cos^2\varphi\cdot\rho^2\sin\varphi\,\mathrm d\rho\,\mathrm d\varphi\,\mathrm d\theta=2\pi\cdot\frac15\cdot\int_0^\pi\cos^2\varphi\sin\varphi\,\mathrm d\varphi.$$
而 $\int_0^\pi\cos^2\varphi\sin\varphi\,\mathrm d\varphi=\left[-\frac{\cos^3\varphi}{3}\right]_0^\pi=\frac23$，所以积分为 $2\pi\cdot\frac15\cdot\frac23=\frac{4\pi}{15}$。

7. 连续时由富比尼定理成立。若不绝对可积，等式不一定成立：例如 $f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$ 在 $(0,1)\times(0,1)$ 上，按“先 $x$ 后 $y$”与“先 $y$ 后 $x$”计算会分别得到 $\frac\pi4$ 与 $-\frac\pi4$。这类反常积分必须先确认绝对收敛，才能安全交换积分次序。

</details>

## 想一想

1. 在极坐标下计算圆盘上的积分时，为什么 $\theta$ 只取 $[0,2\pi)$ 一遍？如果取 $[0,4\pi]$ 会得到什么？换元“不是一一对应”会在面积元上造成什么后果？
2. 高维积分（比如 100 维的立方体）还能用网格黎曼和吗？为什么蒙特卡洛方法的误差按 $1/\sqrt n$ 收敛在高维反而有优势？

<details><summary>展开提示</summary>

第 1 题：极坐标映射 $(r,\theta)\mapsto(x,y)$ 在每个 $r>0$ 处局部一一，但 $\theta$ 与 $\theta+2\pi$ 对应同一个点，取两遍就会把区域重复计算，面积翻倍；取 $[0,2\pi)$ 恰好覆盖一次。第 2 题：网格点数按 $N^d$ 增长，维数越高越爆炸；蒙特卡洛误差与维数无关，只与样本数 $N$ 有关（$\sim1/\sqrt N$），但常数和收敛速度较慢，这解释了概率方法在高维积分中的地位。

</details>

## 向前连接

- **曲线积分与曲面积分**：把重积分沿曲面/曲线推广，三大定理把边界上的积分与内部积分联系起来；
- **柱坐标与球坐标**：本文的坐标变换在[柱坐标与球坐标](/knowledge/analysis/cylindrical-and-spherical/)中用于梯度、散度、拉普拉斯算子；
- **概率与随机变量**：联合密度、边缘密度与独立性都通过二重积分计算；
- **数值积分**：高维积分常用蒙特卡洛与稀疏网格；有限元方法则把重积分离散化；
- **物理与工程**：质量、质心、转动惯量、电磁场的通量与流体流量都是重积分/曲面积分的直接应用。
