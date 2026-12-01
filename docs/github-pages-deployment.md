---
title: GitHub Pages 部署笔记：GitHub Actions 与 Deploy from a branch
tags:
  - GitHub
  - GitHub Pages
  - Astro
  - 部署
  - Obsidian
---

# GitHub Pages 部署笔记：GitHub Actions 与 Deploy from a branch

> 适用场景：把 Astro 静态站 `civil_math` 部署到自定义域名 `math.hanvon.top`。
>
> 结论先说：**这个项目应该用 GitHub Actions**。它需要先 `npm run build` 生成 `dist/`，再发布；`Deploy from a branch` 不会替你执行构建，直接指向源码分支会显示一堆 `.astro` / `.ts` 源码，而不是网页。

## 一、两种方式到底有什么区别

| 对比 | Deploy from a branch | GitHub Actions |
| --- | --- | --- |
| 本质 | 直接把某个分支某个目录当静态文件发布 | 先跑一条 CI 流水线，构建出静态文件，再上传为 Pages artifact |
| 是否执行构建 | 不执行自定义构建；GitHub 只会做默认的 Jekyll 处理 | 完全由你控制：`npm ci`、`npm run build`、上传 `dist/` |
| 源文件要求 | 发布目录里必须已经是成品 HTML/CSS/JS | 仓库里可以是源码，构建产物临时生成 |
| 典型目录 | 分支根目录 `/` 或 `/docs` | workflow 里 `actions/upload-pages-artifact` 指定 `path: dist` |
| Astro/Vite/React 项目 | 不适合，除非你手动把 `dist/` 推到发布分支 | 适合，官方推荐 |
| 部署日志 | Pages 构建日志较简略 | Actions 里每一步都有日志，可定位失败 |
| 自定义域名 | 在 Pages 设置填域名时，GitHub 会在源分支写入 `CNAME` 文件 | 在 Pages 设置填域名；workflow 模式下仓库里的 `CNAME` 文件会被忽略，也不要求存在 |
| 常见坑 | 忘记把构建产物提交到 `gh-pages`；`GITHUB_TOKEN` 推送不会触发 Pages 构建 | Source 没切成 GitHub Actions；workflow 跑红了；artifact 路径写错 |

### 为什么本项目不能用 Deploy from a branch 直接指向 main

仓库 `main` 里是 Astro 源码：

- `src/`、`public/`、`package.json`、`astro.config.mjs`
- 没有根目录 `index.html`
- 构建产物在项目根目录的 `dist/`，默认不纳入源码分支

如果把 Pages 设为 `Deploy from a branch → main → /`，GitHub 会把源码目录当网站根目录发布，访问时通常得到 404 或目录列表。要让分支法可用，必须额外维护一个 `gh-pages` 分支，把 `dist/` 内容推上去——这比 Actions 麻烦。

> 官方说法：如果不需要控制构建过程，推荐 Deploy from a branch；如果要使用 Jekyll 之外的构建过程，或不想专门维护一个放编译产物的分支，推荐自定义 GitHub Actions workflow。GitHub Pages 站点总是通过一次 Actions run 部署；外部 CI 通常把构建产物推到 `gh-pages` 分支，Pages 再检测到"无需构建"并只做部署。

## 二、当前项目的实际配置

项目路径：`D:\WorkSpace\Note\wild-civil\civil_math`

```text
origin  https://github.com/wild-civil/civil_math.git
branch  main
site    https://math.hanvon.top
public/CNAME  math.hanvon.top
.github/workflows/deploy.yml  已存在
package.json  build = astro build
```

`astro.config.mjs`：

```js
export default defineConfig({
  site: 'https://math.hanvon.top',
  // ...
});
```

`site` 写自定义域名是合适的：现在站点挂在 `math.hanvon.top` 根路径，不需要 `base: '/civil_math'`。

> 注意：`public/CNAME` 只说明"想绑这个域名"。在 GitHub Actions 发布模式下，GitHub 官方文档明确说仓库里的 `CNAME` 文件会被忽略，也不要求存在；**真正生效的是仓库 Settings → Pages → Custom domain** 和 DNS 记录。

