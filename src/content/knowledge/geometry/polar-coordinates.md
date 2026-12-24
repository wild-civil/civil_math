---
title: 极坐标与参数方程：换一套坐标，换一种描述
description: 从"用距离和角度定位"出发，讲清极坐标的定义、同点多表示、与直角坐标互化，补上参数方程作为第三种描述方式，展开玫瑰线、心形线与螺线，推导圆锥曲线统一方程与面积弧长微元，接上复数、柱球坐标与地球坐标系。
stages: [高中, 本科]
branches: [几何, 代数, 数学分析]
level: 进阶
studyTime: 5–7 小时
prerequisites: [三角函数与单位圆, 向量与坐标, 圆锥曲线, 复数]
next: [柱坐标与球坐标, 复数, 二重积分, 天体轨道]
previousArticle: algebra/complex-numbers
nextArticle: analysis/cylindrical-and-spherical
order: 55
status: ready
references:
  - title: "OpenStax, Precalculus, 8.3 Polar Coordinates"
    url: https://openstax.org/books/precalculus/pages/8-3-polar-coordinates
    note: 极坐标定义、与直角坐标互化、常见极坐标曲线的完整讲义。
  - title: "OpenStax, Precalculus, 8.5 Polar Form of Complex Numbers"
    url: https://openstax.org/books/precalculus/pages/8-5-polar-form-of-complex-numbers
    note: 复数三角形式与极坐标的对应，本文复数接口一节的权威出处。
  - title: "OpenStax, Algebra and Trigonometry 2e, 12.5 Conic Sections in Polar Coordinates"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/12-5-conic-sections-in-polar-coordinates
    note: 圆锥曲线统一极坐标方程与离心率分类，承接本站圆锥曲线篇。
  - title: "Paul's Online Math Notes, Calculus II — Polar Coordinates"
    url: https://tutorial.math.lamar.edu/Classes/CalcII/PolarCoordinates.aspx
    note: 极坐标下的面积与弧长公式推导，给本文微元一节作核对。
recommendedReading:
  - title: "OpenStax, Precalculus, Chapter 8"
    url: https://openstax.org/books/precalculus/pages/chapter-8
    note: 极坐标、复数、参数方程所在章节总目，方便继续定位相邻小节。
  - title: "Mathematics LibreTexts, 8.06 Polar Form of Complex Numbers"
    url: https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/08%3A_Further_Applications_of_Trigonometry/8.06%3A_Polar_Form_of_Complex_Numbers
    note: 想巩固"极坐标 ↔ 复数三角形式"的转换，这篇例题密集。
---
:::definition[极坐标与参数方程]

取极点 $O$ 与极轴，平面上一点用 $(r,\theta)$ 表示：$r$ 是到极点的距离，$\theta$ 是与极轴的夹角，与直角坐标互化为 $x=r\cos\theta,\ y=r\sin\theta$。若把坐标都写成同一参数 $t$ 的函数 $(x(t),y(t))$，就叫**参数方程**。

**术语**：极坐标（polar coordinates）、极点（pole）、极径（radius）、极角（polar angle）、参数方程（parametric equation）。

:::


<!-- 页面底部"参考资料"和"推荐阅读"来自上方 frontmatter 的 references / recommendedReading。 -->

## 引子：两种定位，同一个点

说"学校在操场东边 300 米、北边 400 米"，你用的是直角坐标 $(300,400)$。换一种说法："从这儿沿正东方向转约 $53^\circ$，走 500 米"——你用的是极坐标 $(r,\theta)=(500,53^\circ)$。

同一个位置，两套描述。直角坐标回答"往东多少、往北多少"，极坐标回答"离多远、朝哪边"。**当问题自带一个中心点时**（雷达、旋转机械、天体、以焦点为原点的轨道），后者往往一句话就写出前者一整页的方程。

:::info[先说清课标背景，免得困惑]

极坐标与参数方程在旧课标里是**选修 4-4《坐标系与参数方程》**；2017 版（2020 年修订）新课标把它们从高考主干（必修 + 选择性必修）里删减，只在部分教材的选学节保留。反过来，复数从选修调进了必修。

