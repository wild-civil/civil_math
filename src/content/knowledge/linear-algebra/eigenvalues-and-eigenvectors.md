---
title: 特征值与特征向量：寻找不改变方向的向量
description: 从“矩阵把哪些方向只拉伸不转向”出发，讲清特征值与特征向量的定义、特征多项式、对角化条件与对称矩阵谱定理，并落到矩阵幂、马尔可夫稳态、微分方程组与主成分分析。
stages: [本科]
branches: [线性代数]
level: 进阶
studyTime: 5–6 小时
prerequisites: [向量与线性组合, 矩阵与线性方程组, 多项式、方程与零点, 复数与复平面]
next: [正交投影与最小二乘, 线性空间与线性映射, 常微分方程与数值方法, 矩阵求导与矩阵微分]
previousArticle: linear-algebra/matrices-and-systems
nextArticle: linear-algebra/orthogonality-and-least-squares
order: 67
status: ready
references:
  - title: MIT OCW 18.06 Linear Algebra (Gilbert Strang)
    url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
    note: 线性代数经典公开课，特征值、对角化、对称矩阵与正定性讲得最直观。
  - title: LibreTexts — Linear Algebra
    url: https://math.libretexts.org/Bookshelves/Linear_Algebra
    note: 多本开放线性代数教材的入口，可按需查阅特征值与对角化的例题和习题。
  - title: MIT OCW 18.065 Matrix Methods in Data Analysis, Signal Processing, and Machine Learning
    url: https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/
    note: 把特征值、SVD 与最小二乘用到数据分析和信号处理中的进阶课程。
recommendedReading:
  - title: MIT OCW 18.06SC Linear Algebra (recitations and problem solving)
    url: https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/
    note: 配合 18.06 的习题课，适合把对角化和特征值计算练熟。
---

## 引子：矩阵在哪些方向上“只拉伸，不转向”

把一个矩阵 $A$ 看成一个线性变换：它把平面上的每个向量 $v$ 送到 $Av$。大多数向量被送走后方向会改变，但总有一些特殊方向，$Av$ 仍然落在 $v$ 所在的直线上——只是长度可能被拉伸或压缩：

$$Av=\lambda v.$$

例如矩阵 $\begin{bmatrix}2&1\\1&2\end{bmatrix}$ 把 $(1,1)$ 送到 $(3,3)$，把 $(1,-1)$ 送到 $(1,-1)$。沿这两个方向，变换没有“扭”动，只是分别放大 $3$ 倍和保持不动。这两个方向就是**特征向量**，对应的倍数 $3$ 和 $1$ 就是**特征值**。

找到这些方向，等于找到了矩阵最“听话”的坐标轴：在这个坐标系里，矩阵是对角的，幂、指数、微分方程都会被极大简化。本文从定义出发，讲清怎样求特征值、什么时候能对角化，以及为什么它几乎出现在线性代数的所有应用里。

## 读前须知：符号与基础术语

这一篇会频繁用到线性代数的基本记号。第一次读不必背，遇到时回来查即可。

**数域与向量**
- $\mathbb R$ 是实数集，$\mathbb C$ 是复数集；$\mathbb R^n$ 表示 $n$ 个实数组成的有序数组（通常写成列向量）
  $$v=\begin{bmatrix}v_1\\ \vdots\\ v_n\end{bmatrix},\qquad v_i\in\mathbb R.$$
  $\mathbb R^2$ 是平面，$\mathbb R^3$ 是三维空间；$n$ 维空间可以想成“有 $n$ 个独立方向”的空间。
