---
title: 大数定律与中心极限定理：为什么平均趋向正态
description: 从频率稳定性出发，区分依概率收敛、几乎必然收敛与依分布收敛，用切比雪夫不等式证明弱大数定律，用特征函数陈述并解释中心极限定理，最后落到误差量级、二项正态近似与置信区间雏形。
stages: [本科]
branches: [概率与统计, 数学分析]
level: 进阶
studyTime: 5–6 小时
prerequisites: [概率空间与条件概率, 概率与随机变量, 极限：从逼近到严格定义, 积分学：从面积到微积分基本定理]
next: [统计推断, 随机过程, 测度与勒贝格积分, 蒙特卡洛方法]
previousArticle: probability/probability-spaces
nextArticle: statistics/statistical-inference
order: 75
status: ready
references:
  - title: Grinstead and Snell, Introduction to Probability (LibreTexts)
    url: https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)
    note: 第 8、9 章讲大数定律、中心极限定理与正态近似，例题丰富。
  - title: MIT OCW 18.05 Introduction to Probability and Statistics
    url: https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/
    note: 用直观与模拟讲清样本均值的分布、标准误与中心极限定理。
  - title: MIT OCW 18.175 Theory of Probability
    url: https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/
    note: 测度论概率课程，含特征函数、大数定律与中心极限定理的严格证明。
recommendedReading:
  - title: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (LibreTexts)
    url: https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)
    note: 把大数定律、中心极限定理与后续统计推断连成一条线的开放教材。
---

## 引子：为什么“平均”总是很稳定

抛一枚公平硬币 100 次，正面次数可能是 60；抛 10000 次，正面比例几乎一定落在 0.5 附近。同样，测量一个物理量 $n$ 次取平均，误差通常按 $1/\sqrt n$ 缩小；而把不同来源的随机误差叠加，分布却越来越像一条钟形曲线。

这里有两个不同层次的问题：

1. **大数定律**（LLN）：样本平均 $\bar X_n$ 会不会收敛到真实均值 $\mu$？
2. **中心极限定理**（CLT）：$\bar X_n$ 围绕 $\mu$ 的波动有多大？波动呈什么形状？

前者回答“会不会”，后者回答“差多少、怎么差”。两者合起来，就是概率论从“算单个试验”走向“研究大量随机现象”的转折点。

## 读前须知：符号与基础术语

- $X_1,X_2,\dots$ 是随机变量序列，**i.i.d.** 表示“独立同分布”（independent and identically distributed）；$\bar X_n=\frac1n\sum_{i=1}^nX_i$ 是样本均值；$\mu=E[X_1]$ 是均值，$\sigma^2=\operatorname{Var}(X_1)$ 是方差。
- $E[\cdot]$ 是期望，$\operatorname{Var}(\cdot)$ 是方差，$\operatorname{Cov}$ 是协方差；$P(\cdot)$ 是概率测度；$\varepsilon>0$ 是任意小的正数。
- 收敛记号：$X_n\xrightarrow{P}X$（依概率）、$X_n\xrightarrow{\text{a.s.}}X$（几乎必然）、$X_n\xrightarrow{d}X$（依分布）、$X_n\xrightarrow{L^p}X$（$L^p$ 收敛）；$\to$ 在不引起歧义时表示普通数列极限。
- $N(\mu,\sigma^2)$ 是均值为 $\mu$、方差为 $\sigma^2$ 的正态分布，$N(0,1)$ 是标准正态分布；$\Phi(x)=P(Z\le x)$ 是标准正态分布函数（$Z\sim N(0,1)$）。
- $\varphi_X(t)=E[\mathrm e^{itX}]$ 是特征函数（$t\in\mathbb R$，$\mathrm i$ 是虚数单位）；$\operatorname{se}=\sigma/\sqrt n$ 是样本均值的**标准误**；$z_{\alpha/2}$ 是标准正态分布的 $\alpha/2$ 上分位数。
- 术语：大数定律（law of large numbers）、中心极限定理（central limit theorem）、样本均值（sample mean）、标准误（standard error）、依分布收敛（convergence in distribution）、特征函数（characteristic function）、连续性修正（continuity correction）、蒙特卡洛方法（Monte Carlo method）。

