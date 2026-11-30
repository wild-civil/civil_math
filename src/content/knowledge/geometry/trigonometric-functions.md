---
title: 三角函数与单位圆
description: 从直角三角形的边比出发，用单位圆把三角函数推广到任意角，再沿对称性一路推出诱导公式、和差公式、倍角与半角公式。
stages: [高中, 本科]
branches: [几何, 函数, 三角]
level: 基础
studyTime: 3–4 小时
prerequisites: [直角三角形, 相似三角形, 勾股定理, 弧度初步]
next: [三角函数的图像与性质, 正弦定理与余弦定理, 欧拉公式, 三角函数与导数]
previousArticle: algebra/polynomials-and-zeros
nextArticle: linear-algebra/vectors-and-linear-combinations
order: 31
status: ready
references:
  - title: "OpenStax, Algebra and Trigonometry 2e, 5.2 Unit Circle: Sine and Cosine Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-2-unit-circle-sine-and-cosine-functions
    note: 单位圆定义、特殊角与基本恒等式的入门讲解。
  - title: OpenStax, Algebra and Trigonometry 2e, 7.2 Sum and Difference Identities
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-sum-and-difference-identities
    note: 和差公式、倍角与半角公式的系统推导。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 5.3 The Other Trigonometric Functions
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-3-the-other-trigonometric-functions
    note: 正切、余割、正割与余切的定义和图像，作为本文六函数记号的自然延伸。
---

## 先从直角三角形里的边比说起

给定一个锐角 $\theta$，把它放进任意一个直角三角形里。由于所有含 $\theta$ 的直角三角形彼此相似，各边之比只由 $\theta$ 决定，与三角形大小无关。于是我们可以给这些比值起名字。

设对边为 $y$、邻边为 $x$、斜边为 $r$：

$$\sin\theta=\frac{y}{r},\qquad \cos\theta=\frac{x}{r},\qquad \tan\theta=\frac{y}{x}=\frac{\sin\theta}{\cos\theta}$$

另外三个是倒数：

$$\cot\theta=\frac{x}{y},\qquad \sec\theta=\frac{r}{x},\qquad \csc\theta=\frac{r}{y}$$

> **定义批注：** 这套定义只适用于 $0<\theta<\frac{\pi}{2}$ 的锐角——因为直角三角形里没有钝角，也谈不上负角。现代教材主要使用 $\sin,\cos,\tan$；$\cot,\sec,\csc$ 在微积分和工程公式里还会出现，认得即可。

## 单位圆：把定义推广到任意角

锐角定义不够用。要描述转动、波动和周期，必须让角度取任意实数。做法是把直角三角形搬进坐标系，并固定斜边长度。

取圆心在原点、半径 $r=1$ 的单位圆。从 $x$ 轴正方向起，射线绕原点转过角 $\theta$（逆时针为正），与圆交于点 $P(x,y)$。定义

$$\boxed{\cos\theta=x,\qquad \sin\theta=y}$$

由于 $P$ 在单位圆上，$x^2+y^2=1$，立刻得到最基础恒等式：

$$\boxed{\sin^2\theta+\cos^2\theta=1}$$

其余四个函数在 $\cos\theta$、$\sin\theta$ 非零处按倒数定义：

$$\tan\theta=\frac{\sin\theta}{\cos\theta},\quad \cot\theta=\frac{\cos\theta}{\sin\theta},\quad \sec\theta=\frac{1}{\cos\theta},\quad \csc\theta=\frac{1}{\sin\theta}$$

<figure><img src="/images/geometry/unit-circle-trig.svg" alt="单位圆上一点 P 的坐标为 cos θ 与 sin θ，右侧列出四个象限中正弦、余弦、正切的符号。"/><figcaption>单位圆把正弦、余弦定义为交点的纵坐标与横坐标；四个象限的符号由此一目了然。</figcaption></figure>

> **定义批注：** 这一步不是"换个说法"，而是**扩充定义域**。当 $\theta$ 是锐角时，新定义与直角三角形定义完全一致（此时 $r=1$，故 $x=\cos\theta,\ y=\sin\theta$）；当 $\theta$ 超出锐角范围，旧定义无法解释，新定义仍然有意义。另外，$\tan\theta$ 在 $\cos\theta=0$ 即 $\theta=\frac{\pi}{2}+k\pi$ 处没有定义，不能写成"等于无穷大"。

## 弧度制：为什么 $180^\circ=\pi$

角度有两种度量方式。弧度制的出发点是弧长与半径的比值：圆心角 $\theta$ 所对弧长为 $l$，则

$$l=r\theta \quad\Longleftrightarrow\quad \theta=\frac{l}{r}$$

