---
title: 复数：从二次方程的"没解"到平面上的旋转
description: 从负数开方的困境出发，建立复数与复平面，讲清代数形式、几何意义、模与辐角、三角形式与指数形式，推导棣莫弗公式与 n 次根，回收欧拉公式、常系数 ODE 复根与代数基本定理三处伏笔，接上极坐标与旋转。
stages: [高中, 本科]
branches: [代数, 几何]
level: 进阶
studyTime: 5–7 小时
prerequisites: [二次方程, 三角函数与单位圆, 指数与对数函数, 向量与坐标]
next: [极坐标, 常微分方程与数值方法, 多项式与零点, 复分析]
previousArticle: functions/exponential-and-logarithmic
nextArticle: geometry/polar-coordinates
order: 37
status: ready
references:
  - title: "OpenStax, Precalculus, 8.3 Polar Coordinates"
    url: https://openstax.org/books/precalculus/pages/8-3-polar-coordinates
    note: 极坐标的定义、与直角坐标互化，是复数三角形式的坐标基础。
  - title: "OpenStax, Precalculus, 8.5 Polar Form of Complex Numbers"
    url: https://openstax.org/books/precalculus/pages/8-5-polar-form-of-complex-numbers
    note: 复平面、模与辐角、三角形式、乘除与棣莫弗公式的完整讲义。
  - title: "OpenStax, Precalculus, Chapter 8"
    url: https://openstax.org/books/precalculus/pages/chapter-8
    note: 极坐标与复数所在章节总目，用于定位相邻小节。
  - title: "Mathematics LibreTexts, 8.06 Polar Form of Complex Numbers"
    url: https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/08%3A_Further_Applications_of_Trigonometry/8.06%3A_Polar_Form_of_Complex_Numbers
    note: 与 OpenStax 对应的镜像版，含例题与练习答案，便于核对换算。
  - title: "Paul's Online Math Notes, Algebra — Complex Numbers"
    url: https://tutorial.math.lamar.edu/classes/alg/complexnumbers.aspx
    note: 复数运算、极坐标形式与指数形式的另一种讲法，例题密集。
recommendedReading:
  - title: "Mathematics LibreTexts, 8.06 Polar Form of Complex Numbers"
    url: https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/08%3A_Further_Applications_of_Trigonometry/8.06%3A_Polar_Form_of_Complex_Numbers
    note: 若对三角形式的换算还不稳，这篇带完整例题与答案，可与本文对照。
  - title: "Paul's Online Math Notes, Algebra — Complex Numbers"
    url: https://tutorial.math.lamar.edu/classes/alg/complexnumbers.aspx
    note: 复数运算与指数形式的另一种讲法，例题密集，适合做完本文练习后巩固。
---

:::tip[交互工具]

先用[复数单点沙盘](/tools/complex-plane-sandbox/)拖动一个点，看清实部、虚部、模 $r$ 与辐角 $\theta$，以及 $z^2$、$1/z$ 怎样改变模和角；看懂一个点，再打开[复平面变换动画（进阶）](/tools/complex-transform/)观察网格与单位圆在 $z^2$、$\exp(z)$、$1/z$ 等映射下如何变形。

:::

## 引子：一个"没解"的方程，两百年的别扭

$x^2+1=0$ 在实数里无解——初中就知道。但数学家别扭了两百多年：一个 $n$ 次方程按理该有 $n$ 个根，怎么 $x^2+1$ 一个都没有？

出路不是继续在实数轴上找，而是**把数轴加宽成平面**。规定一个数 $\mathrm i$ 满足

$$
\mathrm i^2=-1,
$$

再把它和实数拼成 $a+b\mathrm i$。这样一来，$x^2+1=0$ 的两个解就是 $x=\pm\mathrm i$。

:::abstract[本篇要解决的问题]

