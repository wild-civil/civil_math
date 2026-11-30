---
title: 小数、百分数与数轴
description: 从十进制位值理解小数，用数轴和等值分数连接小数与百分数，并练习比较、换算和实际问题。
stages: [小学, 初中]
branches: [数与运算, 算术]
level: 基础
studyTime: 2 小时
prerequisites: [自然数与十进制位值, 分数表示什么, 四则运算与估算]
next: [比与比例, 有理数, 统计图表]
previousArticle: arithmetic/fractions
nextArticle: arithmetic/ratios-and-proportions
order: 2
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 课程内容按“数与代数、图形与几何、统计与概率、综合与实践”组织，可查小学数与代数相关要求。
  - title: Common Core State Standards for Mathematics, Grade 5
    url: https://www.thecorestandards.org/Math/Content/5/introduction/
    note: 五年级重点包括十进制位值延伸、小数运算和分数模型；用于对照一种课程安排，不代表唯一顺序。
  - title: OpenStax, Prealgebra 2e, 5.1 Decimals
    url: https://openstax.org/books/prealgebra-2e/pages/5-1-decimals
    note: 小数位值、读写、小数与分数的互化。
  - title: OpenStax, Prealgebra 2e, 5.2 Decimal Operations
    url: https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations
    note: 小数的加减乘除及金额问题。
  - title: OpenStax, Prealgebra 2e, 6.1 Understand Percent
    url: https://openstax.org/books/prealgebra-2e/pages/6-1-understand-percent
    note: 百分数与分数、小数互化。
recommendedReading:
  - title: OpenStax, Prealgebra 2e, 6.2 Solve General Applications of Percent
    url: https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent
    note: 继续练习求一个数的百分之几、求整体和求百分率。
  - title: Common Core, Grade 5, Number and Operations—Fractions
    url: https://www.thecorestandards.org/Math/Content/5/NF/
    note: 查看分数模型、等值分数以及运算要求。
---

## 小数点右边也有位值

小数不是“整数后面添一串数字”。小数点右边的每一位仍然有确定的单位：十分之一、百分之一、千分之一……每向右一位，单位缩小为原来的十分之一。

以 $3.407$ 为例：

$$
3.407=3+\frac4{10}+\frac0{100}+\frac7{1000}.
$$

4 在十分位，表示 4 个十分之一；0 在百分位，不能随意删掉，因为它把 4 和 7 隔开；7 在千分位。数位表能看清这些位置：

![3.407 的小数位值图：个位是3，十分位是4，百分位是0，千分位是7。](/images/arithmetic/decimal-place-value.svg)

这里的零有两种常见作用。$3.407$ 中间的 0 是占位符；$3.400$ 末尾的两个 0 则不改变数值，因为 $\frac{400}{1000}=\frac4{10}$，所以 $3.400=3.4$。但在测量记录中写 3.400 米，有时是在表达测量精度；那是记录习惯所带的信息，不是数值变大了。

## 把小数放到数轴上

小数和分数一样，是数轴上的数。$0.4$ 在 0 与 1 之间，把这段平均分成 10 份后取 4 份；$0.37$ 则表示从 0 到 1 的 100 份中取 37 份。数轴不仅能表示大小，也能避免把小数当成“位数越多就越大”。

比较 $0.8$ 与 $0.73$ 时，可以补零写成 $0.80$ 与 $0.73$。它们都有两位小数，比较百分位：80 个百分之一大于 73 个百分之一。因此 $0.8>0.73$。补零没有改动数值，只是把两数写到相同的位值单位上。

## 小数和分数是同一个数的两种写法

小数点后有有限位的数，可以写成分母为 10、100、1000 等的分数，再约分：

$$
0.36=\frac{36}{100}=\frac9{25},\qquad 2.5=2+\frac5{10}=2\frac12.
$$

反过来，把分数改写成小数，就是做除法。例如 $\frac34=3\div4=0.75$。有些分数会得到循环小数：$\frac13=0.333\ldots$。因此“分数转小数”不保证有限位；实际测量或计算时若要截取位数，应说明舍入到哪一位。

## 百分数：以 100 为单位来比较

百分号 % 表示“每一百份中有多少份”。所以 $37\%=\frac{37}{100}=0.37$。它描述一个相对于某个整体的比例，常用在成绩、折扣、调查结果与变化量中。

![百分之二十五对应四分之一，数轴上位置为0.25，百分格中涂色25格。](/images/arithmetic/percent-hundred-grid.svg)

互化时不要只背“小数点移动两位”，而要抓住等值关系：

- $0.25=\frac{25}{100}=25\%$；
- $\frac35=\frac{60}{100}=60\%$；
- $125\%=\frac{125}{100}=1.25$，因此百分数可以大于 100%；
- $0.8\%=\frac{0.8}{100}=0.008$，百分号前的数除以 100 才是对应的小数。

**定义批注：** $p\%$ 按定义就是 $p/100$。说“转成百分数时乘 100”只是把同一个数改用百分之一作单位，并不是数值本身乘大了。例如 $0.25$ 与 $25\%$ 数值相等；25 是百分率的数值，带上 % 才表示原来的比例。

## 在实际问题中选对“整体”

一个班有 40 人，其中 18 人参加合唱团。参加者占全班的比例是

$$
\frac{18}{40}=0.45=45\%.
$$

如果另一个班有 30 人、15 人参加，比例是 $50\%$。第二个班参加人数较少，但参加比例更高。回答百分数问题前，先说清楚“相对于哪一个整体”。

商店把 240 元的书包打八折，现价为 $240\times80\%=192$ 元。这里的八折表示原价的 80%，不是便宜 80%。降价额是 $240-192=48$ 元，也就是原价的 20%。折扣和降价率是不同的量。

## 练习

1. 把 $5.062$ 写成按位值展开的形式。
2. 比较 $0.7$ 与 $0.68$，并说明理由。
3. 将 $\frac7{20}$ 写成小数和百分数。
4. 一件外套原价 360 元，先打九折。新价格是多少？比原价少多少？

<details><summary>展开参考解答</summary>

1. $5+\frac0{10}+\frac6{100}+\frac2{1000}$，也可写作 $5+0.06+0.002$。
2. $0.7=0.70>0.68$，70 个百分之一大于 68 个百分之一。
3. $7\div20=0.35=35\%$。
4. 新价 $360\times0.9=324$ 元；少 $360-324=36$ 元。九折是付原价的 90%，因此便宜 10%。

</details>

### 延伸阅读

下一步可以读[比、比例与单位率](/knowledge/arithmetic/ratios-and-proportions/)，看看百分率如何用于比较不同数量；也可以从课程标准和开放教材的练习继续复习。
