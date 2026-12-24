---
title: 向量分析：从偏导到积分定理
description: 从偏导与全微分出发，建立梯度、散度、旋度与线面积分，最后用格林、斯托克斯与散度定理把微积分基本定理推广到高维。
stages: [本科]
branches: [数学分析]
level: 进阶
studyTime: 6–8 小时
prerequisites: [偏导数与全微分, 梯度与雅可比, 定积分与重积分基础, 泰勒展开]
next: [偏微分方程, 微分几何, 电磁场理论]
previousArticle: linear-algebra/matrix-calculus
order: 44
status: ready
references:
  - title: OpenStax, Calculus Volume 3, 6.1 Vector Fields
    url: https://openstax.org/books/calculus-volume-3/pages/6-1-vector-fields
    note: 向量场的定义、可视化与保守场初步。
  - title: OpenStax, Calculus Volume 3, 6.2 Line Integrals
    url: https://openstax.org/books/calculus-volume-3/pages/6-2-line-integrals
    note: 标量线积分与向量场线积分的参数化计算。
  - title: OpenStax, Calculus Volume 3, 6.5 Divergence and Curl
    url: https://openstax.org/books/calculus-volume-3/pages/6-5-divergence-and-curl
    note: 散度与旋度的定义、物理意义与恒等式。
  - title: OpenStax, Calculus Volume 3, 6.6 Surface Integrals
    url: https://openstax.org/books/calculus-volume-3/pages/6-6-surface-integrals
    note: 曲面参数化、法向量与通量积分。
  - title: OpenStax, Calculus Volume 3, 6.7 Stokes' Theorem
    url: https://openstax.org/books/calculus-volume-3/pages/6-7-stokes-theorem
    note: 斯托克斯定理的陈述与应用。
  - title: OpenStax, Calculus Volume 3, 6.8 The Divergence Theorem
    url: https://openstax.org/books/calculus-volume-3/pages/6-8-the-divergence-theorem
    note: 散度定理与通量—源的关系。
  - title: Paul's Online Math Notes — Curl and Divergence
    url: https://tutorial.math.lamar.edu/classes/calciii/CurlDivergence.aspx
    note: 散度与旋度的计算练习与保守场判别。
  - title: Paul's Online Math Notes — Line Integrals of Vector Fields
    url: https://tutorial.math.lamar.edu/Classes/CalcIII/LineIntegralsVectorFields.aspx
    note: 向量场线积分的分量形式与路径反向性质。
recommendedReading:
  - title: OpenStax, Calculus Volume 3, 6.3 Conservative Vector Fields
    url: https://openstax.org/books/calculus-volume-3/pages/6-3-conservative-vector-fields
    note: 势函数、路径无关与保守场判据。
  - title: OpenStax, Calculus Volume 3, 6.4 Green's Theorem
    url: https://openstax.org/books/calculus-volume-3/pages/6-4-greens-theorem
    note: 格林定理，平面情形的斯托克斯定理。
  - title: Paul's Online Math Notes — Calculus III
    url: https://tutorial.math.lamar.edu/Classes/CalcIII/CalcIII.aspx
    note: 多元微积分完整目录，适合按主题补练习。
  - title: Paul's Online Math Notes — Surface Integrals
    url: https://tutorial.math.lamar.edu/Classes/CalcIII/SurfaceIntegrals.aspx
    note: 曲面参数化与通量的例题化讲解。
---

## 引子：一元导数到多元世界

一元函数里，导数只有一个方向：$x$ 轴方向；几何上是切线斜率。多元函数里，自变量可以沿无数个方向变化，于是一个"导数"分裂成一族工具：

- 沿坐标轴变化 → **偏导数**；
- 沿任意方向变化 → **方向导数**；
- 所有一阶信息打包 → **梯度 / 全微分**；
- 所有二阶信息打包 → **海森矩阵**；
- 向量场自身的"变化" → **散度与旋度**；
- 沿曲线或曲面累积 → **线积分与面积分**。

贯穿全部的主线只有一句：**用线性映射局部逼近非线性对象**。在一元是切线，在多元是切平面，在向量场是雅可比矩阵。

## 与矩阵求导有什么区别？

[矩阵求导与矩阵微分](/knowledge/linear-algebra/matrix-calculus/)与本篇共享梯度、雅可比、海森和链式法则，但关注点不同：那篇回答"导数结果长什么样、怎么算"，本篇回答"导数与积分在空间里意味着什么、怎么累积"。

