---
title: 勾股定理
description: 从直角三角形边长关系出发，理解勾股定理、面积解释和一个经典应用。
stages: [初中, 高中]
branches: [几何, 数与运算]
level: 基础
studyTime: 2 小时
prerequisites: [平方, 面积, 直角三角形]
next: [勾股定理的逆定理, 距离公式, 圆锥曲线]
nextArticle: linear-algebra/vectors-and-linear-combinations
previousArticle: geometry/similar-triangles
order: 24
status: ready
references:
  - title: OpenStax, Prealgebra 2e, 9.3 Use Properties of Angles, Triangles, and the Pythagorean Theorem
    url: https://openstax.org/books/prealgebra-2e/pages/9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem
    note: 直角三角形、勾股定理和逆定理的入门讲解。
recommendedReading:
  - title: OpenStax, Contemporary Mathematics, 10.8 Right Triangle Trigonometry
    url: https://openstax.org/books/contemporary-mathematics/pages/10-8-right-triangle-trigonometry
    note: 继续学习特殊直角三角形和三角比。
---

## 先从直角边和斜边说起

在直角三角形中，两条直角边的平方和，等于斜边的平方。

## 基础定义与记号

设直角三角形的两条直角边长为 $a,b$，斜边长为 $c$，那么

$$a^2+b^2=c^2$$

斜边是直角所对的边，也是三边中最长的一边。公式只适用于直角三角形。

> **定义批注：** 这条关系依赖欧氏平面几何中的直角。非直角三角形不能直接套用 $a^2+b^2=c^2$；需要额外条件或改用余弦定理。见 [OpenStax 对勾股定理的介绍](https://openstax.org/books/prealgebra-2e/pages/9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem)。

## 面积含义

在每条边上分别作正方形，它们的面积依次是 $a^2,b^2,c^2$。勾股定理说明：两条直角边上正方形的面积之和，恰好等于斜边上正方形的面积。

<figure><img src="/images/geometry/pythagorean-areas.svg" alt="三比四比五直角三角形和对应面积为九、十六、二十五的方块。"/><figcaption>以 3、4、5 为边长时，三边上的正方形面积恰为 9、16、25。</figcaption></figure>

这不是说两条短边长度相加等于斜边，而是**边长的平方**满足这个关系。

## 小案例：梯子靠墙

一架长 5 米的梯子靠在墙上，梯脚离墙 3 米。墙上接触点离地多高？墙、地面和梯子组成直角三角形，梯子是斜边：

$$3^2+h^2=5^2$$

所以 $h^2=16$。高度是正数，因此 $h=4$ 米。

列式之前，先把场景翻译成图形：墙和地面垂直，形成直角；梯子连接墙上的接触点与地面上的梯脚，因此梯子是斜边。若把 5 米误当成直角边，方程就会列错。求出 4 后，可以顺手检查 $3^2+4^2=9+16=25=5^2$。

## 为什么这个关系成立？相似三角形证明

在直角三角形的直角顶点向斜边作高，斜边被分成两段，长度记作 $m,n$。小三角形与原三角形相似。由对应边成比例可得

$$a^2=c\,m,\qquad b^2=c\,n$$

把两式相加，并用 $m+n=c$：

$$a^2+b^2=c(m+n)=c^2$$

所以 $a^2+b^2=c^2$。这份证明用到了相似三角形；面积拼图则提供另一种直观理解。两者讲的是同一个定理，但逻辑依据不同。

## 反过来判断

如果三角形三边长为正数 $a,b,c$，且 $a\le b<c$，并满足 $a^2+b^2=c^2$，那么这个三角形是直角三角形，直角对着边 $c$。这是勾股定理的逆定理。

例如边长为 5、12、13，因为 $5^2+12^2=25+144=169=13^2$，所以它是直角三角形。判断时要先确认 13 是最长边，再把两条较短边的平方相加。

## 常见误区

- 不要把公式写成 $a+b=c$。
- 使用时要先识别哪条边是斜边；它必须是直角所对的最长边。
- 求长度时取符合几何意义的正根。
- 勾股定理适用于平面欧氏几何中的直角三角形；换到球面等几何里，关系会改变。

## 向前连接

把坐标平面上两点的横向、纵向差看作直角边，就得到距离公式：

$$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$
