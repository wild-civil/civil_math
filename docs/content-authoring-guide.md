---
title: 内容编辑指南：frontmatter、提示块、插图与校验
tags:
  - Astro
  - 内容规范
  - Markdown
  - 写作流程
---

# 内容编辑指南

这份指南说明本站文章怎么写、图片放哪、参考资料和推荐阅读怎么填、提示块怎么用，以及提交前跑什么检查。

## 一、文章文件放哪

文章统一放在：

```text
src/content/knowledge/
```

按分支分目录，例如：

```text
src/content/knowledge/foundations/classification-terms.md
src/content/knowledge/geometry/conic-sections.md
src/content/knowledge/applied-math/ode-and-numerics.md
```

文件名就是文章 ID。文章链接形如：

```text
/knowledge/foundations/classification-terms/
```

## 二、frontmatter 怎么填

文章最上方用 `---` 包住 YAML frontmatter。

```yaml
---
title: 文章标题
description: 一两句话说清这篇文章解决什么问题。
stages: [高中, 本科]
branches: [代数, 数学语言]
level: 进阶
studyTime: 5–7 小时
prerequisites: [函数与映射, 多项式]
next: [常微分方程与数值方法, 线性代数]
previousArticle: algebra/polynomials-and-zeros
nextArticle: applied-math/ode-and-numerics
order: 53
status: ready
references:
  - title: "OpenStax, College Algebra 2e, 1.4 Polynomials"
    url: https://openstax.org/books/college-algebra-2e/pages/1-4-polynomials
    note: 多项式、单项式次数与按降幂排列的定义。
recommendedReading:
  - title: "OpenStax, Precalculus 2e, 10.1 The Ellipse"
    url: https://openstax.org/books/precalculus-2e/pages/10-1-the-ellipse
    note: 从距离和定义推椭圆方程的另一套完整例题。
---
```

字段说明：

| 字段 | 作用 |
| --- | --- |
| `title` | 页面标题 |
| `description` | 页面顶部简介与 SEO 描述 |
| `stages` | 学段：小学 / 初中 / 高中 / 本科 / 硕士 |
| `branches` | 数学分支，用于分类页 |
| `level` | 入门 / 基础 / 进阶 / 专业 |
| `studyTime` | 预计阅读时间 |
| `prerequisites` | 建议先读的主题名 |
| `next` | 后续主题线索，纯文本 |
| `previousArticle` | 上一篇文章 ID |
| `nextArticle` | 下一篇文章 ID |
| `order` | 排序用，越小越靠前 |
| `status` | outline / draft / ready / checked |
| `references` | 页面底部「参考资料」 |
| `recommendedReading` | 页面底部「推荐阅读」 |

### 参考资料与推荐阅读的区别

- `references`：**正文实际用到**的权威出处；
- `recommendedReading`：读者下一步可以读的材料。

页面底部两块分别来自这两个数组，渲染位置在：

```text
src/pages/knowledge/[...slug].astro
```

### 文章 ID 怎么填

`previousArticle` 和 `nextArticle` 填的是文章 ID，不是标题。

例如：

```text
foundations/classification-terms
algebra/polynomials-and-zeros
geometry/conic-sections
```

## 三、标题层级

正文用 Markdown 标题：

```markdown
## 一级章节标题

正文。

### 二级小节标题

正文。
```

页面会：

- 自动给没有编号的 H2/H3 加章节号；
- 自动生成左侧目录；
- H3 会收进对应 H2 的子目录；
- 当前章节会自动展开并高亮。

不要手写 `## 1. xxx` 这样的编号，交给页面脚本处理。

## 四、admonition 提示块

推荐写法是容器指令。

### 普通提示块

```markdown
:::tip[小提示]
这里写正文，可以继续使用 Markdown 与 KaTeX，例如 $y'=F(y/x)$。
:::
```

### 折叠提示块

```markdown
:::tip[提示]{fold}
默认收起，点击标题展开。
:::
```

### 默认展开

```markdown
:::tip[提示]{fold open}
默认展开，但仍可点击折叠。
:::
```

### 可用类型

