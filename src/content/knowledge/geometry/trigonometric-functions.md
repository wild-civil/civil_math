---
title: 三角函数与单位圆
description: 从直角三角形的边比出发，以单位圆为引子，沿一条链推到图像性质、向量点积与和差公式、正弦与余弦定理、解三角形应用、反三角函数。
stages: [高中, 本科]
branches: [函数, 几何]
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
    url: https://openstax.org/books/precalculus-2e/pages/5-2-unit-circle-sine-and-cosine-functions
    note: 单位圆定义与基本恒等式的入门讲解。
  - title: OpenStax, Algebra and Trigonometry 2e, 7.2 Sum and Difference Identities
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/9-2-sum-and-difference-identities
    note: 和差公式、倍角与半角公式的系统推导。
  - title: OpenStax, Algebra and Trigonometry 2e
    url: https://openstax.org/books/algebra-and-trigonometry-2e
    note: 全书目录，可继续查阅解三角形与反三角函数章节。
recommendedReading:
  - title: OpenStax, Algebra and Trigonometry 2e, 5.3 The Other Trigonometric Functions
    url: https://openstax.org/books/precalculus-2e/pages/5-3-the-other-trigonometric-functions
    note: 正切、余割、正割与余切的定义和图像，作为六函数记号的延伸。

---
:::definition[三角函数与单位圆]

单位圆上角 $\theta$ 的终边与圆交于 $(\cos\theta,\sin\theta)$，由此定义**正弦**与**余弦**；$\tan\theta=\sin\theta/\cos\theta$（$\cos\theta\ne0$）。这样把「直角三角形的边比」推广成定义在全体实数上、周期为 $2\pi$ 的函数。

**术语**：单位圆（unit circle）、正弦（sine）、余弦（cosine）、正切（tangent）、弧度（radian）、周期（period）。

:::


## 1. 引子：为什么需要一条完整的链

三角函数常被拆成一堆孤立公式：诱导公式、和差公式、正弦定理、反三角函数……背起来累，还容易用错。实际上它们只有一个源头——**单位圆上的点 $(\cos\theta,\sin\theta)$**。

这篇文章把五个原本分开的主题合成一条完整的链：从直角三角形的边比出发，经过单位圆、恒等变换、图像性质、解三角形，一直走到反三角函数。每出现一个新结论，都会交代它从哪一步来；后面用到的定理，一定已经在前面推导过。为了保留每条支线的来龙去脉，正文不压缩推导过程，必要的重复与不同角度的解释都保留下来。

## 2. 先从直角三角形里的边比说起

给定一个锐角 $\theta$，把它放进任意一个直角三角形里。由于所有含 $\theta$ 的直角三角形彼此相似，各边之比只由 $\theta$ 决定，与三角形大小无关。于是我们可以给这些比值起名字。

设对边为 $y$、邻边为 $x$、斜边为 $r$：

$$
\sin\theta=\frac{y}{r},\qquad \cos\theta=\frac{x}{r},\qquad \tan\theta=\frac{y}{x}=\frac{\sin\theta}{\cos\theta}
$$

另外三个是倒数：

$$
\cot\theta=\frac{x}{y},\qquad \sec\theta=\frac{r}{x},\qquad \csc\theta=\frac{r}{y}
$$

> **定义批注：** 这套定义只适用于 $0<\theta<\frac{\pi}{2}$ 的锐角——因为直角三角形里没有钝角，也谈不上负角。现代教材主要使用 $\sin,\cos,\tan$；$\cot,\sec,\csc$ 在微积分和工程公式里还会出现，认得即可。

## 3. 单位圆：把定义推广到任意角

锐角定义不够用。要描述转动、波动和周期，必须让角度取任意实数。做法是把直角三角形搬进坐标系，并固定斜边长度。

取圆心在原点、半径 $r=1$ 的单位圆。从 $x$ 轴正方向起，射线绕原点转过角 $\theta$（逆时针为正），与圆交于点 $P(x,y)$。定义

$$
\boxed{\cos\theta=x,\qquad \sin\theta=y}
$$

由于 $P$ 在单位圆上，$x^2+y^2=1$，立刻得到最基础恒等式：

$$
\boxed{\sin^2\theta+\cos^2\theta=1}
$$

其余四个函数在 $\cos\theta$、$\sin\theta$ 非零处按倒数定义：

$$
\tan\theta=\frac{\sin\theta}{\cos\theta},\quad \cot\theta=\frac{\cos\theta}{\sin\theta},\quad \sec\theta=\frac{1}{\cos\theta},\quad \csc\theta=\frac{1}{\sin\theta}
$$

<figure><img src="/images/geometry/unit-circle-trig.svg" alt="单位圆上一点 P 的坐标为 cos θ 与 sin θ，右侧列出四个象限中正弦、余弦、正切的符号。"/><figcaption>单位圆把正弦、余弦定义为交点的纵坐标与横坐标；四个象限的符号由此一目了然。</figcaption></figure>

> **定义批注：** 这一步不是"换个说法"，而是**扩充定义域**。当 $\theta$ 是锐角时，新定义与直角三角形定义完全一致（此时 $r=1$，故 $x=\cos\theta,\ y=\sin\theta$）；当 $\theta$ 超出锐角范围，旧定义无法解释，新定义仍然有意义。另外，$\tan\theta$ 在 $\cos\theta=0$ 即 $\theta=\frac{\pi}{2}+k\pi$ 处没有定义，不能写成"等于无穷大"。

## 4. 弧度制：为什么 $180^\circ=\pi$

角度有两种度量方式。弧度制的出发点是弧长与半径的比值：圆心角 $\theta$ 所对弧长为 $l$，则

$$
l=r\theta \quad\Longleftrightarrow\quad \theta=\frac{l}{r}
$$

这个比值与圆的大小无关：把圆放大，$l$ 和 $r$ 同倍放大，商不变。当 $r=1$ 时，弧长数值恰好等于角度的弧度数。

整圆周长 $2\pi r$，对应 $360^\circ$，所以

$$
360^\circ=2\pi\ \text{rad},\qquad 180^\circ=\pi\ \text{rad},\qquad 1^\circ=\frac{\pi}{180}\ \text{rad}
$$

> **定义批注：** 弧度不是"另一种单位然后要换算"那么简单。在弧度制下，$\lim_{x\to0}\frac{\sin x}{x}=1$，进而 $(\sin x)'=\cos x$。若用角度制，求导会多出一个 $\frac{\pi}{180}$ 因子。微积分里默认使用弧度。

## 5. 四个象限的符号

由 $P(x,y)=(\cos\theta,\sin\theta)$ 直接读出：

| 象限 | $\theta$ 范围 | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
| --- | --- | --- | --- | --- |
| I | $0<\theta<\frac{\pi}{2}$ | $+$ | $+$ | $+$ |
| II | $\frac{\pi}{2}<\theta<\pi$ | $+$ | $-$ | $-$ |
| III | $\pi<\theta<\frac{3\pi}{2}$ | $-$ | $-$ | $+$ |
| IV | $\frac{3\pi}{2}<\theta<2\pi$ | $-$ | $+$ | $-$ |

口诀：**一全正，二正弦，三正切，四余弦**。

