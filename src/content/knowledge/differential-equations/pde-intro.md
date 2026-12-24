---
title: 偏微分方程初步：热传导、波动与分离变量
description: 从热传导、弦振动与稳态场三类经典方程出发，理解偏微分方程怎样描述“空间分布随时间的演化”；完整推导分离变量法、特征值问题与傅里叶级数解，比较抛物、双曲、椭圆三类方程的行为差异。
stages: [本科]
branches: [微分方程, 数学分析]
level: 进阶
studyTime: 6–7 小时
prerequisites: [常微分方程与数值方法, 拉普拉斯变换与线性系统, 积分学：从面积到微积分基本定理, 向量分析：从偏导到积分定理]
next: [傅里叶分析, 数值方法, 相平面与稳定性, 数学物理方程]
previousArticle: differential-equations/phase-plane-and-stability
nextArticle: probability/probability-spaces
order: 72
status: ready
references:
  - title: "MIT OCW 18.303 Linear Partial Differential Equations: Analysis and Numerics"
    url: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-analysis-and-numerics-fall-2014/
    note: 从热方程与波动方程讲到分离变量、傅里叶级数和数值方法。
  - title: LibreTexts — Differential Equations
    url: https://math.libretexts.org/Bookshelves/Differential_Equations
    note: 可查阅分离变量法、边界条件与经典方程例题的开放材料。
  - title: MIT OCW 18.152 Introduction to Partial Differential Equations
    url: https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/
    note: 更偏理论的分析视角，讨论适定性、能量方法与基本解。
recommendedReading:
  - title: MIT OCW 18.03SC Differential Equations (recitations)
    url: https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/
    note: 如果对常微分方程与特征值还不熟，先用它复习特征值法与傅里叶级数。
---

## 引子：温度分布为什么会自己变平

把一根均匀金属杆的两端放进冰水，中间某一段先加热，然后松手。温度 $u(x,t)$ 是位置 $x$ 与时间 $t$ 的函数，它满足**热传导方程**

$$\frac{\partial u}{\partial t}=\alpha\frac{\partial^2u}{\partial x^2}.$$

它说的是：某点温度随时间的变化率，正比于该点温度分布的“弯曲程度” $u_{xx}$。温度曲线在这里凸起（$u_{xx}<0$），热量就向这里流，温度下降；凹下则相反。于是尖锐的温度峰会被迅速抹平，整个分布越来越光滑，最后趋于一条直线——稳态。

类似地：

- 拨动琴弦，位移 $u(x,t)$ 满足**波动方程** $u_{tt}=c^2u_{xx}$；
- 静电场、稳态温度分布满足**拉普拉斯方程** $u_{xx}+u_{yy}=0$。

这三类方程分别对应抛物、双曲、椭圆型偏微分方程。它们的解法有一个共同骨架：**分离变量 → 奇特征值问题 → 傅里叶级数叠加**。本文沿着热方程把这条骨架完整走一遍，再用同一方法看波动方程与稳态问题，最后比较三类方程截然不同的长期行为。

## 读前须知：符号与基础术语

- $u(x,t)$ 是未知函数，$x$ 是空间变量，$t$ 是时间；$u_t=\dfrac{\partial u}{\partial t}$、$u_x=\dfrac{\partial u}{\partial x}$、$u_{xx}=\dfrac{\partial^2u}{\partial x^2}$ 是偏导数；$\Delta u=u_{xx}+u_{yy}$ 是（二维）拉普拉斯算子。
- 偏微分方程（PDE）含未知函数对多个变量的偏导数；**阶**指出现的最高阶偏导数，**线性**指方程对 $u$ 及其各阶偏导是线性的。
- **边界条件**：在区域边界上给出的条件，如 Dirichlet 条件 $u=0$（两端温度固定）、Neumann 条件 $u_x=0$（两端隔热）；**初始条件** $u(x,0)=f(x)$ 给出 $t=0$ 时的分布。
- $\alpha$ 是热扩散系数，$c$ 是波速；$\lambda$ 是分离变量时引入的常数；$\sinh,\cosh$ 是双曲函数：$\sinh z=\frac{\mathrm e^z-\mathrm e^{-z}}2$，$\cosh z=\frac{\mathrm e^z+\mathrm e^{-z}}2$。
- $L^2(0,L)$ 是所有平方可积函数组成的空间，内积 $\langle f,g\rangle=\int_0^Lf(x)g(x)\,\mathrm dx$；$\{\sin(n\pi x/L)\}_{n\ge1}$ 是它的一组正交基，系数 $b_n$ 就是 $f$ 在这组基下的坐标。
- 术语：分离变量（separation of variables）、特征值问题（eigenvalue problem）、叠加原理（superposition）、傅里叶级数（Fourier series）、适定性（well-posedness）、抛物型/双曲型/椭圆型（parabolic / hyperbolic / elliptic）。