但本站按**认知层级**组织，不按考纲取舍。这两块是典型的"高中可接触、大学默认你会"的断层知识——正该在这里补上。

:::

:::abstract[本篇要解决的问题]

1. **极坐标怎么定位**：极点、极轴、$(r,\theta)$，以及为什么同一个点有无穷多个坐标。
2. **和直角坐标怎么互化**：$x=r\cos\theta,\ y=r\sin\theta$，以及 $\arctan$ 的象限陷阱。
3. **参数方程放在哪**：它是第三种描述方式（换表示法），不是另一种坐标系；本篇用一节把它和极坐标缝在一起，不单开长文。
4. **能画出什么**：玫瑰线、心形线、螺线，以及圆锥曲线的统一极坐标方程。
5. **微元与积分**：面积元 $\mathrm ds$、$\mathrm dA$ 从哪来，怎样算出封闭曲线的面积。

:::

:::tip[折叠速览]{fold}

1. **这篇解决什么问题**　用"距离 + 角度"定位平面上的点，让旋转对称问题变得简单。
2. **核心定义**　$(r,\theta)$：$r$ 是到极点的距离，$\theta$ 是从极轴量起的角。
3. **关键公式**　$x=r\cos\theta,\ y=r\sin\theta$；$\mathrm dA=r\,\mathrm dr\,\mathrm d\theta$；$r=\frac{l}{1+e\cos\theta}$。
4. **一条小例子**　$r=2\cos\theta$ 是以 $(1,0)$ 为圆心、半径 $1$ 的圆；$r=1+\cos\theta$ 是心形线。
5. **常见误区**　$r<0$ 怎么画、$\theta$ 多值、$\arctan(y/x)$ 的象限错判。
6. **后续连接**　复数三角形式、柱坐标与球坐标、二重积分换元、天体轨道。

:::

## 极坐标的定义

### 用距离和角度定位

在平面上取一个定点 $O$ 叫**极点**（pole），从 $O$ 出发的一条射线叫**极轴**（polar axis，通常取作直角坐标的 $x$ 轴正半轴）。任意一点 $P$ 用一对数 $(r,\theta)$ 描述：

1. $r=\vert OP\vert$ 是 $P$ 到极点的距离，叫**极径**；
2. $\theta$ 是从极轴**逆时针**转到射线 $OP$ 的角，叫**极角**。

极坐标写作 $P(r,\theta)$。角度按惯例用弧度；需要时再换算成度。

<figure><img src="/images/geometry/polar-grid.svg" alt="极坐标网格示意：从极点出发的同心圆表示 r 为常数，从极点出发的射线表示 theta 为常数，点 P 标在 r 等于 2、theta 等于 30 度的位置。" /><figcaption>极坐标网格：同心圆是 $r=$ 常数，放射线是 $\theta=$ 常数。直角坐标的网格是两组平行线，极坐标的网格是圆与射线——这就是"换一套坐标系"的字面意思。</figcaption></figure>

### 同一点的无穷多表示

这是极坐标和直角坐标最不一样的地方：直角坐标下点是唯一的 $(x,y)$，极坐标下同一点有**无穷多**个名字。

1. **角度可以加减整圈**：$(r,\theta)$、$(r,\theta+2\pi)$、$(r,\theta-4\pi)$ 表示同一点。
2. **极径可以取负**：规定 $(-r,\theta)$ 表示"沿 $\theta$ 方向反向走 $\vert r\vert$"，等价于 $(r,\theta+\pi)$。

于是 $(2,\pi/6)$、$(2,13\pi/6)$、$(-2,7\pi/6)$ 是同一个点的三种写法。

:::warning[为什么可以允许 $r<0$]

允许负极径不是故弄玄虚，它让某些曲线方程简洁很多。例如 $r=\cos\theta$ 若只允许 $r\ge0$，只在 $-\pi/2\le\theta\le\pi/2$ 才有图像；允许负值时，$\theta$ 取遍 $[0,2\pi)$ 能一次画出完整的圆。**代价是同一点多 representing，做题时要按需要限制 $\theta$ 的范围。**

:::

## 与直角坐标互化

