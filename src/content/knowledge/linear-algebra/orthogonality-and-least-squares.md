---
title: 正交投影与最小二乘：为什么“最优”是垂直
description: 从超定方程组无解出发，用内积、正交与投影解释最小二乘：推导正规方程与投影矩阵，讲清残差为什么垂直于列空间，并落到直线拟合、QR 分解、函数空间投影与主成分分析。
stages: [本科]
branches: [线性代数, 应用数学]
level: 进阶
studyTime: 5–6 小时
prerequisites: [向量与线性组合, 矩阵与线性方程组, 特征值与特征向量, 矩阵求导与矩阵微分]
next: [线性空间与线性映射, 统计推断, 矩阵求导与矩阵微分, 信号处理]
previousArticle: linear-algebra/eigenvalues-and-eigenvectors
nextArticle: linear-algebra/vector-spaces-and-linear-maps
order: 68
status: ready
references:
  - title: MIT OCW 18.06 Linear Algebra (Gilbert Strang)
    url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
    note: 第 4 章讲正交性、投影与最小二乘，几何图像清晰。
  - title: LibreTexts — Linear Algebra
    url: https://math.libretexts.org/Bookshelves/Linear_Algebra
    note: 可查内积空间、正交投影与 QR 分解的例题和练习。
  - title: MIT OCW 18.065 Matrix Methods in Data Analysis, Signal Processing, and Machine Learning
    url: https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/
    note: 把最小二乘、SVD 与主成分分析连到数据分析的进阶课程。
recommendedReading:
  - title: LibreTexts, Linear Algebra (Kuttler)
    url: https://math.libretexts.org/Bookshelves/Linear_Algebra
    note: 若想先补正交基与 Gram–Schmidt 的计算细节，可从线性代数书架的这本教材读起。
---

## 引子：方程比未知数多时，解不存在怎么办

测一条直线上的几个点，想用 $y=\beta_0+\beta_1x$ 拟合，却得到三个互相矛盾的数据点。写成矩阵方程 $X\beta=y$：

- 未知数只有 $\beta_0,\beta_1$ 两个；
- 方程有三个，通常**没有精确解**。

既然无法让 $X\beta$ 完全等于 $y$，退一步问：哪个 $\beta$ 让误差 $\lVert y-X\beta\rVert$ 最小？直觉上，把 $y$ 投影到 $X$ 的列空间上，让残差与列空间垂直。这个“垂直”不是巧合，而是最小二乘法的几何本质。本文用内积和投影把这件事讲清楚，并推导出熟悉的公式。

## 读前须知：符号与基础术语

- $\mathbb R^n$ 是 $n$ 维实向量空间；向量 $u,v$ 默认写成列向量，$u^\top v=\sum_i u_iv_i$ 是内积，$\lVert u\rVert=\sqrt{u^\top u}$ 是长度，$u\perp v$ 表示 $u^\top v=0$。
- $A$ 是 $m\times n$ 矩阵，$A^\top$ 是转置，$\operatorname{col}A$ 是列空间，$\ker A=\{x:Ax=0\}$ 是零空间。本文讨论的**超定方程组**指方程个数多于未知数个数（$m>n$）的线性方程组，通常没有精确解。
- 在拟合问题中，$X$ 是 $m\times n$ 的**设计矩阵**，$y\in\mathbb R^m$ 是观测向量，$\beta\in\mathbb R^n$ 是待估参数，$\hat\beta$ 是估计值，$r=y-X\hat\beta$ 是**残差**。
- $W$ 是子空间，$W^\perp=\{v\in\mathbb R^n:v\perp w\text{ 对所有 }w\in W\}$ 是它的**正交补**；$P_W$ 表示到 $W$ 的正交投影矩阵，$I$ 是单位矩阵，$(A^\top A)^{-1}$ 是逆矩阵。
- 函数版内积写成 $\langle f,g\rangle=\int_a^b f(x)g(x)\,\mathrm dx$，范数 $\lVert f\rVert_2=\sqrt{\langle f,f\rangle}$；傅里叶系数就是函数在三角基上的投影坐标。
- 本篇首次出现的术语：投影（projection）、正交基（orthogonal basis）、标准正交（orthonormal）、正规方程（normal equations）、残差（residual）、最小二乘（least squares）、QR 分解（QR decomposition）、主成分分析（PCA）。

