---
title: 概率空间与条件概率：从古典概型到测度论
description: 从事件与样本空间出发，用 σ-代数与概率测度重写概率公理，讲透条件概率、全概率公式与贝叶斯公式、独立性、随机变量与分布，并把离散、连续概型统一在同一个框架里。
stages: [本科]
branches: [概率与统计]
level: 进阶
studyTime: 6–8 小时
prerequisites: [随机事件与概率, 概率与随机变量, 集合与逻辑记号, 极限：从逼近到严格定义, 积分学：从面积到微积分基本定理]
next: [随机变量, 大数定律与中心极限定理, 测度与勒贝格积分, 随机过程, 统计推断]
previousArticle: differential-equations/pde-intro
nextArticle: discrete-mathematics/graph-theory
order: 65
status: ready
references:
  - title: Grinstead and Snell, Introduction to Probability (LibreTexts)
    url: https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)
    note: 开放概率论教材，从古典概型、条件概率讲到随机变量、期望与大数定律，例子丰富。
  - title: MIT OCW 18.05 Introduction to Probability and Statistics
    url: https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/
    note: MIT 概率论与统计入门公开课，含事件、条件概率、贝叶斯与随机变量的完整讲义和习题。
  - title: MIT OCW 18.175 Theory of Probability
    url: https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/
    note: 测度论视角的严格概率论课程，σ-代数、可测函数、积分与条件期望的标准参考。
recommendedReading:
  - title: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (LibreTexts)
    url: https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)
    note: 把概率空间、分布、期望与随机过程连成一条线的开放教材，适合在本文后继续深入测度论概率。
---

## 引子：为什么“等可能”不够用

中学里的概率通常这样算：样本空间有 $n$ 个等可能结果，事件 $A$ 含 $k$ 个结果，于是 $P(A)=k/n$。这套方法在掷骰子、抽球时很好用，但一遇到连续问题就失灵：

- 在 $[0,1]$ 上随机取一个实数，“取到某个具体点 $x$”的可能性应该是多少？如果每个点概率都是正数，可数多个点加起来就会超过 $1$；所以每个点的概率只能是 $0$。可是区间 $[0,1/2]$ 的概率又应该是 $1/2$。
- 所有可能结果的集合大到无法逐个列举时，事件该怎么定义？概率又该定义在哪些集合上？

柯尔莫哥洛夫在 1933 年用测度论给出了一套公理化答案：概率不是“数结果个数”，而是定义在事件族上的一个**测度**。本文沿着“样本空间 → σ-代数 → 概率测度 → 条件概率 → 随机变量”的顺序，把中学的古典概型重写成一套能容纳离散与连续的框架。

## 样本空间与事件

**样本空间** $\Omega$ 是随机试验所有可能结果的集合，元素 $\omega\in\Omega$ 称为一个**样本点**（结果）。**事件**是 $\Omega$ 的子集；事件发生就是试验结果落入该子集。

例如：

- 掷两枚硬币：$\Omega=\{(正,正),(正,反),(反,正),(反,反)\}$；
- 掷一枚骰子直到出现 $6$：$\Omega=\{6,16,116,\dots\}$，是可数无限集；
- 在 $[0,1]$ 上随机取点：$\Omega=[0,1]$，是不可数集。

事件之间可以做集合运算：

- $A\cup B$：$A$ 或 $B$ 发生；
- $A\cap B$：$A$ 与 $B$ 同时发生；
- $A^c=\Omega\setminus A$：$A$ 不发生；
- 互斥：$A\cap B=\varnothing$。

德摩根律把并、交、补联系起来：$(A\cup B)^c=A^c\cap B^c$，$(A\cap B)^c=A^c\cup B^c$。

对于有限或可数样本空间，任意子集都能赋予概率，事件族可以取整个幂集 $2^\Omega$。但当 $\Omega=[0,1]$ 时，幂集实在太大：其中存在无法被一致地赋予“长度”的子集（不可测集）。因此必须先把“允许讨论的事件”挑选出来，这正是 σ-代数的任务。

## σ-代数：把事件族选好

:::definition[σ-代数]

