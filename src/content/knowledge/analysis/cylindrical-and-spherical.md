---
title: 柱坐标与球坐标：把极坐标升到三维
description: 从极坐标加一根 z 得到柱坐标，再用径向距离与两个角得到球坐标；讲清 θ/φ 两套约定之争，推导尺度因子与雅可比，给出体积元与三重积分算例，并从尺度因子统一推出梯度、散度、拉普拉斯，最终接到地球坐标系。
stages: [本科]
branches: [几何, 数学分析]
level: 进阶
studyTime: 6–8 小时
prerequisites: [极坐标与参数方程, 向量分析, 积分学, 多元链式法则]
next: [地球坐标系, 位势理论, 球谐函数, 偏微分方程]
previousArticle: geometry/polar-coordinates
nextArticle: applied-math/earth-coordinate-frames
order: 56
status: ready
references:
  - title: "Paul's Online Math Notes, Calculus II — Cylindrical Coordinates"
    url: https://tutorial.math.lamar.edu/classes/calcii/cylindricalcoords.aspx
    note: 柱坐标定义、与直角坐标互化、体积元与三重积分例题。
  - title: "Paul's Online Math Notes, Calculus II — Spherical Coordinates"
    url: https://tutorial.math.lamar.edu/classes/calcii/sphericalcoords.aspx
    note: 球坐标（此处用数学约定）、体积元与积分区域的完整讲义。
  - title: "Wolfram MathWorld — Spherical Coordinates"
    url: https://mathworld.wolfram.com/SphericalCoordinates.html
    note: 球坐标的约定、坐标曲面与算子公式，用于核对本文符号。
recommendedReading:
  - title: "Paul's Online Math Notes, Calculus II — Triple Integrals"
    url: https://tutorial.math.lamar.edu/Classes/CalcIII/TripleIntegrals.aspx
    note: 三重积分的直角坐标基础，读本文体积元之前可先复习。
  - title: "Wolfram MathWorld — Cylindrical Coordinates"
    url: https://mathworld.wolfram.com/CylindricalCoordinates.html
    note: 柱坐标的定义、坐标曲面与算子公式，可与本文柱坐标一节对照。
---

<!-- 页面底部"参考资料"和"推荐阅读"来自上方 frontmatter 的 references / recommendedReading。 -->
<!-- 注意：references/recommendedReading 的 URL 必须是 http/https，站内链接只写在正文。 -->

## 引子：从"平面上的圆"到"空间的球"

极坐标用 $(r,\theta)$ 描述平面：一个距离、一个角度。到了三维，有两种自然的升级方式：

1. **保留极坐标，再加一根 $z$**：得柱坐标 $(\rho,\theta,z)$——适合圆柱、管道、轴对称的场。
2. **把距离和角度都用上，但用两个角**：得球坐标 $(r,\theta,\varphi)$——适合球壳、点源、中心对称的场。

选哪个的判断很简单：**看问题绕什么对称**。绕一根轴对称 → 柱坐标；绕一个点对称 → 球坐标。

:::abstract[本篇要解决的问题]

1. **两套坐标怎么定义**：柱坐标加 $z$，球坐标用距离 + 极角 + 方位角。
2. **$\theta$ 和 $\varphi$ 到底谁是谁**：物理/ISO 与数学两套约定正好对调，这是最大的坑。
3. **体积元从哪来**：$\mathrm dV=\rho\,\mathrm d\rho\,\mathrm d\theta\,\mathrm dz$ 与 $r^2\sin\theta\,\mathrm dr\,\mathrm d\theta\,\mathrm d\varphi$，靠雅可比行列式统一推导。
4. **算子换坐标后长什么样**：梯度、散度、拉普拉斯在柱/球坐标下的表达式，用尺度因子一次推出，而不是三套死记。
5. **接到哪去**：地球坐标系——把球换成椭球，就是经纬高 → ECEF → ECI 那一整条链。

:::

:::tip[折叠速览]{fold}