## 热方程从哪来：守恒与傅里叶定律

在正式解方程之前，先看热方程为什么长成 $u_t=\alpha u_{xx}$。取细杆中一小段 $[x,x+\Delta x]$，设杆的截面积为 $A$、密度为 $\rho$、比热容为 $c$。这一段的热量为

$$Q\approx c\rho A\,\Delta x\,u(x,t),$$

单位时间的热量变化率为 $c\rho A\,\Delta x\,u_t$。热量靠热传导流入：**傅里叶定律**说热流密度（单位时间穿过单位面积的热量）为

$$q(x,t)=-k\,u_x(x,t),$$

负号表示热量从高温流向低温。于是单位时间净流入该段的热量为

$$A\,q(x,t)-A\,q(x+\Delta x,t)\approx -A\,q_x(x,t)\,\Delta x=Aku_{xx}(x,t)\,\Delta x.$$

令二者相等并约去 $A\Delta x$：

$$c\rho\,u_t=ku_{xx}\quad\Longrightarrow\quad u_t=\alpha u_{xx},\qquad \alpha=\frac{k}{c\rho}.$$

系数 $\alpha$ 把“导热快慢”和“储热能力”合成一个数。这个推导同时说明了边界条件为什么重要：杆两端如何与外界交换热量，决定了 $x=0,L$ 处满足什么条件。

## 热方程：边界条件与分离变量

设杆长 $L$，两端固定为 $0^\circ$，初始温度为 $f(x)$：

$$\begin{cases}u_t=\alpha u_{xx}, & 0<x<L,\ t>0,\\ u(0,t)=u(L,t)=0, & t\ge0,\\ u(x,0)=f(x), & 0\le x\le L.\end{cases}$$

这是线性齐次边界条件下的初边值问题。尝试**分离变量** $u(x,t)=X(x)T(t)$，代入方程得

$$X T'=\alpha X''T\quad\Longrightarrow\quad \frac{T'}{\alpha T}=\frac{X''}{X}=-\lambda.$$

左边只依赖 $t$，右边只依赖 $x$，二者只能同为常数 $-\lambda$。于是得到两个常微分方程：

$$X''+\lambda X=0,\qquad T'=-\alpha\lambda T.$$

边界条件变为 $X(0)=X(L)=0$。要让 $X\equiv0$ 以外有非零解，$\lambda$ 只能取

$$\lambda_n=\left(\frac{n\pi}{L}\right)^2,\qquad X_n(x)=\sin\frac{n\pi x}{L},\qquad n=1,2,3,\dots$$

对应的 $T_n(t)=e^{-\alpha(n\pi/L)^2t}$。每个 $n$ 给出一个满足方程与边界条件的解

$$u_n(x,t)=\sin\frac{n\pi x}{L}\,e^{-\alpha(n\pi/L)^2t}.$$

它们的高频模式（$n$ 大）指数衰减得更快：$n$ 从 $1$ 变到 $2$，衰减率变为 $4$ 倍；变到 $3$，变为 $9$ 倍。这就是“温度曲线迅速变平”的数学解释。

### 叠加与初始条件：傅里叶正弦级数

热方程是线性的，所以这些解的任意有限或收敛级数组合仍然是解。令

$$u(x,t)=\sum_{n=1}^{\infty}b_n\sin\frac{n\pi x}{L}e^{-\alpha(n\pi/L)^2t},$$

代入 $t=0$ 得

$$f(x)=\sum_{n=1}^{\infty}b_n\sin\frac{n\pi x}{L}.$$

由于 $\{\sin(n\pi x/L)\}_{n\ge1}$ 在 $L^2(0,L)$ 中正交，系数可用投影公式求出：

$$b_n=\frac2L\int_0^L f(x)\sin\frac{n\pi x}{L}\,\mathrm dx.$$

这正是**傅里叶正弦系数**——分离变量法把偏微分方程转化为“在正弦基上展开初始条件”。如果 $f(x)=1$（杆上初始温度均匀），则

