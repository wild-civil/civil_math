---
title: 一元二次方程
description: 用配方法推出求根公式，理解判别式与根的个数，掌握因式分解法、公式法与根和系数的关系，并学会检验应用题的根。
stages: [初中, 高中]
branches: [代数]
level: 基础
studyTime: 2–3 小时
prerequisites: [整式与因式分解, 实数与二次根式, 方程与不等式]
next: [二次函数, 多项式、方程与零点]
order: 13
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 第四学段「方程与不等式」要求掌握配方法、公式法、因式分解法解一元二次方程，理解判别式与根的关系。
  - title: Common Core State Standards, High School Reasoning with Equations and Inequalities
    url: https://www.thecorestandards.org/Math/Content/HSA/REI/
    note: 用配方法推导求根公式，并认识复数范围内方程的解。
recommendedReading:
  - title: OpenStax, Elementary Algebra 2e, Chapter 10 Quadratic Equations
    url: https://openstax.org/books/elementary-algebra-2e/pages/10-introduction
    note: 配方法、公式法、判别式与二次方程应用题的完整例题。
---

:::definition[一元二次方程]

只含一个未知数、且未知数最高次数为 2 的整式方程叫**一元二次方程**，一般形式为 $ax^2+bx+c=0\ (a\ne0)$。它的解由**求根公式**给出

$$
x=\frac{-b\pm\sqrt{b^2-4ac}}{2a},
$$

其中 $\Delta=b^2-4ac$ 叫**判别式**：$\Delta>0$ 有两个不相等的实根，$\Delta=0$ 有两个相等的实根，$\Delta<0$ 没有实根。若两根为 $x_1,x_2$，则 $x_1+x_2=-\dfrac ba$、$x_1x_2=\dfrac ca$（根与系数的关系）。

**术语**：一元二次方程（quadratic equation）、判别式（discriminant）、求根公式（quadratic formula）、配方法（completing the square）、重根（double root）。

:::

## 从一块地开始

一块矩形菜地，长比宽多 3 米，面积是 40 平方米。设宽为 $x$ 米，则长为 $x+3$，于是

$$
x(x+3)=40\quad\Longrightarrow\quad x^2+3x-40=0.
$$

[方程与不等式](/knowledge/algebra/equations-and-inequalities/)里的一元一次方程靠「两边同加减同除」就能把 $x$ 单独留下；这里 $x$ 同时以平方和一次出现，移项解决不了。需要新的思路：把含 $x$ 的两项**凑成一个完全平方**，让方程退化成「平方等于一个常数」，再用开平方收尾。

## 配方法：求根公式从哪来

先把二次项系数化为 1，再补上一次项系数一半的平方：

$$
x^2+3x-40=0\ \Longrightarrow\ x^2+3x=40\ \Longrightarrow\ x^2+3x+\left(\frac32\right)^2=40+\frac94=\frac{169}{4}.
$$

左边现在是 $\left(x+\frac32\right)^2$，于是 $x+\frac32=\pm\frac{13}{2}$，得到 $x=5$ 或 $x=-8$。宽度不能为负，取 $x=5$，长 8 米，验证 $5\times8=40$。

对一般形式做同样的操作（两边先除以 $a$，再配 $\left(\frac{b}{2a}\right)^2$）：

$$
\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}.
$$

右边必须先非负才能开平方，这就是 $\Delta\ge0$ 的来历；开方并移项，便得到求根公式。所以**公式不是要背的咒语，而是配方法做了一遍一般化的结果**——忘了公式，随时可以现推。

![配方的面积模型：把 x 平方加 bx 补成边长 x 加二分之 b 的大正方形。](/images/algebra/completing-square.svg)

## 判别式：不解方程就知道有几个根

$\Delta=b^2-4ac$ 藏在根号里：正数开方得两个值，零开方得一个，负数在实数里开不了方。于是

- $x^2-5x+6=0$：$\Delta=25-24=1>0$，两根 $x=2,3$；
- $x^2-4x+4=0$：$\Delta=0$，$x=2$ 是重根；
- $x^2+x+1=0$：$\Delta=-3<0$，无实根。

