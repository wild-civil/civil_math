---
title: 反三角函数
description: 通过限制正弦、余弦、正切的定义域把它们变成一一对应，构造 arcsin、arccos、arctan，并厘清主值区间、恒等式与 SSA 二义性的来源。
stages: [高中, 本科]
branches: [函数, 三角]
level: 基础
studyTime: 2–3 小时
prerequisites: [三角函数的图像与性质, 函数与映射, 正弦定理与余弦定理]
next: [三角函数与导数, 复数的辐角, 积分换元法]
previousArticle: geometry/solving-triangles
nextArticle: calculus/derivative-intuition
order: 35
status: ready
references:
  - title: OpenStax, Algebra and Trigonometry 2e
    url: https://openstax.org/books/algebra-and-trigonometry-2e
    note: 全书目录，含反三角函数相关章节。
  - title: "OpenStax, Algebra and Trigonometry 2e, 5.2 Unit Circle: Sine and Cosine Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-2-unit-circle-sine-and-cosine-functions
    note: 主值区间本质上是在单位圆上选一段单调弧。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 7.2 Sum and Difference Identities
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-sum-and-difference-identities
    note: 反正切加法公式由正切和角公式反推而来。
---

## 为什么要限制定义域

反函数存在的条件是原函数**一一对应**。正弦在整个实数集上显然不是：$\sin 0=\sin\pi=0$，一个函数值对应无穷多个角。

解决办法是从每个周期里挑出一段**单调且取遍全部值域**的区间，只在这段上求反函数：

- $\sin x$ 限制在 $\left[-\frac\pi2,\frac\pi2\right]$：单调递增，值域 $[-1,1]$；
- $\cos x$ 限制在 $[0,\pi]$：单调递减，值域 $[-1,1]$；
- $\tan x$ 限制在 $\left(-\frac\pi2,\frac\pi2\right)$：单调递增，值域 $\mathbb R$。

于是定义

$$\arcsin:[-1,1]\to\left[-\frac\pi2,\frac\pi2\right],\qquad \arccos:[-1,1]\to[0,\pi],\qquad \arctan:\mathbb R\to\left(-\frac\pi2,\frac\pi2\right)$$

<figure><img src="/images/functions/inverse-trig-graphs.svg" alt="反正弦与反余弦在负一到一之间的图像，以及反正切的全局图像与水平渐近线。"/><figcaption>三条反函数曲线都是把原函数的一段单调弧旋转九十度后得到的；虚线是反正切的水平渐近线。</figcaption></figure>

> **定义批注：** 主值区间的选择是**约定**，不是唯一可能的数学事实。选这几段是因为它们连续、单调、包含 $0$ 附近，并且取遍完整值域。换一段单调弧也能定义反函数，只是和教科书记号不一致。记号上建议写 $\arcsin x$、$\arccos x$、$\arctan x$，而不是 $\sin^{-1}x$——后者容易被误读成 $\frac1{\sin x}$。

## 基本恒等式

**正方向**（把函数值代回）无条件成立：

$$\sin(\arcsin x)=x\quad (x\in[-1,1]),\qquad \cos(\arccos x)=x\quad (x\in[-1,1])$$

$$\tan(\arctan x)=x\quad (x\in\mathbb R)$$

**反方向**（把角代回）只在主值区间内成立：

$$\arcsin(\sin x)=x\ \text{仅当}\ x\in\left[-\frac\pi2,\frac\pi2\right]$$

$$\arccos(\cos x)=x\ \text{仅当}\ x\in[0,\pi],\qquad \arctan(\tan x)=x\ \text{仅当}\ x\in\left(-\frac\pi2,\frac\pi2\right)$$

例如 $\arcsin(\sin\frac{5\pi}{6})=\arcsin\frac12=\frac\pi6$，而不是 $\frac{5\pi}{6}$，因为 $\frac{5\pi}{6}$ 超出了反正弦的值域。

还有几条常用的对称关系：

