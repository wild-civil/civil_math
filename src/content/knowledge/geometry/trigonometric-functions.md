---
title: 三角函数与单位圆
description: 从直角三角形的边比出发，以单位圆为引子，沿一条链推到图像性质、向量点积与和差公式、正弦与余弦定理、解三角形应用、反三角函数。
stages: [高中, 本科]
branches: [几何, 函数, 三角]
level: 基础
studyTime: 6–8 小时
prerequisites: [直角三角形, 相似三角形, 勾股定理, 函数与映射]
next: [三角函数与导数, 复数的辐角, 欧拉公式, 傅里叶分析]
previousArticle: algebra/polynomials-and-zeros
nextArticle: calculus/derivative-intuition
order: 31
status: ready
references:
  - title: "OpenStax, Algebra and Trigonometry 2e, 5.2 Unit Circle: Sine and Cosine Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-2-unit-circle-sine-and-cosine-functions
    note: 单位圆定义与基本恒等式的入门讲解。
  - title: OpenStax, Algebra and Trigonometry 2e, 7.2 Sum and Difference Identities
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-sum-and-difference-identities
    note: 和差公式、倍角与半角公式的系统推导。
  - title: OpenStax, Algebra and Trigonometry 2e
    url: https://openstax.org/books/algebra-and-trigonometry-2e
    note: 全书目录，可继续查阅解三角形与反三角函数章节。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 5.3 The Other Trigonometric Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-3-the-other-trigonometric-functions
    note: 正切、余割、正割与余切的定义和图像，作为六函数记号的延伸。
---

## 引子：为什么需要一条完整的链

三角函数常被拆成一堆孤立公式：诱导公式、和差公式、正弦定理、反三角函数……背起来累，还容易用错。实际上它们只有一个源头——**单位圆上的点 $(\cos\theta,\sin\theta)$**。

这篇文章从直角三角形的边比开始，把整条链一次走完。每出现一个新结论，都会交代它从哪一步来；后面用到的定理，一定已经在前面推导过。

## 一、锐角三角函数：边比定义

在直角三角形中，对锐角 $\theta$，设对边为 $y$、邻边为 $x$、斜边为 $r$。所有含 $\theta$ 的直角三角形彼此相似，所以各边之比只由 $\theta$ 决定：

$$\sin\theta=\frac{y}{r},\quad \cos\theta=\frac{x}{r},\quad \tan\theta=\frac{y}{x}=\frac{\sin\theta}{\cos\theta}$$

$$\cot\theta=\frac{x}{y},\quad \sec\theta=\frac{r}{x},\quad \csc\theta=\frac{r}{y}$$

> **定义批注：** 这套定义只适用于 $0<\theta<\frac\pi2$。直角三角形里没有钝角，也谈不上负角。现代教材主要用 $\sin,\cos,\tan$，其余三个在微积分和工程公式里还会出现，认得即可。

## 二、单位圆：把定义推广到任意角

要描述转动和周期，必须让角度取任意实数。做法是把直角三角形搬进坐标系，固定斜边为 1。

取圆心在原点、半径 $r=1$ 的单位圆。从 $x$ 轴正方向起，射线逆时针转过角 $\theta$，与圆交于 $P(x,y)$。定义

$$\boxed{\cos\theta=x,\qquad \sin\theta=y}$$

因为 $P$ 在圆上，$x^2+y^2=1$，立刻得到

$$\boxed{\sin^2\theta+\cos^2\theta=1}$$

其余四个函数按倒数定义（分母不为零处）：

$$\tan\theta=\frac{\sin\theta}{\cos\theta},\quad \cot\theta=\frac{\cos\theta}{\sin\theta},\quad \sec\theta=\frac1{\cos\theta},\quad \csc\theta=\frac1{\sin\theta}$$

<figure><img src="/images/geometry/unit-circle-trig.svg" alt="单位圆上一点 P 的坐标为 cos θ 与 sin θ，右侧列出四个象限中正弦、余弦、正切的符号。"/><figcaption>单位圆把正弦、余弦定义为交点的纵坐标与横坐标；四个象限的符号由此一目了然。</figcaption></figure>

