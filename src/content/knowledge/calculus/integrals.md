---
title: 积分学：从面积到微积分基本定理
description: 从曲线下面积的黎曼和出发，建立定积分与不定积分，证明微积分基本定理，并展开换元、分部、应用与广义积分。
stages: [高中, 本科]
branches: [数学分析]
level: 进阶
studyTime: 6–8 小时
prerequisites: [导数, 极限初步, 函数, 指数与对数, 三角函数]
next: [微分中值定理, 常微分方程, 多元微积分, 级数]
previousArticle: calculus/derivative-intuition
nextArticle: calculus/mean-value-theorems
order: 40
status: ready
references:
  - title: OpenStax, Calculus Volume 1, 5.1 Approximating Areas
    url: https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas
    note: 用矩形逼近曲线下面积，黎曼和的直观来源。
  - title: OpenStax, Calculus Volume 1, 5.2 The Definite Integral
    url: https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral
    note: 定积分的定义、性质与定向面积。
  - title: OpenStax, Calculus Volume 1, 5.3 The Fundamental Theorem of Calculus
    url: https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus
    note: 变上限积分求导与牛顿-莱布尼茨公式。
  - title: OpenStax, Calculus Volume 1, 5.5 Substitution
    url: https://openstax.org/books/calculus-volume-1/pages/5-5-substitution
    note: 换元积分法与复合函数求导的对应关系。
recommendedReading:
  - title: OpenStax, Calculus Volume 1, 5.4 Integration Formulas and the Net Change Theorem
    url: https://openstax.org/books/calculus-volume-1/pages/5-4-integration-formulas-and-the-net-change-theorem
    note: 积分公式表与净变化定理，适合作为速查。
  - title: OpenStax, Calculus Volume 1, 5.6 Integrals Involving Exponential and Logarithmic Functions
    url: https://openstax.org/books/calculus-volume-1/pages/5-6-integrals-involving-exponential-and-logarithmic-functions
    note: 指数与对数函数的积分，接上前面的函数主线。
---

## 引子：两个看起来无关的问题

**面积问题**：曲线 $y=f(x)$ 与 $x$ 轴、直线 $x=a$、$x=b$ 围成的图形，面积是多少？直线图形好算，曲边图形不好算。

**逆导数问题**：已知 $F'(x)=f(x)$，怎么把 $f$ 还原成 $F$？这是求导的逆运算。

这两个问题看起来一个几何、一个代数，但微积分基本定理告诉我们：它们是同一件事。**面积函数 $F(x)=\int_a^x f(t)\,\mathrm dt$ 的导数恰好是 $f(x)$**。于是求面积不再需要逐个穷竭曲线，只要找到原函数。

这一篇从面积问题出发，建立定积分，证明这条桥梁，再把求导法则逐条"倒过来"变成积分方法。若想系统练计算技巧（换元、分部积分、三角换元、部分分式与定积分对称性），配合[积分技巧：换元、分部积分与部分分式](/knowledge/calculus/integration-techniques/)一起读；把积分推广到平面与空间区域，见[重积分：二重、三重与坐标变换](/knowledge/calculus/multiple-integrals/)。

## 面积问题与黎曼和

设 $f$ 在 $[a,b]$ 上连续且非负。把区间等分为 $n$ 份，每份宽度

$$\Delta x=\frac{b-a}{n}$$

分点为 $x_0=a,x_1,\dots,x_n=b$。在第 $i$ 个小段 $[x_{i-1},x_i]$ 上任取一点 $\xi_i$，用宽 $\Delta x$、高 $f(\xi_i)$ 的矩形近似这一小条曲边梯形的面积：

$$\Delta A_i\approx f(\xi_i)\Delta x$$

把所有矩形加起来：

$$S_n=\sum_{i=1}^{n}f(\xi_i)\Delta x$$

<figure><img src="/images/calculus/riemann-sum.svg" alt="函数曲线下用六个等宽矩形的面积和近似曲线下面积。"/><figcaption>把区间分成 n 份，每份用一个矩形近似；n 越大，矩形总面积越接近真实面积。</figcaption></figure>

当 $n\to\infty$（即 $\Delta x\to0$）时，若这个和的极限存在且与取点 $\xi_i$ 的选择无关，就定义曲线下的面积为

$$A=\lim_{n\to\infty}\sum_{i=1}^{n}f(\xi_i)\Delta x$$

