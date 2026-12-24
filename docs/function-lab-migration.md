---
title: 函数实验室迁移与 3D 圆锥截面方案
tags:
  - Astro
  - 函数实验室
  - GeoGebra
  - 圆锥曲线
---

# 函数实验室迁移与 3D 圆锥截面方案

> 目标：把 `civil_wiki` 里的「函数实验室」迁到 `civil_math`，再补一个 3D「平面截圆锥」交互，类似 GeoGebra 教材 `https://www.geogebra.org/m/ua7tksvx` 的第一章。

## 一、现状判断

源文件：

```text
D:\WorkSpace\Note\wild-civil\civil_wiki\docs\数学基础\00_数学语言\assets\函数实验室.html
```

- 约 67 KB，单个 HTML；
- CSS、JavaScript 全部内联；
- 没有 `src="https://..."`、没有 `fetch(`、没有外部依赖；
- 核心是两块 canvas：函数图像 `#plot` 与单位圆 `#circle`；
- 自己实现了表达式解析、求导、缩放平移、曲线排序、标记点、预设函数、明暗主题。

**结论：迁移难度低。** 它不是 MkDocs 插件产物，而是独立网页，最适合原样放入 `public/`，不要改写内部逻辑。

## 二、推荐迁移路径

### 1. 放入 public

```text
public/tools/function-lab.html
```

这样 Astro 构建后地址为：

```text
https://math.hanvon.top/tools/function-lab.html
```

`public/` 下的文件原样复制，不会被 Astro 的 Markdown 或组件系统改写，最稳。

### 2. 加一个入口页

新建：

```text
src/pages/tools/index.astro
```

或直接在首页、导航、相关文章中加链接：

```html
<a href="/tools/function-lab.html">打开函数实验室</a>
```

若希望它被站点外壳包裹，可新建 Astro 页面并用 iframe：

```astro
<iframe
  src="/tools/function-lab.html"
  title="函数实验室"
  style="width:100%; height:78vh; border:0"
></iframe>
```

但 iframe 会多一层高度和滚动问题；**更推荐直接链接打开**，交互体验接近原版。

### 3. 同步策略

短期最稳：以 `civil_math/public/tools/function-lab.html` 为准，两边各自维护。

如果后续要长期同步，可写一个小脚本：

```bash
cp "D:/WorkSpace/Note/wild-civil/civil_wiki/docs/数学基础/00_数学语言/assets/函数实验室.html" \
   "D:/WorkSpace/Note/wild-civil/civil_math/public/tools/function-lab.html"
```

不要做成构建时自动复制：源文件在另一个仓库，构建依赖外部路径会破坏可复现性。

## 三、3D 圆锥截面交互方案

GeoGebra 教材 `https://www.geogebra.org/m/ua7tksvx` 的结构：

- 平面截圆锥面：material `nnzgb3qr`
- 椭圆的定义：`nrz77vd6`
- 双曲线定义：`rvmqtczj`
- 抛物线定义：`dtagz7wr`

### 方案 A：直接嵌入 GeoGebra（推荐先做）

正文链接可用：

```text
https://www.geogebra.org/m/nnzgb3qr
```

注意：

- 教材页 `ua7tksvx` 是目录，不是单个 applet；
- 官方 iframe 形式 `https://www.geogebra.org/material/iframe/id/nnzgb3qr/...` 在本机网络测试返回 410，**不要把它写死**；
- 最稳做法是在浏览器打开 `https://www.geogebra.org/m/nnzgb3qr`，用 GeoGebra 页面上的 Share → Embed 生成当前可用 iframe 代码。

适合：快速上线、交互质量高、开发量最低。

缺点：依赖外网、无法完全定制皮肤、离线不可用。

### 方案 B：本地 Three.js 实现（后期）

做一个 `public/tools/conic-3d.html`：

- Three.js 画双圆锥；
- 一个可拖拽/可旋转的切面；
- 滑块控制切面与轴夹角 β；
- 实时画出截口曲线；
- 侧栏显示 e=cosβ/cosα 与分类结果。

优点：完全本地、风格可控、可与本站浅色主题统一。

缺点：开发量大；要处理三维交线的数值计算、遮挡、曲面材质、移动端交互。

### 方案 C：混合方案（最务实）

先用 GeoGebra 提供成熟 3D 交互；本站自己做一个轻量 2D 控制面板：

- 滑块调 β；
- 文本显示 e 与分类；
- 「打开 3D 演示」按钮跳到 GeoGebra material。

这样既不用立刻写 Three.js，也能和文章的知识脉络对齐。

## 四、和圆锥曲线文章的关系