## 随机变量序列的三种收敛

设 $X,X_1,X_2,\dots$ 是定义在同一概率空间上的随机变量。比较常用的收敛方式有：

- **依概率收敛**：对任意 $\varepsilon>0$，
$$\lim_{n\to\infty}P(\lvert X_n-X\rvert\ge\varepsilon)=0,$$
记作 $X_n\xrightarrow{P}X$。意思是“偏差超过 $\varepsilon$ 的概率趋于零”，允许偶尔出现大偏差。
- **几乎必然收敛**：存在概率为 $1$ 的事件，在其上每个样本路径都满足 $X_n(\omega)\to X(\omega)$，记作 $X_n\xrightarrow{\text{a.s.}}X$。
- **依分布收敛**：$X_n$ 的分布函数 $F_n(x)$ 在每个连续点收敛到 $F(x)$，记作 $X_n\xrightarrow{d}X$。它只关心分布形状，不要求随机变量定义在同一空间。
- **$L^p$ 收敛**：$E\lvert X_n-X\rvert^p\to0$（$p\ge1$）。

关系上：几乎必然收敛与依概率收敛都比依分布收敛强；$L^p$ 收敛推出依概率收敛；依概率收敛推出依分布收敛，反之一般不成立。但当极限 $X$ 是常数时，依分布收敛等价于依概率收敛。

## 两个不等式

### 马尔可夫不等式

对非负随机变量 $Y$ 与任意 $a>0$，

$$P(Y\ge a)\le\frac{E[Y]}{a}.$$

它只用到期望，证明只需比较积分区域：$\int Y\,\mathrm dP\ge\int_{\{Y\ge a\}}Y\,\mathrm dP\ge aP(Y\ge a)$。

### 切比雪夫不等式

把马尔可夫不等式用到 $Y=(X-\mu)^2$、$a=\varepsilon^2$，得到

$$P(\lvert X-\mu\rvert\ge\varepsilon)\le\frac{\operatorname{Var}(X)}{\varepsilon^2}.$$

它告诉我们：方差越小，随机变量偏离均值的概率越小。注意这个界往往很松，但不需要知道分布的具体形状。

## 弱大数定律：用切比雪夫证明

设 $X_1,\dots,X_n$ 独立同分布，均值 $\mu$，方差 $\sigma^2<\infty$。令 $\bar X_n=\frac1n\sum_{i=1}^nX_i$，则

$$E[\bar X_n]=\mu,\qquad \operatorname{Var}(\bar X_n)=\frac{\sigma^2}{n}.$$

由切比雪夫不等式，对任意 $\varepsilon>0$：

