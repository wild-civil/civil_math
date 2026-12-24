---
title: 锐角三角函数与解直角三角形
description: 用相似三角形说明锐角的正弦、余弦、正切只由角决定，掌握特殊角的值与解直角三角形的实际测量方法。
stages: [初中, 高中]
branches: [几何]
level: 基础
studyTime: 2–3 小时
prerequisites: [相似三角形, 勾股定理, 实数与二次根式]
next: [三角函数与单位圆, 图形与坐标, 二次函数]
order: 61
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 第四学段要求认识锐角三角函数（sin、cos、tan），知道特殊角的值，能用它们解直角三角形与解决简单实际问题。
  - title: OpenStax, Prealgebra 2e, 9.3 Use Properties of Angles, Triangles, and the Pythagorean Theorem
    url: https://openstax.org/books/prealgebra-2e/pages/9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem
    note: 直角三角形中的边角关系与测量的应用示例。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 7.2 Right Triangle Trigonometry
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-right-triangle-trigonometry
    note: 六个三角比的定义、特殊角与「已知一边一角求其余边」的系统练习。
---

:::definition[锐角三角函数与解直角三角形]

在直角三角形中，设锐角为 $A$，它的**对边**、**邻边**与**斜边**分别为 $a,b,c$，则定义 $\sin A=\dfrac{a}{c}$、$\cos A=\dfrac{b}{c}$、$\tan A=\dfrac{a}{b}$，分别叫角 $A$ 的**正弦**、**余弦**、**正切**。由相似三角形可知，这三个比值只由角 $A$ 的大小决定，与三角形大小无关。已知直角三角形的若干元素求其余元素，叫**解直角三角形**。

**术语**：正弦（sine）、余弦（cosine）、正切（tangent）、对边（opposite）、邻边（adjacent）、斜边（hypotenuse）、仰角（angle of elevation）、俯角（angle of depression）。

:::

## 为什么「只由角决定」：相似的功劳

取两个大小不同、但都有一个锐角为 $A$ 的直角三角形。它们的直角相等、$A$ 相等，由 AA 判定两三角形相似，于是对应边成同一比例。也就是说，$\dfrac{\text{对边}}{\text{斜边}}$ 在两个三角形里是同一个数。

这一步是整个主题的支点：**比值把「大小」约掉了，只留下「形状」**。所以 $\sin A$ 确实是一个函数——给定角 $A$，就唯一确定一个比值，与画多大的三角形无关。[相似三角形](/knowledge/geometry/similar-triangles/)里那句「角管形状、长度管大小」，在这里变成了可查表、可计算的具体数值。

也正因为如此，人们可以把常用角的三个比值预先算好列成表。历史上这类「弦表」出现得很早，最初用于天文观测与测地；有了它，量角就能代替量边。

## 三个比值和它们的关系

设锐角 $A$ 的对边 $a$、邻边 $b$、斜边 $c$：

- $\sin A=\dfrac{a}{c}$：对边占斜边的比例，取值在 0 与 1 之间。
- $\cos A=\dfrac{b}{c}$：邻边占斜边的比例，也在 0 与 1 之间。
- $\tan A=\dfrac{a}{b}$：对边相对邻边的「陡峭程度」，可以大于 1。

由定义立刻得到两个常用关系：$\tan A=\dfrac{\sin A}{\cos A}$（把两个比值相除，$c$ 约掉），以及 $\sin^2A+\cos^2A=1$（分子 $a^2+b^2$ 由[勾股定理](/knowledge/geometry/pythagorean-theorem/)等于 $c^2$）。后者不是新公式，就是勾股定理除以 $c^2$ 后的样子。

还有一条互补关系：两个锐角之和为 $90^\circ$，角 $A$ 的对边正是另一个角的邻边，所以 $\sin A=\cos(90^\circ-A)$。「余弦」这个名字里的「余」，指的就是余角。

特殊角的值可以直接从两个标准三角形读出：把等腰直角三角形的直角边取 1，则斜边 $\sqrt2$，得 $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}{2}$、$\tan45^\circ=1$；把 $30^\circ$-$60^\circ$-$90^\circ$ 三角形（边长比 $1:\sqrt3:2$）按比例摆好，得 $\sin30^\circ=\dfrac12$、$\cos30^\circ=\dfrac{\sqrt3}{2}$、$\tan30^\circ=\dfrac{\sqrt3}{3}$，$60^\circ$ 的正弦余弦正好互换。这些值建议从图形推，而不是死记。

## 小案例：不爬上去，怎么量出树高

站在离树 20 米处，测得树顶的仰角为 $30^\circ$，眼睛离地 1.6 米，求树高。

把眼睛到树顶的视线、水平线、竖直的树构成直角三角形：水平邻边 20 米，角 $30^\circ$，对边（树顶高出眼睛的部分）记为 $h$。因为 $\tan30^\circ=\dfrac{h}{20}$，所以 $h=20\times\dfrac{\sqrt3}{3}\approx11.5$ 米，树高约 $11.5+1.6=13.1$ 米。

