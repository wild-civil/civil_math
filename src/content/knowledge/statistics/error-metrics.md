---
title: 误差度量与模型评估
description: 从均值与方差出发，讲清 RMS、MSE、RMSE、MAE 与偏差的精确定义、相互关系、离群点敏感性和偏差—方差分解，学会按问题选对误差指标。
stages: [高中, 本科]
branches: [概率与统计]
level: 进阶
studyTime: 3–4 小时
prerequisites: [抽样、方差与数据分析, 平均数与简单统计, 概率与随机变量, 正交投影与最小二乘]
next: [统计推断：估计、置信区间与假设检验, 线性回归, 统计学习]
previousArticle: statistics/sampling-and-data-analysis
nextArticle: statistics/statistical-inference
order: 40
status: ready
references:
  - title: OpenStax, Introductory Statistics 2e, 2.7 Measures of the Spread of the Data
    url: https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data
    note: 方差、标准差与离散程度的完整定义和例题，是本篇 RMS 与标准差辨析的基础。
  - title: scikit-learn User Guide, 3.3. Metrics and scoring
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
    note: mean_squared_error、root_mean_squared_error、mean_absolute_error 等工程指标的定义与使用约定。
  - title: Wikipedia, Root-mean-square deviation
    url: https://en.wikipedia.org/wiki/Root-mean-square_deviation
    note: RMSE 与 MAE 的性质对照，以及偏差—方差分解在回归评估中的写法。
recommendedReading:
  - title: Wikipedia, Bias–variance tradeoff
    url: https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff
    note: 从估计量角度展开偏差与方差的权衡，配图示意欠拟合与过拟合。
  - title: Wikipedia, Mean absolute error
    url: https://en.wikipedia.org/wiki/Mean_absolute_error
    note: MAE 的稳健性、与 RMSE 的差别，以及平均绝对百分比误差等变体。
---

:::definition[误差、残差与四个核心指标]

设真值为 $y_i$，预测（或观测）值为 $\hat y_i$，称 $e_i=\hat y_i-y_i$ 为第 $i$ 个**误差**（拟合问题里常称**残差**）。对 $n$ 个误差：

1. **均方误差** $\operatorname{MSE}=\frac1n\sum_{i=1}^n e_i^2$；
2. **均方根误差** $\operatorname{RMSE}=\sqrt{\frac1n\sum_{i=1}^n e_i^2}=\sqrt{\operatorname{MSE}}$；
3. **平均绝对误差** $\operatorname{MAE}=\frac1n\sum_{i=1}^n \vert e_i\vert$；
4. **均方根** $\operatorname{RMS}(x)=\sqrt{\frac1n\sum_{i=1}^n x_i^2}$，它作用在任意一组数上；当这组数取残差时，$\operatorname{RMS}(e)=\operatorname{RMSE}$。

**术语**：误差（error）、残差（residual）、偏差（bias）、均方误差（mean squared error, MSE）、均方根误差（root mean squared error, RMSE）、平均绝对误差（mean absolute error, MAE）、均方根（root mean square, RMS）。

:::

:::tip[折叠速览]{fold}

1. **这篇解决什么问题**　把「均方根」和「标准差」分清楚，把 MSE、RMSE、MAE 的定义、大小和适用场景讲透，并学会用偏差—方差分解诊断误差来源。
2. **核心关系式**　RMS² = 均值² + 方差；RMSE² = 偏差² + 残差方差。因此 RMS 减不减均值，差了一整个水平基准。
3. **一条小例子**　真值全为 10、预测为 11、9、15，误差为 1、−1、5：MAE ≈ 2.33，RMSE = 3，同一个预测、两种结论。
4. **离群点性格**　RMSE 把大误差按平方计入，离群点拉高它比拉高 MAE 更明显，恒有 RMSE ≥ MAE。
5. **常见误区**　把 RMS 当标准差，把 RMSE 当标准误，把 n 与 n−1 混用，拿不同量纲的 RMSE 直接比大小。
6. **可复现实验**　本文三张图均由 `scripts/generate-error-metrics.py` 固定种子生成；交互实验已直接内嵌在正文，模板与数值完全同源。
7. **更多指标**　扩展节按「聚合方式、去量纲、看齐对象」梳理 MaxAE、MedAE、MAD、CEP、MAPE、RMSLE、R²、Huber、协方差矩阵等，并附一张速查表。

:::

## 引子：同一个预测，为什么会得出两种评价

假设某传感器的三次读数真值都是 $10$，模型给出的预测是 $11,9,15$。逐点相减得到误差 $e=(1,-1,5)$。现在要把这三个误差压缩成一个数来回答「这个模型准不准」，至少有两种自然的做法：

1. 先把误差取绝对值再平均：$\operatorname{MAE}=\frac{1+1+5}{3}\approx2.33$；
2. 先把误差平方再平均、最后开方：$\operatorname{RMSE}=\sqrt{\frac{1+1+25}{3}}=3$。

