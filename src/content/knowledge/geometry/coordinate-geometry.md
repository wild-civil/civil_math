---
title: 图形与坐标
description: 用有序数对把点、距离与图形性质变成可算的量，掌握距离公式、中点公式，并认识位似与坐标下的变换规则。
stages: [初中, 高中]
branches: [几何, 代数]
level: 基础
studyTime: 2–3 小时
prerequisites: [有理数与数轴, 勾股定理, 图形的平移、旋转与轴对称]
next: [一次函数, 向量与线性组合]
order: 17
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 第四学段「图形与坐标」要求建立坐标系、用坐标刻画位置与变换，并探索图形在坐标系中的性质。
  - title: Common Core State Standards, Grade 8 Geometry
    url: https://www.thecorestandards.org/Math/Content/8/G/
    note: 用坐标描述平移、旋转、反射的效果，并用勾股定理求两点间距离。
recommendedReading:
  - title: OpenStax, Elementary Algebra 2e, Chapter 3 Graphs and Functions
    url: https://openstax.org/books/elementary-algebra-2e/pages/3-introduction
    note: 更多坐标系作图与两点关系练习。
---

:::definition[平面直角坐标系]

在平面内取两条互相垂直、有公共原点且单位一致的数轴，构成**平面直角坐标系**；任一点 $P$ 对应唯一的有序数对 $(x,y)$。两点 $P_1(x_1,y_1)$、$P_2(x_2,y_2)$ 的距离为

$$
|P_1P_2|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},
$$

线段中点为 $\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)$。以原点为中心、比例因子 $k$ 的**位似**把 $(x,y)$ 变为 $(kx,ky)$，得到一个与原图形相似、对应边比为 $|k|$ 的图形。

**术语**：平面直角坐标系（Cartesian coordinate system）、坐标（coordinates）、象限（quadrant）、距离公式（distance formula）、中点公式（midpoint formula）、位似（homothety / dilation）。

:::

## 数轴「立起来」，几何就能算了

[有理数与数轴](/knowledge/algebra/rational-numbers/)把数和直线上的点对应起来；再添一条垂直的数轴，平面上的点就能用**两个数**定位。这件事的价值不在记坐标，而在于把几何问题翻译成算术：长度、角度、平行、垂直、对称，全都能通过对坐标做运算来判断。

最基础的公式是两点距离。把 $P_1P_2$ 当作斜边，横、纵方向的差是两条直角边，用 [勾股定理](/knowledge/geometry/pythagorean-theorem/)立刻得到上面的距离公式。中点公式则是「两个坐标分别取平均」——同一件事在 [平均数与简单统计](/knowledge/statistics/averages/)里叫平均数，在这里叫中点，本质都是取算术平均。

![坐标系中标出两点与其横纵差构成的直角三角形，以及线段中点。](/images/geometry/coordinate-distance.svg)

## 变换在坐标里长什么样

[图形的平移、旋转与轴对称](/knowledge/geometry/transformations/)用几何语言描述变换；到了坐标系，它们变成很简单的代数规则：

- 平移向量 $(a,b)$：$(x,y)\mapsto(x+a,\ y+b)$；
- 关于 $x$ 轴反射：$(x,y)\mapsto(x,-y)$；关于 $y$ 轴反射：$(x,y)\mapsto(-x,y)$；
- 关于原点中心对称（旋转 $180^\circ$）：$(x,y)\mapsto(-x,-y)$。

因为规则是「对每个坐标做同样的运算」，验证变换是否保持形状就很直接：平移后任意两点的横纵差都不变，距离自然不变；反射后差的符号变了但平方不变，距离仍不变。这也解释了为什么它们都是全等变换。

## 位似：把相似写成乘法

位似比全等变换多做一件事——**按同一比例缩放**。以原点为中心、比例因子 $k>0$ 时，每个点的两个坐标都乘 $k$，于是所有长度乘 $k$、面积乘 $k^2$，角度不变，得到的图形与原图相似。这正是 [相似三角形](/knowledge/geometry/similar-triangles/)里「对应边成比例」的坐标版。

$k<0$ 时还附带一次关于原点的中心对称；$|k|>1$ 放大，$|k|<1$ 缩小。地图比例尺、图形缩放、照片放大，背后都是同一个 $(x,y)\mapsto(kx,ky)$。

