---
title: 地球坐标系：从经纬高到 ECEF、ECI 与当地水平系
description: 从"经纬高是不是球坐标"出发，讲清正球、参考椭球与大地水准面三种模型，大地纬度与地心纬度的区别，完整推导 WGS84 椭球正反算、ECEF 与 ECI 的旋转关系、ECEF 到 ENU/NED 的变换，并给出可复算的数值算例，接到惯导姿态编排。
stages: [本科]
branches: [应用数学, 几何]
level: 进阶
studyTime: 6–8 小时
prerequisites: [极坐标与参数方程, 柱坐标与球坐标, 向量分析, 矩阵与线性方程组]
next: [地图投影, 位势理论, 球谐函数]
previousArticle: analysis/cylindrical-and-spherical
order: 57
status: ready
references:
  - title: "ESA Navipedia — Coordinate Systems"
    url: https://gssc.esa.int/navipedia/index.php/Coordinate_Systems
    note: GNSS 中 ECI、ECEF 与当地坐标系的定义与变换，权威的卫星导航资料。
  - title: "Paul's Online Math Notes, Calculus II — Cylindrical Coordinates"
    url: https://tutorial.math.lamar.edu/classes/calcii/cylindricalcoords.aspx
    note: 柱坐标与球面坐标互化，用于对照本文"把球换成椭球"那一步。
  - title: "Wolfram MathWorld — Spherical Coordinates"
    url: https://mathworld.wolfram.com/SphericalCoordinates.html
    note: 球坐标的约定与坐标曲面，用于和大地坐标作对比。
  - title: "ESA Navipedia — Main Page"
    url: https://gssc.esa.int/navipedia/index.php/Main_Page
    note: 卫星导航参考系资料的入口，便于继续查 GMST、极移与章动。
recommendedReading:
  - title: "ESA Navipedia — Time References"
    url: https://gssc.esa.int/navipedia/index.php/Time_References
    note: GMST 与时间系统的权威说明，对应本文 ECEF → ECI 的旋转角。
  - title: "Wolfram MathWorld — Ellipsoid"
    url: https://mathworld.wolfram.com/Ellipsoid.html
    note: 旋转椭球的几何性质，帮助理解长半轴、扁率与偏心率的关系。
---

<!-- 页面底部"参考资料"和"推荐阅读"来自上方 frontmatter 的 references / recommendedReading。 -->
<!-- 注意：references/recommendedReading 的 URL 必须是 http/https，站内链接只写在正文。 -->

## 引子：那句"经纬高是不是球坐标"

上一篇结尾留了个悬念：球坐标把地球当成一个球，用 $(r,\theta,\varphi)$ 就能定位。但真实地球不是球——赤道半径比极半径大约 $21\ \mathrm{km}$。

那么导航里天天用的"经度、纬度、高度"到底是不是球坐标？

**结论：不是。它是大地坐标（geodetic coordinates），建立在参考椭球上。** 球坐标只是它的一个近似模型，而这个近似在惯导里会直接吃掉精度。

:::abstract[本篇要解决的问题]

1. **地球形状的三个模型**：正球（教学）、参考椭球（测量与 GNSS 基准）、大地水准面（重力基准）。
2. **两个不能混的纬度**：大地纬度 $B$（法线定义）与地心纬度 $\varphi_c$（向径定义），它们差多少、为什么差。
3. **完整正反算**：$B,L,H\to X,Y,Z$ 的直接公式与 $X,Y,Z\to B,L,H$ 的 Bowring 迭代。
4. **ECEF 与 ECI 的关系**：原点相同，差一个随地球自转的旋转。
5. **当地水平系**：ECEF 怎样变成 ENU 或 NED，为什么团队约定不能混。

:::

:::tip[折叠速览]{fold}

1. **这篇解决什么问题**　把"球坐标"升级成能用于真实地球的椭球坐标，并搭好通向惯导的坐标框架。
2. **核心定义**　大地坐标 $(B,L,H)$：$B$ 大地纬度、$L$ 大地经度、$H$ 沿法线的椭球高。
3. **关键公式**　$N=\frac{a}{\sqrt{1-e^2\sin^2B}}$；$X=(N+H)\cos B\cos L$，$Z=[N(1-e^2)+H]\sin B$。
4. **一条小例子**　$B=40^\circ,L=116^\circ,H=100\ \mathrm m$ 正算得 $X=-2144855.42,\ Y=4397605.31,\ Z=4078049.85\ \mathrm m$。
5. **常见误区**　把纬度当极角、把 $H$ 当 $\vert\boldsymbol r\vert-R$、ECEF/ECI 混用、ENU/NED 混淆。
6. **后续连接**　姿态矩阵、卡尔曼滤波、组合导航。