$$b_n=\frac2L\cdot\frac{L}{n\pi}[1-(-1)^n]=\frac{2(1-(-1)^n)}{n\pi}=\begin{cases}\dfrac4{n\pi}, & n\text{ 为奇数},\\[4pt]0, & n\text{ 为偶数},\end{cases}$$

于是

$$u(x,t)=\sum_{k=0}^{\infty}\frac4{(2k+1)\pi}\sin\frac{(2k+1)\pi x}{L}\,e^{-\alpha((2k+1)\pi/L)^2t}.$$

随着 $t$ 增大，所有指数项衰减，$u$ 趋于零，与“两端冰水、内部热量散尽”的直觉一致。

### 非齐次边界：稳态加瞬态

若两端温度分别为 $0$ 与 $T$，可以先把稳态解分离出来。线性函数

$$u_{\mathrm{ss}}(x)=T\frac{x}{L}$$

满足 $u_{xx}=0$ 与同样的边界条件。令 $u=u_{\mathrm{ss}}+v$，则 $v$ 满足齐次边界条件与齐次初始条件 $v(x,0)=f(x)-Tx/L$ 的热方程。经过一段时间的瞬态后，$v$ 衰减到零，剩下的就是直线稳态 $Tx/L$。

## 波动方程：同一把钥匙开另一把锁

长度为 $L$ 的弦两端固定，位移满足

$$u_{tt}=c^2u_{xx},\qquad u(0,t)=u(L,t)=0,$$

初始位移为 $f(x)$，初始速度为 $g(x)$。分离变量 $u=X(x)T(t)$ 得

$$X''+\lambda X=0,\qquad T''+c^2\lambda T=0.$$

同样的边界条件给出 $\lambda_n=(n\pi/L)^2$，但时间方程从“指数衰减”变成“简谐振荡”：

$$T_n(t)=A_n\cos\frac{n\pi ct}{L}+B_n\sin\frac{n\pi ct}{L}.$$

于是

$$u(x,t)=\sum_{n=1}^{\infty}\sin\frac{n\pi x}{L}\left(A_n\cos\frac{n\pi ct}{L}+B_n\sin\frac{n\pi ct}{L}\right).$$

其中

$$A_n=\frac2L\int_0^L f(x)\sin\frac{n\pi x}{L}\,\mathrm dx,\qquad B_n=\frac{2}{n\pi c}\int_0^L g(x)\sin\frac{n\pi x}{L}\,\mathrm dx.$$

与热方程相比，区别一目了然：热方程的时间因子 $e^{-\alpha\lambda t}$ 让所有模式衰减；波动方程的时间因子 $\cos,\sin$ 让每个模式以频率 $n\pi c/L$ 永远振荡，只是不同模式频率不同。这也解释了为什么弦乐器的音色由基频 $c/(2L)$ 与各次谐波叠加决定。

若弦长无限、没有边界，波动方程有更干净的**达朗贝尔解**：

$$u(x,t)=\frac12[f(x+ct)+f(x-ct)]+\frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,\mathrm ds.$$

它说初始扰动分裂成两列分别向左、向右以速度 $c$ 传播的波。扰动速度有限——这一点与热方程形成鲜明对比。

## 拉普拉斯方程与三类方程的比较

二维稳态温度（无热源）满足拉普拉斯方程

$$u_{xx}+u_{yy}=0.$$

在矩形 $0<x<a,\ 0<y<b$ 上分离变量 $u=X(x)Y(y)$ 得 $X''+\lambda X=0$、$Y''-\lambda Y=0$。边界条件决定 $X_n=\sin(n\pi x/a)$，而 $Y$ 的方程从振荡变成指数/双曲函数（$\sinh,\cosh$），再通过四边边界条件确定系数。这类方程描述的是**平衡状态**，没有时间演化，解通常比热方程和波动方程更“光滑”，并满足最大值原理：无热源稳态的温度极值一定在边界上取得。

一般二阶线性方程 $Au_{xx}+2Bu_{xy}+Cu_{yy}+\cdots=0$ 按判别式 $B^2-AC$ 分类：

| 类型 | 判别式 | 代表方程 | 时间行为 | 传播速度 |
| --- | --- | --- | --- | --- |
| 抛物型 | $B^2-AC=0$ | 热方程 $u_t=\alpha u_{xx}$ | 模式指数衰减，分布变光滑 | 无限快（数学上） |
| 双曲型 | $B^2-AC>0$ | 波动方程 $u_{tt}=c^2u_{xx}$ | 模式持续振荡，能量守恒 | 有限速度 $c$ |
| 椭圆型 | $B^2-AC<0$ | 拉普拉斯方程 $u_{xx}+u_{yy}=0$ | 无时间演化，求稳态 | — |