这个比值与圆的大小无关：把圆放大，$l$ 和 $r$ 同倍放大，商不变。当 $r=1$ 时，弧长数值恰好等于角度的弧度数。

整圆周长 $2\pi r$，对应 $360^\circ$，所以

$$360^\circ=2\pi\ \text{rad},\qquad 180^\circ=\pi\ \text{rad},\qquad 1^\circ=\frac{\pi}{180}\ \text{rad}$$

> **定义批注：** 弧度不是"另一种单位然后要换算"那么简单。在弧度制下，$\lim_{x\to0}\frac{\sin x}{x}=1$，进而 $(\sin x)'=\cos x$。若用角度制，求导会多出一个 $\frac{\pi}{180}$ 因子。微积分里默认使用弧度。

## 四个象限的符号

由 $P(x,y)=(\cos\theta,\sin\theta)$ 直接读出：

| 象限 | $\theta$ 范围 | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
| --- | --- | --- | --- | --- |
| I | $0<\theta<\frac{\pi}{2}$ | $+$ | $+$ | $+$ |
| II | $\frac{\pi}{2}<\theta<\pi$ | $+$ | $-$ | $-$ |
| III | $\pi<\theta<\frac{3\pi}{2}$ | $-$ | $-$ | $+$ |
| IV | $\frac{3\pi}{2}<\theta<2\pi$ | $-$ | $+$ | $-$ |

口诀：**一全正，二正弦，三正切，四余弦**。

## 基本关系：从平方关系衍生

由 $\sin^2\theta+\cos^2\theta=1$ 出发，除以 $\cos^2\theta$（要求 $\cos\theta\ne0$）：

$$1+\tan^2\theta=\sec^2\theta$$

除以 $\sin^2\theta$（要求 $\sin\theta\ne0$）：

$$1+\cot^2\theta=\csc^2\theta$$

加上商数关系 $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$，这三条就是全部"同角基本关系"。它们都由单位圆定义导出，不需要额外记忆。

## 诱导公式：本质是单位圆的对称

诱导公式不是一堆要背的符号表，而是把角变换后看点 $P$ 怎么动。

**（1）负角**：$-\theta$ 与 $\theta$ 关于 $x$ 轴对称，横坐标不变、纵坐标变号：

$$\boxed{\sin(-\theta)=-\sin\theta},\qquad \boxed{\cos(-\theta)=\cos\theta}$$

**（2）$\pi\pm\theta$**：$\pi+\theta$ 关于原点对称，$\pi-\theta$ 关于 $y$ 轴对称：

$$\sin(\pi+\theta)=-\sin\theta,\qquad \cos(\pi+\theta)=-\cos\theta$$

$$\sin(\pi-\theta)=\sin\theta,\qquad \cos(\pi-\theta)=-\cos\theta$$

**（3）$\frac{\pi}{2}\pm\theta$**：点 $(\cos\theta,\sin\theta)$ 变为 $(\sin\theta,\cos\theta)$ 或 $(-\sin\theta,\cos\theta)$——前者是关于 $y=x$ 的反射，后者是逆时针旋转 $90^\circ$。两者都使横纵坐标互换（可能带符号），函数名要变：

$$\sin\left(\frac{\pi}{2}-\theta\right)=\cos\theta,\qquad \cos\left(\frac{\pi}{2}-\theta\right)=\sin\theta$$

$$\sin\left(\frac{\pi}{2}+\theta\right)=\cos\theta,\qquad \cos\left(\frac{\pi}{2}+\theta\right)=-\sin\theta$$

> **口诀的准确含义：** 把角写成 $k\cdot\frac{\pi}{2}\pm\theta$（$k$ 为整数）。$k$ 为**奇数**时 $\sin$ 与 $\cos$ 互换（函数名变），$k$ 为**偶数**时函数名不变——这就是"奇变偶不变"。符号则这样定：暂把 $\theta$ 看作锐角，判断 $k\cdot\frac{\pi}{2}\pm\theta$ 落在哪个象限，再看**原来那个函数**在该象限是正还是负——这就是"符号看象限"。例如 $\cos\left(\frac{\pi}{2}+\theta\right)$：$\frac{\pi}{2}+\theta$ 在第二象限，余弦在第二象限为负，且 $k=1$ 为奇数要换成 $\sin$，故结果为 $-\sin\theta$。

## 余弦差角公式：整条链的枢纽

在单位圆上取两点 $A(\cos\alpha,\sin\alpha)$、$B(\cos\beta,\sin\beta)$。先算弦长 $AB$ 的平方：

$$AB^2=(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2$$

展开，并用 $\cos^2\alpha+\sin^2\alpha=1$、$\cos^2\beta+\sin^2\beta=1$：

$$AB^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)$$

