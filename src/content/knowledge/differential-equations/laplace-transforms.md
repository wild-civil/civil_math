---
title: 拉普拉斯变换与线性系统：把微分变成代数
description: 从“如何把求导变成乘法”出发，定义拉普拉斯变换，推导导数与位移性质，用部分分式与卷积求解初值问题，并理解传递函数、冲激响应与极点决定稳定性的工程视角。
stages: [本科]
branches: [微分方程, 应用数学]
level: 进阶
studyTime: 5–6 小时
prerequisites: [常微分方程与数值方法, 积分学：从面积到微积分基本定理, 复数与复平面]
next: [相平面与稳定性, 偏微分方程初步, 信号处理, 控制理论]
previousArticle: applied-math/ode-and-numerics
nextArticle: differential-equations/phase-plane-and-stability
order: 70
status: ready
references:
  - title: MIT OCW 18.03 Differential Equations
    url: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/
    note: 含拉普拉斯变换、卷积、传递函数与二阶系统的完整讲义。
  - title: Jiří Lebl, Notes on Diffy Qs
    url: https://www.jirka.org/diffyqs/
    note: 开放微分方程教材，第 6 章系统讲解拉普拉斯变换与阶跃/冲激响应。
  - title: LibreTexts — Differential Equations
    url: https://math.libretexts.org/Bookshelves/Differential_Equations
    note: 多本开放微分方程教材入口，可查阅拉普拉斯变换表与初值问题例题。
recommendedReading:
  - title: MIT OCW 18.03SC Differential Equations (recitations)
    url: https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/
    note: 配合 18.03 的习题课，适合练部分分式与逆变换的计算。
---

## 引子：能不能让求导变成“乘以 $s$”？

解常微分方程最麻烦的是导数：$y'$、$y''$ 把未知函数和它的变化率缠在一起。如果有一种变换，能把

$$y'(t)\quad\longmapsto\quad sF(s)-y(0)$$

变成代数运算，那么微分方程就变成了关于 $s$ 的代数方程，解出来再“翻回去”即可。

拉普拉斯变换正是这样的工具。它在不同领域有不同面貌：

- 在微分方程里，它是解初值问题的系统方法；
- 在电路与控制里，它把系统写成**传递函数** $H(s)$；
- 在信号处理里，它与傅里叶变换同源，只是多了一个衰减因子 $e^{-\sigma t}$。

本文从定义出发，讲清变换表、导数性质、部分分式与卷积，并解释为什么“极点位置”能一眼看出系统是否稳定。

## 读前须知：符号与基础术语

- $t$ 是时间变量（本文默认 $t\ge0$），$f(t),g(t),y(t),u(t)$ 是时间函数；$f'(t),f''(t)$ 是对 $t$ 的导数，$f(0)$、$f'(0)$ 是初始值。
- $\mathcal L\{f\}$ 表示 $f$ 的拉普拉斯变换，$F(s)=Y(s)=U(s)$ 等是对应的像函数；$s=\sigma+\mathrm i\omega$ 是复变量，$\operatorname{Re}s$ 是它的实部。
- $u(t)$ 是单位阶跃函数（$t\ge0$ 为 $1$，$t<0$ 为 $0$）；$u(t-a)$ 表示 $t=a$ 才“打开”的阶跃；$\delta(t)$ 是单位冲激（狄拉克 $\delta$，一种广义函数，满足 $\int_{-\infty}^{\infty}\delta(t)\phi(t)\,\mathrm dt=\phi(0)$）。
- 卷积记作 $(f*g)(t)=\int_0^tf(\tau)g(t-\tau)\,\mathrm d\tau$；$H(s)=Y(s)/U(s)$ 是**传递函数**；使分母为零的复数称为**极点**，使分子为零的复数为**零点**。
- 积分存在、求和、部分分式这些预备知识来自微积分与复数的基本运算；本篇会反复使用 $\mathrm e^{at}=\cosh at+\sinh at$ 与二次方程求根。

## 定义与基本变换表

:::definition[拉普拉斯变换]

