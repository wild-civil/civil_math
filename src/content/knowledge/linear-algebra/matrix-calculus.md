---
title: 矩阵求导与矩阵微分
description: 系统整理梯度、雅可比、海森矩阵与矩阵微分，统一列向量约定，落到最小二乘、反向传播与扩展卡尔曼滤波的线性化。
stages: [本科]
branches: [线性代数, 应用数学, 优化]
level: 进阶
studyTime: 5–7 小时
prerequisites: [向量与线性组合, 多元微积分基础, 偏导数与全微分, Taylor 展开]
next: [向量分析, 最优化方法, 扩展卡尔曼滤波, 深度学习反向传播]
previousArticle: applied-math/ode-and-numerics
nextArticle: analysis/vector-calculus
order: 43
status: ready
references:
  - title: The Matrix Cookbook
    url: https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf
    note: 矩阵微分与常用恒等式的速查手册，适合作为公式索引。
  - title: Stanford CS229 — Linear Algebra Review and Reference
    url: http://cs229.stanford.edu/section/cs229-linalg.pdf
    note: 机器学习视角的矩阵与向量记号约定，梯度采用列向量形式。
  - title: CS231n — Backpropagation, Intuitions
    url: https://cs231n.github.io/optimization-2/
    note: 用计算图解释链式法则与反向传播，帮助理解雅可比相乘的维度。
  - title: OpenStax, Calculus Volume 3, 6.5 Divergence and Curl
    url: https://openstax.org/books/calculus-volume-3/pages/6-5-divergence-and-curl
    note: 对照多元求导的另一组工具（散度、旋度），说明梯度在其中的位置。
recommendedReading:
  - title: OpenStax, Calculus Volume 2, 6.3 Taylor and Maclaurin Series
    url: https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series
    note: 海森矩阵出现在二阶泰勒展开中，这里复习余项与多项式近似。
  - title: Paul's Online Math Notes — Calculus III
    url: https://tutorial.math.lamar.edu/Classes/CalcIII/CalcIII.aspx
    note: 偏导数、方向导数与多元链式法则的练习来源。
---

## 引子：一张表看清四种"求导"

一元求导只有一种：$f:\mathbb R\to\mathbb R$，导数 $f'(x)$ 还是一个实数。进入向量与矩阵后，输入和输出都可能是标量、向量或矩阵，导数就变成了不同形状的对象。

| 输入 → 输出 | 结果叫什么 | 形状 | 典型用途 |
| --- | --- | --- | --- |
| 标量 → 标量 | 导数 | 标量 | 一元微积分 |
| 向量 → 标量 | 梯度（gradient） | $n\times1$ 列向量 | 优化、最小二乘 |
| 向量 → 向量 | 雅可比（Jacobian） | $m\times n$ 矩阵 | 非线性系统线性化、EKF |
| 向量 → 向量（二阶） | 海森（Hessian） | $n\times n$ 矩阵 | 牛顿法、曲率判断 |
| 矩阵 → 标量 | 矩阵导数 / 微分 | 同输入形状 | 机器学习、统计量推导 |

这一篇的目标不是背公式表，而是把**形状规律**和**链式法则**讲清楚：只要维度对得上，公式自己就能推出来。

> **与[向量分析](/knowledge/analysis/vector-calculus/)有什么区别？** 本篇研究的是"导数作为一个代数对象怎么算、怎么排布"：梯度、雅可比、海森的形状，矩阵微分，链式法则的矩阵乘法，落在最小二乘与 EKF。向量分析研究的是"这些导数在空间里意味着什么"：标量场与向量场的方向导数、梯度、散度、旋度、线面积分和积分定理。两篇在**梯度、海森、雅可比与链式法则**处交叉，但一个偏代数与计算，一个偏几何与物理。

## 先统一约定：列向量梯度

不同教材对"梯度是行还是列"有不同约定，混用会导致维度灾难。本站统一采用**分母布局（denominator-layout）**：

- 向量 $\mathbf x\in\mathbb R^n$ 一律是**列向量**；
- 标量函数 $f(\mathbf x)$ 的梯度是**列向量**：

$$\nabla_{\mathbf x}f=\frac{\partial f}{\partial\mathbf x}=\begin{bmatrix}\partial f/\partial x_1\\ \vdots\\ \partial f/\partial x_n\end{bmatrix}$$

- 向量函数 $\mathbf y=\mathbf f(\mathbf x)\in\mathbb R^m$ 的雅可比是 $m\times n$：第 $i$ 行第 $j$ 列是 $\partial y_i/\partial x_j$。

