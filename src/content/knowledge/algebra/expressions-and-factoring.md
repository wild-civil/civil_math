---
title: 代数式、整式与因式分解
description: 用字母表示变化量，学习项、系数、同类项和多项式，并从分配律理解提公因式与简单因式分解。
stages: [初中, 高中]
branches: [代数]
level: 基础
studyTime: 2–3 小时
prerequisites: [有理数与数轴, 四则运算与估算]
next: [方程与不等式, 多项式、方程与零点]
previousArticle: algebra/rational-numbers
nextArticle: algebra/equations-and-inequalities
order: 11
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 初中“数与式”中学习整式、因式分解及用符号表达数量关系。
  - title: Common Core State Standards, Expressions and Equations
    url: https://www.thecorestandards.org/Math/Content/EE/
    note: 变量、代数式、等式和不等式的学段目标与实践要求。
  - title: OpenStax, Prealgebra 2e, 2.1 Use the Language of Algebra
    url: https://openstax.org/books/prealgebra-2e/pages/2-1-use-the-language-of-algebra
    note: 变量、代数符号、表达式、等式与不等式。
  - title: OpenStax, Prealgebra 2e, 2.2 Evaluate, Simplify, and Translate Expressions
    url: https://openstax.org/books/prealgebra-2e/pages/2-2-evaluate-simplify-and-translate-expressions
    note: 代入求值、项和系数、同类项及语言翻译。
recommendedReading:
  - title: OpenStax, Prealgebra 2e, Chapter 2 Review Exercises
    url: https://openstax.org/books/prealgebra-2e/pages/2-review-exercises
    note: 继续练习用代数符号表达问题与化简表达式。
  - title: Common Core State Standards, Grade 7 Expressions and Equations
    url: https://www.thecorestandards.org/Math/Content/7/EE/
    note: 查看等价表达式、分配律和实际问题建模的进一步要求。
---

:::definition[整式与因式分解]

由数与字母经有限次加、减、乘及非负整数次乘方得到的式子叫**整式**；不含加减的叫**单项式**，几个单项式的和叫**多项式**，单项式里字母指数之和叫它的**次数**。**因式分解**是把一个多项式写成几个整式的乘积，它是分配律 $a(b+c)=ab+ac$ 的逆运算。

**术语**：代数式（algebraic expression）、单项式（monomial）、多项式（polynomial）、系数（coefficient）、次数（degree）、因式分解（factoring）。

:::

## 字母不是神秘的符号

如果一张电影票 35 元，买 $n$ 张票的总价是 $35n$ 元。字母 $n$ 表示张数，可以取不同的自然数；35 在这个问题里固定不变。字母能表示未知数，也能表示在一组允许取值中变化的量。

**定义：** 由数、字母、运算符号和括号按约定组成的式子叫代数式。$35n+12$ 是代数式；$35n+12=117$ 是方程，因为两个式子之间用等号断言它们相等。

字母相乘常省略乘号：$3\times x$ 写成 $3x$，$a\times b$ 写成 $ab$。但 $3x$ 与 $x^3$ 意思不同：前者是 $3$ 倍的 $x$，后者是三个 $x$ 相乘。

## 项、系数和次数

在 $4x^2-3x+7$ 中，$4x^2$、$-3x$、$7$ 是三项；$x$ 是变量；$4$ 和 $-3$ 分别是变量项的系数；7 是常数项。一个单项式中变量指数的和叫它的次数，所以 $4x^2$ 的次数为 2，$-3xy^2$ 的次数为 3，非零常数的次数为 0。

只含一个变量且变量指数为非负整数的单项式有限次相加，得到一元多项式。例如 $2x^3-x+5$ 是一元三次多项式。不同课程会先从整式运算入手，再系统讨论多项式次数。

## 同类项为什么可以合并？

$3x+4x$ 表示 3 个 $x$ 加 4 个 $x$，总共 7 个 $x$：

$$
3x+4x=(3+4)x=7x.
$$

