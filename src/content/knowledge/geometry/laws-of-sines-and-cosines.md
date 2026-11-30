---
title: 正弦定理与余弦定理
description: 用作高线把余弦定理化为两次勾股，用面积与外接圆推出正弦定理，并讲清 SSA 二义性这一最容易漏解的地方。
stages: [高中, 本科]
branches: [几何, 三角]
level: 基础
studyTime: 3 小时
prerequisites: [三角函数与单位圆, 三角函数的图像与性质, 勾股定理, 三角形面积]
next: [解三角形的应用, 反三角函数, 向量点积, 内积空间]
previousArticle: functions/trigonometric-graphs
nextArticle: geometry/solving-triangles
order: 33
status: ready
references:
  - title: "OpenStax, Algebra and Trigonometry 2e, 5.2 Unit Circle: Sine and Cosine Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-2-unit-circle-sine-and-cosine-functions
    note: 任意角的正弦、余弦定义，是两条定理的记号基础。
  - title: OpenStax, Algebra and Trigonometry 2e
    url: https://openstax.org/books/algebra-and-trigonometry-2e
    note: 全书目录，可继续查阅非直角三角形与解三角形章节。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 5.3 The Other Trigonometric Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-3-the-other-trigonometric-functions
    note: 复习正切定义，便于理解由三边求角时的取舍。
---

## 先约定记号

在三角形 $ABC$ 中，角 $A,B,C$ 所对的边分别记作 $a,b,c$。**大写角对小写边**这条约定必须守住，否则下面所有公式都会错位。

直角三角形只是特殊情况。对一般三角形，有两条定理把边和角联系起来：**余弦定理**处理"两边及夹角"，**正弦定理**处理"两角及一边"。

## 余弦定理：把勾股定理推广到任意角

从顶点 $B$ 向边 $AC$ 作高，垂足为 $D$。设 $AC=b$，$AB=c$，则

$$AD=c\cos A,\qquad BD=c\sin A,\qquad DC=b-c\cos A$$

<figure><img src="/images/geometry/law-of-cosines.svg" alt="三角形 ABC 中从 B 向 AC 作高，垂足 D，把余弦定理拆成两次勾股。"/><figcaption>同一条高把原三角形拆成两个直角三角形，两次勾股相加即得余弦定理。</figcaption></figure>

在直角三角形 $BDC$ 中用勾股定理：

$$a^2=BD^2+DC^2=c^2\sin^2 A+(b-c\cos A)^2$$

展开并用 $\sin^2A+\cos^2A=1$：

$$\boxed{a^2=b^2+c^2-2bc\cos A}$$

轮换字母，另外两式是 $b^2=c^2+a^2-2ca\cos B$、$c^2=a^2+b^2-2ab\cos C$。

当 $A=90^\circ$ 时 $\cos A=0$，公式退化为 $a^2=b^2+c^2$——这就是勾股定理，所以余弦定理确实是它的推广。

把公式反解，就得到**由三边求角**的形式：

$$\cos A=\frac{b^2+c^2-a^2}{2bc}$$

> **定义批注：** 若 $A$ 是钝角，垂足 $D$ 落在 $AC$ 的延长线上，此时 $\cos A<0$，而 $DC=b-c\cos A>b$，代数推导完全不变。这正是余弦定理优于"分锐角钝角讨论"的地方：一个公式覆盖所有情形。还可顺带判断形状：$a^2>b^2+c^2$ 则 $A$ 为钝角，$a^2=b^2+c^2$ 为直角，$a^2<b^2+c^2$ 为锐角。

## 正弦定理：外接圆里的弦长

三角形面积可以用两边及其夹角表示。同一个面积有三种写法：

$$S=\frac12bc\sin A=\frac12ca\sin B=\frac12ab\sin C$$

两两相等，约去公共因子，得到

$$\boxed{\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}}$$

这个公共比值是什么？把三角形放进它的外接圆（半径 $R$）。边 $a$ 是圆的一条弦，所对圆周角是 $A$，因此圆心角 $\angle BOC=2A$。从圆心向弦作垂线，平分弦也平分圆心角，于是

$$\frac a2=R\sin A\quad\Longrightarrow\quad \frac a{\sin A}=2R$$