两个都是「典型误差大小」，却差了近三成。差别只来自一个约定：**要不要让那一次 $5$ 的大错，按平方权重说话**。如果大错意味着风险（定位跳变、惯导发散、结构超载），我们希望指标对它敏感，就选 RMSE；如果数据本身偶发粗差、想评估「大多数时候差多少」，MAE 更稳。

[平均数与简单统计](/knowledge/statistics/averages/)教了怎么用均值概括中心，[抽样、方差与数据分析](/knowledge/statistics/sampling-and-data-analysis/)教了怎么用方差概括离散。本篇要把这两块拼起来，说明工程与科研里最常用的四个误差指标是怎么从均值、方差长出来的，以及它们各自适合回答什么问题。

## 读前须知：符号与约定

- $y_i$ 是真值（reference / ground truth），$\hat y_i$ 是预测值，$e_i=\hat y_i-y_i$ 是带符号的误差；符号约定不影响 MSE、RMSE、MAE，但影响**偏差** $\bar e=\frac1n\sum e_i$ 的正负。
- 本篇描述一组给定数据时，平方平均统一除以 $n$，与[抽样、方差与数据分析](/knowledge/statistics/sampling-and-data-analysis/)的初中定义一致；估计总体方差时才用 $n-1$（见[统计推断](/knowledge/statistics/statistical-inference/)）。若残差来自含 $p$ 个参数的拟合，工程上也常见自由度修正 $\sqrt{\operatorname{SSE}/(n-p)}$，须注明口径。
- 全文数值由 [scripts/generate-error-metrics.py](https://github.com/wild-civil/civil_math/blob/main/scripts/generate-error-metrics.py) 固定随机种子 `20261227` 生成并实算，运行脚本即可复现三张图与所有读数。
- $\lVert e\rVert_2=\sqrt{\sum e_i^2}$ 是欧氏范数（L2 范数），$\lVert e\rVert_1=\sum\vert e_i\vert$ 是 L1 范数；于是 $\operatorname{RMSE}=\lVert e\rVert_2/\sqrt n$，$\operatorname{MAE}=\lVert e\rVert_1/n$。
- 图表和工具读数里的 `mean / std / RMS / RMSE / MAE` 是函数式写法：**std** 指标准差（standard deviation）。统计教材里常见 **SD**（如 mean ± SD），但工程与代码里 `std` 更通用（NumPy 的 `np.std`、pandas 的 `.std()`、Excel 的 `STDEV`）；本文推导时仍用 $s$ 记标准差。

## 从均值与方差出发：RMS 到底量什么

先给一个把 RMS 和标准差彻底分开的恒等式。对任意一组数 $x_1,\dots,x_n$，记均值 $\bar x=\frac1n\sum x_i$、描述性标准差 $s=\sqrt{\frac1n\sum(x_i-\bar x)^2}$，则

$$
\begin{aligned}
\operatorname{RMS}^2
&=\frac1n\sum_{i=1}^n x_i^2
=\frac1n\sum_{i=1}^n\bigl[(x_i-\bar x)+\bar x\bigr]^2\\[6pt]
&=\frac1n\sum_{i=1}^n(x_i-\bar x)^2+2\bar x\cdot\frac1n\sum_{i=1}^n(x_i-\bar x)+\bar x^2\\[6pt]
&=s^2+0+\bar x^2.
\end{aligned}
$$

中间那个交叉项为零，是因为各偏差之和 $\sum(x_i-\bar x)=0$。于是

$$
\boxed{\operatorname{RMS}^2=\bar x^2+s^2,\qquad \operatorname{RMS}=\sqrt{\bar x^2+s^2}}.
$$

1. **RMS 量的是「到 0 的距离」**：平方后取平均再开方，参考点是原点 $0$；
2. **标准差量的是「到均值的距离」**：先把水平基准 $\bar x$ 扣掉，只看绕均值的起伏；
3. 两者只差 $\bar x$ 这一项：当 $\bar x=0$ 时，RMS 与标准差完全相等；当 $\bar x$ 远大于波动时，RMS 几乎被水平基准主导。

**例子**：$x=(3,4)$ 的均值 $\bar x=3.5$，标准差 $s=0.5$，而 $\operatorname{RMS}=\sqrt{(9+16)/2}=\sqrt{12.5}\approx3.54$。核对恒等式：$3.5^2+0.5^2=12.25+0.25=12.5$，正好是 RMS²。

把 $x_i$ 换成残差 $e_i$，同一个恒等式立刻变成误差分析的核心结论：

$$
\operatorname{RMSE}^2=\bar e^{\,2}+s_e^2=\operatorname{Bias}^2+\operatorname{Var}(e),
\quad\text{其中}\quad \operatorname{Bias}=\bar e=\frac1n\sum_{i=1}^n e_i.
$$

也就是说，**RMSE 同时混合了「平均错偏了多少」（偏差）与「波动有多大」（方差）**。这也是为什么单看 RMSE 往往看不出病因，后面还要专门拆开它。

![24 个预测值的散点、均值与 RMS 参考线，以及五个指标的实算读数。](/images/statistics/error-metrics-overview.svg)

*图 1：Python 固定种子生成的 24 个预测值（真值恒为 10，噪声 σ=1、无系统偏差）。均值 10.31、RMS 10.35、标准差 0.95、RMSE 1.00、MAE 0.88。注意 RMS 与均值几乎贴在一起，而标准差、RMSE、MAE 都只有 1 左右——因为前两者含水平基准 10，后三者只看波动。核对恒等式：$\operatorname{RMS}^2-\bar x^2=10.3534^2-10.3093^2=0.9117$，与 $s^2=0.9548^2=0.9117$ 完全一致。*

物理上也容易体会 RMS 的意义：正弦交流电 $u(t)=U_m\sin\omega t$ 在一个周期内的均值为 $0$，标准差为 $U_m/\sqrt2$，RMS 也是 $U_m/\sqrt2$。市电说的「220 V」正是 RMS（有效值），因为它直接对应发热功率 $P=u^2/R$ 的时间平均——**平方与开方这一对操作，天然对应能量与功率**。

## 四个指标逐一定义

:::definition[均方根 RMS]

对任意一组实数 $x_1,\dots,x_n$，

$$
\operatorname{RMS}(x)=\sqrt{\frac1n\sum_{i=1}^n x_i^2}.
$$

它给出这组数的「平方平均大小」，量纲与 $x_i$ 相同，且恒满足 $\operatorname{RMS}\ge\vert\bar x\vert$。

:::

1. **怎么算**：先平方（消去正负号），再求平均，最后开方把量纲拉回来。
2. **例子**：$x=(3,4)$ 的 $\operatorname{RMS}=\sqrt{12.5}\approx3.54$；$x=(-2,2)$ 的均值为 $0$、标准差为 $2$、RMS 也是 $2$。
3. **何时用**：比较信号整体强度、电压/电流有效值、振动幅值、向量长度的典型尺度；这时「偏离 0 多远」本身就是问题，不该先减均值。

:::definition[均方误差 MSE]

对误差 $e_i=\hat y_i-y_i$，

$$
\operatorname{MSE}=\frac1n\sum_{i=1}^n e_i^2=\frac1n\lVert e\rVert_2^2.
$$

它是误差平方的平均，量纲是原变量的**平方**（例如预测单位是米，MSE 的单位就是平方米）。

:::

1. **怎么算**：与方差同一个形式，只是中心从「样本均值」换成了「真值」。
2. **例子**：$e=(1,-1,5)$ 的 $\operatorname{MSE}=(1+1+25)/3=9$。
3. **何时用**：作为优化目标（最小二乘就是在最小化 MSE / SSE，见[正交投影与最小二乘](/knowledge/linear-algebra/orthogonality-and-least-squares/)）；因为 $e^2$ 处处光滑可导，梯度下降和正规方程都好算。缺点是单位不直观，所以汇报时通常开方成 RMSE。

:::definition[均方根误差 RMSE]

$$
\operatorname{RMSE}=\sqrt{\operatorname{MSE}}=\sqrt{\frac1n\sum_{i=1}^n(\hat y_i-y_i)^2}=\frac1{\sqrt n}\lVert e\rVert_2.
$$

它把 MSE 开方，量纲回到预测值本身，是「平方意义下的典型误差」。

:::

1. **怎么算**：MSE 开方；也等于对残差求 RMS。
2. **例子**：$e=(1,-1,5)$ 的 $\operatorname{RMSE}=\sqrt9=3$，单位与 $y$ 一致（比如米）。
3. **何时用**：回归、滤波、导航定位中最常见的总体精度指标。平方惩罚使它对偶发大误差敏感，适合把「不能容忍跳变」写进评价标准的场景。

:::definition[平均绝对误差 MAE]

$$
\operatorname{MAE}=\frac1n\sum_{i=1}^n \vert\hat y_i-y_i\vert=\frac1n\lVert e\rVert_1.
$$

它直接对误差绝对值取平均，不做平方，量纲与预测值相同。

:::

1. **怎么算**：取绝对值、求和、除以个数。
2. **例子**：$e=(1,-1,5)$ 的 $\operatorname{MAE}=(1+1+5)/3=7/3\approx2.33$。
3. **何时用**：数据含离群点或粗差、希望指标反映「典型一次误差」而非被个别大错牵着走时。代价是 $\vert e\vert$ 在 $e=0$ 处不可导，用它直接做优化目标不如 MSE 顺手（需用 L1 优化或 Huber 损失）。

:::warning[别把 RMSE 和标准误混为一谈]

两者都带「误差」二字，单位也一样，但问的是完全不同的事：

- **RMSE** 衡量预测值离真值多远，反映**模型精度**；增加样本量不会自动让它变小，甚至可能因为暴露更多极端情形而变大；
- **标准误**（standard error，$\sigma/\sqrt n$）衡量样本均值绕总体均值的抽样波动，反映**估计的不确定性**；样本量增加 $4$ 倍，标准误减半。

在[统计推断](/knowledge/statistics/statistical-inference/)里，标准误用来构造置信区间；在模型评估里，RMSE 用来报精度。两者不能互换。

:::

## 为什么 RMSE 总不小于 MAE

把 $\vert e_i\vert$ 看成一组非负数 $a_i=\vert e_i\vert$，于是 $\operatorname{RMSE}=\sqrt{\frac1n\sum a_i^2}$，$\operatorname{MAE}=\frac1n\sum a_i$。由均方根 ≥ 算术平均（柯西–施瓦茨不等式，或 Jensen 不等式作用于凸函数 $t\mapsto t^2$）：

$$
\left(\frac1n\sum_{i=1}^n a_i\right)^2\le\frac1n\sum_{i=1}^n a_i^2
\quad\Longrightarrow\quad
\boxed{\operatorname{RMSE}\ge\operatorname{MAE}}.
$$

等号成立当且仅当所有 $\vert e_i\vert$ 完全相等（每个误差一样大，只是符号可以不同）。只要误差大小参差，RMSE 就一定严格大于 MAE，**差距的大小直接反映误差分布有多不均**。

![离群点幅度 a 从 0 扫到 10 时 RMSE 与 MAE 的实算曲线。](/images/statistics/rmse-vs-mae-outlier.svg)

*图 2：沿用图 1 的 24 个误差，只把第 12 个误差额外增大 $a$。由 Python 逐点实算：$a=0$ 时 RMSE 1.00、MAE 0.88；$a=4$ 时 1.17、0.97；$a=8$ 时 1.75、1.14；$a=10$ 时 2.10、1.22。RMSE 随 $a$ 按 $\sqrt{a^2/n}$ 增长（上凸曲线），MAE 只按 $a/n$ 线性增长；两者差距被一个离群点越拉越大。*

**例子**：图 2 中只动一个观测，把它的误差额外加 $8$，RMSE 从 $1.00$ 涨到 $1.75$（涨约 75%），MAE 只从 $0.88$ 涨到 $1.14$（涨约 29%）。原因是平方项让第 12 个误差对 MSE 的贡献按 $a^2$ 进入，再开方后仍有 $\sqrt{a^2/n}$ 的量级；而 MAE 里它始终只是 $n$ 份中的一份。

由此得到选指标的实用判据：

1. **大误差更危险**：导航定位、故障预警、金融风险，偶发大错代价高 → 报 RMSE（必要时同时报最大误差）；
2. **大误差多为粗差**：传感器偶发丢包、人工标注噪声、含异常值的实测数据 → 报 MAE，或同时报 RMSE 与 MAE，用两者的差距当「离群程度」的报警器；
3. **要写进目标函数**：需要可导、便于最小二乘/梯度求解 → 用 MSE；要抗离群 → 用 Huber 损失或 L1 正则思路。

## 偏差—方差分解：MSE 为什么会大

RMSE 把「偏」和「散」揉成了一个数。要诊断模型到底哪里出了问题，得回到 MSE 把它拆开。设真值固定为 $y$，预测写成

$$
\hat y=y+b+\varepsilon,\qquad E[\varepsilon]=0,\ \operatorname{Var}(\varepsilon)=\sigma^2,
$$

其中 $b$ 是系统性偏移（偏差），$\varepsilon$ 是随机波动。则

$$
\begin{aligned}
\operatorname{MSE}
&=E\bigl[(\hat y-y)^2\bigr]
=E\bigl[(b+\varepsilon)^2\bigr]
=b^2+2b\,E[\varepsilon]+E[\varepsilon^2]\\[6pt]
&=\underbrace{b^2}_{\text{偏差}^2}+\underbrace{\sigma^2}_{\text{方差}}.
\end{aligned}
$$

对有限样本，把期望换成样本平均，就得到上节的 $\operatorname{MSE}=\operatorname{Bias}^2+\operatorname{Var}(e)$。若真值本身也带不可约噪声 $\eta$（且 $\eta$ 与预测独立），还要再加一项 $\operatorname{Var}(\eta)$，这就是教科书里常见的「偏差² + 方差 + 不可约噪声」三项分解。

![三组预测分布的偏差—方差分解对比。](/images/statistics/bias-variance-decomposition.svg)

*图 3：真值固定为 10，每组由 Python 生成 40 个预测值。① 低偏差/低方差：Bias²=0.04、方差=0.46、MSE=0.50、RMSE=0.71；② 高偏差/低方差：Bias²=4.14、方差=0.49、MSE=4.63、RMSE=2.15；③ 低偏差/高方差：Bias²=0.22、方差=4.94、MSE=5.16、RMSE=2.27。① 与 ③ 的 RMSE 都小，② 与 ③ 的 RMSE 几乎一样大，但病因完全不同。*

诊断由此变得清楚：

1. **偏差大、方差小**（图 3 之 ②）：模型整体错位，像瞄准镜没校零。加数据量没用，该改模型结构、补系统标定或修正坐标系；
2. **偏差小、方差大**（图 3 之 ③）：平均对准了，但每次落点很散。该降噪、增加观测、改进融合或做正则化；
3. **两者都小**（图 3 之 ①）：才是真正可用的模型。

这也解释了为什么 RMSE 相同时不能只看一个数就下结论：② 和 ③ 的 RMSE 只差 $0.12$，一个需要校零，一个需要降噪，处方完全不同。配合画出 $\bar e$（偏差）与残差标准差，才有诊断价值。

## 交互实验：亲手把指标调出来

静态图只能展示几个固定场景。下面把实验直接嵌在正文里：拖动「噪声强度 σ」「系统偏差 b」「离群点幅度 a」「样本量 n」四个滑块，或点四个预设，画布实时重绘真值线、散点与残差棒，同时刷新 MSE 的分解读数。想全屏或看完整数值读数（均值、RMS、std、MSE、RMSE、MAE 逐项列出），可打开独立的[误差指标实验室](/tools/error-metrics-lab/)。

<figure class="lab-embed">
  <iframe data-em-embed src="/tools/error-metrics-lab/?embed=1" title="误差指标实时调参：拖动噪声、系统偏差、离群点与样本量，观察 RMS、标准差、RMSE、MAE 的变化" loading="lazy"></iframe>
  <figcaption>正文内嵌版：画布在上，参数在下。调参时已有样本保持稳定（确定性伪随机），方便看清单个因素的作用。</figcaption>
</figure>

<script>
(() => {
  const frame = document.querySelector('iframe[data-em-embed]');
  if (!frame) return;
  window.addEventListener('message', (event) => {
    if (event.origin !== location.origin) return;
    if (event.source !== frame.contentWindow) return;
    const data = event.data;
    if (!data) return;
    if (data.type !== 'em-embed-height') return;
    const height = Number(data.height);
    if (Number.isFinite(height) && height > 200) frame.style.height = height + 'px';
  });
})();
</script>

建议按顺序试三件事：

1. 先把「系统偏差」从 $0$ 拖到 $3$，看 RMSE 与偏差² 同步上升，而标准差几乎不动；
2. 归零偏差，把「离群点幅度」从 $0$ 拖到 $10$，对比 RMSE 与 MAE 两条读数的增长速度；
3. 把「样本量」从 $8$ 拉到 $60$，观察同样一个离群点的影响怎样被 $\sqrt n$ 稀释——这正是[大数定律](/knowledge/probability/laws-of-large-numbers-and-clt/)在误差指标上的直观表现。

## 扩展：还有哪些误差与统计量

前面四个（RMS、MSE、RMSE、MAE）是主干。工程和科研里还会碰到一批指标，它们无非在改三个决定：**用什么方式聚合**（平方 / 绝对值 / 最大值 / 中位数 / 分位数）、**要不要去掉量纲**（归一化或取对数）、**向谁看齐**（到 0、到均值、到真值）。按这三条线索分组，比死记清单查得快。

### 特殊聚合：极端值、分位数与稳健中心

1. **最大绝对误差** $\operatorname{MaxAE}=\max_i\vert e_i\vert$（maximum absolute error）：只报「最坏的一次」。对单点最敏感，常和 RMSE 并报（例如「平均 1 m、最坏 8 m」）。
2. **中位绝对误差** $\operatorname{MedAE}=\operatorname{median}(\vert e_i\vert)$（median absolute error）：把 MAE 的「平均」换成「中位数」，50% 以内的坏点都拉不动它；代价是排序、不可导、优化麻烦。
3. **中位数绝对偏差** $\operatorname{MAD}=\operatorname{median}(\vert x_i-\operatorname{median}(x)\vert)$（median absolute deviation, MAD）：尺度版的稳健统计量；正态数据下 $1.4826\times\operatorname{MAD}$ 可以当标准差的稳健替身。**别和 mean absolute deviation（平均绝对偏差）混了——后者就是 MAE。**
4. **分位数误差 P50 / P90 / P95 / P99**：直接说「90% 的误差小于多少」。导航定位里同一思想叫**圆概率误差 CEP**（circular error probable，CEP50 / CEP95），以及 **DRMS**（2D 径向均方根误差，$\sqrt{\sigma_x^2+\sigma_y^2}$，与 RMSE 同量级）和 **2DRMS**（约 95% 概率圆）。
5. **截尾均值 / 缩尾均值**（trimmed / winsorized mean）：去掉两端各若干比例再平均，或把极端值压到分位点，是「稳健版均值」。

### 相对误差：去掉量纲才敢跨任务比

1. **相对误差** $r_i=\vert e_i\vert/\vert y_i\vert$（$y_i\ne0$）：单点的无量纲误差，前面线性近似里已见过。
2. **平均绝对百分比误差 MAPE**（mean absolute percentage error）：$\frac1n\sum_{i=1}^n\left\vert\frac{e_i}{y_i}\right\vert\times100\%$。直观、量纲无关；两个坑：$y_i$ 接近 $0$ 时爆炸；对低估的惩罚更重（真值 100 预测 90 是 10%，真值 90 预测 100 是 11.1%）。
3. **sMAPE 与 MASE**：分别用「真实 + 预测」的中心量、朴素预测的 MAE 归一，缓解 MAPE 的非对称与尺度依赖。
4. **均方根对数误差 RMSLE**（root mean squared log error）：$\sqrt{\frac1n\sum_{i=1}^n[\ln(1+\hat y_i)-\ln(1+y_i)]^2}$。比较的是相对变化，适合跨几个数量级的目标（价格、流量），对低估的惩罚小于对高估。
5. **NRMSE**：把 RMSE 除以某个尺度（极差 / 均值 / 标准差）。没有统一的「标准 NRMSE」——报出时必须说清分母是什么。

### 平方家族、拟合优度与模型选择

1. **SSE 与 MSE**：$\operatorname{SSE}=\sum e_i^2$，$\operatorname{MSE}=\operatorname{SSE}/n$（自由度修正时用 $\operatorname{SSE}/(n-p)$）；[最小二乘](/knowledge/linear-algebra/orthogonality-and-least-squares/)最小化的正是 SSE。
2. **决定系数** $R^2=1-\operatorname{SSE}/\operatorname{SST}$（coefficient of determination），其中 $\operatorname{SST}=\sum(y_i-\bar y)^2$。它衡量「变差被解释的比例」，无量纲、越接近 1 越好；注意 R² 可以为负（样本外模型比直接用均值预测还差），且 R² 大不保证 RMSE 小（两者量纲不同）。一元线性回归里 $R^2=r^2$。
3. **调整 R²、AIC、BIC**：多一个参数总能压低训练 SSE，所以模型比较要惩罚参数个数（见统计学习）。
4. **概率预测的得分**：Brier 分数（概率的均方误差）、log-loss（交叉熵）——评估「给的把握」是否与现实一致，而不只是点估计差多少。

### 损失函数：指标负责汇报，损失负责训练

1. **Huber 损失**：$e$ 小时像平方（平滑、好优化），大时像绝对值（不被坏点带跑）：
$$
\ell_\delta(e)=\begin{cases}\frac12 e^2, & \vert e\vert\le\delta,\\[6pt] \delta(\vert e\vert-\frac12\delta), & \vert e\vert>\delta.\end{cases}
$$
其中 $\delta$ 是分界值。前面[最小二乘篇](/knowledge/linear-algebra/orthogonality-and-least-squares/)提到的「稳健回归用绝对误差或 Huber 损失」就是它。
2. **Log-Cosh**：$\ln\cosh e$，处处光滑且对大误差近似线性，是 Huber 的平滑替代。
3. **分位数损失（pinball）**：把「P90 误差」直接变成优化目标，常用于区间预测。
4. 关键区分：**优化目标不必等于汇报指标**。用 MSE 训练、用 RMSE 汇报最自洽；若用 MSE 训练却用 MAE 评估，结论可能对不上。选指标前先问一句「什么算错得贵」。

### 多变量、稳健与不确定性

1. **协方差矩阵** $C=\frac1n\sum(e_i-\bar e)(e_i-\bar e)^\top$：对角线是各方向方差，非对角是两方向如何一起偏；2D 的 DRMS 就是 $\sqrt{\operatorname{tr}C}$。
2. **标准误与置信区间**：把单个 RMSE 升级成「总体误差大概落在哪一段」（见[统计推断](/knowledge/statistics/statistical-inference/)）。
3. **偏差—方差—不可约噪声**：把 MSE 拆成可修的偏差/方差与不可修的观测噪声（本文前节）。
4. **中位数、IQR 与箱线图**：稳健的中心与离散度组合，1.5 倍 IQR 之外的点常被判作离群（见[抽样、方差与数据分析](/knowledge/statistics/sampling-and-data-analysis/)与[数据的收集、整理与统计图](/knowledge/statistics/data-and-charts/)）。

### 分类与检测：另一套「错得贵不贵」的语言

点预测误差之外，对判断题还有另一套指标：准确率、精确率 / 召回率（precision / recall）、F1、ROC-AUC 与混淆矩阵；概率输出还要看校准（reliability）。它们不衡量「差多远」，而衡量「分对没有、漏掉多少、误报多少」——选用哪套同样取决于哪种错更贵。

### 一张速查表

| 指标 | 公式 | 量纲 | 离群点敏感度 | 典型用途 |
| --- | --- | --- | --- | --- |
| RMS | $\sqrt{\frac1n\sum x_i^2}$ | 与 $x$ 相同 | 中 | 信号有效值、整体幅值 |
| MSE | $\frac1n\sum e_i^2$ | 原量纲² | 高 | 训练目标、最小二乘 |
| RMSE | $\sqrt{\operatorname{MSE}}$ | 与 $y$ 相同 | 高 | 回归、定位的总体精度 |
| MAE | $\frac1n\sum\vert e_i\vert$ | 与 $y$ 相同 | 中低 | 含粗差数据的典型误差 |
| MaxAE | $\max_i\vert e_i\vert$ | 与 $y$ 相同 | 极高 | 最坏情况、安全边界 |
| MedAE | $\operatorname{median}(\vert e_i\vert)$ | 与 $y$ 相同 | 低 | 强鲁棒场景 |
| MAPE | $\frac1n\sum\vert e_i/y_i\vert\times100\%$ | 百分数 | 中 | 跨尺度的相对误差（$y\approx0$ 慎用） |
| RMSLE | $\sqrt{\frac1n\sum[\ln(1+\hat y_i)-\ln(1+y_i)]^2}$ | 对数尺度 | 中低 | 跨数量级目标 |
| $R^2$ | $1-\operatorname{SSE}/\operatorname{SST}$ | 无量纲 | 高 | 拟合优度（不是误差大小） |

## 常见误区

1. **把 RMS 当标准差，或反之**：分界只有一条——是否先减去均值。RMS² = 均值² + 方差；均值不为零时两者差别很大（图 1 里 RMS 10.35、标准差 0.95）。
2. **把 RMSE 当标准误**：前者评价模型预测精度，后者评价样本均值的抽样波动；样本量增大时标准误下降，RMSE 不会自动下降。
3. **分母 $n$ 与 $n-1$ 混用**：描述性标准差、描述性 RMSE 用 $n$；用样本估计总体方差时用 $n-1$ 才是无偏；拟合含 $p$ 个参数时，回归标准误常用 $\sqrt{\operatorname{SSE}/(n-p)}$。比较不同论文的 RMSE 前先核对口径。
4. **拿不同量纲或不同尺度的 RMSE 直接比大小**：预测「米」和「厘米」的 RMSE 相差 100 倍，不代表精度差 100 倍；跨任务比较宜用归一化指标（如 $\operatorname{RMSE}/\bar y$ 或 $\operatorname{MAPE}$），并说明分母是什么。
5. **只看 RMSE 不看偏差**：RMSE 里平方会抹掉误差符号，一个整体偏高 $2$ 的模型和一个无偏但抖动 $2$ 的模型可能有相同的 RMSE，处置方式却相反（见偏差—方差分解）。
6. **认为 MAE 一定优于 RMSE**：MAE 对离群点稳健，但 $\vert e\vert$ 在 $0$ 处不可导、优化不如 MSE 方便；反过来 RMSE 对大错敏感，这在安全关键场景恰恰是优点。指标没有绝对优劣，只有「是否匹配代价函数」。
7. **用训练集 RMSE 代表泛化能力**：参数越多，训练集 RMSE 越容易做小甚至过拟合；评估模型要在独立测试集或交叉验证上算（见[统计推断](/knowledge/statistics/statistical-inference/)与[正交投影与最小二乘](/knowledge/linear-algebra/orthogonality-and-least-squares/)）。

## 知识脉络

把这条线串起来：

1. **平均数与简单统计**：均值 $\bar x$、中位数与极差，回答「中心在哪」。
2. **抽样、方差与数据分析**：方差 $s^2$ 与标准差 $s$，回答「绕均值散不散」。
3. **本篇的两个分支**：不减均值、把中心挪到 $0$ 得到 RMS（绕 $0$ 的平方平均大小）；把中心换成真值 $y$ 得到 MSE / RMSE（绕真值的平方平均大小）；再用绝对值替代平方得到 MAE。
4. **拆开看病因**：$\operatorname{MSE}=\operatorname{Bias}^2+\operatorname{Var}(e)$，回答「误差大是因为偏还是散」。
5. **下游连接**：**正交投影与最小二乘**提供 SSE、$R^2$ 与求解工具；**统计推断**与**统计学习**把样本 RMSE 接到置信区间、损失函数与交叉验证。

一句话串起来：**均值定中心，方差量绕均值的起伏；把中心从「样本均值」挪到「真值 0」得到 RMS，挪到「真值 $y$」得到 RMSE，把平方换成绝对值得到 MAE。**

## 向前连接

- **正交投影与最小二乘**：残差平方和 $\operatorname{SSE}=\sum e_i^2$ 与 $\operatorname{MSE}=\operatorname{SSE}/n$ 只差一个分母；最小二乘的几何解释正是「让残差垂直于列空间」。
- **统计推断**：从样本 RMSE 走向总体误差的置信区间，以及标准误、假设检验在模型比较中的用法。
- **概率与随机变量**：把 $e_i$ 看成随机变量，用期望与方差严格重写偏差—方差分解，并讨论正态误差下 MSE 与最大似然估计的联系。
- **工具**：[误差指标实验室](/tools/error-metrics-lab/)实时调节参数，验证本文所有定性结论。

## 想一想

1. 如果给所有预测值同时加上一个常数 $c$，均值、RMS、标准差、偏差、RMSE、MAE 中哪些会变、哪些不变？为什么？
2. 某模型报出「RMSE 远大于 MAE」，能否据此断定它存在系统性偏差？试着用本文的分解式说明还可能是哪种原因。

<details class="think-fold"><summary>展开提示</summary>

第 1 问从「是否先减均值 / 是否依赖真值」入手：把预测整体平移，残差整体平移，平方项里的交叉项会怎么变？第 2 问回想 $\operatorname{RMSE}=\sqrt{\operatorname{Bias}^2+\operatorname{Var}(e)}$，RMSE 与 MAE 的差距主要由误差大小是否参差决定，而不是由平均偏移决定；构造一个 $\operatorname{Bias}=0$ 但含一个大离群点的例子试试。

</details>

## 练习

**题目 1**　真值为 $10,10,10$，预测为 $11,9,15$。求偏差、MSE、RMSE 与 MAE，并验证 $\operatorname{RMSE}^2=\operatorname{Bias}^2+\operatorname{Var}(e)$。

**题目 2**　对数据 $x=(3,4)$，求均值、标准差与 RMS，并用 $\operatorname{RMS}^2=\bar x^2+s^2$ 核对。

**题目 3**　用柯西–施瓦茨不等式证明 $\operatorname{RMSE}\ge\operatorname{MAE}$，并说明等号成立的条件。

**题目 4**　某组误差为 $(1,-1,5)$。若给所有预测加上常数 $+2$（即每个误差都变成原来的误差 $+2$），新的 MSE 比原来增加多少？增加量拆成哪两部分？

**题目 5**　把 `scripts/generate-error-metrics.py` 中的 `SEED` 改成别的整数重跑，验证恒等式 $\operatorname{RMS}^2-\bar x^2=s^2$ 与 $\operatorname{RMSE}^2-\operatorname{Bias}^2=\operatorname{Var}(e)$ 仍严格成立，并解释为什么它们对任意数据都成立。

<details><summary>展开参考解答</summary>

1. 误差 $e=(1,-1,5)$。偏差 $\bar e=5/3\approx1.67$；$\operatorname{MSE}=(1+1+25)/3=9$，$\operatorname{RMSE}=3$，$\operatorname{MAE}=7/3\approx2.33$。残差方差 $s_e^2=\frac{(1-\frac53)^2+(-1-\frac53)^2+(5-\frac53)^2}{3}=\frac{4/9+64/9+100/9}{3}=\frac{56}{9}$，而 $\operatorname{Bias}^2=25/9$，两者之和 $\frac{81}{9}=9=\operatorname{RMSE}^2$。
2. 均值 $3.5$；偏差为 $-0.5,0.5$，方差 $s^2=0.25$，标准差 $s=0.5$；$\operatorname{RMS}=\sqrt{12.5}\approx3.54$。核对：$3.5^2+0.5^2=12.5$。
3. 令 $a_i=\vert e_i\vert$，由柯西–施瓦茨不等式 $(\sum a_i)^2\le(\sum 1^2)(\sum a_i^2)=n\sum a_i^2$，两边除以 $n^2$ 得 $(\frac1n\sum a_i)^2\le\frac1n\sum a_i^2$，开方即 $\operatorname{MAE}\le\operatorname{RMSE}$。等号要求向量 $(a_i)$ 与 $(1,\dots,1)$ 线性相关，即所有 $\vert e_i\vert$ 相等。
4. 原误差 $e=(1,-1,5)$，新误差 $e'=(3,1,7)$。原 $\operatorname{MSE}=9$；新 $\operatorname{MSE}=(9+1+49)/3=59/3\approx19.67$，增加 $32/3\approx10.67$。按分解看：原偏差 $5/3$，新偏差 $11/3$，故 $\operatorname{Bias}^2$ 从 $25/9$ 增至 $121/9$，增加 $96/9=32/3$；而每种误差都平移同一常数，残差方差不变（仍为 $56/9$）。所以增加量全部来自偏差²。
5. 两条恒等式来自展开 $\sum(x_i-\bar x)^2=\sum x_i^2-n\bar x^2$ 与 $\sum(e_i-\bar e)^2=\sum e_i^2-n\bar e^2$，只依赖「偏差之和为零」这一代数事实，与具体数值和随机种子无关；换种子只会改变具体读数，恒等式仍精确成立（浮点误差量级除外）。

</details>
