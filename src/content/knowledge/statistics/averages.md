---
title: 平均数与简单统计
description: 用表格和点图整理数据，比较平均数、中位数、众数与极差，并判断哪一种概括方式适合当前问题。
stages: [小学, 初中]
branches: [统计与概率]
level: 基础
studyTime: 1–2 小时
prerequisites: [四则运算与估算, 小数、百分数与数轴]
next: [概率与随机变量, 统计图表与数据分布]
order: 4
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 小学“统计与概率”强调数据收集、整理、表达和解释。
  - title: Common Core State Standards, Grade 6 Statistics and Probability
    url: https://www.thecorestandards.org/Math/Content/6/SP/
    note: 用中心、离散程度和分布形态描述数据，并联系数据背景解释。
  - title: OpenStax, Introductory Statistics 2e, 2.5 Measures of the Center of the Data
    url: https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data
    note: 算术平均数、中位数、众数以及离群值对中心概括的影响。
recommendedReading:
  - title: OpenStax, Introductory Statistics 2e, 2.6 Skewness and the Mean, Median, and Mode
    url: https://openstax.org/books/introductory-statistics-2e/pages/2-6-skewness-and-the-mean-median-and-mode
    note: 继续观察数据分布形状如何影响中心指标。
  - title: Common Core State Standards, Grade 6 Statistics and Probability, 6.SP.B.5
    url: https://www.thecorestandards.org/Math/Content/6/SP/B/5/
    note: 把数据分布、中心、离散和背景解释放在一起表达。
---

## 先问数据要回答什么

某学习小组五次测验分数是 2、3、3、4、8 分（满分 10 分）。只说“平均 4 分”还不够：大多数分数在 3 分附近，8 分把平均数往上拉了一些。统计量是数据的摘要，摘要会省略部分信息；使用前要先明确想描述典型水平、最常见结果，还是数据分散程度。

![五次测验分数的点图，数据为2、3、3、4、8，平均数为4，中位数和众数为3。](/images/statistics/averages-dot-plot.svg)

## 算术平均数：把总量平均分配

一组数的算术平均数等于数据总和除以数据个数：

$$
\bar{x}=\frac{x_1+x_2+\cdots+x_n}{n}.
$$

上述分数总和为 20，共有 5 次，所以平均数是 $20\div5=4$ 分。可以把它想成把总分重新平均分配到五次测验：每次都是 4 分，总分仍然是 20。平均数不一定是原始数据中的一个值；如果分数为 1、2、2，平均数是 $5/3$。

若每个数出现次数不同，可以按频数计算。例如 3 出现 4 次、4 出现 1 次，总分为 $3\times4+4\times1=16$，总次数为 5，平均数仍是总和除以总次数。

## 中位数：排好队后的中间位置

先把数据从小到大排列。数据个数为奇数时，中间那个数是中位数；数据个数为偶数时，中间两个数的平均数是中位数。

对 $2,3,3,4,8$，中位数是 3。若数据是 $2,3,4,8$，中间两个数是 3 和 4，中位数为 $(3+4)\div2=3.5$。中位数对极端值不像平均数那样敏感，适合描述存在少数特别大或特别小观测值的数据。

## 众数：最常出现的值

众数是出现次数最多的数据值。例子中 3 出现两次，是众数。数据集可能没有众数，也可能有多个众数；若几个值并列出现最多次数，它们都可以是众数。众数也能用于类别数据，例如调查最受欢迎的颜色，但平均数不适合直接对“红、蓝、绿”求平均。

## 极差告诉我们跨度

最大值减去最小值叫极差。数据 $2,3,3,4,8$ 的极差为 $8-2=6$ 分。平均数、中位数和众数描述中心，极差描述跨度；任何一个单独的数都不能完整说明分布。

把最后一次分数 8 改为 20，数据变成 $2,3,3,4,20$：平均数变为 6.4，中位数仍是 3，众数也仍是 3。均值受极端值影响明显，因此遇到偏斜或离群数据，宜同时查看中位数和数据图。

## 例题：两个班的成绩

A 班四次作业分数为 6、7、7、8；B 班为 3、7、8、10。两个班的平均数都是 7 分，中位数都是 7 分，但 A 班分数较集中，B 班跨度较大：A 班极差为 2，B 班极差为 7。只看平均数会漏掉两组分数分散程度不同这一事实。

## 练习

1. 数据为 5、6、6、7、11，求平均数、中位数、众数和极差。
2. 五名同学阅读了 1、2、2、3、7 本书。若把 7 改成 17，哪些中心指标会改变？
3. 四个数的平均数是 8，其中三个数是 6、7、9。第四个数是多少？
4. 某社区最常见的宠物种类是什么？在回答这个问题时，平均数、中位数和众数中哪个最合适？

<details><summary>展开参考解答</summary>

1. 总和 35，平均数 7；中位数 6；众数 6；极差 $11-5=6$。
2. 平均数会从 3 变成 5；中位数仍为 2，众数仍为 2。极端值拉高平均数。
3. 四数总和为 $4\times8=32$，第四个数为 $32-(6+7+9)=10$。
4. 众数最合适，因为宠物种类是类别数据，找出现频次最高的类别。

</details>

### 延伸阅读

更深入的统计会把数据中心、离散程度和图形结合起来。可以接着读 OpenStax 的[中心指标与偏态章节](https://openstax.org/books/introductory-statistics-2e/pages/2-6-skewness-and-the-mean-median-and-mode)。