> **定义批注：** 在分子布局（numerator-layout）里梯度写成 $1\times n$ 行向量，雅可比是 $n\times m$。两者只差转置，但和矩阵相乘时顺序完全不同。读论文或库文档时先看约定。这里选列向量梯度，因为最小二乘与 EKF 的公式在这个约定下最顺。

梯度与雅可比的关系：若 $f:\mathbb R^n\to\mathbb R$，它的雅可比按定义是 $1\times n$ 的行向量，而梯度是它的转置：

$$\nabla f=J_f^{\!\top}$$

## 梯度：标量对向量求导

### 定义与计算

设 $f(\mathbf x)=f(x_1,\dots,x_n)$，对每个分量求偏导再排成列向量。

**例**：$f(\mathbf x)=x_1^2+3x_2^2$，求 $\nabla f$。

- 对 $x_1$ 求偏导时把 $x_2$ 当常数：$\partial f/\partial x_1=2x_1$；
- 对 $x_2$ 求偏导时把 $x_1$ 当常数：$\partial f/\partial x_2=6x_2$。

$$\nabla f=\begin{bmatrix}2x_1\\6x_2\end{bmatrix}$$

> **定义批注：** 求偏导时"其他变量是常数"不等于"其他变量等于 1"。常见错误是把 $2x_1x_2$ 对 $x_1$ 的偏导写成 $2$ 而不是 $2x_2$。

### 几何意义

梯度指向函数增长最快的方向，模长 $\|\nabla f\|$ 是该方向上的最大变化率；梯度垂直于等高线（等值面）。

对 $f(\mathbf x)=x_1^2+x_2^2$，在 $\mathbf x=(3,4)$ 处

$$\nabla f=\begin{bmatrix}6\\8\end{bmatrix}$$

所以从 $(3,4)$ 出发，沿 $[6,8]^\top$ 方向走，函数增长最快；沿负梯度方向走，函数下降最快——这就是梯度下降。

### 方向导数

单位向量 $\mathbf u$ 方向上的变化率：

$$D_{\mathbf u}f=\nabla f^{\!\top}\mathbf u$$

由柯西–施瓦茨不等式，$|D_{\mathbf u}f|\le\|\nabla f\|$，等号在 $\mathbf u$ 与梯度同向时取到。这把"梯度是最大增长方向"从直观变成了公式。

## 雅可比：向量对向量求导

设 $\mathbf y=\mathbf f(\mathbf x)$，$\mathbf x\in\mathbb R^n$，$\mathbf y\in\mathbb R^m$：

$$J=\frac{\partial\mathbf y}{\partial\mathbf x}=\begin{bmatrix}\partial y_1/\partial x_1&\cdots&\partial y_1/\partial x_n\\ \vdots&\ddots&\vdots\\ \partial y_m/\partial x_1&\cdots&\partial y_m/\partial x_n\end{bmatrix}$$

**形状口诀**：行数 = 输出维度，列数 = 输入维度。$m\times n$。

**例**：

$$\begin{cases}y_1=x_1^2+x_2\\y_2=x_1+x_2^2\end{cases}\quad\Longrightarrow\quad J=\begin{bmatrix}2x_1&1\\1&2x_2\end{bmatrix}$$

### 局部线性化

雅可比的几何意义是**输入微小变化到输出微小变化的线性映射**：

$$d\mathbf y=J\,d\mathbf x$$

$$\mathbf f(\mathbf x+\Delta\mathbf x)\approx\mathbf f(\mathbf x)+J(\mathbf x)\Delta\mathbf x$$

这正是多元泰勒展开的一阶形式，也是"局部线性化"的统一表达。

> **定义批注：** 雅可比是**工作点处**的线性映射，$\mathbf x$ 变了 $J$ 也要重算。把它当成全局常数是常见错误。

## 海森矩阵：二阶信息

标量函数 $f:\mathbb R^n\to\mathbb R$ 的二阶导数排成海森矩阵：

$$H=\nabla^2f=\begin{bmatrix}\partial^2f/\partial x_1^2&\cdots&\partial^2f/\partial x_1\partial x_n\\ \vdots&\ddots&\vdots\\ \partial^2f/\partial x_n\partial x_1&\cdots&\partial^2f/\partial x_n^2\end{bmatrix}$$

若二阶偏导连续（$f\in C^2$），由克莱罗定理 $H$ 对称。

二阶泰勒展开：

