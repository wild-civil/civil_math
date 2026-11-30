---
title: 三角函数的图像与性质
description: 把单位圆上的运动展开成波形，读出正弦、余弦与正切的周期性、奇偶性、单调区间，并拆解 y=A sin(ωx+φ)+k 的图像变换。
stages: [高中, 本科]
branches: [函数, 三角, 几何]
level: 基础
studyTime: 2–3 小时
prerequisites: [三角函数与单位圆, 弧度制, 函数图像]
next: [正弦定理与余弦定理, 反三角函数, 三角函数与导数, 傅里叶分析]
previousArticle: geometry/trigonometric-functions
nextArticle: geometry/laws-of-sines-and-cosines
order: 32
status: ready
references:
  - title: "OpenStax, Algebra and Trigonometry 2e, 5.2 Unit Circle: Sine and Cosine Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-2-unit-circle-sine-and-cosine-functions
    note: 从单位圆读出正弦、余弦数值，是图像的来源。
  - title: OpenStax, Algebra and Trigonometry 2e, 7.2 Sum and Difference Identities
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-sum-and-difference-identities
    note: 和角公式解释了相位移动为什么等于曲线平移。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 5.3 The Other Trigonometric Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-3-the-other-trigonometric-functions
    note: 正切函数的定义与图像，可作为本文正切部分的补充。
---

## 把圆"拉直"成波形

单位圆上一点 $P(\cos\theta,\sin\theta)$ 随 $\theta$ 转动。如果以 $\theta$ 为横坐标、以 $\sin\theta$ 或 $\cos\theta$ 为纵坐标，转动就被展开成一条起伏的曲线。

<figure><img src="/images/functions/sine-cosine-curves.svg" alt="左侧单位圆上一点随角度转动，右侧展开为正弦与余弦两条曲线。"/><figcaption>圆上点的纵坐标画出正弦曲线，横坐标画出余弦曲线；两者形状相同，只差四分之一周期的平移。</figcaption></figure>

这条思路直接说明了几件事：圆有周长、转一圈回到原处，所以曲线必然重复；圆的半径是 1，所以纵坐标永远不会超出 $[-1,1]$；圆关于坐标轴和原点对称，所以函数有奇偶性。

## 周期性

如果存在正数 $T$ 使 $f(x+T)=f(x)$ 对所有 $x$ 成立，就叫**周期函数**，$T$ 是一个周期。单位圆转过 $2\pi$ 回到同一点，因此

$$\sin(x+2\pi)=\sin x,\qquad \cos(x+2\pi)=\cos x$$

正弦与余弦的**最小正周期**是 $2\pi$。正切稍有不同：

$$\tan(x+\pi)=\frac{\sin(x+\pi)}{\cos(x+\pi)}=\frac{-\sin x}{-\cos x}=\tan x$$

所以 $\tan x$ 的最小正周期是 $\pi$——转半圈，点到了圆的对面，正弦余弦同时变号，比值却不变。

> **定义批注：** "$T$ 是周期"和"$T$ 是最小正周期"不是一回事。$4\pi$ 也是正弦的周期，但最小正周期是 $2\pi$。对 $\sin(\omega x)$，最小正周期为 $\frac{2\pi}{|\omega|}$；对 $\tan(\omega x)$，是 $\frac{\pi}{|\omega|}$。

## 定义域、值域与特殊角

由 $P(x,y)=(\cos\theta,\sin\theta)$ 且 $x^2+y^2=1$ 直接得到：

| 函数 | 定义域 | 值域 |
| --- | --- | --- |
| $\sin x$ | $\mathbb R$ | $[-1,1]$ |
| $\cos x$ | $\mathbb R$ | $[-1,1]$ |
| $\tan x$ | $\mathbb R\setminus\left\{\frac\pi2+k\pi\mid k\in\mathbb Z\right\}$ | $\mathbb R$ |

常用特殊角的值，可以由单位圆上特殊位置的坐标读出：

| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\pi$ | $\frac{3\pi}2$ | $2\pi$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $0$ | $-1$ | $0$ |
| $\cos x$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-1$ | $0$ | $1$ |
| $\tan x$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | 无定义 | $0$ | 无定义 | $0$ |

注意 $\tan x$ 在 $x=\frac\pi2+k\pi$ 处无定义；图像在那里有竖直渐近线，不是"取到无穷大"。

## 奇偶性