把极轴对齐 $x$ 轴正半轴、极点对齐原点，则由直角三角形的边角关系：

$$
x=r\cos\theta,\qquad y=r\sin\theta.
$$

反过来：

$$
r=\sqrt{x^2+y^2},\qquad \tan\theta=\frac yx\ (x\ne0).
$$

:::warning[$\arctan(y/x)$ 的象限陷阱]

$\tan\theta=y/x$ 只给出正切值，无法区分第一、三象限（正切同为正）或第二、四象限（同为负）。例如 $(-1,-1)$ 的 $\arctan(1)=\pi/4$ 显然错了，正确是 $5\pi/4$（或 $-3\pi/4$）。

**做法**：先看点 $(x,y)$ 落在哪个象限，再定 $\theta$；这正是编程语言里 `atan2(y, x)` 的逻辑。本站复数篇讲辐角主值时踩过同一个坑，那里用的也是这套判断。

:::

**小例子**：极坐标 $\left(2,\frac\pi3\right)$ 化为直角坐标：
$x=2\cos\frac\pi3=1$，$y=2\sin\frac\pi3=\sqrt3$，即 $(1,\sqrt3)$。
反过来，$(-\sqrt3,1)$ 在第二象限，$r=2$，$\theta=\frac{5\pi}{6}$。

## 三种描述方式对照（参数方程并在这里）

前面一直在讲"换坐标系"。还有一种完全不同的思路：**不改坐标系，改描述方式**。

| 描述方式 | 形式 | 回答的问题 | 例子 |
| --- | --- | --- | --- |
| 直角方程 | $F(x,y)=0$ | 点 $(x,y)$ 满不满足关系 | 单位圆 $x^2+y^2=1$ |
| 极坐标方程 | $r=r(\theta)$ | 距离随方向怎么变 | 单位圆 $r=1$ |
| 参数方程 | $x=f(t),\ y=g(t)$ | 点随参数 $t$ 怎么走 | 单位圆 $x=\cos t,\ y=\sin t$ |

1. **极坐标换的是坐标系**：还是同一个点，用"距离 + 角度"代替"横坐标 + 纵坐标"来定位。
2. **参数方程换的是表示法**：仍用 $(x,y)$ 坐标，但不再直接写 $x$ 与 $y$ 的关系，而是引入第三个变量 $t$（叫**参数**），让 $x,y$ 各自随 $t$ 变化。它特别适合描述**运动轨迹**——$t$ 常直接就是时间。
3. **关键交叉点**：极坐标方程 $r=r(\theta)$ 天然就是一个参数方程，把 $\theta$ 当作参数即可：

$$
x=r(\theta)\cos\theta,\qquad y=r(\theta)\sin\theta.
$$

也就是说，**极坐标方程是参数方程的一个特例**——这个关系把它们缝在一起，就不必各写一篇长文互相重复。

**小例子（同一个圆）**：圆心 $(1,0)$、半径 $1$ 的圆。
- 直角方程：$(x-1)^2+y^2=1$；
- 极坐标方程：$r=2\cos\theta$；
- 参数方程：$x=1+\cos t,\ y=\sin t$。

三种写法描述同一条曲线，但"从哪个角度看最顺"完全不同：极坐标下 $r=2\cos\theta$ 只有一行，直角展开则要配方。

:::info[参数方程的更多内容]

摆线、渐开线、参数方程求导 $\frac{\mathrm dy}{\mathrm dx}=\frac{g'(t)}{f'(t)}$、参数曲线弧长这些内容本站**不单开篇章**——它们本质是导数与积分的应用，等到相应篇章再按需带出。这里只把"第三种描述方式"这个概念立住，并点明它和极坐标的关系。

:::

## 常见极坐标曲线

极坐标方程 $r=f(\theta)$ 的画法：让 $\theta$ 从 $0$ 逐渐增大，算出每个方向上的 $r$，沿着那个方向走 $r$ 那么远，把点连起来。

### 圆与直线