## 内积、长度与正交

在 $\mathbb R^n$ 中定义标准内积

$$u\cdot v=u^\top v=\sum_{i=1}^n u_iv_i.$$

它给出长度 $\lVert u\rVert=\sqrt{u\cdot u}$ 与夹角 $\cos\theta=\dfrac{u\cdot v}{\lVert u\rVert\lVert v\rVert}$。若 $u\cdot v=0$，称 $u,v$ **正交**；一组两两正交的非零向量线性无关，若长度都为 $1$ 则称为**标准正交组**。

**柯西–施瓦茨不等式**：$\lvert u\cdot v\rvert\le\lVert u\rVert\lVert v\rVert$，等号当且仅当两向量共线。它保证了夹角余弦不超过 $1$，也是后面“投影长度不超过原向量”的依据。

若 $Q$ 的列构成标准正交组，则 $Q^\top Q=I$，称为**正交矩阵**；它保持长度与夹角：$\lVert Qx\rVert=\lVert x\rVert$，$(Qx)\cdot(Qy)=x\cdot y$。正交矩阵在数值计算中特别受欢迎，因为乘它不会放大舍入误差。

## 投影：把向量拆成“沿子空间”与“垂直子空间”

### 投影到一条直线

设 $u\ne0$。任意 $v$ 可以唯一写成

$$v=\operatorname{proj}_u(v)+\left(v-\operatorname{proj}_u(v)\right),$$

其中

$$\operatorname{proj}_u(v)=\frac{u\cdot v}{u\cdot u}u.$$

前者平行于 $u$，后者与 $u$ 正交：$u\cdot\left(v-\frac{u\cdot v}{u\cdot u}u\right)=0$。这就是“垂直投影”的代数表达。

### 投影到子空间

设 $W$ 是 $\mathbb R^n$ 的子空间，$\{a_1,\dots,a_m\}$ 是 $W$ 的一组基，令 $A=[a_1\ \cdots\ a_m]$。把 $v$ 投影到 $W$ 上得到的向量 $p$ 满足 $p=Ax$ 且 $v-p$ 与 $W$ 中每个向量正交，即

$$A^\top(v-Ax)=0.$$

于是得到**正规方程**

$$A^\top Ax=A^\top v.$$

当 $A$ 的列线性无关时，$A^\top A$ 可逆，解为 $x=(A^\top A)^{-1}A^\top v$，投影向量为

$$p=A(A^\top A)^{-1}A^\top v=:Pv.$$

矩阵 $P=A(A^\top A)^{-1}A^\top$ 称为到 $W$ 的**正交投影矩阵**，它满足：

- $P^2=P$（投两次等于投一次）；
- $P^\top=P$（对称）；
- $\operatorname{im}P=W$，$\ker P=W^\perp$。

并且 $\mathbb R^n=W\oplus W^\perp$：每个向量都唯一分解为 $W$ 中的部分与 $W^\perp$ 中的部分。这个分解是线性代数“基本定理”的一半，也是最小二乘的全部秘密。

### 为什么 $A^\top A$ 可逆？

若 $A^\top Ax=0$，两边左乘 $x^\top$ 得

$$0=x^\top A^\top Ax=(Ax)^\top(Ax)=\lVert Ax\rVert^2,$$

所以 $Ax=0$。当 $A$ 的列线性无关时，$Ax=0$ 只有零解 $x=0$，因此 $n$ 阶方阵 $A^\top A$ 的零空间只有零向量，$A^\top A$ 可逆。反过来，若 $A$ 的列线性相关，存在非零 $x$ 使 $Ax=0$，于是 $A^\top Ax=0$，$A^\top A$ 不可逆；这时投影仍存在，但要用伪逆 $A^+$ 或删去冗余列。