| 对比 | 矩阵求导与矩阵微分 | 向量分析 |
| --- | --- | --- |
| 研究对象 | 标量/向量/矩阵之间的映射 | 标量场与向量场 |
| 核心对象 | 梯度列向量、雅可比、海森、矩阵微分 | 偏导、全微分、方向导数、梯度、散度、旋度 |
| 主要工具 | 布局约定、维度规则、链式法则的矩阵乘法 | 参数化曲线/曲面、线积分、面积分、三大定理 |
| 典型应用 | 最小二乘、梯度下降、牛顿法、反向传播、EKF | 电磁场、流体、热方程、微分几何 |
| 风格 | 偏代数与计算 | 偏几何与物理 |

两篇的交叉点是**梯度、海森、雅可比与链式法则**：那篇把它们当作矩阵来算，本篇把它们当作场来解读。

## 偏导数

### 定义

对 $z=f(x,y)$，固定 $y$ 只对 $x$ 求导：

$$\frac{\partial f}{\partial x}=\lim_{h\to0}\frac{f(x+h,y)-f(x,y)}{h}$$

固定 $x$ 只对 $y$ 求导：

$$\frac{\partial f}{\partial y}=\lim_{k\to0}\frac{f(x,y+k)-f(x,y)}{k}$$

几何上，$\partial f/\partial x$ 是曲面被平面 $y=\text{常数}$ 截出的曲线在 $(x,y)$ 处的切线斜率；$\partial f/\partial y$ 同理。

### 计算规则

与一元求导完全相同，只是**把其他变量视为常数**。

**例**：$f(x,y)=x^2y+e^{xy}$。

- 对 $x$ 求偏导：$y$ 是常数，$\partial f/\partial x=2xy+ye^{xy}$；
- 对 $y$ 求偏导：$x$ 是常数，$\partial f/\partial y=x^2+xe^{xy}$。

> **定义批注：** "其他变量是常数"不等于"其他变量等于 1"。$\partial(2x_1x_2)/\partial x_1=2x_2$，不是 2——这是最常见的手算错误。

### 高阶偏导与克莱罗定理

$$f_{xx}=\frac{\partial^2f}{\partial x^2},\qquad f_{xy}=\frac{\partial^2f}{\partial y\partial x},\qquad f_{yx}=\frac{\partial^2f}{\partial x\partial y}$$

**克莱罗定理**：若 $f_{xy}$ 与 $f_{yx}$ 在点的邻域内连续，则 $f_{xy}=f_{yx}$。这就是海森矩阵在 $C^2$ 条件下对称的原因。

## 全微分与局部线性化

一元微分 $dy=f'(x)\,dx$。二元推广为

$$dz=\frac{\partial f}{\partial x}\,dx+\frac{\partial f}{\partial y}\,dy$$

一般地

$$\boxed{\mathrm df=\sum_{i=1}^n\frac{\partial f}{\partial x_i}\,\mathrm dx_i=\nabla f^{\!\top}\mathrm d\mathbf x}$$

它表示函数在点 $\mathbf x$ 处沿微小位移 $\Delta\mathbf x$ 的**线性近似增量**：

$$\Delta f\approx \mathrm df=\nabla f^{\!\top}\Delta\mathbf x$$

对应的切平面方程：

$$z-f(\mathbf x_0)\approx \nabla f(\mathbf x_0)^{\!\top}(\mathbf x-\mathbf x_0)$$

> **定义批注：** "偏导存在"不保证"可微"。充分条件是各偏导在点附近连续（$f\in C^1$）。可微性要求函数能被一个线性映射一致逼近，而偏导只检查了坐标轴方向。

## 方向导数与梯度

偏导只沿坐标轴。单位向量 $\mathbf u=(a,b)$（$a^2+b^2=1$）方向上的变化率定义为

$$D_{\mathbf u}f=\lim_{t\to0}\frac{f(\mathbf x+t\mathbf u)-f(\mathbf x)}{t}$$

若 $f$ 可微，则

$$\boxed{D_{\mathbf u}f=\nabla f\cdot\mathbf u=\nabla f^{\!\top}\mathbf u}$$

由柯西–施瓦茨不等式 $|D_{\mathbf u}f|\le\|\nabla f\|$，等号当 $\mathbf u$ 与 $\nabla f$ 同向（或反向）时取到。因此：

- 梯度方向是函数**增长最快**的方向，最大变化率为 $\|\nabla f\|$；
- 负梯度方向下降最快（梯度下降的依据）；
- 梯度与等高线（等值面）**正交**，因为沿等高线 $f$ 不变，方向导数为零。

**例**：温度场 $T(x,y)$ 中，$\nabla T$ 指向升温最快方向；等温线垂直于它。

## 多元链式法则

**情形 1：中间变量是单变量**。$z=f(x(t),y(t))$：