设 $f(t)$ 定义在 $t\ge0$ 上。它的**拉普拉斯变换**定义为

$$F(s)=\mathcal L\{f\}(s)=\int_0^{\infty}e^{-st}f(t)\,\mathrm dt,$$

其中 $s$ 是复参数。使积分收敛的 $s$ 通常位于某个右半平面 $\operatorname{Re}s>\sigma_0$；在这个收敛域内，$F(s)$ 是解析函数。

:::

称 $F(s)$ 为像函数，$f(t)$ 为原函数。变换是线性的：$\mathcal L\{\alpha f+\beta g\}=\alpha F+\beta G$。由定义直接积分可得基本表：

| $f(t)$（$t\ge0$） | $F(s)$ | 收敛域 |
| --- | --- | --- |
| $1$ | $\dfrac1s$ | $\operatorname{Re}s>0$ |
| $t^n$（$n$ 为非负整数） | $\dfrac{n!}{s^{n+1}}$ | $\operatorname{Re}s>0$ |
| $e^{at}$ | $\dfrac1{s-a}$ | $\operatorname{Re}s>\operatorname{Re}a$ |
| $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ | $\operatorname{Re}s>0$ |
| $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ | $\operatorname{Re}s>0$ |
| $t e^{at}$ | $\dfrac1{(s-a)^2}$ | $\operatorname{Re}s>\operatorname{Re}a$ |

后两行可以由 $e^{at}=\cosh at+\sinh at$ 或对 $1/(s-a)$ 求导得到。

## 导数与位移性质

### 导数变乘法

对 $f'$ 分部积分：

