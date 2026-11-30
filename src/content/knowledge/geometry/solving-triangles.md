---
title: 解三角形的应用
description: 把河宽、塔高、航海方位等真实测量问题翻译成三角形，按选定理、计算、检验的流程求出不可直接量取的距离。
stages: [高中, 本科]
branches: [几何, 三角]
level: 基础
studyTime: 2 小时
prerequisites: [正弦定理与余弦定理, 三角函数与单位圆]
next: [反三角函数, 向量与坐标, 数值计算与误差]
previousArticle: geometry/laws-of-sines-and-cosines
nextArticle: functions/inverse-trigonometric-functions
order: 34
status: ready
references:
  - title: OpenStax, Algebra and Trigonometry 2e
    url: https://openstax.org/books/algebra-and-trigonometry-2e
    note: 全书目录，含非直角三角形与解三角形的应用场景。
recommendedReading:
  - title: "OpenStax, Algebra and Trigonometry 2e, 5.2 Unit Circle: Sine and Cosine Functions"
    url: https://openstax.org/books/algebra-and-trigonometry-2e/pages/5-2-unit-circle-sine-and-cosine-functions
    note: 复习仰角、俯角背后的锐角三角比定义。
---

## 从实景到三角形

测量的困难通常不在计算，而在**建模**：先把"不能量"的东西变成三角形的一条边。

标准流程是：

1. 选一条**能直接量**的基线（长度已知）；
2. 在基线两端测出朝向目标的**夹角**；
3. 画出三角形，标清"大写角对小写边"；
4. 按已知条件选正弦定理或余弦定理；
5. 算出结果后做合理性检验。

<figure><img src="/images/geometry/solving-triangles-measurement.svg" alt="在河的一侧取基线 AB 等于 100 米，测得对岸目标 C 的两个夹角，作垂线得到河宽约 63.4 米。"/><figcaption>河宽无法直接跨河量取，但基线 AB 和两个夹角都能测，于是河宽变成三角形的高。</figcaption></figure>

## 例 1：测河宽

在河这边取基线 $AB=100\,\text{m}$，测得对岸目标 $C$ 满足 $\angle A=45^\circ$、$\angle B=60^\circ$。求河宽（$C$ 到 $AB$ 的垂直距离 $h$）。

先补上第三个角：

$$\angle C=180^\circ-45^\circ-60^\circ=75^\circ$$

由正弦定理求边 $b=AC$（它对着 $\angle B$）：

$$\frac{b}{\sin60^\circ}=\frac{100}{\sin75^\circ}\quad\Longrightarrow\quad b=\frac{100\sin60^\circ}{\sin75^\circ}\approx89.66\,\text{m}$$

再用直角三角形 $ACD$：

$$h=b\sin45^\circ\approx89.66\times0.7071\approx63.4\,\text{m}$$

也可以先求 $a=BC$ 再用 $h=a\sin60^\circ$，结果相同。

> **定义批注：** 这里 $h$ 是三角形 $ABC$ 从 $C$ 到 $AB$ 的高。不要把它当成边 $a$ 或 $b$——基线 $AB$ 才是已知边，河宽是需要作垂线才出现的高。

## 例 2：用两次仰角测塔高

站在离塔较远的点 $P$ 测得塔顶仰角 $\alpha$，沿塔的方向前进 $d$ 到点 $Q$，测得仰角 $\beta$（$\beta>\alpha$）。塔底与 $P,Q$ 在同一水平线上。

设 $Q$ 到塔底的距离为 $x$，塔高为 $h$，则

$$h=x\tan\beta=(x+d)\tan\alpha$$

消去 $x$：

$$x(\tan\beta-\tan\alpha)=d\tan\alpha$$

$$x=\frac{d\tan\alpha}{\tan\beta-\tan\alpha},\qquad \boxed{h=\frac{d\tan\alpha\tan\beta}{\tan\beta-\tan\alpha}}$$

取 $d=50\,\text{m}$、$\alpha=30^\circ$、$\beta=45^\circ$：

$$h=\frac{50\times0.5774\times1}{1-0.5774}\approx68.3\,\text{m}$$

> **定义批注：** 仰角是视线与**水平线**的夹角，向上看为正；俯角是向下看时的对应概念，数值等于从目标回看时的仰角。常见错误是把它当成视线与竖直线的夹角。若 $\alpha=\beta$，说明两次观测点其实在同一位置或塔在无穷远，公式分母为零——物理上无解。

## 例 3：航海方位角

**方位角**从正北方向起，顺时针量到目标方向，范围 $0^\circ\sim360^\circ$。它和数学里"从 $x$ 轴正方向起逆时针"的角度约定不同，换算时要小心。

一艘船在 $O$ 点观测到灯塔 $A$ 的方位角是 $060^\circ$、距离 $10\,\text{km}$；灯塔 $B$ 的方位角是 $120^\circ$、距离 $8\,\text{km}$。求两灯塔间距。

两条视线的夹角是 $120^\circ-60^\circ=60^\circ$，已知两边及夹角，用余弦定理：

$$AB^2=10^2+8^2-2\cdot10\cdot8\cos60^\circ=164-80=84$$

$$AB=\sqrt{84}\approx9.17\,\text{km}$$

这里若误把方位角当成数学角度直接相减再套公式，角度差本身碰巧还是 $60^\circ$，但几何图形完全不同；换成其他角度组合就会出错。稳妥做法是先画北向箭头，再按其定义画出每条视线。

## 检验：算完不等于做完

- **内角和**：三个角加起来必须是 $180^\circ$。
- **大边对大角**：最大边对最大角，最小边对最小角；不满足说明选错了解。
- **量级**：河宽不该比基线大一个数量级，塔高不该是小数米。
- **SSA 二义性**：若已知的是两边及其中一边的对角，回到上一篇的 $h=b\sin A$ 判据，确认该有几组解。
- **有效数字**：角度测量精度决定结果精度，不要保留七位小数制造虚假的精确。

## 常见误区

- 把仰角、俯角当成与竖直线的夹角。
- 方位角从正东或 $x$ 轴起算。
- 把基线当成三角形的斜边，导致边角配对错位。
- SSA 情形只算出一个角就收工，漏掉第二组解。
- 忽略单位混用（米与千米、度与弧度）。

## 向前连接

解三角形靠的是"已知正弦值反求角度"，而 $\arcsin$ 为什么有两个候选值，要等**反三角函数**给出严格答案。另一种思路是彻底放弃角度，把方位和距离写成向量，用点积直接算——那是向量与坐标的路子。若还要在约束下求最优观测点，则会进入导数与优化。
