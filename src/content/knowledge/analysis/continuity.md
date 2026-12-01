---
title: 连续性与间断点
description: 用极限语言定义连续，分类间断点，推导连续运算与介值、最值、一致连续性定理，并厘清连续与可导的关系。
stages: [本科]
branches: [数学分析, 微积分, 函数]
level: 进阶
studyTime: 5–7 小时
prerequisites: [极限, 函数与映射, 实数与数轴]
next: [导数, 微分中值定理, 紧致性, 多元连续]
previousArticle: analysis/limits
nextArticle: calculus/derivative-intuition
order: 46
status: ready
references:
  - title: OpenStax, Calculus Volume 1, 2.4 Continuity
    url: https://openstax.org/books/calculus-volume-1/pages/2-4-continuity
    note: 连续的定义、间断点分类与连续函数定理。
  - title: Paul's Online Math Notes — Continuity
    url: https://tutorial.math.lamar.edu/Classes/CalcI/Continuity.aspx
    note: 连续判定与间断点例题。
  - title: Paul's Online Math Notes — Limits Intro
    url: https://tutorial.math.lamar.edu/Classes/CalcI/LimitsIntro.aspx
    note: 回看极限的直观与计算，作为连续性的前置。
  - title: OpenStax, Calculus Volume 1, 2.5 The Precise Definition of a Limit
    url: https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit
    note: ε-δ 语言，连续定义直接沿用。
recommendedReading:
  - title: OpenStax, Calculus Volume 1, 3.1 Defining the Derivative
    url: https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative
    note: 可导必连续的证明与导数定义。
  - title: OpenStax, Calculus Volume 1, 4.4 The Mean Value Theorem
    url: https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem
    note: 最值定理与端点极值，是罗尔定理的前置。
---

## 引子：连续就是"一笔画"

直观上，函数连续意味着图像没有断口：笔尖不离开纸面就能画完。这个说法对初学够用，但要证明"任何连续函数都能取到最大值"这类结论，必须把"没有断口"写成严格的极限条件。

上一篇建立了极限语言，这一篇只用一句话定义连续：

$$\boxed{\lim_{x\to a}f(x)=f(a)}$$

它同时要求三件事：$f(a)$ 有定义、极限存在、两者相等。任何一条不满足，就是间断点。

## 连续的定义

### 点处连续

函数 $f$ 在点 $a$ 连续，若：

1. $f(a)$ 有定义；
2. $\lim_{x\to a}f(x)$ 存在；
3. $\lim_{x\to a}f(x)=f(a)$。

用 $\varepsilon$–$\delta$ 写出来：对任意 $\varepsilon>0$，存在 $\delta>0$，使当 $|x-a|<\delta$ 时

$$|f(x)-f(a)|<\varepsilon$$

> **定义批注：** 与极限定义不同，这里写 $|x-a|<\delta$ 而**不排除** $x=a$。因为连续要把 $x=a$ 处的函数值也算进去。极限定义写 $0<|x-a|<\delta$，是在故意回避该点。

### 区间连续

- 在开区间 $(a,b)$ 上连续：区间内每一点都连续；
- 在闭区间 $[a,b]$ 上连续：内部每点连续，且在 $a$ 处右连续、在 $b$ 处左连续。

**左连续 / 右连续**：

$$\lim_{x\to a^-}f(x)=f(a)\quad\text{（左连续）},\qquad \lim_{x\to a^+}f(x)=f(a)\quad\text{（右连续）}$$

在闭区间端点只能谈单侧连续。

## 间断点分类

若 $f$ 在 $a$ 处不连续，称 $a$ 为间断点。

1. **可去间断点**：$\lim_{x\to a}f(x)$ 存在，但 $f(a)$ 无定义或不等于该极限。补上/改写 $f(a)$ 即可连续。

   例：$f(x)=\dfrac{x^2-1}{x-1}$ 在 $x=1$ 处无定义，但极限为 2；定义 $f(1)=2$ 后连续。

2. **跳跃间断点**：左右极限都存在但不相等。

   例：符号函数 $\operatorname{sgn}(x)$，左极限 $-1$、右极限 $1$，跳跃幅度 2。

3. **无穷间断点**：极限为无穷大。

   例：$f(x)=1/x$ 在 $x=0$ 处。

4. **振荡间断点**：极限不存在且不趋于无穷，函数无限振荡。

   例：$f(x)=\sin(1/x)$ 在 $x\to0$ 时。

前两类合称**第一类间断点**，后两类为**第二类间断点**。

## 连续函数的运算

设 $f,g$ 在 $a$ 处连续，则

$$f\pm g,\quad fg,\quad \frac fg\ (g(a)\ne0),\quad |f|,\quad \max(f,g),\quad \min(f,g)$$

都在 $a$ 处连续。这是极限四则运算的直接推论。

**复合函数**：若 $g$ 在 $a$ 连续、$f$ 在 $g(a)$ 连续，则 $f\circ g$ 在 $a$ 连续：

$$\lim_{x\to a}f(g(x))=f\left(\lim_{x\to a}g(x)\right)=f(g(a))$$

**反函数**：若 $f$ 在区间上严格单调且连续，则其反函数也在对应区间上连续。指数与对数、正弦与反正弦都是典型例子。

## 闭区间上的三大定理

这些定理依赖实数的完备性，是连续函数最有用的性质。都要求**闭区间**——开区间或无界区间上不一定成立。

### 有界性与最值定理

若 $f$ 在 $[a,b]$ 上连续，则：

- $f$ 在 $[a,b]$ 上有界；
- $f$ 在 $[a,b]$ 上取得最大值和最小值，即存在 $x_m,x_M\in[a,b]$ 使