## 最小二乘：残差必须与列空间垂直

现在回到 $X\beta\approx y$。令 $W=\operatorname{col}(X)$，则 $X\beta$ 遍历 $W$ 中所有向量。最小化 $\lVert y-X\beta\rVert$ 就是要在 $W$ 中找到离 $y$ 最近的点。

**关键结论**：最近点就是正交投影 $p$，且达到最小值的 $\hat\beta$ 满足正规方程

$$X^\top X\hat\beta=X^\top y.$$

证明只需一句几何事实：若 $p\in W$ 是最近点，则对任意 $w\in W$，函数 $\lVert y-p-tw\rVert^2$ 在 $t=0$ 处必须取极小，求导得 $-2w\cdot(y-p)=0$，所以 $y-p\perp W$。反过来，若 $y-p\perp W$，则对任意 $w\in W$，

$$\lVert y-w\rVert^2=\lVert(y-p)+(p-w)\rVert^2=\lVert y-p\rVert^2+\lVert p-w\rVert^2\ge\lVert y-p\rVert^2.$$

这正是欧几里得空间中“垂线段最短”的推广。此时残差

$$r=y-X\hat\beta$$

满足 $X^\top r=0$：残差同时垂直于 $X$ 的每一列。这也是为什么拟合直线的残差之和为 $0$（对应常数列全为 $1$ 的那一列给出的方程）。

### 例：三点拟合一条直线

给定数据 $(1,1),(2,2),(3,2)$，拟合 $y=\beta_0+\beta_1x$。设计矩阵与响应向量为

$$X=\begin{bmatrix}1&1\\1&2\\1&3\end{bmatrix},\qquad y=\begin{bmatrix}1\\2\\2\end{bmatrix}.$$

计算

$$X^\top X=\begin{bmatrix}3&6\\6&14\end{bmatrix},\qquad X^\top y=\begin{bmatrix}5\\11\end{bmatrix}.$$

解正规方程

$$\begin{cases}3\beta_0+6\beta_1=5,\\6\beta_0+14\beta_1=11,\end{cases}$$

得 $\beta_1=\frac12$，$\beta_0=\frac23$。拟合直线为 $y=\frac23+\frac12x$，残差为 $\left(-\frac16,\frac13,-\frac16\right)$，它确实正交于 $X$ 的两列：三个残差之和为 $0$，且 $1\cdot(-\frac16)+2\cdot\frac13+3\cdot(-\frac16)=0$。

## QR 分解：让投影数值上更稳

直接算 $(X^\top X)^{-1}X^\top y$ 需要形成 $X^\top X$，条件数会平方，数值上不稳。**QR 分解**把 $X$ 写成

$$X=QR,$$

其中 $Q$ 的列标准正交，$R$ 是上三角可逆矩阵。则

$$X^\top X=R^\top Q^\top QR=R^\top R,\qquad X^\top y=R^\top Q^\top y,$$

正规方程化为 $R^\top R\beta=R^\top Q^\top y$，即 $R\beta=Q^\top y$；只需回代，不必显式求逆。QR 分解可以由 Gram–Schmidt 正交化得到，也可以由 Householder 变换更稳定地计算。

## 函数空间里的投影：傅里叶级数也是最小二乘

把“向量”换成函数，内积换成

$$\langle f,g\rangle=\int_a^b f(x)g(x)\,\mathrm dx,$$

上面的投影公式几乎原封不动地成立。把 $f$ 投影到由 $\sin x,\cos x,\sin2x,\cos2x,\dots$ 张成的空间上，要求“最近”的三角多项式，就是**傅里叶级数**的 $L^2$ 最佳逼近：系数

$$a_n=\frac{\langle f,\cos nx\rangle}{\langle\cos nx,\cos nx\rangle},\qquad b_n=\frac{\langle f,\sin nx\rangle}{\langle\sin nx,\sin nx\rangle}.$$

所以傅里叶分析、正交多项式和最小二乘拟合，本质上是同一件事在不同空间里的展开。

## 主成分分析：在数据里找正交方向

