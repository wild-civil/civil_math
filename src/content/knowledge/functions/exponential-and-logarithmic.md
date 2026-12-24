---
title: 指数与对数函数
description: 从重复乘法出发，把指数逐步推广到实数，反推出对数，讲清底数 e、换底公式、方程与应用，并接到导数与欧拉公式。
stages: [高中, 本科]
branches: [函数]
level: 基础
studyTime: 6–8 小时
prerequisites: [函数与映射, 幂与根式, 三角函数与单位圆]
next: [三角函数与导数, 欧拉公式, 复利与增长模型, 积分换元法]
previousArticle: geometry/trigonometric-functions
nextArticle: analysis/limits
order: 36
status: ready
references:
  - title: "OpenStax, Algebra and Trigonometry 2e, 6.1 Exponential Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-1-exponential-functions
    note: 指数函数的定义、底数限制与增长模型。
  - title: "OpenStax, Algebra and Trigonometry 2e, 6.3 Logarithmic Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-3-logarithmic-functions
    note: 对数作为指数的反函数，含定义域与主值问题。
  - title: OpenStax, Algebra and Trigonometry 2e, 6.5 Logarithmic Properties
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-5-logarithmic-properties
    note: 对数运算律与换底公式的推导。
  - title: OpenStax, Algebra and Trigonometry 2e, 6.7 Exponential and Logarithmic Models
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-7-exponential-and-logarithmic-models
    note: 指数增长、衰减、半衰期与对数尺度模型。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 6.2 Graphs of Exponential Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-2-graphs-of-exponential-functions
    note: 指数曲线族的平移、伸缩与渐近线。
  - title: OpenStax, Algebra and Trigonometry 2e, 6.4 Graphs of Logarithmic Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-4-graphs-of-logarithmic-functions
    note: 对数图像与指数图像的镜像关系。
---
:::definition[指数函数与对数函数]

固定 $a>0$ 且 $a\ne1$，$f(x)=a^x$ 叫**指数函数**；它的反函数 $g(x)=\log_a x$（$x>0$）叫**对数函数**，满足 $\log_a(a^x)=x$ 与 $a^{\log_a x}=x$。以 $e=\lim_{n\to\infty}(1+1/n)^n$ 为底时记作 $\ln x$。

**术语**：指数函数（exponential function）、对数函数（logarithmic function）、底数（base）、反函数（inverse function）、自然对数（natural logarithm）。

:::


## 引子：两种互相对偶的问题

指数和对数不是两个独立主题，而是同一件事的正反两面。

**正面问题**：$2^{10}$ 是多少？这是重复乘法，答案是 $1024$。

**反面问题**：$2^x=1024$，求 $x$。这是"已知结果，反求乘了几次"，答案也是 $10$，但需要一个新符号来记录它——这就是对数 $\log_2 1024=10$。

现实里两类问题都常见。复利、人口、放射性衰减问"若干时间后有多少"，用指数；而"多久翻倍""酸度是多少""地震能量差多少倍"问的是"达到某个结果需要多久/多少倍"，用对数。

后面会看到：把指数推广到实数、把对数定义为它的反函数之后，两条曲线天然关于 $y=x$ 对称；再往前一步，以 $e$ 为底的指数函数满足 $(\mathrm e^x)'=\mathrm e^x$，对数满足 $(\ln x)'=\frac1x$，于是三角函数、指数函数、对数函数在导数和欧拉公式里汇合。

## 整数指数：从重复乘法开始

先限定底数 $a$ 为正数，指数 $n$ 为整数。

**正整数指数**定义为重复乘法：

$$
a^n=\underbrace{a\cdot a\cdots a}_{n\ \text{个}},\qquad n\in\mathbb N^+
$$

这个定义立刻给出三条运算律。它们的证明只是"数因数个数"：

$$
a^m\cdot a^n=\underbrace{a\cdots a}_{m}\cdot\underbrace{a\cdots a}_{n}=\underbrace{a\cdots a}_{m+n}=a^{m+n}
$$

$$
(a^m)^n=\underbrace{a^m\cdots a^m}_{n}=\underbrace{a\cdots a}_{mn}=a^{mn}
$$

$$
(ab)^n=\underbrace{(ab)\cdots(ab)}_{n}=\underbrace{a\cdots a}_{n}\cdot\underbrace{b\cdots b}_{n}=a^n b^n
$$