:::

## 地球形状：三个模型，三种"高"

### 从正球到椭球

1. **正球模型**：半径 $R$ 的球。位置用 $(r,\theta,\varphi)$，"高"就是 $\vert\boldsymbol r\vert-R$。教学方便，但真实地球赤道比两极鼓出约 $21\ \mathrm{km}$。
2. **参考椭球**：一个绕短轴旋转的椭圆回转体，是测量与 GNSS 的数学基准。WGS84 是 GPS 采用的椭球：长半轴 $a=6378137\ \mathrm m$，扁率 $f=\frac1{298.257223563}$。
3. **大地水准面**：与平均海水面重合的重力等势面，是"海拔"的物理基准。它不规则，没有简单解析式。

三个模型对应三种"高"：

| 模型 | 基准面 | "高"的定义 |
| --- | --- | --- |
| 正球 | 球面 | $\vert\boldsymbol r\vert-R$ |
| 参考椭球 | 椭球面 | $H$：沿**法线**到椭球面的距离（大地高 / 椭球高） |
| 大地水准面 | 重力等势面 | $H^\gamma$：沿铅垂线的正高 |

海拔（水准高）与 GPS 给出的大地高不是同一个数，差值是**大地水准面差距**——这是大地测量里专门处理的量。

<figure><img src="/images/applied-math/earth-shapes.svg" alt="地球三种形状模型对比：正球、旋转椭球与不规则大地水准面，标注赤道半径与极半径差约 21 公里。" /><figcaption>三个模型各有用途：正球用于教学估算，参考椭球用于坐标计算，大地水准面用于海拔定义。它们对应的"高"互不相同。</figcaption></figure>

### WGS84 的参数族

:::info[这里的 $e$ 就是圆锥曲线的离心率]

本站《圆锥曲线》篇主讲过 $e=\frac ca$（半焦距 / 半长轴），用来把椭圆、抛物线、双曲线分成三类。参考椭球用的**是同一个 $e$**：椭球的**子午截面是一条椭圆**，长半轴 $a$、短半轴 $b$，其离心率满足

$$
e^2=1-\frac{b^2}{a^2}=f(2-f).
$$

正球是 $e=0$ 的退化情形（$a=b$）。所以"从球到椭球"不是换了套新概念，而是把圆锥曲线篇的椭圆绕短轴转了一圈——下文所有公式里的 $e$ 都与那篇同源。完整的椭圆几何见[圆锥曲线](/knowledge/geometry/conic-sections/)。

:::

椭球由两个参数确定，其余都可推出：

1. **长半轴** $a=6378137\ \mathrm m$（赤道半径）；
2. **扁率** $f=\frac{a-b}{a}=\frac1{298.257223563}$，由此短半轴 $b=a(1-f)=6356752.314\ \mathrm m$；
3. **第一偏心率平方** $e^2=f(2-f)=0.006694379990$；
4. **第二偏心率平方** $e'^2=\frac{e^2}{1-e^2}=0.006739496742$。

两个常用的曲率半径：

$$
N=\frac{a}{\sqrt{1-e^2\sin^2B}}\quad\text{（卯酉圈，东西方向）},
\qquad
M=\frac{a(1-e^2)}{(1-e^2\sin^2B)^{3/2}}\quad\text{（子午圈，南北方向）}.
$$

它们描述椭球面"局部有多弯"，是正反算的核心。在赤道 $B=0$ 处 $N=a$，在两极 $B=90^\circ$ 处 $N=\frac{a}{\sqrt{1-e^2}}$。

## 两种纬度：法线 vs 向径

这是本篇最关键的概念，也是最容易吃精度亏的地方。

1. **大地纬度** $B$（geodetic latitude）：椭球**法线**与赤道面的夹角。经纬高里的"纬"指它。
2. **地心纬度** $\varphi_c$（geocentric latitude）：**向径**（原点到点的连线）与赤道面的夹角。它才和球坐标的极角直接互补。
3. **天文纬度** $\Phi$（astronomic latitude）：**铅垂线**（重力方向）与赤道面的夹角，随局部质量分布变化。