另一方面，三角形 $OAB$ 中 $OA=OB=1$，夹角为 $\alpha-\beta$。由余弦定理：

$$AB^2=1^2+1^2-2\cos(\alpha-\beta)=2-2\cos(\alpha-\beta)$$

两式对照，得到**余弦差角公式**：

$$\boxed{\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta}$$

<figure><img src="/images/geometry/chord-cosine-difference.svg" alt="单位圆上两点 A、B 与原点构成三角形，弦长可用坐标差或余弦定理两种方式计算。"/><figcaption>同一条弦用坐标算一次、用余弦定理算一次，对照即得余弦差角公式。</figcaption></figure>

> **为什么不用点积直接推？** 向量点积写法 $\overrightarrow{OA}\cdot\overrightarrow{OB}=|\overrightarrow{OA}||\overrightarrow{OB}|\cos(\alpha-\beta)$ 更短，但它依赖"点积等于长度乘积乘夹角余弦"这一结论，而该结论通常由余弦定理证明。用弦长法把依据摊开，就能看清整条链只用到勾股定理与余弦定理，没有偷偷预设和差公式。

令 $\beta\to-\beta$，并用 $\cos(-\beta)=\cos\beta,\ \sin(-\beta)=-\sin\beta$：

$$\boxed{\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta}$$

## 正弦与正切的和差公式

用余角关系 $\sin x=\cos\left(\frac{\pi}{2}-x\right)$，把正弦转换成已知的余弦差角：

$$\begin{aligned}\sin(\alpha+\beta)&=\cos\left(\frac{\pi}{2}-\alpha-\beta\right)=\cos\left(\left(\tfrac{\pi}{2}-\alpha\right)-\beta\right)\\[2pt]&=\cos\left(\tfrac{\pi}{2}-\alpha\right)\cos\beta+\sin\left(\tfrac{\pi}{2}-\alpha\right)\sin\beta\\[2pt]&=\sin\alpha\cos\beta+\cos\alpha\sin\beta\end{aligned}$$

把 $\beta\to-\beta$，得 $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$。于是

$$\boxed{\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta}$$

正切公式由商数关系相除得到，分子分母同除 $\cos\alpha\cos\beta$：

$$\tan(\alpha+\beta)=\frac{\sin\alpha\cos\beta+\cos\alpha\sin\beta}{\cos\alpha\cos\beta-\sin\alpha\sin\beta}=\boxed{\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}}$$

$$\tan(\alpha-\beta)=\boxed{\frac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}}$$

> **定义批注：** 正切公式要求 $\cos\alpha\cos\beta\ne0$ 且分母不为零。当 $\alpha+\beta=\frac{\pi}{2}+k\pi$ 时原式无定义，公式分母恰好为零——这不是矛盾，而是同一件事的两种表现。

## 倍角与降幂

令 $\beta=\alpha$，从上面的和角公式直接得到：

$$\sin2\alpha=2\sin\alpha\cos\alpha$$

$$\cos2\alpha=\cos^2\alpha-\sin^2\alpha$$

再用 $\sin^2\alpha+\cos^2\alpha=1$ 消去其中一项，得到三种等价形式：

$$\boxed{\cos2\alpha=\cos^2\alpha-\sin^2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1}$$

把后两式反解，就是常用的**降幂公式**——把二次幂变成一次角：

$$\sin^2\alpha=\frac{1-\cos2\alpha}{2},\qquad \cos^2\alpha=\frac{1+\cos2\alpha}{2}$$

正切倍角令 $\alpha=\beta$：

$$\boxed{\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}}$$

## 半角公式

把降幂公式里的 $\alpha$ 换成 $\frac{\alpha}{2}$：

$$\sin^2\frac{\alpha}{2}=\frac{1-\cos\alpha}{2},\qquad \cos^2\frac{\alpha}{2}=\frac{1+\cos\alpha}{2}$$

开方时符号由 $\frac{\alpha}{2}$ 所在象限决定，不能直接写死正负。两式相除可消去根号：

$$\boxed{\tan\frac{\alpha}{2}=\frac{1-\cos\alpha}{\sin\alpha}=\frac{\sin\alpha}{1+\cos\alpha}}$$

> **定义批注：** 后一个等号来自分子分母同乘 $1+\cos\alpha$，并用 $\sin^2\alpha=1-\cos^2\alpha$。当 $\sin\alpha=0$ 或 $\cos\alpha=-1$ 时相应分母为零；此时 $\frac{\alpha}{2}$ 恰好落在 $\frac{\pi}{2}+k\pi$，$\tan\frac{\alpha}{2}$ 本来就没有定义，所以不是公式失效。

## 辅助角公式：把两个振动合成一个

