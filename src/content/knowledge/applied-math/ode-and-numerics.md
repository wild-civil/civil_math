---
title: 常微分方程与数值方法
description: 从 y′=ky 出发建立微分方程基本概念，掌握可分离变量、一阶线性、二阶常系数与方程组，理解欧拉法与四阶龙格-库塔法。
stages: [本科]
branches: [应用数学, 微积分, 微分方程]
level: 进阶
studyTime: 6–8 小时
prerequisites: [导数, 积分学, 微分中值定理, 泰勒公式与余项]
next: [拉普拉斯变换, 偏微分方程, 动力系统, 数值分析]
previousArticle: calculus/mean-value-theorems
order: 42
status: ready
references:
  - title: Paul's Online Math Notes — Definitions
    url: https://tutorial.math.lamar.edu/Classes/DE/Definitions.aspx
    note: 阶、线性、初值问题、有效区间等基本概念。
  - title: Paul's Online Math Notes — Separable Equations
    url: https://tutorial.math.lamar.edu/Classes/DE/Separable.aspx
    note: 可分离变量方程的推导与有效区间。
  - title: Paul's Online Math Notes — Linear Equations
    url: https://tutorial.math.lamar.edu/Classes/DE/Linear.aspx
    note: 一阶线性方程与积分因子的完整推导。
  - title: Paul's Online Math Notes — Second Order Differential Equations, Basic Concepts
    url: https://tutorial.math.lamar.edu/Classes/DE/SecondOrderConcepts.aspx
    note: 二阶常系数齐次方程与叠加原理。
  - title: Paul's Online Math Notes — Real & Distinct Roots
    url: https://tutorial.math.lamar.edu/Classes/DE/RealRoots.aspx
    note: 特征根为互异实根时的通解。
  - title: Paul's Online Math Notes — Complex Roots
    url: https://tutorial.math.lamar.edu/Classes/DE/ComplexRoots.aspx
    note: 复根如何用欧拉公式化为实值解。
  - title: Paul's Online Math Notes — Repeated Roots
    url: https://tutorial.math.lamar.edu/Classes/DE/RepeatedRoots.aspx
    note: 重根情形与降阶法。
  - title: Paul's Online Math Notes — Undetermined Coefficients
    url: https://tutorial.math.lamar.edu/Classes/DE/UndeterminedCoefficients.aspx
    note: 非齐次方程待定系数法与共振处理。
  - title: Paul's Online Math Notes — Variation of Parameters
    url: https://tutorial.math.lamar.edu/Classes/DE/VariationofParameters.aspx
    note: 常数变易法的公式与推导。
  - title: Paul's Online Math Notes — Systems of Differential Equations
    url: https://tutorial.math.lamar.edu/Classes/DE/SystemsDE.aspx
    note: 方程组化为矩阵形式，连接特征值与矩阵指数。
  - title: Paul's Online Math Notes — Euler's Method
    url: https://tutorial.math.lamar.edu/Classes/DE/EulersMethod.aspx
    note: 欧拉法的推导、误差与步长选择。
recommendedReading:
  - title: Paul's Online Math Notes — First Order Differential Equations
    url: https://tutorial.math.lamar.edu/Classes/DE/IntroFirstOrder.aspx
    note: 一阶方程整章导览，含建模、平衡解与有效区间。
  - title: Paul's Online Math Notes — Second Order Differential Equations
    url: https://tutorial.math.lamar.edu/Classes/DE/IntroSecondOrder.aspx
    note: 二阶方程整章导览，含机械振动模型。
  - title: Paul's Online Math Notes — Differential Equations
    url: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
    note: 微分方程课程完整目录，可按需要查 Laplace 变换与级数解。
---

## 引子：从 y′ = ky 开始

微分方程说的是：**未知量不是数，而是函数；已知的是它的导数与自身之间的关系**。

最简单的例子

$$\frac{\mathrm dy}{\mathrm dt}=ky$$

描述"变化率与当前量成正比"：人口增长、放射性衰变、复利、电容充放电，本质都是它。我们已经知道它的解是 $y=Ce^{kt}$——指数对数篇里从复利极限走到 $\mathrm e^x$，这里反过来：已知导数的规律，求原来的函数。

这一篇按"解析解法 → 定性分析 → 数值解法"三条线展开。解析解法能给出精确公式，但只覆盖特殊类型；数值解法适用范围广，是工程与仿真的主力；定性分析则在不解方程的情况下先看懂解的行为。

## 基本概念

**阶**：方程中最高阶导数的阶数。$y'+2y=0$ 是一阶，$y''+y=0$ 是二阶。