三者不是一回事。以大地纬度与地心纬度为例，因为椭球表面除赤道和两极外**法线不通过地心**，两者满足精确关系

$$
\tan\varphi_c=(1-e^2)\tan B.
$$

数值量级（已用 Python 核对）：$B=40^\circ$ 时 $\varphi_c\approx39.8106^\circ$，相差约 $11.4'$；最大差出现在 $B\approx45^\circ$，约 $0.192^\circ\approx11.5'$。

<figure><img src="/images/applied-math/geodetic-vs-geocentric.svg" alt="参考椭球截面上一点 P 的大地纬度与地心纬度对比：法线不过地心，大地高沿法线量取。" /><figcaption>同一点 $P$：$B$ 由法线定义，$\varphi_c$ 由向径定义，法线不穿过地心所以两者不等。$H$ 沿法线量，不是地心距减半径。</figcaption></figure>

:::warning[大地高也不是 $\vert\boldsymbol r\vert-R$]

$H$ 是沿法线量到椭球面的距离。在 $B=40^\circ,\ H=100\ \mathrm m$ 那一点，地心距 $\vert\boldsymbol r\vert\approx6369444.86\ \mathrm m$，比 $a+H=6378237\ \mathrm m$ 小约 $8.8\ \mathrm{km}$。把 $H$ 当成 $\vert\boldsymbol r\vert-R$ 会引入公里级错误。

:::

[^astro]: 天文纬度由铅垂线定义，大地纬度由椭球法线定义，两者的差叫**垂线偏差**，大地测量里专门研究。本文只点出存在，不展开。

## 正算：经纬高 → ECEF

ECEF（Earth-Centered, Earth-Fixed，地心地固坐标系）原点在地心，$Z$ 轴指北极，$X$ 轴指本初子午线与赤道交点，随地球一起自转。

给定大地坐标 $(B,L,H)$，先算卯酉圈曲率半径 $N$，再直接写出直角坐标：

$$
N=\frac{a}{\sqrt{1-e^2\sin^2 B}},
$$

$$
X=(N+H)\cos B\cos L,
$$

$$
Y=(N+H)\cos B\sin L,
$$

$$
Z=[N(1-e^2)+H]\sin B.
$$

**逐项解释**：

1. $N+H$ 是该点到 $Z$ 轴的**距离**在椭球法线方向的分量基准，乘 $\cos B$ 投影到赤道面；
2. 再乘 $\cos L$ 与 $\sin L$ 分到 $X,Y$ 轴；
3. $Z$ 分量要乘 $1-e^2$，因为椭球被压扁了——这正是"球换成椭球"带来的那个修正因子。若令 $e=0$，$N=a$ 且 $Z=(a+H)\sin B$，就退化成球坐标公式。

<figure><img src="/images/applied-math/geodetic-forward-inverse.svg" alt="大地坐标与 ECEF 正反算流程图：正算直接代公式，反算用 Bowring 迭代。" /><figcaption>正算一步到位，反算要迭代。两条路径互为逆运算，数值算例里会来回验算一次。</figcaption></figure>

## 反算：ECEF → 经纬高

给定 $X,Y,Z$ 求 $B,L,H$，没有这么干净的显式公式，通常用 **Bowring 迭代法**：

1. 先算到 $Z$ 轴的距离与辅助角：

$$
p=\sqrt{X^2+Y^2},\qquad \theta=\arctan\frac{Za}{pb}.
$$

2. 用辅助角给出大地纬度的初值：