$$P(\lvert\bar X_n-\mu\rvert\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\longrightarrow0\quad(n\to\infty).$$

因此 $\bar X_n\xrightarrow{P}\mu$。这就是**弱大数定律**（辛钦/切比雪夫形式）：只要方差有限，样本平均依概率收敛到总体均值。

**强大数定律**则断言 $\bar X_n\to\mu$ 几乎必然成立，条件可以减弱到 $E\lvert X_1\rvert<\infty$（柯尔莫哥洛夫）。它比弱大数定律更强，证明也复杂得多；对绝大多数应用而言，弱大数定律已足够解释“频率趋于概率”。

注意：大数定律不要求同分布，只要满足一定矩条件或独立性条件；也不意味着“抛硬币一定会补偿之前的不平衡”。独立试验的每次结果互不影响，样本频率趋于 $1/2$ 是因为分母越来越大，而不是因为正面“欠债需要还”。

## 中心极限定理：波动的形状

大数定律只告诉我们 $\bar X_n-\mu\to0$，却没有告诉我们它有多快、服从什么分布。中心极限定理给出答案。

:::definition[林德伯格–莱维中心极限定理]

设 $X_1,X_2,\dots$ 独立同分布，均值 $\mu$、方差 $\sigma^2\in(0,\infty)$。则对任意实数 $x$，

$$\lim_{n\to\infty}P\!\left(\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\le x\right)=\Phi(x),$$

等价地

$$\frac{X_1+\dots+X_n-n\mu}{\sigma\sqrt n}\xrightarrow{d}N(0,1),$$

其中 $\Phi$ 是标准正态分布的分布函数。

:::

### 特征函数证明的思路

随机变量 $X$ 的**特征函数**定义为 $\varphi_X(t)=E[e^{itX}]$。它有三条关键性质：

1. **线性组合**：$\varphi_{aX+b}(t)=e^{itb}\varphi_X(at)$；
2. **独立和的乘积**：若 $X_1,\dots,X_n$ 相互独立，则 $\varphi_{\sum X_i}(t)=\prod_i\varphi_{X_i}(t)$；
3. **唯一性**：特征函数唯一决定分布；若 $\varphi_{X_n}(t)\to\varphi_X(t)$ 且 $\varphi_X$ 在 $0$ 处连续，则 $X_n\xrightarrow{d}X$（连续性定理）。

令 $Y_i=(X_i-\mu)/\sigma$，则 $E[Y_i]=0$、$E[Y_i^2]=1$。在 $t=0$ 处展开

$$\varphi_Y(t)=1-\frac{t^2}{2}+o(t^2).$$

于是对 $S_n=\frac1{\sqrt n}\sum_{i=1}^nY_i$，

$$\varphi_{S_n}(t)=\left[\varphi_Y\!\left(\frac{t}{\sqrt n}\right)\right]^n=\left[1-\frac{t^2}{2n}+o\!\left(\frac1n\right)\right]^n\longrightarrow e^{-t^2/2}.$$

而 $e^{-t^2/2}$ 正是标准正态分布的特征函数。由连续性定理，$S_n$ 依分布收敛到 $N(0,1)$。这里的核心是：无论单个 $X_i$ 的分布长什么样（只要方差有限），标准化后的和都趋向同一个正态分布。

## 大数定律与中心极限定理的分工

| 定理 | 结论 | 关注点 | 条件 |
| --- | --- | --- | --- |
| 大数定律 | $\bar X_n\xrightarrow{P}\mu$ | 平均是否稳定 | 方差有限（弱 LLN）或 $E\lvert X\rvert<\infty$（强 LLN） |
| 中心极限定理 | $\sqrt n(\bar X_n-\mu)/\sigma\xrightarrow{d}N(0,1)$ | 波动尺度与形状 | 独立同分布，方差有限 |

可以这样记：大数定律把 $\bar X_n-\mu$ 压向 $0$，中心极限定理把 $\sqrt n(\bar X_n-\mu)$ 放大来看，发现它是一个正态随机变量。因此典型误差量级是 $\sigma/\sqrt n$。

**例（误差量级）**：设单次测量标准差 $\sigma=1$，取 $n=100$ 次平均，则 $\bar X_n$ 的标准差为 $0.1$；若要把标准差降到 $0.01$，需要 $n=10000$ 次——样本量增加 $100$ 倍，误差才降为原来的 $1/10$。这就是“精度每提高 10 倍，样本量要增加 100 倍”的平方根规律，也是蒙特卡洛方法 $O(1/\sqrt n)$ 收敛速度的来源。

## 二项分布的正态近似

抛 $n$ 次硬币，正面次数 $X\sim\operatorname{Binomial}(n,p)$，则 $E[X]=np$，$\operatorname{Var}(X)=np(1-p)$。当 $n$ 充分大且 $np$、$n(1-p)$ 都不太小时，可用正态近似：

$$P(a\le X\le b)\approx\Phi\!\left(\frac{b+0.5-np}{\sqrt{np(1-p)}}\right)-\Phi\!\left(\frac{a-0.5-np}{\sqrt{np(1-p)}}\right),$$

其中 $\pm0.5$ 是**连续性修正**，把离散的整数范围扩成连续区间。

**例**：$n=100$、$p=0.5$，则 $np=50$、$\sqrt{np(1-p)}=5$。求 $P(45\le X\le55)$：

$$P(44.5\le X\le55.5)\approx\Phi(1.1)-\Phi(-1.1)=2\Phi(1.1)-1\approx0.7286.$$

精确二项分布计算给出的值约 $0.7287$，非常接近。

同样的道理说明：如果每次试验有“成功”与“失败”两类结果，那么大量独立试验中成功次数的分布会围绕 $np$ 呈钟形——这就是正态分布为何在自然界与统计中无处不在的原因之一。

### 一个置信区间的雏形

由中心极限定理，当 $n$ 较大时，

$$P\!\left(\left\lvert\bar X_n-\mu\right\rvert\le1.96\frac{\sigma}{\sqrt n}\right)\approx0.95.$$

也就是说，样本均值加减 $1.96\sigma/\sqrt n$ 形成的区间，在重复抽样中有约 $95\%$ 会覆盖真实均值 $\mu$。这正是下一章[统计推断](/knowledge/statistics/statistical-inference/)中置信区间的来源；目前要注意：$\sigma$ 未知时要用样本标准差 $s$ 替代，并引入 $t$ 分布。

## 常见误区

- **把大数定律理解成“补偿”**：抛硬币连续 10 次正面不代表下一次更可能是反面；LLN 说的是长期频率，不是短期修正。
- **以为“独立”可有可无**：强相关的序列（如 $X_i=X_1$）的样本均值显然不收敛；CLT 通常需要独立或弱相关条件。
- **以为任何分布都有中心极限定理**：柯西分布没有有限均值与方差，其样本均值仍服从柯西分布，不会集中；稳定分布中只有 $\alpha=2$（正态）满足经典 CLT 的缩放 $\sqrt n$。
- **把依概率收敛与几乎必然收敛混为一谈**：前者允许零星的、概率越来越小的大偏差；后者要求几乎每条样本轨道都收敛。
- **忽略近似条件**：二项正态近似需要 $np$ 与 $n(1-p)$ 足够大（经验上常要求都至少 $5$ 或 $10$）；$p$ 极小时应改用泊松近似。
- **把中心极限定理用在“小样本 + 未知分布”上**：$n=5$ 时样本均值未必接近正态，需要用 $t$ 分布、非参数方法或重抽样（bootstrap）。
- **混淆标准差与标准误**：标准差 $\sigma$ 描述单个观测的离散程度，标准误 $\sigma/\sqrt n$ 描述样本均值的离散程度，两者相差 $\sqrt n$ 倍。

## 知识脉络

1. 随机变量序列的收敛：依概率、几乎必然、依分布、$L^p$，以及它们之间的强弱关系；
2. 马尔可夫不等式与切比雪夫不等式，把期望/方差转化为偏离概率的上界；
3. 弱大数定律：$\bar X_n\xrightarrow{P}\mu$，因子是 $\operatorname{Var}(\bar X_n)=\sigma^2/n$；
4. 强大数定律：几乎必然收敛，条件是 $E\lvert X\rvert<\infty$；
5. 中心极限定理：$\sqrt n(\bar X_n-\mu)/\sigma\xrightarrow{d}N(0,1)$，用特征函数证明；
6. 误差量级 $\sigma/\sqrt n$，二项分布的正态近似与连续性修正；
7. 置信区间雏形：$\bar X_n\pm1.96\sigma/\sqrt n$。

## 练习

1. 设随机变量 $X$ 的方差为 $4$，用切比雪夫不等式给出 $P(\lvert X-E[X]\rvert\ge3)$ 的上界。
2. 设 $X_1,\dots,X_{100}$ 独立同分布于 $[0,1]$ 均匀分布。用切比雪夫不等式估计 $P(\lvert\bar X-1/2\rvert\ge0.05)$ 的上界，并用中心极限定理作近似，比较两者。
3. 抛一枚公平硬币 400 次，用正态近似（含连续性修正）估计正面次数在 $180$ 到 $220$ 之间的概率。
4. 若单次测量标准差 $\sigma=1$，要用样本均值以 $95\%$ 的把握把误差控制在 $0.02$ 以内，至少需要测量多少次（用 $1.96\sigma/\sqrt n\le0.02$）？
5. 设 $X_i$ 独立同分布于标准柯西分布，其特征函数为 $e^{-\lvert t\rvert}$。证明样本均值 $\bar X_n$ 仍服从标准柯西分布，因此不满足大数定律。
6. 解释为什么“抛硬币 1000 次”中正面次数与反面次数之差通常约为 $\sqrt n$ 的量级，而不是保持常数。

<details><summary>展开参考解答</summary>

1. $\operatorname{Var}(X)=4$，由切比雪夫不等式 $P(\lvert X-\mu\rvert\ge3)\le4/9$。

2. 均匀分布方差为 $1/12$，所以 $\operatorname{Var}(\bar X)=\frac1{1200}$。切比雪夫给出
$$P(\lvert\bar X-\tfrac12\rvert\ge0.05)\le\frac{1/1200}{0.05^2}=\frac{1}{1200\times0.0025}=\frac13.$$
中心极限定理：$\bar X$ 近似服从 $N(1/2,\frac1{1200})$，标准差约 $0.02887$，
$$P(\lvert\bar X-\tfrac12\rvert\ge0.05)\approx2\left(1-\Phi\!\left(\frac{0.05}{0.02887}\right)\right)=2(1-\Phi(1.732))\approx0.083.$$
切比雪夫上界 $0.333$ 明显偏松，但无需分布假设；正态近似更精确，但要依赖 $n$ 较大。

3. $X\sim B(400,0.5)$，均值 $200$，标准差 $\sqrt{100}=10$。带连续性修正：
$$P(180\le X\le220)\approx\Phi\!\left(\frac{220.5-200}{10}\right)-\Phi\!\left(\frac{179.5-200}{10}\right)=\Phi(2.05)-\Phi(-2.05)\approx0.9596.$$

4. $1.96\cdot\frac{1}{\sqrt n}\le0.02\Rightarrow\sqrt n\ge98\Rightarrow n\ge9604$。取整后至少需要 $9604$ 次测量。

5. $\bar X_n=\frac1n\sum X_i$，其特征函数为
$$\varphi_{\bar X_n}(t)=\prod_{i=1}^n\varphi_{X_i}(t/n)=\left(e^{-\lvert t\rvert/n}\right)^n=e^{-\lvert t\rvert},$$
这正是标准柯西分布的特征函数。由特征函数唯一性，$\bar X_n$ 仍服从标准柯西分布，方差不存在，且不依概率收敛到常数，所以大数定律不成立。

6. 设正面次数为 $H_n$，则 $H_n\sim B(n,1/2)$，均值 $n/2$，标准差 $\sqrt n/2$。正反之差 $D_n=2H_n-n$ 的标准差为 $\sqrt n$；由中心极限定理，$D_n/\sqrt n\xrightarrow{d}N(0,1)$，所以 $D_n$ 典型大小是 $\sqrt n$，而不是固定常数。这同时说明“频率趋于 $1/2$”与“次数差越来越大”并不矛盾。

</details>

## 想一想

1. 如果 $X_i$ 不再独立，比如来自一个具有混合性的马尔可夫链，中心极限定理还成立吗？方差公式中的 $\sigma^2$ 会变成什么？
2. 中心极限定理描述的是“中心”附近的概率（偏差 $O(\sqrt n)$）。如果我们关心的是大偏差，例如抛硬币 10000 次后正面比例偏离到 $0.6$，概率会按什么速度衰减？

<details class="think-fold"><summary>展开提示</summary>

第 1 题：马氏链有遍历定理与马尔可夫链中心极限定理，但要考虑相邻项的相关性；方差会乘以一个“自相关和”因子（长期方差），而不是简单 $\sigma^2$。第 2 题：大偏差理论给出的衰减是指数级 $e^{-nI(x)}$，而不是正态的近零概率；$I(x)$ 称为速率函数，可由切比雪夫方法/Chernoff 界或信息论中的相对熵看出。

</details>

## 向前连接

- **统计推断**：用 CLT 构造置信区间与检验统计量，用 LLN 说明估计量的相合性；
- **随机过程**：马尔可夫链的遍历定理是 LLN 的推广，鞅的极限定理给出更一般的强大数定律；
- **测度与勒贝格积分**：在测度论框架下严格证明强大数定律与中心极限定理；
- **蒙特卡洛方法**：积分的随机估计误差按 $1/\sqrt n$ 收敛，维度高时仍具优势；
- **统计学习**：经验风险最小化与泛化误差的集中不等式，也与大数定律和集中现象相关。