**零指数与负指数**不是新定义，而是为了让上面第一条运算律继续成立而作出的约定。

要让 $a^m\cdot a^n=a^{m+n}$ 在 $n=0$ 时成立，必须有

$$
a^m\cdot a^0=a^{m+0}=a^m\ \Longrightarrow\ a^0=1\quad(a\ne0)
$$

要让它在 $n=-m$ 时成立，必须有

$$
a^m\cdot a^{-m}=a^0=1\ \Longrightarrow\ a^{-m}=\frac1{a^m}\quad(a\ne0)
$$

> **定义批注：** $a=0$ 时情况特殊：$0^n=0$（$n>0$），但 $0^0$ 和 $0^{-n}$ 都没有定义。为了在整个实数指数上顺畅推广，后面统一要求底数 $a>0$。

## 有理指数：把根式写进指数

现在要让指数取分数。先看 $a^{1/n}$。

$n$ 次方根的定义是：若 $b^n=a$ 且 $b>0$，则 $b=\sqrt[n]a$。我们**定义**

$$
a^{1/n}=\sqrt[n]a\qquad (a>0,\ n\in\mathbb N^+)
$$

并要求 $a^{1/n}$ 取正值。这样 $(a^{1/n})^n=a$，与整数指数的 $(a^m)^n=a^{mn}$ 相容。

再定义

$$
a^{m/n}=\left(a^{1/n}\right)^m=\left(\sqrt[n]a\right)^m\qquad (a>0,\ m\in\mathbb Z,\ n\in\mathbb N^+)
$$

这个定义与另一顺序 $\left(a^m\right)^{1/n}$ 一致，因为

$$
\left(a^m\right)^{1/n}=\sqrt[n]{a^m}=\left(\sqrt[n]a\right)^m=a^{m/n}
$$

三条指数律在有理指数上仍然成立。例如

$$
a^{p/n}\cdot a^{q/n}=\left(\sqrt[n]a\right)^p\left(\sqrt[n]a\right)^q=\left(\sqrt[n]a\right)^{p+q}=a^{(p+q)/n}
$$

> **定义批注：** 为什么要求 $a>0$？若允许负数，$\sqrt[2]{-4}$ 在实数里没有意义；$\sqrt[3]{-8}=-2$ 虽有意义，但 $(-8)^{2/6}$ 会因为约分成 $(-8)^{1/3}$ 而得到不同结果。统一限制 $a>0$，指数律才不会自相矛盾。

## 实数指数：用连续性补全

有理数在实数中是稠密的：任意实数 $x$ 都能找到一列有理数 $q_1,q_2,\dots\to x$。既然 $a^{q}$ 对每个有理数 $q$ 都有定义，我们就**定义**

$$
a^x=\lim_{q\to x}a^q\qquad (q\ \text{为有理数})
$$

也就是说，用有理指数的值去逼近无理指数的值。例如 $2^{\sqrt2}$ 可以理解为 $2^{1.4},2^{1.41},2^{1.414},\dots$ 的极限。

这样定义后，三条指数律推广到全体实数指数：

$$
a^{x+y}=a^x a^y,\qquad (a^x)^y=a^{xy},\qquad (ab)^x=a^x b^x
$$

> **定义批注：** 严格地说，要证明这个定义"良定义"——即不同有理数列趋近同一个 $x$ 时得到的极限相同——需要实数完备性与连续性，属于数学分析的内容。这里接受它，是因为它符合我们对"函数 shouldn't 跳变"的直观：指数函数图像是一条连续曲线。后面学到导数时，这个连续性会进一步变成可导性。

## 指数函数：图像与性质

定义**指数函数**

$$
f(x)=a^x\qquad (a>0,\ a\ne1)
$$

底数 $a=1$ 被排除，因为 $1^x=1$ 是常数，没有指数函数特有的增长行为。

基本性质：

- 定义域 $\mathbb R$，值域 $(0,+\infty)$：对任意实数 $x$，$a^x$ 恒为正；
- 恒过定点 $(0,1)$，因为 $a^0=1$；
- 满足函数方程 $f(x+y)=f(x)f(y)$；
- $a>1$ 时单调递增，$0<a<1$ 时单调递减。

<figure><img src="/images/functions/exponential-curves.svg" alt="同一坐标系中比较 y 等于 2 的 x 次方、y 等于二分之一的 x 次方与 y 等于 e 的 x 次方三条曲线。"/><figcaption>三条曲线都经过 (0,1)；底数大于 1 时向右上升，底数在 0 与 1 之间时向右下降，且 y=0 是水平渐近线。</figcaption></figure>