这种差异不是数学游戏：热方程的解在任意短时间 $t>0$ 后都变成 $C^\infty$ 光滑函数（热核的作用），而波动方程在波前处可能保持奇性；热扰动瞬间 everywhere 有影响，波的扰动只到达 $x\pm ct$ 内。这些定性差异决定了数值计算与物理建模的方法选择。

## 数值方法一瞥

分离变量只对少数规则区域与边界条件有效。更一般的情形用数值方法，例如对热方程做有限差分：

$$\frac{u_i^{k+1}-u_i^k}{\Delta t}=\alpha\frac{u_{i+1}^k-2u_i^k+u_{i-1}^k}{(\Delta x)^2}.$$

给定网格上的初值与边界值，就可以逐步算出 $u_i^{k+1}$。离散化把偏微分方程化为常微分方程组，因此[常微分方程与数值方法](/knowledge/applied-math/ode-and-numerics/)里的稳定性与收敛性分析会再次出现；显式格式对时间步长有条件限制 $\alpha\Delta t/(\Delta x)^2\le1/2$，否则数值解会振荡发散。

## 常见误区

- **把边界条件与初始条件混淆**：热方程需要初始温度分布与边界温度条件；只有初始条件无法确定解，边界条件决定空间的“允许模式”。
- **忘记分离常数符号**：$\lambda\le0$ 时 $X''+\lambda X=0$ 没有满足两端为零的非零解；必须是 $\lambda>0$，得到 $\sin$ 而不是 $\sinh$。
- **把叠加原理无限扩大**：线性齐次方程与齐次边界条件才能直接叠加；带源项或非齐次边界时要先找特解或做变换。
- **以为热方程扰动传播无限快就违反相对论**：数学模型是宏观平均描述；波的有限传播速度才是双曲方程的特征。
- **忽略收敛性与光滑性**：傅里叶级数在端点可能不收敛到函数值（吉布斯现象/边界不连续），逐项求导需要更强的正则性条件。
- **把拉普拉斯方程的边界条件给错**：稳态问题全由边界值决定；只给一个角点或部分边界通常不够。
- **混淆“椭圆/抛物/双曲”的几何名称**：这里的“双曲型”与圆锥曲线名称同源但含义不同，判断时只看主部系数判别式。

## 知识脉络

1. 三类经典方程：热方程（扩散）、波动方程（传播）、拉普拉斯方程（平衡）；
2. 边界条件（Dirichlet/Neumann）与初始条件共同确定解；
3. 分离变量把 PDE 拆成空间特征值问题与时间常微分方程；
4. 边界条件给出离散特征值 $\lambda_n=(n\pi/L)^2$ 与正弦特征函数；
5. 初始条件决定傅里叶系数 $b_n$，解是各模式的叠加；
6. 热方程模式指数衰减、波动方程模式持续振荡、拉普拉斯方程解由边界决定；
7. 判别式分类：抛物型（扩散）、双曲型（波动）、椭圆型（稳态）；
8. 数值离散把 PDE 化成 ODE 系统，稳定性和收敛性回到数值分析。

## 练习

1. 对长度 $L=1$、$\alpha=1$ 的热方程（两端 $0$），若初始温度为 $f(x)=\sin\pi x+\frac12\sin3\pi x$，写出解 $u(x,t)$。
2. 仍取 $L=1,\alpha=1$，初值 $f(x)=1$。写出解的前三项非零模态，并说明 $t\to\infty$ 时 $u$ 的行为。
3. 对弦长 $L=1$、$c=1$、两端固定的波动方程，若初始位移 $f(x)=x(1-x)$、初始速度为 $0$，求 $u(x,t)$ 的级数解（只需写出 $A_n$ 的形式）。
4. 求热方程在 $0<x<L$ 上、边界 $u(0,t)=0$、$u(L,t)=T$、初始温度 $u(x,0)=0$ 的稳态解，并说明瞬态部分满足什么方程。
5. 判断下列方程的类型：$u_t=u_{xx}$；$u_{tt}=c^2u_{xx}$；$u_{xx}+u_{yy}=0$；$u_t+cu_x=0$。
6. 说明为什么热方程的高频模式衰减更快，并解释这对“图像去噪”或“尺度空间”意味着什么。

<details><summary>展开参考解答</summary>

