---
title: 分数表示什么
description: 用平均分与数轴理解分数，并认识分子、分母以及等值分数。
stages: [小学, 初中]
branches: [数与运算, 算术]
level: 入门
studyTime: 1 小时
prerequisites: [平均分, 自然数]
next: [分数比较, 分数加减法, 有理数]
nextArticle: arithmetic/decimals-and-percent
previousArticle: arithmetic/operations-and-estimation
order: 1
status: ready
references:
  - title: OpenStax, Prealgebra 2e, 4.1 Visualize Fractions
    url: https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions
    note: 分数模型、等值分数和数轴表示。
  - title: OpenStax, Prealgebra 2e, 4.2 Multiply and Divide Fractions
    url: https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions
    note: 约分、倒数、乘法和除法。
  - title: OpenStax, Prealgebra 2e, 4.4 Add and Subtract Fractions with Common Denominators
    url: https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators
    note: 同分母分数的加减。
  - title: OpenStax, Prealgebra 2e, 4.5 Add and Subtract Fractions with Different Denominators
    url: https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators
    note: 通分与异分母分数的加减。
recommendedReading:
  - title: OpenStax, Prealgebra 2e, Chapter 4 Fractions
    url: https://openstax.org/books/prealgebra-2e/pages/4-introduction-to-fractions
    note: 想继续练习时，可接着读分数四则运算和应用题。
  - title: OpenStax, Prealgebra 2e, 4.7 Solve Equations with Fractions
    url: https://openstax.org/books/prealgebra-2e/pages/4-7-solve-equations-with-fractions
    note: 把分数运算用于方程求解。
---

## 一块披萨，为什么能叫作四分之三？

把一张披萨平均分成四块，拿走其中三块。我们说拿走了这张披萨的 $\frac34$。这个说法里藏着两个信息：整张披萨是“1”，而这一个整体被**平均**分成了四份。

分数线下方的 4 叫分母，告诉我们每一份有多大；上方的 3 叫分子，数一数取了多少份。如果四块大小不相等，“拿了其中三块”就不能说明拿了 $\frac34$。所以等分不是装饰，而是这个图形解释成立的前提。

<figure><img src="/images/arithmetic/fractions-model.svg" alt="长条平均分成四格，前三格着色；数轴上标出四分之三。"/><figcaption>四分之三既能表示取了整体的四份中的三份，也能表示数轴上的一个位置。</figcaption></figure>

图上把披萨画成长条，方便看清每一份的大小。前三格涂色表示 $\frac34$；数轴上的点也落在 0 和 1 之间的第四分之三处。这两个图不是两个不同的分数解释，而是同一个数的两种模型。

## 分数不只表示“整体的一部分”

再看“3 个饼平均分给 4 个人”。每个人拿到 $3\div4=\frac34$ 个饼。这里没有一张完整披萨可以切成四块；分数表达的是平均分配的结果，也就是除法的商。

因此，分数至少有几种彼此相通的读法：部分与整体、数轴上的数、除法的商。学习计算时，能在这些读法之间切换很有用：图形帮忙理解为什么，除法帮忙处理分配，数轴则帮忙比较大小和观察正负。

## 为什么 $\frac34$ 和 $\frac68$ 一样大？

把原来的每一小份再平均切成两块，整体就有八份；原先涂色的三份也变成六份。涂色区域没变，只是数小块的单位变小了：

$$
\frac{3}{4}=\frac{6}{8}
$$

一般地，把分子、分母同时乘以同一个非零数，代表的数不会改变：

$$
\frac{a}{b}=\frac{ka}{kb}\quad (b\ne 0,\ k\ne 0)
$$

这条规则叫等值分数性质。几何上，它相当于把同一块涂色区域重新划成更细的小格；代数上，分数线表示除法，分子分母同乘 $k$，就是把 $a\div b$ 改写成 $ka\div kb$，商不变。

## 分母为什么不能是 0？

先从除法看：$\frac a0$ 要表示 $a\div0$。不存在一个数乘以 0 会得到非零的 $a$；而当 $a=0$ 时，任何数乘以 0 都是 0，结果又不唯一。因此除以 0 没有定义，分数的分母必须非零。

