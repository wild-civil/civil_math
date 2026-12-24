---
title: 向量与线性组合
description: 从箭头理解向量，再认识向量相加、数乘和线性组合。
stages: [高中, 本科]
branches: [线性代数, 几何]
level: 入门
studyTime: 2–3 小时
prerequisites: [坐标, 实数运算]
next: [线性相关, 向量空间, 矩阵变换]
previousArticle: geometry/pythagorean-theorem
order: 40
status: ready
references:
  - title: Jim Hefferon, Linear Algebra
    url: https://hefferon.net/linearalgebra/
    note: 免费本科教材，包含向量、线性组合、向量空间和线性映射。
  - title: OpenStax, Algebra and Trigonometry 2e, 10.8 Vectors
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/10-8-vectors
    note: 平面与空间向量的坐标表示、长度、方向角和基本运算。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 10.8 Vectors
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/10-8-vectors
    note: 先用平面和空间中的箭头熟悉向量运算。
---
:::definition[向量与线性组合]

**向量**是同时带大小与方向的量，在坐标系中记作 $\mathbf v=(v_1,\dots,v_n)$；给定向量 $\mathbf u_1,\dots,\mathbf u_k$ 与标量 $c_1,\dots,c_k$，式子 $c_1\mathbf u_1+\cdots+c_k\mathbf u_k$ 叫它们的**线性组合**，所有线性组合构成的集合叫**张成空间**。

**术语**：向量（vector）、标量（scalar）、线性组合（linear combination）、张成（span）、线性相关（linear dependence）。

:::


:::tip[交互工具]

打开[向量与线性组合实验室](/tools/vector-combination-3d/)：在 2D Tab 里用 $u+v$、$u-v$ 看平行四边形法则，再切到 3D 观察 $a\mathbf u+b\mathbf v$ 和它们张成的平面。

:::

## 先把箭头当作位移

向量既可以表示有方向和大小的量，也可以看成一组按顺序排列的坐标。线性组合就是把若干向量分别缩放后相加。

## 向量的定义与两种观点

在平面几何中，向量可以定义为具有大小和方向的有向线段。把向量的起点平移到原点后，终点坐标就给出它的坐标表示：从原点到 $(x,y)$ 的位移写成 $(x,y)$。在三维空间中相应写成 $(x,y,z)$。

另一种观点来自物理：速度、力和位移都需要大小与方向来描述；温度、质量等只有大小的量称为标量。代数中的向量还可以是矩阵、函数、多项式或数列。本篇先从实坐标空间理解，随后用抽象定义看出这些例子为何能共用同一套运算。

向量的长度（范数）在平面中定义为

$$
\|(x,y)\|=\sqrt{x^2+y^2}.
$$

这是勾股定理在坐标上的表达。零向量 $(0,0)$ 长度为 0，没有确定方向；向量与它自身相反的向量之和为零。

## 几何含义

平面向量 $\mathbf v=(2,1)$ 可以理解为“向右 2、向上 1”的位移。它不依赖起点：把箭头平移到其他位置，只要方向和长度不变，表示的仍是同一个自由向量。

<figure><img src="/images/linear-algebra/vector-combination.svg" alt="向量三倍 u 加两倍 v 得到坐标为三二的目标向量。"/><figcaption>把两个方向的位移按系数缩放，再相加，得到目标向量。</figcaption></figure>

## 向量运算

若 $\mathbf u=(u_1,u_2)$、$\mathbf v=(v_1,v_2)$，那么

$$
\mathbf u+\mathbf v=(u_1+v_1,u_2+v_2)
$$

几何上可首尾相接，也可用平行四边形法则。数乘 $k\mathbf v$ 会把长度按 $|k|$ 缩放；若 $k<0$，方向反转。

例如 $\mathbf u=(1,2)$、$\mathbf v=(3,-1)$，那么

$$
\mathbf u+\mathbf v=(4,1),\qquad 2\mathbf u-\mathbf v=(-1,5).
$$

