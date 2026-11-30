# math.hanvon.top

一个从小学数学延伸到硕士专题的中文数学知识库。内容以 Markdown 保存，由 Astro 生成静态网站。

## 内容组织

- `src/content/knowledge/`：数学主题 Markdown 文件
- `src/data/curriculum.ts`：学段、模块与章节路线图
- `src/pages/stages/`：按学段浏览
- `src/pages/branches/`：按数学分支浏览
- `src/pages/search/`：搜索已发布主题
- `src/pages/knowledge/`：知识文章页面

同一篇文章通过 frontmatter 中的 `stages` 和 `branches` 同时出现在两个导航入口。
按学段页面从课程路线图读取模块和章节；已有 Markdown 会显示为可读章节，未编写的条目标为“计划中”。新增内容后，只要路线图的 `article` ID 与 Markdown 路径一致，章节就会自动变为可读状态。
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
studyTime: 2 小时
previousArticle: path/to/previous-article
nextArticle: path/to/next-article
---
```

状态设为 `ready` 或 `checked` 后，文章会发布并出现在对应目录中。可用 `studyTime` 标出预计用时，并用 `previousArticle`、`nextArticle` 连接课程路径。正文可按先修知识、动机、严格定义与批注、例题、图示、练习及解答、后续联系组织；不要求每篇都套用同一组标题。数学公式使用 LaTeX：行内 `$x^2$`，独立公式 `$$x^2+y^2=r^2$$`。

## 本地预览与构建

```sh
npm ci
npm run dev
npm run build
```

部署前在 GitHub 仓库设置中启用 GitHub Pages，并配置域名 `math.hanvon.top` 的 DNS 指向 GitHub Pages。