## 例题：用坐标判断图形

三点 $A(0,0)$、$B(3,0)$、$C(0,4)$，$\triangle ABC$ 是什么三角形？再判断 $D(3,4)$ 加入后 $ABCD$ 是什么四边形。

$|AB|=3$、$|AC|=4$、$|BC|=\sqrt{3^2+4^2}=5$，由 $3^2+4^2=5^2$（勾股定理逆定理）知 $\angle A=90^\circ$，是直角三角形。$D(3,4)$ 时 $AB\parallel CD$、$AC\parallel BD$ 且 $\angle A=90^\circ$，故 $ABCD$ 是矩形（对角线 $|AD|=|BC|=5$ 也相等）。整个过程没有用量角器，只做了坐标的减法与平方。

:::warning[坐标算得对，图形也可能读错]

距离公式里的差要平方，别把横纵差直接相加；$(x_2-x_1)$ 与 $(y_2-y_1)$ 的顺序可以交换但必须两两对应同一个点序。位似中心不一定是原点：若中心是 $(h,k)$，规则应为 $(h,k)+k\big[(x,y)-(h,k)\big]$，直接把坐标乘 $k$ 会得到错误位置。最后，坐标计算给出的是**必要条件的一部分**——判断矩形、菱形时仍要把「平行」「直角」「等边」逐条核实。

:::

:::tip[一条方程，怎么就变成了一条曲线？]{fold}

初中把坐标系当作「给点定位」的工具，笛卡尔的关键一步却是反过来：**把坐标 $(x,y)$ 当成未知量，让一个方程的所有解构成图形**。$y=2x+1$ 不再只是算 $y$ 的公式，而是平面上所有满足它的点，画出来是一条直线；$x^2+y^2=1$ 是所有到原点距离为 1 的点，画出来是圆。

于是代数与几何被打通：两条直线交点 = 二元一次方程组的解，抛物线与 $x$ 轴交点 = 一元二次方程的根，圆与直线相切 = 方程有重根。前面 [一次函数](/knowledge/functions/linear-functions/)和 [二次函数](/knowledge/functions/quadratic-functions/)的图像，都建立在这一步之上。解析几何由此诞生，也为后来的微积分准备了语言。

**想一想**：方程 $y=x^2$ 与 $x=y^2$ 的图像有什么关系？如果两个方程联立求解，解出来的点和图像的交点为什么一定是同一批？

:::

## 练习

1. 求 $A(-1,2)$、$B(3,-1)$ 的距离与中点坐标。
2. 把点 $(2,-3)$ 先按向量 $(-1,4)$ 平移，再关于 $y$ 轴反射，求最终坐标。
3. 以原点为中心、$k=2$ 作位似，三角形顶点 $(1,1)$、$(3,1)$、$(1,2)$ 变成什么？面积变为原来的几倍？
4. 判断 $A(1,1)$、$B(4,1)$、$C(4,5)$ 构成的三角形是否为直角三角形，并给出依据。

<details><summary>展开参考解答</summary>

1. 距离 $\sqrt{(3+1)^2+(-1-2)^2}=\sqrt{16+9}=5$；中点 $\left(\frac{-1+3}{2},\frac{2-1}{2}\right)=\left(1,\frac12\right)$。
2. 平移得 $(1,1)$；关于 $y$ 轴反射得 $(-1,1)$。
3. 变为 $(2,2)$、$(6,2)$、$(2,4)$；长度乘 2，面积乘 $2^2=4$。
4. $|AB|=3$、$|BC|=4$、$|AC|=\sqrt{3^2+4^2}=5$，$3^2+4^2=5^2$，由勾股定理逆定理知 $\angle B=90^\circ$，是直角三角形。

</details>

### 延伸阅读

坐标把几何变成了代数：[一次函数](/knowledge/functions/linear-functions/)的图像就是一条直线方程，[圆锥曲线](/knowledge/geometry/conic-sections/)把圆、椭圆、抛物线统一成二次方程；到 [向量与线性组合](/knowledge/linear-algebra/vectors-and-linear-combinations/)与 [线性代数](/knowledge/linear-algebra/matrices-and-systems/)，「坐标」会被进一步抽象成向量与矩阵。
