---
title: 单位换算与量感
description: 从选择合适的单位和估测开始，理解米制单位的十进关系，用等值单位因子换算长度、质量与容量。
stages: [小学, 初中]
branches: [测量, 数与运算]
level: 基础
studyTime: 1–2 小时
prerequisites: [自然数与十进制位值, 小数、百分数与数轴, 四则运算与估算]
next: [周长与面积, 速度与单位率]
previousArticle: arithmetic/ratios-and-proportions
nextArticle: geometry/perimeter-and-area
order: 3
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 小学阶段包括长度、质量、时间、面积等量的认识与简单单位换算。
  - title: Common Core State Standards, Grade 4, Measurement and Data
    url: https://www.thecorestandards.org/Math/Content/4/MD/
    note: 同一测量系统内进行单位表达、换算，并处理多步应用问题。
  - title: BIPM, The International System of Units (SI)
    url: https://www.bipm.org/en/publications/si-brochure/
    note: 国际单位制及单位词头的权威说明；查单位定义和符号时使用。
  - title: OpenStax, Prealgebra 2e, 7.5 Systems of Measurement
    url: https://openstax.org/books/prealgebra-2e/pages/7-5-systems-of-measurement
    note: 公制换算与单位因子方法。
recommendedReading:
  - title: OpenStax, Prealgebra 2e, Chapter 7 Review Exercises
    url: https://openstax.org/books/prealgebra-2e/pages/7-review-exercises
    note: 混合练习单位系统、测量换算和应用题。
  - title: NIST, SI Units
    url: https://www.nist.gov/pml/owm/si-units
    note: 查阅美国国家标准与技术研究院整理的 SI 单位和写法资料。
---

## 先估一估，再决定用什么单位

量感不是背熟换算表，而是知道数量大致处于什么尺度。课桌的长度通常用米或厘米描述；一座城市之间的距离用千米；一袋米的质量常用千克；一瓶饮料的容量常用毫升或升。若说“课桌长 12 千米”，单位与对象明显不匹配，即使计算步骤正确，答案也没有意义。

估测时可以找熟悉的参照物：成人一步大约几十厘米，普通水瓶约几百毫升，1 千克约是一袋常见食品的质量。参照值只用于判断数量级，精确测量仍要用合适的工具。

## 单位前缀告诉我们尺度

米制单位以十进关系组织。对同一种量：

- $1\ \mathrm{km}=1000\ \mathrm{m}$；
- $1\ \mathrm{m}=100\ \mathrm{cm}=1000\ \mathrm{mm}$；
- $1\ \mathrm{kg}=1000\ \mathrm{g}$；
- $1\ \mathrm{L}=1000\ \mathrm{mL}$。

![千米、米、厘米、毫米之间的十进单位关系示意图。](/images/arithmetic/metric-unit-ladder.svg)

图里相邻单位并不全是乘 10：千米到米是 1000 倍，米到厘米是 100 倍。实际使用时，最好先记住准确的等式，再判断乘除方向。把较大的单位写成较小单位，数值会变大；把较小单位写成较大单位，数值会变小。

## 换单位时，数量不变

$1\ \mathrm{m}$ 和 $100\ \mathrm{cm}$ 表示同一段长度。把一个量乘以等于 1 的换算因子，只改写单位，不改变量值：

$$
2.4\ \mathrm{m}\times\frac{100\ \mathrm{cm}}{1\ \mathrm{m}}=240\ \mathrm{cm}.
$$

分子里的米和原来的米约去，留下厘米。这个写法能帮助检查方向：若从米换到厘米，换算因子中米应该消掉，厘米应该留下。

再看 $1250\ \mathrm{g}$ 换成千克：

$$
1250\ \mathrm{g}\times\frac{1\ \mathrm{kg}}{1000\ \mathrm{g}}=1.25\ \mathrm{kg}.
$$

做完后用估算复核：1250 克略大于 1000 克，写成 1.25 千克合理；若得到 1250000 千克，说明换算方向或小数点出了问题。

## 不能把所有单位都当作十进制

时间单位是重要的例外：$1\ \mathrm{h}=60\ \mathrm{min}$，$1\ \mathrm{min}=60\ \mathrm{s}$，一天是 24 小时。$1.5$ 小时等于 90 分钟，因为 $1.5\times60=90$；它不是 1 小时 5 分钟。

温度换算也不能只移动小数点。摄氏温度与华氏温度有不同的零点和刻度间距，关系是

$$
F=\frac95C+32.
$$

因此 $0^\circ\mathrm C=32^\circ\mathrm F$，并非两边数值相同。初学时先分清楚“单位换算只换计数单位”和“温标之间还要按公式换零点与刻度”。

## 面积单位为什么要平方？

长度从米换成厘米，乘以 100；面积是两个长度相乘，所以换算因子也要乘两次：

$$
1\ \mathrm{m}^2=(100\ \mathrm{cm})(100\ \mathrm{cm})=10,000\ \mathrm{cm}^2.
$$

同理，$1\ \mathrm{m}^3=1,000,000\ \mathrm{cm}^3$。不要把 $1\ \mathrm{m}^2$ 错写成 $100\ \mathrm{cm}^2$：那只换算了一条边，漏掉了另一条边。

**定义批注：** SI（国际单位制）以米、千克、秒、安培、开尔文、摩尔和坎德拉为七个基本单位；小学测量题常用的升并非 SI 基本单位，但与立方米有精确关系：$1\ \mathrm L=1\ \mathrm{dm}^3$。常用单位符号大小写有约定，例如千米写 km，千克写 kg，毫升写 mL。

## 例题：步行距离和用时

小林走了 $1.8\ \mathrm{km}$，用时 24 分钟。把距离换成米，再求平均每分钟走多少米。

$$
1.8\ \mathrm{km}=1800\ \mathrm{m},\qquad 1800\div24=75\ \mathrm{m/min}.
$$

量纲也能检查：米除以分钟，得到米/分钟，符合题目要求的单位率。若直接用 1.8 除以 24，结果是千米/分钟；数值可以正确，但必须保留相应单位。

## 练习

1. 将 $3.6\ \mathrm{m}$ 换成厘米。
2. 将 $4500\ \mathrm{mL}$ 换成升，并估计约有几瓶 1.5 升的饮用水。
3. $2\ \mathrm h\ 15\ \mathrm{min}$ 一共是多少分钟？
4. 长方形地毯面积为 $2.4\ \mathrm{m}^2$，换算成平方厘米。

<details><summary>展开参考解答</summary>

1. $3.6\times100=360\ \mathrm{cm}$。
2. $4500\div1000=4.5\ \mathrm L$，相当于 $4.5\div1.5=3$ 瓶。
3. $2\times60+15=135$ 分钟。
4. $2.4\times10,000=24,000\ \mathrm{cm}^2$。

</details>

### 延伸阅读

把长度和面积单位放进图形题里练习：[周长与面积](/knowledge/geometry/perimeter-and-area/)会继续使用这些换算关系。