文章里已有三张核心图：

1. `conic-sections-overview.svg`：2×2 中文分格图，讲角度关系；
2. `conic-sections-cut-comparison.jpg`：用户提供的整体图 + 分格图对照；
3. `conic-sections-reading-uk.png`：University of Reading 原图，核对四类截面来自同一锥面。

3D 工具页不应替代这三张图，而是让它们「动起来」：拖动切面时，读者能看到闭合截面如何变成抛物线，再变成双曲线。

## 五、建议顺序

1. 原样迁移函数实验室，先让 2D 工具可用；
2. 在圆锥曲线文章「向前连接」加工具入口；
3. 用 GeoGebra material `nnzgb3qr` 做 3D 入口；
4. 等确认需求稳定后，再考虑本地 Three.js 版本。

这一步目前只做方案记录，未改站点页面。

---

## 八、2026-12-02 更新：2D/3D 统一函数实验室已实现

本轮没有把 GeoGebra 当成“函数实验室”的唯一方案，而是分层处理：

1. **圆锥曲线篇**
   已嵌入 GeoGebra material `nnzgb3qr`，并加入参考链接。它专门解决「平面截圆锥」教学演示。

2. **本站通用 3D 版**
   已新建：

   ```text
   src/pages/tools/function-lab.astro
   ```

   构建后入口：

   ```text
   /tools/function-lab/
   ```

   旧路径 `/tools/function-lab-3d/` 已做 301 重定向。

   页面现在有两种模式：

   - 2D 多函数：同时绘制最多 4 条 $y=f(x)$，支持颜色、显隐、预设组合、拖动平移、滚轮缩放；
   - 3D 曲面：输入 $z=f(x,y)$，支持参数 $a$、范围、采样密度、线框、坐标轴、自动旋转与更多预设。

   当前能力：

   - 输入 $z=f(x,y)$；
   - 参数滑块 $a$；
   - 自定义 x/y 范围；
   - 采样密度控制；
   - Three.js 曲面网格与颜色映射；
   - 鼠标旋转、滚轮缩放、右键平移；
   - 网格线、坐标轴、自动旋转开关；
   - 预设曲面：波纹、马鞍、抛物面、正弦波、高斯钟；
   - 表达式错误提示；
   - 暗色模式适配；
   - 全屏与重置视角。

   该页是通用 3D 函数实验室，不绑定圆锥曲线。它和 GeoGebra 的分工是：

   ```text
   GeoGebra = 现成、精密的专题演示
   Three.js = 本站自有、可扩展的通用工具
   ```

3. **首页入口**
   首页按钮已加「打开 3D 函数实验室」。

## 九、为什么不用 SolidCraft 或 Blender

### SolidCraft

SolidCraft 是 Rust 写的参数化 CAD：

- 草图约束；
- B-rep 实体建模；
- 尺寸驱动时间线；
- 桌面 / WebAssembly / MCP；
- 目标是机械零件、装配与 CAD 工作流。

它的“3D 效果”主要是 CAD 建模与参数化约束，不是数学函数曲面绘图。
用来画 $z=f(x,y)$、实时调参数、做 Web 交互，明显绕远。

### Blender

Blender 适合：

- 离线高质量渲染；
- 复杂材质和灯光；
- 3D 动画；
- 静态图片与视频。

但它不是网页实时数学可视化工具。
把 Blender 引入本站，会变成「导出图片/视频再嵌入」，失去交互性。

### 当前选择

| 工具 | 是否适合本站 3D 函数实验室 |
| --- | --- |
| GeoGebra material | 适合专题演示，不适合通用工具 |
| Three.js | **适合，当前选择** |
| SolidCraft | 不适合，CAD 方向不同 |
| Blender | 适合离线美术，不适合网页交互 |
| WebGPU 原生 | 后期可探索，复杂度高 |

结论：当前用 Three.js 是对的。GeoGebra 保留为圆锥曲线专题演示；本站自己的 3D 能力继续在 Three.js 上长。

---

## 十、2026-12-02 追加：本地圆锥截面互动版

新增页面：

```text
src/pages/tools/conic-sections-3d.astro
```

构建后路径：

```text
/tools/conic-sections-3d/
```

这一版不是函数实验室的普通曲面，而是专门的圆锥截面几何工具：

- 绘制双圆锥；
- 绘制可移动、可旋转的截平面；
- 解析计算平面与双圆锥的交线；
- 实时判断圆、椭圆、抛物线、双曲线；
- 显示离心率估计；
- 参数：半顶角 α、截面角 β、平面位置 d、绕轴旋转 φ；
- 情境预设：圆、椭圆、抛物线、双曲线、斜切椭圆；
- 可切换圆锥、截平面、截线、坐标轴和自动旋转；
- 支持暗色模式、重置视角与全屏。

