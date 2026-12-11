---
title: 圆与多边形面积
description: 从圆心、半径与圆周率出发，用割补推导圆的周长与面积公式，把长方形、平行四边形、三角形、梯形、圆的面积串成一条「转化为已会算的图形」的链。
stages: [小学, 初中]
branches: [几何, 测量]
level: 入门
studyTime: 2–3 小时
prerequisites: [周长与面积, 运算律与简便运算, 比、比例与单位率]
next: [立体图形与体积, 勾股定理, 相似三角形]
previousArticle: geometry/perimeter-and-area
nextArticle: geometry/volume
order: 9
status: ready
references:
  - title: 中华人民共和国教育部, 义务教育数学课程标准（2022 年版）
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 第三学段「图形的认识与测量」要求探索并掌握圆以及常见多边形的周长与面积公式。
  - title: "OpenStax, Prealgebra 2e, 9.5 Solve Geometry Applications: Circles and Irregular Figures"
    url: https://openstax.org/books/prealgebra-2e/pages/9-5-solve-geometry-applications-circles-and-irregular-figures
    note: 圆的周长、面积公式与组合图形算例。
  - title: OpenStax, Prealgebra 2e, 9.4 Use Properties of Rectangles, Triangles, and Trapezoids
    url: https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids
    note: 长方形、三角形与梯形面积公式及其应用题。
recommendedReading:
  - title: "OpenStax, Prealgebra 2e, 9.6 Solve Geometry Applications: Volume and Surface Area"
    url: https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area
    note: 本篇的「底面积乘高」思路在下一篇体积里会再次出现。
  - title: OpenStax, Prealgebra 2e, 9.1 Use a Problem Solving Strategy
    url: https://openstax.org/books/prealgebra-2e/pages/9-1-use-a-problem-solving-strategy
    note: 组合图形应用题的通用读题与画图流程。
---

## 一个公式背后的问题

长方形的面积是「长乘宽」，因为它能被单位小方格整齐铺满。圆没有直边，不能这样数格子。可课本告诉我们 $S=\pi r^2$——这个式子是怎么来的？

答案是**割补**：把不熟悉的图形切成许多小块，重新拼成已经会算的图形。这一篇把小学阶段所有面积公式串成同一条链，你会发现它们其实只有一个方法。

## 圆的基本元素

圆是到定点距离等于定长的所有点组成的图形。那个定点是**圆心** $O$，定长是**半径** $r$；过圆心、两端都在圆上的线段是**直径** $d=2r$。

![圆被等分成多个扇形后交错拼接，近似成为一个长为半周长、宽为半径的长方形。](/images/geometry/circle-area-rearrange.svg)

- 圆上两点间的部分叫**弧**；
- 连接圆上两点的线段叫**弦**，直径是最长的弦；
- 由两条半径和一段弧围成的部分叫**扇形**。

:::warning[半径与直径别混用]

公式里的字母要看清：$C=2\pi r=\pi d$，$S=\pi r^2$。若题目给的是直径，先除以 2 再代入面积公式；直接把 $d$ 当 $r$ 用，面积会算成 4 倍。

:::

## 圆周率：为什么所有圆都共用一个常数

量任意一个圆的周长 $C$ 和直径 $d$，相除总得到同一个数，约 3.14159…，记作 $\pi$：

$$
\frac{C}{d}=\pi\quad\Longrightarrow\quad C=\pi d=2\pi r.
$$

这件事值得多问一句「凭什么」。因为所有的圆**形状完全相同，只是大小不同**：把一个小圆按倍率 $k$ 放大，它的直径变成 $kd$，周长也变成 $kC$，比值 $\frac{kC}{kd}=\frac Cd$ 不变。所以这个比值只与「圆」这件事有关，与圆多大无关。

$\pi$ 是一个无限不循环小数，3.14 只是常用近似值，不是它的精确值。做题时若题目没说取 3.14，保留 $\pi$ 更准确；到初中会知道它属于无理数。

## 圆面积：把圆拼成长方形

把圆等分成 16 份小扇形，沿半径切开后交错拼接，得到一个近似的长方形：

- 它的**宽**约等于半径 $r$；
- 它的**长**由一半扇形的弧拼成，约等于圆周长的一半，即 $\dfrac C2=\pi r$。

于是

$$
S\approx\text{长}\times\text{宽}=\pi r\times r=\pi r^2.
$$

分得越细，拼出来的边越平直，近似就越接近准确值；当份数无限增多，这个长方形的形状就固定下来。小学阶段只需理解「分得越细越像长方形」，这正是后面极限思想的第一次露面。

:::tip[为什么是「半周长」]

拼接时，一半扇形的弧朝上、一半朝下，共同构成长方形的两条长边。所以每条长边只分到全部弧长的一半，即 $\pi r$，而不是 $2\pi r$。

:::

## 一条割补链：所有多边形面积都来自长方形