## 6. 基本关系：从平方关系衍生

由 $\sin^2\theta+\cos^2\theta=1$ 出发，除以 $\cos^2\theta$（要求 $\cos\theta\ne0$）：

$$
1+\tan^2\theta=\sec^2\theta
$$

除以 $\sin^2\theta$（要求 $\sin\theta\ne0$）：

$$
1+\cot^2\theta=\csc^2\theta
$$

加上商数关系 $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$，这三条就是全部"同角基本关系"。它们都由单位圆定义导出，不需要额外记忆。

## 7. 诱导公式：本质是单位圆的对称

诱导公式不是一堆要背的符号表，而是把角变换后看点 $P$ 怎么动。

**（1）负角**：$-\theta$ 与 $\theta$ 关于 $x$ 轴对称，横坐标不变、纵坐标变号：

$$
\boxed{\sin(-\theta)=-\sin\theta},\qquad \boxed{\cos(-\theta)=\cos\theta}
$$

**（2）$\pi\pm\theta$**：$\pi+\theta$ 关于原点对称，$\pi-\theta$ 关于 $y$ 轴对称：

$$
\sin(\pi+\theta)=-\sin\theta,\qquad \cos(\pi+\theta)=-\cos\theta
$$

$$
\sin(\pi-\theta)=\sin\theta,\qquad \cos(\pi-\theta)=-\cos\theta
$$

**（3）$\frac{\pi}{2}\pm\theta$**：点 $(\cos\theta,\sin\theta)$ 变为 $(\sin\theta,\cos\theta)$ 或 $(-\sin\theta,\cos\theta)$——前者是关于 $y=x$ 的反射，后者是逆时针旋转 $90^\circ$。两者都使横纵坐标互换（可能带符号），函数名要变：

$$
\sin\left(\frac{\pi}{2}-\theta\right)=\cos\theta,\qquad \cos\left(\frac{\pi}{2}-\theta\right)=\sin\theta
$$

$$
\sin\left(\frac{\pi}{2}+\theta\right)=\cos\theta,\qquad \cos\left(\frac{\pi}{2}+\theta\right)=-\sin\theta
$$

> **口诀的准确含义：** 把角写成 $k\cdot\frac{\pi}{2}\pm\theta$（$k$ 为整数）。$k$ 为**奇数**时 $\sin$ 与 $\cos$ 互换（函数名变），$k$ 为**偶数**时函数名不变——这就是"奇变偶不变"。符号则这样定：暂把 $\theta$ 看作锐角，判断 $k\cdot\frac{\pi}{2}\pm\theta$ 落在哪个象限，再看**原来那个函数**在该象限是正还是负——这就是"符号看象限"。例如 $\cos\left(\frac{\pi}{2}+\theta\right)$：$\frac{\pi}{2}+\theta$ 在第二象限，余弦在第二象限为负，且 $k=1$ 为奇数要换成 $\sin$，故结果为 $-\sin\theta$。

## 8. 余弦差角公式：向量点积路线

现在要推出 $\cos(\alpha-\beta)$。关键是选一个**不依赖后面定理**的工具——我们引入向量点积的坐标定义。

### 点积的坐标定义

对平面向量 $\vec u=(x_1,y_1)$、$\vec v=(x_2,y_2)$，定义

$$
\vec u\cdot\vec v=x_1x_2+y_1y_2
$$

由勾股定理，$\vec u\cdot\vec u=x_1^2+y_1^2=|\vec u|^2$。

### 旋转不改变点积

把向量整体旋转 $t$。由单位圆与上一节的诱导公式，旋转把 $\vec e_1=(1,0)$ 变成 $(\cos t,\sin t)$，把 $\vec e_2=(0,1)$ 变成 $(\cos(\frac\pi2+t),\sin(\frac\pi2+t))=(-\sin t,\cos t)$。旋转保持加法与数乘，所以

$$
R_t(x,y)=(x\cos t-y\sin t,\ x\sin t+y\cos t)
$$

直接展开，用 $\sin^2t+\cos^2t=1$，交叉项相互抵消：

$$
\begin{aligned}(R_t\vec u)\cdot(R_t\vec v)&=(x_1\cos t-y_1\sin t)(x_2\cos t-y_2\sin t)\\&\quad+(x_1\sin t+y_1\cos t)(x_2\sin t+y_2\cos t)\\[2pt]&=x_1x_2+y_1y_2=\vec u\cdot\vec v\end{aligned}
$$

**点积在旋转下不变。**

### 推出差角公式

取单位向量 $\vec u=(\cos\alpha,\sin\alpha)$、$\vec v=(\cos\beta,\sin\beta)$。一方面按定义

$$
\vec u\cdot\vec v=\cos\alpha\cos\beta+\sin\alpha\sin\beta
$$

另一方面，把两向量同时旋转 $-\beta$：$\vec v$ 变成 $(1,0)$，$\vec u$ 变成 $(\cos(\alpha-\beta),\sin(\alpha-\beta))$（旋转后角度变为 $\alpha-\beta$，这是角度相加的几何含义，不是三角公式）。由旋转不变性

$$
\vec u\cdot\vec v=(\cos(\alpha-\beta),\sin(\alpha-\beta))\cdot(1,0)=\cos(\alpha-\beta)
$$

两式相等，得到**余弦差角公式**：

$$
\boxed{\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta}
$$

> **定义批注：** 这条推导只用了单位圆定义、$\sin^2+\cos^2=1$、诱导公式、勾股定理与点积的坐标定义，**没有**用余弦定理，也没有预设和角公式。之前说"点积会循环论证"，指的是把点积**几何定义**成 $|\vec u||\vec v|\cos\theta$、再用余弦定理去证明它——那条路确实绕回去了。改成坐标定义就没有循环。
>
> 学完后面的[余弦定理](#27-余弦定理把勾股定理推广到任意角)后，可以用完全不同的工具验证同一结论：[弦长法（备选）](#回头看余弦差角弦长法备选)。两条路线互为交叉证明，也是"同一个定理可以有多个根基"的好例子。

令 $\beta\to-\beta$，并用 $\cos(-\beta)=\cos\beta,\ \sin(-\beta)=-\sin\beta$：

$$
\boxed{\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta}
$$


## 9. 正弦与正切的和差公式

用余角关系 $\sin x=\cos\left(\frac{\pi}{2}-x\right)$，把正弦转换成已知的余弦差角：

$$
\begin{aligned}\sin(\alpha+\beta)&=\cos\left(\frac{\pi}{2}-\alpha-\beta\right)=\cos\left(\left(\tfrac{\pi}{2}-\alpha\right)-\beta\right)\\[2pt]&=\cos\left(\tfrac{\pi}{2}-\alpha\right)\cos\beta+\sin\left(\tfrac{\pi}{2}-\alpha\right)\sin\beta\\[2pt]&=\sin\alpha\cos\beta+\cos\alpha\sin\beta\end{aligned}
$$

把 $\beta\to-\beta$，得 $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$。于是

$$
\boxed{\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta}
$$

正切公式由商数关系 $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ 相除得到。先把正弦、余弦的和角公式代入：

$$
\tan(\alpha+\beta)=\frac{\sin(\alpha+\beta)}{\cos(\alpha+\beta)}
=\frac{\sin\alpha\cos\beta+\cos\alpha\sin\beta}{\cos\alpha\cos\beta-\sin\alpha\sin\beta}.
$$

接下来的目标是让右边只出现 $\tan\alpha,\tan\beta$。观察每一项的形状：分子是 $\sin\alpha\cos\beta+\cos\alpha\sin\beta$，分母是 $\cos\alpha\cos\beta-\sin\alpha\sin\beta$，每一项都恰好含一个 $\cos\alpha$ 或 $\cos\beta$ 因子。为了凑出 $\dfrac{\sin\theta}{\cos\theta}$，**分子分母同时除以 $\cos\alpha\cos\beta$**（要求 $\cos\alpha\cos\beta\ne0$），逐项拆开就是：

$$
\begin{aligned}
\tan(\alpha+\beta)
&=\frac{\dfrac{\sin\alpha\cos\beta}{\cos\alpha\cos\beta}+\dfrac{\cos\alpha\sin\beta}{\cos\alpha\cos\beta}}
{\dfrac{\cos\alpha\cos\beta}{\cos\alpha\cos\beta}-\dfrac{\sin\alpha\sin\beta}{\cos\alpha\cos\beta}}\\[4pt]
&=\frac{\dfrac{\sin\alpha}{\cos\alpha}+\dfrac{\sin\beta}{\cos\beta}}
{1-\dfrac{\sin\alpha}{\cos\alpha}\cdot\dfrac{\sin\beta}{\cos\beta}}
=\boxed{\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}}.
\end{aligned}
$$