1. **复数到底是什么**：不是玄学，是"二维的数"，有加法与乘法两套几何意义。
2. **为什么它能接极坐标**：模 $=r$，辐角 $=\theta$，$z=r(\cos\theta+\mathrm i\sin\theta)$ 与极坐标是同一几何的两套语言。
3. **欧拉公式在这里做什么**：$e^{\mathrm i\theta}=\cos\theta+\mathrm i\sin\theta$ 把指数、三角、复数合并，由此得到棣莫弗公式与 $n$ 次根。
4. **它接上了本站哪三处伏笔**：指数对数篇的欧拉公式、ODE 篇的复根化实解、多项式篇的代数基本定理。

:::

:::tip[本文速览]{fold}

1. **这篇解决什么问题**　把数系从实数扩到复数，让 $x^2+1=0$ 有解，并给出一套"旋转缩放"的几何语言。
2. **核心定义**　$z=a+b\mathrm i$，其中 $\mathrm i^2=-1$；$a$ 是实部，$b$ 是虚部。  
3. **关键公式**　$\vert z\vert=\sqrt{a^2+b^2}$；$z=r(\cos\theta+\mathrm i\sin\theta)=r e^{\mathrm i\theta}$；$z_1z_2=r_1r_2\,e^{\mathrm i(\theta_1+\theta_2)}$。
4. **一条小例子**　$1+\mathrm i=\sqrt2\,e^{\mathrm i\pi/4}$；平方得 $2e^{\mathrm i\pi/2}=2\mathrm i$，模从 $\sqrt2$ 变 $2$、角从 $45^\circ$ 变 $90^\circ$。
5. **常见误区**　把 $\mathrm i$ 当成"不存在的数"；以为 $\sqrt{-1}\sqrt{-1}=\sqrt{1}$；把辐角主值 $\operatorname{Arg}z$ 与多值 $\arg z$ 混用。
6. **后续连接**　极坐标（2D）→ 柱/球坐标（3D）→ 地球坐标系；ODE 的复根化实解；代数基本定理。

:::

## 先把"数"这件事说清楚

### 定义与记法

:::definition[复数]

形如

$$
z=a+b\mathrm i\qquad(a,b\in\mathbb R,\ \mathrm i^2=-1)
$$

的数叫**复数**（complex number）。$a$ 叫**实部**（$\operatorname{Re}z$），$b$ 叫**虚部**（$\operatorname{Im}z$）。$b=0$ 时就是实数，$a=0$ 且 $b\ne0$ 时叫**纯虚数**。

:::

这里"虚"字只是历史遗留的称呼，不代表"不存在"。$\mathrm i$ 的存在性和 $-1$ 的存在性是同一种：都是一个我们约定其运算规则的数学对象，只要规则自洽、能解释现实问题，它就是合法的。

:::warning[一个必须避开的坑]

复数范围内**不能**随意套用 $\sqrt a\sqrt b=\sqrt{ab}$。反例：

$$
\sqrt{-1}\sqrt{-1}=\mathrm i\cdot\mathrm i=-1,\qquad \sqrt{(-1)(-1)}=\sqrt1=1.
$$

等式成立需要附加条件（如 $a,b\ge0$），跨过实数范围就要重新检查。

:::

### 四则运算：把 $\mathrm i$ 当未知数，最后用 $\mathrm i^2=-1$ 化简

1. **加减**：实部与实部合并，虚部与虚部合并：  
   $(a+b\mathrm i)+(c+d\mathrm i)=(a+c)+(b+d)\mathrm i.$
2. **乘法**：像多项式一样展开，再把 $\mathrm i^2$ 换成 $-1$：  
   $(a+b\mathrm i)(c+d\mathrm i)=(ac-bd)+(ad+bc)\mathrm i.$
3. **除法**：分母乘它的**共轭** $\bar z=a-b\mathrm i$，把分母变成实数 $a^2+b^2$：  
   $\frac{a+b\mathrm i}{c+d\mathrm i}=\frac{(a+b\mathrm i)(c-d\mathrm i)}{c^2+d^2}.$

