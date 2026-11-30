---
title: 周长与面积
description: 区分图形边界的长度与内部覆盖的大小，用方格、剪拼和单位解释长方形与三角形面积公式。
stages: [小学, 初中]
branches: [几何, 测量]
level: 基础
studyTime: 2 小时
prerequisites: [长度单位, 乘法, 角与平面图形]
next: [圆的周长与面积, 立体图形与体积, 勾股定理]
nextArticle: geometry/congruence-and-proof
previousArticle: geometry/plane-shapes
order: 21
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 小学图形与几何包含平面图形、周长、面积和体积等学习内容。
  - title: Common Core State Standards, Grade 3 Introduction
    url: https://www.thecorestandards.org/Math/Content/3/introduction/
    note: 将面积与乘法和加法联系，并要求辨认周长与面积的差别。
  - title: Common Core State Standards, Measurement and Data
    url: https://www.thecorestandards.org/Math/Content/3/MD/
    note: 包含面积模型、矩形周长与面积应用题等具体标准。
  - title: OpenStax, Prealgebra 2e, 9.4 Use Properties of Rectangles, Triangles, and Trapezoids
    url: https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids
    note: 线性、平方与立方度量，以及周长和面积的含义。
recommendedReading:
  - title: "OpenStax, Prealgebra 2e, 9.6 Solve Geometry Applications: Volume and Surface Area"
    url: https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area
    note: 从平面图形继续到表面积与体积。
  - title: Common Core, Grade 4, Measurement and Data
    url: https://www.thecorestandards.org/Math/Content/4/MD/
    note: 继续研究面积公式、矩形分割和实际测量问题。
---

## 两个问题，两种测量

给花坛围上边框，需要知道边界一圈有多长；给花坛铺草皮，需要知道内部能铺多大面积。前一个问题求**周长**，后一个问题求**面积**。它们都和图形有关，但回答的问题、使用的单位都不同。

周长是封闭平面图形边界的总长度。对由线段围成的多边形，把各边长度相加。面积是平面图形所覆盖区域的大小；实际测量时，先选定面积单位，再数需要多少个这样的单位覆盖图形。

![两个周长相同的长方形，一个是1乘7，一个是3乘5，显示周长相同而面积不同。](/images/geometry/perimeter-area-compare.svg)

图里的两个长方形边长分别为 $1,7$ 和 $3,5$。它们的周长都是 16 个单位，但面积分别是 7 和 15 个平方单位。周长相同，不代表面积相同；反过来，面积相同的图形也可能有不同周长。不要把两个量混为一谈。

## 长方形面积为什么是长乘宽？

把边长为 1 个单位的小正方形排成 $m$ 行、每行 $n$ 个，数格子得到 $mn$ 个单位正方形。因此长方形长为 $n$、宽为 $m$ 时，面积为

$$
A=mn.
$$

这里 $m,n$ 是长度，单位若为厘米，面积单位就是平方厘米：$\mathrm{cm}\times\mathrm{cm}=\mathrm{cm}^2$。若长 8 厘米、宽 3 厘米，面积是 $24\ \mathrm{cm}^2$；周长是 $2(8+3)=22\ \mathrm{cm}$。两个答案单位不同，这也是检查计算是否答对的一种方法。

面积单位要平方，是因为覆盖平面需要沿两个方向铺格子。$1\ \mathrm{m}^2$ 是边长 1 米的正方形面积；它等于 $100\times100=10,000\ \mathrm{cm}^2$，而不是 $100\ \mathrm{cm}^2$。换算面积单位时，长度换算因子要乘两次。

## 三角形面积来自剪拼

取一个三角形，复制一份并翻转，把两块沿边拼成一个平行四边形。这个平行四边形的底与原三角形底相同，高也相同，面积是 $bh$；它由两块相同三角形组成，所以一块三角形的面积为

$$
A=\frac12 bh.
$$

式中的高必须是对所选底边的垂直距离。斜边长不一定是高；如果图中没有直角标记，需要从对边顶点向底边（或底边延长线）作垂线。

例如底 10 厘米、高 6 厘米的三角形，面积为 $\frac12\times10\times6=30\ \mathrm{cm}^2$。若把同一三角形转个方向，底边可以换，垂直高度也要相应改变；底和高的乘积仍保持一致。

## 周长公式与面积公式的边界

长方形的周长 $P=2(l+w)$，面积 $A=lw$。正方形边长为 $s$ 时，$P=4s$、$A=s^2$。三角形的周长是三边之和，面积是 $\frac12 bh$。这些公式依赖相应图形的定义与条件，不能把一种图形的公式套到任意图形上。

**定义批注：** 更一般地，平面区域的面积可通过有限个小矩形覆盖并不断细分来刻画；初等几何先借助单位正方形和剪拼建立公式。图形的“边界长度”与“内部面积”是不同维度的量，面积并不是把边长简单相加得到的。

## 例题：靠墙围菜地

一块长方形菜地长 12 米、宽 5 米。四周都围网需要多少米？种植面积是多少？

四周围网的长度为

$$
P=2(12+5)=34\ \mathrm{m}.
$$

种植面积为

$$
A=12\times5=60\ \mathrm{m}^2.
$$

如果菜地的一条长边靠着墙，且这一侧不用围网，那么只需 $12+2\times5=22$ 米网。题目中的“围一圈”与“靠墙省去一边”是不同模型；动手计算前要先把文字画成示意图。

## 练习

1. 一个正方形边长 9 厘米，求周长和面积。
2. 一个三角形底 14 米，对应的垂直高为 5 米，求面积。
3. 两个长方形分别是 $2\times8$ 和 $4\times6$。比较它们的周长和面积。
4. 房间长 4 米、宽 3 米，铺满地面需要多少平方米地砖？每块地砖是边长 50 厘米的正方形，需要多少块？（假设不切割、不计损耗。）

<details><summary>展开参考解答</summary>

1. 周长 $4\times9=36$ 厘米；面积 $9\times9=81\ \mathrm{cm}^2$。
2. $\frac12\times14\times5=35\ \mathrm{m}^2$。
3. $2\times8$ 的周长为 20、面积为 16；$4\times6$ 的周长为 20、面积为 24。周长相同，面积不同。
4. 地面面积 $4\times3=12\ \mathrm{m}^2$。每块地砖边长 $0.5$ 米，面积 $0.25\ \mathrm{m}^2$，需要 $12\div0.25=48$ 块。

</details>

### 延伸阅读

继续看[勾股定理](/knowledge/geometry/pythagorean-theorem/)，你会再次用到面积：直角三角形三边上正方形的面积之间存在一个稳定关系。