为什么 $a>1$ 时递增？取 $x_2>x_1$，则

$$
a^{x_2}=a^{x_1}\cdot a^{x_2-x_1}
$$

因为 $x_2-x_1>0$ 且 $a>1$，有 $a^{x_2-x_1}>1$，所以 $a^{x_2}>a^{x_1}$（两边同乘正数不改变不等号方向）。$0<a<1$ 时 $a^{x_2-x_1}<1$，故递减。

渐近线也来自这个分解：$x\to-\infty$ 时若 $a>1$，则 $a^x=\frac1{a^{-x}}\to0$，曲线从左端无限贴近 $x$ 轴但永不触及。$0<a<1$ 时渐近行为出现在 $x\to+\infty$。

| 底数 | 单调性 | $x\to+\infty$ | $x\to-\infty$ | 水平渐近线 |
| --- | --- | --- | --- | --- |
| $a>1$ | 递增 | $+\infty$ | $0^+$ | $y=0$（左侧） |
| $0<a<1$ | 递减 | $0^+$ | $+\infty$ | $y=0$（右侧） |

> **定义批注：** 函数方程 $f(x+y)=f(x)f(y)$ 加上连续性，实际上**唯一确定**了指数函数的形状（相差一个底数参数）。这不是巧合：它把"时间的平移"翻译成"数量的倍数"，正是增长过程的数学本质。

## 底数 e：复利问题逼出来的常数

既然任何 $a>0,a\ne1$ 都能做底数，为什么数学和物理偏爱 $\mathrm e\approx2.71828$？

从一个具体问题出发：本金 1 元，年利率 100%。

- 一年计息 1 次：年底 $1+1=2$ 元；
- 一年计息 2 次，每次 50%：年底 $\left(1+\frac12\right)^2=2.25$ 元；
- 一年计息 $n$ 次，每次 $1/n$：年底

$$
A_n=\left(1+\frac1n\right)^n
$$

<figure><img src="/images/functions/e-compound-interest.svg" alt="随计息次数 n 增加，复利终值从 2 单调上升并逼近水平线 e。"/><figcaption>计息越频繁，终值越大，但不会无限增长：它被夹在一条水平线之下，这条线就是 e。</figcaption></figure>

把二项式展开：

$$
\left(1+\frac1n\right)^n=1+n\cdot\frac1n+\frac{n(n-1)}{2!}\frac1{n^2}+\cdots=2+\frac{n-1}{2n}+\cdots
$$

可见 $A_n>2$；同时可以证明 $A_n<3$ 且单调递增（证明用到二项式系数比较，见分析教材）。单调递增又有上界，所以极限存在。把这个极限命名为 $\mathrm e$：

$$
\boxed{\mathrm e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2.7182818}
$$

前几项：$A_1=2$，$A_2=2.25$，$A_5\approx2.488$，$A_{10}\approx2.594$，$A_{20}\approx2.653$，$A_{100}\approx2.705$。

更一般地，

$$
\mathrm e^x=\lim_{n\to\infty}\left(1+\frac xn\right)^n
$$

于是定义**自然指数函数** $\exp(x)=\mathrm e^x$。

> **定义批注：** $\mathrm e$ 不是人为挑出来的"好看的数"，而是从复利、连续增长这类问题中自然长出来的。它真正的优势要等学完导数才显现：$(\mathrm e^x)'=\mathrm e^x$——唯一一个导数等于自身的函数（相差常数倍）。其他底数都会多出一个 $\ln a$ 因子。

## 对数：指数函数的反函数

指数函数 $y=a^x$（$a>0,a\ne1$）在 $\mathbb R$ 上严格单调，值域是 $(0,+\infty)$，因此存在反函数。这个反函数就是**对数函数**：

$$
y=\log_a x\quad\Longleftrightarrow\quad a^y=x
$$

读作"以 $a$ 为底 $x$ 的对数"。于是

- 定义域 $(0,+\infty)$，值域 $\mathbb R$；
- 恒过定点 $(1,0)$，因为 $a^0=1$；
- 恒等关系：$a^{\log_a x}=x\ (x>0)$，$\log_a(a^x)=x\ (x\in\mathbb R)$；
- 特殊值：$\log_a 1=0$，$\log_a a=1$。

