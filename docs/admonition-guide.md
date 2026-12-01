---
title: Admonition 与折叠提示写作指南
tags:
  - Astro
  - Markdown
  - admonition
  - 写作规范
---

# Admonition 与折叠提示写作指南

本站现在有两套 admonition 写法：**容器指令 `:::` 是新标准**，`> **标签**` 是兼容旧文章的写法。

## 一、推荐写法：容器指令

使用 `remark-directive` 解析，由 `plugins/remark-admonitions.mjs` 转成卡片。

### 普通提示块

```markdown
:::tip[小提示]
这里写正文，可以继续使用 Markdown 与 KaTeX，例如 $y'=F(y/x)$。
:::
```

### 折叠提示块

```markdown
:::tip[提示]{fold}
这里默认收起，点击标题展开。
:::
```

渲染为：

```html
<details class="admonition tip mint admonition-collapsible">
  <summary class="admonition-title">✓ 提示</summary>
  ...
</details>
```

### 默认展开的折叠块

```markdown
:::tip[提示]{fold open}
默认展开，但仍可点击折叠。
:::
```

### 简写

```markdown
:::details[计算细节]
默认折叠，类型是 tip。
:::

:::fold[查看推导]
等同于折叠版 tip。
:::
```

## 二、可用类型

| 指令 | 默认标题 | 颜色 | 用途 |
| --- | --- | --- | --- |
| `note` | 备注 | amber | 补充说明 |
| `definition` | 定义 | sky | 严格定义 |
| `info` | 信息 | sky | 背景信息 |
| `tip` | 提示 | mint | 解题提示 |
| `success` | 结论 | mint | 阶段性结论 |
| `warning` | 注意 | rose | 易错点 |
| `danger` | 危险 | rose | 严重警告 |
| `failure` | 反例 | rose | 反例或失败路径 |
| `question` | 问题 | violet | 提问、追问 |
| `example` | 例 | violet | 例子 |
| `abstract` | 摘要 | ink | 摘要、点睛 |
| `quote` | 引文 | ink | 引用 |
| `bug` | 待修正 | amber | 待修、疑点 |
| `details` / `fold` | 详细信息 / 提示 | mint | 折叠块 |

## 三、折叠属性

| 属性 | 效果 |
| --- | --- |
| `{fold}` | 默认折叠 |
| `{collapsed}` | 同上 |
| `{open}` | 默认展开 |
| `:::details[...]` | 类型本身即折叠 |
| `:::fold[...]` | 折叠版 tip 的简写 |

## 四、旧写法仍然兼容

以下写法仍会转成普通卡片：

```markdown
> **定义　一次函数**　...
> **定义批注：** ...
> **提示：** ...
```

以下写法仍会转成折叠卡片：

```markdown
> **折叠提示**　...
```

但新文章建议统一使用 `:::tip[提示]{fold}`，因为：

1. 一眼看出是卡片，不是引用；
2. 内容和标题分离，便于维护；
3. 与 Docusaurus / VitePress 的容器生态一致；
4. 支持嵌套和属性；
5. 不会被源码预览里的 `>` 误导。

## 五、为什么不用四个反引号

四个反引号 ```` 是 Markdown 的**代码围栏**。它天然表示代码块，适合放代码，不适合表示提示卡片。

除非写自定义解析器把 ````tip` 当指令，否则它会：

- 把内容变成 `<pre><code>`；
- 不解析 Markdown；
- 不渲染 KaTeX；
- 语义上也不表示「提示」。

## 六、业界常见方案对照

| 生态 | 写法 | 评价 |
| --- | --- | --- |
| MkDocs Material | `!!! tip` / `??? tip` | 成熟，但依赖 Python-Markdown 扩展 |
| Docusaurus | `:::tip[标题]` | 主流，基于 remark directive |
| VitePress | `:::tip` / `:::details` | 同类容器语法，支持 `{open}` |
| Obsidian | `> [!TIP]-` | 双链笔记好用，但网站需额外解析 |
| 原生 HTML | `<details><summary>...</summary></details>` | 最稳，但源码噪音大 |
| MDX 组件 | `<Admonition type="tip">...</Admonition>` | 灵活，但文件要改成 `.mdx` |

本站选择 **remark-directive + `:::`**，是最接近 Docusaurus/VitePress 的做法，同时保留 `.md` 文件格式。

## 七、重要提醒

修改 `astro.config.mjs` 或 `plugins/remark-admonitions.mjs` 后，**必须重启 dev server**：

```bash
npm run dev
```

否则 Astro 可能继续使用旧的 Markdown processor 缓存。
