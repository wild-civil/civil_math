---
title: 微分中值定理
description: 从费马定理出发，依次证明罗尔、拉格朗日、柯西中值定理，再推出泰勒余项、洛必达法则与积分中值定理，补上微积分的严格基础。
stages: [本科]
branches: [数学分析, 微积分, 函数]
level: 进阶
studyTime: 5–7 小时
prerequisites: [导数, 积分学, 极限初步, 连续性与完备性]
next: [常微分方程, 泰勒公式, 数值分析, 级数]
previousArticle: calculus/integrals
nextArticle: applied-math/ode-and-numerics
order: 41
status: ready
references:
  - title: "OpenStax, Calculus Volume 1, 4.4 The Mean Value Theorem"
    url: https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem
    note: 罗尔定理与拉格朗日中值定理的标准陈述、证明与应用。
  - title: OpenStax, Calculus Volume 1, 4.5 Derivatives and the Shape of a Graph
    url: https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph
    note: 中值定理如何支撑单调性判别与一阶导数测试。
  - title: "OpenStax, Calculus Volume 1, 5.3 The Fundamental Theorem of Calculus"
    url: https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus
    note: 含积分中值定理，以及它在基本定理证明中的作用。
  - title: "OpenStax, Calculus Volume 2, 6.3 Taylor and Maclaurin Series"
    url: https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series
    note: 泰勒多项式、余项估计与常见函数的展开。
  - title: OpenStax, Calculus Volume 2, 6.2 Properties of Power Series
    url: https://openstax.org/books/calculus-volume-2/pages/6-2-properties-of-power-series
    note: 幂级数的逐项求导与逐项积分，为余项与级数连接做铺垫。
  - title: Paul's Online Math Notes — The Mean Value Theorem
    url: https://tutorial.math.lamar.edu/classes/calci/meanvaluetheorem.aspx
    note: 罗尔与中值定理的例题化讲解，含条件不可少的反例说明。
  - title: Paul's Online Math Notes — L'Hôpital's Rule
    url: https://tutorial.math.lamar.edu/classes/calci/lhospitalsrule.aspx
    note: 洛必达法则的条件、常见误用与典型例子。
recommendedReading:
  - title: Paul's Online Math Notes — Taylor Series
    url: https://tutorial.math.lamar.edu/classes/calcii/taylorseries.aspx
    note: 从系数推导到余项条件，例子密集；适合作为泰勒公式的补充练习。
  - title: OpenStax, Calculus Volume 2, 6.4 Working with Taylor Series
    url: https://openstax.org/books/calculus-volume-2/pages/6-4-working-with-taylor-series
    note: 用泰勒级数近似非初等积分，展示余项估计的实际价值。
  - title: OpenStax, Calculus Volume 1, 3.1 Defining the Derivative
    url: https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative
    note: 回看导数的极限定义，中值定理的全部证明都建立在这里。
  - title: OpenStax, Calculus Volume 1, 5.2 The Definite Integral
    url: https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral
    note: 复习定积分定义，便于理解积分中值定理。
---

## 引子：局部导数如何决定整体变化

导数刻画的是**一点附近**的变化率；可我们常常想知道的是**整个区间**上的变化，比如"函数在整个区间上是否单调""两点之间的平均变化率能不能由某一点的导数实现""泰勒近似的误差有多大"。

微分中值定理就是连接局部与整体的桥梁。它们的共同套路是：

1. 先研究极值点——费马定理告诉我们，可导的内点极值处导数为零；
2. 构造一个在两端取相同值的辅助函数（把问题归约到极值）；
3. 用费马定理得到"存在一点导数为零"；
4. 把辅助函数的导数还原成想要的关系。

这篇还顺手补上前面两篇留下的严格性缺口：洛必达法则为什么成立、泰勒余项从哪里来、积分中值定理如何支撑基本定理。

## 预备：费马定理（内点极值处导数为零）

**定理**：设 $f$ 在 $x_0$ 的某邻域内有定义，在 $x_0$ 处可导，且 $x_0$ 是局部极值点，则 $f'(x_0)=0$。

**证明**（以局部极大值为例）：存在 $\delta>0$，使 $|x-x_0|<\delta$ 时 $f(x)\le f(x_0)$。