**小例子**：$\dfrac{1+\mathrm i}{1-\mathrm i}=\dfrac{(1+\mathrm i)^2}{1^2+1^2}=\dfrac{2\mathrm i}{2}=\mathrm i$。

:::tip[共轭的三个用途]

1. **做除法**：$z\bar z=a^2+b^2$ 是实数，用来有理化分母。
2. **认实系数方程的复根**：若 $a,b,c\in\mathbb R$ 且 $z$ 是 $az^2+bz+c=0$ 的根，则 $\bar z$ 也是根——这就是实系数二次方程复根成对出现的理由。  
3. **连接向量与模**：$\vert z\vert^2=z\bar z$，把"长度"和"代数运算"缝在一起。

:::

## 复平面：把复数画出来

### 几何表示

既然一个复数由两个实数 $(a,b)$ 决定，就可以用平面上的点来表示它：横轴是**实轴**，纵轴是**虚轴**，点 $(a,b)$ 对应 $z=a+b\mathrm i$。这个平面叫**复平面**（Argand plane）。


<figure><img src="/images/algebra/complex-plane.svg" alt="复平面示意图：横轴为实轴、纵轴为虚轴，点 z 等于 3 加 2i 标在图上，从原点到该点的向量长度为模，与正实轴的夹角为辐角。" /><figcaption>复数 $z=3+2\mathrm i$ 在复平面上就是点 $(3,2)$，也是从原点出发的向量。横线是实轴，竖线是虚轴；$\vert z\vert$ 是向量长度，$\theta$ 是与正实轴的夹角。</figcaption></figure>

这个视角一出来，加法和乘法立刻有了不同的几何意义：

1. **加法 = 向量平移**（平行四边形法则）。$(2+1\mathrm i)+(-1+3\mathrm i)=1+4\mathrm i$，与向量的分量相加一模一样——这就是高中「向量与坐标」篇那套规则。
2. **乘法 = 旋转 + 缩放**。这需要模与辐角才能看清，下一节讲。

### 模与辐角

:::definition[模与辐角]

对 $z=a+b\mathrm i\ne0$：


1. **模**（modulus）$\vert z\vert=\sqrt{a^2+b^2}$，即原点到 $z$ 的距离。
2. **辐角**（argument）$\theta$ 是从正实轴到向量 $Oz$ 的转角，满足  
   $a=\vert z\vert\cos\theta,\qquad b=\vert z\vert\sin\theta.$  
   辐角有无穷多个，相差 $2\pi$ 的整数倍；取 $(-\pi,\pi]$ 内的那个叫**辐角主值** $\operatorname{Arg}z$。

:::

:::warning[$\arctan(b/a)$ 不够用]

直接用 $\theta=\arctan(b/a)$ 会在第二、三象限错掉 $\pi$。正确做法是按点 $(a,b)$ 所在象限判断，也就是编程语言里 `atan2(b, a)` 的逻辑。例：$-1+\mathrm i$ 在第二象限，$\operatorname{Arg}=\frac{3\pi}{4}$，而 $\arctan(-1)=-\frac\pi4$ 差了 $\pi$。

:::

**小例子**：$z=1+\mathrm i$。$\vert z\vert=\sqrt{1^2+1^2}=\sqrt2$，点在第一象限且 $\tan\theta=1$，故 $\operatorname{Arg}z=\frac\pi4$。

## 三角形式：乘法终于变成"转角 + 拉伸"

### 从极坐标借来两个量

把 $a=\vert z\vert\cos\theta,\ b=\vert z\vert\sin\theta$ 代回 $z=a+b\mathrm i$：

$$
z=r(\cos\theta+\mathrm i\sin\theta),\qquad r=\vert z\vert,\ \theta=\arg z.
$$

这叫复数的**三角形式**（trigonometric form），也写作 $r\operatorname{cis}\theta$。

:::info[这就是极坐标]