## 三、推荐的 workflow

文件：`.github/workflows/deploy.yml`

```yaml
name: Deploy math.hanvon.top

on:
  push:
    branches: [master, main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Check out repository
        uses: actions/checkout@v4
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Build site
        run: npm run build
      - name: Configure Pages
        uses: actions/configure-pages@v5
      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

要点：

1. `branches: [master, main]`：推到主分支就自动部署。
2. `workflow_dispatch`：允许在 Actions 页面手动点一次 "Run workflow"。
3. `permissions` 三行不能省，否则 `deploy-pages` 没有部署令牌。
4. `npm ci` 依赖 `package-lock.json`，本项目已有。
5. `path: dist` 必须和 Astro 的输出目录一致。
6. `actions/configure-pages@v5` 是官方推荐的 Pages 元数据配置步骤。

## 四、完整部署步骤

### 1. 先把代码推到 GitHub

```bash
cd "D:/WorkSpace/Note/wild-civil/civil_math"
npm run build
git status --short
git add -A
git commit -m "deploy: 配置 GitHub Pages 发布"
git push origin main
```

> 只有已经 commit 并 push 的内容才会上线。本地工作区里没提交的改动，线上一定看不到。

### 2. GitHub 仓库里打开 Pages，选择 Actions

路径：

```text
GitHub 仓库 → Settings → 左侧 Code, planning, and automation → Pages
```

在 `Build and deployment` 下：

```text
Source: GitHub Actions
```

不要选 `Deploy from a branch`。

### 3. 配置自定义域名

同一个 Pages 页面里：

```text
Custom domain: math.hanvon.top → Save
```

官方文档建议先在 GitHub 设置自定义域名，再去 DNS 服务商配置解析；这样能降低子域被别人接管的风
险。DNS 生效后再勾选：

```text
Enforce HTTPS
```

证书签发可能要等一段时间，最多可能需要 24 小时。

### 4. 到 DNS 服务商添加 CNAME

`math.hanvon.top` 是子域名，不是主域名，所以加 CNAME：

| 类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| CNAME | `math` | `wild-civil.github.io` |

注意：

- 记录值写到组织/用户名域名即可，**不要带仓库名**，不是 `wild-civil.github.io/civil_math`。
- 不要指向 Pages 设置里显示的 `*.pages.github.io`。
- 不要使用通配符 `*.hanvon.top`，官方明确警告会带来域名接管风险。
- 如果以后要绑主域名 `hanvon.top`，那才用 A 记录指向 GitHub Pages 的四个 IP，或 ALIAS/ANAME。

### 5. 检查 Actions 是否跑绿

```text
GitHub 仓库 → Actions → Deploy math.hanvon.top
```

正常应该看到：

```text
Check out repository
Set up Node.js
Install dependencies
Build site
Configure Pages
Upload Pages artifact
Deploy to GitHub Pages
```

全绿后稍等几分钟，再访问 `https://math.hanvon.top`。

## 五、验证命令

Windows PowerShell：

```powershell
Resolve-DnsName math.hanvon.top
```

期望看到 CNAME 指向 `wild-civil.github.io` 之类的 GitHub Pages 解析链。

Git Bash / Linux / macOS：

```bash
nslookup math.hanvon.top
curl -I https://math.hanvon.top
```

正常工作时，`curl -I` 应返回 `HTTP/2 200`（或 `301/302` 后跳到 200）。

也可以先验证 GitHub 默认项目地址：

```bash
curl -I https://wild-civil.github.io/civil_math/
```

如果这个能开、自定义域名不能开，问题基本就在 DNS 或 Custom domain 设置。

## 六、当前 `math.hanvon.top` 的排查结论

2026-12-01 再次实测：