**线性**：若未知函数 $y$ 及其各阶导数都只以一次幂出现、没有它们之间的乘积，则是线性方程。$y'+y^2=0$ 是非线性的。

**解与通解**：满足方程的函数叫解；含任意常数的解族叫通解，一阶方程通常含 1 个常数，二阶含 2 个。给定初始条件（如 $y(t_0)=y_0$）后确定的是特解。

**初值问题**：方程 + 初始条件，记作 IVP。

> **存在与唯一性**：若 $f(t,y)$ 连续且对 $y$ 满足利普希茨条件
> $$|f(t,y_1)-f(t,y_2)|\le L|y_1-y_2|$$
> 则过 $(t_0,y_0)$ 的解存在且唯一。若 $\partial f/\partial y$ 在区域内有界，由微分中值定理推论可得利普希茨条件——这是上一篇"中值定理推论"的直接应用。$y'=\sqrt y$ 在 $y=0$ 处不满足利普希茨条件，所以从 $y(0)=0$ 出发可以有无穷多条解。

## 方向场：不解方程也能看懂解

对每个点 $(t,y)$，方程 $y'=f(t,y)$ 规定了溶液曲线在该点的斜率 $f(t,y)$。把这些斜率画成小线段，就是**方向场**；解曲线必定处处与线段相切。

<figure><img src="/images/applied-math/ode-direction-field.svg" alt="微分方程 y 撇等于 y 的方向场，解曲线 y 等于 e 的 x 次方沿线段方向延伸。"/><figcaption>在 y 撇等于 y 的方向场中，y=0 处线段水平、y 越大线段越陡；过 (0,1) 的解曲线处处沿着线段方向。</figcaption></figure>

方向场能直接看出：解是否发散、是否有平衡解、初始条件的微小差异会不会被放大。这在无法解析求解时尤其有用。

## 可分离变量方程

若方程能写成

$$\frac{\mathrm dy}{\mathrm dx}=g(x)h(y)$$

就把含 $y$ 的项移到一边、含 $x$ 的移到另一边：

$$\frac{\mathrm dy}{h(y)}=g(x)\,\mathrm dx$$

两边积分：

$$\boxed{\int\frac{\mathrm dy}{h(y)}=\int g(x)\,\mathrm dx+C}$$

**例 1（指数增长）**：$y'=ky$，分离得 $\frac{\mathrm dy}{y}=k\,\mathrm dx$，积分得 $\ln|y|=kx+C$，故 $y=Ce^{kx}$。

**例 2（牛顿冷却）**：$\frac{\mathrm dT}{\mathrm dt}=-k(T-T_{\text{env}})$。令 $u=T-T_{\text{env}}$，则 $u'=-ku$，故

$$T(t)=T_{\text{env}}+(T_0-T_{\text{env}})e^{-kt}$$

**例 3（逻辑斯蒂方程）**：$\frac{\mathrm dP}{\mathrm dt}=rP\left(1-\frac PK\right)$。分离后部分分式积分得

$$P(t)=\frac{K}{1+\left(\frac{K}{P_0}-1\right)e^{-rt}}$$

它给出 S 型增长：初期近似指数增长，后期趋于环境容量 $K$。

> **定义批注：** 分离时除以 $h(y)$ 会丢掉 $h(y)=0$ 的常数解。例如 $y'=y(y-1)$ 除以 $y(y-1)$ 后得到通解，但 $y\equiv0$、$y\equiv1$ 这两个平衡解已经丢失，必须单独补上。

## 一阶线性方程与积分因子

标准形式：

$$y'+p(x)y=q(x)$$

两边乘一个待定函数 $\mu(x)$：

$$\mu y'+\mu p y=\mu q$$

希望左边恰好是 $(\mu y)'$，即 $\mu'=\mu p$。于是

$$\frac{\mathrm d\mu}{\mu}=p\,\mathrm dx\ \Longrightarrow\ \mu(x)=\exp\left(\int p(x)\,\mathrm dx\right)$$

$\mu$ 称为**积分因子**。此时

$$(\mu y)'=\mu q\ \Longrightarrow\ \mu y=\int\mu q\,\mathrm dx+C$$

$$\boxed{y=\frac{1}{\mu(x)}\left(\int\mu(x)q(x)\,\mathrm dx+C\right)}$$

**例**：$y'+2y=x$。$p=2$，$\mu=e^{2x}$：

$$y=e^{-2x}\left(\int x e^{2x}\,\mathrm dx+C\right)=e^{-2x}\left(\frac{x e^{2x}}{2}-\frac{e^{2x}}{4}+C\right)=\frac x2-\frac14+Ce^{-2x}$$