从单位圆的对称性看：

- $-\theta$ 与 $\theta$ 关于 $x$ 轴对称，纵坐标变号、横坐标不变，所以 $\sin(-x)=-\sin x$（**奇函数**，图像关于原点对称），$\cos(-x)=\cos x$（**偶函数**，图像关于 $y$ 轴对称）。
- $\tan(-x)=-\tan x$，也是奇函数。

## 单调区间

正弦随 $\theta$ 从 $-\frac\pi2$ 增到 $\frac\pi2$ 时，圆上点的纵坐标从 $-1$ 升到 $1$；继续转到 $\frac{3\pi}2$ 则回落到 $-1$。加上周期性：

| 函数 | 递增区间 | 递减区间 |
| --- | --- | --- |
| $\sin x$ | $\left[-\frac\pi2+2k\pi,\ \frac\pi2+2k\pi\right]$ | $\left[\frac\pi2+2k\pi,\ \frac{3\pi}2+2k\pi\right]$ |
| $\cos x$ | $\left[\pi+2k\pi,\ 2\pi+2k\pi\right]$ | $\left[2k\pi,\ \pi+2k\pi\right]$ |
| $\tan x$ | $\left(-\frac\pi2+k\pi,\ \frac\pi2+k\pi\right)$ | 无（每个分支都递增） |

$k\in\mathbb Z$。正切在每个分支内递增，但不能说它在整个定义域上递增——跨越渐近线时函数值会从 $+\infty$ 跳到 $-\infty$。

## 图像变换：$y=A\sin(\omega x+\varphi)+k$

四个参数各管一件事：

- $A$ 管**振幅**：曲线上下摆动的最大幅度是 $|A|$。
- $\omega$ 管**周期**：最小正周期 $T=\frac{2\pi}{|\omega|}$。
- $\varphi$ 管**相位**：决定曲线在 $x=0$ 处处于一个周期的哪个位置。
- $k$ 管**竖直平移**：中轴线从 $y=0$ 移到 $y=k$。

<figure><img src="/images/functions/sine-transformations.svg" alt="同一坐标系中比较 sin x、2 sin x 与 sin(2x+π/2)，展示振幅、周期与相位的变化。"/><figcaption>绿色曲线振幅变成 2；橙色曲线周期减半并左移四分之一周期；灰色是基准 y=sin x。</figcaption></figure>

要确定**水平平移量**，不能直接看 $\varphi$，而要解 $\omega x+\varphi=0$：

$$\omega x+\varphi=0\ \Longrightarrow\ x=-\frac{\varphi}{\omega}$$

所以曲线由 $y=\sin x$ 平移 $-\frac{\varphi}{\omega}$ 得到（$\omega>0$ 时）。例如 $\sin\left(2x+\frac\pi2\right)=\sin 2\left(x+\frac\pi4\right)$，是向左平移 $\frac\pi4$，而不是 $\frac\pi2$。

> **定义批注：** 建议先把 $\omega$ 提出来写成 $\omega(x+\varphi/\omega)$，再读平移量；这样不会把"相位"和"平移"混为一谈。若 $\omega<0$，先用诱导公式把负号移到括号外，化成 $\omega>0$ 的标准形再判断。

## 和上一篇接上了

上一篇的辅助角公式

$$a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi)$$

说的正是：两个同频正弦量叠加，结果还是同频正弦，只是振幅变成 $\sqrt{a^2+b^2}$、相位变成 $\varphi$。所以物理里多个简谐振动的合成本质上是一次图像变换，而不是新函数。

## 常见误区

- 把正切的周期写成 $2\pi$：它的最小正周期是 $\pi$。
- 振幅写成 $A$ 而忽略符号：振幅是非负数 $|A|$。
- 把 $\sin(2x+\frac\pi2)$ 说成左移 $\frac\pi2$：实际左移 $\frac\pi4$。
- 说"正切在整个定义域上递增"：只能说在每个分支内递增。
- 忽略渐近线：把 $x=\frac\pi2+k\pi$ 当作可取值代入。

## 向前连接

有了图像，下一步有两条路：一是回到三角形，用正弦定理与余弦定理解决实际测量问题；二是引入**反函数**，从函数值反求角度（反三角函数），为三角函数的导数与复数辐角做准备。再往后，所有周期信号都可以拆成正弦与余弦的叠加——那就是傅里叶分析。