![长方形沿对角线分成两个三角形，平行四边形剪拼成长方形，两个全等梯形拼成平行四边形。](/images/geometry/perimeter-area-compare.svg)

**长方形**：$S=ab$，用单位方格铺满即可，这是整条链的起点。

**平行四边形**：沿一条高剪下一个直角三角形，平移到另一侧，拼成长方形。底没变、高没变，所以

$$
S=ah.
$$

注意高是两条平行边之间的**垂直距离**，不是斜边长度。

**三角形**：两个完全一样的三角形可以拼成一个平行四边形，所以三角形是它的一半：

$$
S=\frac12 ah.
$$

**梯形**：两个完全一样的梯形倒过来拼成一个平行四边形，底变成 $a+b$，高仍是 $h$，故单个梯形面积

$$
S=\frac{(a+b)h}{2}.
$$

这条链和圆的割补是同一个思路：**先变成已经会算的图形，再算**。区别只在于圆要切无限多份，多边形切一两刀就够。

## 组合图形与等积变形

遇到 L 形、环形、阴影部分，通用做法是「加辅助线 → 分解或补成规则图形 → 分别计算 → 相加或相减」。

**环形面积**：外圆减内圆，$S=\pi R^2-\pi r^2=\pi(R^2-r^2)$。不要写成 $\pi(R-r)^2$。

**半圆的周长**：这是最容易漏的一题。半圆的边界由半段弧和一条直径组成，所以

$$
L=\pi r+2r,
$$

而半圆的**面积**才是 $\frac12\pi r^2$。周长要沿边界走一圈，别把直径忘了。

**等积变形**：同底等高的三角形面积相等，与顶点横向挪到哪里无关，因为公式里只有底和高。这个结论在后面[相似三角形](/knowledge/geometry/similar-triangles/)和面积法证明里会反复用到。

## 常见误区

1. **把 $\pi$ 当 3.14 的精确值**：$\pi$ 是无限不循环小数，3.14 是近似。
2. **直径当半径代入**：面积会扩大 4 倍。
3. **半圆周长漏加直径**：$\pi r$ 只是弧长，完整边界还要加 $2r$。
4. **平行四边形用斜边当高**：高必须垂直于底。
5. **环形写成 $\pi(R-r)^2$**：正确是 $\pi(R^2-r^2)$。
6. **周长与面积单位混用**：周长用长度单位（cm），面积用平方单位（cm²）。
7. **认为「周长相等则面积相等」**：周长同为 20 cm 的长方形，$1\times9$ 面积 9，$5\times5$ 面积 25。

## 知识脉络

割补是小学几何的核心方法，往上接[立体图形与体积](/knowledge/geometry/volume/)里的「底面积乘高」，再往上接积分里的「分割、近似、求和、取极限」。本站[勾股定理](/knowledge/geometry/pythagorean-theorem/)的面积证明，用的也是同一套拼图思路；[圆锥曲线](/knowledge/geometry/conic-sections/)则把圆放进统一的离心率框架里。

## 练习

1. 一个圆半径 6 cm，求周长与面积（结果保留 $\pi$），并说明两者单位为什么不同。
2. 一个半圆半径 4 cm，求它的周长与面积。
3. 平行四边形底 12 cm、邻边 8 cm、这条底上的高 6 cm，求面积；若误用 8 当高会差多少？
4. 梯形上底 3 cm、下底 9 cm、高 5 cm，求面积，并用「两个梯形拼平行四边形」解释公式。
5. 环形外半径 5 cm、内半径 3 cm，求面积。
6. 用一句话说明为什么圆面积公式里的长是 $\pi r$ 而不是 $2\pi r$。

<details><summary>展开参考解答</summary>

1. $C=2\pi r=12\pi$ cm，$S=\pi r^2=36\pi$ cm²；周长是一维长度，面积是二维覆盖量，单位分别是 cm 与 cm²。
2. 周长 $=\pi r+2r=4\pi+8$ cm；面积 $=\frac12\pi r^2=8\pi$ cm²。
3. $S=12\times6=72$ cm²；误用 8 会得 96 cm²，多算 24 cm²。高是垂直距离，不是邻边长度。
4. $S=\frac{(3+9)\times5}{2}=30$ cm²；两个全等梯形拼成底为 $3+9=12$、高为 5 的平行四边形，面积 $12\times5=60$，单个取一半。
5. $S=\pi(5^2-3^2)=16\pi$ cm²。
6. 拼接时一半扇形的弧朝上、一半朝下，每条长边只分到圆周长的一半，故长为 $\frac{2\pi r}{2}=\pi r$。

</details>

### 向前连接

下一篇[立体图形与体积](/knowledge/geometry/volume/)会把「底面积乘高」从二维推广到三维；本篇的 $\pi r^2$ 正是圆柱体积公式的底面积。再往后，[勾股定理](/knowledge/geometry/pythagorean-theorem/)用面积拼图给出证明，可以回来对照割补法的另一种用法。