$$\arcsin x+\arccos x=\frac\pi2,\qquad \arcsin(-x)=-\arcsin x,\qquad \arctan(-x)=-\arctan x,\qquad \arccos(-x)=\pi-\arccos x$$

第一条这样看：设 $\theta=\arcsin x\in\left[-\frac\pi2,\frac\pi2\right]$，则 $\frac\pi2-\theta\in[0,\pi]$ 且 $\cos\left(\frac\pi2-\theta\right)=\sin\theta=x$，按反余弦的定义 $\arccos x=\frac\pi2-\theta$。

## 反正切的加法公式

令 $\alpha=\arctan u,\ \beta=\arctan v$，由正切和角公式

$$\tan(\alpha+\beta)=\frac{u+v}{1-uv}$$

但 $\alpha+\beta$ 不一定落在 $\left(-\frac\pi2,\frac\pi2\right)$ 里，所以不能直接取反正切：

$$\arctan u+\arctan v=\arctan\frac{u+v}{1-uv}+k\pi$$

其中

$$k=\begin{cases}0,&uv<1\\ 1,&uv>1\ \text{且}\ u>0,v>0\\ -1,&uv>1\ \text{且}\ u<0,v<0\end{cases}$$

当 $uv=1$ 时 $\alpha+\beta=\pm\frac\pi2$，正切无定义，公式不适用。

验算 $u=v=2$：$\arctan 2+\arctan 2\approx2.214$，而 $\arctan\frac{4}{1-4}=\arctan\left(-\frac43\right)\approx-0.927$，加 $\pi$ 才对。

> **定义批注：** 这个 $k\pi$ 修正正是"正切以 $\pi$ 为周期"和"反正切只有一个主值分支"之间的冲突。写公式时不带 $k$ 是常见的错误来源，尤其在向量夹角、控制理论里会直接算错象限。

## 回到解三角形的二义性

上一篇 SSA 情形里，$\sin B=\dfrac{b\sin A}{a}$ 给出两个候选角：$B_1=\arcsin(\cdot)$ 是主值，$B_2=\pi-B_1$ 是它的补角。$\arcsin$ 只负责给出第一个，第二个必须由"正弦在 $(0,\pi)$ 上不一一对应"这件事补出来，再用内角和与大边对大角筛选。

所以"反三角函数"不是一个新技巧，而是把之前含糊处理的"取哪个角"变成了明确的**主值约定**。

## 导数预告（先记住结论）

等学完导数，用反函数求导法则可以得到：

$$(\arcsin x)'=\frac1{\sqrt{1-x^2}},\qquad (\arccos x)'=-\frac1{\sqrt{1-x^2}},\qquad (\arctan x)'=\frac1{1+x^2}$$

几何上很直观：反函数的图像是原函数关于 $y=x$ 的镜像，斜率互为倒数。$\arcsin$ 在 $x=\pm1$ 附近斜率趋于无穷，正对应图像两端的竖直切线。这里先记住结论，证明留到导数篇。

## 常见误区

- 以为 $\arcsin(\sin x)=x$ 恒成立：只在主值区间成立。
- 把 $\sin^{-1}x$ 当成 $\frac1{\sin x}$：倒数应写 $(\sin x)^{-1}$ 或 $\csc x$。
- 记错主值区间：特别是 $\arccos$ 的值域是 $[0,\pi]$，不是 $\left[-\frac\pi2,\frac\pi2\right]$。
- 反正切加法漏掉 $k\pi$ 修正。
- SSA 只取 $\arcsin$ 的主值，漏掉补角解。

## 向前连接

反三角函数把"函数值 → 角度"这条路铺好了。接下来可以：用导数证明上面的求导公式；在复数里用 $\arctan(y/x)$ 并结合象限定义辐角（工程上直接用 `atan2`）；在积分换元中把反三角函数作为原函数出现。再往后还有双曲函数的反函数，结构和这里完全平行。