<figure><img src="/images/geometry/law-of-sines.svg" alt="三角形 ABC 内接于半径 R 的圆，边 a 所对圆心角为 2A，作垂线得到 a 等于 2R 乘以 sin A。"/><figcaption>弦长的一半等于半径乘圆心角一半的正弦，因此公共比值就是外接圆直径。</figcaption></figure>

所以完整写法是

$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R$$

> **定义批注：** 面积公式 $S=\frac12bc\sin A$ 对钝角三角形成立，因为此时高在边外，但 $\sin(\pi-A)=\sin A$ 把符号补了回来。另外，大边对大角：$a>b\iff A>B$，这条性质在检验解是否合理时非常有用。

## 已知条件该选哪条定理

| 已知条件 | 首选 | 说明 |
| --- | --- | --- |
| 两边及夹角（SAS） | 余弦定理求第三边 | 再用正弦定理或余弦定理求角 |
| 三边（SSS） | 余弦定理求角 | 用 $\cos A=(b^2+c^2-a^2)/2bc$，避免二义性 |
| 两角及一边（ASA/AAS） | 正弦定理 | 第三角由内角和 $\pi$ 得到，解唯一 |
| 两边及其中一边的对角（SSA） | 正弦定理，但要检验 | 可能无解、一解或两解 |

## SSA 二义性：最容易漏解的地方

已知 $a,b,A$（$a$ 是 $A$ 的对边），由正弦定理

$$\sin B=\frac{b\sin A}{a}$$

但 $\arcsin$ 只给出一个锐角。若 $B_1=\arcsin\left(\frac{b\sin A}{a}\right)$，那么 $B_2=\pi-B_1$ 也满足同样的正弦值。两者是否都合法，取决于**内角和是否小于 $\pi$**以及**大边对大角**。

用 $h=b\sin A$（点 $C$ 到直线 $AB$ 的距离）可以一眼判断（$A$ 为锐角时）：

- $a<h$：圆与射线够不着，**无解**；
- $a=h$：恰好相切，**一解**（直角三角形）；
- $h<a<b$：两个交点，**两解**；
- $a\ge b$：只有一个交点落在有效射线上，**一解**。

若 $A$ 是直角或钝角，则必须 $a>b$ 才有解，且只有一解。

> **定义批注：** 本质上是"已知正弦值不能唯一确定角"——正弦函数在 $(0,\pi)$ 上不是一一对应。后面学的**反三角函数**会把这件事说清楚：只有把定义域限制在单调区间上，反函数才存在。

## 两个小案例

**（1）SAS**：$b=5,\ c=7,\ A=60^\circ$，求 $a$ 与 $B$。

$$a^2=25+49-2\cdot5\cdot7\cdot\cos60^\circ=39,\qquad a=\sqrt{39}\approx6.24$$

$$\sin B=\frac{5\sin60^\circ}{\sqrt{39}}\approx0.693$$

由于 $b<a$，应有 $B<A=60^\circ$，取 $B\approx43.9^\circ$（不能取补角 $136.1^\circ$，否则内角和超 $\pi$）。

**（2）SSA**：$A=30^\circ,\ b=10,\ a=6$。先算 $h=b\sin A=5$。因为 $5<6<10$，属于"两解"情形：

$$\sin B=\frac{10\sin30^\circ}{6}=\frac56\ \Longrightarrow\ B_1\approx56.4^\circ,\quad B_2\approx123.6^\circ$$

检查 $A+B$：$30^\circ+56.4^\circ=86.4^\circ<180^\circ$，$30^\circ+123.6^\circ=153.6^\circ<180^\circ$，两个都合法，对应两个不同的三角形。

## 常见误区

- 正弦定理求角时直接取 $\arcsin$，漏掉补角解；反之也不该无脑保留两解，要用内角和与大边对大角筛掉。
- 余弦定理写错符号：是 $-2bc\cos A$，不是 $+2bc\cos A$。
- 三边求角时先用正弦定理：可能因为二义性选错角，用余弦定理的 $\cos A$ 直接定角最稳。
- 忘记"大写角对小写边"，把 $a$ 和 $A$ 配错。

## 向前连接

两条定理把"测量得到的角"和"能算出的边"接起来，下一篇文章用它们做真实场景建模。理论上，余弦定理还能写成向量内积的形式 $|\vec{BC}|^2=|\vec{AC}-\vec{AB}|^2$，这正是线性代数里内积与范数的起点；正弦定理里的 $\arcsin$ 则引出反三角函数。