1. **这篇解决什么问题**　把二维极坐标升到三维，给出柱/球坐标的互化、体积元与算子表达式。
2. **核心定义**　柱坐标 $(\rho,\theta,z)$；球坐标 $(r,\theta,\varphi)$，$\theta$ 极角、$\varphi$ 方位角（物理/ISO 约定）。
3. **关键公式**　$\mathrm dV_{\text{柱}}=\rho\,\mathrm d\rho\,\mathrm d\theta\,\mathrm dz$；$\mathrm dV_{\text{球}}=r^2\sin\theta\,\mathrm dr\,\mathrm d\theta\,\mathrm d\varphi$。
4. **一条小例子**　球体积 $\frac43\pi R^3$ 用球坐标三步积分即得。
5. **常见误区**　$\theta/\varphi$ 约定混用、体积元漏 $r^2\sin\theta$、把坐标奇点当物理奇点。
6. **后续连接**　地球坐标系（球 → 椭球）、位势理论、球谐函数。

:::

## 柱坐标：极坐标加一根 z

### 定义与互化

柱坐标把极坐标 $(r,\theta)$ 直接搬到 $xy$ 平面，再加一个高度 $z$。为避免和球坐标的径向距离混淆，这里的极径记作 $\rho$：

$$
x=\rho\cos\theta,\qquad y=\rho\sin\theta,\qquad z=z.
$$

反过来：

$$
\rho=\sqrt{x^2+y^2},\qquad \theta=\operatorname{atan2}(y,x),\qquad z=z.
$$

坐标曲面是三族互相垂直的面：

1. $\rho=$ 常数：以 $z$ 轴为轴的**圆柱面**；
2. $\theta=$ 常数：过 $z$ 轴的**半平面**；
3. $z=$ 常数：**水平面**。

<figure><img src="/images/analysis/cylindrical-coordinates.svg" alt="柱坐标示意图：点 P 由圆柱半径 rho、方位角 theta 和高度 z 定位，三族坐标曲面分别是圆柱面、半平面与水平面。" /><figcaption>柱坐标 = 平面上的极坐标 + 高度 $z$。$\rho=$ 常数是圆柱面，$\theta=$ 常数是过 $z$ 轴的半平面，$z=$ 常数是水平面。</figcaption></figure>

### 什么时候用柱坐标

看方程里是否只出现 $x^2+y^2$ 而不单独出现 $x$ 或 $y$：

- 圆柱 $x^2+y^2=a^2$ → $\rho=a$，一行；
- 抛物面 $z=x^2+y^2$ → $z=\rho^2$；
- 圆锥 $z^2=x^2+y^2$ → $z=\rho$（取上半支）。

这些都是**绕 $z$ 轴旋转对称**的曲面，用柱坐标能把三维问题降成二维。

## 球坐标：距离 + 两个角

### 先钉死约定：θ 和 φ 谁是谁

**这是全文最大的坑，必须先讲清楚。** 球坐标用三个量定位：径向距离 $r$、极角（从 $+z$ 轴量）、方位角（在 $xy$ 平面上从 $+x$ 轴量）。但两个角的**字母**有两套约定，正好对调：

| 约定 | 径向距离 | 极角（从 $+z$ 量） | 方位角（$xy$ 平面内） | 常见于 |
| --- | --- | --- | --- | --- |
| **物理 / ISO 80000-2** | $r$ | $\theta\in[0,\pi]$ | $\varphi\in[0,2\pi)$ | 物理、电磁学、本站点源与位势 |
| **数学** | $\rho$ 或 $r$ | $\varphi$ | $\theta\in[0,2\pi)$ | 多数微积分教材、Paul's Notes |

数学约定的理由是：让 $\theta$ 继续表示"$xy$ 平面内的角"，和二维极坐标保持一致。物理约定（ISO）的理由是：先极角后方位角的顺序更贴近球面的自然参数化。

:::danger[混用约定是灾难]

把数学教材的公式直接套到物理约定上，或反过来，$r\sin\theta$ 与 $r\cos\theta$ 会互换，算出的点完全错位。**读任何资料、任何软件前，先确认它用的是哪套约定。**

:::

**本文统一采用物理/ISO 约定**：$\theta$ = 极角，$\varphi$ = 方位角。这样后文梯度/散度公式与主流物理教材、Wikipedia 的 `Del in cylindrical and spherical coordinates` 表一致。若你手头资料是数学约定，把所有 $\theta$ 与 $\varphi$ 对调即可。

### 定义与互化

按物理/ISO 约定：

$$
x=r\sin\theta\cos\varphi,\qquad
y=r\sin\theta\sin\varphi,\qquad
z=r\cos\theta.
$$