第二个结果先把 $\mathbf u$ 放大两倍，再减去 $\mathbf v$，也就是加上 $-\mathbf v$。按坐标逐项计算和按箭头首尾相接，是同一件事的代数版和几何版。

加法有交换律和结合律：$\mathbf u+\mathbf v=\mathbf v+\mathbf u$，$(\mathbf u+\mathbf v)+\mathbf w=\mathbf u+(\mathbf v+\mathbf w)$。数乘满足分配律 $k(\mathbf u+\mathbf v)=k\mathbf u+k\mathbf v$，以及 $(k+r)\mathbf v=k\mathbf v+r\mathbf v$。这些规则保证“先缩放后相加”和“先相加后缩放”等等价变形是可靠的。

若 $k>0$，$k\mathbf v$ 与 $\mathbf v$ 同向；若 $k<0$，方向相反；若 $k=0$，结果是零向量。长度关系为 $\|k\mathbf v\|=|k|\,\|\mathbf v\|$。注意负数影响方向，但长度不能为负。

在坐标系中，向量加法相当于分别合并横向位移与纵向位移。若 $\mathbf u=(2,1)$、$\mathbf v=(-1,3)$，则 $\mathbf u+\mathbf v=(1,4)$；按箭头拼接，先向右 2、向上 1，再向左 1、向上 3，净位移正是向右 1、向上 4。

## 小案例：能否拼出目标位移？

令 $\mathbf u=(1,0)$、$\mathbf v=(0,1)$。目标向量 $(3,2)$ 可写成

$$
3\mathbf u+2\mathbf v=(3,2)
$$

这就是一个线性组合。系数告诉我们分别沿两个方向走多少。

如果两个向量指向同一条直线，能拼出的目标就受限制。例如 $\mathbf u=(1,0)$、$\mathbf v=(2,0)$ 的任意线性组合都落在横轴上，无法得到 $(0,1)$。这时说 $\mathbf u,\mathbf v$ 张成的只是横轴，而不是整个平面。

## 求系数就是解方程组

令 $\mathbf u=(1,2)$、$\mathbf v=(3,-1)$，想判断目标 $\mathbf w=(7,1)$ 能否由它们线性组合得到。设 $s\mathbf u+t\mathbf v=\mathbf w$，逐坐标比较：

$$
s+3t=7,\qquad 2s-t=1.
$$

解得 $s=1,t=2$，所以 $\mathbf w=\mathbf u+2\mathbf v$。这表明线性组合问题可以转换为线性方程组；反过来，方程组的解也可解释为组合系数。

换一个目标，例如 $\mathbf q=(1,0)$，方程变成 $s+3t=1,\;2s-t=0$，仍有唯一解。平面中两个不共线向量可以张成整个平面，而且任意目标向量有唯一的组合表示。若两个向量共线，情况就不同：它们只能张成一条直线，某些目标无解；即使有解，组合系数也可能不唯一。

## 张成、生成集合与基

向量组 $\mathbf v_1,\ldots,\mathbf v_n$ 的张成空间定义为所有线性组合构成的集合：

$$
\operatorname{span}\{\mathbf v_1,\ldots,\mathbf v_n\}=\{a_1\mathbf v_1+\cdots+a_n\mathbf v_n:a_i\in\mathbb R\}.
$$

单个非零向量张成一条过原点的直线；两个不共线平面向量张成整个平面；三个不共面的空间向量张成整个三维空间。零向量不会增加新的方向。

如果一个向量组既能张成整个空间，又不存在可删除的冗余方向，它就是一组基。平面中的标准基为 $\mathbf e_1=(1,0)$ 与 $\mathbf e_2=(0,1)$，每个 $(x,y)$ 都能唯一写成 $x\mathbf e_1+y\mathbf e_2$。基的个数称为维数；因此平面是二维，三维坐标空间是三维。