对照极坐标篇的坐标互化 $x=r\cos\theta,\ y=r\sin\theta$：**复数的实部就是 $x$，虚部就是 $y$**。所以复平面上的 $(r,\theta)$ 和极坐标是同一套坐标，只是把纵轴叫"虚轴"而非 "$y$ 轴"。

本节的完整坐标系定义放在未来的《极坐标》篇主讲，这里只借它的两个量，不重复推导坐标互化。

:::

### 乘除法的几何意义

设 $z_1=r_1(\cos\theta_1+\mathrm i\sin\theta_1)$，$z_2=r_2(\cos\theta_2+\mathrm i\sin\theta_2)$，直接相乘并整理：

$$
z_1z_2=r_1r_2\big[\cos(\theta_1+\theta_2)+\mathrm i\sin(\theta_1+\theta_2)\big].
$$

:::success[一句话记住]

**复数相乘 = 模相乘 + 辐角相加。** 几何上就是：先把长度放大 $r_2$ 倍，再绕原点转 $\theta_2$。

:::

除法反过来：$z_1/z_2$ 的模是 $r_1/r_2$，辐角是 $\theta_1-\theta_2$。

**小例子（平方的转角）**：$z=1+\mathrm i=\sqrt2\,e^{\mathrm i\pi/4}$。平方后  
$z^2=(\sqrt2)^2\big[\cos(\pi/2)+\mathrm i\sin(\pi/2)\big]=2\mathrm i$。  
模从 $\sqrt2$ 变 $2$，角从 $45^\circ$ 变 $90^\circ$——"乘自己一次"就是"把同一个转角再转一遍"。


<figure><img src="/images/algebra/complex-multiplication.svg" alt="复平面中两个复数相乘的几何示意：z1 模为 1.5、辐角 30 度，乘以 z2 后模放大、辐角相加。" /><figcaption>乘法的几何：乘以 $z_2$ 相当于把 $z_1$ 同时拉伸 $\vert z_2\vert$ 倍、旋转 $\arg z_2$。这就是"模相乘、辐角相加"的图像。</figcaption></figure>

## 欧拉公式：把三种语言合成一种

:::info[本节的分工]

欧拉公式 $e^{\mathrm i\theta}=\cos\theta+\mathrm i\sin\theta$ 的**完整推导**在本站《指数与对数函数》篇「接上欧拉公式」一节，用幂级数给出。本节只引用结论、讲它带来的运算便利，不重复那段推导——这正是本站"一个概念只有一个主讲篇"的约定。

:::

### 指数形式

由欧拉公式，三角形式可以写成更紧凑的**指数形式**：

$$

z=r e^{\mathrm i\theta}.

$$

于是前面那句话变得极其简洁：

$$
z_1z_2=r_1r_2\,e^{\mathrm i(\theta_1+\theta_2)},\qquad
\frac{z_1}{z_2}=\frac{r_1}{r_2}e^{\mathrm i(\theta_1-\theta_2)}.
$$

**关键观察**：指数形式下，复数乘法把"复杂的两项展开"变成了"指数相加"——和对数把乘法变加法是同一个道理。这不是巧合：$e^{\mathrm i\theta}$ 本身就把角度编码进了指数。

:::tip[纯旋转：$e^{\mathrm i\theta}$]

$e^{\mathrm i\theta}$ 的模是 $1$，辐角是 $\theta$，所以乘上它**只旋转不拉伸**。特别地：

1. 乘 $e^{\mathrm i\pi/2}=\mathrm i$：逆时针转 $90^\circ$；
2. 乘 $e^{\mathrm i\pi}=-1$：转 $180^\circ$；
3. 代 $\theta=\pi$ 得 $e^{\mathrm i\pi}+1=0$，把 $0,1,\mathrm i,e,\pi$ 五个数连在一式里。

:::

### 代入 $\theta=\pi$ 之前的那些事

欧拉公式在这里还顺手解释了两个老问题：