给定中心化的数据矩阵 $X$（每行一个样本），协方差矩阵为 $C=\frac1{n-1}X^\top X$，它是对称半正定的。由谱定理，$C$ 可以正交对角化：特征值最大的特征向量方向是数据方差最大的方向。把数据投影到前几个特征向量上，就是在 $L^2$ 意义下用低维正交子空间逼近原数据——这便是主成分分析（PCA）。

## 常见误区

- **把 $A^\top A$ 当成总可逆**：$A^\top A$ 可逆当且仅当 $A$ 的列线性无关；列相关时要用伪逆或去掉冗余列。
- **把正交投影与斜投影混淆**：只有投影方向垂直于子空间时，残差才与子空间正交，才是最小二乘解；沿非垂直方向投影也能得到 $P^2=P$，但不满足 $P^\top=P$，也不会最小化欧氏距离。
- **把投影公式用错基**：$A(A^\top A)^{-1}A^\top$ 适用于任意列满秩基；只有在标准正交基下才退化成 $QQ^\top$。
- **把“最小二乘”理解成点到直线的垂直距离最小**：普通最小二乘最小化的是**竖直方向**的残差平方和；如果要最小化垂直距离，需要正交回归（总体最小二乘），那是另一个问题。
- **残差平方和与 $R^2$ 混为一谈**：残差平方和度量误差绝对大小，$R^2=1-\frac{SSE}{SST}$ 度量相对总变差的解释比例，两者不能互相替代。
- **忽略离群点**：最小二乘对异常值非常敏感，因为误差被平方放大；稳健回归会用绝对误差或 Huber 损失。

## 知识脉络

1. 内积给出长度、夹角与正交；正交组线性无关，标准正交组满足 $Q^\top Q=I$；
2. 向量 $v$ 正交投影到子空间 $W$ 得到 $p$，残差 $v-p\in W^\perp$；
3. $\mathbb R^n=W\oplus W^\perp$，投影矩阵 $P=A(A^\top A)^{-1}A^\top$ 满足 $P^2=P=P^\top$；
4. 超定方程的最小二乘解满足正规方程 $X^\top X\beta=X^\top y$，残差垂直于列空间；
5. QR 分解 $X=QR$ 把正规方程化为 $R\beta=Q^\top y$，数值更稳定；
6. 把内积换成积分，最小二乘推广为函数空间投影（傅里叶系数、正交多项式）；
7. 对协方差矩阵做正交对角化得到主成分，是数据降维的最小二乘视角。

## 练习

1. 把 $v=(2,3)$ 投影到 $u=(1,1)$ 张成的直线上，求投影向量与残差。
2. 设 $A=\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix}$，求 $A^\top A$ 与投影矩阵 $P=A(A^\top A)^{-1}A^\top$ 的第一列。
3. 对数据 $(0,1),(1,3),(2,4)$ 拟合直线 $y=\beta_0+\beta_1x$，求 $\hat\beta$ 与残差平方和。
4. 证明：若 $P$ 是正交投影矩阵（$P^2=P=P^\top$），则 $I-P$ 也是正交投影矩阵，且 $\operatorname{im}(I-P)=(\operatorname{im}P)^\perp$。
5. 在 $[-\pi,\pi]$ 上把 $f(x)=x$ 投影到 $\operatorname{span}\{1,\cos x,\sin x\}$ 上，求最佳三角逼近。
6. 解释为什么在直线拟合中残差之和一定为 $0$。

<details><summary>展开参考解答</summary>

1. $u\cdot v=5$，$u\cdot u=2$，所以 $\operatorname{proj}_u v=\frac52(1,1)=\left(\frac52,\frac52\right)$，残差 $v-\operatorname{proj}_u v=\left(-\frac12,\frac12\right)$；它与 $u$ 的内积为 $-\frac12+\frac12=0$。

