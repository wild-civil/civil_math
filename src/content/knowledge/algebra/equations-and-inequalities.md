---
title: 方程与不等式
description: 把数量关系写成等式或不等式，用等式性质求解，并通过代入检验答案和识别解的情况。
stages: [初中, 高中]
branches: [代数]
level: 基础
studyTime: 2–3 小时
prerequisites: [有理数与数轴, 代数式、整式与因式分解, 四则运算与估算]
next: [一次函数, 二元一次方程组, 多项式、方程与零点]
previousArticle: algebra/expressions-and-factoring
order: 12
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 初中数与代数包括方程与不等式，并强调用它们表达现实问题中的数量关系。
  - title: Common Core State Standards, Grade 7 Expressions and Equations, 7.EE.B.4
    url: https://www.thecorestandards.org/Math/Content/7/EE/B/4/
    note: 用变量表示量，并建立方程、不等式解决实际问题。
  - title: Common Core State Standards, Grade 8 Expressions and Equations
    url: https://www.thecorestandards.org/Math/Content/8/EE/
    note: 一元一次方程、解的个数和含有有理数系数的方程。
  - title: OpenStax, Prealgebra 2e, 8.1 Solve Equations Using Addition and Subtraction Properties
    url: https://openstax.org/books/prealgebra-2e/pages/8-1-solve-equations-using-the-subtraction-and-addition-properties-of-equality
    note: 等式两边同时加减同一个数，保持等式成立。
  - title: OpenStax, Prealgebra 2e, 8.2 Solve Equations Using Multiplication and Division Properties
    url: https://openstax.org/books/prealgebra-2e/pages/8-2-solve-equations-using-the-division-and-multiplication-properties-of-equality
    note: 等式两边同乘或同除非零数，并通过代入检验解。
recommendedReading:
  - title: OpenStax, Prealgebra 2e, Chapter 8 Review Exercises
    url: https://openstax.org/books/prealgebra-2e/pages/8-review-exercises
    note: 混合练习一元一次方程、等式性质和应用题。
---

:::definition[方程、解与不等式]

含有未知数的**等式**叫方程；使等式成立的未知数取值叫**解**，全体解组成**解集**。对等式两边做保持解集不变的变形叫**等价变形**。用 $<,\le,>,\ge$ 连接两个式子得到**不等式**，它的解通常是一段区间，而不是孤立的几个值。

**术语**：方程（equation）、解（solution）、解集（solution set）、等价变形（equivalent transformation）、不等式（inequality）、恒等式（identity）。

:::

## 等号表示两边的值相同

如果一张笔记本 $x$ 元，买 3 本再加上 12 元运费，总价是 57 元，那么

$$
3x+12=57.
$$

等号不是“答案马上要出来”的信号，而是在声明左边和右边代表同一个数。让等式成立的 $x$ 值叫方程的解。代入 $x=15$，左边为 $3\times15+12=57$，所以 15 是这个方程的解。

## 等式像天平，但操作必须保留等价

若 $a=b$，给两边同时加上同一个数 $c$，仍有 $a+c=b+c$；两边同时减去 $c$ 也一样。两边同乘任意数仍保持相等；两边同除一个**非零数**才可以保证得到等价方程。

![天平两边分别放着未知量x加2个单位块与5个单位块，移去两边相同的2个单位块仍然平衡。](/images/algebra/equation-balance.svg)

例如 $x+2=5$，两边同时减 2 得 $x=3$。图中的天平是理解模型：去掉两边同样多的重量后，平衡关系仍在。

**定义批注：** 解方程时通常做的是等价变形，即把原方程改写为具有相同解集的方程。两边同除以 0 不合法；若除以含变量的式子，还要先确认它不为 0，否则可能丢失解或引入不属于原方程的解。

## 解一元一次方程的步骤

解 $3x+12=57$：

$$
\begin{aligned}
3x+12&=57\\
3x&=45 &&\text{两边同时减 }12\\
x&=15 &&\text{两边同时除以 }3
\end{aligned}
$$

最后代回原式检查：$3\times15+12=57$。检验不是多余步骤；它能发现符号、移项或运算错误。所谓“移项变号”是两边同时加减同一项的简写，理解等式两边做同一操作更可靠。

## 先把两边化简

求解 $2(x+3)+x=18$：先用分配律展开并合并同类项，得到 $3x+6=18$；两边减 6 得 $3x=12$，再除以 3 得 $x=4$。代入原式：$2(4+3)+4=18$，成立。

若未知数在等号两侧，例如 $5x+2=2x+14$，两边减 $2x$、再减 2，得到 $3x=12$，所以 $x=4$。把变量项集中在一边只是书写策略，真正依据仍是等式性质。

## 方程可能有一个解、无解或无穷多个解

化简后出现 $x=4$，说明唯一解是 4；出现 $3=5$，这是矛盾，原方程无解；出现 $0=0$，恒成立，原方程对定义域中的每个 $x$ 都成立。

- $2(x+1)=2x+2$ 化简为 $2x+2=2x+2$，任意实数都满足。
- $2(x+1)=2x+5$ 化简为 $2x+2=2x+5$，得到 $2=5$，没有解。

这里说“任意实数”以变量取值范围为实数为前提。若问题中 $x$ 表示人数，定义域通常是非负整数；应用题中必须把代数解放回语境判断。

## 不等式描述一段范围

方程常问“哪个值恰好满足关系”；不等式则描述满足条件的一整段取值。$x+2<5$ 两边减 2，得 $x<3$，解集是数轴上 3 左边的所有实数。