- 取 $0<h<\delta$：$\dfrac{f(x_0+h)-f(x_0)}{h}\le0$，故右导数 $f'_+(x_0)\le0$；
- 取 $-\delta<h<0$：分子仍 $\le0$，但分母为负，故 $\dfrac{f(x_0+h)-f(x_0)}{h}\ge0$，左导数 $f'_-(x_0)\ge0$。

因为 $f$ 在 $x_0$ 可导，左右导数相等，只能同为 0，即 $f'(x_0)=0$。局部极小值同理（不等号全部反向）。∎

> **定义批注：** 三个条件缺一不可：$x_0$ 必须是**内点**（端点处极值不要求导数为零）；必须**可导**（$f(x)=|x|$ 在 0 处取极小但不可导）；必须是**局部极值**（仅仅导数为零也不保证是极值，$f(x)=x^3$ 在 0 处导数为零却不是极值）。

## 罗尔定理

**定理**：若 $f$ 满足

- 在闭区间 $[a,b]$ 上连续；
- 在开区间 $(a,b)$ 上可导；
- $f(a)=f(b)$，

则存在 $c\in(a,b)$ 使 $f'(c)=0$。

**证明**：由最值定理，连续函数 $f$ 在 $[a,b]$ 上取到最大值 $M$ 和最小值 $m$。

- 若 $M=m$，则 $f$ 在 $[a,b]$ 上为常数，任意 $c\in(a,b)$ 都满足 $f'(c)=0$；
- 若 $M>m$，由于 $f(a)=f(b)$，最大值和最小值不可能同时在端点取到（否则两端点值既等于 $M$ 又等于 $m$）。所以至少有一个在**内点** $c\in(a,b)$ 取到。由费马定理，$f'(c)=0$。∎

> **定义批注：** 两个条件都不能删。$f(x)=|x|$ 在 $[-1,1]$ 上连续、两端值相等，但 0 处不可导，结论失效（没有导数为零的点）。分段函数 $f(x)=x$（$x<1$）、$f(1)=0$ 在 $[0,1]$ 上两端值相等且内点可导，但不连续，结论也失效。几何上，罗尔定理说的是：光滑曲线两端等高，中间必有一处水平切线。

## 拉格朗日中值定理

**定理**：若 $f$ 在 $[a,b]$ 连续、在 $(a,b)$ 可导，则存在 $c\in(a,b)$ 使

$$\boxed{f'(c)=\frac{f(b)-f(a)}{b-a}}$$

<figure><img src="/images/calculus/mean-value-theorem.svg" alt="连接曲线两端点的割线斜率等于曲线上某点处切线的斜率。"/><figcaption>连接 $(a,f(a))$ 与 $(b,f(b))$ 的割线，必有一条与之平行的切线；切点横坐标就是中值点 c。</figcaption></figure>

**证明**：构造辅助函数

$$g(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a)$$

它表示曲线与割线之间的竖直差。直接验证：

$$g(a)=f(a)-f(a)-0=0$$

$$g(b)=f(b)-f(a)-\frac{f(b)-f(a)}{b-a}(b-a)=0$$

$g$ 满足罗尔定理的三个条件，故存在 $c\in(a,b)$ 使 $g'(c)=0$。而

$$g'(x)=f'(x)-\frac{f(b)-f(a)}{b-a}$$

代入 $c$ 即得结论。∎

> **定义批注：** $c$ 的存在性是**存在性定理**，不给出 $c$ 的位置。它能保证"某处切线平行于割线"，但不能告诉你具体在哪。中值定理的名字"中值"指的是**介于两端之间的某点**，不是区间的中点。

### 推论

**（1）导数为零则函数为常数**：若 $f'(x)=0$ 对所有 $x\in(a,b)$ 成立，则 $f$ 在 $(a,b)$ 上为常数。

证明：任取 $x_1<x_2$，在 $[x_1,x_2]$ 上用中值定理，$f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)=0$。

**（2）导数不等式推出函数不等式**：若 $|f'(x)|\le M$，则

$$|f(b)-f(a)|\le M|b-a|$$