2. $A^\top A=\begin{bmatrix}1&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix}=\begin{bmatrix}2&1\\1&2\end{bmatrix}$，$(A^\top A)^{-1}=\frac13\begin{bmatrix}2&-1\\-1&2\end{bmatrix}$。先算 $A(A^\top A)^{-1}$：
$$A(A^\top A)^{-1}=\frac13\begin{bmatrix}1&1\\0&1\\1&0\end{bmatrix}\begin{bmatrix}2&-1\\-1&2\end{bmatrix}=\frac13\begin{bmatrix}1&1\\-1&2\\2&-1\end{bmatrix}.$$
再乘 $A^\top=\begin{bmatrix}1&0&1\\1&1&0\end{bmatrix}$，得
$$P=\frac13\begin{bmatrix}2&1&1\\1&2&-1\\1&-1&2\end{bmatrix}.$$
第一列为 $\left(\frac23,\frac13,\frac13\right)$，它是 $e_1=(1,0,0)$ 在 $A$ 的列空间上的投影：$e_1-p=\left(\frac13,-\frac13,-\frac13\right)$ 与 $A$ 的两列 $(1,0,1)$、$(1,1,0)$ 的内积都为 $0$。

3. $X=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}$，$X^\top X=\begin{bmatrix}3&3\\3&5\end{bmatrix}$，$X^\top y=\begin{bmatrix}8\\11\end{bmatrix}$。解得 $\beta_1=\frac32$，$\beta_0=\frac76$。拟合值 $\frac76,\frac83,\frac{25}{6}=\frac76,\frac{16}{6},\frac{25}{6}$；残差 $\left(-\frac16,\frac26,-\frac16\right)$，平方和 $\frac1{36}+\frac4{36}+\frac1{36}=\frac16$。

4. $(I-P)^2=I-2P+P^2=I-P$，$(I-P)^\top=I-P^\top=I-P$，所以 $I-P$ 是正交投影。又 $P(I-P)=P-P^2=0$，故 $\operatorname{im}(I-P)\subseteq\ker P=(\operatorname{im}P)^\perp$；反过来若 $v\perp\operatorname{im}P$，则 $Pv=0$，$v=(I-P)v\in\operatorname{im}(I-P)$，于是相等。

5. 由奇偶性，$\langle x,1\rangle=0$，$\langle x,\cos x\rangle=0$；$\langle x,\sin x\rangle=\int_{-\pi}^{\pi}x\sin x\,\mathrm dx=2\pi$，$\langle\sin x,\sin x\rangle=\pi$。所以投影为 $\frac{2\pi}{\pi}\sin x=2\sin x$。

6. 残差 $r=y-X\hat\beta$ 满足 $X^\top r=0$。$X$ 的第一列是全 $1$ 向量，所以 $X^\top r$ 的第一个分量为 $\sum_i r_i=0$：残差之和为零。几何上，残差垂直于常数列所张成的“水平”方向。

</details>

## 想一想

1. 普通最小二乘最小化竖直残差，而“到直线本身的距离”看起来更对称。两种准则在什么情况下给出同一条直线？什么时候会明显不同？
2. 如果给最小二乘加一个约束 $\beta^\top\beta\le c$，最优解会变成什么？为什么它和“特征值”联系起来了？

<details class="think-fold"><summary>展开提示</summary>

第 1 题可从误差变量的方向与直线斜率的关系入手，想想什么时候竖直与垂直只差一个常数倍，什么时候差很多。第 2 题写出拉格朗日函数或几何上把无约束解“拉回”到球内；当约束起作用时，解落在协方差矩阵某个特征向量方向上——这就是岭回归与 PCA 的桥梁。

</details>

## 向前连接

- **线性空间与线性映射**：把 $\mathbb R^n$ 换成一般内积空间，投影与正交分解仍然成立；
- **概率与统计**：统计推断中的最小二乘估计、置信区间与假设检验都依赖这里的几何；
- **特征值与特征向量**：PCA 的方差最大方向是协方差矩阵的特征向量；
- **矩阵求导与矩阵微分**：正规方程也可以由 $\nabla_\beta\lVert y-X\beta\rVert^2=0$ 推出；
- **信号处理与机器学习**：最小二乘、岭回归、SVD 与傅里叶级数是同一投影思想的不同应用。