1. **$r=a$**：到极点距离恒为 $a$ 的点，即以极点为圆心、半径 $a$ 的圆。
2. **$\theta=\alpha$**：极角恒为 $\alpha$ 的点，即从极点出发、与极轴成 $\alpha$ 角的射线（若允许 $r<0$ 则成一条直线）。
3. **$r=2a\cos\theta$**：圆心 $(a,0)$、半径 $a$ 的圆。推导：两边乘 $r$ 得 $r^2=2ar\cos\theta$，即 $x^2+y^2=2ax$，配方得 $(x-a)^2+y^2=a^2$。

### 玫瑰线

$$
r=a\cos(k\theta)\quad\text{或}\quad r=a\sin(k\theta)
$$

图像像花瓣。$k$ 是整数时：

1. $k$ 为奇数，有 $k$ 瓣；
2. $k$ 为偶数，有 $2k$ 瓣。

**小例子**：$r=3\cos(2\theta)$ 有四瓣，分别指向四个象限的角平分线附近；$r=3\sin\theta$ 是圆心在 $(0,1.5)$、半径 $1.5$ 的圆——它也是玫瑰线的退化情形。

### 心形线

$$
r=a(1+\cos\theta)
$$

形状像一颗心（尖端在极点）。当 $\theta=0$ 时 $r=2a$ 最远，$\theta=\pi$ 时 $r=0$ 回到极点。

### 阿基米德螺线

$$
r=a\theta
$$

极角每转一圈，极径增加 $2\pi a$——相邻两圈间距恒定。这是最"匀速"的螺线，常见于凸轮、卷尺截面。

<figure><img src="/images/geometry/polar-curves.svg" alt="四种常见极坐标曲线并排：圆、玫瑰线、心形线、阿基米德螺线，各自标注方程。" /><figcaption>四类典型极坐标曲线。它们在直角坐标下方程很长，在极坐标下往往只有一行——这正是"按问题选坐标系"的价值。</figcaption></figure>

## 圆锥曲线的统一极坐标方程

本站《圆锥曲线》篇已经给出焦点—准线定义：到焦点 $F$ 的距离与到准线的距离之比为常数 $e$（离心率）。**把极点放在焦点上**，就能把三类曲线写进一个式子。

设焦点在极点，准线是 $x=d$（在焦点右侧），则点到焦点的距离为 $r$，到准线的距离为 $d-r\cos\theta$。由定义

$$
r=e(d-r\cos\theta)\ \Longrightarrow\ r(1+e\cos\theta)=ed.
$$

记 $l=ed$（**半通径**，即过焦点且垂直于主轴的弦的一半），得到

$$
r=\frac{l}{1+e\cos\theta}.
$$

**这一式分三类**：

| 离心率 | 曲线 | 图像特征 |
| --- | --- | --- |
| $e=0$ | 圆 | $r=l$ 恒定 |
| $0<e<1$ | 椭圆 | 闭合，$r$ 始终为正 |
| $e=1$ | 抛物线 | $r=\frac{l}{1+\cos\theta}$，$\theta=\pi$ 时 $r\to\infty$ |
| $e>1$ | 双曲线 | 一支在焦点附近，另一支对应 $1+e\cos\theta<0$ 时的负 $r$ |

:::info[和圆锥曲线篇的分工]

椭圆、双曲线、抛物线的直角标准方程、$c^2=a^2\pm b^2$ 的推导、焦点与准线的几何意义，都在本站《圆锥曲线》篇主讲。这里只把**同一个定义**翻译成极坐标语言，不重复那套推导；半通径 $l$ 的几何意义也以那篇为准。

:::

**小例子**：地球绕日轨道近似椭圆，$e\approx0.0167$ 很小。用统一方程 $r=\frac{l}{1+e\cos\theta}$ 时，$r$ 随 $\theta$ 只有约 $1.7\%$ 的起伏——这正是"地球轨道接近正圆"的定量说法。开普勒第一定律说轨道是椭圆、太阳在一个焦点，用这个方程写最直接。

## 微元与积分

### 面积元从哪来

极坐标下的一小块"网格"不是矩形，而是由半径 $r$ 与 $r+\mathrm dr$ 的两段圆弧、夹角 $\mathrm d\theta$ 围成的扇形薄片。它的面积近似为