选 $\tan$ 而不是 $\sin$，是因为已知的是邻边、求的是对边，$\tan$ 恰好把这两条边直接连起来，不必先算斜边。这就是解直角三角形的一般策略：**先看已知什么、求什么，再挑含这两条边的那个比值**。

最后仍要把结论放回实际：地面是否水平、测角仪是否有误差、树是否竖直，都会影响结果。用 $\tan$ 时角度误差在小角度处影响较小、接近 $90^\circ$ 时被急剧放大，所以测量点不宜离目标太近。数学给出的是一个模型值，不是绝对精确的实测值。

![用一段可测的基线和一个仰角，算出不可到达的高度。](/images/geometry/solving-triangles-measurement.svg)

## 解直角三角形：已知什么，就能求什么

直角三角形共 3 条边、2 个锐角（直角已知）。除直角外，只要再知道**两个元素且至少有一条边**，其余都能求出来：

- 已知两边：用勾股定理求第三边，再用某个比值反查角。
- 已知一边一锐角：用含这两个量的比值求另一边，再用另一比值或勾股定理求第三边，角由 $90^\circ$ 减出。

例如斜边 10、一个锐角 $35^\circ$，对边是 $10\sin35^\circ$，邻边是 $10\cos35^\circ$，另一个角 $55^\circ$。这里的「反查」在初中阶段靠查表或计算器，往后学 [三角函数与单位圆](/knowledge/geometry/trigonometric-functions/)时，会把角从「锐角」推广到任意角，并给出 $\sin,\cos$ 的图像与反函数。

:::warning[对边、邻边是相对于角说的]

同一个直角三角形里，角 $A$ 的对边就是角 $B$ 的邻边。写 $\sin A=\dfrac{b}{c}$ 之前，先确认 $b$ 是 $A$ 的哪条边。另外 $\tan A$ 是比值，不是角；$\sin A+\cos A$ 一般不等于 1（相等的是**平方和**）。斜边必须是直角所对的最长边，别把俯角、仰角画到直角边上。

:::

:::tip[不用三角函数，古人怎么算出这些比值？]{fold}

托勒密在公元二世纪编过一张弦表：在圆里给定圆心角，算出对应弦长与半径之比，本质上就是正弦值的两倍。做法是先用已知的特殊角（$60^\circ$、$36^\circ$ 等）与几何定理作起点，再用「和角、差角、半角」的公式一步步推出更小的角，最后用不等式把值夹在很窄的区间里。

换句话说，三角函数表不是靠一味量角器量出来的，而是从少数能**严格算出**的值出发，靠代数关系推出来的。这也是为什么后来数学家更愿意把 $\sin$ 定义成幂级数或微分方程的解：一旦定义变成可计算的对象，表就不再需要人工测量。

**想一想**：如果只能严格算出 $30^\circ$、$45^\circ$、$60^\circ$ 的正弦，怎样推出 $15^\circ$ 的值？这一步用到了勾股定理还是相似？

:::

## 练习

1. 在直角三角形中，斜边 13、某锐角的对边 5，求这个角的 $\sin$、$\cos$、$\tan$。
2. 已知 $\sin A=\dfrac35$ 且 $A$ 为锐角，求 $\cos A$ 与 $\tan A$。
3. 坡面的铅直高度 6 米、水平长度 8 米，求坡角（用 $\tan$ 表示），并说明它接近哪个特殊角。
4. 从离楼 30 米处测得楼顶仰角 $45^\circ$，眼睛高 1.5 米，求楼高。

<details><summary>展开参考解答</summary>

1. 邻边 $=\sqrt{13^2-5^2}=12$。故 $\sin A=\dfrac5{13}$，$\cos A=\dfrac{12}{13}$，$\tan A=\dfrac5{12}$。
2. 由 $\sin^2A+\cos^2A=1$ 得 $\cos A=\sqrt{1-\frac9{25}}=\dfrac45$（锐角取正），$\tan A=\dfrac{3/5}{4/5}=\dfrac34$。
3. $\tan\theta=\dfrac68=\dfrac34=0.75$，而 $\tan30^\circ\approx0.577$、$\tan45^\circ=1$，故 $\theta$ 在 $30^\circ$ 与 $45^\circ$ 之间（约 $37^\circ$）。
4. 楼顶高出眼睛的部分 $=30\tan45^\circ=30$ 米，楼高约 $30+1.5=31.5$ 米。

</details>

### 延伸阅读

锐角三角函数是 [相似三角形](/knowledge/geometry/similar-triangles/)与 [勾股定理](/knowledge/geometry/pythagorean-theorem/)的合流：前者保证比值只由角决定，后者给出 $\sin^2+\cos^2=1$。把角推广到任意角、把比值画成曲线，就进入 [三角函数与单位圆](/knowledge/geometry/trigonometric-functions/)；若要处理非直角三角形，则继续到余弦定理与正弦定理。