在小学阶段，这可以先记成“不能把东西平均分成 0 份”；到代数阶段，更准确的理由是除法要求商唯一。

## 一个容易踩的坑

分母相同的分数可以直接比较分子，例如 $\frac38<\frac58$，因为每一份一样大，五份当然比三份多。分母不同则不能只看分子：$\frac14$ 并不比 $\frac13$ 大，尽管 4 比 3 大，因为四等分得到的每一份更小。

## 再严谨一点：有理数

当分数从图形走向代数，我们把整数 $a,b$（$b\ne0$）组成的比记为 $\frac ab$。满足 $bx=a$ 的数 $x$ 是这个比的值。两个不同的整数对可能表示同一个数，例如 $\frac12$、$\frac24$、$\frac{50}{100}$；把所有能写成这种比的数放在一起，就得到有理数。

> **定义批注：** 更正式地说，有理数可由整数对 $(a,b)$（$b\ne0$）按等价关系 $(a,b)\sim(c,d)\iff ad=bc$ 分组构造；每一组代表一个有理数。小学阶段用“平均分”和“除法的商”理解即可，这个构造用于说明为何不同分数写法能代表同一个数。

这也解释了为什么“分数”不只是涂色图：图形是理解入口，数则可以脱离具体披萨，在方程、比例、测量和更高阶数学里继续使用。

## 先约分：同一个数有许多写法

分子和分母有公因数时，可以同时除以这个公因数。因为除以同一个非零数，相当于把分数的分子、分母同时乘上它的倒数，分数值保持不变：

$$
\frac{18}{24}=\frac{18\div6}{24\div6}=\frac34.
$$

如果分子和分母除了 1 没有其他公因数，就称分数为**最简分数**。约分不会改变数值，只会把记号写得更精简。分子、分母可以同时乘以任何非零整数，但通常用正整数约分；负号保留在分数整体前面或分子上，例如 $-\frac{3}{5}=\frac{-3}{5}=\frac{3}{-5}$，三种写法代表同一个有理数。

## 比较大小：把单位统一，或使用数轴

若分母相同，分子越大，分数越大，因为每一份大小相同，只是在数份数。若分母不同，可以把两数改写成相同单位：

$$
\frac58=\frac{15}{24},\qquad \frac{7}{12}=\frac{14}{24},
$$

所以 $\frac58>\frac{7}{12}$。在分母为正时，也可以交叉相乘比较：$5\times12=60$，$7\times8=56$，因此 $\frac58>\frac{7}{12}$。这个办法来自同乘正数 $8\times12$，不改变不等号方向；若分母为负，需先把负号处理好。

数轴提供另一种判断：分数是一个位置，位置越靠右，数值越大。例如 $-\frac12$ 在 $-\frac13$ 左边，所以 $-\frac12<-\frac13$。负分数的比较可以用距离来理解，但不能只看分母或分子。

## 加减：先把计数单位改成一样

同分母分数的每一份大小相同，所以只需把份数相加或相减：

$$
\frac{2}{7}+\frac{3}{7}=\frac{2+3}{7}=\frac57.
$$

异分母时，每份大小不同，不能直接把分子和分母分别相加。先使用等值分数把单位统一，再相加：

$$
\frac23+\frac35=\frac{10}{15}+\frac9{15}=\frac{19}{15}=1\frac4{15}.
$$

这里把三分之一和五分之一都改写成十五分之一，再数一共十九份。通分不是机械寻找“最小公倍数”的仪式，它是在寻找一个共同的分数单位。最小公分母通常让数字较小，但任何共同分母都能计算。

减法同样要统一单位：

$$
\frac56-\frac14=\frac{10}{12}-\frac3{12}=\frac7{12}.
$$

若答案是假分数，可以写成带分数帮助解释数量；运算中保留假分数通常更方便，最后再按需要改写。

## 乘法：取一个量的几分之几

“$\frac23$ 的 $\frac34$”可以理解成先取整体的四分之三，再取其中的三分之二。把矩形一边三等分、另一边四等分，两个条件的交叠区域共有 6 个小格，整个图有 12 格，因此交叠占 $6/12=1/2$：