> **定义批注：** 积分因子 $\mu$ 可以乘任意非零常数，不影响结果。求 $\int p\,\mathrm dx$ 时不加常数——加了只是给 $\mu$ 乘常数因子，会被两侧的 $1/\mu$ 抵消。

## 二阶常系数线性方程

### 齐次情形

$$ay''+by'+cy=0$$

尝试 $y=e^{rx}$，代入得**特征方程**

$$ar^2+br+c=0$$

三种情形：

- **互异实根** $r_1\ne r_2$：$y=C_1e^{r_1x}+C_2e^{r_2x}$；
- **重根** $r$：$y=(C_1+C_2x)e^{rx}$（第二个解由降阶法得到）；
- **共轭复根** $r=\alpha\pm i\beta$：$y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。

复根情形用欧拉公式 $e^{\mathrm i\beta x}=\cos\beta x+\mathrm i\sin\beta x$ 把复值解化为实值解——这是指数对数篇里欧拉公式的实际用途。

**例（弹簧振动）**：$m y''+c y'+k y=0$。无阻尼 $c=0$ 时特征根 $r=\pm\mathrm i\sqrt{k/m}$，解为 $y=A\cos\omega t+B\sin\omega t$，$\omega=\sqrt{k/m}$。这就是简谐振动，正是势能二阶近似给出的结论。

### 非齐次情形

$$ay''+by'+cy=g(x)$$

通解 = 齐次通解 $y_h$ + 一个特解 $y_p$。

**待定系数法**：按 $g$ 的形式猜 $y_p$：

| $g(x)$ | 试探 $y_p$ |
| --- | --- |
| $n$ 次多项式 | $n$ 次待定多项式 |
| $Ae^{kx}$ | $Be^{kx}$ |
| $A\cos\omega x+B\sin\omega x$ | $C\cos\omega x+D\sin\omega x$ |

若试探形式与齐次解重复（**共振**），乘 $x$ 再试；重根情形乘 $x^2$。

**常数变易法**：设 $y_h=C_1y_1+C_2y_2$，把常数换成函数。记 Wronskian $W=y_1y_2'-y_1'y_2$，则

$$y_p=-y_1\int\frac{y_2 g}{W}\,\mathrm dx+y_2\int\frac{y_1 g}{W}\,\mathrm dx$$

它比待定系数法更通用，但计算量更大。

## 方程组与矩阵形式

多个未知函数的一阶方程组可写成

$$\mathbf x' = A\mathbf x,\qquad \mathbf x=\begin{bmatrix}x_1\\ \vdots\\ x_n\end{bmatrix}$$

若 $A$ 可对角化，解由特征值 $\lambda_i$ 与特征向量 $\mathbf v_i$ 给出：

$$\mathbf x(t)=\sum_i c_i e^{\lambda_i t}\mathbf v_i$$

更统一地，定义**矩阵指数**

$$e^{At}=\sum_{n=0}^{\infty}\frac{(At)^n}{n!}$$

则 $\mathbf x(t)=e^{At}\mathbf x(0)$。这个级数定义直接沿用了泰勒展开；实特征值给指数增长/衰减，复特征值给螺旋或中心，零特征值给平衡流形。

> **定义批注：** 矩阵求导、雅可比矩阵、海森矩阵等在方程组与最优估计里会大量出现，但那属于线性代数与矩阵微积分的范畴。本站另开 `linear-algebra/matrix-calculus.md` 专门讲；在惯导 EKF 中，$F=\partial f/\partial x$ 与 $H=\partial h/\partial x$ 正是状态转移与量测函数的雅可比，而这里的 $\mathbf x'=A\mathbf x$ 是它最简的线性特例。

## 数值解法：从泰勒增量展开出发

大多数 ODE 没有初等解，数值方法是主力。全部公式都来自泰勒增量展开：

$$y(t+h)=y(t)+y'(t)h+\frac{y''(t)}{2}h^2+\cdots$$

### 欧拉法

只取一阶项，用 $y'=f(t,y)$ 代入：

$$\boxed{y_{n+1}=y_n+h\,f(t_n,y_n)}$$

局部误差 $O(h^2)$，累积误差 $O(h)$。

### 改进欧拉（Heun 法）

用欧拉法先预报，再用两端斜率的平均校正：

$$y^*=y_n+h f(t_n,y_n)$$

$$y_{n+1}=y_n+\frac h2\big[f(t_n,y_n)+f(t_{n+1},y^*)\big]$$

全局误差 $O(h^2)$。

### 四阶龙格-库塔（RK4）

在一步内取四个斜率的加权平均：

$$k_1=h f(t_n,y_n)$$

$$k_2=h f\left(t_n+\frac h2,\ y_n+\frac{k_1}{2}\right)$$

