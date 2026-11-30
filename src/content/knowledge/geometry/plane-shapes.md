---
title: 角与平面图形
description: 从射线与角的度量开始，按边、角、平行与垂直等性质分类三角形和四边形。
stages: [小学, 初中]
branches: [几何]
level: 基础
studyTime: 2 小时
prerequisites: [线段, 长度单位, 自然数与四则运算]
next: [周长与面积, 三角形全等与证明]
nextArticle: geometry/perimeter-and-area
order: 20
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 小学阶段的角、三角形和四边形认识与分类要求。
  - title: Common Core State Standards, Grade 4 Geometry
    url: https://www.thecorestandards.org/Math/Content/4/G/
    note: 点、直线、线段、射线、角、平行线、垂线和图形分类。
  - title: OpenStax, Prealgebra 2e, 9.3 Use Properties of Angles, Triangles, and the Pythagorean Theorem
    url: https://openstax.org/books/prealgebra-2e/pages/9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem
    note: 角的度量、三角形内角和及相关性质。
recommendedReading:
  - title: Common Core State Standards, Grade 5 Geometry
    url: https://www.thecorestandards.org/Math/Content/5/G/
    note: 继续用图形性质建立分类层级，并引入坐标平面。
  - title: OpenStax, Prealgebra 2e, Chapter 9 Review Exercises
    url: https://openstax.org/books/prealgebra-2e/pages/9-review-exercises
    note: 复习角、三角形、勾股定理和基础几何应用。
---

## 角从两条射线开始

从一点出发的两条射线组成一个角。共同端点叫顶点，两条射线叫角的边。角可以看作一条射线绕顶点旋转到另一条射线时转过的多少，因此角的大小与两条边画得多长、图形整体画得多大无关。

角通常用度（°）测量。一周是 $360^\circ$，半周是 $180^\circ$，四分之一周是 $90^\circ$。量角器把圆周划分为 360 份；转过一份就是 $1^\circ$。度不是长度单位，不能用尺量边长来判断角度。

![锐角、直角、钝角和平角的示意图，分别为45度、90度、135度和180度。](/images/geometry/angle-types.svg)

- 小于 $90^\circ$ 的角叫锐角；
- 等于 $90^\circ$ 的角叫直角；
- 大于 $90^\circ$ 且小于 $180^\circ$ 的角叫钝角；
- 等于 $180^\circ$ 的角叫平角，它的两条边方向相反，位于同一直线上。

转一整圈得到 $360^\circ$ 的周角。不同教材会在入门阶段选取不同术语次序，度量关系不变。

## 量角器要对准顶点和零刻度

量一个角时，先把量角器中心点对准顶点，再让零刻度线与角的一条边重合。沿着另一条边读数；量角器上常有内外两圈刻度，选择从 0 开始、与已对齐那条边同侧的一圈。

若量得约 $58^\circ$，它应是锐角。读成 $122^\circ$ 通常说明内外圈看反了。先估角属于锐角还是钝角，再读数字，是发现读错刻度的好方法。

## 三角形有两套彼此独立的分类

三角形是由三条线段首尾相接围成的平面图形，有三个顶点、三条边和三个内角。在欧氏平面中，三个内角的度数和为 $180^\circ$。例如两个内角为 $48^\circ$ 与 $67^\circ$，第三个角是 $180^\circ-48^\circ-67^\circ=65^\circ$。

按边分类：三边相等的是等边三角形；恰有两边相等的是等腰三角形；三边长度都不同的是不等边三角形。等边三角形是等腰三角形的一种特殊情形（按“至少两边相等”的定义）。

按角分类：三个角都是锐角的是锐角三角形；有一个直角的是直角三角形；有一个钝角的是钝角三角形。一个三角形不能有两个直角或两个钝角，因为内角和只有 $180^\circ$。

![三角形可按边分类，也可按角分类：两种分类关注不同性质。](/images/geometry/triangle-classification.svg)

同一个三角形可以同时有一个边类别和一个角类别，例如“等腰直角三角形”。“等腰”和“直角”回答的是两个不同问题，不是互相排斥的类别。

## 四边形按性质组织

四边形有四条边、四个顶点和四个内角。仅仅看上去“像个方盒子”不足以分类；要检查边是否平行、角是否为直角、边长是否相等。

- 平行四边形的两组对边分别平行；因此对边也分别相等。
- 长方形是四个角都是直角的平行四边形。
- 菱形是四条边相等的平行四边形。
- 正方形既是长方形，也是菱形：它有四个直角，也有四条相等的边。

![四边形的包含关系示意：正方形同时属于长方形和菱形，两者都属于平行四边形。](/images/geometry/quadrilateral-family.svg)

这里的分类依据是定义之间的逻辑包含关系。若某个具体教材把“梯形”定义为恰有一组对边平行，那么平行四边形不属于梯形；若定义成至少有一组对边平行，分类关系会不同。遇到梯形题，先看清教材采用的定义。

## 例题：辨认图形并检查角度

一个三角形三边为 5、5、8 厘米，其中一个底角为 $40^\circ$。它是什么类型？

两边相等，所以是等腰三角形。等边相对的两个底角相等，因此另一底角也是 $40^\circ$；顶角为 $180^\circ-40^\circ-40^\circ=100^\circ$，这是钝角。所以它是**等腰钝角三角形**。

再看一个四边形：若四个角均为直角，但相邻两边分别为 6 厘米、4 厘米，它是长方形，也是平行四边形，但不是正方形。分类时要逐条检查定义，而不是根据图画得是否接近正方形来判断。

## 练习

1. 一个角为 $37^\circ$，它是锐角、直角还是钝角？
2. 三角形两个角是 $35^\circ$ 和 $90^\circ$，第三个角是多少？按角分类属于哪类？
3. 一个三角形三边长为 6、6、6 厘米，分别按边、按角分类。
4. 正方形属于哪几类四边形？

<details><summary>展开参考解答</summary>

1. $37^\circ<90^\circ$，所以是锐角。
2. 第三个角为 $180^\circ-35^\circ-90^\circ=55^\circ$，有一个直角，所以是直角三角形。
3. 按边是等边三角形；三个角都为 $60^\circ$，按角是锐角三角形。
4. 正方形既是长方形，也是菱形和平行四边形。

</details>

### 延伸阅读

继续读[周长与面积](/knowledge/geometry/perimeter-and-area/)，把图形分类连接到长度、边界和覆盖面积的计算。