$$
B=\arctan\frac{Z+e'^2 b\sin^3\theta}{p-e^2a\cos^3\theta}.
$$

3. 迭代修正（通常两三步就收敛）：

$$
N=\frac{a}{\sqrt{1-e^2\sin^2 B}},\qquad
H=\frac{p}{\cos B}-N,\qquad
B\leftarrow\arctan\frac{Z+Ne^2\sin B}{p}.
$$

4. 经度直接给出：

$$
L=\arctan2(Y,X).
$$

:::info[极区退化怎么处理]

在极点附近 $p\to0$，$\frac{p}{\cos B}$ 与 $\arctan\frac{Za}{pb}$ 都会出问题。实际做法是设收敛判据（如 $\vert\Delta B\vert<10^{-12}$ 弧度），并对 $p$ 极小时切换到专门的极区公式。工程实现一般直接用成熟库（如 GeographicLib），不自己硬写极区分支。

:::

## 数值算例：一次正算 + 一次反算

取 $B=40^\circ,\ L=116^\circ,\ H=100\ \mathrm m$（大致在北京附近）。

**正算**（Python 核对结果）：

$$
N=6386976.17\ \mathrm m,\qquad M=6361815.83\ \mathrm m,
$$

$$
X=-2144855.42\ \mathrm m,\qquad
Y=4397605.31\ \mathrm m,\qquad
Z=4078049.85\ \mathrm m.
$$

**反算**：把上面三个直角坐标代回 Bowring 迭代，第 0 次迭代就得到 $B=40.000000^\circ,\ H=100.00\ \mathrm m$，$L=116.000000^\circ$——初值已经精确到机器精度，后续迭代几乎不动。这说明 Bowring 初值的质量非常高。

**两个对照量**：

1. **球近似误差**：若误用正球公式（把地球当成 $R=a$ 的球，$\vert\boldsymbol r\vert=R+H$），算出的位置是
   $X\approx-2141887,\ Y\approx4391519,\ Z\approx4099852$，与正确值相差约 **$22.8\ \mathrm{km}$**。这个量级足以说明"不能把地球当球"。
2. **纬度差**：同一点的地心纬度 $\varphi_c\approx39.8106^\circ$，与大地纬度差约 $11.4'$。

这两个数字放一起，就把"球坐标不够用"讲透了。

## ECEF 与 ECI：差一个地球自转

ECEF 与 ECI（Earth-Centered Inertial，地心惯性系）原点都在地心，$Z$ 轴都近似指北极，**区别是 ECI 不随地球转**。

| 坐标系 | $Z$ 轴 | $X$ 轴 | 随地球转吗 |
| --- | --- | --- | --- |
| ECEF | 指向北极 | 本初子午线与赤道交点 | 转 |
| ECI | 指向平天极（J2000） | 指向平春分点 | 不转 |

两者之间差一个绕 $Z$ 轴的旋转，转角由**观测时刻**决定：

$$
\boldsymbol r_{\mathrm{ECI}}=R_z(\mathrm{GMST})\;\boldsymbol r_{\mathrm{ECEF}},
$$

其中 GMST 是**格林尼治平恒星时**，随 UTC 时间变化；$R_z(\alpha)$ 是绕 $Z$ 轴的旋转矩阵：

$$
R_z(\alpha)=
\begin{bmatrix}
\cos\alpha & -\sin\alpha & 0\\
\sin\alpha & \cos\alpha & 0\\
0 & 0 & 1
\end{bmatrix}.
$$

严格地说，从 ECEF 到真正的惯性系还要考虑**极移**（地球自转轴在地表的小幅漂移）、**章动**与**岁差**（春分点的缓慢移动）。入门阶段先把它们当作更精细的修正忽略，用 $R_z(\mathrm{GMST})$ 已足够建立概念。

:::info[为什么惯导需要 ECI]

惯导测的是相对惯性空间的角速度与加速度，力学编排天然在惯性系里最干净；而 GNSS 给出的位置在 ECEF。两者要放在一起用，就必须明确它们在哪个系里、差哪个旋转——这正是"ECEF/ECI 不能混用"的原因。

:::

<figure><img src="/images/applied-math/earth-frames.svg" alt="ECEF、ECI、ENU 与 NED 四种坐标系关系图：ECEF 与 ECI 差一个自转旋转，ECEF 加当地位置差变换为 ENU 或 NED。" /><figcaption>四种坐标系的关系：经纬高经椭球正反算得 ECEF；ECEF 经自转旋转得 ECI；ECEF 加当地位置差与旋转矩阵得 ENU / NED。</figcaption></figure>

## ECEF → ENU / NED：建立当地水平系

导航里更关心"东、北、天"或"北、东、地"这样的**当地水平坐标系**。做法分两步：

1. 选一个参考点 $(B_0,L_0,H_0)$，把它和待测点都化到 ECEF，求差：

$$
\Delta X=X-X_0,\quad \Delta Y=Y-Y_0,\quad \Delta Z=Z-Z_0.
$$

2. 左乘一个由参考点经纬度决定的旋转矩阵，得到 ENU（East-North-Up）：

$$
\begin{bmatrix}E\\N\\U\end{bmatrix}=
\begin{bmatrix}
-\sin L_0 & \cos L_0 & 0\\
-\sin B_0\cos L_0 & -\sin B_0\sin L_0 & \cos B_0\\
\cos B_0\cos L_0 & \cos B_0\sin L_0 & \sin B_0
\end{bmatrix}
\begin{bmatrix}\Delta X\\\Delta Y\\\Delta Z\end{bmatrix}.
$$

**NED（North-East-Down）** 与 ENU 的关系是交换前两轴并取反第三轴：

$$
\begin{bmatrix}N\\E\\D\end{bmatrix}=
\begin{bmatrix}0&1&0\\1&0&0\\0&0&-1\end{bmatrix}
\begin{bmatrix}E\\N\\U\end{bmatrix}.
$$

:::warning[ENU 还是 NED，是团队约定]

两套系只差一个固定的轴交换与符号，但混用会产生难以察觉的符号错误。山哥的 AHRS 板项目采用 **NED 导航系 + FRD 载体系**——这类约定必须写进设计文档，代码里也保持统一。本文不展开姿态解算，只把坐标框架搭到这里。

:::

## 与惯导的连接

把这条链完整串起来：

1. **GNSS** 给出经纬高或 ECEF 位置；
2. **椭球正反算** 把经纬高变成 ECEF，或反过来；
3. **自转旋转** 把 ECEF 变成 ECI，供惯性力学编排使用；
4. **当地变换** 把 ECEF 变成 NED，得到局部东/北/地分量；
5. **姿态矩阵** $C_b^n$ 把载体系（如 FRD）的量转到导航系 NED。

本文只负责第 2、3、4 步的坐标变换，第 5 步的姿态表示留给后续篇章。

## 常见误区

1. **把纬度当球坐标极角**：大地纬度 $B$ 由法线定义，与余纬 $90^\circ-\theta$ 不是一回事。
2. **把 $H$ 当 $\vert\boldsymbol r\vert-R$**：$H$ 沿法线量，球近似会带来公里级误差。
3. **混淆大地纬度、地心纬度与天文纬度**：三者定义不同，差的来源不同。
4. **ECEF/ECI 混用**：一个随地球转，一个不转；放一起之前必须明确在哪个系。
5. **ENU/NED 混淆**：轴顺序与符号都不同，混用产生符号错误。
6. **把 WGS84 当水准面**：WGS84 是参考椭球，不是重力等势面；GPS 高不等于海拔。
7. **忽略 GMST 的时间依赖**：ECEF→ECI 的旋转角随时刻变化，不是常数。

## 知识脉络

1. **坐标系的升级链**：直角坐标 → 极坐标（2D）→ 柱/球坐标（3D）→ 大地坐标（椭球）→ ECEF/ECI/ENU/NED。
2. **"球 → 椭球"那一步**：改的不只是一个参数，而是纬度定义、高度定义、正反算公式一整套。
3. **法线是关键**：大地纬度、大地高、卯酉圈曲率半径都从法线来；地心纬度从向径来。
4. **旋转矩阵贯穿始终**：$R_z(\mathrm{GMST)}$ 与 ECEF→ENU 矩阵都是正交旋转，本质是同一套线性代数。
5. **工程落点**：惯导的姿态编排、GNSS/INS 组合、地图投影都建立在这套坐标框架上。

## 练习

**题 1**　某点大地纬度 $B=45^\circ$，求其地心纬度 $\varphi_c$，并估算两者最大差出现在哪里。

<details><summary>查看答案</summary>

$\tan\varphi_c=(1-e^2)\tan45^\circ=1-e^2=0.99330562$，故 $\varphi_c=\arctan(0.99330562)\approx44.8076^\circ$，差约 $0.1924^\circ\approx11.5'$。

差 $\vert B-\varphi_c\vert$ 在 $B=45^\circ$ 附近达到最大——这正是本题取 $45^\circ$ 的原因。

</details>

**题 2**　用 WGS84 正算公式计算赤道上一地点 $B=0^\circ,\ L=0^\circ,\ H=0$ 的 ECEF 坐标，并说明结果。

<details><summary>查看答案</summary>

$B=0$ 时 $\sin B=0$，故 $N=a=6378137\ \mathrm m$。

$X=(a+0)\cdot1\cdot1=6378137\ \mathrm m$，$Y=0$，$Z=[a(1-e^2)+0]\cdot0=0$。

即点 $(6378137,0,0)$——正是本初子午线与赤道的交点，也就是 ECEF 的 $X$ 轴与椭球面的交点。

</details>

**题 3**　若把地球误当正球（$R=a$），在 $B=40^\circ,L=116^\circ,H=100\ \mathrm m$ 处，球近似的位置与正确 ECEF 相差多少量级？

<details><summary>查看答案</summary>

正确值（已核对）：$X=-2144855.42,\ Y=4397605.31,\ Z=4078049.85\ \mathrm m$。

球近似：$\vert\boldsymbol r\vert=a+H=6378237\ \mathrm m$，用 $\sin/\cos$ 直接算得
$X\approx-2141887,\ Y\approx4391519,\ Z\approx4099852$。

差向量约 $(2968,-6086,21802)\ \mathrm m$，模长约 $22.8\ \mathrm{km}$——主要是 $Z$ 方向的偏差，因为椭球在两极被压扁。

</details>

**题 4**　某点 ECEF 坐标为 $X=-2144855.42,\ Y=4397605.31,\ Z=4078049.85\ \mathrm m$，用 Bowring 法反算其大地坐标。

<details><summary>查看答案</summary>

$p=\sqrt{X^2+Y^2}\approx4892038.5$，$\theta=\arctan\frac{Za}{pb}$。

代入初值公式即得 $B\approx40.000000^\circ$；再算 $N\approx6386976.17$，$H=\frac{p}{\cos B}-N\approx100.00\ \mathrm m$；$L=\arctan2(Y,X)\approx116.000000^\circ$。

可见反算回到题设的 $(40^\circ,116^\circ,100\ \mathrm m)$。

</details>

**题 5**　说明为什么"GPS 测出的高度"与"地图上的海拔"不是同一个数。

<details><summary>查看答案</summary>

GPS 解算用的是 WGS84 参考椭球，给出的 $H$ 是沿法线到**椭球面**的距离（大地高）；地图海拔以**大地水准面**（近似平均海水面）为基准，是沿铅垂线的正高 $H^\gamma$。

两个基准面不重合，差值叫大地水准面差距 $N$：$H^\gamma\approx H-N$。所以同一点的 GPS 高与海拔通常差几十米，需要大地水准面模型才能换算。

</details>

## 向前连接

本站是**数学向**的知识库，下面这些应用主题不在本站展开，转到姊妹站「航的知识库」：

1. **姿态表示**：姿态矩阵 $C_b^n$、欧拉角、四元数与 DCM 推导，见[惯性导航 · 姿态的四种表示](https://wiki.hanvon.top/%E6%83%AF%E6%80%A7%E5%AF%BC%E8%88%AA/01_%E5%9F%BA%E7%A1%80%E7%AF%87/02_%E5%A7%BF%E6%80%81%E7%9A%84%E5%9B%9B%E7%A7%8D%E8%A1%A8%E7%A4%BA/)与[四元数到 DCM 推导](https://wiki.hanvon.top/%E6%83%AF%E6%80%A7%E5%AF%BC%E8%88%AA/01_%E5%9F%BA%E7%A1%80%E7%AF%87/02b_%E5%9B%9B%E5%85%83%E6%95%B0%E5%88%B0DCM%E6%8E%A8%E5%AF%BC/)。本文搭好 NED 与载体系（FRD）的坐标框架，姿态解算接在那里。
2. **卡尔曼滤波与组合导航**：GNSS/INS 组合时量测在 ECEF、状态在导航系，本文变换是写量测方程的前提。应用见[卡尔曼滤波基础](https://wiki.hanvon.top/%E6%83%AF%E6%80%A7%E5%AF%BC%E8%88%AA/03_%E7%BB%84%E5%90%88%E5%AF%BC%E8%88%AA%E7%AF%87/10_%E5%8D%A1%E5%B0%94%E6%9B%BC%E6%BB%A4%E6%B3%A2%E5%9F%BA%E7%A1%80/)与[EKF 与 ESKF](https://wiki.hanvon.top/%E6%83%AF%E6%80%A7%E5%AF%BC%E8%88%AA/03_%E7%BB%84%E5%90%88%E5%AF%BC%E8%88%AA%E7%AF%87/11_EKF%E4%B8%8EESKF/)。
3. **地图投影**：把椭球面上的经纬高投到平面，是大地测量与 GIS 的主题，本站只讲坐标定义本身。
4. **位势理论**：地球重力场以椭球为参考展开，球谐函数是主要工具；本站止于球/椭球的几何与坐标变换。