$$f(\mathbf x+\Delta\mathbf x)\approx f(\mathbf x)+\nabla f^{\!\top}\Delta\mathbf x+\frac12\Delta\mathbf x^{\!\top}H\Delta\mathbf x$$

在临界点 $\nabla f=0$ 处，二次型 $\Delta\mathbf x^{\!\top}H\Delta\mathbf x$ 的符号决定极值类型：

- $H$ 正定：严格极小；
- $H$ 负定：严格极大；
- $H$ 不定：鞍点；
- 半定：需要更高阶项判断。

**例**：$f=x_1^2+2x_1x_2+3x_2^2$，$\nabla f=[2x_1+2x_2,\ 2x_1+6x_2]^\top$，$H=\begin{bmatrix}2&2\\2&6\end{bmatrix}$，顺序主子式 $2>0$、$\det H=8>0$，正定，原点是严格极小点。

## 矩阵微分：不展开分量也能求导

矩阵微分的思路是把微分号 $\mathrm d$ 当作线性算子，利用三条规则：

- 线性：$\mathrm d(A+B)=\mathrm dA+\mathrm dB$；
- 乘积：$\mathrm d(XY)=(\mathrm dX)Y+X(\mathrm dY)$；
- 转置与迹与微分可交换：$\mathrm d(X^\top)=(\mathrm dX)^\top$，$\mathrm d\,\mathrm{tr}(X)=\mathrm{tr}(\mathrm dX)$。

常用恒等式：

$$\mathrm d\,\mathrm{tr}(AX)=\mathrm{tr}(A\,\mathrm dX),\qquad \mathrm d(AXB)=A(\mathrm dX)B$$

$$\mathrm d\det(X)=\det(X)\,\mathrm{tr}(X^{-1}\mathrm dX),\qquad \mathrm dX^{-1}=-X^{-1}(\mathrm dX)X^{-1}$$

### 例：最小二乘的梯度

目标函数

$$J(\mathbf w)=\frac12\|\mathbf y-X\mathbf w\|^2=\frac12\mathbf r^\top\mathbf r,\qquad \mathbf r=\mathbf y-X\mathbf w$$

取微分：

$$\mathrm dJ=\mathbf r^\top\mathrm d\mathbf r=\mathbf r^\top(-X\,\mathrm d\mathbf w)=-(\mathbf r^\top X)\mathrm d\mathbf w$$

按 $\mathrm dJ=(\nabla J)^\top\mathrm d\mathbf w$ 读出

$$\boxed{\nabla_{\mathbf w}J=-X^\top\mathbf r=X^\top(X\mathbf w-\mathbf y)}$$

令梯度为零得到正规方程 $X^\top X\mathbf w=X^\top\mathbf y$。整个推导没有展开任何分量。

## 链式法则：形状对上就能连

### 标量复合

若 $\mathbf u=\mathbf g(\mathbf x)$，$f=f(\mathbf u)$，则

$$\nabla_{\mathbf x}f=J_{\mathbf g}^{\!\top}\nabla_{\mathbf u}f$$

维度检查：$J_{\mathbf g}$ 是 $m\times n$，转置 $n\times m$，乘 $m\times1$ 梯度，得 $n\times1$，正确。

### 向量复合

若 $\mathbf y=\mathbf f(\mathbf u)$、$\mathbf u=\mathbf g(\mathbf x)$，则

$$J_{\mathbf f\circ\mathbf g}=J_{\mathbf f}\,J_{\mathbf g}$$

维度：$(m\times k)(k\times n)=m\times n$。**顺序不能反**——先算内层还是外层，由矩阵乘法维度强制决定。

### 反向传播就是链式法则

神经网络里每一层是一个仿射变换加激活：

$$\mathbf z^{(l)}=W^{(l)}\mathbf a^{(l-1)}+\mathbf b^{(l)},\qquad \mathbf a^{(l)}=\sigma(\mathbf z^{(l)})$$

损失 $L$ 对第 $l$ 层参数的梯度，就是从输出梯度开始，逐层乘雅可比并累积：

$$\delta^{(l)}=(W^{(l+1)})^{\!\top}\delta^{(l+1)}\odot\sigma'(\mathbf z^{(l)})$$

其中 $\odot$ 是逐元素乘。反向传播没有新数学，只是把 $J_{\mathbf f}^{\!\top}\nabla L$ 按层复用。

## 应用：从优化到状态估计

**梯度下降**：$\theta\leftarrow\theta-\eta\nabla L(\theta)$；一阶信息，步长靠学习率控制。