> **定义批注：** 这不是"换个说法"，而是**扩充定义域**。锐角时新旧定义完全一致（$r=1$，故 $x=\cos\theta,\ y=\sin\theta$）；超出锐角后旧定义失效，新定义仍成立。$\tan\theta$ 在 $\cos\theta=0$ 即 $\theta=\frac\pi2+k\pi$ 处无定义，不能说"等于无穷大"。

## 三、弧度制与象限符号

弧长 $l$、半径 $r$、圆心角 $\theta$ 满足 $l=r\theta$，即 $\theta=l/r$。这个比值不随圆的大小改变；当 $r=1$，弧长数值就是弧度数。于是

$$360^\circ=2\pi\ \text{rad},\qquad 180^\circ=\pi\ \text{rad},\qquad 1^\circ=\frac\pi{180}\ \text{rad}$$

四个象限的符号直接从 $P(x,y)=(\cos\theta,\sin\theta)$ 读出：

| 象限 | $\theta$ 范围 | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
| --- | --- | --- | --- | --- |
| I | $0<\theta<\frac\pi2$ | $+$ | $+$ | $+$ |
| II | $\frac\pi2<\theta<\pi$ | $+$ | $-$ | $-$ |
| III | $\pi<\theta<\frac{3\pi}2$ | $-$ | $-$ | $+$ |
| IV | $\frac{3\pi}2<\theta<2\pi$ | $-$ | $+$ | $-$ |

口诀：**一全正，二正弦，三正切，四余弦**。

> **定义批注：** 弧度在微积分里不是"另一种单位"那么简单：只有用弧度，$\lim_{x\to0}\frac{\sin x}{x}=1$，$(\sin x)'=\cos x$ 才成立；用角度制会多出 $\frac\pi{180}$ 因子。

## 四、同角基本关系

由 $\sin^2\theta+\cos^2\theta=1$，除以 $\cos^2\theta$（要求 $\cos\theta\ne0$）：

$$1+\tan^2\theta=\sec^2\theta$$

除以 $\sin^2\theta$（要求 $\sin\theta\ne0$）：

$$1+\cot^2\theta=\csc^2\theta$$

加上商数关系 $\tan\theta=\frac{\sin\theta}{\cos\theta}$，同角关系就全了——它们都由单位圆定义导出，不需要额外背。

## 五、诱导公式：单位圆的对称

诱导公式不是符号表，而是看点 $P$ 怎么动。

**（1）负角**：$-\theta$ 与 $\theta$ 关于 $x$ 轴对称：

$$\sin(-\theta)=-\sin\theta,\qquad \cos(-\theta)=\cos\theta$$

**（2）$\pi\pm\theta$**：$\pi+\theta$ 关于原点对称，$\pi-\theta$ 关于 $y$ 轴对称：

$$\sin(\pi+\theta)=-\sin\theta,\quad \cos(\pi+\theta)=-\cos\theta;\qquad \sin(\pi-\theta)=\sin\theta,\quad \cos(\pi-\theta)=-\cos\theta$$

**（3）$\frac\pi2\pm\theta$**：$(\cos\theta,\sin\theta)$ 变为 $(\sin\theta,\cos\theta)$ 或 $(-\sin\theta,\cos\theta)$——前者是关于 $y=x$ 的反射，后者是逆时针旋转 $90^\circ$；横纵坐标互换，函数名要变：

$$\sin\left(\frac\pi2-\theta\right)=\cos\theta,\quad \cos\left(\frac\pi2-\theta\right)=\sin\theta$$

$$\sin\left(\frac\pi2+\theta\right)=\cos\theta,\quad \cos\left(\frac\pi2+\theta\right)=-\sin\theta$$

> **口诀的准确含义：** 写成 $k\cdot\frac\pi2\pm\theta$（$k$ 为整数）。$k$ 为**奇数**时 $\sin\leftrightarrow\cos$ 互换，$k$ 为**偶数**时函数名不变——"奇变偶不变"。符号这样定：暂把 $\theta$ 看作锐角，判断 $k\cdot\frac\pi2\pm\theta$ 落在哪个象限，再看**原来那个函数**在该象限的正负——"符号看象限"。例如 $\cos\left(\frac\pi2+\theta\right)$：角在第二象限，余弦为负，$k=1$ 要换成 $\sin$，故为 $-\sin\theta$。

