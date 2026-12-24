---
title: 积分技巧：换元、分部积分与部分分式
description: 把不定积分从“背公式”变成“识别结构、选对方法”：系统整理第一/第二类换元、三角换元、分部积分（含表格法与循环积分）、部分分式、三角积分与定积分对称技巧，并给出选择流程图和大量可检验的例题。
stages: [本科]
branches: [数学分析]
level: 基础
studyTime: 6–8 小时
prerequisites: [积分学：从面积到微积分基本定理, 导数：定义、推导与应用, 三角函数与单位圆]
next: [重积分：二重、三重与坐标变换, 常微分方程与数值方法, 级数, 数值积分]
previousArticle: calculus/integrals
nextArticle: calculus/mean-value-theorems
order: 77
status: ready
references:
  - title: OpenStax, Calculus Volume 2, Chapter 3 Techniques of Integration
    url: https://openstax.org/books/calculus-volume-2/pages/3-introduction
    note: 系统讲解分部积分、三角积分、三角换元与部分分式，附大量例题与习题。
  - title: OpenStax, Calculus Volume 2, 3.1 Integration by Parts
    url: https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts
    note: 分部积分的推导、选 u 策略与递归公式例题。
  - title: MIT OCW 18.01SC Single Variable Calculus
    url: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/
    note: 单变量微积分公开课，含换元、分部积分与三角换元习题课。
recommendedReading:
  - title: LibreTexts — Calculus
    url: https://math.libretexts.org/Bookshelves/Calculus
    note: 可继续查阅积分技巧、数值积分与反常积分的补充教材和练习。
---

## 引子：求导有规则，积分为什么像“解谜”

求导几乎可以机械地做：幂函数、指数、对数、三角，各有一条规则，再用乘积、商、链式法则组合。积分是求导的逆运算，却没有一条“万能公式”。面对

$$\int x e^x\,\mathrm dx,\qquad \int\frac{1}{x^2-1}\,\mathrm dx,\qquad \int\sqrt{4-x^2}\,\mathrm dx,$$

需要先看出结构，再选方法：第一个像乘积 → 分部积分；第二个像有理分式 → 部分分式；第三个带 $\sqrt{a^2-x^2}$ → 三角换元。

这一篇就是把这些“识别信号”和“标准动作”整理成一张可操作的地图，并用例题把每一步写完整。它不替代[积分学](/knowledge/calculus/integrals/)里的定义与基本定理，而是专门补上**计算能力**这一环。

## 读前须知：符号与基础术语

- $\int f(x)\,\mathrm dx$ 是 $f$ 的**不定积分**，表示 $f$ 的全体原函数；$\int_a^b f(x)\,\mathrm dx$ 是**定积分**，是一个数。写成 $\int f(x)\,\mathrm dx=F(x)+C$，$C$ 是任意常数，千万不要漏写。
- $\mathrm dx$ 既表示积分变量，也参与换元的“微分”运算；换元时 $x=\varphi(u)$ 对应 $\mathrm dx=\varphi'(u)\,\mathrm du$，定积分还要同时把上下限 $x=a,b$ 换成对应的 $u$ 值。
- $\ln\lvert x\rvert$ 表示自然对数（底数 $\mathrm e$）；$\arcsin,\arctan$ 分别是反正弦、反正切；$\operatorname{arccot}$ 偶尔出现。本文默认换元与分部积分都在函数连续、原函数存在的区间上讨论。
- $\sin^2x$ 表示 $(\sin x)^2$，不是 $\sin(x^2)$；$\mathrm e^{x^2}$ 表示 $\mathrm e^{(x^2)}$。常见三角恒等式：$\sin^2x+\cos^2x=1$，$\cos2x=\cos^2x-\sin^2x=1-2\sin^2x$，$\sin2x=2\sin x\cos x$。
- 术语：换元积分（integration by substitution）、分部积分（integration by parts）、部分分式（partial fractions）、三角换元（trigonometric substitution）、有理函数（rational function）、万能代换（Weierstrass substitution）、递推公式（reduction formula）、对称区间（symmetric interval）。
- 一元积分的基本定理与换元公式来自[积分学](/knowledge/calculus/integrals/)，那里给了证明；本文专注“怎么选、怎么算、怎么检查”。