## 唯一性与线性相关

若存在不全为零的系数 $a_1,\ldots,a_n$ 使

$$
a_1\mathbf v_1+\cdots+a_n\mathbf v_n=\mathbf 0,
$$

这些向量称为线性相关。它表示至少一个向量可以由其他向量组合出来，因而存在冗余。若只有全零系数才能得到零向量，则称线性无关。

例如 $(1,0)$ 与 $(2,0)$ 线性相关，因为 $2(1,0)-(2,0)=(0,0)$。与之相对，$(1,0)$ 和 $(0,1)$ 线性无关：若 $a(1,0)+b(0,1)=(0,0)$，比较坐标只能得到 $a=b=0$。

若一个目标向量有两种不同的线性组合表示，两个表示相减便得到一组非全零系数，使向量组合为零。因此，“表示是否唯一”与“向量组是否线性无关”本质上是同一个问题。

## 更一般的定义

给定向量 $\mathbf v_1,\dots,\mathbf v_n$ 和标量 $a_1,\dots,a_n$，表达式

$$
a_1\mathbf v_1+\cdots+a_n\mathbf v_n
$$

称为这些向量的线性组合。所有可能线性组合形成的集合，是这些向量张成的空间。

> **定义批注：** 这里的“标量”在本篇默认是实数。向量空间会把“向量”和“标量”抽象出来：向量可以是多项式、矩阵或函数，只要加法与数乘满足规定的运算律。这个抽象不是换名字，而是让同一套线性组合理论能够处理不同对象。

## 为什么重要

线性组合把几何中的“方向拼接”与代数中的“解线性方程组”连接起来。线性代数会继续研究：给定一组向量，哪些方向能被拼出来？表示是否唯一？向量之间是否存在冗余？

一个目标向量的表示有时不唯一。比如 $(2,0)$ 可以写成 $2(1,0)$，也可以写成 $1(2,0)$。出现多种写法，说明给出的向量之间可能有重复信息；判断这种“重复”就是线性相关的起点。

在更抽象的线性代数中，向量不一定是平面箭头，也可以是矩阵、多项式或函数；只要满足向量加法和数乘的规则，同样可以研究线性组合。

例如两个多项式 $1$ 和 $x$ 的线性组合是 $a+bx$，它能得到所有一次以下多项式。这里的“方向”不再能画成平面箭头，但系数仍然决定如何把基本对象组合起来。

函数也能作为向量。例如所有形如 $a\cos x+b\sin x$ 的函数构成由 $\cos x,\sin x$ 张成的函数集合。数据分析中，若把每条记录写成一个坐标向量，线性组合可以表示加权合成；微分方程和信号处理中，函数也常用一组基函数的线性组合来近似。

## 练习

### 1. 计算线性组合

若 $\mathbf u=(2,-1)$、$\mathbf v=(-3,4)$，求 $2\mathbf u-\mathbf v$。

<details><summary>查看解答</summary>

$$
2\mathbf u-\mathbf v=(4,-2)-(-3,4)=(7,-6).
$$
</details>

### 2. 判断张成空间

向量 $(1,2)$ 与 $(2,4)$ 在平面中张成什么集合？说明原因。

<details><summary>查看解答</summary>

$(2,4)=2(1,2)$，两个向量共线。它们的任意线性组合都在直线 $y=2x$ 上，并且这条过原点的直线上的向量都能由 $(1,2)$ 的倍数得到。因此张成空间是一条直线，而不是整个平面。
</details>

### 3. 求表示系数

把 $(5,1)$ 写成 $(1,1)$ 与 $(2,-1)$ 的线性组合。

<details><summary>查看解答</summary>

设 $s(1,1)+t(2,-1)=(5,1)$，得 $s+2t=5$、$s-t=1$。解得 $t=\frac43$、$s=\frac73$，所以

$$
(5,1)=\frac73(1,1)+\frac43(2,-1).
$$
</details>