其中 $r\ge0$，$\theta\in[0,\pi]$，$\varphi\in[0,2\pi)$。

反过来：

$$
r=\sqrt{x^2+y^2+z^2},\qquad
\theta=\arccos\frac{z}{r},\qquad
\varphi=\operatorname{atan2}(y,x).
$$

:::info[三个坐标曲面]

1. $r=$ 常数：以原点为心的**球面**；
2. $\theta=$ 常数：以 $z$ 轴为轴的**圆锥面**（$\theta=\pi/2$ 退化为 $xy$ 平面）；
3. $\varphi=$ 常数：过 $z$ 轴的**半平面**。

$r\sin\theta$ 正是点到 $z$ 轴的距离，也就是柱坐标的 $\rho$——球坐标与柱坐标的关系是 $\rho=r\sin\theta,\ z=r\cos\theta$。

:::

<figure><img src="/images/analysis/spherical-coordinates.svg" alt="球坐标示意图：点 P 由径向距离 r、极角 theta 与方位角 phi 定位，标出三个坐标曲面与 r sin theta 到 z 轴的投影。" /><figcaption>球坐标（物理/ISO 约定）：$r$ 是到原点距离，$\theta$ 是与 $+z$ 轴的夹角，$\varphi$ 是在 $xy$ 平面内的方位角。$r\sin\theta$ 是点到 $z$ 轴的距离。</figcaption></figure>

**小例子**：$r=2,\ \theta=\frac\pi3,\ \varphi=\frac\pi2$。
$x=2\sin\frac\pi3\cos\frac\pi2=0$，$y=2\sin\frac\pi3\sin\frac\pi2=\sqrt3$，$z=2\cos\frac\pi3=1$，即点 $(0,\sqrt3,1)$。

## 尺度因子与雅可比：体积元从哪来

### 尺度因子的定义

在正交曲线坐标 $(u_1,u_2,u_3)$ 里，沿第 $i$ 个坐标方向走一小步 $\mathrm du_i$，实际空间位移是 $h_i\,\mathrm du_i$。这个 $h_i$ 叫**尺度因子**（scale factor）：

$$
h_i=\sqrt{\left(\frac{\partial x}{\partial u_i}\right)^2+
\left(\frac{\partial y}{\partial u_i}\right)^2+
\left(\frac{\partial z}{\partial u_i}\right)^2}.
$$

它回答一个问题："坐标上的 1 单位，在空间里到底有多长？"

### 柱坐标的尺度因子

对 $(\rho,\theta,z)$：

1. $\partial(x,y,z)/\partial\rho=(\cos\theta,\sin\theta,0)$，模长 $h_\rho=1$；
2. $\partial(x,y,z)/\partial\theta=(-\rho\sin\theta,\rho\cos\theta,0)$，模长 $h_\theta=\rho$；
3. $\partial(x,y,z)/\partial z=(0,0,1)$，模长 $h_z=1$。

于是体积元

$$
\mathrm dV=h_\rho h_\theta h_z\,\mathrm d\rho\,\mathrm d\theta\,\mathrm dz
=\rho\,\mathrm d\rho\,\mathrm d\theta\,\mathrm dz.
$$

**为什么 $h_\theta=\rho$**：角度走同样一小段 $\mathrm d\theta$，离轴越远画出的弧越长，弧长就是 $\rho\,\mathrm d\theta$。

### 球坐标的尺度因子

对 $(r,\theta,\varphi)$（物理约定）：

1. $h_r=1$；
2. $h_\theta=r$（沿极角方向走，弧长 $r\,\mathrm d\theta$）；
3. $h_\varphi=r\sin\theta$（沿方位角方向走，圆周半径是到 $z$ 轴的距离 $r\sin\theta$，弧长 $r\sin\theta\,\mathrm d\varphi$）。

于是

$$
\mathrm dV=h_r h_\theta h_\varphi\,\mathrm dr\,\mathrm d\theta\,\mathrm d\varphi
=r^2\sin\theta\,\mathrm dr\,\mathrm d\theta\,\mathrm d\varphi.
$$

:::tip[雅可比行列式的视角]

三个尺度因子的乘积正是换元的雅可比行列式：$\vert J\vert=h_1h_2h_3$。本站《向量分析》与《矩阵求导》篇讲过换元要乘 $\vert J\vert$，这里就是它在曲线坐标里的具体样子。柱坐标 $\vert J\vert=\rho$，球坐标 $\vert J\vert=r^2\sin\theta$。