<figure><img src="/images/functions/log-exp-inverse.svg" alt="y 等于 e 的 x 次方与 y 等于 ln x 的图像关于直线 y 等于 x 对称。"/><figcaption>两条曲线关于直线 y=x 镜像：(0,1) 与 (1,0) 互换，(1,e) 与 (e,1) 互换。x=0 是对数图像的竖直渐近线。</figcaption></figure>

以 $\mathrm e$ 为底的对数叫**自然对数**，记作 $\ln x=\log_{\mathrm e}x$；以 10 为底的叫**常用对数**，记作 $\lg x=\log_{10}x$。

> **定义批注：** 对数的真数必须为正。因为 $a^y>0$ 对所有实数 $y$ 成立，方程 $a^y=x$ 在 $x\le0$ 时无解。所以 $\log_a(-2)$、$\log_a 0$ 在实数范围内都没有意义，不能靠"对数运算律"硬算出来。

## 对数运算律：从指数律翻译过来

对数运算律不是新规则，只是指数律换了个说法。证明套路统一：把每个对数值设成指数。

**（1）乘积变加法**。设 $\log_a x=u,\ \log_a y=v$，则 $x=a^u,\ y=a^v$。于是

$$
xy=a^u\cdot a^v=a^{u+v}\ \Longrightarrow\ \log_a(xy)=u+v=\log_a x+\log_a y
$$

$$
\boxed{\log_a(xy)=\log_a x+\log_a y}
$$

**（2）商变减法**。同理

$$
\frac xy=\frac{a^u}{a^v}=a^{u-v}\ \Longrightarrow\ \boxed{\log_a\frac xy=\log_a x-\log_a y}
$$

**（3）幂变系数**。设 $\log_a x=u$，则 $x=a^u$，于是

$$
x^n=(a^u)^n=a^{nu}\ \Longrightarrow\ \boxed{\log_a x^n=n\log_a x}
$$

这条对任意实数 $n$ 成立（要求 $x>0$）。

**（4）倒数**:

$$
\log_a\frac1x=\log_a1-\log_a x=0-\log_a x=-\log_a x
$$

> **定义批注：** 这些公式要求 $x>0,\ y>0$。特别注意**没有** $\log_a(x+y)=\log_a x+\log_a y$ 这种公式——对数把乘法变加法，不是把加法变加法。反例：$\log_2(2+2)=\log_24=2$，而 $\log_22+\log_22=1+1=2$ 碰巧相等；换一组数 $\log_2(2+4)=\log_26\approx2.585$，而 $1+2=3$，立刻不等。

## 换底公式与自然对数

计算器通常只有 $\ln$ 和 $\lg$，遇到 $\log_2 5$ 怎么办？

设 $\log_a b=t$，则 $a^t=b$。两边取以 $c$ 为底的对数：

$$
\log_c(a^t)=\log_c b\ \Longrightarrow\ t\log_c a=\log_c b
$$

所以

$$
\boxed{\log_a b=\frac{\log_c b}{\log_c a}}
$$

特别地取 $c=\mathrm e$ 或 $c=10$：

$$
\log_a b=\frac{\ln b}{\ln a}=\frac{\lg b}{\lg a}
$$

**例**：$\log_2 5=\dfrac{\ln5}{\ln2}\approx\dfrac{1.6094}{0.6931}\approx2.3219$。验算 $2^{2.3219}\approx5$。

换底公式还给出一条对称关系：

$$
\log_a b\cdot\log_b a=\frac{\ln b}{\ln a}\cdot\frac{\ln a}{\ln b}=1
$$

> **定义批注：** 换底公式里分子分母的**底**和**真数**位置容易写反。记住推导的源头 $a^t=b$，取对数后 $t\cdot\log_c a=\log_c b$，所以 $t$（也就是 $\log_a b$）等于 $\log_c b$ 除以 $\log_c a$。

## 指数方程与对数方程

解方程的核心是把两边化成同底，或取对数把指数拉下来。解完**必须检验定义域**。

**类型 1：同底指数方程**

$$
2^{x+1}=8=2^3\ \Longrightarrow\ x+1=3\ \Longrightarrow\ x=2
$$

**类型 2：底不同但可化为同底**

$$
3^x=5\ \Longrightarrow\ x=\log_3 5=\frac{\ln5}{\ln3}\approx1.465
$$

