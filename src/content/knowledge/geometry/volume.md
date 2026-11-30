---
title: 立体图形与体积
description: 从单位立方体和分层计数理解长方体体积，再联系表面积、容积与圆柱体积。
stages: [小学, 初中]
branches: [几何, 测量]
level: 基础
studyTime: 2 小时
prerequisites: [周长与面积, 单位换算与量感, 乘法]
next: [圆柱与圆锥, 相似体与比例, 三维坐标]
previousArticle: geometry/perimeter-and-area
order: 22
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 包含长方体、正方体、圆柱的体积与表面积，以及体积、容积单位和换算要求。
  - title: Common Core State Standards, Grade 5, Measurement and Data, 5.MD.C.5
    url: https://www.thecorestandards.org/Math/Content/5/MD/C/5/
    note: 用单位立方体堆成长方体，并把体积和底面积乘高联系起来。
  - title: OpenStax, Prealgebra 2e, 9.6 Volume and Surface Area
    url: https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area
    note: 长方体、正方体、圆柱等立体的体积与表面积公式。
  - title: OpenStax, Contemporary Mathematics, 9.3 Measuring Volume
    url: https://openstax.org/books/contemporary-mathematics/pages/9-3-measuring-volume
    note: 体积的单位立方体含义及长方体体积。
recommendedReading:
  - title: OpenStax, Contemporary Mathematics, 10.7 Volume and Surface Area
    url: https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area
    note: 继续学习棱柱、圆柱及表面积的统一表达。
  - title: Common Core State Standards, Grade 6, Geometry
    url: https://www.thecorestandards.org/Math/Content/6/G/
    note: 进阶到分数边长的长方体体积和组合立体。
---

## 三维空间里的“铺满”

平面图形的面积，是用单位正方形铺满内部要多少个；立体的体积，则是用单位立方体填满内部要多少个。边长为 1 厘米的立方体，体积是 $1\ \mathrm{cm}^3$。把许多这样的小方块不留空隙、不重叠地装进一个盒子，就能用块数表示盒子的体积。

![由单位立方体组成的4乘3乘2长方体，底层每层有12个方块，共2层，体积为24立方单位。](/images/geometry/volume-unit-cubes.svg)

图中每层有 $4\times3=12$ 个单位立方体，共 2 层，所以

$$
V=4\times3\times2=24\ \text{立方单位}.
$$

## 长方体公式从分层计数得到

若长方体长 $l$、宽 $w$、高 $h$，底面每层可排 $lw$ 个单位立方体，共有 $h$ 层，于是

$$
V=lw h=(lw)h=Bh,
$$

其中 $B=lw$ 是底面积。这里底面积与高相乘，不是偶然记下来的口诀：它是在数“每层多少个”再乘“有多少层”。

例如长 8 厘米、宽 5 厘米、高 3 厘米的收纳盒，体积为

$$
V=8\times5\times3=120\ \mathrm{cm}^3.
$$

若底面改成一个面积为 $40\ \mathrm{cm}^2$ 的长方形，高仍为 3 厘米，则 $V=40\times3=120\ \mathrm{cm}^3$。因此，$V=Bh$ 不只适用于长方体；只要立体沿高度方向每一层的截面积相同，就可用底面积乘高来求体积，例如直棱柱和圆柱。

## 表面积量的是外皮

体积数立体内部能装多少单位立方体；表面积数外表面需要多少单位正方形覆盖。长方体有三对相同的相对面，因此

$$
S=2(lw+lh+wh).
$$

若长 8、宽 5、高 3 厘米，表面积为 $2(40+24+15)=158\ \mathrm{cm}^2$。这是贴纸覆盖盒子外表面所需的面积；体积 $120\ \mathrm{cm}^3$ 则表示内部空间大小。一个单位是平方厘米，一个是立方厘米，不能混写。

**定义批注：** 对长方体这类有平面的多面体，表面积等于所有面面积之和。更一般的曲面立体也有表面积，但需要用曲面面积来度量，不能简单地“数几个面”结束。初学阶段先把外表面展开成平面图形，再分别求各片面积。

## 容积和体积有关，但不总相等

体积描述立体本身占据的空间；容积描述容器内部可容纳液体或物体的空间。厚壁杯子的外部体积大于内部容积。单位关系可以连接二者：

$$
1\ \mathrm{dm}^3=1\ \mathrm L,\qquad 1\ \mathrm{cm}^3=1\ \mathrm{mL}.
$$

例如一个容积标为 500 mL 的量杯，内部容积为 500 mL，也就是 $500\ \mathrm{cm}^3$。不要把 500 mL 写成 500 立方米；单位差异会让结果相差巨大。

## 圆柱是另一种“底面积乘高”

圆柱的两个底面是半径为 $r$ 的圆，底面积为 $\pi r^2$。沿高度 $h$ 堆叠相同的圆形截面，体积为

$$
V=\pi r^2h.
$$

半径 3 厘米、高 10 厘米的圆柱，体积为 $90\pi\ \mathrm{cm}^3$，约为 $282.7\ \mathrm{cm}^3$。这里 $r$ 是垂直于底面的半径，$h$ 是两个圆形底面之间的垂直距离；斜放的侧边长度一般不是高。

圆锥的体积是同底同高圆柱的三分之一，$V=\frac13\pi r^2h$。这条结论可用倒水或装沙实验观察，再在后续课程中通过更完整的论证建立；本章不把实验观察当成严格证明。

## 解题时先确认量和单位

长方体鱼缸内长 60 厘米、宽 30 厘米，水深 25 厘米。水的体积是

$$
60\times30\times25=45,000\ \mathrm{cm}^3=45\ \mathrm L.
$$

这是假设鱼缸底面水平、忽略玻璃厚度、并把水面看作平面的模型。若题目问鱼缸可装多少水，通常应使用内部尺寸；若问玻璃用料，则要研究外表面尺寸和厚度。

## 练习

1. 一个正方体棱长为 4 厘米，求体积和表面积。
2. 长方体长 12 厘米、宽 5 厘米、体积 420 立方厘米，求高。
3. 一个圆柱形杯子的底面积是 $28\ \mathrm{cm}^2$，水深 9 厘米，杯中水的体积是多少毫升？
4. 一个无盖长方体收纳盒长 20 厘米、宽 12 厘米、高 8 厘米，求盒子外表面（不含盖）的面积。暂不计材料厚度。

<details><summary>展开参考解答</summary>

1. 体积 $4^3=64\ \mathrm{cm}^3$；表面积 $6\times4^2=96\ \mathrm{cm}^2$。
2. 底面积 $12\times5=60\ \mathrm{cm}^2$，高为 $420\div60=7$ 厘米。
3. $28\times9=252\ \mathrm{cm}^3=252\ \mathrm{mL}$。
4. 无盖包含底面和四个侧面：$20\times12+2(20\times8)+2(12\times8)=632\ \mathrm{cm}^2$。

</details>

### 延伸阅读

可回顾[周长与面积](/knowledge/geometry/perimeter-and-area/)中的面积单位，再沿[勾股定理](/knowledge/geometry/pythagorean-theorem/)进入平面直角三角形的边长关系。