形如 $a\sin x+b\cos x$ 的式子，可以合并成一个带相位移动的正弦。设 $R=\sqrt{a^2+b^2}$，则

$$a\sin x+b\cos x=R\left(\frac{a}{R}\sin x+\frac{b}{R}\cos x\right)$$

因为 $\left(\frac{a}{R}\right)^2+\left(\frac{b}{R}\right)^2=1$，单位圆上必存在一点 $\left(\frac{a}{R},\frac{b}{R}\right)$，即可取 $\cos\varphi=\frac{a}{R},\ \sin\varphi=\frac{b}{R}$。由正弦和角公式：

$$\boxed{a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi),\qquad \tan\varphi=\frac{b}{a}}$$

> **定义批注：** $\tan\varphi=\frac{b}{a}$ 只能确定 $\varphi$ 到相差 $\pi$ 的程度；$\varphi$ 的象限要由 $\cos\varphi=\frac{a}{R},\ \sin\varphi=\frac{b}{R}$ 共同确定。若只用 $\arctan(b/a)$ 而不看 $(a,b)$ 的符号，会整体差一个负号。

## 积化和差与和差化积

把正弦、余弦的和角式与差角式相加或相减，交叉项会抵消：

$$\sin\alpha\cos\beta=\tfrac12\big[\sin(\alpha+\beta)+\sin(\alpha-\beta)\big]$$

$$\cos\alpha\sin\beta=\tfrac12\big[\sin(\alpha+\beta)-\sin(\alpha-\beta)\big]$$

$$\cos\alpha\cos\beta=\tfrac12\big[\cos(\alpha+\beta)+\cos(\alpha-\beta)\big]$$

$$\sin\alpha\sin\beta=\tfrac12\big[\cos(\alpha-\beta)-\cos(\alpha+\beta)\big]$$

令 $u=\alpha+\beta,\ v=\alpha-\beta$，则 $\alpha=\frac{u+v}{2},\ \beta=\frac{u-v}{2}$，代入即得和差化积：

$$\sin u+\sin v=2\sin\frac{u+v}{2}\cos\frac{u-v}{2}$$

$$\sin u-\sin v=2\cos\frac{u+v}{2}\sin\frac{u-v}{2}$$

$$\cos u+\cos v=2\cos\frac{u+v}{2}\cos\frac{u-v}{2}$$

$$\cos u-\cos v=-2\sin\frac{u+v}{2}\sin\frac{u-v}{2}$$

## 整条推导链

所有公式只有一个源头：**单位圆定义**。

1. $\cos\theta=x,\ \sin\theta=y$（定义）$\Rightarrow \sin^2\theta+\cos^2\theta=1$；
2. 单位圆的对称性 $\Rightarrow$ 负角、$\pi\pm\theta$、$\frac{\pi}{2}\pm\theta$ 的诱导公式；
3. 弦长 + 余弦定理 $\Rightarrow \cos(\alpha-\beta)$；
4. 余角关系 $\Rightarrow \sin(\alpha\pm\beta)$；相除 $\Rightarrow \tan(\alpha\pm\beta)$；
5. 令 $\beta=\alpha$ $\Rightarrow$ 倍角；反解 $\Rightarrow$ 降幂与半角；
6. 逆用和角公式 $\Rightarrow$ 辅助角；和差式加减 $\Rightarrow$ 积化和差与和差化积。

**全链自洽，不需要额外背诵彼此孤立的公式。**

## 常见误区

- 把锐角定义直接套到钝角或负角：直角三角形里根本没有这些角，必须先换成单位圆定义。
- 角度与弧度混用：写 $\sin30$ 之前先确认是 $30^\circ$ 还是 $30$ 弧度。
- 忽略定义域：$\tan\theta$ 在 $\theta=\frac{\pi}{2}+k\pi$ 无定义；半角公式在那类点会出现 $0/0$。
- 用"奇变偶不变"时只看 $k$ 的奇偶、忘了"符号看象限"要把 $\theta$ 当锐角判断。
- 辅助角只写 $\tan\varphi=\frac{b}{a}$：当 $a<0$ 时会差 $\pi$，必须同时用 $\cos\varphi$、$\sin\varphi$ 的符号定位。
- 半角开方后不加象限分析，直接写成正值。

## 向前连接

单位圆给出了正弦、余弦的**几何定义**。下一步可以：沿圆周读出周期性，画出 $y=\sin x$ 与 $y=\cos x$ 的图像；在三角形中用正弦定理与余弦定理处理不可直接测量的问题；用欧拉公式 $e^{i\theta}=\cos\theta+i\sin\theta$ 把三角函数接进复数与指数；在微积分中由 $\lim_{x\to0}\frac{\sin x}{x}=1$ 推出三角函数的导数，进而打开傅里叶分析的大门。