对一般可正可负的 $f$，同样定义**定积分**

$$\boxed{\int_a^b f(x)\,\mathrm dx=\lim_{\Delta x\to0}\sum_{i=1}^{n}f(\xi_i)\Delta x}$$

它表示**有向面积**：$x$ 轴上方为正，下方为负。

> **定义批注：** 为什么取点方式不影响结果？直观上，当每个小段缩到很窄时，$f$ 在小段内几乎不变，取左端、右端还是中点，差别被 $\Delta x$ 压到趋于 0。严格证明要用到一致连续性（闭区间上的连续函数必然一致连续），属于分析内容。这里先接受："连续函数一定可积"。有有限个间断点的有界函数也可积。

## 定积分的基本性质

这些性质大多直接从定义读出：

1. **区间长度为零**：$\displaystyle\int_a^a f(x)\,\mathrm dx=0$；
2. **交换上下限变号**：$\displaystyle\int_b^a f(x)\,\mathrm dx=-\int_a^b f(x)\,\mathrm dx$；
3. **线性性**：$\displaystyle\int_a^b\big[\alpha f(x)+\beta g(x)\big]\mathrm dx=\alpha\int_a^b f+\beta\int_a^b g$；
4. **区间可加**：$\displaystyle\int_a^c f=\int_a^b f+\int_b^c f$（$b$ 可在区间内或外）；
5. **保号性**：若在 $[a,b]$ 上 $f(x)\ge0$，则 $\displaystyle\int_a^b f\ge0$；若 $f\le g$，则 $\displaystyle\int_a^b f\le\int_a^b g$；
6. **估值定理**：若 $m\le f(x)\le M$，则

$$m(b-a)\le\int_a^b f(x)\,\mathrm dx\le M(b-a)$$

性质 6 在下一节证明基本定理时会直接用到。

> **定义批注：** $\int_a^b f$ 是一个**数**，不是函数；$\int f\,\mathrm dx$ 是一族函数。符号长得像，含义完全不同。另外 $b<a$ 时积分定义为负的反向积分，不是"面积为负"——面积本身仍非负。

## 微积分基本定理：导数和积分合流

### 第一基本定理：变上限积分求导

设 $f$ 在 $[a,b]$ 上连续，定义

$$F(x)=\int_a^x f(t)\,\mathrm dt,\qquad x\in[a,b]$$

这就是"从 $a$ 到 $x$ 的累积面积"。来看 $F$ 的变化率：

$$F(x+h)-F(x)=\int_a^{x+h}f(t)\,\mathrm dt-\int_a^x f(t)\,\mathrm dt=\int_x^{x+h}f(t)\,\mathrm dt$$

<figure><img src="/images/calculus/fundamental-theorem.svg" alt="阴影面积是从零到 x 的积分 F(x)，右端增加一小段时面积增量近似等于 f(x) 乘以增量。"/><figcaption>右端右移一小段，新增的窄条面积约等于 f(x) 乘以这段宽度，因此面积函数的导数就是 f(x)。</figcaption></figure>

对小段 $[x,x+h]$，设 $f$ 的最小值是 $m_h$、最大值是 $M_h$，由估值定理

$$m_h\,h\le F(x+h)-F(x)\le M_h\,h$$

两边除以 $h>0$：

$$m_h\le\frac{F(x+h)-F(x)}{h}\le M_h$$

$f$ 连续，所以 $h\to0$ 时 $m_h\to f(x)$、$M_h\to f(x)$。夹逼得到

