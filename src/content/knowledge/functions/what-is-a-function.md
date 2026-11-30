---
title: 函数与映射
description: 从输入输出的对应关系，走到函数的集合定义、单射满射、复合与反函数。
stages: [初中, 高中, 本科]
branches: [代数, 函数, 数学分析]
level: 基础
studyTime: 2–3 小时
prerequisites: [集合, 坐标系, 变量]
previousArticle: foundations/sets-and-logic
next: [多项式与方程, 函数的定义域和值域, 导数的直观意义]
nextArticle: algebra/polynomials-and-zeros
order: 10
status: ready
references:
  - title: OpenStax, Algebra and Trigonometry 2e, 3.1 Functions and Function Notation
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/3-1-functions-and-function-notation
    note: 函数定义、函数记号、输入输出和图像判别。
  - title: OpenStax, Algebra and Trigonometry 2e, 3.2 Domain and Range
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/3-2-domain-and-range
    note: 定义域和值域的确定方法与图像读法。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, Chapter 3
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/3-introduction-to-functions
    note: 从函数图像、定义域和值域继续到复合函数和反函数。
---

## 从正方形开始

正方形的边长一旦确定，面积就跟着确定。边长是 2 厘米，面积是 4 平方厘米；边长是 3 厘米，面积是 9 平方厘米。把输入的边长平方，就是这条对应规则：$S(a)=a^2$。

我们也可以把规则写成表格。表格提醒我们，函数不一定非要先有一个公式：只要输入和输出的对应关系说清楚，也可以是一张价格表、温度记录表，或者一个程序。

| 输入 $a$（厘米） | 0 | 1 | 2 | 3 |
| --- | ---: | ---: | ---: | ---: |
| 面积 $S(a)$（平方厘米） | 0 | 1 | 4 | 9 |

正方形边长不能为负数，所以在这个情境里，输入只能取 $a\ge0$。换成纯数学问题 $f(x)=x^2$ 时，我们可能把定义域约定为全体实数。公式相同，讨论的函数却可能不同；因此函数不只是一个算式，还包括允许哪些输入。

## 函数的严格定义

设 $A$、$B$ 是集合。一个从 $A$ 到 $B$ 的函数 $f:A\to B$，是这样一种对应：对每个 $x\in A$，都指定 $B$ 中恰好一个元素 $f(x)$。

这里的“恰好一个”有两半：每个允许输入都必须有输出；同一个输入不能同时产生两个不同输出。不同输入则可以得到相同输出。