$\Omega$ 的子集族 $\mathcal F$ 称为**σ-代数**，如果：

1. $\Omega\in\mathcal F$；
2. 若 $A\in\mathcal F$，则 $A^c\in\mathcal F$（对补封闭）；
3. 若 $A_1,A_2,\dots\in\mathcal F$，则 $\bigcup_{n=1}^{\infty}A_n\in\mathcal F$（对可数并封闭）。

此时 $(\Omega,\mathcal F)$ 称为**可测空间**，$\mathcal F$ 中的元素称为**事件**（或可测集）。

:::

由定义可推出 $\varnothing\in\mathcal F$，且 σ-代数对可数交、差也封闭（用德摩根律）。它为了“做概率”而必须封闭于“不发生”和“可数次或者”，因为后面概率的可数可加性只对事件族中的集合成立。

### 几个基本例子

- **离散情形**：$\Omega$ 有限或可数时，常取 $\mathcal F=2^\Omega$，所有子集都是事件。
- **Borel σ-代数**：当 $\Omega=\mathbb R$ 时，取包含所有开区间的最小 σ-代数，记作 $\mathcal B(\mathbb R)$，其中的集合称为**博雷尔集**。区间、开集、闭集、可数并交都在其中；概率统计中遇到的事件几乎都属于 $\mathcal B(\mathbb R)$。
- **由划分生成**：若 $\Omega$ 被分成可数个不交的块 $B_1,B_2,\dots$，则这些块的任意可数并构成 σ-代数，对应“只观察属于哪一块”的粗糙信息。
- **迹 σ-代数**：把 $\mathbb R$ 上的 σ-代数限制到子集 $A\subseteq\Omega$ 上，得到 $\{A\cap E:E\in\mathcal F\}$。

如果 $\mathcal G\subseteq\mathcal F$ 也是 σ-代数，称 $\mathcal G$ 为 $\mathcal F$ 的**子 σ-代数**。在随机过程中，子 σ-代数常被解释为“截至某时刻已经掌握的信息”。

## 概率测度：柯尔莫哥洛夫公理

:::definition[概率空间]

概率空间是一个三元组 $(\Omega,\mathcal F,P)$，其中 $(\Omega,\mathcal F)$ 是可测空间，$P:\mathcal F\to[0,1]$ 是定义在事件上的函数，满足：

1. **非负性**：对任意 $A\in\mathcal F$，$P(A)\ge0$；
2. **规范性**：$P(\Omega)=1$；
3. **可数可加性**：若 $A_1,A_2,\dots\in\mathcal F$ 两两不交，则
$$P\!\left(\bigcup_{n=1}^{\infty}A_n\right)=\sum_{n=1}^{\infty}P(A_n).$$

$P$ 称为**概率测度**，$P(A)$ 称为事件 $A$ 的概率。

:::

为什么要求“可数”可加而不是“任意”可加？因为可以取一列互不相交的集合来求和；如果允许不可数多个零概率点相加，就会得到 $0$ 与 $1$ 之间的矛盾（区间 $[0,1]$ 是无穷多个点组成的）。

### 从公理推出常用性质

以下性质都可以从三条公理推出：

- $P(\varnothing)=0$；
- $P(A^c)=1-P(A)$；
- **单调性**：若 $A\subseteq B$，则 $P(A)\le P(B)$；
- 若 $A\subseteq B$，则 $P(B\setminus A)=P(B)-P(A)$；
- **加法公式**：$P(A\cup B)=P(A)+P(B)-P(A\cap B)$；
- **容斥原理**：$P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C)$；
- **连续性**：若 $A_n\uparrow A$（递增并），则 $P(A_n)\to P(A)$；若 $A_n\downarrow A$（递减交），且 $P(A_1)<\infty$，则 $P(A_n)\to P(A)$；
- **次可加性（并界）**：$P\!\left(\bigcup_{n=1}^{\infty}A_n\right)\le\sum_{n=1}^{\infty}P(A_n)$。