:::

<figure><img src="/images/analysis/jacobian-scale-factors.svg" alt="尺度因子示意图：球坐标中沿极角方向位移 r dtheta，沿方位角方向位移 r sin theta dphi，体积元是三者乘积。" /><figcaption>尺度因子把"坐标增量"翻译成"实际长度"。球坐标里两个角方向的尺度因子分别是 $r$ 与 $r\sin\theta$，乘上 $h_r=1$ 就得体积元。</figcaption></figure>

### 三重积分算例

**例 1：球体积。** 半径为 $R$ 的球，用球坐标积：

$$
V=\int_0^R\int_0^\pi\int_0^{2\pi}r^2\sin\theta\,\mathrm d\varphi\,\mathrm d\theta\,\mathrm dr
=\left(\frac{R^3}{3}\right)\cdot(2)\cdot(2\pi)=\frac43\pi R^3.
$$

三步都是单变量积分，$\varphi$ 与 $\theta$ 的部分直接给出 $2\pi$ 与 $2$——这就是球对称问题用球坐标的威力。

**例 2：半球壳的质量。** 内外半径 $a$ 与 $b$ 的上半球壳（$z\ge0$，即 $0\le\theta\le\frac\pi2$），密度均匀为 $\delta$。质量

$$
M=\int_a^b\int_0^{\pi/2}\int_0^{2\pi}\delta\,r^2\sin\theta\,\mathrm d\varphi\,\mathrm d\theta\,\mathrm dr
=\delta\cdot\frac{b^3-a^3}{3}\cdot1\cdot2\pi=\frac{2\pi\delta}{3}(b^3-a^3).
$$

对照：整个球壳是 $\frac{4\pi\delta}{3}(b^3-a^3)$，上半球正好一半—— symmetry 自检通过。

## 算子换坐标：用尺度因子统一推导

这一段是本篇的核心。**不给你三套死记的公式，而是从尺度因子一次推出**，这样任何正交曲线坐标都能自己算。

### 通用公式

对正交坐标 $(u_1,u_2,u_3)$ 与尺度因子 $h_1,h_2,h_3$：

1. **梯度**：$\displaystyle \nabla f=\sum_{i=1}^3\frac{1}{h_i}\frac{\partial f}{\partial u_i}\,\mathbf e_i$。
2. **散度**（设 $\mathbf A=A_1\mathbf e_1+A_2\mathbf e_2+A_3\mathbf e_3$）：$\displaystyle \nabla\cdot\mathbf A=\frac{1}{h_1h_2h_3}\sum_{i=1}^3\frac{\partial}{\partial u_i}\left(A_i\prod_{j\ne i}h_j\right)$。
3. **拉普拉斯**（取 $\nabla\cdot\nabla f$）：$\displaystyle \nabla^2 f=\frac{1}{h_1h_2h_3}\sum_{i=1}^3\frac{\partial}{\partial u_i}\left(\frac{h_1h_2h_3}{h_i^2}\frac{\partial f}{\partial u_i}\right)$。

**推导思路**：梯度来自方向导数 $\frac{\partial f}{\partial s_i}=\frac1{h_i}\frac{\partial f}{\partial u_i}$；散度来自对"穿过小六面体的通量"除以体积 $h_1h_2h_3\,\mathrm du_1\mathrm du_2\mathrm du_3$。把这两件事想通，公式就是必然结果，不是记忆负担。

### 柱坐标下的算子

代入 $h_\rho=1,\ h_\theta=\rho,\ h_z=1$：

$$
\nabla f=\frac{\partial f}{\partial\rho}\mathbf e_\rho
+\frac1\rho\frac{\partial f}{\partial\theta}\mathbf e_\theta
+\frac{\partial f}{\partial z}\mathbf e_z,
$$

$$
\nabla\cdot\mathbf A=\frac1\rho\frac{\partial(\rho A_\rho)}{\partial\rho}
+\frac1\rho\frac{\partial A_\theta}{\partial\theta}
+\frac{\partial A_z}{\partial z},
$$

$$
\nabla^2 f=\frac1\rho\frac{\partial}{\partial\rho}\left(\rho\frac{\partial f}{\partial\rho}\right)
+\frac1{\rho^2}\frac{\partial^2 f}{\partial\theta^2}
+\frac{\partial^2 f}{\partial z^2}.
$$