- $A\in M_{n\times n}(\mathbb R)$ 表示 $n$ 行 $n$ 列的实矩阵，简称 **$n$ 阶实方阵**。$A^\top$ 是转置，$I$ 是单位矩阵，$0$ 表示零向量或零矩阵（由上下文判断）。
- $\det A$ 是行列式，$\operatorname{tr}A$ 是迹（主对角线元素之和）；$A$ 可逆（非奇异）指存在 $A^{-1}$ 使 $AA^{-1}=I$，否则称奇异。
- $\in$ 表示“属于”，$\subseteq$ 表示“包含于”，$\varnothing$ 是空集；$\lambda$ 是希腊字母 lambda，常用来表示特征值，下标 $i,j$ 表示分量编号。

**会反复出现的子空间**
- **齐次方程**：右端为 $0$ 的线性方程组 $Ax=0$。它的解集称为 $A$ 的**零空间**（null space），也叫**核**：
  $$\ker A=\{x\in\mathbb R^n:Ax=0\}.$$
  零空间对加法与数乘封闭，维数称为**零化度**（nullity）。
- **列空间** $\operatorname{col}A=\{Ax:x\in\mathbb R^n\}$ 是 $A$ 的所有列向量张成的子空间，其维数称为**秩** $\operatorname{rank}A$。
- **秩–零化度定理**：对 $n$ 阶方阵 $A$，
  $$\dim\ker A+\operatorname{rank}A=n.$$
- **张成与基**：$\operatorname{span}(v_1,\dots,v_k)$ 是这些向量所有线性组合的集合；若 $v_1,\dots,v_k$ 线性无关且张成子空间 $W$，则称它们为 $W$ 的一组基，$k$ 为 $\dim W$。
- **特征空间**：对特征值 $\lambda$，
  $$E_\lambda=\ker(A-\lambda I)=\{v:Av=\lambda v\}$$
  是齐次方程组 $(A-\lambda I)v=0$ 的解集，也就是属于 $\lambda$ 的全部特征向量加上零向量。$E_\lambda$ 的维数称为 $\lambda$ 的**几何重数**；$\lambda$ 作为特征多项式根的重数称为**代数重数**。

特征值不是凭空出现的数：它同时是“特征多项式 $\det(A-\lambda I)=0$ 的根”与“$(A-\lambda I)$ 的零空间非零”两个条件的交点。后面的对角化与微分方程稳定性，都建立在这几个子空间的维数关系上。

## 定义与特征多项式

:::definition[特征值与特征向量]

设 $A$ 是 $n\times n$ 方阵。若存在数 $\lambda$（实数或复数）与非零向量 $v\in\mathbb R^n$（或 $\mathbb C^n$）使

$$Av=\lambda v,$$

则称 $\lambda$ 为 $A$ 的**特征值**，$v$ 为属于 $\lambda$ 的**特征向量**。

:::

把 $Av=\lambda v$ 改写为 $(A-\lambda I)v=0$。要让这个齐次方程组有非零解，系数矩阵必须奇异，即

$$\det(A-\lambda I)=0.$$

左边是关于 $\lambda$ 的 $n$ 次多项式，称为 $A$ 的**特征多项式**。因此：

- 在复数域上，$n$ 阶方阵恰有 $n$ 个特征值（按重数计）；
- 特征值是特征多项式的根，可能重复、可能是复数；
- 特征向量不能是零向量，因为 $A\cdot0=0$ 对任意 $\lambda$ 都成立，没有信息。

### 两个立刻可用的恒等式

展开特征多项式可以读出：

$$\sum_{i=1}^n\lambda_i=\operatorname{tr}(A),\qquad \prod_{i=1}^n\lambda_i=\det(A).$$

前者是**迹**（主对角线元素之和），后者是行列式。它们是检查特征值计算是否出错的快捷方式。

**例**：$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$。特征多项式

$$\det\begin{bmatrix}2-\lambda&1\\1&2-\lambda\end{bmatrix}=(2-\lambda)^2-1=\lambda^2-4\lambda+3=(\lambda-3)(\lambda-1),$$

特征值为 $3,1$。它们之和 $4=\operatorname{tr}A$，之积 $3=\det A$，吻合。

求特征向量：