$$f(x_m)\le f(x)\le f(x_M)\quad(\forall x\in[a,b])$$

> **定义批注：** 闭区间不可换成开区间。$f(x)=1/x$ 在 $(0,1)$ 上连续但无界；$f(x)=x$ 在 $(0,1)$ 上连续但取不到最大值。

### 介值定理

若 $f$ 在 $[a,b]$ 上连续，且 $u$ 介于 $f(a)$ 与 $f(b)$ 之间，则存在 $c\in[a,b]$ 使

$$f(c)=u$$

特别地，若 $f(a)f(b)<0$，则 $(a,b)$ 内至少有一个零点——这就是二分法求根的理论依据。

### 一致连续性

点处连续中，$\delta$ 依赖 $\varepsilon$ 和点 $a$。若对给定 $\varepsilon$，存在一个只依赖 $\varepsilon$ 的 $\delta$，对整个区间内**所有**点都有效，则称 $f$ 在区间上**一致连续**：

$$\forall\varepsilon>0,\ \exists\delta>0,\ \forall x,y\in I:\ |x-y|<\delta\Rightarrow|f(x)-f(y)|<\varepsilon$$

**海涅–康托尔定理**：闭区间 $[a,b]$ 上的连续函数必一致连续。

**例**：$f(x)=x^2$ 在 $\mathbb R$ 上逐点连续但不一致连续（斜率无界）；在 $[0,1]$ 上一致连续。$f(x)=\sqrt x$ 在 $[0,1]$ 上一致连续，尽管在 0 处导数无穷——说明可导不是一致的必要条件。

## 连续与可导

**可导必连续**：若 $f$ 在 $a$ 处可导，则

$$\lim_{x\to a}\big(f(x)-f(a)\big)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}\cdot(x-a)=f'(a)\cdot0=0$$

故 $\lim_{x\to a}f(x)=f(a)$，即连续。

**连续不一定可导**：$f(x)=|x|$ 在 0 处连续但左右导数不同；魏尔斯特拉斯函数处处连续却处处不可导。

> **定义批注：** "连续"只要求函数值连续变化，"可导"要求变化率有确定极限。后者是强得多的条件。

## 多元连续的一个提醒

多元函数 $f(x,y)$ 在 $(a,b)$ 连续，要求 $(x,y)\to(a,b)$ 时**沿任意路径**都有 $f(x,y)\to f(a,b)$。偏导存在甚至各方向方向导数存在，都不保证连续。

例：

$$f(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2},&(x,y)\ne(0,0)\\0,&(x,y)=(0,0)\end{cases}$$

沿 $y=kx$ 趋近时极限为 $\dfrac{k}{1+k^2}$，依赖 $k$，故在原点不连续，尽管沿坐标轴方向都趋于 0。详见[向量分析篇](/knowledge/analysis/vector-calculus/)。

## 常见误区

- 把"极限存在"等同于"连续"：还要 $f(a)$ 有定义且等于极限；
- 忽略闭区间条件：最值定理、一致连续性都需要紧性；
- 认为连续一定可导：$|x|$ 是反例；
- 认为偏导存在就能推出多元连续：沿路径趋近才是对的；
- 把一致连续理解成"斜率有界"：$\sqrt x$ 在 $[0,1]$ 上导数在 0 处无界但仍一致连续。

## 知识脉络

1. 连续 = 极限存在且等于函数值；$\varepsilon$–$\delta$ 定义与极限只差一个 $0<$；
2. 间断点分为可去、跳跃、无穷、振荡四类；
3. 连续函数对四则运算、复合与反函数封闭；
4. 闭区间连续 ⇒ 有界、取到最值、满足介值定理、一致连续；
5. 可导 ⇒ 连续，反之不成立；
6. 多元连续要求任意路径一致趋近，偏导不足以保证。

## 练习

1. 判断 $f(x)=\dfrac{x^2-1}{x-1}$ 在 $x=1$ 的间断类型，并说明如何补成连续。
2. 设 $f(x)=\begin{cases}x\sin\frac1x,&x\ne0\\0,&x=0\end{cases}$，判断在 0 处是否连续。
3. 用介值定理证明 $x^3+x-1=0$ 在 $(0,1)$ 内有根。
4. 说明 $f(x)=1/x$ 在 $(0,1)$ 上为什么不满足最值定理。
5. 判断 $f(x)=x^2$ 在 $\mathbb R$ 与 $[0,1]$ 上是否一致连续。

<details><summary>查看答案</summary>

1. 可去间断点。极限为 2，定义 $f(1)=2$ 后连续。

2. 连续。因为 $|x\sin(1/x)|\le|x|\to0$，夹逼得极限为 $0=f(0)$。

3. $g(x)=x^3+x-1$ 连续，$g(0)=-1<0$，$g(1)=1>0$，由介值定理存在 $c\in(0,1)$ 使 $g(c)=0$。

4. 区间不是闭区间。$f$ 在 $(0,1)$ 上连续但无界，取不到最大值。

5. 在 $\mathbb R$ 上不一致连续（斜率无界）；在 $[0,1]$ 上连续且区间闭，由海涅–康托尔定理一致连续。

</details>

## 向前连接

- **导数**：可导必连续，导数的存在性检查从连续性开始；
- **微分中值定理**：罗尔定理依赖闭区间连续与开区间可导，最值定理是其基础；
- **紧致性与一致连续**：本文是拓扑学"紧集上连续函数"的一维特例；
- **多元连续**：路径依赖与全微分，见向量分析篇。
