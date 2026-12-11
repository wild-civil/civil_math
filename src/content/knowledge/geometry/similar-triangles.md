---
title: 相似三角形
description: 用对应角与边长比例定义相似，掌握 AA、SAS、SSS 判定，并用比例解决测高、地图和尺度变化问题。
stages: [初中, 高中]
branches: [几何, 代数]
level: 基础
studyTime: 2–3 小时
prerequisites: [三角形全等与证明, 比、比例与单位率, 平行线与角]
next: [勾股定理, 三角函数与单位圆, 圆锥曲线]
previousArticle: geometry/congruence-and-proof
nextArticle: geometry/pythagorean-theorem
order: 23
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 初中图形与几何包含相似图形、相似三角形判定及比例关系。
  - title: Common Core State Standards, Grade 8 Geometry
    url: https://www.thecorestandards.org/Math/Content/8/G/
    note: 从缩放变换、对应角和比例边理解相似，并用 AA 判定。
  - title: OpenStax, Prealgebra 2e, 9.3 Similar Triangles
    url: https://openstax.org/books/prealgebra-2e/pages/9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem
    note: 相似图形的对应角、对应边比例和简单应用。
  - title: OpenStax, Contemporary Mathematics, 10.3 Triangles
    url: https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles
    note: 三角形全等和相似的基础说明。
recommendedReading:
  - title: OpenStax, Elementary Algebra 2e, 8.7 Solve Proportion and Similar Figure Applications
    url: https://openstax.org/books/elementary-algebra-2e/pages/8-7-solve-proportion-and-similar-figure-applications
    note: 用比例方程解决相似图形和实际测量问题。
  - title: Common Core State Standards, High School Geometry, Similarity
    url: https://www.thecorestandards.org/Math/Content/HSG/SRT/
    note: 进阶到相似变换、定理证明和直角三角形三角比。
---

:::definition[相似与相似比]

两个多边形**相似**，当且仅当对应角分别相等、且对应边长成同一比例，记作 $\sim$；这个公共比 $k$ 叫**相似比**（也叫比例因子）。$k=1$ 时相似就是全等。相似图形的周长比为 $k$，面积比为 $k^2$，相似立体的体积比为 $k^3$。

**术语**：相似（similarity）、相似比（similarity ratio / scale factor）、对应边（corresponding sides）、比例（proportion）、位似（homothety）。

:::

## 形状相同，大小可以不同

两张照片一大一小，但人物的脸没有被拉宽或压扁；地图上的路程按同一比例缩小。这样的图形具有相同形状，大小可以不同，称为相似图形。

**定义：** 两个多边形相似，当且仅当它们的对应角分别相等，且对应边长的比都相等。三角形相似写作 $\triangle ABC\sim\triangle DEF$；顶点顺序表示 $A\leftrightarrow D$、$B\leftrightarrow E$、$C\leftrightarrow F$。

![一个边长为6、8、10的直角三角形与边长为3、4、5的直角三角形相似，对应边比例均为2。](/images/geometry/similar-triangles.svg)

对应边之比为 $6/3=8/4=10/5=2$。大三角形是小三角形按比例因子 2 放大得到的，三个角没有改变。

## 相似判定让我们少量测一些

- **AA：** 两组对应角分别相等，第三组角也由三角形内角和相等，因此三角形相似。
- **SAS：** 两组对应边成比例，且两边的夹角相等。
- **SSS：** 三组对应边分别成比例。

AA 特别实用：只知道角度，就能确定三角形的形状和比例关系，不需要先量出三条边。注意它不能判定全等，因为相似三角形可以大小不同。

两个角相等时，剩余角也相等：例如 $\angle A=\angle D$、$\angle B=\angle E$，则

$$
\angle C=180^\circ-\angle A-\angle B=\angle F.
$$

所以由 AA 可得 $\triangle ABC\sim\triangle DEF$。

## 比例式要按对应顺序写

若 $\triangle ABC\sim\triangle DEF$，且对应顶点按这个顺序排列，则

$$
\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF}=k,
$$

其中 $k$ 是“大图对应边 ÷ 小图对应边”时的放大倍数。分子分母的方向可以反过来，但所有比都必须使用同一方向。不要把不对应的边随意配对。

例如边长分别为 6、8、10 和 3、4、5 的三角形相似，放大倍数为 2。若只知道大三角形的一边是 12，对应小三角形边长为 $12\div2=6$。

## 平行线会自然造出相似三角形