**类型 3：指数形式的一元二次**

$$
4^x-3\cdot2^x-4=0
$$

令 $t=2^x>0$，则 $t^2-3t-4=0$，得 $t=4$ 或 $t=-1$。因 $t>0$，舍去 $-1$，故 $2^x=4$，$x=2$。

**类型 4：对数方程**

$$
\log_2(x+3)=4\ \Longrightarrow\ x+3=2^4=16\ \Longrightarrow\ x=13
$$

检验：$x+3=16>0$，合法。

**类型 5：需要先合并对数**

$$
\ln(x-1)+\ln(x+1)=\ln8
$$

定义域要求 $x-1>0$ 且 $x+1>0$，即 $x>1$。左边合并为 $\ln[(x-1)(x+1)]=\ln(x^2-1)$，于是

$$
x^2-1=8\ \Longrightarrow\ x=\pm3
$$

结合 $x>1$，只有 $x=3$ 合法；$x=-3$ 是增根。

> **定义批注：** 对数方程的增根来自两个地方：一是合并对数时扩大了定义域（$\ln u+\ln v=\ln(uv)$ 要求 $u,v>0$，但 $uv>0$ 允许两者都负）；二是解出有理方程后忘了回头检查真数。养成"解完代回原式"的习惯。

## 指数不等式与对数不等式

依据是底数的单调性。

**$a>1$ 时** $a^x$ 递增，所以 $a^{f(x)}>a^{g(x)}\iff f(x)>g(x)$。

例：$2^x>8=2^3\iff x>3$。

**$0<a<1$ 时** $a^x$ 递减，不等号方向要翻转。

例：$\left(\frac12\right)^x<4=\left(\frac12\right)^{-2}\iff x>-2$。

**对数不等式**同样分两种情况，并且要先写定义域：

$$
\log_a f(x)>\log_a g(x)
$$

- $a>1$：$f(x)>g(x)>0$；
- $0<a<1$：$0<f(x)<g(x)$。

例：$\log_2(x-1)<2=\log_24$，定义域 $x>1$，因底数 $2>1$，得 $x-1<4$，即 $1<x<5$。

> **定义批注：** 忘掉"底数小于 1 时翻转不等号"和忘掉定义域，是对数不等式最常见的两个错误来源。

## 应用：增长、衰减与对数尺度

### 复利与连续增长

一年计息 $n$ 次、年利率 $r$、本金 $P$、存 $t$ 年：

$$
A=P\left(1+\frac rn\right)^{nt}
$$

令 $n\to\infty$，用 $\lim_{n\to\infty}\left(1+\frac rn\right)^n=\mathrm e^r$，得到**连续复利**：

$$
\boxed{A=P\,\mathrm e^{rt}}
$$

**例**：本金 10000 元，年利率 5%，连续复利 10 年：

$$
A=10000\,\mathrm e^{0.05\times10}=10000\,\mathrm e^{0.5}\approx16487\ \text{元}
$$

**翻倍时间**：令 $2P=P\mathrm e^{rt}$，得 $t=\frac{\ln2}{r}$。年利率 5% 时约 $13.86$ 年翻倍——这就是金融里"72 法则"的来源（$\ln2\approx0.693$，近似为 69.3 或 72）。

### 放射性衰减

半衰期 $T$ 表示每过 $T$ 时间剩余一半：

$$
N(t)=N_0\left(\frac12\right)^{t/T}=N_0\,\mathrm e^{-\frac{\ln2}{T}t}
$$

**例**：碳-14 半衰期约 5730 年。若样本中碳-14 剩余原来的 30%，则

$$
0.3=\left(\frac12\right)^{t/5730}\ \Longrightarrow\ t=5730\cdot\frac{\ln0.3}{\ln0.5}\approx9953\ \text{年}
$$

### 对数尺度

有些量跨越多个数量级，用对数压缩尺度更好读：

- **酸碱度**：$\mathrm{pH}=-\lg[\mathrm H^+]$。$[\mathrm H^+]=10^{-3}$ 时 $\mathrm{pH}=3$；$\mathrm{pH}$ 每降 1，氢离子浓度变为 10 倍。
- **声强级**：$L=10\lg\frac{I}{I_0}$ 分贝。
- **地震震级**：里氏震级 $M=\lg\frac{A}{A_0}$，震级差 1 对应振幅差 10 倍。