## 先看一张“选方法”的流程图

拿到一个积分，按下面顺序问自己：

1. **能不能直接套基本公式或线性拆开？** 如 $\int(3x^2+\mathrm e^x)\,\mathrm dx$ 直接逐项积分。
2. **是否形如 $f(g(x))g'(x)$？** 是 → **换元**（凑微分）。
3. **是否是两类不同函数的乘积？** 多项式 × 指数/三角/对数/反三角 → **分部积分**。
4. **是否含有 $\sqrt{a^2-x^2}$、$\sqrt{x^2-a^2}$、$\sqrt{x^2+a^2}$？** 是 → **三角换元**（或双曲换元）。
5. **是否是有理函数 $P(x)/Q(x)$？** 是 → 假分式先做多项式除法，真分式用**部分分式**。
6. **是否是三角有理式 $R(\sin x,\cos x)$？** 先试恒等变形、奇偶次幂分离；实在不行用万能代换 $t=\tan\frac x2$。
7. **是否有 $\sqrt[n]{ax+b}$ 或简单根式？** 试根式代换或分子有理化。
8. **定积分**再额外检查：对称性、周期性、区间再现（$x\mapsto a+b-x$）、能否利用奇偶性直接化简。

这张图不是死板规则，但它覆盖了本科阶段绝大多数标准积分题。

## 换元积分：把链式法则倒过来

换元法的依据是链式法则：若 $F'(u)=f(u)$，$u=\varphi(x)$ 可导，则

$$\int f(\varphi(x))\varphi'(x)\,\mathrm dx=F(\varphi(x))+C.$$

### 第一类换元（凑微分）

看到被积函数里有一部分恰好是另一部分的导数，就把那一部分“凑进”微分号。

**例 1**：$\displaystyle\int 2x\cos(x^2)\,\mathrm dx$。

令 $u=x^2$，则 $\mathrm du=2x\,\mathrm dx$，原式 $=\int\cos u\,\mathrm du=\sin u+C=\sin(x^2)+C$。

**例 2**：$\displaystyle\int\frac{\mathrm e^x}{1+\mathrm e^x}\,\mathrm dx$。

令 $u=1+\mathrm e^x$，则 $\mathrm du=\mathrm e^x\,\mathrm dx$，原式 $=\int\frac{\mathrm du}{u}=\ln(1+\mathrm e^x)+C$。

**例 3**：$\displaystyle\int\tan x\,\mathrm dx=\int\frac{\sin x}{\cos x}\,\mathrm dx$。令 $u=\cos x$，$\mathrm du=-\sin x\,\mathrm dx$，原式 $=-\int\frac{\mathrm du}{u}=-\ln\lvert\cos x\rvert+C=\ln\lvert\sec x\rvert+C$。

**定积分换元**要同时换上下限。**例**：$\displaystyle\int_0^1 x\sqrt{1+x^2}\,\mathrm dx$。令 $u=1+x^2$，$\mathrm du=2x\,\mathrm dx$；$x=0$ 时 $u=1$，$x=1$ 时 $u=2$：

$$\int_0^1x\sqrt{1+x^2}\,\mathrm dx=\frac12\int_1^2u^{1/2}\,\mathrm du=\frac12\cdot\frac23\left[2^{3/2}-1\right]=\frac{2\sqrt2-1}{3}.$$

### 第二类换元与三角换元

当出现二次根式时，用三角代换把根号消掉。记三种标准形式：

| 根式 | 代换 | 化简依据 |
| --- | --- | --- |
| $\sqrt{a^2-x^2}$ | $x=a\sin\theta$ | $a^2-x^2=a^2\cos^2\theta$ |
| $\sqrt{x^2-a^2}$ | $x=a\sec\theta$ | $x^2-a^2=a^2\tan^2\theta$ |
| $\sqrt{x^2+a^2}$ | $x=a\tan\theta$ | $x^2+a^2=a^2\sec^2\theta$ |

代换后必须把 $\theta$ 换回 $x$（常用直角三角形辅助）。**例**：

$$\int\sqrt{a^2-x^2}\,\mathrm dx,\qquad x=a\sin\theta,\ \mathrm dx=a\cos\theta\,\mathrm d\theta.$$