> **推导技巧：为什么偏偏同除 $\cos\alpha\cos\beta$？**
> 因为目标是 $\tan$，而 $\tan\theta=\sin\theta/\cos\theta$ 需要“正弦除以余弦”。原式分子、分母的每一项都是“一个正弦乘一个余弦”，同除以 $\cos\alpha\cos\beta$ 后，每一项里的 $\cos$ 恰好约掉、$\sin$ 留下，自然变成 $\tan\alpha$ 或 $\tan\beta$。同除的因子必须满足 $\cos\alpha\cos\beta\ne0$；而且分子分母的**每一项**都要除，漏掉常数项就会算错。
> 也可以反过来看：如果你先猜出结果是 $\dfrac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$，再把分子分母同乘 $\cos\alpha\cos\beta$，就会回到正弦余弦形式——这是验证公式的快捷方法。

把 $\beta$ 换成 $-\beta$，并用 $\tan(-\beta)=-\tan\beta$，立即得到

$$
\tan(\alpha-\beta)=\boxed{\frac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}}.
$$

> **定义批注：** 正切公式要求 $\cos\alpha\cos\beta\ne0$ 且分母不为零。当 $\alpha+\beta=\frac{\pi}{2}+k\pi$ 时原式无定义，公式分母恰好为零——这不是矛盾，而是同一件事的两种表现。

## 10. 倍角与降幂

令 $\beta=\alpha$，从上面的和角公式直接得到：

$$
\sin2\alpha=2\sin\alpha\cos\alpha
$$

$$
\cos2\alpha=\cos^2\alpha-\sin^2\alpha
$$

再用 $\sin^2\alpha+\cos^2\alpha=1$ 消去其中一项，得到三种等价形式：

$$
\boxed{\cos2\alpha=\cos^2\alpha-\sin^2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1}
$$

把后两式反解，就是常用的**降幂公式**——把二次幂变成一次角：

$$
\sin^2\alpha=\frac{1-\cos2\alpha}{2},\qquad \cos^2\alpha=\frac{1+\cos2\alpha}{2}
$$

正切倍角令 $\alpha=\beta$：

$$
\boxed{\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}}
$$

## 11. 半角公式

把降幂公式里的 $\alpha$ 换成 $\frac{\alpha}{2}$：

$$
\sin^2\frac{\alpha}{2}=\frac{1-\cos\alpha}{2},\qquad \cos^2\frac{\alpha}{2}=\frac{1+\cos\alpha}{2}
$$

开方时符号由 $\frac{\alpha}{2}$ 所在象限决定，不能直接写死正负。两式相除可消去根号：

$$
\boxed{\tan\frac{\alpha}{2}=\frac{1-\cos\alpha}{\sin\alpha}=\frac{\sin\alpha}{1+\cos\alpha}}
$$

> **定义批注：** 后一个等号来自分子分母同乘 $1+\cos\alpha$，并用 $\sin^2\alpha=1-\cos^2\alpha$。当 $\sin\alpha=0$ 或 $\cos\alpha=-1$ 时相应分母为零；此时 $\frac{\alpha}{2}$ 恰好落在 $\frac{\pi}{2}+k\pi$，$\tan\frac{\alpha}{2}$ 本来就没有定义，所以不是公式失效。

## 12. 辅助角公式：把两个振动合成一个

形如 $a\sin x+b\cos x$ 的式子，可以合并成一个带相位移动的正弦。设 $R=\sqrt{a^2+b^2}$，则

$$
a\sin x+b\cos x=R\left(\frac{a}{R}\sin x+\frac{b}{R}\cos x\right)
$$

因为 $\left(\frac{a}{R}\right)^2+\left(\frac{b}{R}\right)^2=1$，单位圆上必存在一点 $\left(\frac{a}{R},\frac{b}{R}\right)$，即可取 $\cos\varphi=\frac{a}{R},\ \sin\varphi=\frac{b}{R}$。由正弦和角公式：

$$
\boxed{a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi),\qquad \tan\varphi=\frac{b}{a}}
$$

> **定义批注：** $\tan\varphi=\frac{b}{a}$ 只能确定 $\varphi$ 到相差 $\pi$ 的程度；$\varphi$ 的象限要由 $\cos\varphi=\frac{a}{R},\ \sin\varphi=\frac{b}{R}$ 共同确定。若只用 $\arctan(b/a)$ 而不看 $(a,b)$ 的符号，会整体差一个负号。

## 13. 积化和差与和差化积

把正弦、余弦的和角式与差角式相加或相减，交叉项会抵消：

$$
\sin\alpha\cos\beta=\tfrac12\big[\sin(\alpha+\beta)+\sin(\alpha-\beta)\big]
$$

$$
\cos\alpha\sin\beta=\tfrac12\big[\sin(\alpha+\beta)-\sin(\alpha-\beta)\big]
$$

$$
\cos\alpha\cos\beta=\tfrac12\big[\cos(\alpha+\beta)+\cos(\alpha-\beta)\big]
$$

$$
\sin\alpha\sin\beta=\tfrac12\big[\cos(\alpha-\beta)-\cos(\alpha+\beta)\big]
$$

令 $u=\alpha+\beta,\ v=\alpha-\beta$，则 $\alpha=\frac{u+v}{2},\ \beta=\frac{u-v}{2}$，代入即得和差化积：

$$
\sin u+\sin v=2\sin\frac{u+v}{2}\cos\frac{u-v}{2}
$$

$$
\sin u-\sin v=2\cos\frac{u+v}{2}\sin\frac{u-v}{2}
$$