这是利普希茨条件的雏形，也是误差估计的基本工具。

**（3）单调性判别**：若 $f'>0$ 则严格递增；若 $f'<0$ 则严格递减。证明：任取 $x_1<x_2$，$f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)$，符号由 $f'(\xi)$ 决定。

## 柯西中值定理

**定理**：若 $f,g$ 在 $[a,b]$ 连续、在 $(a,b)$ 可导，且 $g'(x)\ne0$，则存在 $c\in(a,b)$ 使

$$\boxed{\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(c)}{g'(c)}}$$

**证明**：先注意 $g(b)\ne g(a)$——否则由罗尔定理存在 $\xi$ 使 $g'(\xi)=0$，与条件矛盾。

令

$$\lambda=\frac{f(b)-f(a)}{g(b)-g(a)},\qquad h(x)=f(x)-f(a)-\lambda\big(g(x)-g(a)\big)$$

则 $h(a)=h(b)=0$，由罗尔定理存在 $c\in(a,b)$ 使 $h'(c)=0$，即

$$f'(c)-\lambda g'(c)=0\ \Longrightarrow\ \frac{f'(c)}{g'(c)}=\lambda=\frac{f(b)-f(a)}{g(b)-g(a)}$$

∎

> **定义批注：** 令 $g(x)=x$，柯西定理就退化为拉格朗日定理，所以它是后者的推广。把 $x$ 换成参数 $t$，$\big(f(t),g(t)\big)$ 描述一条参数曲线，柯西定理说的正是"参数曲线的割线斜率等于某点切线斜率"。这个形式在洛必达法则的证明中直接用到。

## 泰勒公式与余项

### 佩亚诺余项

若 $f$ 在 $x_0$ 处有 $n$ 阶导数，则

$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+o\big((x-x_0)^n\big)$$

$o((x-x_0)^n)$ 表示余项比 $(x-x_0)^n$ 趋于零更快。它适合做**局部**近似，但不给具体误差界。

### 拉格朗日余项

若 $f$ 在含 $x_0,x$ 的区间上有 $n+1$ 阶导数，则

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n(x)$$

$$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1},\qquad \xi\ \text{介于}\ x_0\ \text{与}\ x\ \text{之间}$$

**证明**（用柯西中值定理）：为简化记号取 $x_0=a$，固定 $x$。记

$$T_n(t)=\sum_{k=0}^{n}\frac{f^{(k)}(t)}{k!}(x-t)^k,\qquad \varphi(t)=f(x)-T_n(t)$$

则 $\varphi(x)=0$，$\varphi(a)=R_n(x)$。逐项求导会**连锁抵消**：

$$\varphi'(t)=-\frac{f^{(n+1)}(t)}{n!}(x-t)^n$$

再取 $\psi(t)=(x-t)^{n+1}$，则 $\psi(x)=0$，$\psi'(t)=-(n+1)(x-t)^n$。在 $[a,x]$ 上对 $\varphi,\psi$ 用柯西中值定理：

$$\frac{\varphi(x)-\varphi(a)}{\psi(x)-\psi(a)}=\frac{\varphi'(\xi)}{\psi'(\xi)}$$

左边 $=\dfrac{R_n(x)}{(x-a)^{n+1}}$，右边 $=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}$。整理即得拉格朗日余项。∎

> **定义批注：** 这个证明是柯西中值定理最漂亮的用法之一：把"余项"看成两个函数在区间端点的差之比，再让导数之比把它算出来。$\xi$ 的具体位置依然未知，但余项被$\sup|f^{(n+1)}|$ 控制，这就够做误差估计了。

### 两种展开写法：固定基点与当前点扰动

泰勒展开的核心思想：对一个足够光滑的函数 $f$，用它在某一点处的**各阶导数**作系数，构造一个多项式，使这个多项式在该点附近与原函数非常接近。导数的阶数越高，用到的局部信息越多，近似的阶数也越高。

前面写的是**固定基点**形式：把 $a$ 钉死，让自变量 $x$ 在 $a$ 附近变动。