$$\frac{\mathrm dz}{\mathrm dt}=\frac{\partial f}{\partial x}\frac{\mathrm dx}{\mathrm dt}+\frac{\partial f}{\partial y}\frac{\mathrm dy}{\mathrm dt}=\nabla f^{\!\top}\mathbf r'(t)$$

每条路径贡献一项，路径端点相加。

**情形 2：中间变量也是多元**。$z=f(u,v),\ u=g(x,y),\ v=h(x,y)$：

$$\frac{\partial z}{\partial x}=\frac{\partial f}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial f}{\partial v}\frac{\partial v}{\partial x}$$

$$\frac{\partial z}{\partial y}=\frac{\partial f}{\partial u}\frac{\partial u}{\partial y}+\frac{\partial f}{\partial v}\frac{\partial v}{\partial y}$$

**树形图记忆**：画 $z\to u,v\to x,y$ 的分支树，从 $z$ 到目标变量的每条路径上把偏导相乘，再把所有路径相加。这正是矩阵形式的 $J_{f\circ g}=J_fJ_g$ 在分量上的展开。

## 隐函数与极值

### 隐函数求导

方程 $F(x,y,z)=0$ 在确定条件下定义 $z=z(x,y)$。两边对 $x$ 求偏导：

$$F_x+F_z\frac{\partial z}{\partial x}=0\ \Longrightarrow\ \frac{\partial z}{\partial x}=-\frac{F_x}{F_z}$$

同理 $\partial z/\partial y=-F_y/F_z$，前提是 $F_z\ne0$。

### 无条件极值

临界点满足 $\nabla f=0$。设海森矩阵 $H$ 在临界点处：

- $H$ 正定：严格极小；
- $H$ 负定：严格极大；
- $H$ 不定：鞍点；
- 半定：判据失效，要看更高阶项。

### 条件极值与拉格朗日乘数

在约束 $g(x,y)=0$ 下极值化 $f(x,y)$，构造

$$L(x,y,\lambda)=f(x,y)+\lambda g(x,y)$$

解方程组

$$\frac{\partial L}{\partial x}=0,\quad \frac{\partial L}{\partial y}=0,\quad \frac{\partial L}{\partial\lambda}=0$$

几何意义：在约束曲线上，目标函数的梯度与约束梯度平行，即 $\nabla f=\lambda\nabla g$——因为沿约束方向两者都正交于切向。

## 向量场：散度与旋度

**向量场**给空间每一点分配一个向量：$\mathbf F(x,y,z)=P\mathbf i+Q\mathbf j+R\mathbf k$。

### 散度

$$\nabla\cdot\mathbf F=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}$$

散度是标量，衡量该点的**源强度**：正表示向外发散（源），负表示向内汇聚（汇）。把 $\nabla$ 看成形式向量 $(\partial_x,\partial_y,\partial_z)$，散度就是它与 $\mathbf F$ 的"点积"。

### 旋度

$$\nabla\times\mathbf F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\ P&Q&R\end{vmatrix}=(R_y-Q_z)\mathbf i+(P_z-R_x)\mathbf j+(Q_x-P_y)\mathbf k$$

旋度是向量，衡量局部**旋转强度**与旋转轴方向。

两条基本恒等式：

$$\nabla\times(\nabla f)=\mathbf 0,\qquad \nabla\cdot(\nabla\times\mathbf F)=0$$

即"梯度的旋度为零，旋度的散度为零"——混合偏导可交换的直接后果。

:::info[换坐标系后的算子]

上面三个算子都在直角坐标下写出。换到柱坐标或球坐标后它们的样子，见[柱坐标与球坐标](/knowledge/analysis/cylindrical-and-spherical/)——那里从尺度因子统一推出梯度、散度与拉普拉斯，本文不重复。

:::

## 线积分与面积分

重积分的定义、累次积分与坐标变换基础见[重积分：二重、三重与坐标变换](/knowledge/calculus/multiple-integrals/)；有了它，这里的曲线积分与曲面积分可以看成“在低维对象上累加”。

### 标量线积分

沿曲线 $C$（参数化 $\mathbf r(t),\ a\le t\le b$）累加标量场 $f$：

$$\int_C f\,\mathrm ds=\int_a^b f(\mathbf r(t))\|\mathbf r'(t)\|\,\mathrm dt$$

若 $f=1$，得到的就是曲线长度。

### 向量场线积分（功）

$$\int_C\mathbf F\cdot\mathrm d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,\mathrm dt=\int_C P\,\mathrm dx+Q\,\mathrm dy+R\,\mathrm dz$$

物理上是力场沿路径做的功。反向路径变号：$\int_{-C}=-\int_C$。

**保守场**：若 $\mathbf F=\nabla f$，则 $\int_C\mathbf F\cdot\mathrm d\mathbf r=f(B)-f(A)$，与路径无关，只由端点决定。在单连通区域内，$\nabla\times\mathbf F=0$ 等价于保守。