看散度第一项 $\frac1\rho\frac{\partial(\rho A_\rho)}{\partial\rho}$：通用公式里的 $\prod_{j\ne\rho}h_j=h_\theta h_z=\rho$，所以括号里是 $\rho A_\rho$。这样推，永远不会记错系数。

### 球坐标下的算子

代入 $h_r=1,\ h_\theta=r,\ h_\varphi=r\sin\theta$（物理约定）：

$$
\nabla f=\frac{\partial f}{\partial r}\mathbf e_r
+\frac1r\frac{\partial f}{\partial\theta}\mathbf e_\theta
+\frac1{r\sin\theta}\frac{\partial f}{\partial\varphi}\mathbf e_\varphi,
$$

$$
\nabla\cdot\mathbf A=\frac1{r^2}\frac{\partial(r^2A_r)}{\partial r}
+\frac1{r\sin\theta}\frac{\partial(\sin\theta\,A_\theta)}{\partial\theta}
+\frac1{r\sin\theta}\frac{\partial A_\varphi}{\partial\varphi},
$$

$$
\nabla^2 f=\frac1{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial f}{\partial r}\right)
+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial f}{\partial\theta}\right)
+\frac1{r^2\sin^2\theta}\frac{\partial^2 f}{\partial\varphi^2}.
$$

:::info[和向量分析篇的分工]

梯度、散度、旋度的**定义与直角坐标表达式**、三大积分定理都在本站[向量分析](/knowledge/analysis/vector-calculus/)主讲。本文只回答"换到柱/球坐标后公式长什么样、为什么长这样"，不重复定义与物理意义的阐述。

:::

**小例子（验证径向场）**：点源场 $\mathbf A=\frac{1}{r^2}\mathbf e_r$。用球坐标散度公式：

$$
\nabla\cdot\mathbf A=\frac1{r^2}\frac{\partial}{\partial r}\left(r^2\cdot\frac1{r^2}\right)=0\quad(r>0).
$$

离开原点处散度为零——这正是平方反比场在源点之外无源的表达。这个结论在电磁学里反复出现。

## 常见误区

1. **$\theta/\varphi$ 约定混用**：物理约定 $\theta$ 是极角、数学约定相反；读公式前先确认。
2. **体积元漏因子**：球坐标写成 $\mathrm dr\,\mathrm d\theta\,\mathrm d\varphi$，少了 $r^2\sin\theta$，积分全错。
3. **把 $r\sin\theta$ 当 $r$**：方位角方向的圆周半径是到 $z$ 轴的距离 $r\sin\theta$，不是到原点的距离。
4. **坐标奇点当物理奇点**：$r=0$ 处 $\theta,\varphi$ 无意义，$\theta=0,\pi$（两极）处 $\varphi$ 无意义——这是坐标的退化，不是场本身有问题。
5. **积分范围取错**：球坐标 $\theta\in[0,\pi]$、$\varphi\in[0,2\pi)$，取成 $\theta\in[0,2\pi)$ 会重复计数。
6. **散度公式系数凭记忆**：用尺度因子现推，别死记 $\frac1{r^2}\frac{\partial(\cdot)}{\partial r}$ 这类片段。
7. **以为球坐标只能描述球**：它描述任意位置，只是对球对称问题最省事。

## 知识脉络

1. **二维 → 三维**：极坐标 $(r,\theta)$ → 柱坐标 $(\rho,\theta,z)$（加高度）→ 球坐标 $(r,\theta,\varphi)$（两个角）。
2. **尺度因子是统一的钥匙**：$h_i$ 把坐标增量翻译成实际长度；体积元 $h_1h_2h_3$、梯度 $\frac1{h_i}\partial_i$、散度都从它来。
3. **雅可比行列式**：$\vert J\vert=h_1h_2h_3$，与换元积分、矩阵求导篇的雅可比是同一个概念。
4. **对称性决定坐标系**：绕轴 → 柱；绕点 → 球；这判断贯穿积分、位势场、偏微分方程。
5. **向地球坐标系过渡**：球坐标把地球当正球；真实的地球是椭球，下一步把 $r$ 换成椭球法线高，就是经纬高 → ECEF → ECI。

## 练习

