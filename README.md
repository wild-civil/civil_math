# math.hanvon.top

一个从小学数学延伸到硕士专题的中文数学知识库。内容以 Markdown 保存，由 Astro 生成静态网站。

## 内容组织

- `src/content/knowledge/`：数学主题 Markdown 文件
- `src/pages/stages/`：按学段浏览
- `src/pages/branches/`：按数学分支浏览
- `src/pages/search/`：搜索已发布主题
- `src/pages/knowledge/`：知识文章页面

同一篇文章通过 frontmatter 中的 `stages` 和 `branches` 同时出现在两个导航入口。
文章标题会自动生成页内目录；可在 frontmatter 的 `references` 和 `recommendedReading` 中维护参考资料与后续阅读。

## 新增主题

在 `src/content/knowledge/` 下新建 `.md` 文件，并添加 frontmatter：

```yaml
---
title: 主题名称
description: 一句话说明主题内容
stages: [初中]
branches: [代数]
level: 入门
prerequisites: []
next: []
order: 100
status: draft
---
```

状态设为 `ready` 或 `checked` 后，文章会发布并出现在对应目录中。正文建议由直观解释、基础定义、几何含义或图示、小案例、常见误区和严谨表述逐层组成。数学公式使用 LaTeX：行内 `$x^2$`，独立公式 `$$x^2+y^2=r^2$$`。

## 本地预览与构建

```sh
npm ci
npm run dev
npm run build
```

部署前在 GitHub 仓库设置中启用 GitHub Pages，并配置域名 `math.hanvon.top` 的 DNS 指向 GitHub Pages。