$$f(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\frac{f'''(a)}{3!}(x-a)^3+\cdots$$

当 $a=0$ 时称为**麦克劳林展开**。这里系数 $f'(a),f''(a),\dots$ 都是**常数**——因为基点是固定的。

把基点换成**当前点 $x$**，把小增量记作 $\delta x$（或 $h$），就得到**增量形式**：

$$\boxed{f(x+\delta x)=f(x)+f'(x)\,\delta x+\frac{f''(x)}{2!}(\delta x)^2+\frac{f'''(x)}{3!}(\delta x)^3+\cdots}$$

带余项的严格写法是

$$f(x+\delta x)=\sum_{k=0}^{n}\frac{f^{(k)}(x)}{k!}(\delta x)^k+\frac{f^{(n+1)}(\xi)}{(n+1)!}(\delta x)^{n+1}$$

其中 $\xi$ 介于 $x$ 与 $x+\delta x$ 之间。它就是把固定基点公式里的 $a$ 换成 $x$、把 $x-a$ 换成 $\delta x$——公式本身没有变，变的是**谁被当作常量、谁被当作变量**。

#### 两种写法的区别与用途

| 对比项 | 在固定点 $a$ 展开 | $f(x+\delta x)$ 增量展开 |
| --- | --- | --- |
| 基点 | $a$（固定） | $x$（当前点，随位置变化） |
| 增量 | $x-a$ | $\delta x$（小扰动） |
| 系数 | $f^{(k)}(a)$，常数 | $f^{(k)}(x)$，随 $x$ 变化的函数 |
| 余项控制 | $(x-a)^{n+1}$ | $(\delta x)^{n+1}$ |
| 强调 | 在固定点附近近似整个函数 | 当前点受到一个小扰动后如何变化 |
| 典型场景 | 理论推导、幂级数、求极限、函数识别 | 数值微分、ODE 数值解、物理微扰、梯度下降 |

> **定义批注：** 增量形式里的系数 $f^{(k)}(x)$ 不再是常数，这正是它能用于"逐步推进"的原因：每走一步都在**新的当前点**重新取系数。固定基点形式适合一次性写出整个邻域的近似；增量形式适合"从当前状态推断下一小步"的动态过程。

#### 例 1：数值微分

在增量公式中只取一阶：

$$f(x+h)=f(x)+f'(x)h+\frac{f''(x)}{2}h^2+O(h^3)$$

移项得**前向差分**：

$$f'(x)=\frac{f(x+h)-f(x)}{h}-\frac{f''(x)}{2}h+O(h^2)$$

误差是 $O(h)$ 的一阶量。若同时写 $x-h$ 的展开：

$$f(x-h)=f(x)-f'(x)h+\frac{f''(x)}{2}h^2+O(h^3)$$

两式相减，二阶项抵消，得到**中心差分**：

$$f'(x)=\frac{f(x+h)-f(x-h)}{2h}+O(h^2)$$

精度从一阶提高到二阶——这正是泰勒展开直接给出的结论。

#### 例 2：常微分方程的数值解

初值问题 $y'=F(x,y)$ 中，从已知 $y(x)$ 推进一小步：

$$y(x+h)=y(x)+y'(x)h+O(h^2)=y(x)+F(x,y(x))\,h+O(h^2)$$

丢掉 $O(h^2)$ 就是**欧拉法**。保留到二阶项并用微分方程把 $y''$ 换成 $F_x+F_yF$，就得到**二阶泰勒法**。下一篇常微分方程会回到这里。

#### 例 3：物理微扰与平衡

势能 $V(x)$ 在平衡点 $x_0$ 附近满足 $V'(x_0)=0$，于是

$$V(x_0+\delta x)\approx V(x_0)+\frac{V''(x_0)}{2}(\delta x)^2$$

一阶项消失，剩下二次项；若 $V''(x_0)>0$，这就是**简谐振动**的势能形式 $V\approx V_0+\frac12k(\delta x)^2$。整个线性振动理论都建立在泰勒展开的二阶项上。

#### 例 4：梯度下降与牛顿法

多元函数的增量形式（用梯度与海森矩阵）：

$$J(\theta+\Delta\theta)\approx J(\theta)+\nabla J(\theta)^{\!\top}\Delta\theta+\frac12\Delta\theta^{\!\top}H(\theta)\Delta\theta$$