$$\mathcal L\{f'\}=\int_0^\infty e^{-st}f'(t)\,\mathrm dt=\left[e^{-st}f(t)\right]_0^\infty+s\int_0^\infty e^{-st}f(t)\,\mathrm dt=sF(s)-f(0).$$

同理，二阶导数

$$\mathcal L\{f''\}=s^2F(s)-sf(0)-f'(0).$$

高阶导数依次类推。这一步是拉普拉斯变换的核心：**初始条件自动进入代数方程**，不需要先求通解再定常数。

### 位移与阶跃

设 $u(t-a)$ 是单位阶跃函数：$t<a$ 时为 $0$，$t\ge a$ 时为 $1$。则

$$\mathcal L\{u(t-a)\}=\frac{e^{-as}}{s},$$

并且有时移性质：若 $f(t)=0$（$t<0$），则

$$\mathcal L\{f(t-a)u(t-a)\}=e^{-as}F(s).$$

因此分段函数常写成“阶跃函数的组合”再逐项查表。

## 解初值问题：两个完整例子

**例 1（无阻尼振动）**：解 $y''+y=0$，$y(0)=1$，$y'(0)=0$。

设 $Y(s)=\mathcal L\{y\}$。对方程取变换：

$$\left[s^2Y-sy(0)-y'(0)\right]+Y=0,$$

代入初始条件得 $(s^2+1)Y=s$，于是

$$Y(s)=\frac{s}{s^2+1}.$$

查表得 $y(t)=\cos t$。

**例 2（受迫一阶系统）**：解 $y'+2y=e^{-t}$，$y(0)=0$。

取变换：

$$sY+2Y=\frac{1}{s+1}\quad\Longrightarrow\quad Y=\frac{1}{(s+1)(s+2)}.$$

做部分分式：

$$\frac{1}{(s+1)(s+2)}=\frac{1}{s+1}-\frac{1}{s+2}.$$

逆变换得

$$y(t)=e^{-t}-e^{-2t}.$$

可以看到，解由两个指数项组成，指数 $-1$ 与 $-2$ 正是两个极点 $s=-1$、$s=-2$；这也预示着下一节要讲的“极点决定行为”。

### 部分分式的一般套路

有理函数 $Y(s)=P(s)/Q(s)$ 先做多项式除法（若分子次数不低），再把分母因式分解：

- 不同实极点 $s=a$：出现 $\dfrac{A}{s-a}$，逆变换为 $Ae^{at}$；
- 重极点 $s=a$（重数 $m$）：出现 $\dfrac{A_k}{(s-a)^k}$，逆变换为 $\dfrac{A_k}{(k-1)!}t^{k-1}e^{at}$；
- 共轭复极点 $s=\alpha\pm\mathrm i\beta$：配方成 $\dfrac{s-\alpha}{(s-\alpha)^2+\beta^2}$ 与 $\dfrac{\beta}{(s-\alpha)^2+\beta^2}$，逆变换为 $e^{\alpha t}\cos\beta t$ 与 $e^{\alpha t}\sin\beta t$。

### 再看二阶系统：极点与振荡

对阻尼振子 $y''+2\zeta\omega y'+\omega^2y=0$，初始条件 $y(0)=1$、$y'(0)=0$，取变换得

$$(s^2+2\zeta\omega s+\omega^2)Y=s+2\zeta\omega,$$

配方 $s^2+2\zeta\omega s+\omega^2=(s+\zeta\omega)^2+\omega_d^2$，其中 $\omega_d=\omega\sqrt{1-\zeta^2}$（欠阻尼 $0<\zeta<1$）。于是

$$Y=\frac{s+\zeta\omega}{(s+\zeta\omega)^2+\omega_d^2}+\frac{\zeta\omega}{\omega_d}\cdot\frac{\omega_d}{(s+\zeta\omega)^2+\omega_d^2}.$$

逆变换得

$$y(t)=\mathrm e^{-\zeta\omega t}\left(\cos\omega_dt+\frac{\zeta\omega}{\omega_d}\sin\omega_dt\right).$$

极点 $s=-\zeta\omega\pm\mathrm i\omega_d$ 的实部 $-\zeta\omega$ 决定衰减快慢，虚部 $\omega_d$ 决定振荡频率。下一篇[相平面与稳定性](/knowledge/differential-equations/phase-plane-and-stability/)会从几何角度重新解释同一对极点。

## 卷积与传递函数

:::definition[卷积]

两个定义在 $t\ge0$ 上的函数 $f,g$ 的**卷积**定义为

$$(f*g)(t)=\int_0^tf(\tau)g(t-\tau)\,\mathrm d\tau.$$

:::

卷积满足交换律、结合律与对加法的分配律。它的拉普拉斯变换满足**卷积定理**：

$$\mathcal L\{f*g\}=F(s)G(s).$$

这不是巧合：如果系统在 $t=0$ 时的初始状态为零，输入为 $u(t)$、输出为 $y(t)$，则线性时不变系统可以写成卷积

$$y(t)=(h*u)(t)=\int_0^t h(\tau)u(t-\tau)\,\mathrm d\tau,$$

其中 $h(t)$ 是系统对单位冲激的响应。取拉普拉斯变换得

$$Y(s)=H(s)U(s),\qquad H(s)=\frac{Y(s)}{U(s)}.$$

$H(s)$ 称为**传递函数**。例如 $y'+2y=u$ 的传递函数为

$$H(s)=\frac{1}{s+2},$$

其冲激响应为 $h(t)=e^{-2t}$，单位阶跃响应为 $y(t)=(1-e^{-2t})/2$。传递函数把“解微分方程”变成“求有理函数 $H(s)$”。

## 极点为什么决定稳定性

把 $H(s)$ 写成最简有理函数，分母的零点称为**极点**（poles），分子的零点称为**零点**。若输入有界，输出是否保持有界，取决于冲激响应 $h(t)$ 是否衰减到零。

对 $H(s)=1/(s+2)$，极点在左半平面 $\operatorname{Re}s<0$，$h(t)=e^{-2t}$ 衰减，系统稳定。若极点变为 $s=+2$，$h(t)=e^{2t}$ 爆炸，系统不稳定。一般地：

- 所有极点都在左半平面 $\operatorname{Re}s<0$：系统**渐近稳定**；
- 有极点在右半平面 $\operatorname{Re}s>0$：系统**不稳定**；
- 有极点在虚轴上（且为单极点）：系统处于边界稳定或振荡不衰减（如无阻尼振子 $1/(s^2+1)$）；
- 虚轴上有重极点会出现 $t\cos\omega t$ 这类增长项，仍然不稳定。

这给工程一个直接判据：不必求出时域解，只要看特征方程 $Q(s)=0$ 的根在复平面的哪一侧。对二阶系统 $s^2+2\zeta\omega_n s+\omega_n^2=0$，参数 $\zeta,\omega_n$ 正对应阻尼比与自然频率——这就是控制理论里常用的二阶系统模型。

## 拉普拉斯变换与傅里叶变换的关系

把 $s=\sigma+\mathrm i\omega$ 代入定义：

$$F(\sigma+\mathrm i\omega)=\int_0^\infty \left[f(t)e^{-\sigma t}\right]e^{-\mathrm i\omega t}\,\mathrm dt.$$

这正好是 $f(t)e^{-\sigma t}$ 的傅里叶变换。也就是说，拉普拉斯变换沿虚轴取值时与傅里叶变换相连；选择 $\sigma$ 相当于先给函数乘一个指数衰减因子，使原本不绝对收敛的函数也能变换。这个视角解释了为什么拉普拉斯变换既能处理增长很快的函数，又能自然引出稳定性判据。

## 常见误区

- **忘记初始条件项**：$\mathcal L\{y'\}=sY-y(0)$，少写 $-y(0)$ 是最高频错误。
- **把变换的乘积当成函数的乘积**：$\mathcal L\{fg\}\ne F(s)G(s)$；乘积对应的是卷积。
- **忽略收敛域**：$1/s$ 和 $1/(s-a)$ 的收敛域不同；讨论逆变换与极点时要清楚所在区域。
- **把冲激响应与阶跃响应当成同一件事**：冲激响应是 $H(s)$ 的逆变换，阶跃响应是 $H(s)/s$ 的逆变换，两者差一个积分。
- **以为“稳定”只看极点实部为负就够**：还需要考虑是否存在纯虚轴上的重极点，以及系统是否最小相位（零点影响响应形状但因果稳定判据只看极点）。
- **把 $u(t)$（阶跃）与 $u(t-a)$ 混淆**：$u(t)$ 是 $t\ge0$ 时为 $1$，$u(t-a)$ 是 $t\ge a$ 时才变为 $1$，后者带来因子 $e^{-as}$。
- **逆变换想当然不唯一**：在合理函数类下拉普拉斯变换是单射，但若把仅在 $t=0$ 处不同的“函数”区分开，需要按几乎处处相等的约定讨论。

## 知识脉络

1. 定义 $F(s)=\int_0^\infty e^{-st}f(t)\,\mathrm dt$，在收敛域内是解析函数；
2. 基本变换表：$1,t^n,e^{at},\sin\omega t,\cos\omega t$；
3. 导数性质：$f'$ 对应 $sF-f(0)$，$f''$ 对应 $s^2F-sf(0)-f'(0)$；
4. 解初值问题：变换 → 代数方程 → 部分分式 → 逆变换；
5. 时移性质处理分段函数，卷积定理把系统响应化为乘积；
6. 传递函数 $H(s)=Y(s)/U(s)$，极点位置决定稳定性；
7. 与傅里叶变换通过 $s=\sigma+\mathrm i\omega$ 相连，为后续傅里叶分析铺路。

## 练习

1. 求 $\mathcal L\{t e^{2t}\}$ 与 $\mathcal L\{e^{-3t}\sin2t\}$。
2. 解 $y''-3y'+2y=0$，$y(0)=1$，$y'(0)=0$。
3. 解 $y''+4y=1$（$t\ge0$），$y(0)=0$，$y'(0)=0$。
4. 求 $y'+2y=u(t)$，$y(0)=0$ 在 $t\ge0$ 的解，并写出传递函数与冲激响应。
5. 利用卷积定理求 $\mathcal L\{f*g\}$ 的逆变换：已知 $F(s)=\frac{1}{s-1}$，$G(s)=\frac{1}{s^2+1}$。
6. 判断系统 $H(s)=\dfrac{1}{s^3+2s^2+s}$ 是否稳定，并说明理由。

<details><summary>展开参考解答</summary>

1. 由 $t e^{at}$ 的变换公式取 $a=2$：$\mathcal L\{t e^{2t}\}=\frac{1}{(s-2)^2}$。由位移性质（$e^{-3t}$ 对应 $s\mapsto s+3$）：$\mathcal L\{e^{-3t}\sin2t\}=\frac{2}{(s+3)^2+4}$。

2. 取变换：$(s^2Y-s)-3(sY-1)+2Y=0$，整理得 $(s^2-3s+2)Y=s-3$，所以
$$Y=\frac{s-3}{(s-1)(s-2)}=\frac{2}{s-1}-\frac{1}{s-2}.$$
故 $y(t)=2e^t-e^{2t}$。检查：$y(0)=1$，$y'(0)=2-2=0$。

3. 取变换：$(s^2+4)Y=\frac1s$，得
$$Y=\frac{1}{s(s^2+4)}=\frac14\left(\frac1s-\frac{s}{s^2+4}\right).$$
逆变换为 $y(t)=\frac14(1-\cos2t)$。

4. $(s+2)Y=\frac1s$，$Y=\frac{1}{s(s+2)}=\frac12\left(\frac1s-\frac{1}{s+2}\right)$，所以 $y(t)=\frac12(1-e^{-2t})$。传递函数 $H(s)=\frac{1}{s+2}$，冲激响应 $h(t)=e^{-2t}$。

5. 由卷积定理，$\mathcal L^{-1}\{FG\}=f*g$，其中 $f(t)=e^t$，$g(t)=\sin t$，所以
$$\mathcal L^{-1}\left\{\frac{1}{(s-1)(s^2+1)}\right\}=\int_0^t e^\tau\sin(t-\tau)\,\mathrm d\tau=\frac12\left(e^t-\cos t-\sin t\right).$$
（也可用部分分式 $\frac{1/2}{s-1}-\frac{s/2+1/2}{s^2+1}$ 得到同样结果。）

6. 分母 $s^3+2s^2+s=s(s+1)^2$，极点为 $s=0$（单极点）与 $s=-1$（二重极点）。虚轴上有一个单极点，其余在左半平面，所以不是渐近稳定，而是边界稳定；若输入含直流分量，输出会出现不衰减项。要严格判断还需看零点与输入类型；从冲激响应看它包含常数项与 $te^{-t}$，不会指数增长但也不会衰减到零。

</details>

## 想一想

1. 为什么拉普拉斯变换要求 $t\ge0$，而傅里叶变换通常在 $(-\infty,\infty)$ 上定义？如果对 $t<0$ 的函数做单边变换，会丢掉什么信息？
2. 解流体热传导方程时，对时间 $t$ 做拉普拉斯变换，会得到关于空间变量 $x$ 的什么方程？这和“把导数变成代数”是同一种思想吗？

<details class="think-fold"><summary>展开提示</summary>

第 1 题想想因果性与初始条件：单边变换把 $t<0$ 的函数视为零，正是“系统在 0 时刻开始响应”的数学表达。第 2 题对 $u_t=\alpha u_{xx}$ 关于 $t$ 取变换，得到 $\alpha U''(x,s)-sU(x,s)=-u(x,0)$，一个关于 $x$ 的二阶常微分方程；这解释了拉普拉斯变换为什么也是解偏微分方程的工具。

</details>

## 向前连接

- **相平面与稳定性**：极点即线性系统的特征值，实部符号决定稳定与振荡方式；
- **偏微分方程初步**：对时间变量做拉普拉斯变换，可把 PDE 化成关于空间变量的 ODE；
- **信号处理**：传递函数、卷积与冲激响应是滤波器设计的核心；
- **控制理论**：PID、根轨迹与频率法都在 $s$ 平面上研究极点位置；
- **常微分方程与数值方法**：时域数值解与频域传递函数是互补的两条路。