$$
\cos u+\cos v=2\cos\frac{u+v}{2}\cos\frac{u-v}{2}
$$

$$
\cos u-\cos v=-2\sin\frac{u+v}{2}\sin\frac{u-v}{2}
$$

## 14. 整条推导链

所有公式只有一个源头：**单位圆定义**。

1. $\cos\theta=x,\ \sin\theta=y$（定义）$\Rightarrow \sin^2\theta+\cos^2\theta=1$；
2. 单位圆的对称性 $\Rightarrow$ 负角、$\pi\pm\theta$、$\frac{\pi}{2}\pm\theta$ 的诱导公式；
3. 点积坐标定义 + 旋转不变性 $\Rightarrow \cos(\alpha-\beta)$（不依赖后续定理）；学完余弦定理后再用弦长法交叉验证；
4. 余角关系 $\Rightarrow \sin(\alpha\pm\beta)$；相除 $\Rightarrow \tan(\alpha\pm\beta)$；
5. 令 $\beta=\alpha$ $\Rightarrow$ 倍角；反解 $\Rightarrow$ 降幂与半角；
6. 逆用和角公式 $\Rightarrow$ 辅助角；和差式加减 $\Rightarrow$ 积化和差与和差化积。

**全链自洽，不需要额外背诵彼此孤立的公式。**

## 15. 常见误区（恒等变换）

- 把锐角定义直接套到钝角或负角：直角三角形里根本没有这些角，必须先换成单位圆定义。
- 角度与弧度混用：写 $\sin30$ 之前先确认是 $30^\circ$ 还是 $30$ 弧度。
- 忽略定义域：$\tan\theta$ 在 $\theta=\frac{\pi}{2}+k\pi$ 无定义；半角公式在那类点会出现 $0/0$。
- 用"奇变偶不变"时只看 $k$ 的奇偶、忘了"符号看象限"要把 $\theta$ 当锐角判断。
- 辅助角只写 $\tan\varphi=\frac{b}{a}$：当 $a<0$ 时会差 $\pi$，必须同时用 $\cos\varphi$、$\sin\varphi$ 的符号定位。
- 半角开方后不加象限分析，直接写成正值。

## 16. 向前连接（恒等变换）

单位圆给出了正弦、余弦的**几何定义**。下一步可以：沿圆周读出周期性，画出 $y=\sin x$ 与 $y=\cos x$ 的图像；在三角形中用正弦定理与余弦定理处理不可直接测量的问题；用欧拉公式 $e^{i\theta}=\cos\theta+i\sin\theta$ 把三角函数接进复数与指数；在微积分中由 $\lim_{x\to0}\frac{\sin x}{x}=1$ 推出三角函数的导数，进而打开傅里叶分析的大门。

## 17. 把圆"拉直"成波形

单位圆上一点 $P(\cos\theta,\sin\theta)$ 随 $\theta$ 转动。如果以 $\theta$ 为横坐标、以 $\sin\theta$ 或 $\cos\theta$ 为纵坐标，转动就被展开成一条起伏的曲线。

<figure><img src="/images/functions/sine-cosine-curves.svg" alt="左侧单位圆上一点随角度转动，右侧展开为正弦与余弦两条曲线。"/><figcaption>圆上点的纵坐标画出正弦曲线，横坐标画出余弦曲线；两者形状相同，只差四分之一周期的平移。</figcaption></figure>

这条思路直接说明了几件事：圆有周长、转一圈回到原处，所以曲线必然重复；圆的半径是 1，所以纵坐标永远不会超出 $[-1,1]$；圆关于坐标轴和原点对称，所以函数有奇偶性。

## 18. 周期性

如果存在正数 $T$ 使 $f(x+T)=f(x)$ 对所有 $x$ 成立，就叫**周期函数**，$T$ 是一个周期。单位圆转过 $2\pi$ 回到同一点，因此

$$
\sin(x+2\pi)=\sin x,\qquad \cos(x+2\pi)=\cos x
$$

正弦与余弦的**最小正周期**是 $2\pi$。正切稍有不同：

$$
\tan(x+\pi)=\frac{\sin(x+\pi)}{\cos(x+\pi)}=\frac{-\sin x}{-\cos x}=\tan x
$$

所以 $\tan x$ 的最小正周期是 $\pi$——转半圈，点到了圆的对面，正弦余弦同时变号，比值却不变。

> **定义批注：** "$T$ 是周期"和"$T$ 是最小正周期"不是一回事。$4\pi$ 也是正弦的周期，但最小正周期是 $2\pi$。对 $\sin(\omega x)$，最小正周期为 $\frac{2\pi}{|\omega|}$；对 $\tan(\omega x)$，是 $\frac{\pi}{|\omega|}$。

## 19. 定义域、值域与特殊角

由 $P(x,y)=(\cos\theta,\sin\theta)$ 且 $x^2+y^2=1$ 直接得到：

| 函数 | 定义域 | 值域 |
| --- | --- | --- |
| $\sin x$ | $\mathbb R$ | $[-1,1]$ |
| $\cos x$ | $\mathbb R$ | $[-1,1]$ |
| $\tan x$ | $\mathbb R\setminus\left\{\frac\pi2+k\pi\mid k\in\mathbb Z\right\}$ | $\mathbb R$ |

常用特殊角的值，可以由单位圆上特殊位置的坐标读出：

| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\pi$ | $\frac{3\pi}2$ | $2\pi$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $0$ | $-1$ | $0$ |
| $\cos x$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-1$ | $0$ | $1$ |
| $\tan x$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | 无定义 | $0$ | 无定义 | $0$ |

注意 $\tan x$ 在 $x=\frac\pi2+k\pi$ 处无定义；图像在那里有竖直渐近线，不是"取到无穷大"。

## 20. 奇偶性

从单位圆的对称性看：

- $-\theta$ 与 $\theta$ 关于 $x$ 轴对称，纵坐标变号、横坐标不变，所以 $\sin(-x)=-\sin x$（**奇函数**，图像关于原点对称），$\cos(-x)=\cos x$（**偶函数**，图像关于 $y$ 轴对称）。
- $\tan(-x)=-\tan x$，也是奇函数。

## 21. 单调区间

正弦随 $\theta$ 从 $-\frac\pi2$ 增到 $\frac\pi2$ 时，圆上点的纵坐标从 $-1$ 升到 $1$；继续转到 $\frac{3\pi}2$ 则回落到 $-1$。加上周期性：

| 函数 | 递增区间 | 递减区间 |
| --- | --- | --- |
| $\sin x$ | $\left[-\frac\pi2+2k\pi,\ \frac\pi2+2k\pi\right]$ | $\left[\frac\pi2+2k\pi,\ \frac{3\pi}2+2k\pi\right]$ |
| $\cos x$ | $\left[\pi+2k\pi,\ 2\pi+2k\pi\right]$ | $\left[2k\pi,\ \pi+2k\pi\right]$ |
| $\tan x$ | $\left(-\frac\pi2+k\pi,\ \frac\pi2+k\pi\right)$ | 无（每个分支都递增） |

$k\in\mathbb Z$。正切在每个分支内递增，但不能说它在整个定义域上递增——跨越渐近线时函数值会从 $+\infty$ 跳到 $-\infty$。