两边同乘或同除正数，不等号方向不变；乘或除以负数，方向要反过来。例如

$$
-2x<6\quad\Longrightarrow\quad x>-3.
$$

理由可以从数轴理解：乘以 $-1$ 会把数轴左右翻转，原来的大小顺序随之反向。若两边只加减同一个数，不会翻转，因此方向不变。

## 例题：手机套餐

套餐 A 月费 30 元，每用 1 GB 另付 2 元；套餐 B 月费 54 元，额外流量不收费。使用多少 GB 时费用相同？

设使用 $x$ GB。两种费用分别为 $30+2x$ 与 54，列方程：

$$
30+2x=54,\qquad 2x=24,\qquad x=12.
$$

使用 12 GB 时费用相同，都是 54 元。若题目问哪个套餐更便宜，则要分别解不等式，或根据临界点 12 GB 比较两侧情形；方程本身只给出相等的临界点。

## 糖水不等式：把直觉写成不等式

小学那杯 200 克糖水（20 克糖、180 克水）给过一个直觉：加糖变甜、加水变淡，因为「糖」和「整杯」有时一起变、有时只有分母变。那里靠具体数字，这里用字母和不等式一次讲清楚。设糖 $s$ 克、水 $w$ 克，浓度是

$$
c=\frac{s}{s+w}\qquad(0<c<1).
$$

**只加水** $\Delta>0$：分子不变、分母变大，$\frac{s}{s+w+\Delta}<\frac{s}{s+w}=c$，一定变淡。这一步只用「分子相同、分母越大分数越小」。

**加糖** $\Delta>0$：分子分母同时加同一个数。写成一般命题：设 $0<a<b$、$m>0$，比较 $\frac ab$ 与 $\frac{a+m}{b+m}$。因为 $b>0$ 且 $b+m>0$，交叉相乘不改变不等号方向：

$$
\frac ab<\frac{a+m}{b+m}\iff a(b+m)<b(a+m)\iff ab+am<ab+bm\iff am<bm.
$$

最后一步由 $a<b$ 与 $m>0$ 保证，于是

$$
\frac ab<\frac{a+m}{b+m}<1.
$$

把 $a=s$、$b=s+w$、$m=\Delta$ 代回去，就是「加糖变甜，但浓度永远小于 1」。注意 $a<b$ 是关键条件：若 $a>b$（假分数），不等号整体反向，$\frac ab>\frac{a+m}{b+m}>1$；$a=b$ 时恒等于 1。

**再一般一点**：分子加 $m$、分母加 $n$ 时，比较 $a(b+n)$ 与 $b(a+m)$，也就是比较 $an$ 与 $bm$。$\frac mn>\frac ab$ 则变大，$\frac mn<\frac ab$ 则变小，相等则不变。新加进来的那一小口自己的「浓度」$\frac mn$ 决定整体往哪走，混合结果一定夹在两者之间——这是加权平均的性质，也是不等式最常用的一种「夹住」思路。

:::warning[别把「同加」当成「同乘」]

等值分数是 $\frac ab=\frac{am}{bm}$（$m\ne0$），要求分子分母**同乘**；同加一般会改变比值。两者只差一个字，结论相反。

:::

回头看[分数表示什么](/knowledge/arithmetic/fractions/)：数字版回答「发生了什么」，这一节回答「为什么必然发生」。同一件事在小学用具体量、在初中用字母与不等式，往后学函数单调性时还会再遇到它。

:::tip[两边同除一个式子，为什么会悄悄丢掉解？]{fold}

解 $x^2=3x$ 时，两边同除以 $x$ 得 $x=3$，但 $x=0$ 这个解被丢掉了——因为除以 $x$ 默认了 $x\ne0$，恰好把要找的解排除在外。稳妥的做法是移项：$x^2-3x=0\Rightarrow x(x-3)=0$，再由「乘积为零则至少一个因式为零」得到 $x=0$ 或 $x=3$。

乘法也有对称的麻烦：解 $\sqrt{x}=x-2$ 时两边平方，可能把不满足原式的 $x$ 带进来（**增根**），所以必须代回检验。等价变形的判据是「解集不变」，而除以含未知数的式子、平方、去分母，都可能改变解集。

**想一想**：为什么说「移项要变号」其实不是一条独立规则，而是「两边同时减同一项」的简写？用等式性质解释一遍，再看它和本篇糖水不等式里「两边同加同减不改变方向」是不是同一个道理？

:::

## 练习

1. 解方程 $4x-7=21$，并代入检验。
2. 解方程 $3(x+2)=2x+11$。
3. 判断 $5(x-1)=5x-5$ 有一个解、无解还是无穷多个解。
4. 解不等式 $-3x+4\ge10$。

<details><summary>展开参考解答</summary>

1. 两边加 7 得 $4x=28$，所以 $x=7$。检验：$4\times7-7=21$。
2. 展开得 $3x+6=2x+11$，两边减 $2x$ 再减 6，得 $x=5$。
3. 展开后两边都是 $5x-5$，恒成立，所以定义域内的每个值都是解；若定义域是实数，则有无穷多个实数解。
4. 两边减 4 得 $-3x\ge6$；同除以 $-3$ 时方向反转，故 $x\le-2$。

</details>

### 延伸阅读

方程和函数都表达数量关系：方程强调满足条件的取值，函数强调两个量如何一起变化。之后可从[函数与映射](/knowledge/functions/what-is-a-function/)和一次函数继续研究这种联系。
