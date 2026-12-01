---
title: 极限：从逼近到严格定义
description: 从数列极限与函数极限出发，建立 ε-N 与 ε-δ 语言，推导极限运算法则、夹逼定理、单调有界定理与两个重要极限。
stages: [本科]
branches: [数学分析, 微积分, 函数]
level: 进阶
studyTime: 5–7 小时
prerequisites: [函数与映射, 实数与数轴, 三角函数与单位圆, 指数与对数函数]
next: [连续性, 导数, 级数, 微分中值定理]
previousArticle: functions/exponential-and-logarithmic
nextArticle: analysis/continuity
order: 45
status: ready
references:
  - title: OpenStax, Calculus Volume 1, 2.2 The Limit of a Function
    url: https://openstax.org/books/calculus-volume-1/pages/2-2-the-limit-of-a-function
    note: 用数值表与图像直观引入极限、单侧极限与无穷极限。
  - title: OpenStax, Calculus Volume 1, 2.3 The Limit Laws
    url: https://openstax.org/books/calculus-volume-1/pages/2-3-the-limit-laws
    note: 极限运算法则、直接代入法与因式分解技巧。
  - title: OpenStax, Calculus Volume 1, 2.5 The Precise Definition of a Limit
    url: https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit
    note: ε-δ 定义的系统引入与证明范例。
  - title: Paul's Online Math Notes — Limits Intro
    url: https://tutorial.math.lamar.edu/Classes/CalcI/LimitsIntro.aspx
    note: 极限概念的直观解释与大量基础例题。
  - title: Paul's Online Math Notes — One-Sided Limits
    url: https://tutorial.math.lamar.edu/Classes/CalcI/OneSidedLimits.aspx
    note: 单侧极限与极限存在的条件。
  - title: OpenStax, Calculus Volume 1, 2.4 Continuity
    url: https://openstax.org/books/calculus-volume-1/pages/2-4-continuity
    note: 极限与连续的衔接，可作为下一篇的前置。
recommendedReading:
  - title: Paul's Online Math Notes — Continuity
    url: https://tutorial.math.lamar.edu/Classes/CalcI/Continuity.aspx
    note: 连续性判定与间断点分类的练习来源。
  - title: OpenStax, Calculus Volume 1, 3.1 Defining the Derivative
    url: https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative
    note: 导数就是用极限定义的瞬时变化率，可提前看到极限的用途。
---

## 引子：为什么需要极限

导数是"当 $\Delta x\to0$ 时差商的极限"，积分是"当分割无限细时黎曼和的极限"，$e$ 是"当 $n\to\infty$ 时 $\left(1+\frac1n\right)^n$ 的极限"。整个微积分都在和"无限逼近"打交道。

早期的直观说法是"当 $x$ 越来越接近 $a$，$f(x)$ 越来越接近 $L$"。这够用，但不够严格：什么叫"越来越接近"？多近算近？柯西给出的 $\varepsilon$–$\delta$ 语言把这句话变成了可以证明的命题。

这一篇先讲数列极限（离散逼近），再讲函数极限（连续逼近），最后给出常用工具。下一篇用同一套语言讲连续性。

## 数列极限

### 定义

数列 $\{a_n\}$ 收敛到 $L$，记作 $\lim_{n\to\infty}a_n=L$，如果对任意 $\varepsilon>0$，存在整数 $N$，使得当 $n>N$ 时

$$|a_n-L|<\varepsilon$$

> **定义批注：** $\varepsilon$ 是"允许的误差"，$N$ 是"从第几项开始足够接近"。注意顺序：**先给定 $\varepsilon$，再找 $N$**。$N$ 通常依赖 $\varepsilon$，$N$ 越大说明收敛越慢。

**例**：证明 $\lim_{n\to\infty}\frac1n=0$。

给定 $\varepsilon>0$，取 $N>\frac1\varepsilon$。当 $n>N$ 时 $\frac1n<\frac1N<\varepsilon$，故 $|1/n-0|<\varepsilon$。∎

### 基本性质

- **唯一性**：收敛数列的极限唯一。若极限同时是 $L_1,L_2$，取 $\varepsilon=|L_1-L_2|/3$ 会推出矛盾。
- **有界性**：收敛数列必有界。
- **四则运算**：若 $a_n\to A,\ b_n\to B$，则