> **定义批注：** 对数尺度把"倍数关系"变成"加减关系"，所以图上等距刻度代表等倍数变化。这也是为什么星等、pH、分贝都用对数而不是线性刻度。

## 导数预告：为什么 e 是自然的底

等学完导数，可以证明：

$$
\frac{\mathrm d}{\mathrm dx}\mathrm e^x=\mathrm e^x,\qquad \frac{\mathrm d}{\mathrm dx}a^x=a^x\ln a,\qquad \frac{\mathrm d}{\mathrm dx}\ln x=\frac1x
$$

先看第一条的雏形。按导数定义：

$$
\frac{\mathrm e^{x+h}-\mathrm e^x}{h}=\mathrm e^x\cdot\frac{\mathrm e^h-1}{h}
$$

而 $\lim_{h\to0}\frac{\mathrm e^h-1}{h}=1$（这正是 $\mathrm e$ 的定义方式带来的性质），所以 $(\mathrm e^x)'=\mathrm e^x$。

第二条由 $a^x=\mathrm e^{x\ln a}$ 求导得到：

$$
(a^x)'=(\mathrm e^{x\ln a})'=\mathrm e^{x\ln a}\cdot\ln a=a^x\ln a
$$

第三条由反函数求导法则得到：$y=\ln x\iff x=\mathrm e^y$，两边对 $x$ 求导，$1=\mathrm e^y\cdot y'$，故 $y'=\frac1{\mathrm e^y}=\frac1x$。

> **定义批注：** 这里只是预告，严格证明要等极限与导数篇。但结论值得先记住：$\mathrm e^x$ 是唯一（相差常数倍）导数等于自身的函数，$\ln x$ 的导数是简单的 $\frac1x$。其他底数都会拖着一个 $\ln a$ 因子——这就是 $\mathrm e$"自然"的含义。

## 接上欧拉公式

指数与三角函数看似无关，其实在复数处汇合。用幂级数定义（收敛性属于分析内容）：

$$
\mathrm e^z=1+z+\frac{z^2}{2!}+\frac{z^3}{3!}+\cdots
$$

$$
\cos z=1-\frac{z^2}{2!}+\frac{z^4}{4!}-\cdots,\qquad \sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\cdots
$$

令 $z=\mathrm i\theta$，利用 $\mathrm i^2=-1,\ \mathrm i^3=-\mathrm i,\ \mathrm i^4=1$，把 $\mathrm e^{\mathrm i\theta}$ 的级数按实部、虚部分组：

$$
\mathrm e^{\mathrm i\theta}=\left(1-\frac{\theta^2}{2!}+\frac{\theta^4}{4!}-\cdots\right)+\mathrm i\left(\theta-\frac{\theta^3}{3!}+\frac{\theta^5}{5!}-\cdots\right)
$$

$$
\boxed{\mathrm e^{\mathrm i\theta}=\cos\theta+\mathrm i\sin\theta}
$$

这就是**欧拉公式**。代 $\theta=\pi$ 得

$$
\mathrm e^{\mathrm i\pi}+1=0
$$

把 $0,1,\mathrm i,\pi,\mathrm e$ 五个基本常数连在一起。

由欧拉公式还能立刻得到棣莫弗公式：

$$
(\cos\theta+\mathrm i\sin\theta)^n=(\mathrm e^{\mathrm i\theta})^n=\mathrm e^{\mathrm i n\theta}=\cos n\theta+\mathrm i\sin n\theta
$$

> **定义批注：** 这一步解释了为什么三角函数的导数和指数函数的导数长得像：$\sin,\cos$ 就是 $\mathrm e^{\mathrm i\theta}$ 的实部与虚部。上一篇三角函数的整条链，到这里与指数函数合流；再往前就是傅里叶分析——任何周期信号都能写成 $\mathrm e^{\mathrm i n\theta}$ 的叠加。

## 常见误区

- 认为 $\log_a(x+y)=\log_a x+\log_a y$：不存在这条公式。
- 忽略定义域：$\log_a x$ 要求 $x>0$，$a>0$ 且 $a\ne1$。
- 换底时把分子分母写反：记住源头 $a^{\log_a b}=b$。
- 底数在 $0$ 与 $1$ 之间时，解不等式忘了翻转不等号。
- 解对数方程后不检验真数，留下增根。
- 混淆 $(a^x)^y=a^{xy}$ 与 $a^{x^y}=a^{(x^y)}$：两者完全不同。
- 把 $\mathrm e^x$ 写成 $x\mathrm e$ 或混淆 $x^{\mathrm e}$ 与 $\mathrm e^x$。
- 认为 $\ln(xy)=\ln x+\ln y$ 对 $x,y<0$ 也成立：实数范围内不成立（复数里要处理辐角分支）。
- 把 $\log_a a^n$ 与 $(\log_a a)^n$ 混为一谈：前者是 $n$，后者是 $1$。

