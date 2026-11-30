---
title: 有理数与数轴
description: 把整数、分数和有限或循环小数放在同一条数轴上，理解相反数、绝对值、比较与有理数运算。
stages: [初中, 高中]
branches: [数与运算, 代数]
level: 基础
studyTime: 2–3 小时
prerequisites: [分数表示什么, 小数、百分数与数轴, 四则运算与估算]
next: [整式与因式分解, 方程与不等式, 函数与映射]
previousArticle: arithmetic/decimals-and-percent
nextArticle: algebra/expressions-and-factoring
order: 10
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 初中数与式主题包括有理数、数轴、相反数、绝对值和运算。
  - title: Common Core State Standards, Grade 6 The Number System
    url: https://www.thecorestandards.org/Math/Content/6/NS/
    note: 将有理数看成数轴上的点，解释相反数、绝对值、大小比较和距离。
  - title: OpenStax, Prealgebra 2e, 3.1 Introduction to Integers
    url: https://openstax.org/books/prealgebra-2e/pages/3-1-introduction-to-integers
    note: 整数、数轴、相反数、绝对值和大小次序。
  - title: OpenStax, Prealgebra 2e, 3.2 Add Integers
    url: https://openstax.org/books/prealgebra-2e/pages/3-2-add-integers
    note: 用数轴和正负计数片理解整数加法。
recommendedReading:
  - title: OpenStax, Prealgebra 2e, 3.3 Subtract Integers
    url: https://openstax.org/books/prealgebra-2e/pages/3-3-subtract-integers
    note: 继续学习减去负数、符号规则和实际情境。
  - title: OpenStax, Prealgebra 2e, Chapter 3 Introduction to Integers
    url: https://openstax.org/books/prealgebra-2e/pages/3-introduction-to-integers
    note: 本章包含整数的加减乘除与混合运算。
---

## 为什么要把数轴向左延长？

自然数能表示有几本书、走了多少步；但温度低于零、账户欠款或向反方向移动，需要表示比 0 小的量。把数轴从 0 向左延长，就得到负数：右边的数更大，左边的数更小。

![数轴上标出负二分之三、负一点五、负一、零、二分之一和一点五。](/images/algebra/rational-number-line.svg)

零既不是正数也不是负数。$-2$ 在 $-5$ 的右边，所以 $-2>-5$。负号并不表示“数值更大”；比较时看数轴位置。

## 整数与有理数

整数包括负整数、0 和正整数：$\ldots,-3,-2,-1,0,1,2,3,\ldots$。它们能表示没有小数部分的增减量，但仍不能表示每一种平均分结果。

**定义：** 若一个数能写成 $\frac{a}{b}$，其中 $a,b$ 为整数且 $b\ne0$，就称它为有理数。整数也属于有理数，因为 $n=\frac n1$；有限小数和循环小数也能写成分数，例如 $0.75=\frac34$、$0.\overline3=\frac13$。不是每个实数都是有理数，例如 $\sqrt2$ 不能写成两个整数之比。

有理数扩展了整数，但仍遵守熟悉的四则运算规律。两个有理数相加、相减或相乘仍是有理数；除以非零有理数也仍是有理数。除以 0 没有定义。

## 相反数与绝对值回答不同问题

数 $a$ 的相反数记为 $-a$，它与 $a$ 在数轴上关于 0 对称，满足 $a+(-a)=0$。例如 7 的相反数是 $-7$；$-(-7)=7$；0 的相反数仍是 0。

绝对值表示一个数到 0 的距离：$|a|\ge0$，且 $|-5|=5$、$|5|=5$。相反数带着方向信息，绝对值只表示距离大小。因此 $-5<2$，但 $|-5|> |2|$。

两个数 $a,b$ 在数轴上的距离是 $|a-b|$。例如 $-3$ 与 4 的距离是 $|-3-4|=7$。这条公式把数值差与几何距离连在一起。

## 有理数加减可以沿数轴移动

在数轴上加正数，向右移动；加负数，向左移动：

$$
-2+5=3,\qquad -2+(-5)=-7.
$$

减去一个数等于加上它的相反数：$a-b=a+(-b)$。例如

$$
-1-(-4)=-1+4=3.
$$

注意这里有两个不同角色的符号：$-1$ 前面的负号表示这个数的位置；减法符号表示运算。括号能帮助读清结构。

## 乘除符号可以从规律延伸

同号相乘得正，异号相乘得负：$(-3)(4)=-12$，$(-3)(-4)=12$。为什么两个负数相乘为正？整数乘法要和分配律保持一致：

$$
0=(-3)\times0=(-3)\times(4+(-4))=(-12)+(-3)\times(-4),
$$

所以 $(-3)\times(-4)=12$。这不是单靠口诀，而是由已经接受的乘法分配律和 $0$ 的性质确定。

两个非零因数相乘后再除回其中一个因数，会得到另一个因数；因此除法的符号规则与乘法一致。若商为 0，则被除数必须为 0；除数为 0 时没有定义。

## 例题：从海拔到数轴

海面高度记为 0 米。潜水员在海面下 18 米，记作 $-18$ 米；潜水员上升 7 米后的位置是 $-18+7=-11$ 米，也就是海面下 11 米。初始位置的绝对值 $|-18|=18$ 米表示离海面的距离，而最终的 $-11$ 保留了“在海面下”的方向。

## 练习

1. 在 $-4, 2, -1, 0$ 中从小到大排列。
2. 求 $|-8|$、$-|-8|$ 和 $|0|$。
3. 计算 $-6-(-9)+(-4)$。
4. 不计算小数近似值，将 $\frac58$ 写成有限小数形式，并说明它为何是有理数。

<details><summary>展开参考解答</summary>

1. $-4<-1<0<2$。
2. $|-8|=8$，$-|-8|=-8$，$|0|=0$。
3. $-6+9-4=-1$。
4. $\frac58=\frac{625}{1000}=0.625$，它可以写成两个整数之比，因此是有理数。

</details>

### 延伸阅读

学会在数轴上比较和运算后，可以进入[代数式、整式与因式分解](/knowledge/algebra/expressions-and-factoring/)，用字母表达数及数之间的关系。