**题 1**　把直角坐标 $(1,\sqrt3,2)$ 化为柱坐标与球坐标（物理/ISO 约定）。

<details><summary>查看答案</summary>

柱坐标：$\rho=\sqrt{1+3}=2$，$\theta=\operatorname{atan2}(\sqrt3,1)=\frac\pi3$，$z=2$，即 $\left(2,\frac\pi3,2\right)$。

球坐标：$r=\sqrt{1+3+4}=2\sqrt2$，$\theta=\arccos\frac{2}{2\sqrt2}=\frac\pi4$，$\varphi=\frac\pi3$，即 $\left(2\sqrt2,\frac\pi4,\frac\pi3\right)$。

</details>

**题 2**　写出曲面 $x^2+y^2+z^2=4z$ 在球坐标下的方程，并指出它是什么曲面。

<details><summary>查看答案</summary>

$r^2=4r\cos\theta$，即 $r=4\cos\theta$（$r\ne0$）。

这是球面：两边乘 $r$ 得 $r^2=4r\cos\theta$，即 $x^2+y^2+z^2=4z$，配方得 $x^2+y^2+(z-2)^2=4$——球心 $(0,0,2)$、半径 $2$ 的球。

</details>

**题 3**　用柱坐标计算 $\iiint_V(x^2+y^2)\,\mathrm dV$，其中 $V$ 是圆柱 $x^2+y^2\le a^2,\ 0\le z\le h$。

<details><summary>查看答案</summary>

$x^2+y^2=\rho^2$，$\mathrm dV=\rho\,\mathrm d\rho\,\mathrm d\theta\,\mathrm dz$：

$\displaystyle \int_0^h\int_0^{2\pi}\int_0^a\rho^2\cdot\rho\,\mathrm d\rho\,\mathrm d\theta\,\mathrm dz
=h\cdot2\pi\cdot\frac{a^4}{4}=\frac{\pi h a^4}{2}.$

</details>

**题 4**　函数 $f=r^2$（只依赖球坐标径向距离），分别用球坐标公式和直角坐标计算 $\nabla^2 f$，核对结果。

<details><summary>查看答案</summary>

球坐标：因 $f$ 与角度无关，只剩径向项：

$$\nabla^2f=\frac1{r^2}\frac{\partial}{\partial r}\left(r^2\cdot 2r\right)=\frac1{r^2}\cdot6r^2=6.$$

直角坐标：$f=x^2+y^2+z^2$，$\partial_{xx}f=\partial_{yy}f=\partial_{zz}f=2$，故 $\nabla^2f=2+2+2=6$。两者一致。

</details>

**题 5**　求半径为 $R$ 的实心球对其球心的转动惯量（密度均匀为 $\delta$）。提示：$I=\iiint\rho_{\perp}^2\,\mathrm dm$，$\rho_{\perp}$ 是到转轴的距离。

<details><summary>查看答案</summary>

取 $z$ 轴为转轴，$\rho_\perp=r\sin\theta$，$\mathrm dm=\delta\,r^2\sin\theta\,\mathrm dr\,\mathrm d\theta\,\mathrm d\varphi$：

$\displaystyle I=\delta\int_0^R\int_0^\pi\int_0^{2\pi}r^2\sin^2\theta\cdot r^2\sin\theta\,\mathrm d\varphi\,\mathrm d\theta\,\mathrm dr
=\delta\cdot\frac{R^5}{5}\cdot\frac\pi2\cdot2\pi=\frac{8\pi\delta R^5}{15}.$

总质量 $M=\delta\frac{4\pi R^3}{3}$，故 $I=\frac25MR^2$——与标准结果一致。

</details>

## 向前连接

1. **地球坐标系**：球坐标把地球当正球，但真实地球是椭球。[地球坐标系](/knowledge/applied-math/earth-coordinate-frames/)讲经纬高（大地坐标）→ ECEF → ECI → ENU/NED，把"球 → 椭球"那一步补上。
2. **向量分析与位势理论**：本文的梯度/散度/拉普拉斯公式，是电磁学、引力势、流体力学里解偏微分方程的起点。
3. **球谐函数**：球坐标下分离变量解拉普拉斯方程，角向部分就是球谐函数——量子力学与大地测量都用它。
4. **偏微分方程**：热方程、波动方程在球对称区域下用球坐标分离变量，本文的拉普拉斯算子是直接输入。