其中加法公式的证明就是一个标准拆分：把 $A\cup B$ 写成不交的 $A$ 与 $B\setminus A$，而 $B$ 写成不交的 $A\cap B$ 与 $B\setminus A$，再用 $P(B)=P(A\cap B)+P(B\setminus A)$ 消去 $P(B\setminus A)$。

### 离散概型与连续概型

**离散概率测度**：若 $\Omega=\{\omega_1,\omega_2,\dots\}$ 可数，给每个样本点赋非负数 $p_i$，且 $\sum_i p_i=1$，则对任意事件 $A$ 定义 $P(A)=\sum_{\omega_i\in A}p_i$。等可能情形就是 $p_i=1/n$。

**连续均匀分布**：在 $\Omega=[0,1]$ 上取 Borel σ-代数，定义 $P(A)$ 为 $A$ 的长度（更准确地说，是勒贝格测度限制在 $[0,1]$ 上）。于是区间 $[a,b]\subseteq[0,1]$ 的概率为 $b-a$，单点集的概率为 $0$。这说明“概率为 $0$”并不等于“不可能”：在 $[0,1]$ 上随机取点，取到恰好 $1/2$ 的概率是 $0$，但 $1/2$ 明明是可能的结果。

更一般地，若存在非负可积函数 $f$ 使

$$P(A)=\int_A f(x)\,\mathrm dx,$$

则称 $f$ 为概率密度。密度可以大于 $1$：在 $[0,1/2]$ 上均匀分布的密度是 $2$，因为密度是“单位长度上的概率”，不是概率本身。

## 条件概率

:::definition[条件概率]

设 $A,B\in\mathcal F$ 且 $P(B)>0$。在事件 $B$ 已经发生的条件下，事件 $A$ 发生的**条件概率**定义为

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$

:::

$P(B)=0$ 时这个比值没有定义；此时条件概率需要借助条件期望等工具才能严格处理，不能简单地对 $0$ 取商。

条件概率的直观含义是“把样本空间缩小到 $B$ 里，再在 $B$ 内重新分配概率”。对固定的 $B$，映射 $A\mapsto P(A\mid B)$ 本身也是一个概率测度：非负、$P(\Omega\mid B)=1$、对不交事件可数可加。

### 乘法公式与链式法则

由定义直接得到**乘法公式**：

$$P(A\cap B)=P(A\mid B)P(B)=P(B\mid A)P(A).$$

对 $n$ 个事件反复使用：

$$P(A_1\cap A_2\cap\dots\cap A_n)=P(A_1)\,P(A_2\mid A_1)\,P(A_3\mid A_1\cap A_2)\cdots P(A_n\mid A_1\cap\dots\cap A_{n-1}).$$

**例**：从含 $3$ 个红球、$2$ 个白球的袋中不放回地取两次。第一次取到红球且第二次也取到红球的概率为

$$\frac35\times\frac24=\frac3{10}.$$

也可以用组合数验证：$\binom32/\binom52=3/10$。

## 全概率公式与贝叶斯公式

:::definition[全概率公式与贝叶斯公式]

设 $B_1,B_2,\dots,B_n$ 是 $\Omega$ 的一个划分：两两不交且并为 $\Omega$，且 $P(B_i)>0$。则对任意事件 $A$，

$$P(A)=\sum_{i=1}^{n}P(A\mid B_i)P(B_i).$$

若 $P(A)>0$，进一步有

$$P(B_k\mid A)=\frac{P(A\mid B_k)P(B_k)}{\sum_{i=1}^{n}P(A\mid B_i)P(B_i)}.$$

前者称为**全概率公式**，后者称为**贝叶斯公式**。

:::

全概率公式把“直接算 $A$”拆成“先按 $B_i$ 分类，再在每一类里算 $A$”；贝叶斯公式则反过来，从观察到的结果 $A$ 推断它来自哪个原因 $B_k$。

### 例子：筛查检测为什么会“假阳性很多”

设某疾病在人群中的患病率为 $1\%$（$P(D)=0.01$）。检测的灵敏度为 $99\%$，即 $P(+\mid D)=0.99$；特异度为 $95\%$，即 $P(+\mid D^c)=0.05$。某人检测结果为阳性，他真正患病的概率是多少？