```text
nslookup -type=CNAME math.hanvon.top
→ canonical name = wild-civil.github.io

curl -I https://wild-civil.github.io/civil_math/
→ 301 Location: https://math.hanvon.top/

curl -I https://math.hanvon.top
→ HTTP/1.1 404 Not Found (Server: GitHub.com)

GET https://api.github.com/repos/wild-civil/civil_math/pages
→ 404 Not Found

Actions run 46407530137：
  build  success
  deploy failure
  Error: Failed to create deployment (status: 404) ...
  Ensure GitHub Pages has been enabled: .../settings/pages
```

判断：

- **DNS 已经生效**：`math.hanvon.top` 已 CNAME 到 `wild-civil.github.io`，不再是 Non-existent domain。
- 自定义域名返回 GitHub 的 404，说明请求到了 GitHub，但**没有可用的 Pages 部署内容**。
- `GET /repos/wild-civil/civil_math/pages` 返回 404，说明这个仓库的 Pages 站点尚未启用。
- 最近一次 Actions 的 `build` 成功、`github-pages` artifact 已上传（1.37 MB），但 `deploy-pages` 失败，错误原文就是 "Ensure GitHub Pages has been enabled"。所以现在的第一阻塞不是 workflow，也不是 DNS，而是 **Settings → Pages 里还没把站点启用 / Source 没切到 GitHub Actions**。
- 本地 workflow 还补了 `actions/configure-pages@v5`，但该改动尚未提交推送，远程那次成功构建的 workflow 里没有这一步；这不影响当前失败根因。

因此现在的优先处理顺序改成：

1. GitHub 仓库 → Settings → Pages → **Source 选 GitHub Actions**；
2. 同页面 Custom domain 填 `math.hanvon.top` → Save；
3. 等 DNS 验证后勾选 `Enforce HTTPS`；
4. 到 Actions 里手动 `Run workflow`，或推送一次 main；
5. 确认 `deploy` job 变成 success，再访问 `https://math.hanvon.top`。

## 七、故障对照表

| 现象 | 常见原因 | 处理 |
| --- | --- | --- |
| `Non-existent domain` | DNS 没加 CNAME，或还没生效 | 加 `math → wild-civil.github.io`，等待传播 |
| 访问 404 | Source 设成 Deploy from a branch；或 artifact 路径错 | 改成 GitHub Actions，确认 `path: dist` |
| 页面打开但样式全丢 | `site` / `base` 配置不对 | 自定义域名根路径不要加 `base`；若用项目子路径才需要 `base: '/civil_math'` |
| Actions 没触发 | workflow 没推到 main；分支名不对应；文件不在 `.github/workflows/` | 检查文件位置与 `on.push.branches` |
| workflow 红了 | 依赖安装失败、Node 版本、`npm run build` 报错 | 点开 Actions 日志看具体步骤 |
| Custom domain 保存后域名消失 | Actions 模式下仓库里的 `CNAME` 被忽略 | 在 Settings → Pages 里重新填并保存 |
| HTTPS 选项灰色 | DNS 未验证或证书还在签发 | 等 DNS 生效，最多约 24 小时 |
| 私有仓库 Pages 不可用 | GitHub Free 的私有仓库通常不支持公开 Pages | 改公开仓库，或升级到支持私有 Pages 的方案 |
| 推了代码但站点没更新 | 改动没 commit / 没 push；或推送到了别的分支 | 检查 `git status -sb`、`git log @{u}..HEAD` |

## 八、一句话记忆

```text
源码仓库 → push main → GitHub Actions 构建 dist → upload-pages-artifact
→ deploy-pages → GitHub Pages 服务
         ↑
         └── math.hanvon.top 的 DNS CNAME 指到 wild-civil.github.io
```

`CNAME` 文件不是 DNS 记录；Pages 设置里的 Custom domain 才是 GitHub 侧开关；DNS 服务商那条 CNAME 才是互联网能找到它的原因。三者都到位，站点才会显示。

## 参考

- GitHub Docs — [Configuring a publishing source for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- GitHub Docs — [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- GitHub Docs — [Securing your GitHub Pages site with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