## 向前连接

- **术语辨析**：「齐次/非齐次」「线性/非线性」「次/幂/阶」的统一说明，见[概念辨析：齐次、线性、次、幂与阶](/knowledge/foundations/classification-terms/)。

指数与对数是三条主线的交汇点：

1. **微积分**：$(\mathrm e^x)'=\mathrm e^x$、$(\ln x)'=1/x$，进而 $\int\frac1x\,\mathrm dx=\ln|x|+C$；指数函数与对数函数是解微分方程 $y'=ky$ 的基本工具。
2. **复数与三角**：欧拉公式把指数与三角合一，棣莫弗公式、复数辐角、傅里叶变换都从这里出发。公式的幂级数推导留在本文；复数如何用它做旋转与求根，见[复数：从二次方程的“没解”到平面上的旋转](/knowledge/algebra/complex-numbers/)。
3. **建模与统计**：指数增长/衰减、逻辑斯蒂增长、正态分布密度 $\mathrm e^{-x^2/2}$、熵公式 $-\sum p\ln p$ 都建立在指数与对数之上。

## 练习

1. 计算 $27^{2/3}-\log_2\frac18+\lg25+\lg4$。
2. 解方程 $\log_2(x-1)+\log_2(x+1)=3$。
3. 解不等式 $2^{x^2-1}\le4^x$。
4. 比较 $\log_2 3$ 与 $\log_3 4$ 的大小，并说明理由。
5. 某放射性物质半衰期为 8 天，初始质量 100 mg。求 24 天后的剩余质量；再求质量剩到 10 mg 所需的时间。

<details><summary>展开参考解答</summary>

1. $27^{2/3}=9$，$\log_2\frac18=-3$，$\lg25+\lg4=\lg100=2$，所以原式 $=9-(-3)+2=14$。
2. 定义域要求 $x>1$。由 $\log_2[(x-1)(x+1)]=3$ 得 $(x-1)(x+1)=8$，即 $x^2=9$，故 $x=3$（$x=-3$ 不满足定义域，舍去）。
3. 化为同底：$2^{x^2-1}\le2^{2x}$。底数 $2>1$，不等号方向不变，得 $x^2-2x-1\le0$，解集为 $\left[1-\sqrt2,\,1+\sqrt2\right]$。
4. 因为 $3>2\sqrt2$，所以 $\log_2 3>\log_2 2\sqrt2=\frac32$；因为 $4<3\sqrt3$，所以 $\log_3 4<\log_3 3\sqrt3=\frac32$。因此 $\log_2 3>\log_3 4$。
5. 24 天是 3 个半衰期，剩余 $100\times\left(\frac12\right)^3=12.5\ \text{mg}$。设经过 $t$ 天剩 10 mg，则 $100\times\left(\frac12\right)^{t/8}=10$，即 $2^{-t/8}=0.1$，所以 $t=8\log_2 10\approx8\times3.322\approx26.6$ 天。

</details>

## 整条链

1. 重复乘法 $\to$ 整数指数 $\to$ 保持运算律推广出 $a^0$、$a^{-n}$；
2. 根式 $\to$ 有理指数 $a^{m/n}$；稠密性 + 连续性 $\to$ 实数指数；
3. 指数函数 $a^x$：过 $(0,1)$，单调性由底数决定，$y=0$ 为渐近线；
4. 复利极限 $\left(1+\frac1n\right)^n\to\mathrm e$，得到自然底数与 $\mathrm e^x$；
5. 反函数 $\to\log_a x$；运算律由指数律翻译而来；换底公式把任意底归到 $\ln$；
6. 方程与不等式：同底化、取对数、换元、检验定义域；
7. 应用：复利、半衰期、pH、分贝、震级；
8. 导数预告：$(\mathrm e^x)'=\mathrm e^x$、$(\ln x)'=1/x$；欧拉公式把指数与三角合并。

**一条重复乘法，一路走到欧拉公式。**