1. 每个正弦项对应一个特征模式，时间部分分别为 $e^{-\pi^2t}$ 与 $e^{-(3\pi)^2t}=e^{-9\pi^2t}$。因此
$$u(x,t)=\sin\pi x\,e^{-\pi^2t}+\frac12\sin3\pi x\,e^{-9\pi^2t}.$$

2. 由 $b_n=\frac{2}{n\pi}[1-(-1)^n]$，奇数项为 $\frac{4}{n\pi}$，偶数项为 $0$。所以
$$u(x,t)=\frac4\pi\sin\pi x\,e^{-\pi^2t}+\frac4{3\pi}\sin3\pi x\,e^{-9\pi^2t}+\frac4{5\pi}\sin5\pi x\,e^{-25\pi^2t}+\cdots.$$
当 $t\to\infty$，所有指数项趋于 $0$，因此 $u(x,t)\to0$：两端固定为零、内部热量散尽。

3. 初始速度为 $0$，所以 $B_n=0$。系数
$$A_n=2\int_0^1x(1-x)\sin(n\pi x)\,\mathrm dx=\begin{cases}\dfrac{8}{n^3\pi^3}, & n\text{ 为奇数},\\0, & n\text{ 为偶数}.\end{cases}$$
因此
$$u(x,t)=\sum_{n\ \text{奇}}\frac{8}{n^3\pi^3}\sin(n\pi x)\cos(n\pi t).$$

4. 稳态满足 $u_{\mathrm{ss}}''=0$ 与 $u_{\mathrm{ss}}(0)=0,u_{\mathrm{ss}}(L)=T$，故 $u_{\mathrm{ss}}(x)=\frac{T}{L}x$。令 $v=u-u_{\mathrm{ss}}$，则 $v$ 满足齐次热方程 $v_t=\alpha v_{xx}$、齐次边界 $v(0,t)=v(L,t)=0$，初始条件 $v(x,0)=-\frac{T}{L}x$。瞬态部分 $v$ 是正弦级数形式，会随时间指数衰减，最终 $u\to \frac{T}{L}x$。

5. $u_t=u_{xx}$：$A=1$? 按 $u_t-u_{xx}=0$，主部系数（对 $x,t$ 对称形式）判别式为 $0$，抛物型；$u_{tt}=c^2u_{xx}$：$u_{tt}-c^2u_{xx}=0$，判别式 $>0$，双曲型；$u_{xx}+u_{yy}=0$：$A=C=1,B=0$，$B^2-AC=-1<0$，椭圆型；$u_t+cu_x=0$ 是一阶方程，属于输运/平流方程，按二阶分类的框架对应双曲型（一阶双曲）。

6. 特征值 $\lambda_n=(n\pi/L)^2$ 随 $n$ 平方增长，时间衰减率是 $\alpha\lambda_n$，所以第 $n$ 个模式的振幅按 $e^{-\alpha(n\pi/L)^2t}$ 衰减，频率越高（$n$ 越大）衰减越快。对图像而言，高频对应边缘和噪声，短时间扩散先抹掉噪声与细纹理，长时间会连边缘一起模糊；这就是尺度空间与高斯模糊的偏微分方程解释。

</details>

## 想一想

1. 热方程的解在任意 $t>0$ 后立刻变成光滑函数，而波动方程在波前处可以保留尖角。为什么同一套分离变量法会给出如此不同的时间因子？
2. 如果区域不是矩形（例如圆形膜或带孔的板），分离变量会遇到什么困难？这时特征值与傅里叶级数会变成什么？

<details class="think-fold"><summary>展开提示</summary>

第 1 题比较 $T'=-\alpha\lambda T$ 与 $T''+c^2\lambda T=0$：前者是指数衰减，后者是振荡；前者没有“有限传播速度”，因为所有模式从一开始就非零。第 2 题会走向圆形区域的贝塞尔函数、球坐标下的球谐函数，以及一般区域的拉普拉斯算子谱问题。

</details>

## 向前连接

- **傅里叶分析**：分离变量得到的就是傅里叶级数，把函数空间的正交基推广到无穷维；
- **数值方法**：有限差分、有限元把 PDE 离散为线性方程组或 ODE 系统；
- **相平面与稳定性**：半离散化后 PDE 的长时间行为可以用动力系统语言分析；
- **数学物理方程**：热、波、拉普拉斯之外，还有薛定谔方程、Navier–Stokes 方程等更复杂的模型；
- **应用数学**：热传导、结构振动、电磁场与图像处理，都在同一个框架下建模。
