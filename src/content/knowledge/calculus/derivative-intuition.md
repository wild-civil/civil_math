---
title: 导数的直观意义
description: 从平均变化率与切线斜率出发，理解导数表示瞬时变化率。
stages: [高中, 本科]
branches: [函数, 微积分, 数学分析]
level: 入门
studyTime: 2–3 小时
prerequisites: [函数, 斜率, 极限初步]
next: [导数的定义, 导数运算, 函数单调性]
previousArticle: functions/exponential-and-logarithmic
order: 30
status: ready
references:
  - title: OpenStax, Calculus Volume 1, 3.1 Defining the Derivative
    url: https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative
    note: 切线、差商、极限定义与瞬时速度。
  - title: OpenStax, Calculus Volume 1, 3.2 The Derivative as a Function
    url: https://openstax.org/books/calculus-volume-1/pages/3-2-the-derivative-as-a-function
    note: 从某一点的导数过渡到导函数，并讨论可导与连续。
recommendedReading:
  - title: OpenStax, Calculus Volume 1, 4.2 Linear Approximations and Differentials
    url: https://openstax.org/books/calculus-volume-1/pages/4-2-linear-approximations-and-differentials
    note: 看切线如何近似曲线，以及导数为何能描述局部变化。
---

## 看一辆车的速度表

汽车行驶 2 秒，位置从 0 米变到 20 米，这段时间的平均速度是 10 米/秒。可如果我们问“恰好在第 2 秒那一刻，速度是多少”，问题就变了：那一刻没有时间长度，不能直接用“路程除以时间”。

数学家把观察的时间段越缩越短，用一串平均速度去逼近那一刻的速度。导数就是这个极限；它也可以回答函数在某一点附近变化得有多快。

## 从割线走向切线

在函数图像上取两个点，它们连成的直线叫割线。两点之间的横向变化是 $h$，纵向变化是 $f(x+h)-f(x)$，所以割线斜率为

$$\frac{s(t+h)-s(t)}{h}$$

让第二个点向第一个点靠近，割线的方向逐渐贴近曲线在该点的切线。注意，$h$ 可以从正侧或负侧趋近 0；要有唯一的切线斜率，两边的差商必须趋向同一个值。

<figure><img src="/images/calculus/derivative-secant-tangent.svg" alt="抛物线 y 等于 x 平方在一点处的割线与切线示意图。"/><figcaption>割线穿过曲线上两个点；当第二个点靠近固定点，割线斜率趋向切线斜率。</figcaption></figure>

## 极限给出的瞬时变化率

函数 $f$ 在点 $x$ 处的导数定义为

$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$

> **定义批注：** 这里要求 $f$ 在 $x$ 的某个邻域内有定义，并且差商的双侧极限存在且有限。$h$ 本身不能等于 0；我们不是把 $h$ 直接设成 0，而是研究它无限接近 0 时差商趋向哪里。严格的等价写法也可令 $t=x+h$，考察 $\lim_{t\to x}\frac{f(t)-f(x)}{t-x}$。参考 [OpenStax 的导数定义](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)。

只要这个极限存在且为有限数，我们就说 $f$ 在 $x$ 处可导，并把这个数记作 $f'(x)$。

## 用平方函数求导

令 $f(x)=x^2$。利用定义：

$$\frac{f(x+h)-f(x)}{h}=\frac{(x+h)^2-x^2}{h}=2x+h$$

当 $h\to0$，$2x+h$ 趋向 $2x$，因此 $f'(x)=2x$。取 $x=3$，导数是 6，切线方程为 $y=9+6(x-3)$。如果把 $x$ 从 3 增加一点点，比如增加 $0.01$，函数值的改变量约为 $6\times0.01=0.06$；真实改变量是 $3.01^2-3^2=0.0601$。导数给出的线性近似在小范围内很准。

## 读图时，正负号告诉我们什么？

- 若某个区间内处处有 $f'(x)>0$，函数在该区间递增；若处处有 $f'(x)<0$，函数递减。这里要看一个区间上的符号，不能只凭单独一点的导数下结论。
- $f'(x)=0$ 说明切线水平，但不保证是极大或极小。例如 $f(x)=x^3$ 在 0 的导数为 0，函数仍然穿过该点继续增加。
- 导数的单位是“输出单位 / 输入单位”。位置对时间求导得到米/秒，成本对产量求导则表示每增加一个单位产量，成本近似增加多少。

## 有尖角时会发生什么？

函数 $f(x)=|x|$ 的图像在 0 处没有断开，所以连续；但从左边靠近时斜率是 $-1$，从右边靠近时斜率是 $1$。两边没法合成一个切线斜率，因此 0 处不可导。这是“连续不一定可导”的典型例子。反过来，只要一个函数在某点可导，它在该点一定连续。

导数首先描述局部行为：把曲线放大到足够小的区域，它看起来近似一条直线。下一步可以学习求导法则，避免每次都从定义计算；再往后，导数会用于极值、运动、误差估计和函数图像研究。