## 六、余弦差角公式：向量点积路线

现在要推出 $\cos(\alpha-\beta)$。关键是选一个**不依赖后面定理**的工具——我们引入向量点积的坐标定义。

### 6.1 点积的坐标定义与旋转不变性

对平面向量 $\vec u=(x_1,y_1)$、$\vec v=(x_2,y_2)$，定义

$$\vec u\cdot\vec v=x_1x_2+y_1y_2$$

由勾股定理，$\vec u\cdot\vec u=x_1^2+y_1^2=|\vec u|^2$。

把向量整体旋转 $t$。由单位圆与上一节的诱导公式，旋转把 $\vec e_1=(1,0)$ 变成 $(\cos t,\sin t)$，把 $\vec e_2=(0,1)$ 变成 $(\cos(\frac\pi2+t),\sin(\frac\pi2+t))=(-\sin t,\cos t)$。旋转保持加法与数乘，所以

$$R_t(x,y)=(x\cos t-y\sin t,\ x\sin t+y\cos t)$$

直接展开，用 $\sin^2t+\cos^2t=1$，交叉项相互抵消：

$$\begin{aligned}(R_t\vec u)\cdot(R_t\vec v)&=(x_1\cos t-y_1\sin t)(x_2\cos t-y_2\sin t)\\&\quad+(x_1\sin t+y_1\cos t)(x_2\sin t+y_2\cos t)\\[2pt]&=x_1x_2+y_1y_2=\vec u\cdot\vec v\end{aligned}$$

**点积在旋转下不变。**

### 6.2 推出差角公式

取单位向量 $\vec u=(\cos\alpha,\sin\alpha)$、$\vec v=(\cos\beta,\sin\beta)$。一方面按定义

$$\vec u\cdot\vec v=\cos\alpha\cos\beta+\sin\alpha\sin\beta$$

另一方面，把两向量同时旋转 $-\beta$：$\vec v$ 变成 $(1,0)$，$\vec u$ 变成 $(\cos(\alpha-\beta),\sin(\alpha-\beta))$（旋转后角度变为 $\alpha-\beta$，这是角度相加的几何含义，不是三角公式）。由旋转不变性

$$\vec u\cdot\vec v=(\cos(\alpha-\beta),\sin(\alpha-\beta))\cdot(1,0)=\cos(\alpha-\beta)$$

两式相等：

$$\boxed{\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta}$$

> **定义批注：** 这条推导只用了单位圆定义、$\sin^2+\cos^2=1$、诱导公式、勾股定理与点积的坐标定义，**没有**用余弦定理，也没有预设和角公式。之前说"点积会循环论证"，指的是把点积**几何定义**成 $|\vec u||\vec v|\cos\theta$、再用余弦定理去证明它——那条路确实绕回去了。改成坐标定义就没有循环。

令 $\beta\to-\beta$，并用 $\cos(-\beta)=\cos\beta,\ \sin(-\beta)=-\sin\beta$：

$$\boxed{\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta}$$

## 七、和差、倍角、半角与辅助角

### 7.1 正弦与正切和差

用余角关系 $\sin x=\cos\left(\frac\pi2-x\right)$：

$$\begin{aligned}\sin(\alpha+\beta)&=\cos\left(\left(\tfrac\pi2-\alpha\right)-\beta\right)\\&=\cos\left(\tfrac\pi2-\alpha\right)\cos\beta+\sin\left(\tfrac\pi2-\alpha\right)\sin\beta\\&=\sin\alpha\cos\beta+\cos\alpha\sin\beta\end{aligned}$$

$$\boxed{\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta}$$

相除得正切和差（分子分母同除 $\cos\alpha\cos\beta$）：

$$\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta},\qquad \tan(\alpha-\beta)=\frac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}$$

> **定义批注：** 正切公式要求 $\cos\alpha\cos\beta\ne0$ 且分母不为零。当 $\alpha+\beta=\frac\pi2+k\pi$ 时原式无定义，公式分母恰好为零——同一件事的两种表现。

### 7.2 倍角与降幂

