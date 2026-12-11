---
title: 三角形全等与证明
description: 理解全等表示形状和大小都相同，按对应顺序书写顶点，并用全等判定和清晰的理由完成几何证明。
stages: [初中, 高中]
branches: [几何, 逻辑与证明]
level: 基础
studyTime: 2–3 小时
prerequisites: [角与平面图形, 方程与不等式, 周长与面积]
next: [相似三角形, 勾股定理, 圆的性质]
previousArticle: geometry/perimeter-and-area
nextArticle: geometry/similar-triangles
order: 22
status: ready
references:
  - title: 教育部《义务教育数学课程标准（2022年版）》
    url: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
    note: 三角形全等的概念、对应边角，以及 SSS、SAS、ASA 等全等判定。
  - title: Common Core State Standards, Grade 8 Geometry
    url: https://www.thecorestandards.org/Math/Content/8/G/
    note: 用平移、旋转、轴对称等刚性变换理解全等与三角形判定。
  - title: OpenStax, Contemporary Mathematics, 10.3 Triangles
    url: https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles
    note: 三角形全等定义与 SSS、SAS、ASA、AAS 判定。
recommendedReading:
  - title: Common Core State Standards, High School Geometry, Congruence
    url: https://www.thecorestandards.org/Math/Content/HSG/CO/
    note: 从刚性变换出发建立全等定义并发展形式证明。
  - title: OpenStax, Prealgebra 2e, 9.3 Angles, Triangles, and the Pythagorean Theorem
    url: https://openstax.org/books/prealgebra-2e/pages/9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem
    note: 复习角性质、三角形内角和与勾股定理。
---

:::definition[全等与全等判定]

若一个图形经平移、旋转或轴对称等**刚性变换**后与另一个图形完全重合，则二者**全等**，记作 $\cong$；刚性变换保持长度与角度不变。写 $\triangle ABC\cong\triangle DEF$ 时，顶点顺序就是对应顺序。判定两三角形全等只需部分条件：SSS、SAS、ASA、AAS，以及直角三角形的 HL。

**术语**：全等（congruence）、刚性变换（rigid motion / isometry）、对应（correspondence）、判定（criterion）、公理（axiom）、命题（proposition）。

:::

## “看起来一样”还不是证明

两张剪下来的纸三角形可以移动、旋转或翻面后完全重合。若它们重合，所有对应边长相等、对应角度相等，我们称它们全等。草图可以帮助发现可能的关系，但图形画得像不能代替条件和推理。

**定义：** 若一个平面图形经过平移、旋转或轴对称等刚性变换后与另一个图形重合，则两图形全等。刚性变换保持长度和角度不变；它可以改变图形的位置或朝向，但不改变大小和形状。

![两个全等三角形经过旋转或翻转后能重合，对应边和对应角使用相同标记。](/images/geometry/congruent-triangles.svg)

## 对应顺序不能随意写

写 $\triangle ABC\cong\triangle DEF$，顺序表示 $A\leftrightarrow D$、$B\leftrightarrow E$、$C\leftrightarrow F$。因此

$$
AB=DE,\quad BC=EF,\quad AC=DF,
$$

且 $\angle A=\angle D$、$\angle B=\angle E$、$\angle C=\angle F$。若把顶点次序写错，即使三角形本身确实全等，也会导出错误的“对应边”。可以先把图形叠合或按已知等边、等角标记建立对应关系，再写全等符号。

## 哪些条件足以判定三角形全等？

- **SSS：** 三组对应边分别相等。
- **SAS：** 两组对应边及它们的夹角分别相等。必须是两边的夹角。
- **ASA：** 两组对应角及它们的夹边分别相等。
- **AAS：** 两组对应角及其中一组等角的对边分别相等。因为第三个角由内角和确定，它也足够。
- **直角三角形 HL：** 斜边和一条直角边分别相等。它是直角三角形特有的判定。

两个角相等（AAA）只能判定相似，大小可能不同；两边及一个非夹角相等（SSA）也不能保证全等，可能出现两个不同三角形。判定时应检查给定信息是否符合一条完整判据，而不是数一数“有三个条件”。

## 证明要把“已知”和“理由”连起来

一个几何证明通常依次完成：

1. 列出已知条件和要证明的结论；
2. 标出图中由定义或已知直接得到的等边、等角；
3. 找到一对三角形及其对应关系；
4. 说明满足哪条全等判定；
5. 使用全等三角形的对应边角相等，推出所需结论。

“这两角看起来相同”不是理由；“它们是全等三角形的对应角”才说明了结论从何而来。

## 例题：等腰三角形的底角相等

在 $\triangle ABC$ 中，已知 $AB=AC$。作顶角 $\angle A$ 的角平分线 $AD$，证明 $\angle B=\angle C$。

比较 $\triangle ABD$ 和 $\triangle ACD$：$AB=AC$（已知），$AD=AD$（公共边），$\angle BAD=\angle DAC$（角平分线定义）。两边及夹角分别相等，所以两三角形由 SAS 全等。于是对应角 $\angle ABD=\angle ACD$，也就是 $\angle B=\angle C$。

这个证明的关键不在于图上“看出”底角相等，而是先构造一条线段，把要证明的角放进两个可比较的三角形。

:::warning[SAS 里的角必须是「夹角」]

两边及其**夹角**对应相等才能用 SAS。若给的是两边和其中一边的对角（SSA），条件看似也是三个，却可能画出两个不同的三角形，不能判定全等。写判定前先确认已知角是不是那两条已知边夹出来的角，别只数「够三个条件了」。

:::

:::tip[凭什么三条就够，不用把六个量都比一遍？]{fold}

两个三角形各有 3 条边、3 个角，一共 6 个量。要确认全等，最笨的办法是 6 个全比一遍。但 SSS 说只需 3 条边——因为三条边一旦定下，形状就被「锁死」了：先画一条边，再以两端为圆心、另两边为半径画弧，交点最多两个且互为镜像。

判定定理的价值正在于**用最少的条件推出全部结论**。反过来，SSA 之所以不行，是那两条弧可能与射线交出两个不同的三角形；AAA 只固定了形状、没固定大小，于是只能判相似。数学里「够用」不是凭感觉，是要能证明「由这些条件必然推出其余的也相同」。

**想一想**：HL 只给了斜边和一条直角边，凭什么对直角三角形就够了？它悄悄用上了哪一条已经学过的定理？

:::

## 练习

1. 两个三角形的三组对应边相等，能否判定全等？
2. 两三角形有两组对应角相等，且一组对应边相等。可以用什么判定？
3. 两三角形三角分别相等，能否判定全等？请给出说明。
4. 已知 $\triangle PQR\cong\triangle XYZ$。写出与 $PR$ 对应的边，以及与 $\angle Q$ 对应的角。

<details><summary>展开参考解答</summary>

1. 可以，使用 SSS 判定。
2. 可以使用 AAS；若已知边恰好是两个已知角的夹边，则也可使用 ASA。
3. 不能。AAA 只能保证形状相同、大小成比例，例如边长为 3、4、5 与 6、8、10 的两个三角形三角分别相等，但不全等。
4. $PR$ 对应 $XZ$；$\angle Q$ 对应 $\angle Y$。对应关系由顶点顺序 $P\leftrightarrow X$、$Q\leftrightarrow Y$、$R\leftrightarrow Z$ 确定。

</details>

### 延伸阅读

若允许大小不同，但要求角保持相等、对应边保持同一比例，就进入[相似三角形](/knowledge/geometry/similar-triangles/)；若要求两图形能完全重合，则继续使用[全等判定](/knowledge/geometry/congruence-and-proof/)证明。