$$\lim(a_n\pm b_n)=A\pm B,\quad \lim(a_nb_n)=AB,\quad \lim\frac{a_n}{b_n}=\frac AB\ (B\ne0)$$

- **夹逼定理**：若 $a_n\le b_n\le c_n$ 且 $a_n\to L,\ c_n\to L$，则 $b_n\to L$。
- **单调有界定理**：单调递增且有上界的数列必收敛；单调递减且有下界也必收敛。这条依赖实数完备性，是分析的核心定理。

## 函数极限

### 直观与定义

$\lim_{x\to a}f(x)=L$ 表示 $x$ 趋近 $a$（但 $x\ne a$）时 $f(x)$ 趋近 $L$。注意：**极限与 $f(a)$ 是否有定义、等于什么无关**。

严格定义：对任意 $\varepsilon>0$，存在 $\delta>0$，使当 $0<|x-a|<\delta$ 时

$$|f(x)-L|<\varepsilon$$

几何读法：给定纵轴上的误差带 $(L-\varepsilon,L+\varepsilon)$，总能在横轴上找到充分窄的窗口 $(a-\delta,a+\delta)$，使窗口内的函数值全部落进误差带。

### 单侧极限与无穷极限

- 右极限 $\lim_{x\to a^+}f(x)=L$：只取 $x>a$；
- 左极限 $\lim_{x\to a^-}f(x)=L$：只取 $x<a$；
- $\lim_{x\to a}f(x)=L$ 当且仅当左右极限都存在且相等。

若 $|f(x)|\to+\infty$，称极限为无穷大——这不是"极限存在且等于无穷"，而是描述无界增长。

### 极限运算法则

若 $\lim f(x)=A,\ \lim g(x)=B$，则

$$\lim\big(f\pm g\big)=A\pm B,\qquad \lim(fg)=AB,\qquad \lim\frac fg=\frac AB\ (B\ne0)$$

还有复合法则：若 $f\to L$ 且外函数 $g$ 在 $L$ 处连续，则 $\lim g(f(x))=g(L)$。

> **定义批注：** 运算法则的前提是**每个参与运算的极限都存在**。$\lim(x\cdot\frac1x)$ 不能直接写成 $(\lim x)(\lim 1/x)$，因为 $\lim_{x\to0}\frac1x$ 不存在。

### 求极限的常用方法

1. **直接代入**：若 $f$ 在 $a$ 处连续（下一篇定义），极限就是 $f(a)$；
2. **因式分解**：$\displaystyle\lim_{x\to1}\frac{x^2-1}{x-1}=\lim_{x\to1}(x+1)=2$；
3. **有理化**：$\displaystyle\lim_{x\to0}\frac{\sqrt{x+1}-1}{x}=\lim_{x\to0}\frac{1}{\sqrt{x+1}+1}=\frac12$；
4. **等价无穷小替换**：见下节；
5. **洛必达法则**：$0/0$ 或 $\infty/\infty$ 型时可在满足条件后对分子分母分别求导。它的证明依赖柯西中值定理，见 [微分中值定理篇](/knowledge/calculus/mean-value-theorems/)。

## 两个重要极限

### 三角极限

$$\boxed{\lim_{x\to0}\frac{\sin x}{x}=1}$$

**证明（夹逼）**：对 $0<x<\frac\pi2$，单位圆上有几何不等式

$$\sin x<x<\tan x$$

（三角形面积 < 扇形面积 < 外切三角形面积）。同除以正数 $\sin x$：

$$1<\frac{x}{\sin x}<\frac1{\cos x}\ \Longrightarrow\ \cos x<\frac{\sin x}{x}<1$$

$x\to0^+$ 时 $\cos x\to1$，夹逼得极限为 1。$x\to0^-$ 时由 $\sin x/x$ 是偶函数同理。

> **定义批注：** 这个极限说明**弧度制**是微积分的自然选择。若用角度制，$\lim_{x\to0}\frac{\sin x^\circ}{x}=\frac\pi{180}$，导数公式会多出因子。

### 自然常数相关极限

$$\boxed{\lim_{n\to\infty}\left(1+\frac1n\right)^n=\mathrm e,\qquad \lim_{x\to0}(1+x)^{1/x}=\mathrm e}$$

第一个来自复利问题，指数对数篇已从二项式展开说明极限存在；第二个由 $x=1/n$ 的连续化得到。它们给出重要等价关系：当 $x\to0$ 时，$\ln(1+x)\sim x$，$\mathrm e^x-1\sim x$。