原式 $=\int a\cos\theta\cdot a\cos\theta\,\mathrm d\theta=a^2\int\cos^2\theta\,\mathrm d\theta=a^2\left(\frac\theta2+\frac{\sin2\theta}{4}\right)+C$。由 $\theta=\arcsin(x/a)$、$\sin2\theta=2\sin\theta\cos\theta=\frac{2x\sqrt{a^2-x^2}}{a^2}$，得

$$\int\sqrt{a^2-x^2}\,\mathrm dx=\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\arcsin\frac xa+C.$$

这同时给出了圆的面积公式：半圆面积 $\int_{-a}^a\sqrt{a^2-x^2}\,\mathrm dx=\frac{\pi a^2}{2}$。

**另一类常见形式**：$\displaystyle\int\frac{\mathrm dx}{x^2+a^2}$ 令 $x=a\tan\theta$，得 $\frac1a\arctan\frac xa+C$；$\displaystyle\int\frac{\mathrm dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C$。这些公式建议理解推导，而不是只背结果。

## 分部积分：把乘积求导倒过来

由乘积求导法则 $(uv)'=u'v+uv'$，两边积分得

$$\int u\,\mathrm dv=uv-\int v\,\mathrm du.$$

定积分形式：

$$\int_a^b u\,\mathrm dv=\Big[uv\Big]_a^b-\int_a^b v\,\mathrm du.$$

### 怎么选 $u$ 与 $dv$

经验口诀是 **LIATE**（对数 Log → 反三角 Inverse trig → 代数 Algebraic → 三角 Trig → 指数 Exponential），排在前面的优先当 $u$，剩下的连同 $\mathrm dx$ 当 $dv$。原因是：对数、反三角求导后会“变简单”；指数、三角函数积分后仍保持同类，适合放在 $dv$ 里。

**例 1**：$\displaystyle\int x\mathrm e^x\,\mathrm dx$。取 $u=x$、$\mathrm dv=\mathrm e^x\mathrm dx$，则 $\mathrm du=\mathrm dx$、$v=\mathrm e^x$：

$$\int x\mathrm e^x\,\mathrm dx=x\mathrm e^x-\int\mathrm e^x\,\mathrm dx=(x-1)\mathrm e^x+C.$$

**例 2**：$\displaystyle\int\ln x\,\mathrm dx$。取 $u=\ln x$、$\mathrm dv=\mathrm dx$，则 $\mathrm du=\frac1x\mathrm dx$、$v=x$：

$$\int\ln x\,\mathrm dx=x\ln x-\int1\,\mathrm dx=x\ln x-x+C.$$

**例 3**：$\displaystyle\int x^2\cos x\,\mathrm dx$。需要两次分部积分：

$$\int x^2\cos x\,\mathrm dx=x^2\sin x+2x\cos x-2\sin x+C.$$

验证只需对右边求导：$2x\sin x+x^2\cos x+2\cos x-2x\sin x-2\cos x=x^2\cos x$。

**例 4（循环积分）**：$I=\displaystyle\int\mathrm e^x\sin x\,\mathrm dx$。两次分部积分后右边再次出现 $I$，移项得

$$I=\frac{\mathrm e^x}{2}(\sin x-\cos x)+C.$$

### 表格法（重复分部积分）

当其中一个是多项式、另一个是易积函数（如 $\mathrm e^{ax},\sin ax,\cos ax$）时，可以列表：多项式的各阶导数逐行求导，另一函数逐行积分，然后“斜线相乘、正负交替”。例如

$$\int x^3\mathrm e^x\,\mathrm dx=\mathrm e^x(x^3-3x^2+6x-6)+C.$$

### 递推公式

对 $I_n=\displaystyle\int\sin^nx\,\mathrm dx$（$n\ge2$），取 $u=\sin^{n-1}x$、$\mathrm dv=\sin x\,\mathrm dx$，得

$$I_n=-\frac{\sin^{n-1}x\cos x}{n}+\frac{n-1}{n}I_{n-2}.$$

反复使用可把高次幂降到 $I_0=x+C$ 或 $I_1=-\cos x+C$。这类降次思想也是计算 $\int\sec^nx\,\mathrm dx$ 与某些定积分（华里士公式）的起点。

## 有理函数与部分分式

形如 $P(x)/Q(x)$（$P,Q$ 为多项式）的积分，标准流程是：

1. 若 $\deg P\ge\deg Q$，先做多项式长除法，拆成多项式 + 真分式；
2. 把 $Q(x)$ 因式分解为一次因子与不可约二次因子的乘积；
3. 按因子类型设部分分式：
   - 单一次因子 $(x-a)$：$\dfrac{A}{x-a}$；
   - 重复 $k$ 次 $(x-a)^k$：$\dfrac{A_1}{x-a}+\cdots+\dfrac{A_k}{(x-a)^k}$；
   - 不可约二次因子 $x^2+px+q$：$\dfrac{Bx+C}{x^2+px+q}$（分子必须是**一次式**，不能只写常数）。
4. 通分比较系数（或代入特殊值）求出待定系数，再逐项积分。

**例 1**：$\displaystyle\int\frac{2x+3}{(x-1)(x+2)}\,\mathrm dx$。设

$$\frac{2x+3}{(x-1)(x+2)}=\frac{A}{x-1}+\frac{B}{x+2}.$$

通分得 $2x+3=A(x+2)+B(x-1)$。令 $x=1$ 得 $5=3A$，$A=\frac53$；令 $x=-2$ 得 $-1=-3B$，$B=\frac13$。所以

$$\int\frac{2x+3}{(x-1)(x+2)}\,\mathrm dx=\frac53\ln\lvert x-1\rvert+\frac13\ln\lvert x+2\rvert+C.$$

**例 2**：$\displaystyle\int\frac{x+1}{x^2+1}\,\mathrm dx=\frac12\ln(x^2+1)+\arctan x+C$（拆成 $\frac{x}{x^2+1}+\frac{1}{x^2+1}$）。

**例 3**：$\displaystyle\int\frac{\mathrm dx}{x^2-1}=\frac12\ln\left\lvert\frac{x-1}{x+1}\right\rvert+C$。

**例 4（不可约二次的配方）**：$\displaystyle\int\frac{\mathrm dx}{x^2+4x+5}=\int\frac{\mathrm dx}{(x+2)^2+1}=\arctan(x+2)+C$。若分子有一次项，先拆出分母导数的一半，剩下的再配方用 $\arctan$。

## 三角积分与万能代换

- 奇数次幂：拆出一个 $\sin x$ 或 $\cos x$ 凑微分。例如 $\int\sin^3x\,\mathrm dx=\int(1-\cos^2x)\sin x\,\mathrm dx=-\cos x+\frac13\cos^3x+C$。
- 偶数次幂：用降幂公式 $\sin^2x=\frac{1-\cos2x}{2}$、$\cos^2x=\frac{1+\cos2x}{2}$。例如 $\int\sin^2x\,\mathrm dx=\frac x2-\frac{\sin2x}{4}+C$。
- $\sec x$ 与 $\csc x$：$\int\sec x\,\mathrm dx=\ln\lvert\sec x+\tan x\rvert+C$，$\int\csc x\,\mathrm dx=\ln\lvert\csc x-\cot x\rvert+C$。
- 形如 $R(\sin x,\cos x)$ 的有理三角式，万能的代换是 $t=\tan\frac x2$：$\sin x=\frac{2t}{1+t^2}$，$\cos x=\frac{1-t^2}{1+t^2}$，$\mathrm dx=\frac{2\,\mathrm dt}{1+t^2}$。它能化成正弦、余弦的有理函数，再走部分分式；缺点是计算量可能较大，先试更简单的恒等变形。

## 定积分的额外技巧

1. **对称区间**：若 $f$ 为奇函数，$\int_{-a}^a f(x)\,\mathrm dx=0$；若为偶函数，等于 $2\int_0^a f(x)\,\mathrm dx$。例如 $\int_{-1}^1x^3\cos x\,\mathrm dx=0$。
2. **区间再现**：$\int_0^a f(x)\,\mathrm dx=\int_0^a f(a-x)\,\mathrm dx$（令 $u=a-x$）。经典例子：设 $I=\int_0^{\pi/2}\frac{\sin^n x}{\sin^n x+\cos^n x}\,\mathrm dx$，用 $x\mapsto\frac\pi2-x$ 得 $I=\int_0^{\pi/2}\frac{\cos^n x}{\sin^n x+\cos^n x}\,\mathrm dx$，两式相加得 $2I=\int_0^{\pi/2}1\,\mathrm dx=\frac\pi2$，所以 $I=\frac\pi4$，与 $n$ 无关。
3. **周期性**：$\int_a^{a+T}f(x)\,\mathrm dx=\int_0^Tf(x)\,\mathrm dx$（$T$ 为周期）；在求分段函数或绝对值函数的积分时，按零点分段。
4. **数值检查**：算出原函数后求导验证；定积分可用数值估计或对称性判断符号是否合理。

## 常见误区

- **把积分当乘法分配**：$\int f(x)g(x)\,\mathrm dx\ne\left(\int f\right)\left(\int g\right)$；例如 $\int x\cdot1\,\mathrm dx=\frac{x^2}{2}$，而不是 $\frac{x^2}{2}\cdot x$。
- **换元忘记换 $\mathrm dx$ 或忘记换上下限**：写 $u=x^2$ 后仍保留 $2x\,\mathrm dx$ 不化掉，是高频错误；定积分换元后若还代回 $x$ 再代入上下限，就会重复换算。
- **不定积分漏写 $+C$**：尤其含有 $\ln$ 时还要注意定义域；严格写法是 $\ln\lvert x\rvert$。
- **分部积分选错 $u$**：$\int x\ln x\,\mathrm dx$ 若取 $u=x$、$dv=\ln x\,dx$，反而更复杂；按 LIATE，应取 $u=\ln x$。
- **循环积分后忘记移项**：得到 $I=\cdots-I$ 时要写成 $2I=\cdots$ 再解出 $I$，不是直接两边“约掉 $I$”。
- **部分分式形式设错**：重复因子要写全低次项；二次不可约因子的分子写 $Bx+C$；假分式要先除法。
- **三角换元不回代**：最后答案必须是 $x$ 的函数；用直角三角形把 $\sin\theta,\cos\theta,\tan\theta$ 换回 $x$。
- **忽略定义域**：$\int\frac{\mathrm dx}{x}=\ln\lvert x\rvert+C$ 在 $x=0$ 处无定义；定积分遇到不连续点要先判断是否反常积分。
- **只试一种方法就放弃**：积分是“搜索 + 验证”；换元、分部、部分分式往往可以走通同一条路，先看结构再动手。

## 知识脉络

1. 积分是求导的逆运算，没有通用求积公式，只能按结构选方法；
2. 第一类换元来自链式法则，核心是“凑微分”，定积分同时换限；
3. 第二类换元用 $x=a\sin\theta,a\tan\theta,a\sec\theta$ 消去二次根式；
4. 分部积分来自乘积法则，用 LIATE 选 $u$，可重复、循环、造递推；
5. 有理函数通过多项式除法 + 部分分式拆成一次与二次因子；
6. 三角积分用奇偶次幂、降幂、恒等变形，必要时用万能代换；
7. 定积分额外利用对称性、周期性、区间再现与数值检验；
8. 所有结果都应通过求导回代或数值 sanity check 检验。

## 练习

1. 计算 $\displaystyle\int_0^1x\mathrm e^{-x}\,\mathrm dx$。
2. 计算 $\displaystyle\int x^2\ln x\,\mathrm dx$。
3. 计算 $\displaystyle\int\frac{\mathrm dx}{x^2+4x+5}$ 与 $\displaystyle\int\frac{\mathrm dx}{\sqrt{4-x^2}}$。
4. 计算 $\displaystyle\int_0^1\frac{\ln(1+x)}{(1+x)^2}\,\mathrm dx$。
5. 计算 $\displaystyle\int\frac{x+3}{x^2-1}\,\mathrm dx$。
6. 计算 $\displaystyle\int\mathrm e^{2x}\cos x\,\mathrm dx$。
7. 设 $I=\displaystyle\int_0^{\pi/2}\frac{\sin^4x}{\sin^4x+\cos^4x}\,\mathrm dx$，用对称性求 $I$。

<details><summary>展开参考解答</summary>

1. 取 $u=x$、$\mathrm dv=\mathrm e^{-x}\mathrm dx$，得 $v=-\mathrm e^{-x}$：
$$\int_0^1x\mathrm e^{-x}\,\mathrm dx=\Big[-x\mathrm e^{-x}\Big]_0^1+\int_0^1\mathrm e^{-x}\,\mathrm dx=-\mathrm e^{-1}+\left(1-\mathrm e^{-1}\right)=1-\frac2{\mathrm e}.$$

2. 取 $u=\ln x$、$\mathrm dv=x^2\,\mathrm dx$：
$$\int x^2\ln x\,\mathrm dx=\frac{x^3}{3}\ln x-\frac13\int x^2\,\mathrm dx=\frac{x^3}{3}\ln x-\frac{x^3}{9}+C.$$

3. 配方 $x^2+4x+5=(x+2)^2+1$，所以第一个积分为 $\arctan(x+2)+C$；第二个令 $x=2\sin\theta$，得 $\arcsin(x/2)+C$。

4. 取 $u=\ln(1+x)$、$\mathrm dv=(1+x)^{-2}\mathrm dx$，则 $\mathrm du=\frac{\mathrm dx}{1+x}$、$v=-\frac1{1+x}$：
$$\int_0^1\frac{\ln(1+x)}{(1+x)^2}\,\mathrm dx=\left[-\frac{\ln(1+x)}{1+x}\right]_0^1+\int_0^1\frac{\mathrm dx}{(1+x)^2}=-\frac{\ln2}{2}+\left[-\frac1{1+x}\right]_0^1=-\frac{\ln2}{2}+\frac12.$$

5. 部分分式：$\frac{x+3}{x^2-1}=\frac{A}{x-1}+\frac{B}{x+1}$，得 $A=2$、$B=-1$，所以
$$\int\frac{x+3}{x^2-1}\,\mathrm dx=2\ln\lvert x-1\rvert-\ln\lvert x+1\rvert+C.$$

6. 两次分部积分或直接套循环公式。令 $I=\int\mathrm e^{2x}\cos x\,\mathrm dx$，
$$I=\mathrm e^{2x}\sin x-2\int\mathrm e^{2x}\sin x\,\mathrm dx=\mathrm e^{2x}\sin x-2\left[-\mathrm e^{2x}\cos x+2I\right],$$
所以 $5I=\mathrm e^{2x}(\sin x+2\cos x)$，$I=\frac{\mathrm e^{2x}}5(\sin x+2\cos x)+C$。

7. 由区间再现 $x\mapsto\frac\pi2-x$，$\sin$ 与 $\cos$ 互换，所以
$$2I=\int_0^{\pi/2}\frac{\sin^4x+\cos^4x}{\sin^4x+\cos^4x}\,\mathrm dx=\frac\pi2\quad\Longrightarrow\quad I=\frac\pi4.$$

</details>

## 想一想

1. $\mathrm e^{x^2}$、$\frac{\sin x}{x}$ 这些看起来很简单的函数为什么“积不出”初等原函数？数学上怎样判断一个积分是否有初等原函数？
2. 既然有数值积分，为什么还要学换元、分部积分和部分分式？在“精确公式”和“数值近似”之间，工程师与数学家各自更看重什么？

<details><summary>展开提示</summary>

第 1 题涉及**初等函数**的范围：多项式、指数、对数、三角及它们的四则运算与复合；刘维尔定理与 Risch 算法给出了判定框架，$\int\mathrm e^{x^2}\,\mathrm dx$ 与 $\int\frac{\sin x}{x}\,\mathrm dx$（正弦积分 $\operatorname{Si}(x)$）都不在初等函数范围内。第 2 题想想精确公式能揭示结构、便于求导验证与渐近分析，而数值积分适用于没有闭式、参数复杂或高维的问题；两者是互补而非替代关系。

</details>

## 向前连接

- **重积分：二重、三重与坐标变换**：换元公式与雅可比行列式把一元换元推广到高维；
- **常微分方程与数值方法**：积分因子、变分法与数值求积都要用到这些技巧；
- **级数与一致收敛**：幂级数可以逐项积分，泰勒展开是另一种“积分方法”；
- **概率与随机变量**：连续随机变量的期望、分布函数与卷积都要计算各类积分；
- **数值积分**：当原函数不是初等函数时，用数值方法估计定积分。