$$
\mathrm dA=r\,\mathrm dr\,\mathrm d\theta.
$$

**为什么多了个 $r$**：弧长是 $r\,\mathrm d\theta$，半径方向的宽度是 $\mathrm dr$，两者相乘得 $r\,\mathrm dr\,\mathrm d\theta$。这个 $r$ 是**雅可比行列式** $\vert J\vert=r$ 的具体样子——换坐标系做积分，面积元必须乘上它，否则会把靠近极点的区域算小、远离极点的算大。

:::tip[绝对值为何写成 vert]

本页所有绝对值/模符号一律用 $\vert\cdots\vert$，不用裸竖线 `|`。因为 Markdown 表格会把 `|` 当成分隔符，一行里出现两个就会把正文拆成畸形表格——本站复数篇踩过这个坑，已统一修正。

:::

### 曲线围成的面积

由曲线 $r=r(\theta)$ 与两条射线 $\theta=\alpha,\ \theta=\beta$ 围成的扇形面积：

$$
A=\frac12\int_\alpha^\beta r(\theta)^2\,\mathrm d\theta.
$$

**推导思路**：把扇形切成很多细扇形，第 $i$ 个面积约 $\frac12 r_i^2\,\mathrm d\theta$，累加取极限即可。系数 $\frac12$ 正是扇形面积公式 $\frac12r^2\theta$ 留下的。

**小例子**：圆 $r=2a\cos\theta$ 的面积。它只在 $-\frac\pi2\le\theta\le\frac\pi2$ 有正 $r$，于是

$$
A=\frac12\int_{-\pi/2}^{\pi/2}(2a\cos\theta)^2\,\mathrm d\theta
=2a^2\int_{-\pi/2}^{\pi/2}\cos^2\theta\,\mathrm d\theta=2a^2\cdot\frac\pi2=\pi a^2.
$$

与圆面积公式一致——这是很好的自检。

### 弧长

若 $r=r(\theta)$，则极坐标曲线的弧长微元为

$$
\mathrm ds=\sqrt{r^2+\left(\frac{\mathrm dr}{\mathrm d\theta}\right)^2}\,\mathrm d\theta.
$$

