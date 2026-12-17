---
title: 多项式、方程与零点
description: 从因式分解求方程的根，连接多项式公式、函数图像和零点重数。
stages: [初中, 高中, 本科]
branches: [代数, 函数]
level: 基础
studyTime: 3–4 小时
prerequisites: [整式运算, 因式分解, 函数]
next: [有理根定理, 多项式除法, 复数与代数基本定理]
previousArticle: functions/what-is-a-function
nextArticle: calculus/derivative-intuition
order: 15
status: ready
references:
  - title: OpenStax, Algebra and Trigonometry 2e, 5.3 Graphs of Polynomial Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-3-graphs-of-polynomial-functions
    note: 多项式图像、零点和重数的关系。
  - title: OpenStax, Algebra and Trigonometry 2e, 5.5 Zeros of Polynomial Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-5-zeros-of-polynomial-functions
    note: 余数定理、因式定理和有理根定理。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, Chapter 5
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-introduction-to-polynomial-and-rational-functions
    note: 继续学习多项式图像、多项式除法和零点。
---
:::definition[多项式、方程与零点]

形如 $p(x)=a_nx^n+\cdots+a_1x+a_0$（$a_n\ne0$）的式子叫**多项式**，$n$ 叫次数；使 $p(x)=0$ 的 $x$ 既是方程的**根**，也是函数 $y=p(x)$ 图像的**零点**。若 $p(x)=(x-r)^m q(x)$ 且 $q(r)\ne0$，称 $r$ 为 $m$ 重根。

**术语**：多项式（polynomial）、次数（degree）、根（root）、零点（zero）、重数（multiplicity）、因式分解（factorization）。

:::


## 一个方程，两种看法

考虑方程 $x^2-5x+6=0$。熟悉的做法是因式分解：

$$
x^2-5x+6=(x-2)(x-3),
$$

因此 $x=2$ 或 $x=3$。如果把左边看作函数 $f(x)=x^2-5x+6$，这两个解也正是函数图像与 $x$ 轴相交的位置。方程的根、函数的零点和图像的 $x$ 截距，描述的是同一件事的代数、函数和几何版本。

## 什么是多项式？

实系数多项式是形如