令 $\beta=\alpha$：

$$\sin2\alpha=2\sin\alpha\cos\alpha,\qquad \cos2\alpha=\cos^2\alpha-\sin^2\alpha$$

用 $\sin^2\alpha+\cos^2\alpha=1$ 得三种形式：

$$\boxed{\cos2\alpha=\cos^2\alpha-\sin^2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1}$$

反解即降幂公式：

$$\sin^2\alpha=\frac{1-\cos2\alpha}{2},\qquad \cos^2\alpha=\frac{1+\cos2\alpha}{2}$$

$$\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}$$

### 7.3 半角

把降幂公式里的 $\alpha$ 换成 $\frac\alpha2$：

$$\sin^2\frac\alpha2=\frac{1-\cos\alpha}{2},\qquad \cos^2\frac\alpha2=\frac{1+\cos\alpha}{2}$$

开方符号由 $\frac\alpha2$ 所在象限决定。两式相除消去根号：

$$\boxed{\tan\frac\alpha2=\frac{1-\cos\alpha}{\sin\alpha}=\frac{\sin\alpha}{1+\cos\alpha}}$$

> **定义批注：** 当 $\sin\alpha=0$ 或 $\cos\alpha=-1$ 时分母为零；此时 $\frac\alpha2$ 恰在 $\frac\pi2+k\pi$，$\tan\frac\alpha2$ 本来就无定义，不是公式失效。

### 7.4 辅助角

设 $R=\sqrt{a^2+b^2}$。因为 $\left(\frac aR\right)^2+\left(\frac bR\right)^2=1$，单位圆上必存在 $\left(\frac aR,\frac bR\right)$，取 $\cos\varphi=\frac aR,\ \sin\varphi=\frac bR$，则

$$\boxed{a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi),\qquad \tan\varphi=\frac ba}$$

> **定义批注：** $\tan\varphi=\frac ba$ 只能确定 $\varphi$ 到相差 $\pi$；$\varphi$ 的象限必须由 $\cos\varphi$、$\sin\varphi$ 的符号共同确定，否则整体差一个负号。

### 7.5 积化和差与和差化积

把和角式与差角式相加或相减：

$$\sin\alpha\cos\beta=\tfrac12[\sin(\alpha+\beta)+\sin(\alpha-\beta)]$$

$$\cos\alpha\sin\beta=\tfrac12[\sin(\alpha+\beta)-\sin(\alpha-\beta)]$$

$$\cos\alpha\cos\beta=\tfrac12[\cos(\alpha+\beta)+\cos(\alpha-\beta)]$$

$$\sin\alpha\sin\beta=\tfrac12[\cos(\alpha-\beta)-\cos(\alpha+\beta)]$$

令 $u=\alpha+\beta,\ v=\alpha-\beta$：

$$\sin u+\sin v=2\sin\frac{u+v}{2}\cos\frac{u-v}{2},\qquad \sin u-\sin v=2\cos\frac{u+v}{2}\sin\frac{u-v}{2}$$

$$\cos u+\cos v=2\cos\frac{u+v}{2}\cos\frac{u-v}{2},\qquad \cos u-\cos v=-2\sin\frac{u+v}{2}\sin\frac{u-v}{2}$$

## 八、图像与性质

### 8.1 从圆展开成波形

以 $\theta$ 为横坐标、$\sin\theta$ 或 $\cos\theta$ 为纵坐标，圆上的转动就被展开成曲线。

<figure><img src="/images/functions/sine-cosine-curves.svg" alt="左侧单位圆上一点随角度转动，右侧展开为正弦与余弦两条曲线。"/><figcaption>圆上点的纵坐标画出正弦曲线，横坐标画出余弦曲线；两者形状相同，只差四分之一周期。</figcaption></figure>

| 函数 | 定义域 | 值域 | 最小正周期 | 奇偶性 |
| --- | --- | --- | --- | --- |
| $\sin x$ | $\mathbb R$ | $[-1,1]$ | $2\pi$ | 奇函数 |
| $\cos x$ | $\mathbb R$ | $[-1,1]$ | $2\pi$ | 偶函数 |
| $\tan x$ | $\mathbb R\setminus\{\frac\pi2+k\pi\}$ | $\mathbb R$ | $\pi$ | 奇函数 |