### 面积分与通量

曲面 $S$ 参数化为 $\mathbf r(u,v)$，法向量 $\mathbf n=\mathbf r_u\times\mathbf r_v$。向量场的**通量**：

$$\iint_S\mathbf F\cdot\mathrm d\mathbf S=\iint_D\mathbf F(\mathbf r(u,v))\cdot(\mathbf r_u\times\mathbf r_v)\,\mathrm du\,\mathrm dv$$

通量衡量向量场穿过曲面的净流量；必须选定法向（定向）。

## 三大定理：高维的微积分基本定理

一元微积分基本定理 $\int_a^b f'=f(b)-f(a)$ 说"内部的累积由边界决定"。高维有三个版本：

**格林定理**（平面区域 $D$ 与其边界曲线 $C$）：

$$\oint_C(P\,\mathrm dx+Q\,\mathrm dy)=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm dA$$

把闭曲线上的线积分化为区域上的二重积分。

**斯托克斯定理**（曲面 $S$ 与其边界曲线 $C=\partial S$）：

$$\oint_C\mathbf F\cdot\mathrm d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathrm d\mathbf S$$

把边界上的环流化为曲面上的旋度积分。格林定理是它在平面上的特例。

**散度定理**（立体 $V$ 与其边界曲面 $S=\partial V$）：

$$\iint_S\mathbf F\cdot\mathrm d\mathbf S=\iiint_V(\nabla\cdot\mathbf F)\,\mathrm dV$$

把闭曲面上的通量化为体积内的散度积分。

> **定义批注：** 三者共享同一个模式：$\int_{\partial M}\omega=\int_M \mathrm d\omega$。边界上的积分等于内部"导数"的积分。广义斯托克斯定理用微分形式把这三个定理和微积分基本定理统一成一个公式。

## 常见误区

- 求偏导时把"其他变量是常数"当成"等于 1"；
- 认为偏导存在就一定可微：还需要偏导连续等充分条件；
- 把梯度当成行向量，和雅可比转置关系搞混；
- 线积分不看参数化方向，忘记反向变号；
- 通量积分忘记选法向，或曲面未定向；
- 混淆散度（标量，源强度）与旋度（向量，旋转强度）；
- 三大定理忘记"边界"条件，把开放曲线/曲面直接套进去。

## 知识脉络

1. 偏导数 → 沿坐标轴的变化率；
2. 全微分 → 所有一阶信息打包成线性映射；
3. 方向导数 → 沿任意方向，公式 $D_{\mathbf u}f=\nabla f\cdot\mathbf u$；
4. 梯度 → 最速上升方向，垂直等值线；
5. 链式法则 → 路径相乘、终点相加，矩阵形式 $J_{f\circ g}=J_fJ_g$；
6. 隐函数与极值 → $-F_x/F_z$、拉格朗日乘数；
7. 向量场 → 散度（源）、旋度（涡）；
8. 线积分与面积分 → 沿曲线/曲面累积；
9. 格林 / 斯托克斯 / 散度定理 → 边界积分 = 内部微分的积分。

## 练习

1. $f=x^2y+e^{xy}$，求两个偏导。
2. $F(x,y,z)=x^2+y^2+z^2-1$，求 $\partial z/\partial x$。
3. $\mathbf F=(y,-x,0)$，求散度与旋度。
4. 说明为什么保守场线积分与路径无关。
5. 写出散度定理并解释含义。

<details><summary>查看答案</summary>

1. $f_x=2xy+ye^{xy}$，$f_y=x^2+xe^{xy}$。

2. $-F_x/F_z=-2x/(2z)=-x/z$。

3. $\nabla\cdot\mathbf F=0$；$\nabla\times\mathbf F=(0,0,-2)$。

4. $\mathbf F=\nabla f$ 时 $\int_C\mathbf F\cdot\mathrm d\mathbf r=f(B)-f(A)$，只依赖端点。

5. $\iint_{\partial V}\mathbf F\cdot\mathrm d\mathbf S=\iiint_V\nabla\cdot\mathbf F\,\mathrm dV$：穿出边界的净流量等于体积内所有源的总和。

</details>

## 向前连接

- **术语辨析**：「齐次/非齐次」「线性/非线性」「次/幂/阶」的统一说明，见[概念辨析：齐次、线性、次、幂与阶](/knowledge/foundations/classification-terms/)。

- **偏微分方程**：热方程与波动方程的推导直接依赖散度定理；
- **微分几何**：第一、第二基本形式把梯度与曲率推广到曲面；
- **电磁场理论**：麦克斯韦方程组的积分形式与微分形式，正是斯托克斯与散度定理的应用。