## 22. 图像变换：$y=A\sin(\omega x+\varphi)+k$

四个参数各管一件事：

- $A$ 管**振幅**：曲线上下摆动的最大幅度是 $|A|$。
- $\omega$ 管**周期**：最小正周期 $T=\frac{2\pi}{|\omega|}$。
- $\varphi$ 管**相位**：决定曲线在 $x=0$ 处处于一个周期的哪个位置。
- $k$ 管**竖直平移**：中轴线从 $y=0$ 移到 $y=k$。

<figure><img src="/images/functions/sine-transformations.svg" alt="同一坐标系中比较 sin x、2 sin x 与 sin(2x+π/2)，展示振幅、周期与相位的变化。"/><figcaption>绿色曲线振幅变成 2；橙色曲线周期减半并左移四分之一周期；灰色是基准 y=sin x。</figcaption></figure>

要确定**水平平移量**，不能直接看 $\varphi$，而要解 $\omega x+\varphi=0$：

$$
\omega x+\varphi=0\ \Longrightarrow\ x=-\frac{\varphi}{\omega}
$$

所以曲线由 $y=\sin x$ 平移 $-\frac{\varphi}{\omega}$ 得到（$\omega>0$ 时）。例如 $\sin\left(2x+\frac\pi2\right)=\sin 2\left(x+\frac\pi4\right)$，是向左平移 $\frac\pi4$，而不是 $\frac\pi2$。

> **定义批注：** 建议先把 $\omega$ 提出来写成 $\omega(x+\varphi/\omega)$，再读平移量；这样不会把"相位"和"平移"混为一谈。若 $\omega<0$，先用诱导公式把负号移到括号外，化成 $\omega>0$ 的标准形再判断。

## 23. 和前面的辅助角公式接上了

前面的辅助角公式

$$
a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi)
$$

说的正是：两个同频正弦量叠加，结果还是同频正弦，只是振幅变成 $\sqrt{a^2+b^2}$、相位变成 $\varphi$。所以物理里多个简谐振动的合成本质上是一次图像变换，而不是新函数。

## 24. 常见误区（图像性质）

- 把正切的周期写成 $2\pi$：它的最小正周期是 $\pi$。
- 振幅写成 $A$ 而忽略符号：振幅是非负数 $|A|$。
- 把 $\sin(2x+\frac\pi2)$ 说成左移 $\frac\pi2$：实际左移 $\frac\pi4$。
- 说"正切在整个定义域上递增"：只能说在每个分支内递增。
- 忽略渐近线：把 $x=\frac\pi2+k\pi$ 当作可取值代入。

## 25. 向前连接（图像性质）

有了图像，下一步有两条路：一是回到三角形，用正弦定理与余弦定理解决实际测量问题；二是引入**反函数**，从函数值反求角度（反三角函数），为三角函数的导数与复数辐角做准备。再往后，所有周期信号都可以拆成正弦与余弦的叠加——那就是傅里叶分析。

## 26. 先约定记号

在三角形 $ABC$ 中，角 $A,B,C$ 所对的边分别记作 $a,b,c$。**大写角对小写边**这条约定必须守住，否则下面所有公式都会错位。

直角三角形只是特殊情况。对一般三角形，有两条定理把边和角联系起来：**余弦定理**处理"两边及夹角"，**正弦定理**处理"两角及一边"。

## 27. 余弦定理：把勾股定理推广到任意角

从顶点 $B$ 向边 $AC$ 作高，垂足为 $D$。设 $AC=b$，$AB=c$，则

$$
AD=c\cos A,\qquad BD=c\sin A,\qquad DC=b-c\cos A
$$

<figure><img src="/images/geometry/law-of-cosines.svg" alt="三角形 ABC 中从 B 向 AC 作高，垂足 D，把余弦定理拆成两次勾股。"/><figcaption>同一条高把原三角形拆成两个直角三角形，两次勾股相加即得余弦定理。</figcaption></figure>

在直角三角形 $BDC$ 中用勾股定理：

$$
a^2=BD^2+DC^2=c^2\sin^2 A+(b-c\cos A)^2
$$

展开并用 $\sin^2A+\cos^2A=1$：

$$
\boxed{a^2=b^2+c^2-2bc\cos A}
$$

轮换字母，另外两式是 $b^2=c^2+a^2-2ca\cos B$、$c^2=a^2+b^2-2ab\cos C$。

当 $A=90^\circ$ 时 $\cos A=0$，公式退化为 $a^2=b^2+c^2$——这就是勾股定理，所以余弦定理确实是它的推广。

把公式反解，就得到**由三边求角**的形式：

$$
\cos A=\frac{b^2+c^2-a^2}{2bc}
$$