- $\lambda=3$：解 $(A-3I)v=0$，即 $\begin{bmatrix}-1&1\\1&-1\end{bmatrix}v=0$，得到 $v=t(1,1)$；
- $\lambda=1$：解 $\begin{bmatrix}1&1\\1&1\end{bmatrix}v=0$，得到 $v=t(1,-1)$。

### 从零空间看特征值：几何重数与秩

对特征值 $\lambda$，特征向量就是 $\ker(A-\lambda I)$ 中的非零向量，因此

$$\dim E_\lambda=\dim\ker(A-\lambda I)=n-\operatorname{rank}(A-\lambda I).$$

这给了一个不用“数特征向量”就能求几何重数的办法，也说明每个特征值的几何重数至少为 $1$。代数重数与几何重数之间总有

$$1\le\dim E_\lambda\le \lambda\text{ 的代数重数}.$$

- 若对每个特征值都取等号，特征向量总数够 $n$ 个，矩阵可对角化；
- 若某个特征值几何重数严格小于代数重数，就出现“特征向量不够用”，矩阵不可对角化。

**例（3 阶矩阵）**：$A=\begin{bmatrix}2&1&0\\0&2&1\\0&0&2\end{bmatrix}$ 是上三角矩阵，特征值只有 $\lambda=2$，代数重数为 $3$。而

$$A-2I=\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix},\qquad \ker(A-2I)=\operatorname{span}\{(1,0,0)\},$$

几何重数只有 $1$，所以 $A$ 不可对角化；它“差的那部分”正是若尔当块。这个例子也说明：**特征多项式完全决定特征值，却不能单独决定矩阵能不能对角化**，还必须看零空间的维数。

## 对角化：把矩阵变成“坐标轴上的缩放”

若 $n$ 阶矩阵 $A$ 有 $n$ 个线性无关的特征向量 $v_1,\dots,v_n$，把它们按列排成矩阵 $P$，则

$$AP=P\Lambda,\qquad \Lambda=\operatorname{diag}(\lambda_1,\dots,\lambda_n),$$

从而

$$A=P\Lambda P^{-1}.$$

这时 $A$ 称为**可对角化**。对角化的好处立刻体现为：

$$A^k=P\Lambda^kP^{-1},$$

计算矩阵的高次幂只剩下对对角元求幂。更进一步，定义矩阵指数

$$\mathrm e^{At}=P\mathrm e^{\Lambda t}P^{-1}=P\operatorname{diag}(\mathrm e^{\lambda_1t},\dots,\mathrm e^{\lambda_nt})P^{-1},$$

它正是线性微分方程组 $\mathbf x'=A\mathbf x$ 的解算子：每个特征方向上的解都是 $c_i\mathrm e^{\lambda_i t}v_i$。这也是[常微分方程与数值方法](/knowledge/applied-math/ode-and-numerics/)里“特征值决定稳定性”的线性代数根源。

### 什么时候一定可以对角化？

- $n$ 个特征值互不相同时，对应的特征向量自动线性无关，一定可对角化。
- 有重复特征值时，需要检查每个特征值的**几何重数**——特征空间 $\ker(A-\lambda I)$ 的维数——是否等于**代数重数**——$\lambda$ 作为特征多项式根的重数。
- 实对称矩阵（更一般地，复埃尔米特矩阵）一定可以正交对角化：存在正交矩阵 $Q$ 使 $Q^\top AQ=\Lambda$。这就是**谱定理**，也是主成分分析、振动模态与量子力学的数学基础。

**反例**：剪切矩阵 $A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$ 的特征多项式是 $(1-\lambda)^2$，只有一个特征值 $1$，但 $A-I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ 的零空间只有一维。代数重数 $2$，几何重数 $1$，化不成对角形。

**旋转矩阵** $R_\theta=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$ 在 $\theta\notin\{0,\pi\}$ 时没有实特征值；在复数域上特征值是 $\mathrm e^{\pm\mathrm i\theta}$，对应旋转的“复特征方向”。这解释了为什么实矩阵的特征值可能需要放到复数里看。