> **定义批注**　$A$ 叫定义域，$B$ 叫陪域，实际取到的输出集合 $f(A)=\{f(x):x\in A\}$ 叫值域（也称像），所以值域总是陪域的子集。不同教材对陪域、值域的术语使用略有差别；本文采用这一约定。可参见 [OpenStax 的函数定义](https://openstax.org/books/algebra-and-trigonometry-2e/pages/3-1-functions-and-function-notation)。

例如，规定 $f:\mathbb R\to\mathbb R$ 且 $f(x)=x^2$。定义域是全体实数，陪域也是全体实数，但值域只有 $[0,\infty)$。负数仍在陪域中，只是没有任何输入会被送到负数。

## 用图像检查“是不是函数”

在坐标平面上，图像上的每个点 $(x,y)$ 表示输入 $x$ 对应输出 $y$。若一条竖直线在图像上穿过两个不同点，那么同一个 $x$ 会有两个 $y$，这就不符合函数定义。反过来，如果每条竖直线都至多与图像相交一次，图像表示一个函数（还需留意图像所声明的定义域）。

圆 $x^2+y^2=1$ 不是以 $x$ 为输入、$y$ 为输出的函数图像：取 $x=0$，就有 $y=1$ 和 $y=-1$ 两种输出。只保留圆的上半圆，才成为函数 $y=\sqrt{1-x^2}$，定义域是 $[-1,1]$。

## 单射、满射与双射

函数回答“每个输入有没有唯一输出”。接下来可以问：不同输入会不会撞到同一个输出？陪域里的每个元素有没有被用到？这两个问题引出三种重要映射。

### 单射：输出不重复

若 $f(x_1)=f(x_2)$ 必能推出 $x_1=x_2$，则 $f$ 是单射。换句话说，不同输入不会撞到同一个输出。

函数 $f:\mathbb R\to\mathbb R$，$f(x)=x^2$ 不是单射，因为 $f(2)=f(-2)=4$。但若把定义域缩为 $[0,\infty)$，平方函数就成为单射。

### 满射：陪域没有空位

若每个 $y\in B$ 至少是某个输入的函数值，即对每个 $y\in B$ 都存在 $x\in A$ 使 $f(x)=y$，则 $f:A\to B$ 是满射。

平方函数从 $\mathbb R$ 映到 $\mathbb R$ 不是满射，因为负数没有原像；但 $f:\mathbb R\to[0,\infty)$，$f(x)=x^2$ 是满射。可见满不满射不只看公式，也取决于声明的陪域。

### 双射：输入输出一一配对

一个函数既是单射又是满射，就叫双射。双射保证每个输出恰好对应一个输入，因此可以把对应方向倒过来，定义反函数。

![三个映射示意图：单射允许陪域有空位，满射允许不同输入汇到同一输出，双射两边恰好一一配对。](/images/functions/mapping-types.svg)

以 $f:\mathbb R\to\mathbb R$，$f(x)=2x+1$ 为例。若 $f(x_1)=f(x_2)$，则 $2x_1+1=2x_2+1$，所以 $x_1=x_2$，它是单射。对任意 $y\in\mathbb R$，取 $x=(y-1)/2$，就有 $f(x)=y$，它也是满射，因而是双射。

## 函数可以接起来：复合

设 $f:A\to B$、$g:B\to C$。先把 $x$ 送到 $f(x)$，再把结果送进 $g$，得到复合函数 $g\circ f:A\to C$：

$$
(g\circ f)(x)=g(f(x)).
$$

写作 $g\circ f$ 时，先做右边的 $f$，再做左边的 $g$。这和函数机器串联的顺序一致。

取 $f(x)=3x-1$、$g(x)=x^2+2$：

$$
(g\circ f)(x)=(3x-1)^2+2=9x^2-6x+3,
$$

而

$$
(f\circ g)(x)=3(x^2+2)-1=3x^2+5.
$$

两者不同，所以函数复合通常不满足交换律。若定义域、陪域首尾衔接，复合满足结合律：$h\circ(g\circ f)=(h\circ g)\circ f$。括号位置不同，实际执行仍是先 $f$，再 $g$，最后 $h$。

## 逆向还原：反函数

若 $f:A\to B$ 是双射，对每个 $y\in B$ 都有唯一的 $x\in A$ 满足 $f(x)=y$。把这个 $y$ 送回 $x$ 的函数叫反函数，记作 $f^{-1}:B\to A$：

$$
f^{-1}(f(x))=x,\qquad f(f^{-1}(y))=y.
$$

例如 $f(x)=2x+3$。令 $y=2x+3$，解得 $x=(y-3)/2$，因此 $f^{-1}(y)=(y-3)/2$。代回检查：$f^{-1}(2x+3)=x$。

平方函数在全体实数上没有反函数，因为输出 4 无法判断原输入是 2 还是 $-2$。若把定义域限制为 $[0,\infty)$，则它成为双射 $[0,\infty)\to[0,\infty)$，反函数才是 $f^{-1}(y)=\sqrt y$。

> **记号提醒**　$f^{-1}(x)$ 表示反函数的函数值，不是 $1/f(x)$。例如 $f(x)=2x$ 时，$f^{-1}(x)=x/2$，而 $1/f(x)=1/(2x)$，两者完全不同。

## 练习

### 1. 判断单射和满射

分别判断下列函数是否为单射、满射，并写出理由。

1. $f:\mathbb Z\to\mathbb Z$，$f(n)=2n$。
2. $g:\mathbb R\to\mathbb R$，$g(x)=x^3$。
3. $h:\mathbb R\to\mathbb R$，$h(x)=\sin x$。

<details><summary>查看提示与解答</summary>

1. $f$ 是单射：$2n_1=2n_2$ 推出 $n_1=n_2$。它不是满射，奇数不在值域中。
2. $g$ 是双射。立方函数严格递增，所以单射；任意实数 $y$ 都可由 $x=\sqrt[3]y$ 得到，所以满射。
3. $h$ 不是单射，因为 $\sin 0=\sin 2\pi$；也不是满射到 $\mathbb R$，因为它的值始终在 $[-1,1]$ 中。
</details>

### 2. 计算两种复合

令 $f(x)=x+2$、$g(x)=x^2$，求 $(g\circ f)(x)$ 和 $(f\circ g)(x)$，再判断它们是否相同。

<details><summary>查看解答</summary>

$(g\circ f)(x)=g(x+2)=(x+2)^2$；$(f\circ g)(x)=f(x^2)=x^2+2$。一般不相同，例如 $x=1$ 时两者分别为 9 和 3。
</details>

### 3. 什么时候平方函数有反函数？

写出一个平方函数可以拥有反函数的定义域和值域，并写出该反函数。

<details><summary>查看解答</summary>

可取 $f:[0,\infty)\to[0,\infty)$，$f(x)=x^2$。它的反函数为 $f^{-1}(y)=\sqrt y$。也可以将定义域限制为 $(-\infty,0]$，这时反函数为 $f^{-1}(y)=-\sqrt y$。
</details>

## 本章的知识脉络

函数先把输入与输出配起来；指定定义域、陪域后，才能判断单射和满射；双射允许反向还原；复合则让多条规则串联。下一步先读[多项式与零点](/knowledge/algebra/polynomials-and-zeros/)，看看函数公式如何通过因式分解揭示图像与方程的解。之后再进入导数，研究函数在局部如何变化。