在 $\triangle ABC$ 中，若 $D$ 在 $AB$ 上、$E$ 在 $AC$ 上，且 $DE\parallel BC$，则对应角相等：由平行线的内错角、同位角性质可得 $\angle ADE=\angle ABC$、$\angle AED=\angle ACB$。因此 $\triangle ADE\sim\triangle ABC$，进而

$$
\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}.
$$

这条关系连接平行线、角和比例。很多影子测高、地图测距题，背后都可以归结为这样一对相似三角形。

## 例题：用影子估树高

同一时刻，一根 1.5 米高的杆影长 2 米；一棵树的影长为 12 米。若地面水平、阳光可近似看作平行，杆与树分别和影子组成的直角三角形相似。树高为 $h$，建立比例：

$$
\frac{h}{12}=\frac{1.5}{2},\qquad h=12\times\frac{1.5}{2}=9\text{ 米}.
$$

实际测量时需注意地面是否平坦、杆是否竖直、两次观测是否足够接近同一时刻。数学模型的结论依赖这些条件。

## 放大后边长、周长和面积如何变化？

相似图形按比例因子 $k$ 放大：所有长度乘 $k$，所以周长也乘 $k$；面积涉及两个方向的长度，因此乘 $k^2$。若立体所有方向都按同一比例放大，体积会乘 $k^3$。

例如边长放大为 3 倍，周长变为 3 倍，面积变为 9 倍，体积变为 27 倍。这解释了为什么模型缩小一半后，面积不是缩小一半，而是缩小到原来的 $1/4$。

<details><summary>展开推导：相似三角形如何推出勾股定理</summary>

在直角三角形中，从直角顶点向斜边作高，斜边被分成两段 $m,n$，斜边长为 $c=m+n$，两条直角边为 $a,b$。高线形成两个小直角三角形，它们都与原三角形相似。对应边比例给出

$$
a^2=cn,\qquad b^2=cm.
$$

相加得到 $a^2+b^2=c(m+n)=c^2$。所以勾股定理可以由相似关系推出；这也说明相似不仅用于测量，还能建立几何定理。

</details>

:::warning[写比例式时，分子分母的方向要一致]

$\frac{AB}{DE}=\frac{BC}{EF}$ 可以，$\frac{AB}{DE}=\frac{EF}{BC}$ 就错了。所有比要么都「大图 $\div$ 小图」，要么都「小图 $\div$ 大图」，中途换方向会让 $k$ 变成 $1/k$。列比例前先把对应顶点排好、统一方向，比事后逐个检查省事。

:::

:::tip[把海岸线放大，它还是原来那条线吗？]{fold}

相似说的是整体按比例缩放：每个角不变，所有长度同乘 $k$。有一类图形走得更远——把它的**一小部分**放大，看起来和整体一样：海岸线、雪花、蕨叶都有这种「自相似」的味道。海岸线量不准，正因为换一把更短的尺子，会量出更多细小的弯折，测得的长度反而变长。

这类对象叫分形，它的「维数」可以不是整数。它们提醒我们：相似比 $k$ 能干净处理的是按比例复制、处处规则的图形；一旦细节随尺度不断冒出来，同样的直觉就要重新审视。

**想一想**：把一张三角形纸片每条边取中点连起来，得到 4 个小三角形，它们与原三角形相似吗？相似比是多少？如果把这个过程一直做下去，会发生什么？

:::

## 练习

1. 两个三角形有两组对应角分别相等。能否判定相似？能否判定全等？
2. 两个相似三角形对应边分别为 4 和 10。若小三角形另一边为 7，对应的大三角形边长是多少？
3. 地图比例尺为 $1:50,000$，图上两点相距 3 厘米，实际距离是多少千米？
4. 一个相似图形的边长放大为原来的 4 倍，面积和体积（若为立体）各放大多少倍？

<details><summary>展开参考解答</summary>

1. 可以用 AA 判定相似；不能据此判定全等，因为大小可能不同。
2. 放大倍数为 $10/4=2.5$，对应边长为 $7\times2.5=17.5$。
3. $3\times50,000=150,000$ 厘米，即 1,500 米，也就是 1.5 千米。
4. 面积放大 $4^2=16$ 倍；立体体积放大 $4^3=64$ 倍。

</details>

### 延伸阅读

相似与[勾股定理](/knowledge/geometry/pythagorean-theorem/)可以相互支撑：勾股定理描述直角三角形边长，相似则解释许多直角三角形为何具有一致的比例。