## 几何例子：投影、反射与稳态

- **投影** $P=\begin{bmatrix}1&0\\0&0\end{bmatrix}$：把点投到 $x$ 轴。特征值 $1$（$x$ 轴上的向量不变）与 $0$（$y$ 轴上的向量被压成零）。$P^2=P$ 与特征值只取 $0,1$ 一致。
- **反射** $S=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$：关于 $x$ 轴对称。特征值 $1,-1$，特征方向分别是 $x$ 轴与 $y$ 轴。
- **马尔可夫矩阵**：状态转移矩阵的列和为 $1$，特征值 $1$ 对应平稳分布；只要其余特征值的模严格小于 $1$，反复转移就会收敛到稳态。这就是 PageRank 与种群模型的共同数学骨架。

## 常见误区

- **把零向量当成特征向量**：特征向量必须非零，否则任何 $\lambda$ 都“满足” $Av=\lambda v$，定义就失去意义。
- **忘记特征值可能在实数域里不存在**：旋转矩阵没有实特征值，但在复数域有；先明确你在 $\mathbb R$ 还是 $\mathbb C$ 上讨论。
- **以为有重特征值就一定不能对角化**：单位矩阵的特征值 $1$ 重数为 $n$，却可以对角化；关键看几何重数，不是看有没有重根。
- **把“可对角化”当成所有矩阵的默认性质**：剪切矩阵、非平凡若尔当块都不可对角化。
- **以为对角元就是特征值**：只有三角矩阵（包括对角矩阵）的对角元恰好是特征值；一般矩阵需要求特征多项式。
- **把 $A$ 与 $A^\top$ 的特征向量混为一谈**：它们特征值相同，但特征向量一般不同（左右特征向量）。
- **相似矩阵与合同矩阵混淆**：$A=P\Lambda P^{-1}$ 是相似（保持特征值），$P^\top AP$ 是合同（保持二次型），用途不同。

## 知识脉络

1. 特征值与特征向量：$Av=\lambda v$，$v\ne0$；
2. 特征多项式 $\det(A-\lambda I)=0$，迹＝特征值之和，行列式＝特征值之积；
3. 特征向量拼成 $P$，若可逆则 $A=P\Lambda P^{-1}$；
4. 矩阵幂与矩阵指数通过 $P\Lambda^kP^{-1}$、$P\mathrm e^{\Lambda t}P^{-1}$ 简化；
5. 相异特征值保证可对角化；重根要比较几何重数与代数重数；
6. 实对称矩阵可正交对角化（谱定理）；
7. 应用：线性微分方程组、马尔可夫稳态、PageRank、主成分分析、振动与稳定性分析。

## 练习

1. 求 $A=\begin{bmatrix}3&1\\0&2\end{bmatrix}$ 的特征值与特征向量；它是否可对角化？
2. 求 $R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$（逆时针转 $90^\circ$）在实数域和复数域上的特征值。
3. 证明：若 $A$ 可逆且 $\lambda$ 是 $A$ 的特征值，则 $\lambda^{-1}$ 是 $A^{-1}$ 的特征值，且特征向量相同。
4. 设 $A=\begin{bmatrix}1&2\\0&3\end{bmatrix}$，求 $A^5$。
5. 判断 $B=\begin{bmatrix}1&1\\0&1\end{bmatrix}$ 是否可对角化，并说明理由。
6. 证明：若 $A$ 的 $n$ 个特征值两两不同，则对应的特征向量线性无关。

<details><summary>展开参考解答</summary>

1. $A$ 是上三角矩阵，特征值为对角线元素 $3,2$。对 $\lambda=3$：$(A-3I)=\begin{bmatrix}0&1\\0&-1\end{bmatrix}$，得 $v=(1,0)$；对 $\lambda=2$：$\begin{bmatrix}1&1\\0&0\end{bmatrix}$，得 $v=(1,-1)$。两个特征向量线性无关，可对角化。

