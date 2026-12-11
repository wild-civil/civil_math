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

:::tip[交互工具]

打开[方向场与积分曲线](/tools/ode-direction-field/)：输入 $y'=f(x,y,a)$，观察斜率场，点击画布生成 RK4 积分曲线。

:::

## 什么是微分方程？

**微分方程**：含有未知函数及其导数（或微分）的方程。

- **常微分方程（ODE）**：未知函数只依赖一个自变量。
- **偏微分方程（PDE）**：未知函数依赖多个自变量（含偏导）。

这一篇只处理 ODE。

**例子**：

- $y'=ky$ —— 人口增长、放射性衰变；
- $y''+\omega^2y=0$ —— 简谐振动；
- $\dfrac{\mathrm dy}{\mathrm dx}=\dfrac{x+y}{x-y}$ —— 一类一阶方程。

**解**：代入方程后使等式恒成立的函数 $y=f(x)$。

- 代数方程求的是**数**，微分方程求的是**函数**；
- 一个微分方程通常有无穷多个解，组成解族；
- 一条解曲线也叫**积分曲线**，它在每一点的切线斜率由方程右端规定。

<details><summary>查看提示与解答：验证一个函数是不是解</summary>

**提示**：验证解不需要"解出来"，只要把函数及其导数代回原方程，看等式是否恒成立，再检查初始条件。

**例**：验证 $y=Ce^{kx}$ 是 $y'=ky$ 的解。

求导：$y'=Cke^{kx}$。右端：$ky=kCe^{kx}$。两者相等，且对任意常数 $C$ 成立。若再加初值 $y(0)=y_0$，代入得 $C=y_0$，故特解 $y=y_0e^{kx}$。

</details>

:::tip[本文速览]{fold}

1. **这篇解决什么问题**　从 $y'=ky$ 出发，建立微分方程基本概念，学会一阶可分离变量、一阶线性、二阶常系数方程，并理解欧拉法与 RK4 的误差阶。

2. **核心定义**　微分方程的未知量是函数；阶数看最高阶导数；线性看未知量及其导数是否一次且不相乘；齐次线性方程是 $L[y]=0$；初值问题还要给初始条件。

3. **关键公式**　一阶线性 $y'+p(x)y=q(x)$ 的积分因子 $\mu=e^{\int p(x)\mathrm dx}$；二阶常系数特征方程 $ar^2+br+c=0$；欧拉法 $y_{n+1}=y_n+h f(t_n,y_n)$；$p$ 阶方法全局误差 $O(h^p)$。

4. **一条小例子**　$y'=y+1$ 的齐次解是 $Ce^x$，特解是 $-1$，所以通解 $y=Ce^x-1$；这正体现「通解 = 齐次通解 + 特解」。

5. **常见误区**　非齐次不等于非线性；$y'=F(y/x)$ 的齐次与 $L[y]=0$ 的齐次不同；欧拉法局部误差 $O(h^2)$、全局误差 $O(h)$；存在唯一性还要求利普希茨条件。

6. **数值方法线索**　欧拉法沿切线走，步长越大越容易偏离；Heun 法先预测再校正；RK4 用四个斜率加权，全局误差 $O(h^4)$。

7. **后续连接**　通向[拉普拉斯变换](/knowledge/applied-math/laplace-transforms/)、[动力系统](/knowledge/applied-math/dynamical-systems/)、[数值分析](/knowledge/applied-math/numerical-analysis/)与[矩阵求导与矩阵微分](/knowledge/linear-algebra/matrix-calculus/)。

:::

## 引子：从 y′ = ky 开始

微分方程说的是：**未知量不是数，而是函数；已知的是它的导数与自身之间的关系**。求微分方程的解，本质是"已知变化规律，反推原来的函数"——从这个意义上说，它是积分的继续。

最简单的例子

$$\frac{\mathrm dy}{\mathrm dt}=ky$$

描述"变化率与当前量成正比"：人口增长、放射性衰变、复利、电容充放电，本质都是它。我们已经知道它的解是 $y=Ce^{kt}$——指数对数篇里从复利极限走到 $\mathrm e^x$，这里反过来：已知导数的规律，求原来的函数。

这一篇按"解析解法 → 定性分析 → 数值解法"三条线展开。解析解法能给出精确公式，但只覆盖特殊类型；数值解法适用范围广，是工程与仿真的主力；定性分析则在不解方程的情况下先看懂解的行为。

## 基本概念

1. **阶**：方程中出现的最高阶导数的阶数。
   - $y'+xy=0$：一阶；
   - $y''+y'=x$：二阶。
2. **线性 / 非线性**：未知函数 $y$ 及其各阶导数都是一次幂、且彼此不相乘，就是线性；否则非线性。
   - 线性：$a_n(x)y^{(n)}+\cdots+a_1(x)y'+a_0(x)y=f(x)$；
   - 非线性：$yy'$、$(y')^2$、$\sin y$；
   - 线性方程适用叠加原理。
3. **齐次 / 非齐次**：线性方程中 $f(x)\equiv0$ 为齐次，否则非齐次。
   - 齐次：$y'+2y=0$；
   - 非齐次：$y'+2y=x$。
4. **通解 / 特解 / 初值**：
   - 通解：含 $n$ 个独立任意常数的解族（$n$ 阶方程）；
   - 特解：给定初值、确定常数后的解；
   - 初值问题（IVP）：$y'=f(x,y),\ y(x_0)=y_0$。
5. **存在唯一性（皮卡–林德勒夫）**：若 $f(t,y)$ 连续且对 $y$ 满足利普希茨条件，则过 $(t_0,y_0)$ 的解在局部存在且唯一。