它来自把 $x=r\cos\theta,\ y=r\sin\theta$ 代入直角坐标弧长公式 $\mathrm ds=\sqrt{(\mathrm dx)^2+(\mathrm dy)^2}$ 后化简——**极坐标弧长不是 $\sqrt{r^2+(r')^2}$ 凭空猜的，是直角坐标公式换元的结果**。

## 常见误区

1. **同一点写成一个固定坐标**：极坐标下同一点有无穷多名字，$r<0$、$\theta$ 加减 $2\pi$ 都要会处理。
2. **$\theta$ 只用 $\arctan(y/x)$**：象限错判；要用 `atan2` 的思路。
3. **面积元漏掉 $r$**：写成 $\mathrm dr\,\mathrm d\theta$ 会系统性算错，必须乘雅可比 $r$。
4. **面积公式漏 $\frac12$**：$A=\frac12\int r^2\,\mathrm d\theta$，系数来自扇形面积。
5. **积分上下限不看 $r$ 的有效范围**：如 $r=2a\cos\theta$ 只在 $-\frac\pi2\le\theta\le\frac\pi2$ 有正 $r$，直接积 $[0,2\pi)$ 会重复计算。
6. **把 $\theta$ 当直角坐标的 $x$ 用**：极坐标下"横向"不是 $\theta$，$\theta$ 是角度，量纲和长度不同。
7. **以为 $r<0$ 没有意义**：它表示反向走，是合法的约定；只是带来多表示。

## 知识脉络

1. **换坐标系**：直角 $(x,y)$ → 极坐标 $(r,\theta)$，核心是"按问题的对称性选坐标"。
2. **换表示法**：参数方程 $x=f(t),y=g(t)$ 不是坐标系，而是描述轨迹的方式；极坐标方程 $r=r(\theta)$ 天然是它的特例。
3. **统一方程**：圆锥曲线的焦点—准线定义，在极坐标下浓缩成 $r=\frac{l}{1+e\cos\theta}$ 一行。
4. **微元视角**：$\mathrm dA=r\,\mathrm dr\,\mathrm d\theta$ 里的 $r$ 是雅可比行列式，为柱/球坐标的体积元 $\mathrm dV$ 埋下伏笔。
5. **三条下游线**：复数（$re^{\mathrm i\theta}$）、柱/球坐标（升维）、地球坐标系（把球换成椭球）。

## 练习

**题 1**　把直角坐标 $(-1,\sqrt3)$ 化为极坐标（取 $r>0$，$0\le\theta<2\pi$）。

<details><summary>查看答案</summary>

$r=\sqrt{(-1)^2+(\sqrt3)^2}=2$。点在第二象限，$\tan\theta=-\sqrt3$，故 $\theta=\frac{2\pi}{3}$。

极坐标为 $\left(2,\frac{2\pi}{3}\right)$。

</details>

**题 2**　把 $r=4\sin\theta$ 化为直角方程，指出它是什么曲线。

<details><summary>查看答案</summary>

两边乘 $r$：$r^2=4r\sin\theta$，即 $x^2+y^2=4y$，配方得 $x^2+(y-2)^2=4$。

是以 $(0,2)$ 为圆心、半径 $2$ 的圆。

</details>

**题 3**　求心形线 $r=1+\cos\theta$ 围成的面积。

<details><summary>查看答案</summary>

$A=\frac12\int_0^{2\pi}(1+\cos\theta)^2\,\mathrm d\theta
=\frac12\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)\,\mathrm d\theta$。

其中 $\int_0^{2\pi}1\,\mathrm d\theta=2\pi$，$\int_0^{2\pi}\cos\theta\,\mathrm d\theta=0$，$\int_0^{2\pi}\cos^2\theta\,\mathrm d\theta=\pi$。

故 $A=\frac12(2\pi+0+\pi)=\frac{3\pi}{2}$。

</details>

**题 4**　某圆锥曲线的极坐标方程为 $r=\frac{4}{1+0.5\cos\theta}$，判断类型并求半通径。

<details><summary>查看答案</summary>

与 $r=\frac{l}{1+e\cos\theta}$ 对照：$e=0.5$，$l=4$。

因 $0<e<1$，是椭圆。半通径为 $4$。

</details>

**题 5**　同一条曲线 $r=2\cos\theta$，分别写出它的直角方程与参数方程（以 $\theta$ 为参数）。

<details><summary>查看答案</summary>

直角方程：两边乘 $r$ 得 $x^2+y^2=2x$，即 $(x-1)^2+y^2=1$。

参数方程：$x=r\cos\theta=2\cos^2\theta$，$y=r\sin\theta=2\cos\theta\sin\theta=\sin2\theta$。可见极坐标方程本身就是一个以 $\theta$ 为参数的参数方程。

</details>

## 向前连接

1. **复数（2D）**：复数的模与辐角就是极径与极角，$z=r(\cos\theta+\mathrm i\sin\theta)=re^{\mathrm i\theta}$ 与极坐标是同一几何的两套语言。本站《复数》篇主讲，这里只借坐标互化。
2. **柱坐标与球坐标（3D）**：给 $(r,\theta)$ 加一根 $z$ 得柱坐标；升到 $(r,\theta,\varphi)$ 得球坐标。它们把 $\mathrm dA=r\,\mathrm dr\,\mathrm d\theta$ 推广成 $\mathrm dV$，同一套雅可比思路——完整推导见[柱坐标与球坐标](/knowledge/analysis/cylindrical-and-spherical/)。
3. **地球坐标系**：现实的"经纬高"不是球坐标而是椭球坐标——把球换成椭球之后的一连串后果，最终连到 ECEF / ECI / ENU / NED。
4. **二重积分**：极坐标换元是计算 $\iint\mathrm e^{-x^2-y^2}\,\mathrm dx\,\mathrm dy$（正态归一性）的关键，本站概率篇那句"超出高中范围"的批注，入口就在这里。
5. **天体轨道**：$r=\frac{l}{1+e\cos\theta}$ 是开普勒第一定律的解析形式，也是二体问题的解。