2. 特征多项式 $\det\begin{bmatrix}-\lambda&-1\\1&-\lambda\end{bmatrix}=\lambda^2+1=0$。在实数域无解，所以没有实特征值；在复数域 $\lambda=\pm\mathrm i$，对应特征向量可取 $(1,\mp\mathrm i)$。

3. 由 $Av=\lambda v$ 且 $A$ 可逆、$v\ne0$，两边左乘 $A^{-1}$ 得 $v=\lambda A^{-1}v$，即 $A^{-1}v=\lambda^{-1}v$（$\lambda\ne0$，否则 $A$ 不可逆）。所以 $\lambda^{-1}$ 是 $A^{-1}$ 的特征值，$v$ 仍是特征向量。

4. $A$ 是上三角，特征值 $1,3$。$\lambda=1$ 对应 $v=(1,0)$，$\lambda=3$ 对应 $v=(1,1)$。令 $P=\begin{bmatrix}1&1\\0&1\end{bmatrix}$，则 $A=P\begin{bmatrix}1&0\\0&3\end{bmatrix}P^{-1}$，所以
$$A^5=P\begin{bmatrix}1&0\\0&3^5\end{bmatrix}P^{-1}=\begin{bmatrix}1&1\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0&243\end{bmatrix}\begin{bmatrix}1&-1\\0&1\end{bmatrix}=\begin{bmatrix}1&242\\0&243\end{bmatrix}.$$
也可以直接由 $A^k=\begin{bmatrix}1&\frac{3^k-1}{3-1}\cdot2\\0&3^k\end{bmatrix}$ 得到同样结果。

5. 特征多项式为 $(1-\lambda)^2$，唯一特征值 $1$。但 $B-I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ 的零空间只有 $\{(t,0)\}$，几何重数 $1$ 小于代数重数 $2$，所以不可对角化。

6. 设 $c_1v_1+\dots+c_nv_n=0$。左乘 $A$ 得 $\sum c_i\lambda_iv_i=0$；再把原式乘以 $\lambda_n$ 相减，得 $\sum_{i<n}c_i(\lambda_i-\lambda_n)v_i=0$。由归纳假设 $v_1,\dots,v_{n-1}$ 线性无关，且 $\lambda_i\ne\lambda_n$，故 $c_1=\dots=c_{n-1}=0$，再代回得 $c_nv_n=0$，$c_n=0$。因此 $n$ 个特征向量线性无关。

</details>

## 想一想

1. 如果矩阵不是方阵，还能谈“不改变方向的向量”吗？长方形矩阵的类比对象是什么？
2. 一个矩阵不可对角化时，是否意味着它的幂与指数就“没有简单结构”？如果允许换一组稍弱于对角形的标准形，会得到什么？

<details class="think-fold"><summary>展开提示</summary>

第 1 题从“输入与输出维数不同”入手，想想 $Av$ 与 $v$ 长度相同时才可能同向；这会把概念引向奇异值与 SVD。第 2 题的答案是若尔当标准形：允许一条“链”而不是一组互不相关的特征向量；上面剪切矩阵就是最小的非平凡例子。

</details>

## 向前连接

- **正交投影与最小二乘**：对称矩阵的正交对角化是正交投影与主成分分析的根基；
- **线性空间与线性映射**：特征值可以从 $\mathbb R^n$ 推广到一般向量空间上的线性算子；
- **常微分方程与数值方法**：线性系统 $\mathbf x'=A\mathbf x$ 的解由 $A$ 的特征值决定稳定性；
- **矩阵求导与矩阵微分**：海森矩阵的特征值决定临界点类型；
- **概率与随机变量**：马尔可夫链的平稳分布与收敛速度由转移矩阵的特征值控制。