![矩形横向三等分、纵向四等分，交叠出三分之二与四分之三的公共区域，占整个矩形的一半。](/images/arithmetic/fraction-product-area.svg)

这给出分数乘法规则：

$$
\frac23\times\frac34=\frac{2\times3}{3\times4}=\frac{6}{12}=\frac12.
$$

一般地，分子乘分子、分母乘分母。计算前后都可约分，避免中间数字过大。例如

$$
\frac{14}{15}\times\frac{25}{28}=\frac{1}{3}\times\frac{5}{2}=\frac56,
$$

其中先把交叉的公因数约掉，结果更容易检查。

乘以一个小于 1 的正分数，正数的大小会变小；乘以大于 1 的正分数，正数的大小会变大。这个判断能帮助检查答案：$\frac34\times\frac25$ 不应大于 $\frac34$。

## 除法：问“里面有多少个这样的单位？”

用 3 升果汁，每杯装 $\frac34$ 升，可以装几杯？问题是 $3\div\frac34$。把 3 升改写成十二个四分之一升，每杯三个四分之一升，因此可以装 4 杯：

$$
3\div\frac34=4.
$$

除以一个非零数，等于乘以它的倒数：

$$
\frac ab\div\frac cd=\frac ab\times\frac dc=\frac{ad}{bc}\qquad(b,c,d\ne0).
$$

倒数规则可以从方程解释。若 $q=\frac ab\div\frac cd$，那么 $q\cdot\frac cd=\frac ab$；要单独留下 $q$，两边乘以 $\frac dc$，于是 $q=\frac ab\cdot\frac dc$。除数不能为 0，因为除法要求商唯一。

一个常见误解是“看到除法就把两个分数都倒过来”。实际只把**除数**取倒数，第一个分数保持不变：$\frac23\div\frac45=\frac23\times\frac54=\frac56$。

## 从图形走向精确定义

分数模型对非负量很直观；有理数定义则把它推广到负数、代数和证明中。整数对 $(a,b)$（$b\ne0$）可表示一个分数 $a/b$。若 $(a,b)$ 与 $(c,d)$ 满足 $ad=bc$，它们代表同一个数，例如 $(1,2)$、$(2,4)$ 都代表 $1/2$。把这样彼此等价的整数对归为一类，就得到一个有理数。

这套构造解释了一个重要事实：$1/2$ 和 $2/4$ 不是两个相等但不同的数，而是同一个数的不同表示。它也解释为什么分子分母同时乘以非零数不改变分数值。小学阶段用图形和平均分理解即可；到代数阶段，等价类构造让定义不再依赖具体披萨或长度。

## 练习

1. 将 $\frac{42}{56}$ 化成最简分数。
2. 比较 $\frac{5}{6}$ 与 $\frac{7}{9}$，写出一种完整理由。
3. 计算 $\frac34+\frac25$，并把结果写成带分数。
4. 计算 $\frac{8}{15}\times\frac{25}{32}$。
5. 计算 $\frac56\div\frac{10}{9}$，并用乘法检验。

<details><summary>展开参考解答</summary>

1. 分子、分母同除以 14，得 $\frac34$。
2. 通分得 $\frac56=\frac{15}{18}$、$\frac79=\frac{14}{18}$，所以 $\frac56>\frac79$。
3. $\frac34+\frac25=\frac{15}{20}+\frac8{20}=\frac{23}{20}=1\frac3{20}$。
4. 先约分：$\frac8{15}\times\frac{25}{32}=\frac14\times\frac53=\frac5{12}$。
5. $\frac56\div\frac{10}{9}=\frac56\times\frac9{10}=\frac34$。检验：$\frac34\times\frac{10}{9}=\frac56$。

</details>

### 延伸阅读

分数是有理数的具体表示，也是小数、百分数和比例的重要基础。下一步可读[小数、百分数与数轴](/knowledge/arithmetic/decimals-and-percent/)与[比、比例与单位率](/knowledge/arithmetic/ratios-and-proportions/)。