$$\boxed{F'(x)=\frac{\mathrm d}{\mathrm dx}\int_a^x f(t)\,\mathrm dt=f(x)}$$

> **定义批注：** 关键一步是"小段上 $f$ 的最大最小值都趋于 $f(x)$"，这来自连续性。若 $f$ 在某点剧烈振荡，结论可能失效。这个证明没有借用微分中值定理，只用了估值定理与夹逼，因此不依赖后面才学的内容。

### 第二基本定理：牛顿-莱布尼茨公式

若 $F'=f$，那么

$$\boxed{\int_a^b f(x)\,\mathrm dx=F(b)-F(a)}$$

证明：令 $G(x)=\int_a^x f(t)\,\mathrm dt$，由第一基本定理 $G'(x)=f(x)$。又 $F'(x)=f(x)$，所以 $(G-F)'=0$，故 $G-F$ 是常数。取 $x=a$：

$$G(a)-F(a)=\int_a^a f-F(a)=-F(a)$$

所以对任意 $x$，$G(x)=F(x)-F(a)$。令 $x=b$ 即得公式。

通常记作

$$\int_a^b f(x)\,\mathrm dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$$

> **定义批注：** 原函数不唯一（相差任意常数 $C$），但代入上下限相减时 $C$ 抵消，所以结果唯一。第二基本定理之所以叫"基本"，是因为它把**局部**的求导运算和**整体**的面积计算连在一起：求面积不再需要无限求和，只要找到原函数。

## 不定积分：把导数表倒过来

定义

$$\int f(x)\,\mathrm dx=F(x)+C\quad\text{其中 }F'=f$$

$C$ 是任意常数，称为积分常数。把上一篇的导数表倒过来读，得到基本积分表：

| 导数公式 | 积分公式 |
| --- | --- |
| $(x^{n+1})'=(n+1)x^n$ | $\displaystyle\int x^n\,\mathrm dx=\frac{x^{n+1}}{n+1}+C\quad(n\ne-1)$ |
| $(\ln\lvert x\rvert)'=\frac1x$ | $\displaystyle\int\frac1x\,\mathrm dx=\ln\lvert x\rvert+C$ |
| $(\mathrm e^x)'=\mathrm e^x$ | $\displaystyle\int\mathrm e^x\,\mathrm dx=\mathrm e^x+C$ |
| $(a^x)'=a^x\ln a$ | $\displaystyle\int a^x\,\mathrm dx=\frac{a^x}{\ln a}+C$ |
| $(\sin x)'=\cos x$ | $\displaystyle\int\cos x\,\mathrm dx=\sin x+C$ |
| $(\cos x)'=-\sin x$ | $\displaystyle\int\sin x\,\mathrm dx=-\cos x+C$ |
| $(\tan x)'=\sec^2x$ | $\displaystyle\int\sec^2x\,\mathrm dx=\tan x+C$ |
| $(\arctan x)'=\frac1{1+x^2}$ | $\displaystyle\int\frac{\mathrm dx}{1+x^2}=\arctan x+C$ |
| $(\arcsin x)'=\frac1{\sqrt{1-x^2}}$ | $\displaystyle\int\frac{\mathrm dx}{\sqrt{1-x^2}}=\arcsin x+C$ |

线性性质与求导对应：

$$\int\big[\alpha f(x)+\beta g(x)\big]\mathrm dx=\alpha\int f(x)\,\mathrm dx+\beta\int g(x)\,\mathrm dx$$

> **定义批注：** $\int\frac1x\,\mathrm dx=\ln\lvert x\rvert+C$ 而不是 $\ln x+C$。因为当 $x<0$ 时 $\ln x$ 无定义，而 $(\ln(-x))'=\frac1x$。绝对值保证定义域覆盖 $x\ne0$ 的两侧。$n=-1$ 必须单独处理，否则分母 $n+1$ 为零。

## 换元积分法：链式法则倒过来

链式法则说 $[f(g(x))]'=f'(g(x))g'(x)$。把它倒过来读：

$$\int f'(g(x))\,g'(x)\,\mathrm dx=f(g(x))+C$$

令 $u=g(x)$，则 $\mathrm du=g'(x)\mathrm dx$，于是

$$\boxed{\int f'(g(x))g'(x)\,\mathrm dx=\int f'(u)\,\mathrm du=f(u)+C}$$

**例 1（凑微分）**：$\displaystyle\int 2x\cos(x^2)\,\mathrm dx$。令 $u=x^2$，$\mathrm du=2x\,\mathrm dx$，则

$$\int\cos u\,\mathrm du=\sin u+C=\sin(x^2)+C$$

**例 2（正切积分）**：$\displaystyle\int\tan x\,\mathrm dx=\int\frac{\sin x}{\cos x}\mathrm dx$。令 $u=\cos x$，$\mathrm du=-\sin x\,\mathrm dx$，得

$$\int\frac{-\mathrm du}{u}=-\ln|u|+C=-\ln|\cos x|+C$$

**例 3（三角代换）**：求 $\displaystyle\int_0^1\sqrt{1-x^2}\,\mathrm dx$。令 $x=\sin t$，$t\in[0,\frac\pi2]$，$\mathrm dx=\cos t\,\mathrm dt$，$\sqrt{1-x^2}=\cos t$：

$$\int_0^{\pi/2}\cos^2t\,\mathrm dt=\int_0^{\pi/2}\frac{1+\cos2t}{2}\mathrm dt=\frac\pi4$$

这正是单位圆第一象限的面积。

**定积分换元的要点**：上下限必须一起换。若 $u=g(x)$，则

$$\int_a^b f(g(x))g'(x)\,\mathrm dx=\int_{g(a)}^{g(b)}f(u)\,\mathrm du$$

> **定义批注：** 换元分两种用法："凑微分"是把 $g'(x)\mathrm dx$ 认成一个整体；"代入"是把 $x$ 换成 $t$（如三角代换）。后者必须同时改 $\mathrm dx$、被积函数和上下限。忘记改限是定积分换元最常见的错误。

## 分部积分法：乘积求导倒过来

乘积求导：$(uv)'=u'v+uv'$。移项并积分：

$$uv=\int u'v\,\mathrm dx+\int uv'\,\mathrm dx\ \Longrightarrow\ \boxed{\int u\,v'\,\mathrm dx=uv-\int v\,u'\,\mathrm dx}$$

简写为 $\int u\,\mathrm dv=uv-\int v\,\mathrm du$。

**例 1**：$\displaystyle\int x\mathrm e^x\,\mathrm dx$。取 $u=x,\ \mathrm dv=\mathrm e^x\mathrm dx$，则 $\mathrm du=\mathrm dx,\ v=\mathrm e^x$：

$$\int x\mathrm e^x\,\mathrm dx=x\mathrm e^x-\int\mathrm e^x\,\mathrm dx=x\mathrm e^x-\mathrm e^x+C$$

**例 2**：$\displaystyle\int x\ln x\,\mathrm dx$。取 $u=\ln x,\ \mathrm dv=x\mathrm dx$，则 $\mathrm du=\frac1x\mathrm dx,\ v=\frac{x^2}{2}$：

$$\int x\ln x\,\mathrm dx=\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\cdot\frac1x\,\mathrm dx=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C$$

**例 3（循环）**：$\displaystyle\int\mathrm e^x\sin x\,\mathrm dx$。分部两次：

$$I=\int\mathrm e^x\sin x\,\mathrm dx=\mathrm e^x\sin x-\int\mathrm e^x\cos x\,\mathrm dx$$

对后一项再分部：

$$\int\mathrm e^x\cos x\,\mathrm dx=\mathrm e^x\cos x+\int\mathrm e^x\sin x\,\mathrm dx=\mathrm e^x\cos x+I$$

代回：

$$I=\mathrm e^x\sin x-\mathrm e^x\cos x-I\ \Longrightarrow\ I=\frac{\mathrm e^x(\sin x-\cos x)}{2}+C$$

> **定义批注：** 选 $u$ 的经验法则：优先选"求导后变简单"的函数（对数、反三角、多项式），把"积分后不变复杂"的部分留给 $\mathrm dv$（指数、三角）。常用口诀 LIATE：对数、反三角、代数、三角、指数，靠前的优先做 $u$。这只是经验，不是定理。

## 有理函数与三角函数积分

### 有理函数：部分分式

形如 $\frac{P(x)}{Q(x)}$ 的函数，若分子次数不低于分母，先做多项式除法；再按分母因式分解拆成部分分式。

**例**：$\displaystyle\int\frac{\mathrm dx}{x^2-1}$。分母 $=(x-1)(x+1)$，设

$$\frac1{x^2-1}=\frac A{x-1}+\frac B{x+1}$$

通分得 $1=A(x+1)+B(x-1)$。令 $x=1$ 得 $A=\frac12$，令 $x=-1$ 得 $B=-\frac12$。于是

$$\int\frac{\mathrm dx}{x^2-1}=\frac12\ln|x-1|-\frac12\ln|x+1|+C=\frac12\ln\left|\frac{x-1}{x+1}\right|+C$$

若分母含重因式 $(x-a)^k$ 或不可约二次式 $x^2+px+q$，拆法相应增加项数，原理相同。

### 三角函数积分

$\displaystyle\int\cos^2x\,\mathrm dx$ 用降幂公式（来自三角篇）：

$$\int\cos^2x\,\mathrm dx=\int\frac{1+\cos2x}{2}\mathrm dx=\frac x2+\frac{\sin2x}{4}+C$$

形如 $\int\sin^m x\cos^n x\,\mathrm dx$：若 $m$ 为奇数，令 $u=\cos x$；若 $n$ 为奇数，令 $u=\sin x$；若都为偶数，用降幂公式。

> **定义批注：** 不是所有初等函数都有初等原函数。$\int\mathrm e^{-x^2}\mathrm dx$（正态分布密度）、$\int\frac{\sin x}{x}\mathrm dx$ 都无法用有限次初等运算表示——它们的原函数要用新函数（误差函数 $\mathrm{erf}$、正弦积分 $\mathrm{Si}$）定义。这是刘维尔定理的结论，也说明"积分法"不像求导那样有万能算法。

## 定积分的应用

### 平面图形面积

若 $f(x)\ge g(x)$ 在 $[a,b]$ 上成立，两曲线之间的面积为

$$A=\int_a^b[f(x)-g(x)]\,\mathrm dx$$

**例**：$y=x$ 与 $y=x^2$ 交于 $x=0,1$，在 $[0,1]$ 上 $x\ge x^2$：

$$A=\int_0^1(x-x^2)\,\mathrm dx=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac12-\frac13=\frac16$$

若上下关系在区间内变化，要分段积分，或写成 $\int_a^b|f-g|\,\mathrm dx$。

### 旋转体体积

曲线 $y=f(x)$ 与 $x$ 轴之间的区域绕 $x$ 轴旋转，用**圆盘法**：

$$V=\pi\int_a^b[f(x)]^2\,\mathrm dx$$

**例**：$y=x^2$ 在 $[0,1]$ 绕 $x$ 轴旋转：

$$V=\pi\int_0^1x^4\,\mathrm dx=\pi\left[\frac{x^5}{5}\right]_0^1=\frac\pi5$$

若区域是两条曲线之间，用**圆环法**：$V=\pi\int_a^b\big(f^2-g^2\big)\mathrm dx$。绕 $y$ 轴旋转时也可用**壳层法**：$V=2\pi\int_a^b x f(x)\,\mathrm dx$。

### 弧长

若 $f'$ 连续，曲线 $y=f(x)$ 从 $a$ 到 $b$ 的弧长为

$$L=\int_a^b\sqrt{1+[f'(x)]^2}\,\mathrm dx$$

推导思路：把曲线分成小段，每段用直线近似，长度 $\sqrt{(\Delta x)^2+(\Delta y)^2}=\sqrt{1+(f'(\xi))^2}\,\Delta x$，求和取极限。

### 物理应用

- **变力做功**：$W=\int_a^b F(x)\,\mathrm dx$；
- **液体压力**：压强随深度线性变化，$P=\int \rho g h\,\mathrm dA$；
- **质心**：$\bar x=\frac1m\int x\,\mathrm dm$，均匀细杆 $\bar x=\frac1{b-a}\int_a^b x f(x)\,\mathrm dx$；
- **平均值**：$\bar f=\frac1{b-a}\int_a^b f(x)\,\mathrm dx$——把区间上所有函数值"平均"成一个数。

## 广义积分

普通定积分要求区间有限、被积函数有界。突破这两点就是广义积分。

### 无穷区间

$$\int_a^{+\infty}f(x)\,\mathrm dx=\lim_{t\to+\infty}\int_a^t f(x)\,\mathrm dx$$

若极限存在且有限，称**收敛**，否则**发散**。

**$p$ 积分判别**：

$$\int_1^{+\infty}\frac{\mathrm dx}{x^p}\begin{cases}\text{收敛},&p>1\\[2pt]\text{发散},&p\le1\end{cases}$$

证明：$p\ne1$ 时 $\int_1^t x^{-p}\mathrm dx=\frac{t^{1-p}-1}{1-p}$，$t\to\infty$ 时只有 $1-p<0$ 即 $p>1$ 才收敛；$p=1$ 时为 $\ln t\to\infty$。

### 无界函数（瑕积分）

若 $f$ 在 $b$ 附近无界：

$$\int_a^b f(x)\,\mathrm dx=\lim_{t\to b^-}\int_a^t f(x)\,\mathrm dx$$

**例**：$\displaystyle\int_0^1\frac{\mathrm dx}{x^p}$ 当 $p<1$ 时收敛、$p\ge1$ 时发散（与无穷区间情形正好相反，因为奇点在 0 端）。

### 比较判别法

若 $0\le f(x)\le g(x)$ 且 $\int g$ 收敛，则 $\int f$ 也收敛；若 $\int f$ 发散，则 $\int g$ 也发散。

**例**：$\displaystyle\int_1^{+\infty}\mathrm e^{-x^2}\mathrm dx$ 收敛，因为 $x\ge1$ 时 $\mathrm e^{-x^2}\le\mathrm e^{-x}$，而 $\int_1^\infty\mathrm e^{-x}\mathrm dx=\mathrm e^{-1}$ 收敛。

> **定义批注：** 广义积分收敛是"极限存在"，不是"函数值有限"。$\int_{-1}^1\frac1x\,\mathrm dx$ 的柯西主值可能为零，但按通常定义它发散（两侧分别发散），不能随便抵消。

## 常见误区

- 把 $\int f(x)\mathrm dx$ 和 $\int_a^b f(x)\mathrm dx$ 混为一谈：前者是函数族，后者是数。
- 不定积分漏写 $+C$；$\int\frac1x\mathrm dx$ 写成 $\ln x$ 而漏绝对值。
- 定积分换元忘记改上下限；换元后忘记把 $\mathrm dx$ 一起换掉。
- 分部积分时 $u$、$\mathrm dv$ 选反，导致越积越复杂。
- 认为面积总有正负：定积分是有向面积，几何面积要取绝对值或分段。
- 以为所有函数都有初等原函数：$\mathrm e^{-x^2}$、$\frac{\sin x}{x}$ 都不是。
- 把 $\int_1^\infty\frac{\mathrm dx}{x^p}$ 与 $\int_0^1\frac{\mathrm dx}{x^p}$ 的收敛条件记反。

## 知识脉络

1. 黎曼和：分割 → 近似 → 求和 → 取极限，得到定积分（有向面积）；
2. 定积分的线性性、可加性、估值定理；
3. 第一基本定理：$\frac{\mathrm d}{\mathrm dx}\int_a^x f=f$（靠估值定理与夹逼）；
4. 第二基本定理：$\int_a^b f=F(b)-F(a)$（牛顿-莱布尼茨公式）；
5. 把导数表倒过来得到不定积分；换元对应链式法则，分部对应乘积求导；
6. 定积分应用于面积、体积、弧长、功与平均值；
7. 广义积分用极限处理无穷区间与无界函数，$p$ 积分是基本比较对象。

**导数是局部变化率，积分是整体累积量；基本定理把两者缝合成同一个理论。**

## 练习

1. 计算 $\displaystyle\int x\sqrt{x+1}\,\mathrm dx$。
2. 计算 $\displaystyle\int_0^{\pi/2}\sin^3x\cos x\,\mathrm dx$。
3. 求 $y=\sin x$（$0\le x\le\pi$）与 $x$ 轴围成的面积。
4. 计算 $\displaystyle\int_1^2\frac{\mathrm dx}{x(x+1)}$。
5. 判断 $\displaystyle\int_1^\infty\frac{\mathrm dx}{x\sqrt{x}}$ 是否收敛。

<details><summary>参考答案</summary>

1. 令 $u=x+1$，$x=u-1$，原式 $=\int(u^{3/2}-u^{1/2})\mathrm du=\frac25(x+1)^{5/2}-\frac23(x+1)^{3/2}+C$。
2. 令 $u=\sin x$，$\mathrm du=\cos x\,\mathrm dx$，上下限 $0\to1$，得 $\int_0^1u^3\mathrm du=\frac14$。
3. $\int_0^\pi\sin x\,\mathrm dx=[-\cos x]_0^\pi=2$。
4. 部分分式 $\frac1{x(x+1)}=\frac1x-\frac1{x+1}$，积分得 $\left[\ln\frac{x}{x+1}\right]_1^2=\ln\frac43$。
5. 被积函数 $=x^{-3/2}$，$p=\frac32>1$，收敛；值为 $\left[-2x^{-1/2}\right]_1^\infty=2$。

</details>

## 向前连接

这篇把微积分闭环合上了。下一步三条路：

- **微分中值定理**：Rolle、Lagrange、Cauchy 与泰勒余项，为基本定理、洛必达和泰勒公式补上严格基础；
- **常微分方程**：从 $y'=ky$ 出发，用积分解可分离变量方程与一阶线性方程；
- **多元与级数**：重积分、曲线曲面积分、函数项级数——积分思想在更高维和无限维的延伸。