> **存在与唯一性细节**：利普希茨条件是
> $$|f(t,y_1)-f(t,y_2)|\le L|y_1-y_2|$$
> 若 $\partial f/\partial y$ 在区域内有界，由微分中值定理推论可得利普希茨条件——这是上一篇"中值定理推论"的直接应用。$y'=\sqrt y$ 在 $y=0$ 处不满足利普希茨条件，所以从 $y(0)=0$ 出发可以有无穷多条解。

**最大存在区间**：皮卡–林德勒夫定理只保证**局部**存在唯一解。解能延伸多远取决于右端是否"爆炸"。例 $y'=y^2,\ y(0)=1$，分离变量解得 $y=1/(1-t)$，在 $t\to1^-$ 时趋于无穷，解的最大存在区间是 $(-\infty,1)$。

<details><summary>查看提示与解答：皮卡迭代为什么能构造解</summary>

**提示**：把微分方程写成积分方程 $y(t)=y_0+\int_{t_0}^t f(s,y(s))\,\mathrm ds$，然后逐次把上一轮近似代回右端。

**解答**：从 $y_0(t)\equiv y_0$ 出发，定义

$$y_{n+1}(t)=y_0+\int_{t_0}^{t}f\big(s,y_n(s)\big)\,\mathrm ds$$

若 $f$ 满足利普希茨条件，在足够小的区间上这个迭代序列一致收敛到唯一的解。这就是皮卡–林德勒夫定理的证明思路：$y_{n+1}-y_n$ 每迭代一次就多带一个可控制的小因子，从而收敛。数值里的欧拉法可以看成这个迭代的一次截断。

</details>

> **定义批注**：这里的"齐次"只描述线性方程里有没有不依赖于 $y$ 的 forcing 项，和后面一阶方程 $y'=F(y/x)$ 的"齐次函数"是**两个不同的概念**——中文都叫"齐次"，含义并不一样。

## 两种独立分类：齐次/非齐次与自治/非自治

这两个分类维度经常被混为一谈，但彼此独立。设 $a$ 为常数：

| 项目 | $\dot x=ax$ | $\dot x=at$ |
| --- | --- | --- |
| 类型 | 一阶线性齐次 | 一阶线性非齐次 |
| 是否自治 | 自治（右端不显含 $t$） | 非自治（右端显含 $t$） |
| 解 | $x(t)=Ce^{at}$ | $x(t)=C+\dfrac a2t^2$ |
| 若 $x(0)=x_0$ | $x=x_0e^{at}$ | $x=x_0+\dfrac a2t^2$ |
| 平衡点 | $x=0$ 是平衡点 | $a\ne0$ 时没有平衡点 |
| 行为 | 指数增长或衰减 | 二次函数漂移 |

- $\dot x=ax$ 描述"变化率与当前状态成正比"，解是指数型；
- $\dot x=at$ 描述"变化率只与时间有关"，解是二次型。

> **定义批注：** "齐次/非齐次"看的是线性方程里有没有不依赖未知函数的 forcing 项。$\dot x=at$ 可写成 $\dot x+0\cdot x=at$，forcing 项 $at\not\equiv0$，所以是非齐次。"自治/非自治"看的是右端是否显含时间 $t$：自治系统 $\dot x=f(x)$ 的规律不随时间改变，非自治系统则会。两组概念可以任意组合，例如 $\dot x=x+t$ 是非齐次且非自治，$\dot x=x^2$ 是自治但非线性。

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

> **定义批注：** 分离时除以 $h(y)$ 会丢掉 $h(y)=0$ 的常数解。例如 $y'=y(y-1)$ 除以 $y(y-1)$ 后得到通解，但 $y\equiv0$、$y\equiv1$ 这两个平衡解已经丢失，必须单独补上。另外 $\int\frac{\mathrm dy}{y}=\ln|y|+C$，不是 $\ln y$；$y<0$ 时同样成立。

## 一阶齐次方程：换元化为可分离

若方程右端只依赖比值 $y/x$：

$$\frac{\mathrm dy}{\mathrm dx}=F\left(\frac yx\right)$$

令 $u=\dfrac yx$，即 $y=ux$。由乘积求导

$$y'=u+x\frac{\mathrm du}{\mathrm dx}$$

代入得

$$u+x\frac{\mathrm du}{\mathrm dx}=F(u)\ \Longrightarrow\ \frac{\mathrm du}{F(u)-u}=\frac{\mathrm dx}{x}$$

这就化成了可分离变量方程，积分解出 $u(x)$ 后再代回 $y=ux$。

**例**：$\dfrac{\mathrm dy}{\mathrm dx}=\dfrac{x+y}{x-y}$。右端 $=\dfrac{1+y/x}{1-y/x}$，故 $F(u)=\dfrac{1+u}{1-u}$。于是

$$F(u)-u=\frac{1+u^2}{1-u},\qquad \frac{1-u}{1+u^2}\,\mathrm du=\frac{\mathrm dx}{x}$$

积分得

$$\arctan u-\frac12\ln(1+u^2)=\ln|x|+C,\qquad u=\frac yx$$

> **定义批注：** 这里的"齐次"指 $F$ 是**零次齐次函数**（把 $x,y$ 同时放大 $\lambda$ 倍，右端不变），和线性方程的"齐次/非齐次"不是一回事。若 $F(u)=u$，除式分母为零，此时 $u$ 为常数，即 $y=Cx$ 也是解，不能漏掉。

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

## 恰当方程

把一阶方程写成对称形式

$$M(x,y)\,\mathrm dx+N(x,y)\,\mathrm dy=0$$