| 指令 | 默认标题 | 用途 |
| --- | --- | --- |
| `definition` | 定义 | 严格定义 |
| `info` | 信息 | 背景信息 |
| `tip` | 提示 | 解题提示 |
| `success` | 结论 | 阶段性结论 |
| `warning` | 注意 | 易错点 |
| `danger` | 危险 | 严重警告 |
| `question` | 问题 | 提问 |
| `example` | 例 | 例子 |
| `abstract` | 摘要 | 提炼 |
| `quote` | 引文 | 引用 |
| `bug` | 待修正 | 疑点 |

旧写法 `> **提示**` 仍然兼容，但新文章请优先使用 `:::tip[...]`。

## 五、题目与折叠解析

用户偏好是：**题目显示在外，只折叠解析**。

正确写法：

```markdown
**题目**　判断 $y'=y^2$ 是否线性。

<details><summary>查看解析</summary>

$y$ 被平方，所以非线性。

</details>
```

不要写成：

```markdown
<details><summary>题目与答案</summary>

题目：判断 $y'=y^2$ 是否线性。
答案：非线性。

</details>
```

## 六、长文开头折叠速览

长文开头建议放 5–8 条折叠速览，格式：

```markdown
:::tip[折叠速览]{fold}

1. **这篇解决什么问题**　...
2. **核心定义**　...
3. **关键公式**　...
4. **一条小例子**　...
5. **常见误区**　...
6. **后续连接**　...

:::
```

目前用于：

- `foundations/classification-terms.md`
- `geometry/conic-sections.md`
- `applied-math/ode-and-numerics.md`

## 七、插图怎么放

图片放：

```text
public/images/<分支>/
```

例如：

```text
public/images/foundations/classification-terms.svg
public/images/geometry/conic-sections-3d.svg
public/images/probability/random-variable-map.svg
```

正文引用：

```markdown
![图片说明](/images/geometry/conic-sections-3d.svg)

图注写在这里。
```

或用 figure：

```html
<figure><img src="/images/geometry/conic-sections-3d.svg" alt="图片说明" /><figcaption>图注。</figcaption></figure>
```

竖幅长图加：

```html
<figure class="figure-narrow"><img src="/images/geometry/conic-sections-reading-uk.png" alt="说明" width="360" /><figcaption>图注。</figcaption></figure>
```

## 八、SVG 图要求

- 使用浅色背景；
- 文字使用深色；
- 给 `<svg>` 加 `<title>` 和 `<desc>`；
- 形状都要显式 `fill` 或 `stroke`；
- 不要依赖 CSS 类名实现颜色；
- 同一张图里的几何关系要能自洽。

提示块图标是独立 SVG：

```text
public/images/foundations/admonition-toggle.svg
```

## 九、写作流程建议

1. 先写 frontmatter；
2. 写 3–5 句引子；
3. 长文加折叠速览；
4. 先给基础概念和小例子；
5. 再展开定义、推导和算例；
6. 加常见误区；
7. 加知识脉络；
8. 加练习题，题目在外、解析折叠；
9. 加向前连接；
10. 补 references 和 recommendedReading。

## 十、提交前检查

运行：

```bash
npm run check:content
npm run build
```

`check:content` 会检查：

- frontmatter 是否完整；
- ready/checked 文章是否至少有 2 条参考资料、1 条推荐阅读；
- URL 是否是合法 http/https；
- 推荐阅读是否写 note；
- URL 是否重复；
- `previousArticle` / `nextArticle` 是否存在；
- `/images/...` 引用的本地图片是否存在；
- `/knowledge/...` 内部链接目标是否存在；
- 答案折叠 `<summary>` 是否写了公式或超长答案（防泄题）。

如需检查 URL 是否还能访问：

```bash
npm run check:content -- --urls
```

如需只检查某几篇文章：

```bash
npm run check:content -- --only=classification-terms
```

## 十一、不要做的事

- 不要把整道题和答案一起折叠；
- 不要手写章节编号；
- 不要把图片直接放进 `src/`，除非要由 Astro 处理；
- 不要把参考链接只写进正文，frontmatter 也要有；
- 不要使用四个反引号当提示块，那是代码围栏；
- 不要在 SVG 里用外部字体或远程资源。

## 十二、raw HTML 与 admonition 标题中的数学