由贝叶斯公式：

$$P(D\mid +)=\frac{0.99\times0.01}{0.99\times0.01+0.05\times0.99}=\frac{0.0099}{0.0099+0.0495}=\frac{0.0099}{0.0594}=\frac16\approx16.7\%.$$

虽然检测本身相当准确，但因为患病率很低，绝大多数阳性来自健康人的假阳性，所以阳性者真正患病的概率只有约 $1/6$。这正是“基础比率谬误”：只看 $P(+\mid D)$ 而忽略先验 $P(D)$，会严重高估患病概率。

## 独立性

:::definition[相互独立]

若事件 $A,B$ 满足

$$P(A\cap B)=P(A)P(B),$$

则称 $A$ 与 $B$ **相互独立**。

:::

当 $P(B)>0$ 时，独立性等价于 $P(A\mid B)=P(A)$：知道 $B$ 发生并不改变 $A$ 的概率。独立与互斥是两回事：若 $A,B$ 互斥且 $P(A)>0,P(B)>0$，则 $P(A\cap B)=0\ne P(A)P(B)$，它们一定不独立；反过来，独立事件通常可以同时发生。

### 两两独立不等于相互独立

对三个事件 $A,B,C$，**相互独立**要求

$$P(A\cap B)=P(A)P(B),\quad P(A\cap C)=P(A)P(C),\quad P(B\cap C)=P(B)P(C),$$

并且还要

$$P(A\cap B\cap C)=P(A)P(B)P(C).$$

只满足前三个等式称为**两两独立**，它推不出三者相互独立。

**反例**：抛两枚公平硬币，令

- $A$：第一枚是正面；
- $B$：第二枚是正面；
- $C$：恰好出现一次正面。

则 $P(A)=P(B)=P(C)=1/2$，且 $P(A\cap B)=P(A\cap C)=P(B\cap C)=1/4$，两两独立；但 $A\cap B\cap C=\varnothing$，其概率为 $0\ne1/8$。

条件独立则是另一个概念：在给定 $C$ 的条件下 $A,B$ 独立，写为 $P(A\cap B\mid C)=P(A\mid C)P(B\mid C)$；它既不蕴含独立，也不被独立蕴含。

## 随机变量与分布

有了概率空间，随机变量就可以严格定义为一个**可测函数**。

:::definition[随机变量与分布]

定义在 $(\Omega,\mathcal F,P)$ 上的实值函数 $X:\Omega\to\mathbb R$ 若满足：对每个博雷尔集 $B\in\mathcal B(\mathbb R)$，

$$\{X\in B\}=\{\omega\in\Omega:X(\omega)\in B\}\in\mathcal F,$$

则称 $X$ 为**随机变量**。它的**分布**是 $\mathbb R$ 上的概率测度 $P_X$，定义为

$$P_X(B)=P(X\in B).$$

:::

可测性的意义是：每个形如“$X$ 落在某个区间”的事件都必须属于 $\mathcal F$，否则无法谈它的概率。

随机变量的**分布函数**定义为

$$F_X(x)=P(X\le x),\qquad x\in\mathbb R.$$

它有三条基本性质：

- 单调不减；
- 右连续；
- $\lim_{x\to-\infty}F_X(x)=0$，$\lim_{x\to+\infty}F_X(x)=1$。

$F_X$ 与分布 $P_X$ 互相决定：$P(a<X\le b)=F_X(b)-F_X(a)$，再由连续性从区间推广到所有博雷尔集。

常见例子：

- **伯努利变量**：$X$ 只取 $0,1$，$P(X=1)=p$，分布函数是阶梯函数；
- **示性变量**：对事件 $A$，定义 $\mathbf 1_A(\omega)=1$ 当 $\omega\in A$，否则为 $0$；它的期望就是 $P(A)$；
- **连续均匀变量**：$X$ 在 $[0,1]$ 上取值，$F_X(x)=0$（$x<0$）、$x$（$0\le x\le1$）、$1$（$x>1$）。