## 无穷小与阶的比较

若 $\lim\alpha(x)=0$，称 $\alpha$ 为**无穷小量**。比较两个无穷小趋于零的快慢：

- $\alpha=o(\beta)$：若 $\lim\frac{\alpha}{\beta}=0$，$\alpha$ 比 $\beta$ 高阶；
- $\alpha\sim\beta$：若 $\lim\frac{\alpha}{\beta}=1$，两者等价；
- $\alpha=O(\beta)$：若存在常数 $C$ 使 $|\alpha|\le C|\beta|$，$\alpha$ 不比 $\beta$ 高阶地大。

$x\to0$ 时的常用等价无穷小：

| 表达式 | 等价 |
| --- | --- |
| $\sin x,\ \tan x,\ \ln(1+x),\ \mathrm e^x-1$ | $x$ |
| $1-\cos x$ | $\dfrac{x^2}{2}$ |
| $(1+x)^a-1$ | $ax$ |
| $\arcsin x$ | $x$ |

**例**：$\displaystyle\lim_{x\to0}\frac{\sin 3x}{\ln(1+2x)}=\lim_{x\to0}\frac{3x}{2x}=\frac32$。

> **定义批注：** 等价无穷小替换只能在**乘除因子**中做，不能在加减中随意替换。$\sin x-x$ 若把 $\sin x$ 换成 $x$ 会得到 0，但真实极限是更高阶的小量，需要展开到下一阶。

## 常见误区

- 认为 $\lim_{x\to a}f(x)$ 一定等于 $f(a)$：极限与函数值无关；
- 忽略单侧极限：左右极限不等则双侧极限不存在；
- 把 $\infty$ 当成实数参与四则运算；
- 极限不存在时使用运算法则，例如对 $x\to0$ 的 $x\cdot(1/x)$ 拆分求极限；
- 在加减式中滥用等价无穷小替换；
- 认为单调有界定理要求"单调且有界"两个方向的界：递增只需上界，递减只需下界。

## 知识脉络

1. $\varepsilon$–$N$ 定义数列极限；$\varepsilon$–$\delta$ 定义函数极限；
2. 唯一性、有界性、四则运算、夹逼、单调有界；
3. 左右极限决定双侧极限是否存在；
4. $\lim\frac{\sin x}{x}=1$ 与 $\lim(1+1/n)^n=e$ 是后续导数与指数函数的基础；
5. 无穷小的阶与等价替换，是求极限的实用工具；
6. 下一篇用同一套语言定义连续性，再往后定义导数与积分。

## 练习

1. 用 $\varepsilon$–$N$ 定义证明 $\lim_{n\to\infty}\frac{2n+1}{n+1}=2$。
2. 求 $\lim_{x\to0}\dfrac{\tan x-\sin x}{x^3}$。
3. 求 $\lim_{x\to1}\dfrac{x^3-1}{x-1}$。
4. 判断 $\lim_{x\to0}\dfrac{1}{x}$ 是否存在，并说明左右极限。
5. 用等价无穷小求 $\lim_{x\to0}\dfrac{\ln(1+x)-x}{x^2}$。

<details><summary>查看答案</summary>

1. 给定 $\varepsilon>0$，$\left|\frac{2n+1}{n+1}-2\right|=\frac{1}{n+1}$。取 $N>1/\varepsilon$，则 $n>N$ 时小于 $\varepsilon$。

2. $\tan x-\sin x=\sin x\left(\frac1{\cos x}-1\right)=\sin x\cdot\frac{1-\cos x}{\cos x}\sim x\cdot\frac{x^2}{2}$，故极限为 $\frac12$。

3. 因式分解 $x^3-1=(x-1)(x^2+x+1)$，极限为 $3$。

4. 不存在。右极限 $+\infty$，左极限 $-\infty$。

5. $\ln(1+x)=x-\frac{x^2}{2}+o(x^2)$，故分子 $\sim-\frac{x^2}{2}$，极限为 $-\frac12$。

</details>

## 向前连接

- **连续性**：把 $\lim_{x\to a}f(x)=f(a)$ 写成定义，得到介值定理与最值定理；
- **导数**：瞬时变化率就是差商的极限；
- **级数**：数列极限是级数收敛的定义基础；
- **微分中值定理**：洛必达法则与泰勒余项的严格证明都建立在极限语言上。