**牛顿法**：$\theta\leftarrow\theta-H^{-1}\nabla L$；二阶信息，收敛快但要求 $H$ 正定且可逆。两者的差别正是泰勒展开保留到一阶还是二阶。

**最小二乘与卡尔曼滤波**：定义加权目标

$$J(\mathbf x)=\frac12\mathbf r^\top R^{-1}\mathbf r$$

则

$$\nabla_{\mathbf x}J=J_{\mathbf r}^{\!\top}R^{-1}\mathbf r$$

其中 $J_{\mathbf r}=\partial\mathbf r/\partial\mathbf x$ 是残差对状态的雅可比。

**扩展卡尔曼滤波（EKF）**：非线性系统

$$\mathbf x_k=f(\mathbf x_{k-1},\mathbf u_k)+\mathbf w_k,\qquad \mathbf z_k=h(\mathbf x_k)+\mathbf v_k$$

在当前估计处线性化：

$$F_k=\left.\frac{\partial f}{\partial\mathbf x}\right|_{\hat{\mathbf x}_{k-1}},\qquad H_k=\left.\frac{\partial h}{\partial\mathbf x}\right|_{\hat{\mathbf x}_k}$$

协方差预测 $\mathbf P_k^-=F_k\mathbf P_{k-1}^+F_k^\top+\mathbf Q_k$。这里的 $F_k,H_k$ 就是上面定义的雅可比；矩阵求导把非线性滤波变成了线性代数。

## 常见误区

- 混用行/列梯度约定：同一公式在不同约定下差一个转置。
- 雅可比维度写反：记住"行输出、列输入"。
- 把梯度当成"对时间求导"：那是 $\mathrm d\mathbf x/\mathrm dt$，不是 $\nabla f$。
- 链式法则矩阵顺序写反：$J_{f\circ g}=J_fJ_g$，内层在右。
- 求偏导时把"其他变量是常数"误当成"等于 1"。
- 海森矩阵不对称就直接用极值判据：先确认 $C^2$。
- 把 $\det X$ 的导数写成 $\det(X)X^{-1}$：正确形式是 $\det(X)\mathrm{tr}(X^{-1}\mathrm dX)$，标量对矩阵的梯度为 $\det(X)(X^{-1})^\top$。

## 知识脉络

1. 四种输入输出类型 → 梯度、雅可比、海森、矩阵导数；
2. 统一列向量约定，梯度是 $n\times1$，雅可比是 $m\times n$；
3. 梯度给最速上升方向，方向导数由内积给出；
4. 雅可比给局部线性映射，$\mathrm d\mathbf y=J\,\mathrm d\mathbf x$；
5. 海森来自二阶泰勒展开，决定临界点类型；
6. 矩阵微分用乘积/迹/行列式规则，不展开分量；
7. 链式法则 $J_{f\circ g}=J_fJ_g$，反向传播是它的工程实现；
8. 落到最小二乘、牛顿法与 EKF 的 $F/H$ 线性化。

## 练习

<details><summary>参考答案</summary>

1. $f=3x_1^2+2x_2^2$，求梯度。
   $\nabla f=[6x_1,\ 4x_2]^\top$。

2. $f=x_1^2+2x_1x_2+3x_2^2$，求梯度与海森。
   $\nabla f=[2x_1+2x_2,\ 2x_1+6x_2]^\top$，$H=\begin{bmatrix}2&2\\2&6\end{bmatrix}$。注意 $\partial(2x_1x_2)/\partial x_1=2x_2$，不是 2。

3. $y_1=x_1^2+x_1x_2,\ y_2=x_1x_2+x_2^2$，求雅可比。
   $J=\begin{bmatrix}2x_1+x_2&x_1\\x_2&x_1+2x_2\end{bmatrix}$。

4. 输入 6 维、输出 3 维，雅可比维度？
   $3\times6$。

5. 梯度描述什么？
   A. 函数增长最快的方向。梯度由各分量偏导组成，几何意义是最速上升方向；不是对时间的变化率。

</details>

## 向前连接

- **向量分析**：梯度放进向量场，与散度、旋度并列；
- **最优化方法**：梯度下降、牛顿法、拟牛顿法的统一视角；
- **扩展卡尔曼滤波与惯导**：$F/H$ 雅可比是误差传播与量测更新的核心；
- **自动微分**：反向模式自动微分把这里的链式法则变成可执行程序。

<details><summary>脚注：与向量分析的分工</summary>

矩阵求导回答"导数结果长什么样、怎么算"；向量分析回答"导数与积分在空间里意味着什么、怎么累积"。

</details>