中学里“随机变量”常被直接理解为“取值的分布表或密度”，而测度论的公理化定义把底层的样本空间和分布分开了：同一个分布可以在不同的概率空间上实现。例如掷一枚公平硬币（$X=1$ 表示正面）与从一个含一红一白的袋中摸一个球（$Y=1$ 表示红球），$X$ 与 $Y$ 的分布相同，但样本空间与试验完全不同。

## 期望的测度论定义（预告）

对随机变量 $X$，若积分 $\int_\Omega X\,\mathrm dP$ 存在，则定义其**期望**

$$\mathbb E[X]=\int_\Omega X(\omega)\,P(\mathrm d\omega).$$

这是勒贝格积分。它在离散与连续两种情形下分别化为：

- 离散变量：$\mathbb E[X]=\sum_i x_i P(X=x_i)$；
- 连续变量（有密度 $f$）：$\mathbb E[X]=\int_{\mathbb R}x f(x)\,\mathrm dx$。

对非负变量，$X\le Y\Rightarrow\mathbb E[X]\le\mathbb E[Y]$；当 $\mathbb E\lvert X\rvert<\infty$ 时称 $X$ 可积，此时期望线性且连续。期望的完整展开——期望、方差、协方差、条件期望与收敛定理——留在后续测度论课程与[概率与随机变量](/knowledge/probability/random-variables/)中继续。

## 常见误区

- **把“概率为 $0$”等同于“不可能”**：在连续均匀分布中每个单点概率都是 $0$，但区间内的点确实可能出现；准确说法是“几乎必然不发生”（概率为 $0$）。
- **把密度当成概率**：密度 $f(x)$ 可以大于 $1$，概率是密度在区间上的积分；$P(X=x)=0$ 对连续变量恒成立，但这不代表 $X$ 不能等于 $x$。
- **忘记条件是 $P(B)>0$**：$P(A\mid B)=P(A\cap B)/P(B)$ 在 $P(B)=0$ 时没有定义。
- **把互斥与独立混为一谈**：互斥是“不能同时发生”，独立是“互不影响”；在正概率下两者互相排斥。
- **以为两两独立就能推出相互独立**：三个事件还需要乘积等式 $P(A\cap B\cap C)=P(A)P(B)P(C)$。
- **在不可数样本空间上直接使用幂集**：$[0,1]$ 上存在不可测集，必须选定 σ-代数（如 Borel σ-代数）再定义概率。
- **只把注意力放在 $P(A\mid B)$ 而忽略 $P(B\mid A)$**：贝叶斯公式说明两者被先验概率 $P(A)$ 和 $P(B)$ 联系起来。
- **把全概率公式用在不是划分的事件上**：各 $B_i$ 必须两两不交且并为 $\Omega$，否则会重复计算或漏算。

## 知识脉络

1. 样本空间 $\Omega$ 收集所有结果，事件是 $\Omega$ 的子集；
2. 为处理不可数样本空间，用 σ-代数 $\mathcal F$ 规定哪些子集可以谈概率；
3. 概率测度 $P:\mathcal F\to[0,1]$ 满足规范性、非负性与可数可加性；
4. 由公理推出补事件、单调性、加法公式、容斥与连续性；
5. 条件概率 $P(A\mid B)$ 把样本空间限制到 $B$，乘法公式处理交事件；
6. 全概率公式按划分分类求和，贝叶斯公式从结果反推原因；
7. 独立性用乘积等式刻画；两两独立弱于相互独立；
8. 随机变量是可测函数，分布是它在 $\mathbb R$ 上诱导的概率测度；
9. 期望是 Lebesgue 积分 $\int X\,\mathrm dP$，把离散求和与连续积分统一。

## 练习

