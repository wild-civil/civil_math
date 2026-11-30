---
title: 向量与线性组合
description: 从箭头理解向量，再认识向量相加、数乘和线性组合。
stages: [高中, 本科]
branches: [几何, 线性代数]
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
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 10.8 Vectors
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/10-8-vectors
    note: 先用平面和空间中的箭头熟悉向量运算。
---

## 先把箭头当作位移

向量既可以表示有方向和大小的量，也可以看成一组按顺序排列的坐标。线性组合就是把若干向量分别缩放后相加。

## 几何含义

平面向量 $\mathbf v=(2,1)$ 可以理解为“向右 2、向上 1”的位移。它不依赖起点：把箭头平移到其他位置，只要方向和长度不变，表示的仍是同一个自由向量。

<figure><img src="/images/linear-algebra/vector-combination.svg" alt="向量三倍 u 加两倍 v 得到坐标为三二的目标向量。"/><figcaption>把两个方向的位移按系数缩放，再相加，得到目标向量。</figcaption></figure>

## 向量运算

若 $\mathbf u=(u_1,u_2)$、$\mathbf v=(v_1,v_2)$，那么

$$\mathbf u+\mathbf v=(u_1+v_1,u_2+v_2)$$

几何上可首尾相接，也可用平行四边形法则。数乘 $k\mathbf v$ 会把长度按 $|k|$ 缩放；若 $k<0$，方向反转。

例如 $\mathbf u=(1,2)$、$\mathbf v=(3,-1)$，那么

$$\mathbf u+\mathbf v=(4,1),\qquad 2\mathbf u-\mathbf v=(-1,5).$$

第二个结果先把 $\mathbf u$ 放大两倍，再减去 $\mathbf v$，也就是加上 $-\mathbf v$。按坐标逐项计算和按箭头首尾相接，是同一件事的代数版和几何版。

## 小案例：能否拼出目标位移？

令 $\mathbf u=(1,0)$、$\mathbf v=(0,1)$。目标向量 $(3,2)$ 可写成

$$3\mathbf u+2\mathbf v=(3,2)$$

这就是一个线性组合。系数告诉我们分别沿两个方向走多少。

如果两个向量指向同一条直线，能拼出的目标就受限制。例如 $\mathbf u=(1,0)$、$\mathbf v=(2,0)$ 的任意线性组合都落在横轴上，无法得到 $(0,1)$。这时说 $\mathbf u,\mathbf v$ 张成的只是横轴，而不是整个平面。

## 更一般的定义

给定向量 $\mathbf v_1,\dots,\mathbf v_n$ 和标量 $a_1,\dots,a_n$，表达式

$$a_1\mathbf v_1+\cdots+a_n\mathbf v_n$$

称为这些向量的线性组合。所有可能线性组合形成的集合，是这些向量张成的空间。

> **定义批注：** 这里的“标量”在本篇默认是实数。向量空间会把“向量”和“标量”抽象出来：向量可以是多项式、矩阵或函数，只要加法与数乘满足规定的运算律。这个抽象不是换名字，而是让同一套线性组合理论能够处理不同对象。

## 为什么重要

线性组合把几何中的“方向拼接”与代数中的“解线性方程组”连接起来。线性代数会继续研究：给定一组向量，哪些方向能被拼出来？表示是否唯一？向量之间是否存在冗余？

一个目标向量的表示有时不唯一。比如 $(2,0)$ 可以写成 $2(1,0)$，也可以写成 $1(2,0)$。出现多种写法，说明给出的向量之间可能有重复信息；判断这种“重复”就是线性相关的起点。

在更抽象的线性代数中，向量不一定是平面箭头，也可以是矩阵、多项式或函数；只要满足向量加法和数乘的规则，同样可以研究线性组合。

例如两个多项式 $1$ 和 $x$ 的线性组合是 $a+bx$，它能得到所有一次以下多项式。这里的“方向”不再能画成平面箭头，但系数仍然决定如何把基本对象组合起来。