$\tan$ 的周期是 $\pi$：转半圈后正弦余弦同时变号，比值不变。它在 $x=\frac\pi2+k\pi$ 处有竖直渐近线，不是"取到无穷大"。

常用特殊角：

| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\pi$ | $\frac{3\pi}2$ | $2\pi$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $0$ | $-1$ | $0$ |
| $\cos x$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-1$ | $0$ | $1$ |
| $\tan x$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | 无定义 | $0$ | 无定义 | $0$ |

### 8.2 单调区间

| 函数 | 递增区间 | 递减区间 |
| --- | --- | --- |
| $\sin x$ | $\left[-\frac\pi2+2k\pi,\ \frac\pi2+2k\pi\right]$ | $\left[\frac\pi2+2k\pi,\ \frac{3\pi}2+2k\pi\right]$ |
| $\cos x$ | $\left[\pi+2k\pi,\ 2\pi+2k\pi\right]$ | $\left[2k\pi,\ \pi+2k\pi\right]$ |
| $\tan x$ | $\left(-\frac\pi2+k\pi,\ \frac\pi2+k\pi\right)$ | 无（每个分支都递增） |

$k\in\mathbb Z$。正切只能在每个分支内说递增，跨渐近线时会从 $+\infty$ 跳到 $-\infty$。

### 8.3 图像变换

$y=A\sin(\omega x+\varphi)+k$ 中：$|A|$ 是振幅，$\frac{2\pi}{|\omega|}$ 是周期，$\varphi$ 是相位，$k$ 是竖直平移。

<figure><img src="/images/functions/sine-transformations.svg" alt="同一坐标系中比较 sin x、2 sin x 与 sin(2x+π/2)，展示振幅、周期与相位的变化。"/><figcaption>绿色曲线振幅变成 2；橙色曲线周期减半并左移四分之一周期；灰色是基准 y=sin x。</figcaption></figure>

水平平移量要解 $\omega x+\varphi=0$，即 $-\frac\varphi\omega$。例如 $\sin\left(2x+\frac\pi2\right)=\sin2\left(x+\frac\pi4\right)$，左移 $\frac\pi4$ 而不是 $\frac\pi2$。

注意 7.4 的辅助角公式正是这种变换：两个同频正弦叠加，结果还是同频正弦，只是振幅与相位变了。物理里的简谐振动合成，本质就是一次图像变换。

## 九、正弦定理与余弦定理

约定：三角形 $ABC$ 中，角 $A,B,C$ 的对边分别为 $a,b,c$。

### 9.1 余弦定理

从 $B$ 向 $AC$ 作高，垂足 $D$。由锐角三角比：

$$AD=c\cos A,\qquad BD=c\sin A,\qquad DC=b-c\cos A$$

<figure><img src="/images/geometry/law-of-cosines.svg" alt="三角形 ABC 中从 B 向 AC 作高，垂足 D，把余弦定理拆成两次勾股。"/><figcaption>同一条高把原三角形拆成两个直角三角形，两次勾股相加即得余弦定理。</figcaption></figure>

在直角三角形 $BDC$ 中用勾股定理：

$$a^2=BD^2+DC^2=c^2\sin^2A+(b-c\cos A)^2=b^2+c^2-2bc\cos A$$

$$\boxed{a^2=b^2+c^2-2bc\cos A}$$

$A=90^\circ$ 时退化为勾股定理，所以它是勾股定理的推广。反解得 $\cos A=\frac{b^2+c^2-a^2}{2bc}$，可由三边求角。

> **定义批注：** $A$ 为钝角时垂足落在延长线上，$\cos A<0$ 且 $DC=b-c\cos A>b$，代数推导完全不变。还可判断形状：$a^2>b^2+c^2$ 则 $A$ 钝角，相等则直角，小于则锐角。

### 9.2 回头看余弦差角：弦长法（备选）

学完余弦定理，可以补上第六节的另一种证法：单位圆上 $A(\cos\alpha,\sin\alpha)$、$B(\cos\beta,\sin\beta)$，弦长

$$AB^2=(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)$$