第三种情形要到 [复数](/knowledge/algebra/complex-numbers/)里才有解，但初中阶段如实写「无实数根」即可，不必强行凑出答案。

## 三种方法，按题目挑

能一眼分解时最快：$x^2-5x+6=(x-2)(x-3)$，由「乘积为零则至少一个因式为零」直接得两根，这与 [整式与因式分解](/knowledge/algebra/expressions-and-factoring/)一脉相承。分解不明显时用公式法；若题目本就接近完全平方，配方法最省事，而且它也是后面求 [二次函数](/knowledge/functions/quadratic-functions/)顶点的工具。

根与系数的关系给出了一条免费的验算：$x_1+x_2=-\frac ba$、$x_1x_2=\frac ca$。解出两根后代回检查，比把根代进原方程更快；反过来，已知两根也能直接写出方程 $x^2-(x_1+x_2)x+x_1x_2=0$。

:::warning[别忘了 a≠0，也别忘了把根放回题目里]

$a=0$ 时方程退化成一元一次方程，求根公式的分母为 0，不能套用；分母有理化、两边除以含未知数的式子时同样要检查是否为零（这一点在 [方程与不等式](/knowledge/algebra/equations-and-inequalities/)里已经出现过）。另外应用题里代数上成立的根未必符合题意：上面 $x=-8$ 是方程的根，却不是菜地的宽。**先解方程，再按语境筛根**，两步不能合并。

:::

:::tip[三次、四次方程也有公式，为什么五次就没有？]{fold}

一元二次方程的求根配方在十六世纪就完备了；之后数学家又找到了三次、四次方程的根式解，方法同样是配方与换元，只是繁复得多。于是人们自然期待五次方程也有类似公式，可两百多年里始终没有人成功。

答案在十九世纪由阿贝尔和伽罗瓦给出：一般五次及以上方程**不存在**只用加减乘除与开方写出的求根公式。伽罗瓦的办法不是去算根，而是研究根的「对称性」——把这些置换组成一个群，看它能否被逐层拆解。可拆解才有根式解，五次方程对应的群恰好不可拆解。这个结论顺带解释了三等分角、化圆为方等尺规作图难题为何无解。

**想一想**：既然五次方程没有通用公式，是不是就求不出它的根了？「没有公式」和「没有解」差别在哪？数值方法（例如不断逼近）在做什么？

:::

## 练习

1. 用配方法解 $x^2-6x+5=0$，并写出配方后的完全平方形式。
2. 用公式法解 $2x^2+3x-2=0$，再用根与系数的关系验算。
3. 不解方程，判断 $3x^2-2x+1=0$ 实根的个数。
4. 一个两位数问题：某正数的平方比它的 3 倍多 10，求这个数（注意筛根）。

<details><summary>展开参考解答</summary>

1. $x^2-6x+9=4$，即 $(x-3)^2=4$，所以 $x-3=\pm2$，得 $x=5$ 或 $x=1$。
2. $a=2,b=3,c=-2$，$\Delta=9+16=25$，$x=\frac{-3\pm5}{4}$，得 $x=\frac12$ 或 $x=-2$。验算：和 $\frac12-2=-\frac32=-\frac ba$，积 $\frac12\times(-2)=-1=\frac ca$。
3. $\Delta=(-2)^2-4\cdot3\cdot1=4-12=-8<0$，没有实数根。
4. 设该数为 $x>0$，$x^2=3x+10$，即 $x^2-3x-10=(x-5)(x+2)=0$，得 $x=5$ 或 $x=-2$；由 $x>0$ 舍去 $-2$，答案是 $5$（验证 $25=15+10$）。

</details>

### 延伸阅读

一元二次方程是 [二次函数](/knowledge/functions/quadratic-functions/)与 $x$ 轴交点的代数面；把次数继续抬高，高中 [多项式、方程与零点](/knowledge/algebra/polynomials-and-zeros/)会讨论更多根的结构；而 $\Delta<0$ 留下的缺口，正是 [复数](/knowledge/algebra/complex-numbers/)登场的入口。