Markdown 正文里的 `$...$` 会由 `remark-math` + `rehype-katex` 渲染。

以下两处以前不会渲染，现在已支持：

### 1. admonition 标题

```markdown
:::warning[大地高也不是 $\vert\boldsymbol r\vert-R$]
正文。
:::
```

标题里的公式会保留 AST，并由 KaTeX 渲染。不要再写成纯文本。

### 2. raw HTML 图注

```html
<figure><img src="/images/example.svg" alt="说明" /><figcaption>同一点 $P$：$B$ 由法线定义。</figcaption></figure>
```

`<figcaption>` 里的 `$...$` 会在构建时由 `plugins/remark-html-math.mjs` 渲染。

注意：

- 该插件只处理 HTML 标签之间的文本，不动标签属性；
- `<script>`、`<style>`、`<pre>`、`<code>` 中的美元符号不会被处理；
- 动态工具页的读数仍建议用普通符号，不要依赖运行时 KaTeX。

## 十三、重复链接判定与定期检查

`check:content` 只在**同一组内**检查 URL 重复：

- `references` 内部重复会警告；
- `recommendedReading` 内部重复会警告；
- 同一链接同时出现在 `references` 与 `recommendedReading` 不警告，因为它既能支撑正文，也适合作为后续阅读。

在线链接检查：

```bash
npm run check:links -- --urls
```

只检查某篇文章：

```bash
npm run check:links -- --urls --only=classification-terms
```

在线检查会把 401 / 403 / 405 / 429 / 511 视为「站点访问策略拦截，需人工确认」，不按失效链接报错；真正的 404 与其他网络失败仍会报警。

GitHub Actions 已配置：

```text
.github/workflows/check-links.yml
```

触发方式：

- 每周一定时；
- 内容文件、校验脚本、工作流变更时；
- 手动运行。

## 十四、术语中英对照与写作提示

术语统一放在：

```text
src/data/glossary.ts
```

用途：

- 术语篇自动显示完整对照表；
- 概念速查页显示完整对照表；
- 文章页会在术语首次出现处加英文上标，并在文末生成「本篇术语」对照行；
- `npm run check:terms` 会列出文章中触发的标准译名，并提示是否已在正文出现英文。

新增术语时，请填：

```ts
{ zh: '中文术语', en: 'English term', aliases: ['同义写法'], group: '分组', note: '简短说明' }
```

英文有多个常见写法时，用 `/` 分隔，例如 `map / mapping`。
不要在正文里随意改译名；需要新增或调整时，先改 `glossary.ts`。

## 十五、按学段的内容模板分层

「定义帽 → 小案例 → 扩展 → 误区卡 → 好奇折叠」是给入门段设计的脚手架，**不要全站一刀切**。

| 学段 | 建议结构 | 说明 |
| --- | --- | --- |
| 小学 / 初中 | 定义帽 + 小案例 + 扩展 + 误区卡 + 好奇折叠（含「想一想」）+ 配图 | 入门最需要降低抽象门槛、制造探索感；现有文章已接近满配，保持。 |
| 高中 | 定义帽 + 条件/易错卡 + 延伸阅读（可选折叠） | 抽象度上升、长文多，强制「小案例」与「想一想」会稀释主线。 |
| 本科 / 硕士 | 形式化定义与记号约定 + 「条件与反例」小节 + 进一步阅读；不强制配图 | 证明与理论文最怕定义不准、漏掉条件；硬配图常常失真。 |

**唯一覆盖全局的底线**：精确定义、显式条件与适用范围、可检验的结论、答案折叠不泄题（题目在外、只折叠解析）。

配图按「这个题材是否可视」来筛，不按覆盖率硬补。函数图像、几何构型、流程与对照表值得配；纯定义推导与符号演算不必配。

定义帽写法沿用：一句精确定义 + 必要的形式化式子 + 一行「**术语**」中英对照，插在 frontmatter 之后、首个 H2 之前。高中与本科可以只给定义与记号约定，不铺小案例。

答案折叠标题建议统一为「展开参考解答」，确有说明需要的长标题可保留；`check:content` 会拒绝把公式或超长答案写进 `<summary>`。