若存在函数 $F(x,y)$ 使 $\mathrm dF=M\,\mathrm dx+N\,\mathrm dy$，即 $F_x=M,\ F_y=N$，则方程称为**恰当方程**，解为

$$F(x,y)=C$$

在单连通区域内，判定条件是

$$\boxed{\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}}$$

求法是先对 $x$ 积分：

$$F=\int M\,\mathrm dx+\varphi(y)$$

再令 $F_y=N$ 定出 $\varphi(y)$。

**例**：$(2xy+1)\mathrm dx+(x^2+2y)\mathrm dy=0$。$M_y=2x=N_x$，恰当。

$$F=\int(2xy+1)\mathrm dx=x^2y+x+\varphi(y)$$

$$F_y=x^2+\varphi'(y)=x^2+2y\ \Longrightarrow\ \varphi=y^2$$

故解为 $x^2y+x+y^2=C$。

> **定义批注：** 不恰当方程有时乘一个积分因子 $\mu(x)$ 或 $\mu(y)$ 就变恰当。若 $\dfrac{M_y-N_x}{N}$ 只依赖 $x$，则 $\mu(x)=\exp\!\left(\int\dfrac{M_y-N_x}{N}\mathrm dx\right)$；对 $y$ 的情形类似。一阶线性方程的积分因子正是这一思想的特例。

## 伯努利方程

$$y'+P(x)y=Q(x)y^n,\qquad n\ne0,1$$

$n=0$ 或 $n=1$ 时本来就是线性方程。对一般 $n$，令

$$z=y^{1-n},\qquad z'=(1-n)y^{-n}y'$$

原方程两边乘 $(1-n)y^{-n}$：

$$(1-n)y^{-n}y'+(1-n)P\,y^{1-n}=(1-n)Q$$

即