只保留一阶项时，使目标下降最快的方向是 $-\nabla J$，这就是**梯度下降**；若把二阶项也用上，极小化二次近似得到

$$\Delta\theta=-H^{-1}\nabla J$$

这就是**牛顿法**。两者的差别，正好是一阶泰勒与二阶泰勒的差别。

> **定义批注：** "无限项多项式"是描述**级数形式**的说法；实际计算必须截断到有限阶，截断误差由余项控制。$\delta x$ 必须足够小才有好的近似——离基点越远，高次项越不可忽略。

### 常见函数的展开

$$\mathrm e^x=1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+\frac{\mathrm e^{\xi}}{(n+1)!}x^{n+1}$$

$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots,\qquad \cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots$$

$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots\quad (x>-1)$$

这些展开来自各阶导数在 0 处的取值；指数与三角的展开在指数对数篇已经用幂级数写过，这里给出了它们与中值定理的联系。

## 洛必达法则的证明

导数篇给出了洛必达法则的适用条件，现在补上证明。

**$0/0$ 型**：设 $f(a)=g(a)=0$，$g'\ne0$ 在 $a$ 附近成立，且 $\lim_{x\to a}\frac{f'(x)}{g'(x)}=L$。对 $x>a$，在 $[a,x]$ 上用柯西中值定理：

$$\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(\xi)}{g'(\xi)},\qquad \xi\in(a,x)$$

由于 $f(a)=g(a)=0$，左边就是 $\frac{f(x)}{g(x)}$。当 $x\to a^+$ 时 $\xi\to a^+$，故极限为 $L$。左侧同理。

**$\infty/\infty$ 型**的证明需要更强的形式（仍基于柯西中值定理），这里只给出结论：若 $|g(x)|\to\infty$ 且 $\frac{f'}{g'}\to L$，则 $\frac fg\to L$。

> **定义批注：** 洛必达法则的前提是**已经确认是 $0/0$ 或 $\infty/\infty$ 型**，并且 $\frac{f'}{g'}$ 的极限存在（或为无穷）。若直接用它去算 $\lim_{x\to0}\frac{x+1}{x}$，会得到错误结论——原式根本不是未定式。另一个常见错误是反复使用却不检查每次是否仍是未定式。

## 积分中值定理

### 第一积分中值定理

若 $f$ 在 $[a,b]$ 上连续，则存在 $\xi\in[a,b]$ 使

$$\boxed{\int_a^b f(x)\,\mathrm dx=f(\xi)(b-a)}$$

**证明**：设 $m=\min f,\ M=\max f$，由估值定理

$$m(b-a)\le\int_a^b f\le M(b-a)$$

故平均值 $\bar f=\frac1{b-a}\int_a^b f$ 介于 $m$ 与 $M$ 之间。由介值定理，存在 $\xi$ 使 $f(\xi)=\bar f$。∎

这正是积分篇里"平均值"概念的理论依据，也是当年证明基本定理第一形式时用到的工具。

### 第二积分中值定理（邦内形式）

若 $f$ 在 $[a,b]$ 上单调，且 $g$ 可积并在 $[a,b]$ 上不变号，则存在 $\xi\in[a,b]$ 使

$$\int_a^b f(x)g(x)\,\mathrm dx=f(a)\int_a^\xi g(x)\,\mathrm dx+f(b)\int_\xi^b g(x)\,\mathrm dx$$

它在估计振荡函数的积分（如狄利克雷判别法）中很有用。

## 应用举例

**（1）三角函数的利普希茨性**：$f(x)=\sin x$，$f'=\cos x$，$|f'|\le1$，由中值定理推论

$$|\sin x-\sin y|\le|x-y|$$

对任意实数 $x,y$ 成立。这比逐点分析容易得多。

**（2）不等式 $\ln(1+x)\le x$**（$x>-1$）：令 $f(t)=\ln(1+t)$，在 $[0,x]$（$x>0$）上用中值定理：

$$\ln(1+x)-\ln1=\frac{1}{1+\xi}\,x\le x$$

因为 $\xi>0$ 时 $\frac1{1+\xi}<1$。$-1<x<0$ 时类似处理区间 $[x,0]$。

**（3）近似误差**：用 $\sin x\approx x-\frac{x^3}{6}$，余项

$$|R_5(x)|=\left|\frac{\cos\xi}{5!}\right||x|^5\le\frac{|x|^5}{120}$$

取 $x=0.1$，误差不超过 $\frac{10^{-5}}{120}\approx8.3\times10^{-8}$。

**（4）方程根的个数**：若 $f'(x)>0$ 处处成立，则 $f$ 严格递增，至多一个零点。若已知 $f$ 有两个零点 $a<b$，由罗尔定理它们之间必有一个导数为零的点——这常用来反证"不可能有两个根"。

## 常见误区

- 忘记闭区间连续、开区间可导这两个条件；端点不可导不影响定理，但内点不可导就失效。
- 以为中值点 $c$ 在区间中点，或以为 $c$ 唯一；定理只保证存在。
- 柯西定理漏掉 $g'(x)\ne0$ 的条件，导致分母可能为零。
- 泰勒余项写成 $o(x^n)$ 却当成具体误差界；要界必须用拉格朗日形式。
- 洛必达法则在未确认未定式时滥用；或反复求导而不检查条件。
- 把积分中值定理的 $\xi$ 当成区间中点；只有 $f$ 为线性函数时才恰好是中点。

## 知识脉络

1. **费马定理**：内点极值且可导 $\Rightarrow$ 导数为零（左右导数夹逼）；
2. **罗尔定理**：两端等高 $\Rightarrow$ 内点水平切线（最值定理 + 费马）；
3. **拉格朗日定理**：构造割线差函数 $\Rightarrow$ 某点导数等于平均变化率；
4. **柯西定理**：两函数一般化 $\Rightarrow$ 导数之比等于增量之比；
5. **推论**：常数判定、单调性、不等式、利普希茨估计；
6. **泰勒余项**：用柯西定理处理余项与幂函数之比，得到拉格朗日余项；
7. **两种展开写法**：固定基点 $a$ 用于级数近似，当前点扰动 $\delta x$ 用于逐步推进，系数一个是常数、一个是位置的函数；
8. **洛必达法则**：$\frac{f'}{g'}$ 的极限经柯西中值传递到 $\frac fg$；
9. **积分中值定理**：估值定理 + 介值定理，平均值必被取到。

**一个辅助函数技巧，串起了导数篇与积分篇的全部严格性。**

## 练习

<details><summary>参考答案</summary>

1. 设 $f(x)=x^3-3x$，验证罗尔定理在 $[-\sqrt3,\sqrt3]$ 上成立，并找出所有 $c$。
   $f(-\sqrt3)=-3\sqrt3+3\sqrt3=0=f(\sqrt3)$，闭区间连续、开区间可导；$f'(x)=3x^2-3=0$ 得 $c=\pm1$，两者都在 $(-\sqrt3,\sqrt3)$ 内。可见中值点不唯一。

2. 证明 $|\arctan x-\arctan y|\le|x-y|$。
   $(\arctan t)'=\frac1{1+t^2}\le1$，由中值定理推论即得。

3. 用泰勒公式求 $\lim_{x\to0}\frac{\sin x-x}{x^3}$。
   $\sin x=x-\frac{x^3}{6}+o(x^3)$，故极限为 $-\frac16$。

4. 验证洛必达法则：$\lim_{x\to0}\frac{\ln(1+x)}{x}=1$。
   属 $0/0$ 型，求导得 $\lim\frac{1/(1+x)}{1}=1$。

5. 设 $f$ 在 $[0,1]$ 连续、$(0,1)$ 可导，$f(0)=0$，$f(1)=1$，证明存在 $\xi$ 使 $f'(\xi)=1$。
   直接用拉格朗日定理：$\frac{f(1)-f(0)}{1-0}=1$。

</details>

## 向前连接

中值定理补齐后，接下来的主线是：

- **常微分方程**：$y'=ky$ 的解唯一性依赖利普希茨条件（中值定理推论）；
- **级数与泰勒展开**：余项趋于零的判别、幂级数的逐项求导与积分；
- **多元微积分**：拉格朗日定理在多元情形下的类比是全微分中值公式。