1. 设 $\Omega=\{1,2,3,4\}$，定义 $P(\{i\})=i/10$。求 $P(\{2,4\})$、$P(\{3,4\})$ 以及 $P(\{2,4\}\mid\{3,4\})$。
2. 从三条公理出发证明：$P(A\cup B)=P(A)+P(B)-P(A\cap B)$。
3. 抛两枚公平硬币，令 $A$ 为第一枚正面、$B$ 为第二枚正面、$C$ 为恰好一次正面。验证 $A,B,C$ 两两独立，但不相互独立。
4. 某疾病患病率 $0.01$，检测灵敏度 $0.99$，特异度 $0.95$。某人检测阳性，求其患病概率；如果连续两次独立检测都为阳性，患病概率大约是多少？
5. 设 $X$ 在 $[0,1]$ 上均匀分布。求 $F_X(x)$、$P(1/3\le X\le2/3)$ 与 $P(X=1/2)$。
6. 设 $P(B)>0$，证明对任意 $A\in\mathcal F$，$P_B(A)=P(A\mid B)$ 是 $\mathcal F$ 上的概率测度。

<details><summary>展开参考解答</summary>

1. $P(\{2,4\})=\frac{2+4}{10}=\frac35$，$P(\{3,4\})=\frac{7}{10}$，而 $\{2,4\}\cap\{3,4\}=\{4\}$ 的概率为 $\frac4{10}$。所以 $P(\{2,4\}\mid\{3,4\})=\frac{4/10}{7/10}=\frac47$。

2. 把 $A\cup B$ 拆成不交的 $A$ 与 $B\setminus A$，得 $P(A\cup B)=P(A)+P(B\setminus A)$。又把 $B$ 拆成不交的 $A\cap B$ 与 $B\setminus A$，得 $P(B)=P(A\cap B)+P(B\setminus A)$，即 $P(B\setminus A)=P(B)-P(A\cap B)$。代回即得结论。

3. 样本空间为 $\{HH,HT,TH,TT\}$，每个结果概率 $1/4$。$A=\{HH,HT\}$，$B=\{HH,TH\}$，$C=\{HT,TH\}$，概率都为 $1/2$。$A\cap B=\{HH\}$、$A\cap C=\{HT\}$、$B\cap C=\{TH\}$ 的概率都为 $1/4=P(A)P(B)$，故两两独立；但 $A\cap B\cap C=\varnothing$，概率为 $0\ne1/8$，故不相互独立。

4. 第一次阳性时 $P(D\mid +)=\frac{0.99\times0.01}{0.99\times0.01+0.05\times0.99}=\frac16\approx16.7\%$。连续两次独立阳性时，似然比为第一次的平方：

$$P(D\mid ++)=\frac{(0.99)^2\times0.01}{(0.99)^2\times0.01+(0.05)^2\times0.99}=\frac{0.009801}{0.009801+0.002475}\approx79.8\%.$$

也就是说，单次阳性只有约 $1/6$ 的患病概率，连续两次独立阳性才上升到约 $80\%$。

5. $F_X(x)=0$（$x<0$），$F_X(x)=x$（$0\le x\le1$），$F_X(x)=1$（$x>1$）。$P(1/3\le X\le2/3)=2/3-1/3=1/3$。$P(X=1/2)=0$，因为单点集的长度为 $0$。

6. 非负性：$P(A\cap B)\ge0$，$P(B)>0$，故 $P_B(A)\ge0$。规范性：$P_B(\Omega)=P(\Omega\cap B)/P(B)=1$。可数可加性：若 $A_i$ 两两不交，则 $A_i\cap B$ 也两两不交，于是

$$P_B\!\left(\bigcup_i A_i\right)=\frac{P(\bigcup_i(A_i\cap B))}{P(B)}=\frac{\sum_i P(A_i\cap B)}{P(B)}=\sum_i P_B(A_i).$$

</details>

## 向前连接

- **概率与随机变量**：把贝叶斯公式与分布用于期望、方差、常见分布与条件期望；
- **极限与积分**：σ-代数的可数运算对应极限，期望的严格定义依赖勒贝格积分；
- **大数定律与中心极限定理**：研究独立同分布随机变量序列的收敛，是概率论与分析的汇合点；
- **统计推断**：参数估计、假设检验与贝叶斯推断都以条件概率和分布为语言；
- **随机过程**：用一族递增的 σ-代数刻画“随时间增加的信息”，条件期望成为核心工具；
- **机器学习**：朴素贝叶斯、隐马尔可夫模型与变分推断都建立在条件概率与独立性假设上。