> **定义批注：** 若 $A$ 是钝角，垂足 $D$ 落在 $AC$ 的延长线上，此时 $\cos A<0$，而 $DC=b-c\cos A>b$，代数推导完全不变。这正是余弦定理优于"分锐角钝角讨论"的地方：一个公式覆盖所有情形。还可顺带判断形状：$a^2>b^2+c^2$ 则 $A$ 为钝角，$a^2=b^2+c^2$ 为直角，$a^2<b^2+c^2$ 为锐角。
>
> 注意这条定理只用到作高、勾股与锐角三角比，**没有**用前面的[差角公式](#8-余弦差角公式向量点积路线)；所以下面用它去反证差角公式，不会构成循环论证。

### 回头看余弦差角：弦长法（备选）

学完余弦定理，可以补上[前面点积路线](#8-余弦差角公式向量点积路线)的另一种证法：单位圆上 $A(\cos\alpha,\sin\alpha)$、$B(\cos\beta,\sin\beta)$，弦长的平方为

$$
AB^2=(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2
$$

展开，并用 $\cos^2\alpha+\sin^2\alpha=1$、$\cos^2\beta+\sin^2\beta=1$：

$$
AB^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)
$$

另一方面，三角形 $OAB$ 中 $OA=OB=1$，夹角为 $\alpha-\beta$。由余弦定理：

$$
AB^2=1^2+1^2-2\cos(\alpha-\beta)=2-2\cos(\alpha-\beta)
$$

两式对照，得到余弦差角公式：

$$
\boxed{\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta}
$$

<figure><img src="/images/geometry/chord-cosine-difference.svg" alt="单位圆上两点 A、B 与原点构成三角形，弦长可用坐标差或余弦定理两种方式计算。"/><figcaption>同一条弦用坐标算一次、用余弦定理算一次，对照即得余弦差角公式。</figcaption></figure>

> **这一条路线的前置条件：** 它要用到余弦定理，所以必须等余弦定理推导完之后才走得通。[前面的点积路线](#8-余弦差角公式向量点积路线)不依赖余弦定理，是先行的证明；这里则是学完定理之后的**交叉验证**。两条路线得到同一个公式，说明整条链彼此吻合。

令 $\beta\to-\beta$，并用 $\cos(-\beta)=\cos\beta,\ \sin(-\beta)=-\sin\beta$：

$$
\boxed{\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta}
$$


## 28. 正弦定理：外接圆里的弦长

三角形面积可以用两边及其夹角表示。同一个面积有三种写法：

$$
S=\frac12bc\sin A=\frac12ca\sin B=\frac12ab\sin C
$$

两两相等，约去公共因子，得到

$$
\boxed{\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}}
$$

这个公共比值是什么？把三角形放进它的外接圆（半径 $R$）。边 $a$ 是圆的一条弦，所对圆周角是 $A$，因此圆心角 $\angle BOC=2A$。从圆心向弦作垂线，平分弦也平分圆心角，于是

$$
\frac a2=R\sin A\quad\Longrightarrow\quad \frac a{\sin A}=2R
$$

<figure><img src="/images/geometry/law-of-sines.svg" alt="三角形 ABC 内接于半径 R 的圆，边 a 所对圆心角为 2A，作垂线得到 a 等于 2R 乘以 sin A。"/><figcaption>弦长的一半等于半径乘圆心角一半的正弦，因此公共比值就是外接圆直径。</figcaption></figure>

所以完整写法是

$$
\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R
$$

> **定义批注：** 面积公式 $S=\frac12bc\sin A$ 对钝角三角形成立，因为此时高在边外，但 $\sin(\pi-A)=\sin A$ 把符号补了回来。另外，大边对大角：$a>b\iff A>B$，这条性质在检验解是否合理时非常有用。

## 29. 已知条件该选哪条定理

| 已知条件 | 首选 | 说明 |
| --- | --- | --- |
| 两边及夹角（SAS） | 余弦定理求第三边 | 再用正弦定理或余弦定理求角 |
| 三边（SSS） | 余弦定理求角 | 用 $\cos A=(b^2+c^2-a^2)/2bc$，避免二义性 |
| 两角及一边（ASA/AAS） | 正弦定理 | 第三角由内角和 $\pi$ 得到，解唯一 |
| 两边及其中一边的对角（SSA） | 正弦定理，但要检验 | 可能无解、一解或两解 |

## 30. SSA 二义性：最容易漏解的地方

已知 $a,b,A$（$a$ 是 $A$ 的对边），由正弦定理

$$
\sin B=\frac{b\sin A}{a}
$$

但 $\arcsin$ 只给出一个锐角。若 $B_1=\arcsin\left(\frac{b\sin A}{a}\right)$，那么 $B_2=\pi-B_1$ 也满足同样的正弦值。两者是否都合法，取决于**内角和是否小于 $\pi$**以及**大边对大角**。

用 $h=b\sin A$（点 $C$ 到直线 $AB$ 的距离）可以一眼判断（$A$ 为锐角时）：

- $a<h$：圆与射线够不着，**无解**；
- $a=h$：恰好相切，**一解**（直角三角形）；
- $h<a<b$：两个交点，**两解**；
- $a\ge b$：只有一个交点落在有效射线上，**一解**。

若 $A$ 是直角或钝角，则必须 $a>b$ 才有解，且只有一解。

> **定义批注：** 本质上是"已知正弦值不能唯一确定角"——正弦函数在 $(0,\pi)$ 上不是一一对应。后面学的**反三角函数**会把这件事说清楚：只有把定义域限制在单调区间上，反函数才存在。

## 31. 两个小案例

**（1）SAS**：$b=5,\ c=7,\ A=60^\circ$，求 $a$ 与 $B$。

$$
a^2=25+49-2\cdot5\cdot7\cdot\cos60^\circ=39,\qquad a=\sqrt{39}\approx6.24
$$

$$
\sin B=\frac{5\sin60^\circ}{\sqrt{39}}\approx0.693
$$

由于 $b<a$，应有 $B<A=60^\circ$，取 $B\approx43.9^\circ$（不能取补角 $136.1^\circ$，否则内角和超 $\pi$）。

**（2）SSA**：$A=30^\circ,\ b=10,\ a=6$。先算 $h=b\sin A=5$。因为 $5<6<10$，属于"两解"情形：

$$
\sin B=\frac{10\sin30^\circ}{6}=\frac56\ \Longrightarrow\ B_1\approx56.4^\circ,\quad B_2\approx123.6^\circ
$$

检查 $A+B$：$30^\circ+56.4^\circ=86.4^\circ<180^\circ$，$30^\circ+123.6^\circ=153.6^\circ<180^\circ$，两个都合法，对应两个不同的三角形。

## 32. 常见误区（两条定理）

- 正弦定理求角时直接取 $\arcsin$，漏掉补角解；反之也不该无脑保留两解，要用内角和与大边对大角筛掉。
- 余弦定理写错符号：是 $-2bc\cos A$，不是 $+2bc\cos A$。
- 三边求角时先用正弦定理：可能因为二义性选错角，用余弦定理的 $\cos A$ 直接定角最稳。
- 忘记"大写角对小写边"，把 $a$ 和 $A$ 配错。

## 33. 向前连接（两条定理）

两条定理把"测量得到的角"和"能算出的边"接起来，下文用它们做真实场景建模。理论上，余弦定理还能写成向量内积的形式 $|\vec{BC}|^2=|\vec{AC}-\vec{AB}|^2$，这正是线性代数里内积与范数的起点；正弦定理里的 $\arcsin$ 则引出反三角函数。

## 34. 从实景到三角形

测量的困难通常不在计算，而在**建模**：先把"不能量"的东西变成三角形的一条边。

标准流程是：

1. 选一条**能直接量**的基线（长度已知）；
2. 在基线两端测出朝向目标的**夹角**；
3. 画出三角形，标清"大写角对小写边"；
4. 按已知条件选正弦定理或余弦定理；
5. 算出结果后做合理性检验。

<figure><img src="/images/geometry/solving-triangles-measurement.svg" alt="在河的一侧取基线 AB 等于 100 米，测得对岸目标 C 的两个夹角，作垂线得到河宽约 63.4 米。"/><figcaption>河宽无法直接跨河量取，但基线 AB 和两个夹角都能测，于是河宽变成三角形的高。</figcaption></figure>

## 35. 例 1：测河宽

在河这边取基线 $AB=100\,\text{m}$，测得对岸目标 $C$ 满足 $\angle A=45^\circ$、$\angle B=60^\circ$。求河宽（$C$ 到 $AB$ 的垂直距离 $h$）。

先补上第三个角：

$$
\angle C=180^\circ-45^\circ-60^\circ=75^\circ
$$

由正弦定理求边 $b=AC$（它对着 $\angle B$）：

$$
\frac{b}{\sin60^\circ}=\frac{100}{\sin75^\circ}\quad\Longrightarrow\quad b=\frac{100\sin60^\circ}{\sin75^\circ}\approx89.66\,\text{m}
$$

再用直角三角形 $ACD$：

$$
h=b\sin45^\circ\approx89.66\times0.7071\approx63.4\,\text{m}
$$

也可以先求 $a=BC$ 再用 $h=a\sin60^\circ$，结果相同。

> **定义批注：** 这里 $h$ 是三角形 $ABC$ 从 $C$ 到 $AB$ 的高。不要把它当成边 $a$ 或 $b$——基线 $AB$ 才是已知边，河宽是需要作垂线才出现的高。

## 36. 例 2：用两次仰角测塔高

站在离塔较远的点 $P$ 测得塔顶仰角 $\alpha$，沿塔的方向前进 $d$ 到点 $Q$，测得仰角 $\beta$（$\beta>\alpha$）。塔底与 $P,Q$ 在同一水平线上。

设 $Q$ 到塔底的距离为 $x$，塔高为 $h$，则

$$
h=x\tan\beta=(x+d)\tan\alpha
$$

消去 $x$：

$$
x(\tan\beta-\tan\alpha)=d\tan\alpha
$$

$$
x=\frac{d\tan\alpha}{\tan\beta-\tan\alpha},\qquad \boxed{h=\frac{d\tan\alpha\tan\beta}{\tan\beta-\tan\alpha}}
$$

取 $d=50\,\text{m}$、$\alpha=30^\circ$、$\beta=45^\circ$：

$$
h=\frac{50\times0.5774\times1}{1-0.5774}\approx68.3\,\text{m}
$$

> **定义批注：** 仰角是视线与**水平线**的夹角，向上看为正；俯角是向下看时的对应概念，数值等于从目标回看时的仰角。常见错误是把它当成视线与竖直线的夹角。若 $\alpha=\beta$，说明两次观测点其实在同一位置或塔在无穷远，公式分母为零——物理上无解。

## 37. 例 3：航海方位角

**方位角**从正北方向起，顺时针量到目标方向，范围 $0^\circ\sim360^\circ$。它和数学里"从 $x$ 轴正方向起逆时针"的角度约定不同，换算时要小心。

一艘船在 $O$ 点观测到灯塔 $A$ 的方位角是 $060^\circ$、距离 $10\,\text{km}$；灯塔 $B$ 的方位角是 $120^\circ$、距离 $8\,\text{km}$。求两灯塔间距。

两条视线的夹角是 $120^\circ-60^\circ=60^\circ$，已知两边及夹角，用余弦定理：

$$
AB^2=10^2+8^2-2\cdot10\cdot8\cos60^\circ=164-80=84
$$

$$
AB=\sqrt{84}\approx9.17\,\text{km}
$$

这里若误把方位角当成数学角度直接相减再套公式，角度差本身碰巧还是 $60^\circ$，但几何图形完全不同；换成其他角度组合就会出错。稳妥做法是先画北向箭头，再按其定义画出每条视线。

## 38. 检验：算完不等于做完

- **内角和**：三个角加起来必须是 $180^\circ$。
- **大边对大角**：最大边对最大角，最小边对最小角；不满足说明选错了解。
- **量级**：河宽不该比基线大一个数量级，塔高不该是小数米。
- **SSA 二义性**：若已知的是两边及其中一边的对角，回到前面的 $h=b\sin A$ 判据，确认该有几组解。
- **有效数字**：角度测量精度决定结果精度，不要保留七位小数制造虚假的精确。

## 39. 常见误区（实际应用）

- 把仰角、俯角当成与竖直线的夹角。
- 方位角从正东或 $x$ 轴起算。
- 把基线当成三角形的斜边，导致边角配对错位。
- SSA 情形只算出一个角就收工，漏掉第二组解。
- 忽略单位混用（米与千米、度与弧度）。

## 40. 向前连接（实际应用）

解三角形靠的是"已知正弦值反求角度"，而 $\arcsin$ 为什么有两个候选值，要等**反三角函数**给出严格答案。另一种思路是彻底放弃角度，把方位和距离写成向量，用点积直接算——那是向量与坐标的路子。若还要在约束下求最优观测点，则会进入导数与优化。

## 41. 为什么要限制定义域

反函数存在的条件是原函数**一一对应**。正弦在整个实数集上显然不是：$\sin 0=\sin\pi=0$，一个函数值对应无穷多个角。

解决办法是从每个周期里挑出一段**单调且取遍全部值域**的区间，只在这段上求反函数：

- $\sin x$ 限制在 $\left[-\frac\pi2,\frac\pi2\right]$：单调递增，值域 $[-1,1]$；
- $\cos x$ 限制在 $[0,\pi]$：单调递减，值域 $[-1,1]$；
- $\tan x$ 限制在 $\left(-\frac\pi2,\frac\pi2\right)$：单调递增，值域 $\mathbb R$。

于是定义

$$
\arcsin:[-1,1]\to\left[-\frac\pi2,\frac\pi2\right],\qquad \arccos:[-1,1]\to[0,\pi],\qquad \arctan:\mathbb R\to\left(-\frac\pi2,\frac\pi2\right)
$$

<figure><img src="/images/functions/inverse-trig-graphs.svg" alt="反正弦与反余弦在负一到一之间的图像，以及反正切的全局图像与水平渐近线。"/><figcaption>三条反函数曲线都是把原函数的一段单调弧旋转九十度后得到的；虚线是反正切的水平渐近线。</figcaption></figure>

> **定义批注：** 主值区间的选择是**约定**，不是唯一可能的数学事实。选这几段是因为它们连续、单调、包含 $0$ 附近，并且取遍完整值域。换一段单调弧也能定义反函数，只是和教科书记号不一致。记号上建议写 $\arcsin x$、$\arccos x$、$\arctan x$，而不是 $\sin^{-1}x$——后者容易被误读成 $\frac1{\sin x}$。

## 42. 基本恒等式

**正方向**（把函数值代回）无条件成立：

$$
\sin(\arcsin x)=x\quad (x\in[-1,1]),\qquad \cos(\arccos x)=x\quad (x\in[-1,1])
$$

$$
\tan(\arctan x)=x\quad (x\in\mathbb R)
$$

**反方向**（把角代回）只在主值区间内成立：

$$
\arcsin(\sin x)=x\ \text{仅当}\ x\in\left[-\frac\pi2,\frac\pi2\right]
$$

$$
\arccos(\cos x)=x\ \text{仅当}\ x\in[0,\pi],\qquad \arctan(\tan x)=x\ \text{仅当}\ x\in\left(-\frac\pi2,\frac\pi2\right)
$$

例如 $\arcsin(\sin\frac{5\pi}{6})=\arcsin\frac12=\frac\pi6$，而不是 $\frac{5\pi}{6}$，因为 $\frac{5\pi}{6}$ 超出了反正弦的值域。

还有几条常用的对称关系：

$$
\arcsin x+\arccos x=\frac\pi2,\qquad \arcsin(-x)=-\arcsin x,\qquad \arctan(-x)=-\arctan x,\qquad \arccos(-x)=\pi-\arccos x
$$

第一条这样看：设 $\theta=\arcsin x\in\left[-\frac\pi2,\frac\pi2\right]$，则 $\frac\pi2-\theta\in[0,\pi]$ 且 $\cos\left(\frac\pi2-\theta\right)=\sin\theta=x$，按反余弦的定义 $\arccos x=\frac\pi2-\theta$。

## 43. 反正切的加法公式

令 $\alpha=\arctan u,\ \beta=\arctan v$，由正切和角公式

$$
\tan(\alpha+\beta)=\frac{u+v}{1-uv}
$$

但 $\alpha+\beta$ 不一定落在 $\left(-\frac\pi2,\frac\pi2\right)$ 里，所以不能直接取反正切：

$$
\arctan u+\arctan v=\arctan\frac{u+v}{1-uv}+k\pi
$$

其中

$$
k=\begin{cases}0,&uv<1\\ 1,&uv>1\ \text{且}\ u>0,v>0\\ -1,&uv>1\ \text{且}\ u<0,v<0\end{cases}
$$

当 $uv=1$ 时 $\alpha+\beta=\pm\frac\pi2$，正切无定义，公式不适用。

验算 $u=v=2$：$\arctan 2+\arctan 2\approx2.214$，而 $\arctan\frac{4}{1-4}=\arctan\left(-\frac43\right)\approx-0.927$，加 $\pi$ 才对。

> **定义批注：** 这个 $k\pi$ 修正正是"正切以 $\pi$ 为周期"和"反正切只有一个主值分支"之间的冲突。写公式时不带 $k$ 是常见的错误来源，尤其在向量夹角、控制理论里会直接算错象限。

## 44. 回到解三角形的二义性

前面 SSA 情形里，$\sin B=\dfrac{b\sin A}{a}$ 给出两个候选角：$B_1=\arcsin(\cdot)$ 是主值，$B_2=\pi-B_1$ 是它的补角。$\arcsin$ 只负责给出第一个，第二个必须由"正弦在 $(0,\pi)$ 上不一一对应"这件事补出来，再用内角和与大边对大角筛选。

所以"反三角函数"不是一个新技巧，而是把之前含糊处理的"取哪个角"变成了明确的**主值约定**。

## 45. 导数预告（先记住结论）

等学完导数，用反函数求导法则可以得到：

$$
(\arcsin x)'=\frac1{\sqrt{1-x^2}},\qquad (\arccos x)'=-\frac1{\sqrt{1-x^2}},\qquad (\arctan x)'=\frac1{1+x^2}
$$

几何上很直观：反函数的图像是原函数关于 $y=x$ 的镜像，斜率互为倒数。$\arcsin$ 在 $x=\pm1$ 附近斜率趋于无穷，正对应图像两端的竖直切线。这里先记住结论，证明留到导数篇。

## 46. 常见误区（反三角函数）

- 以为 $\arcsin(\sin x)=x$ 恒成立：只在主值区间成立。
- 把 $\sin^{-1}x$ 当成 $\frac1{\sin x}$：倒数应写 $(\sin x)^{-1}$ 或 $\csc x$。
- 记错主值区间：特别是 $\arccos$ 的值域是 $[0,\pi]$，不是 $\left[-\frac\pi2,\frac\pi2\right]$。
- 反正切加法漏掉 $k\pi$ 修正。
- SSA 只取 $\arcsin$ 的主值，漏掉补角解。

## 47. 向前连接（反三角函数）

反三角函数把"函数值 → 角度"这条路铺好了。接下来可以：用导数证明上面的求导公式；在复数里用 $\arctan(y/x)$ 并结合象限定义辐角（工程上直接用 `atan2`）；在积分换元中把反三角函数作为原函数出现。再往后还有双曲函数的反函数，结构和这里完全平行。

## 48. 全篇知识链总览

把前面所有段落连起来看：

1. [锐角边比与单位圆](#3-单位圆把定义推广到任意角)给出一个定义：$\cos\theta=x,\ \sin\theta=y$，并立刻得到 $\sin^2+\cos^2=1$；
2. 单位圆的对称性给出[象限符号与诱导公式](#7-诱导公式本质是单位圆的对称)；
3. [点积的坐标定义与旋转不变性](#8-余弦差角公式向量点积路线)给出余弦差角公式，这是**不依赖后续定理的第一条路线**；
4. 余角关系与相除给出和差公式；令 $\beta=\alpha$ 得倍角、降幂、半角；逆用得辅助角与积化和差；
5. 沿圆读图得到周期、定义域、值域、奇偶、单调与图像变换；
6. 作高 + 勾股得到[余弦定理](#27-余弦定理把勾股定理推广到任意角)，面积 + 外接圆得到[正弦定理](#28-正弦定理外接圆里的弦长)；此时再用余弦定理回头验证差角公式，即[弦长法](#回头看余弦差角弦长法备选)，与第 3 步形成**交叉证明**；
7. 两条定理进入实际测量：[测河宽](#35-例-1测河宽)、[双仰角测高](#36-例-2用两次仰角测塔高)、航海方位角；SSA 的两解问题逼出[反三角函数的主值约定](#41-为什么要限制定义域)；
8. 主值约定解释了[SSA 二义性](#44-回到解三角形的二义性)，[反正切加法公式](#43-反正切的加法公式)补上象限修正；最后[导数预告](#45-导数预告先记住结论)把这条链接进微积分。

**一条定义，两次交叉验证，一路走到导数门口。**

## 49. 练习

1. 已知 $\sin\theta=\frac35$，且 $\theta$ 在第二象限，求 $\cos\theta$、$\tan\theta$ 与 $\sin2\theta$。
2. 求 $\cos\frac{\pi}{12}$ 的值。
3. 在 $\triangle ABC$ 中，$a=7$，$b=5$，$c=3$，求最大角。
4. 解方程 $2\sin^2x-\sin x-1=0$（$x\in[0,2\pi)$）。
5. 求 $y=2\sin\left(2x+\frac\pi3\right)$ 的最小正周期、最大值，以及取最大值时 $x$ 的取值集合。

<details><summary>展开参考解答</summary>

1. 由 $\sin^2\theta+\cos^2\theta=1$ 且 $\theta$ 在第二象限，得 $\cos\theta=-\frac45$；$\tan\theta=\frac{\sin\theta}{\cos\theta}=-\frac34$；$\sin2\theta=2\sin\theta\cos\theta=2\times\frac35\times\left(-\frac45\right)=-\frac{24}{25}$。
2. $\cos\frac{\pi}{12}=\cos\left(\frac\pi3-\frac\pi4\right)=\cos\frac\pi3\cos\frac\pi4+\sin\frac\pi3\sin\frac\pi4=\frac12\cdot\frac{\sqrt2}{2}+\frac{\sqrt3}{2}\cdot\frac{\sqrt2}{2}=\frac{\sqrt6+\sqrt2}{4}$。
3. 最大边 $a=7$ 所对角 $A$ 最大。由余弦定理 $\cos A=\frac{b^2+c^2-a^2}{2bc}=\frac{25+9-49}{30}=-\frac12$，故 $A=\frac{2\pi}3=120^\circ$。
4. 因式分解得 $(2\sin x+1)(\sin x-1)=0$，所以 $\sin x=-\frac12$ 或 $\sin x=1$。在 $[0,2\pi)$ 内，解依次为 $x=\frac{7\pi}{6}$、$\frac{11\pi}{6}$、$\frac{\pi}{2}$。
5. 最小正周期 $T=\frac{2\pi}{2}=\pi$；当 $\sin\left(2x+\frac\pi3\right)=1$ 时取得最大值 $2$，此时 $2x+\frac\pi3=\frac\pi2+2k\pi$，即 $x=\frac{\pi}{12}+k\pi\ (k\in\mathbb Z)$，取值集合为 $\left\{x\mid x=\frac{\pi}{12}+k\pi,\ k\in\mathbb Z\right\}$。

</details>