1. **为什么 $\ln$ 在负数上出问题**：在复数里 $\ln(-1)=\mathrm i(\pi+2k\pi)$ 是多值的，因为辐角本身多值。实数范围里那条"$\ln x$ 只在 $x>0$ 有定义"的限制，根源在这里。
2. **为什么三角函数与指数函数"长得像"**：因为 $\cos\theta=\frac{e^{\mathrm i\theta}+e^{-\mathrm i\theta}}2$、$\sin\theta=\frac{e^{\mathrm i\theta}-e^{-\mathrm i\theta}}{2\mathrm i}$，三角函数本来就是指数的两个分量。

## 棣莫弗公式与 n 次根

### 整数次幂

把乘法规则反复用 $n$ 次：

$$
\big[r(\cos\theta+\mathrm i\sin\theta)\big]^n=r^n(\cos n\theta+\mathrm i\sin n\theta)=r^n e^{\mathrm i n\theta}.
$$

这就是**棣莫弗公式**（De Moivre's formula）。它把"做 $n$ 次幂"变成"模取 $n$ 次幂、角乘 $n$"。

**小例子**：$(\cos\frac\pi3+\mathrm i\sin\frac\pi3)^6=1^6(\cos2\pi+\mathrm i\sin2\pi)=1$——因为 $\frac\pi3$ 转六次正好一整圈。

### $n$ 次根为什么有 $n$ 个

求 $z^n=w$ 时，不能只把角除以 $n$。因为 $w$ 的辐角有无穷多个表示 $\theta+2k\pi$，于是

$$
w=r e^{\mathrm i(\theta+2k\pi)}\ \Longrightarrow\
z_k=r^{1/n}e^{\mathrm i(\theta+2k\pi)/n},\qquad k=0,1,\dots,n-1.
$$

$k$ 取 $n$ 个连续整数就得到 $n$ 个**互不相同**的根（$k$ 再增大只会循环重复）。几何上，这 $n$ 个点均匀分布在半径为 $r^{1/n}$ 的圆上，相邻两个相差 $2\pi/n$。

<figure><img src="/images/algebra/complex-roots.svg" alt="复平面中 8 的三次根均匀分布在半径 2 的圆上，三个点相隔 120 度。" /><figcaption>$z^3=8$ 的三个根等角分布在圆上：模都是 $2$，辐角相差 $2\pi/3$。这解释了为什么三次方程在复数里恰有三个根。</figcaption></figure>

**小例子**：$z^3=8$。$8=8e^{\mathrm i\cdot0}$，模的立方根是 $2$，三个根是  
$2,\quad 2e^{\mathrm i2\pi/3}=-1+\sqrt3\,\mathrm i,\quad 2e^{\mathrm i4\pi/3}=-1-\sqrt3\,\mathrm i.$

:::warning[角度要"先展开再相除"]

常见错误是只写 $\theta/n$ 一个根。必须先把辐角写成 $\theta+2k\pi$，再除以 $n$，否则会漏掉其余 $n-1$ 个根。

:::

## 三处伏笔，现在可以收了

这一节把开篇提到的三处悬空接口逐个接上。按本站规约：**完整推导留在主讲篇，这里只说它们如何被复数解释**。

### 1. 指数对数篇的欧拉公式

那篇用幂级数证明了 $e^{\mathrm i\theta}=\cos\theta+\mathrm i\sin\theta$，但当时还没有"复数"这个对象，公式像是一个形式技巧。现在有了复平面，它的意思变清楚了：**$e^{\mathrm i\theta}$ 是单位圆上转角为 $\theta$ 的点**。指数增长（模）与周期转动（角）本来是两个方向，欧拉公式把它们放进同一个数里。