而三角形 $OAB$ 中 $OA=OB=1$、夹角 $\alpha-\beta$，由余弦定理 $AB^2=2-2\cos(\alpha-\beta)$。对照即得同一公式。

<figure><img src="/images/geometry/chord-cosine-difference.svg" alt="单位圆上两点 A、B 与原点构成三角形，弦长可用坐标差或余弦定理两种方式计算。"/><figcaption>同一条弦算两次：这条路线要等余弦定理出现后才走得通，所以正文首选第六节的点积路线。</figcaption></figure>

### 9.3 正弦定理与外接圆

同一面积有三种写法：

$$S=\frac12bc\sin A=\frac12ca\sin B=\frac12ab\sin C$$

两两相等，得

$$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}$$

再看公共比值：把三角形放进半径为 $R$ 的外接圆。弦 $a$ 所对圆周角为 $A$，圆心角为 $2A$；作垂线平分弦与圆心角，得 $\frac a2=R\sin A$，所以

$$\boxed{\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R}$$

<figure><img src="/images/geometry/law-of-sines.svg" alt="三角形 ABC 内接于半径 R 的圆，边 a 所对圆心角为 2A，作垂线得到 a 等于 2R 乘以 sin A。"/><figcaption>弦长的一半等于半径乘圆心角一半的正弦，因此公共比值就是外接圆直径。</figcaption></figure>

大边对大角：$a>b\iff A>B$，这条性质在检验解时很有用。

### 9.4 选定理与 SSA 二义性

| 已知条件 | 首选 | 说明 |
| --- | --- | --- |
| 两边及夹角（SAS） | 余弦定理求第三边 | 再求角 |
| 三边（SSS） | 余弦定理求角 | 用 $\cos A=(b^2+c^2-a^2)/2bc$，避免二义性 |
| 两角及一边（ASA/AAS） | 正弦定理 | 解唯一 |
| 两边及其中一边的对角（SSA） | 正弦定理，但要检验 | 可能无解、一解或两解 |

SSA 时 $\sin B=\frac{b\sin A}{a}$。记 $h=b\sin A$（$C$ 到直线 $AB$ 的距离）。$A$ 为锐角时：

- $a<h$：无解；$a=h$：一解（直角）；
- $h<a<b$：两解；$a\ge b$：一解。

$A$ 为直角或钝角时，必须 $a>b$ 才有解，且只有一解。

### 9.5 算例

**（SAS）** $b=5,\ c=7,\ A=60^\circ$：

$$a^2=25+49-70\cos60^\circ=39,\quad a=\sqrt{39}\approx6.24$$

$$\sin B=\frac{5\sin60^\circ}{\sqrt{39}}\approx0.693$$

因 $b<a$，应有 $B<A$，取 $B\approx43.9^\circ$。

**（SSA）** $A=30^\circ,\ b=10,\ a=6$：$h=10\sin30^\circ=5$，而 $5<6<10$，故两解：

$$\sin B=\frac{10\sin30^\circ}{6}=\frac56\ \Longrightarrow\ B_1\approx56.4^\circ,\quad B_2\approx123.6^\circ$$

$A+B_1=86.4^\circ$、$A+B_2=153.6^\circ$，都小于 $180^\circ$，两组都合法。

## 十、解三角形的应用

### 10.1 建模流程

真实测量的困难不在计算，而在把"不能量"的东西变成三角形的一条边：选可测基线 → 量夹角 → 画图标清"大写角对小写边" → 选定理 → 计算 → 检验。

<figure><img src="/images/geometry/solving-triangles-measurement.svg" alt="在河的一侧取基线 AB 等于 100 米，测得对岸目标 C 的两个夹角，作垂线得到河宽约 63.4 米。"/><figcaption>河宽无法直接量取，但基线和两个夹角都能测，于是河宽变成三角形的高。</figcaption></figure>

### 10.2 测河宽

基线 $AB=100\,\text{m}$，对岸目标 $C$ 满足 $\angle A=45^\circ$、$\angle B=60^\circ$，求河宽 $h$。

$$\angle C=180^\circ-45^\circ-60^\circ=75^\circ,\qquad b=\frac{100\sin60^\circ}{\sin75^\circ}\approx89.66\,\text{m}$$