$$\boxed{z'+(1-n)P(x)z=(1-n)Q(x)}$$

这是关于 $z$ 的一阶线性方程，用积分因子解出 $z$，再取 $y=z^{1/(1-n)}$。

> **定义批注：** 除以 $y^n$ 会丢掉 $y\equiv0$ 这个解（当 $n>0$ 时），要单独检查它是否满足原方程。伯努利方程展示了ODE 的常用策略：**通过换元把非线性方程化为线性方程**。

## 可降阶的高阶方程

有些高阶方程可以通过换元降成一阶：

**（1）$y^{(n)}=f(x)$**：右端只依赖 $x$，直接积分 $n$ 次即可，每次出现一个积分常数。

**（2）缺 $y$：$y''=f(x,y')$**。令 $p=y'$，则 $y''=p'$，方程变成关于 $p(x)$ 的一阶方程

$$p'=f(x,p)$$

解出 $p(x)$ 后再积分一次得 $y$。

**例**：$y''=y'$。令 $p=y'$，得 $p'=p$，故 $p=C_1e^x$，再积分得 $y=C_1e^x+C_2$。

**（3）缺 $x$：$y''=f(y,y')$**。仍令 $p=y'$，但把 $y$ 当作自变量，用链式法则

$$y''=\frac{\mathrm dp}{\mathrm dx}=\frac{\mathrm dp}{\mathrm dy}\frac{\mathrm dy}{\mathrm dx}=p\frac{\mathrm dp}{\mathrm dy}$$

原方程变成 $p\dfrac{\mathrm dp}{\mathrm dy}=f(y,p)$，解出 $p(y)$ 后由 $\mathrm dx=\dfrac{\mathrm dy}{p(y)}$ 再积分。

> **定义批注：** 两类降阶的关键区别是"把谁当自变量"。缺 $y$ 时以 $x$ 为自变量，$y''=p'$；缺 $x$ 时以 $y$ 为自变量，$y''=p\,dp/dy$。混用会直接写错方程。

## 二阶常系数线性方程

### 齐次线性方程的一般理论

对 $n$ 阶齐次线性方程

$$y^{(n)}+a_{n-1}(x)y^{(n-1)}+\cdots+a_0(x)y=0$$

有两条结构性质：

- **叠加原理**：若 $y_1,y_2,\dots,y_n$ 都是解，则任意线性组合 $C_1y_1+\cdots+C_ny_n$ 也是解；
- **解空间是 $n$ 维线性空间**：通解由 $n$ 个线性无关解（**基本解组**）张成。$n$ 阶方程的通解恰好含 $n$ 个任意常数。

判断一组解是否线性无关，用**朗斯基行列式**：

$$W(y_1,\dots,y_n)=\begin{vmatrix}y_1&\cdots&y_n\\ y_1'&\cdots&y_n'\\ \vdots&\ddots&\vdots\\ y_1^{(n-1)}&\cdots&y_n^{(n-1)}\end{vmatrix}$$

在区间内某点 $W\ne0$，则这组解线性无关；$W\equiv0$ 则线性相关。二阶时

$$W=y_1y_2'-y_1'y_2$$

后面常数变易法会直接用到它。

> **定义批注：** 解空间的"维数 = 阶数"依赖系数连续等正则条件。这里先接受这个结构结论，它解释了为什么二阶方程通解必须有两个常数，而不是一个或三个。

### 齐次情形

$$ay''+by'+cy=0$$

尝试 $y=e^{rx}$，代入得**特征方程**

$$ar^2+br+c=0$$

三种情形：

- **互异实根** $r_1\ne r_2$：$y=C_1e^{r_1x}+C_2e^{r_2x}$；
- **重根** $r$：$y=(C_1+C_2x)e^{rx}$（第二个解由降阶法得到）；
- **共轭复根** $r=\alpha\pm i\beta$：$y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。

复根情形用欧拉公式 $e^{\mathrm i\beta x}=\cos\beta x+\mathrm i\sin\beta x$ 把复值解化为实值解——这是指数对数篇里欧拉公式的实际用途；复根为什么成对出现、$\alpha$ 与 $\beta$ 的几何含义，见[复数篇](/knowledge/algebra/complex-numbers/)（本文只讲求解流程，不重复复数基础）。

**重根情形的降阶法推导**：已知一个解 $y_1=e^{rx}$，设第二个解为 $y_2=u(x)y_1$。代入 $ay''+by'+cy=0$：

$$a(u''y_1+2u'y_1'+uy_1'')+b(u'y_1+uy_1')+cuy_1=0$$

把含 $u$ 的项合并，注意 $ay_1''+by_1'+cy_1=0$，剩下

$$a u''y_1+(2ay_1'+by_1)u'=0$$

对重根 $r=-b/(2a)$，有 $y_1'=ry_1$，于是 $2ay_1'+by_1=(2ar+b)y_1=0$，方程化成

$$a y_1 u''=0\ \Longrightarrow\ u''=0$$

取最简的 $u=x$，得第二个线性无关解 $y_2=xe^{rx}$，故通解 $y=(C_1+C_2x)e^{rx}$。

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

## 欧拉方程：变系数化为常系数

形如

$$x^n y^{(n)}+a_{n-1}x^{n-1}y^{(n-1)}+\cdots+a_1xy'+a_0y=f(x)$$

的方程叫**欧拉方程**：每一阶导数的系数恰好是 $x$ 的同次幂。它虽是变系数，却可以化成常系数方程。

令 $x=e^t$（即 $t=\ln x,\ x>0$），记对 $t$ 的导数为点。由链式法则

$$y'=\frac{\mathrm dy}{\mathrm dx}=\frac1x\frac{\mathrm dy}{\mathrm t}=\frac{\dot y}{x}$$

继续求二阶：

$$y''=\frac{\mathrm d}{\mathrm dx}\left(\frac{\dot y}{x}\right)=-\frac{\dot y}{x^2}+\frac1x\cdot\frac{\ddot y}{x}=\frac{\ddot y-\dot y}{x^2}$$

于是

$$\boxed{x y'=\dot y,\qquad x^2y''=\ddot y-\dot y}$$

二阶欧拉方程 $x^2y''+a\,xy'+by=f(x)$ 就变成

$$\ddot y+(a-1)\dot y+by=f(e^t)$$

这是常系数线性方程，用前面的特征方程法解出 $y(t)$，再把 $t=\ln x$ 代回。

**例**：$x^2y''+xy'+y=0$。代入得 $\ddot y-\dot y+\dot y+y=\ddot y+y=0$，解为 $y=C_1\cos t+C_2\sin t$，故

$$y=C_1\cos(\ln x)+C_2\sin(\ln x)$$

> **定义批注：** 换元要求 $x>0$；若需在 $x<0$ 上求解，可令 $t=\ln(-x)$。解里出现 $\ln x$ 是正常的，不是错误。

## 方程组与矩阵形式

多个未知函数的一阶方程组可写成

$$\mathbf x' = A\mathbf x,\qquad \mathbf x=\begin{bmatrix}x_1\\ \vdots\\ x_n\end{bmatrix}$$

若 $A$ 可对角化，解由特征值 $\lambda_i$ 与特征向量 $\mathbf v_i$ 给出：

$$\mathbf x(t)=\sum_i c_i e^{\lambda_i t}\mathbf v_i$$

更统一地，定义**矩阵指数**

$$e^{At}=\sum_{n=0}^{\infty}\frac{(At)^n}{n!}$$

则 $\mathbf x(t)=e^{At}\mathbf x(0)$。这个级数定义直接沿用了泰勒展开；实特征值给指数增长/衰减，复特征值给螺旋或中心，零特征值给平衡流形。

**高阶方程与一阶方程组等价**：令 $y_1=y,\ y_2=y',\dots,y_n=y^{(n-1)}$，则 $n$ 阶方程可化为 $n$ 个一阶方程组成的系统。反过来，某些方程组也可消元为高阶方程。这两个视角在理论分析和数值求解中来回切换。

> **定义批注：** 矩阵求导、雅可比矩阵、海森矩阵等在方程组与最优估计里会大量出现，但那属于线性代数与矩阵微积分的范畴。本站另开 `linear-algebra/matrix-calculus.md` 专门讲；在惯导 EKF 中，$F=\partial f/\partial x$ 与 $H=\partial h/\partial x$ 正是状态转移与量测函数的雅可比，而这里的 $\mathbf x'=A\mathbf x$ 是它最简的线性特例。

## 数值解法：从泰勒增量展开出发

大多数 ODE 没有初等解，数值方法是主力。这些方法可以从两个角度推出来：**泰勒增量展开**和**数值积分**。两条路最后得到同一批公式，但第二种更能看清欧拉法、改进欧拉法、矩形法、梯形法之间的关系。

先把微分方程写成积分形式。由 $y'=f(t,y)$，

$$y(t_{n+1})=y(t_n)+\int_{t_n}^{t_{n+1}} f\big(t,y(t)\big)\,\mathrm dt$$

问题的核心变成：**怎么近似这个定积分**。记 $h=t_{n+1}-t_n$，$f_n=f(t_n,y_n)$。积分学里的求积公式换成 ODE 方法，对应关系如下。

| 求积规则 | 积分近似 | 对应的 ODE 方法 | 局部误差 | 全局阶 |
| --- | --- | --- | --- | --- |
| 左端点矩形 | $h f_n$ | 显式欧拉 | $O(h^2)$ | 1 |
| 右端点矩形 | $h f_{n+1}$ | 隐式欧拉 | $O(h^2)$ | 1 |
| 中点矩形 | $h f(t_n+\frac h2,\,y(t_n+\frac h2))$ | 中点法 | $O(h^3)$ | 2 |
| 梯形 | $\frac h2(f_n+f_{n+1})$ | 隐式梯形 / 显式 Heun | $O(h^3)$ | 2 |
| Simpson | $\frac h6(f_n+4f_{n+1/2}+f_{n+1})$ | RK4 的原型 | $O(h^5)$ | 4 |

**左矩形 → 欧拉法**：把积分近似成左端点高度乘宽度，且用已知近似值 $y_n$ 代替 $y(t_n)$：

$$y_{n+1}=y_n+h f_n$$

这是显式欧拉。它只取区间起点的信息，所以曲线向上弯时必然低估（向下弯时必然高估）。

**右矩形 → 隐式欧拉**：改用右端点高度 $f_{n+1}=f(t_{n+1},y_{n+1})$：

$$y_{n+1}=y_n+h f(t_{n+1},y_{n+1})$$

右端含未知量，需要解方程——这就是隐式方法。它对衰减型刚性问题稳定得多。

**梯形 → 改进欧拉（Heun）**：梯形公式把两端斜率取平均：

$$y_{n+1}=y_n+\frac h2\big[f(t_n,y_n)+f(t_{n+1},y_{n+1})\big]$$

但 $y_{n+1}$ 未知。一种办法是直接解这个隐式方程（隐式梯形法，A-稳定）；另一种办法是先用欧拉法**预报**一个值 $\tilde y_{n+1}=y_n+h f_n$，再把它代入右端**校正**：

$$y_{n+1}=y_n+\frac h2\big[f_n+f(t_{n+1},\tilde y_{n+1})\big]$$

这就是**改进欧拉法**，也叫**显式梯形法**或 **Heun 法**。所以"改进"指的是：把欧拉的左矩形换成梯形，只多用一次函数求值，就把全局精度从 $O(h)$ 提到 $O(h^2)$。

**中点矩形 → 中点法**：用区间中点高度近似积分，中点处的 $y$ 再用半步欧拉估计：

$$y_{n+1}=y_n+h\,f\left(t_n+\frac h2,\ y_n+\frac h2 f_n\right)$$

这也是二阶方法，和 Heun 同阶，但只在中点取斜率。

**Simpson → RK4**：当 $f$ 只依赖 $t$ 时，Simpson 公式给出

$$y_{n+1}=y_n+\frac h6\big[f(t_n)+4f(t_n+\tfrac h2)+f(t_{n+1})\big]$$

RK4 的四个 $k_i$ 正是把这里的三个采样点推广到 $f$ 依赖 $y$ 的情形：用前一级的斜率估计中点处的 $y$，再在中点取斜率，最后加权平均。当 $f$ 与 $y$ 无关时，$k_2=k_3=h f(t_n+\frac h2)$，$k_4=h f(t_{n+1})$，RK4 就**精确退化为 Simpson 公式**。

> **定义批注：** "矩形法"不是某一个固定方法，而是一族：左矩形、右矩形、中点矩形分别给出不同方法。欧拉法对应**左矩形**这一点很重要——它解释了为什么欧拉法在曲线弯曲时系统性偏差，也解释了为什么换用对称的梯形公式就能白白提高一阶。

从泰勒展开角度看，同一件事是：左矩形只匹配到 $y'$ 项，梯形匹配到 $y''$ 项，Simpson 匹配到四阶；求积公式的精度阶数直接决定 ODE 方法的阶数。两条推导路线完全一致。

下面仍从泰勒增量展开出发，把每个方法写成可直接实现的公式：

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

### 局部误差与全局误差

两种"误差口径"容易混淆：

- **单步（局部截断）误差**：假设第 $n$ 步的值完全准确，只算这一步引入的误差。$p$ 阶方法的单步误差是 $O(h^{p+1})$；
- **全局误差**：从初始条件一路走到目标点，所有单步误差累积后的总误差，$p$ 阶方法是 $O(h^p)$。

所以欧拉法单步 $O(h^2)$、全局 $O(h)$；RK4 单步 $O(h^5)$、全局 $O(h^4)$。步长减半时，全局误差大约降为 $2^{-p}$：欧拉减半，RK4 降到约 $1/16$。

### 放大因子：用指数方程验证阶数

取检验方程 $y'=\lambda y$，记 $z=h\lambda$。精确解一步的放大因子是 $e^z$。各方法给出的放大因子 $R(z)$ 可以直接算出来：

- 欧拉：$y_{n+1}=y_n+h\lambda y_n=(1+z)y_n$，故 $R(z)=1+z$；
- Heun：预报 $\tilde y=y_n(1+z)$，校正 $y_{n+1}=y_n+\frac h2(\lambda y_n+\lambda\tilde y)$，得 $R(z)=1+z+\frac{z^2}{2}$；
- RK4：按四个 $k_i$ 逐项代入，加权相加后

$$\frac{k_1+2k_2+2k_3+k_4}{6}=y_n\left(z+\frac{z^2}{2}+\frac{z^3}{6}+\frac{z^4}{24}\right)$$

故

$$R(z)=1+z+\frac{z^2}{2}+\frac{z^3}{6}+\frac{z^4}{24}$$

与 $e^z=1+z+\frac{z^2}{2}+\frac{z^3}{6}+\frac{z^4}{24}+\frac{z^5}{120}+\cdots$ 比较：欧拉匹配到一阶，Heun 到二阶，RK4 到四阶，第一处差异都是下一个阶次的项。**阶数不是凭感觉说的，是把 $R(z)$ 与 $e^z$ 的泰勒级数逐项比对出来的。**

> **定义批注：** $R(z)$ 也决定数值稳定性：若 $|R(z)|>1$，哪怕精确解在衰减，数值解也会被放大。欧拉对实负 $z$ 的稳定区间是 $[-2,0]$，RK4 约为 $[-2.785,0]$。

### 步长自适应与误差估计

固定步长很浪费：解变化剧烈时需要小步，平缓时可以用大步。常用两种误差估计：

1. **步长加倍法**：用步长 $h$ 走一步，再用两个 $h/2$ 走两步，两者之差给出误差估计。若误差超标，按
   $$h_{\text{new}}=h\left(\frac{\text{tol}}{\text{err}}\right)^{1/(p+1)}$$
   缩小步长重算；
2. **嵌入法**：像 RK45（Dormand–Prince）那样，同一组函数求值同时给出四阶和五阶结果，两者之差就是误差估计，几乎不增加额外求值次数。这就是主流求解器默认方法的来源。

### 刚性方程与隐式方法

**刚性**指系统里同时存在快慢差别极大的时间尺度。典型例子 $y'=-1000y$：精确解迅速衰减，但显式欧拉的稳定条件是 $h<2/1000$，被迫取极小步长。

**隐式欧拉**改用右端的未来值：

$$y_{n+1}=y_n+h f(t_{n+1},y_{n+1})$$

对 $y'=-1000y$，得 $y_{n+1}=\dfrac{y_n}{1+1000h}$，任何正步长都稳定。代价是每一步要解一个（通常是非线性的）方程，需要用牛顿法迭代——这正是"稳定性换计算量"。隐式欧拉对 $\operatorname{Re}z<0$ 全稳定，称为 **A-稳定**。

### 多步法

单步法只用到 $y_n$；多步法保留历史值，效率更高：

- **二步 Adams–Bashforth（显式）**：
  $$y_{n+2}=y_{n+1}+\frac h2\big(3f_{n+1}-f_n\big)$$
- **梯形法 / 二步 Adams–Moulton（隐式）**：
  $$y_{n+1}=y_n+\frac h2\big(f_n+f_{n+1}\big)$$

实际常用**预测-校正**：先用显式公式预报 $y_{n+1}^*$，再代入隐式公式校正一次。多步法的缺点是"不能自启动"——开头几步要用单步法（如 RK4）先造出历史值。

### 方法对照

| 方法 | 全局阶 | 每步函数求值 | 实负轴稳定区间 | 适合场景 |
| --- | --- | --- | --- | --- |
| 欧拉 | 1 | 1 | $[-2,0]$ | 教学、粗估 |
| Heun | 2 | 2 | $[-2,0]$ | 低精度要求 |
| RK4 | 4 | 4 | 约 $[-2.785,0]$ | 通用默认选择 |
| 隐式欧拉 | 1 | 每步迭代 | $(-\infty,0]$（A-稳定） | 刚性系统 |
| Adams–Bashforth 2 | 2 | 1 | $(-1,0)$ | 平滑问题的批量推进 |
| Adams–Moulton 2 | 2 | 每步迭代 | A-稳定 | 预测-校正组合 |

> **定义批注：** "阶数高"不等于"任何问题都更快"。刚性问题用高阶显式方法仍会被稳定性拖死；非光滑右端（含绝对值、碰撞）会让高阶方法的阶数失效，此时低阶方法反而更稳。

## 稳定性与相图：不求解也能判断行为

定性分析关心的是解的**长期行为**，而不是显式公式。

**自治系统** $\mathbf y'=\mathbf f(\mathbf y)$（右端不显含时间）中，满足

$$\mathbf f(\mathbf y^*)=0$$

的点叫**平衡点**：若初始状态恰在 $\mathbf y^*$，解就一直停在那里。

在平衡点附近做一阶线性化，雅可比矩阵

$$J=\left.\frac{\partial \mathbf f}{\partial \mathbf y}\right|_{\mathbf y^*}$$

的特征值决定局部稳定性：

- 所有特征值的实部都 $<0$：渐近稳定；
- 存在实部 $>0$ 的特征值：不稳定；
- 出现纯虚特征值：线性系统给中心，非线性系统需要更高阶信息才能判断。

若所有特征值实部都不为零（称**双曲平衡点**），Hartman–Grobman 定理保证非线性系统在平衡点附近的轨线拓扑与线性化一致。

二维系统可画**相图**：在 $(y_1,y_2)$ 平面上画向量场，看轨线走向。常见类型有结点、鞍点、焦点、中心。参数变化还可能让平衡点个数或稳定性突变，这就是**分岔**；更复杂的系统会出现**混沌**（洛伦兹系统、逻辑斯蒂映射）。

> **定义批注：** "纯虚根 = 中心"只对线性系统严格成立。非线性系统有纯虚特征值时可能是中心也可能是焦点，要看高阶项——这正是线性化方法的局限。

## 应用领域速览

- **物理**：牛顿第二定律 $m\ddot x=F(x,\dot x,t)$；阻尼弹簧 $\ddot x+2\zeta\omega\dot x+\omega^2x=0$；RLC 电路 $L\ddot q+R\dot q+\frac qC=V(t)$；
- **生物**：逻辑斯蒂种群模型；SIR 传染病模型（方程组）；
- **化学**：反应动力学常导致刚性方程组；
- **金融**：利率模型；Black–Scholes 是 PDE，但分离变量后仍回到 ODE；
- **机器学习与控制**：梯度流 $\dot\theta=-\nabla L(\theta)$，梯度下降是它的离散版；卡尔曼滤波、最优控制；
- **几何**：测地线方程由变分导出 ODE；曲率流、平均曲率流。

**一条主线**：求"未知函数"本质是反导数；线性方程靠叠加原理与特征根；非线性靠换元、数值或定性分析。ODE 是连接微积分与真实动态系统的桥梁。

## 例题精讲

下面每题把题目写在外面，建议先自己动手，再展开提示与解答。

**例 1**：求解逻辑斯蒂方程 $\dfrac{\mathrm dP}{\mathrm dt}=rP\left(1-\dfrac PK\right)$，并说明 $t\to\infty$ 时的行为。

<details><summary>查看提示与解答</summary>

**提示**：$rP(1-P/K)$ 是关于 $P$ 的乘积，适合分离变量；分开后分母是 $P(K-P)$，用部分分式。

**解答**：

$$\frac{\mathrm dP}{\mathrm dt}=rP\left(1-\frac PK\right)=\frac{rP(K-P)}{K}$$

分离：

$$\frac{K\,\mathrm dP}{P(K-P)}=r\,\mathrm dt$$

部分分式 $\dfrac{K}{P(K-P)}=\dfrac1P+\dfrac1{K-P}$，积分得

$$\ln|P|-\ln|K-P|=rt+C\ \Longrightarrow\ \frac{P}{K-P}=Ae^{rt}$$

解出

$$P(t)=\frac{K}{1+\left(\frac{K}{P_0}-1\right)e^{-rt}}$$

当 $t\to\infty$ 时 $P\to K$；$t\to-\infty$ 时 $P\to0$。$\frac K2$ 处增长最快。

</details>

**例 2**：求解一阶方程 $y'=\dfrac{x+y}{x-y}$。

<details><summary>查看提示与解答</summary>

**提示**：右端可写成 $F(y/x)$，令 $u=y/x$，用 $y'=u+xu'$。

**解答**：$y'=\dfrac{x+y}{x-y}=\dfrac{1+y/x}{1-y/x}$，故 $F(u)=\dfrac{1+u}{1-u}$。

$$F(u)-u=\frac{1+u^2}{1-u}\ \Longrightarrow\ \frac{1-u}{1+u^2}\,\mathrm du=\frac{\mathrm dx}{x}$$

积分：

$$\arctan u-\frac12\ln(1+u^2)=\ln|x|+C,\qquad u=\frac yx$$

此外 $F(u)=u$ 无解，所以没有漏掉 $y=Cx$ 型的解。

</details>

**例 3**：求解 $y'+y=x$，并验证结果。

<details><summary>查看提示与解答</summary>

**提示**：写成 $y'+P(x)y=Q(x)$，积分因子 $\mu=e^{\int P\,\mathrm dx}$。

**解答**：$P=1$，$\mu=e^x$：

$$(e^x y)'=x e^x\ \Longrightarrow\ e^x y=xe^x-e^x+C$$

$$y=x-1+Ce^{-x}$$

检验：$y'=1-Ce^{-x}$，右端 $x-y=x-(x-1+Ce^{-x})=1-Ce^{-x}$，相等。

</details>

**例 4**：判断并求解 $(2xy+1)\mathrm dx+(x^2+2y)\mathrm dy=0$。

<details><summary>查看提示与解答</summary>

**提示**：先算 $M_y$ 与 $N_x$ 是否相等，再对 $M$ 积分并补 $\varphi(y)$。

**解答**：$M_y=2x=N_x$，恰当。对 $x$ 积分：

$$F=x^2y+x+\varphi(y)$$

令 $F_y=x^2+\varphi'(y)=x^2+2y$，得 $\varphi=y^2$。故解为

$$x^2y+x+y^2=C$$

</details>

**例 5**：求解 $y'+\dfrac1x y=xy^2\ (x>0)$，并指出是否漏解。

<details><summary>查看提示与解答</summary>

**提示**：$n=2$，令 $z=y^{1-2}=y^{-1}$，方程化为关于 $z$ 的线性方程。

**解答**：两边乘 $-y^{-2}$：

$$-y^{-2}y'-\frac1x y^{-1}=-x$$

即

$$z'-\frac1x z=-x$$

积分因子 $\mu=e^{-\ln x}=1/x$：

$$\left(\frac zx\right)'=-1\ \Longrightarrow\ \frac zx=-x+C\ \Longrightarrow\ z=Cx-x^2$$

故

$$y=\frac{1}{Cx-x^2}$$

另外 $y\equiv0$ 也是原方程的解（当 $n>0$ 时除以 $y^n$ 会丢掉它）。

</details>

**例 6**：求解初值问题 $y''-4y'+4y=0,\ y(0)=1,\ y'(0)=0$。

<details><summary>查看提示与解答</summary>

**提示**：特征方程有重根时通解是 $(C_1+C_2x)e^{rx}$，再用初值定常数。

**解答**：$r^2-4r+4=(r-2)^2=0$，重根 $r=2$：

$$y=(C_1+C_2x)e^{2x},\qquad y'=(C_2+2C_1+2C_2x)e^{2x}$$

由 $y(0)=1$ 得 $C_1=1$；由 $y'(0)=0$ 得 $C_2+2=0$，故 $C_2=-2$。

$$y=(1-2x)e^{2x}$$

</details>

**例 7**：用 RK4 对 $y'=y,\ y(0)=1$ 取 $h=0.5$ 手算一步，并与精确值比较。

<details><summary>查看提示与解答</summary>

**提示**：$y'=y$ 时 $f(t,y)=y$，逐步算 $k_1,k_2,k_3,k_4$，每步只用上一步的结果。

**解答**：

$$k_1=h f(0,1)=0.5$$

$$k_2=h f(0.25,\ 1+k_1/2)=0.5\times1.25=0.625$$

$$k_3=h f(0.25,\ 1+k_2/2)=0.5\times1.3125=0.65625$$

$$k_4=h f(0.5,\ 1+k_3)=0.5\times1.65625=0.828125$$

$$y_1=1+\frac{k_1+2k_2+2k_3+k_4}{6}=1+\frac{3.890625}{6}=1.6484375$$

精确值 $e^{0.5}\approx1.648721$，误差约 $2.8\times10^{-4}$。同样一步的欧拉法给 $1.5$，误差约 $0.149$——RK4 的精度优势非常明显。

</details>

**例 8**：对 $y'=-1000y$，比较显式欧拉与隐式欧拉在 $h=0.01$ 下的稳定性。

<details><summary>查看提示与解答</summary>

**提示**：对 $y'=\lambda y$ 看放大因子是否超过 1。

**解答**：显式欧拉：$y_{n+1}=y_n+h(-1000y_n)=(1-1000h)y_n$。若 $h=0.01$，放大因子 $=1-10=-9$，每一步把误差放大 9 倍并交替变号，必然发散。稳定要求 $|1-1000h|<1$，即 $h<0.002$。

隐式欧拉：$y_{n+1}=y_n-1000h\,y_{n+1}$，故 $y_{n+1}=\dfrac{y_n}{1+1000h}$。取 $h=0.01$ 时放大因子 $=1/11$，稳定且定性正确。这就是刚性问题必须用隐式方法的理由。

</details>

## 常见误区

- 分离变量时漏掉 $h(y)=0$ 的常数解。
- 求积分因子时把积分常数也写进 $\mu$，造成符号混乱。
- 二阶特征根为重根时只写一个解 $e^{rx}$，丢掉 $xe^{rx}$。
- 待定系数法遇到共振不乘 $x$，导致方程无解。
- 把"局部误差阶"和"全局误差阶"混为一谈：欧拉法局部 $O(h^2)$、全局 $O(h)$。
- 认为步长越小精度一定越高，忽略舍入误差与刚性稳定性。
- 把 $y'=f(t,y)$ 的 $f$ 与 $y'=ky$ 的常数 $k$ 混为一谈。

## 知识脉络

1. **基本概念**：ODE/PDE、阶、线性、齐次/非齐次、自治/非自治；解可代回验证；存在唯一性靠利普希茨条件（中值定理推论），皮卡迭代构造解，最大存在区间可能有限；
2. **方向场**：不解方程先看斜率分布与平衡解；
3. **一阶解析解法**：可分离变量（补常数解）、齐次方程换元 $u=y/x$、一阶线性积分因子、恰当方程、伯努利换元；
4. **降阶**：缺 $y$ 令 $p=y'$，缺 $x$ 用 $y''=p\,dp/dy$；
5. **高阶线性理论**：叠加原理、$n$ 维解空间、朗斯基行列式；
6. **二阶常系数**：特征方程三种根型，重根由降阶法补第二个解，欧拉公式把复根化为实解；
7. **非齐次**：通解 = 齐次通解 + 特解；待定系数与常数变易；
8. **欧拉方程**：令 $x=e^t$ 化为常系数；
9. **方程组**：$\mathbf x'=A\mathbf x$，矩阵指数 $e^{At}$ 来自泰勒级数；高阶方程可化为一阶方程组；
10. **数值方法**：欧拉 $O(h)$ → Heun $O(h^2)$ → RK4 $O(h^4)$；用放大因子 $R(z)$ 验证阶数，步长自适应靠误差估计；稳定性区域独立于精度，刚性问题需隐式方法；多步法用历史值提速；
11. **定性分析**：平衡点、雅可比线性化、特征值判稳、相图与分岔。

**解析解法给公式，数值方法给答案，方向场给直觉。**

## 练习

1. 解 $y'=3y,\ y(0)=2$。
2. 解 $y'+y=e^{2x}$。
3. 解 $y''-5y'+6y=0$。
4. 解 $y''+4y=0$。
5. 用欧拉法 $h=0.25$ 求 $y'=y,\ y(0)=1$ 在 $x=0.5$ 的近似值。

<details><summary>查看答案</summary>

1. $y=2e^{3x}$。

2. $\mu=e^x$，$y=e^{-x}\int e^{3x}\mathrm dx=\frac15e^{2x}+Ce^{-x}$。

3. 特征根 $2,3$，通解 $y=C_1e^{2x}+C_2e^{3x}$。

4. 特征根 $\pm2\mathrm i$，通解 $y=C_1\cos2x+C_2\sin2x$。

5. 两步：$y_1=1.25$，$y_2=1.5625$；精确值 $e^{0.5}\approx1.6487$。

</details>

## 向前连接

- **术语辨析**：「齐次/非齐次」「线性/非线性」「次/幂/阶」的统一说明，见[概念辨析：齐次、线性、次、幂与阶](/knowledge/foundations/classification-terms/)。

- **拉普拉斯变换**：把微分方程变成代数方程，特别适合分段强制项与脉冲输入；
- **偏微分方程**：热方程、波动方程用分离变量化为常微分方程；
- **矩阵微积分与 EKF**：雅可比矩阵把非线性系统在当前状态局部线性化，正是 $\mathbf x'=A\mathbf x$ 的推广；
- **数值分析**：稳定性、刚性方程、自适应步长与辛积分器。