$$k_3=h f\left(t_n+\frac h2,\ y_n+\frac{k_2}{2}\right)$$

$$k_4=h f(t_n+h,\ y_n+k_3)$$

$$\boxed{y_{n+1}=y_n+\frac{k_1+2k_2+2k_3+k_4}{6}}$$

局部误差 $O(h^5)$，全局误差 $O(h^4)$。它的推导思想是"用多点采样模拟高阶泰勒项"，不用真的计算二阶以上导数。

### 算例与误差

初值问题 $y'=y,\ y(0)=1$，精确解 $y=e^x$。取 $h=0.5$，欧拉迭代 $y_{n+1}=y_n(1+h)=1.5\,y_n$：

| $x$ | 0 | 0.5 | 1 | 1.5 | 2 |
| --- | --- | --- | --- | --- | --- |
| 欧拉 | 1 | 1.5 | 2.25 | 3.375 | 5.0625 |
| 精确 $e^x$ | 1 | 1.6487 | 2.7183 | 4.4817 | 7.3891 |

<figure><img src="/images/applied-math/ode-euler-method.svg" alt="初值 y 零等于一、步长零点五时，欧拉折线逐步低估指数函数。"/><figcaption>欧拉法每步沿当前切线走，曲线向上弯时折线必然低估；步长越大，低估越明显。</figcaption></figure>

到 $x=2$ 时相对误差约 31%，把步长减半可明显改善。这正体现了全局误差 $O(h)$ 的含义。

> **定义批注：** 步长不是越小越好：太小会增加舍入误差和计算量。另一类困难是**刚性方程**（如 $y'=-1000y$），显式欧拉法要求 $h<2/1000$ 才稳定，否则数值解振荡发散——这与截断误差无关，是稳定性问题，需要隐式方法。

## 常见误区

- 分离变量时漏掉 $h(y)=0$ 的常数解。
- 求积分因子时把积分常数也写进 $\mu$，造成符号混乱。
- 二阶特征根为重根时只写一个解 $e^{rx}$，丢掉 $xe^{rx}$。
- 待定系数法遇到共振不乘 $x$，导致方程无解。
- 把"局部误差阶"和"全局误差阶"混为一谈：欧拉法局部 $O(h^2)$、全局 $O(h)$。
- 认为步长越小精度一定越高，忽略舍入误差与刚性稳定性。
- 把 $y'=f(t,y)$ 的 $f$ 与 $y'=ky$ 的常数 $k$ 混为一谈。

## 知识脉络

1. **基本概念**：阶、线性、初值问题；存在唯一性靠利普希茨条件（中值定理推论）；
2. **方向场**：不解方程先看斜率分布与平衡解；
3. **可分离变量**：积分两边；记得补常数解；
4. **一阶线性**：乘积分因子 $(μy)'=μq$；
5. **二阶常系数**：特征方程三种根型；欧拉公式把复根化为实解；
6. **非齐次**：通解 = 齐次通解 + 特解；待定系数与常数变易；
7. **方程组**：$\mathbf x'=A\mathbf x$，矩阵指数 $e^{At}$ 来自泰勒级数；
8. **数值方法**：欧拉 $O(h)$ → Heun $O(h^2)$ → RK4 $O(h^4)$；稳定性独立于精度。

**解析解法给公式，数值方法给答案，方向场给直觉。**

## 练习

<details><summary>参考答案</summary>

1. 解 $y'=3y,\ y(0)=2$。
   $y=2e^{3x}$。

2. 解 $y'+y=e^{2x}$。
   $\mu=e^x$，$y=e^{-x}\int e^{3x}\mathrm dx=\frac15e^{2x}+Ce^{-x}$。

3. 解 $y''-5y'+6y=0$。
   特征根 $2,3$，通解 $y=C_1e^{2x}+C_2e^{3x}$。

4. 解 $y''+4y=0$。
   特征根 $\pm2\mathrm i$，通解 $y=C_1\cos2x+C_2\sin2x$。

5. 用欧拉法 $h=0.25$ 求 $y'=y,\ y(0)=1$ 在 $x=0.5$ 的近似值。
   两步：$y_1=1.25$，$y_2=1.5625$；精确值 $e^{0.5}\approx1.6487$。

</details>

## 向前连接

- **拉普拉斯变换**：把微分方程变成代数方程，特别适合分段强制项与脉冲输入；
- **偏微分方程**：热方程、波动方程用分离变量化为常微分方程；
- **矩阵微积分与 EKF**：雅可比矩阵把非线性系统在当前状态局部线性化，正是 $\mathbf x'=A\mathbf x$ 的推广；
- **数值分析**：稳定性、刚性方程、自适应步长与辛积分器。