$$h=b\sin45^\circ\approx63.4\,\text{m}$$

$h$ 是从 $C$ 到 $AB$ 的高，不是边 $a$ 或 $b$。

### 10.3 双仰角测高

在离塔较远的点 $P$ 测仰角 $\alpha$，向塔前进 $d$ 到 $Q$ 测仰角 $\beta$（$\beta>\alpha$）。设 $Q$ 到塔底距离为 $x$：

$$h=x\tan\beta=(x+d)\tan\alpha\ \Longrightarrow\ \boxed{h=\frac{d\tan\alpha\tan\beta}{\tan\beta-\tan\alpha}}$$

取 $d=50\,\text{m}$、$\alpha=30^\circ$、$\beta=45^\circ$，得 $h\approx68.3\,\text{m}$。仰角、俯角都是与**水平线**的夹角；若 $\alpha=\beta$，公式分母为零，物理上无解。

### 10.4 方位角

方位角从**正北**顺时针量到目标方向，范围 $0^\circ\sim360^\circ$，与数学里"从 $x$ 轴逆时针"的约定不同。

船在 $O$ 点测灯塔 $A$ 方位角 $060^\circ$、距离 $10\,\text{km}$，灯塔 $B$ 方位角 $120^\circ$、距离 $8\,\text{km}$。两视线夹角 $60^\circ$，用余弦定理：

$$AB^2=100+64-2\cdot10\cdot8\cos60^\circ=84,\qquad AB\approx9.17\,\text{km}$$

### 10.5 检验

内角和必须是 $180^\circ$；最大边对最大角；量级要合理；SSA 要回到 9.4 的判据确认解的个数；有效数字服从角度测量精度，不要保留七位小数制造虚假精确。

## 十一、反三角函数

### 11.1 主值区间

反函数存在的条件是原函数一一对应。$\sin$ 在 $\mathbb R$ 上不是：$\sin0=\sin\pi=0$。于是各挑一段单调且取遍值域的区间：

- $\sin$ 限制在 $\left[-\frac\pi2,\frac\pi2\right]$，$\cos$ 限制在 $[0,\pi]$，$\tan$ 限制在 $\left(-\frac\pi2,\frac\pi2\right)$。

定义

$$\arcsin:[-1,1]\to\left[-\frac\pi2,\frac\pi2\right],\quad \arccos:[-1,1]\to[0,\pi],\quad \arctan:\mathbb R\to\left(-\frac\pi2,\frac\pi2\right)$$

<figure><img src="/images/functions/inverse-trig-graphs.svg" alt="反正弦与反余弦在输入负一到一之间的图像，以及反正切的全局图像与水平渐近线。"/><figcaption>三条反函数曲线来自原函数的单调弧；虚线是反正切的水平渐近线。</figcaption></figure>

> **定义批注：** 主值区间是约定，不是唯一数学事实。写 $\arcsin x$ 而不是 $\sin^{-1}x$，后者容易被误读成 $\frac1{\sin x}$。

### 11.2 恒等式

正方向无条件成立：

$$\sin(\arcsin x)=x\ (x\in[-1,1]),\quad \cos(\arccos x)=x\ (x\in[-1,1]),\quad \tan(\arctan x)=x\ (x\in\mathbb R)$$

反方向只在主值区间成立：

$$\arcsin(\sin x)=x\ \text{仅当}\ x\in\left[-\frac\pi2,\frac\pi2\right],\quad \arccos(\cos x)=x\ \text{仅当}\ x\in[0,\pi]$$

例如 $\arcsin(\sin\frac{5\pi}6)=\arcsin\frac12=\frac\pi6$，不是 $\frac{5\pi}6$。

对称关系：

$$\arcsin x+\arccos x=\frac\pi2,\quad \arcsin(-x)=-\arcsin x,\quad \arctan(-x)=-\arctan x,\quad \arccos(-x)=\pi-\arccos x$$

第一条：设 $\theta=\arcsin x$，则 $\frac\pi2-\theta\in[0,\pi]$ 且 $\cos\left(\frac\pi2-\theta\right)=\sin\theta=x$，故 $\arccos x=\frac\pi2-\theta$。