只有变量部分完全相同的项才能直接合并。$3x+4y$ 不能写成 $7xy$ 或 $7x$，就像 3 米加 4 秒无法合成 7 个同一种单位。

例：

$$
5x+2-3x+7=(5x-3x)+(2+7)=2x+9.
$$

同类项合并是加法交换律和结合律配合同类量计数的结果，不是把表达式中的数字随意相加。

## 分配律把括号展开

乘法对加法的分配律是

$$
a(b+c)=ab+ac.
$$

它可以用面积图理解：一个长方形的高为 3，宽拆成 $x$ 和 2 两部分，整块面积等于两块面积之和：

![宽为x加2、高为3的长方形拆成面积3x与6的两块。](/images/algebra/distributive-area.svg)

所以 $3(x+2)=3x+6$。括号里的每一项都要乘以括号外的 3；只乘第一项会漏掉一块面积。

## 因式分解：把分配律倒过来

展开把乘积写成和；因式分解则把多项式写成若干因式的乘积。两者互为逆向操作：

$$
6x+9=3(2x+3).
$$

右边展开后回到左边。提公因式时找每一项共有的因子，再用分配律反向改写。$6x+9$ 的公因数 3 可提出；如果提出 $-3$，也可以写成 $-3(-2x-3)$，但通常选使括号内符号更简洁的形式。

有些二次多项式还能分解成两个一次因式：

$$
x^2+5x+6=(x+2)(x+3),
$$

因为展开右边得到 $x^2+3x+2x+6=x^2+5x+6$。不能只凭“看起来像”写出因式，展开检查能验证等式。

## 例题：把文字写成式子

一张成人票比儿童票贵 18 元。若儿童票价为 $x$ 元，买 2 张儿童票和 1 张成人票总共多少钱？

成人票价是 $x+18$，所以总价为

$$
2x+(x+18)=3x+18.
$$

若儿童票 42 元，总价是 $3\times42+18=144$ 元。先写一般表达式，再代入具体数值，能看出费用如何随票价变化。

:::warning[同类项不只是「都有 x」]

$3x$ 与 $4x$ 能合并，$3x$ 与 $4x^2$ 不能，$3xy$ 与 $4x$ 也不能。同类项要求**字母部分完全相同**（字母一样、每个字母的指数也一样），系数相加只是把「同一种东西数了几个」合并。把 $2x+3x^2$ 写成 $5x^3$ 是把两套不同规则混在了一起。

:::

:::tip[为什么 x²+1 好像「分解不了」？]{fold}

$x^2-1=(x+1)(x-1)$ 能拆，$x^2+5x+6=(x+2)(x+3)$ 也能拆，可 $x^2+1$ 无论怎么试都拆不成两个一次整式的乘积。因为若 $x^2+1=(x+p)(x+q)$，比较系数得 $p+q=0$、$pq=1$，于是 $-p^2=1$，实数里没有这样的 $p$。

「能不能分解」其实取决于**允许用哪些数**：在实数范围不行，若允许 $i^2=-1$，便有 $x^2+1=(x+i)(x-i)$。这正是高中引入复数的动机之一——让每个多项式都能分解到底。同一道题，换一个数域，答案就变了。

**想一想**：$x^2-2$ 在整数系数范围内能分解吗？在实数范围内呢？说一句「分解不了」之前，是不是每次都该先问「在哪儿分解」？

:::

## 练习

1. 将 $7a-3+2a+8$ 化简。
2. 展开并化简 $4(2x-3)+5x$。
3. 提出 $12y+18$ 的最大正公因数。
4. 检查 $x^2+7x+10=(x+2)(x+5)$ 是否成立。

<details><summary>展开参考解答</summary>

1. $(7a+2a)+(-3+8)=9a+5$。
2. $8x-12+5x=13x-12$。
3. $12y+18=6(2y+3)$。
4. 展开右边得 $x^2+5x+2x+10=x^2+7x+10$，等式成立。

</details>

### 延伸阅读

把表达式放进等式后，就能表示未知量之间必须满足的条件：[方程与不等式](/knowledge/algebra/equations-and-inequalities/)从这里继续。