它的入口已经加入：

- 圆锥曲线正文的 GeoGebra 演示段；
- 首页按钮「圆锥截面 3D」。

GeoGebra 与本地版的分工：

```text
GeoGebra = 外部现成教学 material，数学对象直观
本地 Three.js = 站点自有工具，可改参数、配色、公式说明与后续功能
```

下一步如果继续做，优先考虑：

1. Dandelin 双球示意；
2. 焦点与准线显示；
3. 截线与标准方程联动；
4. 一键生成静态 SVG 插图；
5. 参数动画录制。

---

## 十一、工具中心：不把不同心智模型硬融合

新增入口：

```text
/tools/
```

工具中心并列展示：

- 函数实验室：2D 多函数 + 3D 一般曲面；
- 圆锥截面 3D 实验室：专题几何构造与交线分类。

不把两者合成一个巨型页面的原因：

1. 函数实验室围绕「输入表达式，观察图像」；
2. 圆锥实验室围绕「调整几何对象与截平面，观察交线类型」；
3. 两者变量、控件、阅读目标都不同，硬融合会增加认知负担；
4. 并列在工具中心，互相跳转，已经足够连贯。

---

## 十二、圆锥实验室角度范围与 KaTeX

圆锥截面 3D 实验室的参数范围：

- 半顶角 $\alpha$：`5° ~ 80°`；
- 截面角 $\beta$：`-90° ~ 90°`，分类使用 $|\beta|$，负号表示上下镜像；
- 绕轴旋转 $\varphi$：`-180° ~ 180°`；
- 平面位置 $d$：`-4.5 ~ 4.5`。

页面里的静态数学标注通过 `src/components/InlineMath.astro` 在服务端用 KaTeX 渲染。
动态读数仍用普通数学符号，避免滑块拖动时反复排版公式。

---

## 十四、P1 可视化补强（2026-12-08）

新增工具页：

```text
/tools/ode-direction-field/
/tools/vector-combination-3d/
/tools/complex-transform/
/tools/distribution-slider/
```

并在圆锥截面 3D 实验室里增加：

- Dandelin 双球；
- 焦点与准线；
- 截平面坐标中的标准方程联动；
- 上锥/下锥分别显示；
- 负角 β、负平面位置 d、φ 对称旋转。

对应文章已加入工具入口：

- 常微分方程与数值方法 → 方向场与积分曲线；
- 向量与线性组合 → 向量线性组合 3D；
- 复数 → 复平面变换动画；
- 随机变量 → 分布参数滑块；
- 圆锥曲线 → 本地互动版（Dandelin / 焦点准线 / 标准方程）。

共享基础设施：

- `src/components/ToolShell.astro`：统一工具页布局、控件样式、暗色模式；
- `src/scripts/math-expression.ts`：共享表达式解析器；
- `src/components/InlineMath.astro`：Astro 页面静态数学标注；
- `src/data/glossary.ts`：术语中英对照；
- `src/components/GlossaryTable.astro`：术语表；
- `npm run check:terms`：写作时术语译名提示。

---

## 十五、P1 / P2 体验增强（2026-12-24）

- **全局快速搜索**：`BaseLayout.astro` 内置命令面板，按 `⌘K` / `Ctrl+K` 或点击导航「搜索」打开，统一检索文章、工具与页面，支持 `↑` `↓` 选择、`Enter` 跳转、`Esc` 关闭。
- **移动端参数抽屉**：`ToolShell.astro` 在 ≤900px 时把控制面板收成底部抽屉，画布左下角「⚙ 参数」打开，点遮罩或按 `Esc` 关闭。
- **导出 PNG**：`ToolShell` 的 `exportable` 属性开启后，页头出现「导出 PNG」按钮，导出当前可见的 2D 画布；分布滑块、方向场、复数实验室已启用。
- **可分享状态**：分布参数滑块（`d` 为分布名，其余为参数与显示开关）与圆锥截面 3D 实验室（`a/b/d/p` 与显示开关）把状态写入 URL，并提供「复制链接」；复数的两个 Tab 原本已支持 URL 状态。
- **内容补全**：本科新增《抽象代数入门：群、环与域》《概率空间与条件概率》《离散数学与图论》，课程表本科段 18/18；`branches.ts` 新增一级分支「离散数学」。

尚未覆盖：`function-lab` 2D/3D 的完整 URL 状态、Three.js 工具按需加载、工具页的术语联动展示。