### 11.3 反正切加法公式

令 $\alpha=\arctan u,\ \beta=\arctan v$，由 7.1 的正切和角公式 $\tan(\alpha+\beta)=\frac{u+v}{1-uv}$。但 $\alpha+\beta$ 不一定在主值区间内：

$$\arctan u+\arctan v=\arctan\frac{u+v}{1-uv}+k\pi$$

$$k=\begin{cases}0,&uv<1\\ 1,&uv>1\ \text{且}\ u>0,v>0\\ -1,&uv>1\ \text{且}\ u<0,v<0\end{cases}$$

$uv=1$ 时和为 $\pm\frac\pi2$，正切无定义。验算 $u=v=2$：$\arctan2+\arctan2\approx2.214$，而 $\arctan\frac4{1-4}\approx-0.927$，加 $\pi$ 才对。

### 11.4 SSA 二义性的来源

9.4 里 $\sin B=\frac{b\sin A}{a}$ 给出两个候选角：$B_1=\arcsin(\cdot)$ 是主值，$B_2=\pi-B_1$ 是补角。$\arcsin$ 只给第一个，第二个必须由"正弦在 $(0,\pi)$ 上不一一对应"补出来，再用内角和与大边对大角筛选。反三角函数不是新技巧，而是把"取哪个角"变成明确的主值约定。

### 11.5 导数预告

等学完导数，用反函数求导法则可得

$$(\arcsin x)'=\frac1{\sqrt{1-x^2}},\qquad (\arccos x)'=-\frac1{\sqrt{1-x^2}},\qquad (\arctan x)'=\frac1{1+x^2}$$

几何上，反函数图像是原函数关于 $y=x$ 的镜像，斜率互为倒数。这里先记住结论，证明留给导数篇。

## 十二、整条链

1. 锐角边比 $\to$ 单位圆定义 $(\cos\theta,\sin\theta)$ $\to\sin^2+\cos^2=1$；
2. 弧度制与对称性 $\to$ 象限符号、诱导公式；
3. 点积坐标定义 + 旋转不变性 $\to$ 余弦差角（**不依赖后续定理**）；
4. 余角关系与相除 $\to$ 正弦、正切和差；令 $\beta=\alpha\to$ 倍角、降幂、半角；逆用 $\to$ 辅助角、积化和差；
5. 沿圆读图 $\to$ 周期、奇偶、单调、图像变换；
6. 作高 + 勾股 $\to$ 余弦定理；面积 + 外接圆 $\to$ 正弦定理；此时回头可得弦长法的差角推导；
7. 定理用于测量 $\to$ 解三角形；SSA 二义性 $\to$ 限制定义域 $\to$ 反三角函数；
8. 反函数求导 $\to$ 三角函数的导数；下一步是欧拉公式与傅里叶分析。

**全链自洽，不需要背彼此孤立的公式。**

## 常见误区

- 把锐角定义套到钝角或负角；角度与弧度混用。
- 忽略 $\tan$ 在 $\frac\pi2+k\pi$ 无定义。
- "奇变偶不变"只看 $k$ 的奇偶，忘了"符号看象限"要把 $\theta$ 当锐角。
- 把 $\sin(2x+\frac\pi2)$ 说成左移 $\frac\pi2$（实际 $\frac\pi4$）；振幅写成 $A$ 而非 $|A|$；说正切在整个定义域递增。
- 余弦定理符号写反；三边求角先用正弦导致二义性；SSA 漏解。
- 仰角、俯角当成与竖直线的夹角；方位角从正东起算。
- 以为 $\arcsin(\sin x)=x$ 恒成立；把 $\sin^{-1}x$ 当成 $\frac1{\sin x}$；反正切加法漏 $k\pi$。

## 向前连接

往分析走：反函数求导法则给出三角函数的导数，再由 $\lim_{x\to0}\frac{\sin x}{x}=1$ 打通极限与微分；欧拉公式 $e^{i\theta}=\cos\theta+i\sin\theta$ 把三角函数接进复数与指数；最后所有周期信号都能拆成正弦与余弦的叠加——傅里叶分析。往代数走：点积路线通向内积空间与线性代数。