> 主讲篇：[指数与对数函数 · 接上欧拉公式](/knowledge/functions/exponential-and-logarithmic/#接上欧拉公式)。此处只引用，不重复级数推导。

### 2. ODE 篇的复根化实解

二阶常系数方程 $ay''+by'+cy=0$ 的判别式小于零时，特征根是一对共轭复数 $r=\alpha\pm\mathrm i\beta$。当时直接给出实值解

$$
y=e^{\alpha x}\big(C_1\cos\beta x+C_2\sin\beta x\big),
$$

理由是"用欧拉公式把复值解化为实值解"。现在可以补上这一步：

$$
e^{(\alpha+\mathrm i\beta)x}=e^{\alpha x}e^{\mathrm i\beta x}
=e^{\alpha x}(\cos\beta x+\mathrm i\sin\beta x).
$$

实部与虚部各自都是方程的实值解，两者线性组合就得到上面的通解。**几何读法**：$e^{\alpha x}$ 是指数包络（拉伸或衰减），$\beta$ 是转动角速度——复根意味着"边转边缩放"，这正是振荡衰减的数学图像。

> 主讲篇：[常微分方程与数值方法 · 二阶常系数三种根型](/knowledge/applied-math/ode-and-numerics/)。此处只解释复根那一支的来由。

### 3. 多项式篇的代数基本定理

多项式篇说："若允许复数，每个 $n$ 次非零多项式按重数计算恰有 $n$ 个复根。"这句话在实数里不成立（$x^2+1$ 无实根），在复数里成立——本篇刚用 $z^3=8$ 展示了三次方程恰有三个复根，正是这个定理的实例。

**"$n$ 个复根"不等于"能用整数或有理数简单因式分解"**：根存在是代数基本定理保证的，能否写成漂亮形式完全是另一回事。这个区分在多边形篇已强调，这里不再展开。

> 主讲篇：[多项式、方程与零点 · 实数根不一定能用因式分解找完](/knowledge/algebra/polynomials-and-zeros/)。

## 常见误区

1. **把 $\mathrm i$ 当"不存在的数"**：它是运算规则明确定义的数，复平面给了它直观的几何位置。
2. **乱用根式乘法**：$\sqrt{-1}\sqrt{-1}\ne\sqrt1$，跨出非负实数就要检查公式条件。
3. **辐角只取 $\arctan(b/a)$**：象限错判；要用 `atan2` 逻辑。
4. **混淆 $\arg z$ 与 $\operatorname{Arg}z$**：前者多值（差 $2k\pi$），后者是主值；$n$ 次根正是靠"多值"才凑出 $n$ 个解。
5. **求 $n$ 次根只写一个**：忘了 $(\theta+2k\pi)/n$ 里的 $k$。  
6. **把模 $\vert z\vert$ 当"绝对值"硬套**：它是到原点的距离，性质像绝对值但不是同一概念（复数不能排大小）。
7. **以为复根"不是解"**：在复数范围里它和实根地位相同；实系数方程的复根总成共轭对。

## 知识脉络

1. **数系扩张**：自然数 → 整数 → 有理数 → 实数 → 复数。每一步都是为了解决上一层的"不够用"：减不够用引入负数，除不够用引入分数，开方不够用引入 $\mathrm i$。
2. **二维的数**：复数用两个实数描述，天然落在平面上；加法对应向量平移，乘法对应旋转缩放。
3. **两种表示**：代数形式 $a+b\mathrm i$ 适合加减，三角/指数形式 $re^{\mathrm i\theta}$ 适合乘除与乘方——**按运算选表示法**，这是本篇最实用的判断。
4. **三条线的汇合**：三角函数（单位圆）提供角度，指数函数提供指数形式，极坐标提供 $(r,\theta)$；欧拉公式把它们接成一个整体。
5. **向下游的桥**：极坐标/柱坐标/球坐标给出"空间位置"，地球坐标系给出"真实地球上的位置"，惯导在此基础上谈姿态与运动。

## 练习

**题 1**　把 $z=-1+\sqrt3\,\mathrm i$ 写成三角形式与指数形式。

<details><summary>查看答案</summary>

模 $r=\sqrt{(-1)^2+(\sqrt3)^2}=2$。点在第二象限，$\tan\theta=-\sqrt3$，故 $\operatorname{Arg}z=\frac{2\pi}{3}$。

三角形式：$z=2\left(\cos\frac{2\pi}{3}+\mathrm i\sin\frac{2\pi}{3}\right)$；指数形式：$z=2e^{\mathrm i2\pi/3}$。

</details>

**题 2**　计算 $\dfrac{(1+\mathrm i)^4}{1-\mathrm i}$，尽量用指数形式。

<details><summary>查看答案</summary>

$1+\mathrm i=\sqrt2 e^{\mathrm i\pi/4}$，故 $(1+\mathrm i)^4=(\sqrt2)^4e^{\mathrm i\pi}=4(-1)=-4$。

$1-\mathrm i=\sqrt2 e^{-\mathrm i\pi/4}$。于是

$\frac{-4}{\sqrt2 e^{-\mathrm i\pi/4}}=-2\sqrt2\,e^{\mathrm i\pi/4}=-2\sqrt2\left(\frac{\sqrt2}{2}+\frac{\sqrt2}{2}\mathrm i\right)=-2-2\mathrm i.$

</details>


**题 3**　求 $z^4=-16$ 的全部根，并在复平面上说出它们的位置。

<details><summary>查看答案</summary>

$-16=16e^{\mathrm i(\pi+2k\pi)}$。模的四次方根是 $16^{1/4}=2$，辐角是 $(\pi+2k\pi)/4=\frac\pi4+\frac{k\pi}{2}$。

$k=0,1,2,3$ 给出四个根：

$$2e^{\mathrm i\pi/4},\quad 2e^{\mathrm i3\pi/4},\quad 2e^{\mathrm i5\pi/4},\quad 2e^{\mathrm i7\pi/4}.$$

它们都在半径为 $2$ 的圆上，相邻相差 $90^\circ$，构成正方形的四个顶点。

</details>

**题 4**　实系数二次方程 $x^2+2x+5=0$ 的两个根是什么？它们在复平面上有什么关系？

<details><summary>查看答案</summary>

求根公式：$x=\dfrac{-2\pm\sqrt{4-20}}2=-1\pm2\mathrm i$。

两根 $-1+2\mathrm i$ 与 $-1-2\mathrm i$ 互为共轭，在复平面上关于实轴对称——这是实系数多项式复根成对的直接体现。

</details>

**题 5**　不查表，说明为什么 $\mathrm i^{\mathrm i}$ 是实数。（提示：先用指数形式写出 $\mathrm i$。）

<details><summary>查看答案</summary>

$\mathrm i=e^{\mathrm i\pi/2}$（取主值）。于是

$$\mathrm i^{\mathrm i}=\left(e^{\mathrm i\pi/2}\right)^{\mathrm i}=e^{\mathrm i^2\pi/2}=e^{-\pi/2},$$

是实数。（严格地说 $\arg\mathrm i=\frac\pi2+2k\pi$ 有多值，对应多个值；这里取主值。）

</details>

## 向前连接

1. **极坐标（2D）**：复数的模与辐角就是极坐标的 $(r,\theta)$。本站[极坐标与参数方程](/knowledge/geometry/polar-coordinates/)把两种语言统一在一张图里；本节的坐标互化不重复讲，那里是主讲。
2. **柱坐标与球坐标（3D）**：给 $(r,\theta)$ 再加一根 $z$，或升到 $(r,\theta,\varphi)$，就能处理三维空间的旋转对称问题。
3. **地球坐标系**：现实里的"经纬高"不是球坐标而是椭球坐标——这是把"球"换成"椭球"之后的一连串后果，最终连到 ECEF / ECI / ENU / NED。
4. **常微分方程**：本篇解释了复根化实解的来由，ODE 篇主讲求解流程；振荡衰减的复根图像在信号处理里会反复出现。
5. **复分析**：若把复变量函数、解析性、留数继续往下学，欧拉公式与棣莫弗公式只是入口。