$$
p(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0
$$

的表达式，其中系数 $a_i$ 是实数，指数是非负整数，且最高次项系数 $a_n\ne0$。最高指数 $n$ 是多项式的次数。

例如 $4x^3-2x+7$ 是三次多项式；$x^{-1}+1$ 不是多项式，因为指数 $-1$ 不是非负整数；$\sqrt{x}+1$ 也不是多项式，因为 $\sqrt{x}=x^{1/2}$ 的指数不是整数。

> **定义批注**　多项式的系数属于哪个数系很重要。本文先讨论实系数多项式；把输入和系数扩展到复数后，零点的结论会更完整。OpenStax 的[多项式定义和图像章节](https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-2-power-functions-and-polynomial-functions)采用同样的整数次幂约定。

## 零点为什么等于方程的根？

若 $p(r)=0$，就称 $r$ 是多项式 $p$ 的零点。把 $p(x)=0$ 当作方程来解时，我们寻找的正是这些 $r$，所以“方程的根”和“函数的零点”通常可以互换使用。

因式定理把零点和因式直接连起来：

> **因式定理**　对多项式 $p(x)$ 和数 $r$，$p(r)=0$ 当且仅当 $(x-r)$ 是 $p(x)$ 的因式。

**为什么成立？** 多项式除以 $x-r$ 时，余式是常数。余数定理告诉我们这个余数等于 $p(r)$。如果 $p(r)=0$，余数为零，除法没有余项，于是 $p(x)=(x-r)q(x)$。反过来，若 $p(x)=(x-r)q(x)$，代入 $x=r$ 就得到 $p(r)=0$。

这一定理让“试一个候选根”变成有效方法：代入检查是否为零；若确实是零，就可以把对应一次因式除掉，把高次问题降一阶。

## 例题：由一个零点继续分解

分解 $p(x)=x^3-2x^2-5x+6$。

先试整数候选值。代入 $x=1$：

$$
p(1)=1-2-5+6=0.
$$

所以 $x-1$ 是因式。多项式除法得到

$$
p(x)=(x-1)(x^2-x-6)=(x-1)(x-3)(x+2).
$$

因此它有三个实零点 $1,3,-2$。检查展开结果可确认：$(x-1)(x-3)(x+2)=x^3-2x^2-5x+6$。

## 图像怎样告诉我们零点？

函数 $p(x)=(x+2)(x-1)^2$ 在 $x=-2$ 和 $x=1$ 处为零。$x=-2$ 对应一次因子，图像穿过 $x$ 轴；$x=1$ 对应平方因子，图像碰到 $x$ 轴后折回，不穿过去。

![函数 (x+2)(x-1)² 在 -2 处穿过横轴，在 1 处与横轴相切。](/images/algebra/polynomial-zero-multiplicity.svg)

因子 $(x-r)^m$ 中的 $m$ 叫零点 $r$ 的重数。对实系数多项式的实零点来说，奇数重数时图像穿过横轴，偶数重数时图像接触横轴后返回同侧。重数越高，靠近零点时图像通常越平。

这条观察是图像直觉；完整证明需要分析因子在零点两侧的符号变化。不要把它误记为“所有重根都只是碰一下”：三重根等奇数重数仍会穿过横轴，只是局部可能比较平。

## 有理根定理：把试根范围缩小

若整系数多项式

$$
p(x)=a_nx^n+\cdots+a_0
$$

有一个既约分数根 $r=u/v$（$\gcd(u,v)=1$），那么 $u$ 必须整除常数项 $a_0$，$v$ 必须整除首项系数 $a_n$。这叫有理根定理。

例如对 $2x^3-3x^2-8x+12$，有理根候选只需从 $\pm1,\pm2,\pm3,\pm4,\pm6,\pm12$ 这些常数项因数，除以首项系数因数 $1,2$ 后组成的有限集合里挑选。定理给的是候选清单，不保证每个候选都真的是根。

若首项系数为 1，任何有理根都必须是整数因数。例如 $x^3-2x^2-5x+6$ 的有理根只需先试 $\pm1,\pm2,\pm3,\pm6$。实际题目中可以先试小因数，再做综合除法或多项式长除法。

## 实数根不一定能用因式分解找完

多项式在实数范围内可能没有零点，如 $x^2+1$；也可能有重根，如 $(x-1)^2$。如果允许复数，每个 $n$ 次非零多项式按重数计算恰有 $n$ 个复根，这就是代数基本定理。注意，“恰有 $n$ 个复根”不等于“能用整数或有理数简单因式分解”。复数是什么、$z^3=8$ 为什么恰有三个根，见[复数篇](/knowledge/algebra/complex-numbers/)（代数基本定理的完整陈述仍留在本文）。

## 练习

### 1. 找根并因式分解

已知 $x=2$ 是 $x^3-3x^2-4x+12$ 的一个根。把多项式完全分解，并列出所有实根。

<details><summary>查看解答</summary>

先除以 $x-2$，商为 $x^2-x-6=(x-3)(x+2)$。因此原式为 $(x-2)(x-3)(x+2)$，根是 $2,3,-2$。
</details>

### 2. 从根的重数判断图像

不画图，判断 $q(x)=(x+1)^2(x-2)^3$ 的图像在每个零点处是穿过 $x$ 轴，还是接触后折回。

<details><summary>查看解答</summary>

$x=-1$ 的重数是 2，为偶数，图像接触横轴后返回同侧；$x=2$ 的重数是 3，为奇数，图像穿过横轴。
</details>

### 3. 有理根定理能告诉我们什么？

对 $3x^3+x^2-3x-1$，列出有理根定理给出的既约候选值，并验证哪些是根。

<details><summary>查看解答</summary>

分子需整除 $-1$，所以 $u=\pm1$；分母需整除 3，所以 $v=1$ 或 3。候选为 $\pm1,\pm\frac13$。因式分解可得 $3x^3+x^2-3x-1=(x^2-1)(3x+1)$，因此根为 $1,-1,-\frac13$。候选只是可能值，不保证每一个都是真根。
</details>

## 接下来学什么？

多项式把代数运算、函数图像和方程求解连在了一起。接下来可以学习多项式除法和有理根定理的证明；掌握函数和多项式之后，再进入[导数的直观意义](/knowledge/calculus/derivative-intuition/)，研究图像在每一点附近怎样变化。

## 向前连接

- **术语辨析**：「齐次/非齐次」「线性/非线性」「次/幂/阶」的统一说明，见[概念辨析：齐次、线性、次、幂与阶](/knowledge/foundations/classification-terms/)。
