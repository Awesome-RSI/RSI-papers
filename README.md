<p align="center">
  <img src="assets/awesome-rsi-logo.png" alt="Awesome RSI Logo" width="180">
</p>

# RSI-papers

用于展示论文元信息的 GitHub Pages 静态网站，支持标题、作者、摘要和关键词搜索，以及年份筛选和排序。

架构遵循 [RSI-papers 基于 Obsidian 的同步与构建设计](docs/rsi-papers-obsidian-sync-design.md)：Markdown 是维护源，`data/papers.json` 是统一数据快照，HTML 是纯渲染结果。

## 添加论文

每篇论文对应 `papers-markdown/` 目录下的一个 Markdown 文件，由 Paperflow 按 [Paperflow Markdown 输出设计](docs/paperflow-markdown-output-design.md) 创建。元信息位于 YAML Front Matter，`title` 必填；正文中的 `## 摘要` 和 `## 核心思路` 小节分别生成网站上的中文摘要与核心思路。人工或 Agent 可以在 Obsidian 中持续修正 YAML 并补充正文。

同步并本地预览：

```bash
python3 scripts/sync_papers.py
python3 -m http.server 8000
```

打开 <http://localhost:8000>。论文或 FAQ 变更后，只需重新运行这一个同步命令并提交生成的 `data/papers.json`。同步会解析并校验全部输入：任何文件格式错误、论文标识重复或 FAQ 关联失败都会中止并保留旧的 `data/papers.json`。

## 维护论文常见问题

常见问题保存在 `faqs/` 目录下的 Markdown 文件中。每个文件通过文件头的 `paper` 字段关联一篇论文，正文中的每个二级标题（`##`）就是一个问题，标题下方是答案：

```markdown
---
paper: arxiv:2612.07186
title: NovaHarness 常见问题
---

## 这个方法解决什么问题？

答案支持 **加粗**、列表、链接、引用和代码块等常用 Markdown 语法。

## 需要更新模型参数吗？

这里是第二个问题的答案。
```

`paper` 使用与论文相同的稳定标识，按以下优先级选择：

1. `arxiv:<arXiv ID>`，例如 `arxiv:2612.07186`；
2. `doi:<DOI>`，例如 `doi:10.48550/arXiv.2612.07186`；
3. 没有 arXiv ID 和 DOI 时使用 `title:<规范化标题>`，标题需转为小写并将连续空白合并为一个空格。

### 非 arXiv 论文如何关联

非 arXiv 论文有 DOI 时，推荐使用 DOI，只需填写 DOI 本身，不要带 `https://doi.org/`：

```markdown
---
paper: doi:10.1038/s41586-021-03819-2
title: 论文常见问题
---

## 这篇论文解决了什么问题？

在这里记录答案。
```

DOI 可以在论文详情页的“基本信息”区域或 `data/papers.json` 中查看。

没有 arXiv ID 和 DOI 时，使用论文的完整标题关联：

```markdown
---
paper: title:attention is all you need
title: Attention Is All You Need 常见问题
---

## 这篇论文的核心贡献是什么？

在这里记录答案。
```

标题关联必须使用论文完整标题而不是方法简称或文件名，并遵循以下规则：

- 全部转为小写；
- 将换行、制表符和连续空格合并为一个空格；
- 保留标题原有的标点符号。

例如标题 `A  New Approach to\nSelf-Improvement` 对应的标识为 `title:a new approach to self-improvement`。标题关联不如 DOI 稳定，论文标题修改后，FAQ 文件中的 `paper` 字段也需要同步修改。

同一篇论文可以关联多个 Markdown 文件。FAQ 在同步阶段完成解析并直接写入对应论文的 `faqs` 字段，不需要单独的 FAQ 同步命令。

## 发布到 GitHub Pages

1. 将代码推送到 `Awesome-RSI/RSI-papers` 的 `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
3. 推送后 `Deploy GitHub Pages` 工作流自动发布。组织站点地址为 `https://awesome-rsi.github.io/RSI-papers/`；使用自定义域名时可在 Pages 设置中配置。

发布工作流会运行 `scripts/build_pages.py`，它只读取 `data/papers.json` 和 HTML 模板，为每篇论文生成独立的静态详情页（`papers/<slug>.html`，含专属 title/description/canonical/结构化数据，利于搜索引擎收录），渲染 FAQ 问题页和 FAQ 列表页，并更新 `sitemap.xml`。本地预览或调试时可手动运行：

```bash
python3 scripts/build_pages.py
```

生成产物（`papers/`、`questions/`）已加入 `.gitignore`，由 CI 在部署时重新生成；`sitemap.xml` 保留在仓库中作为基线。构建会通过 `SITE_URL` 环境变量生成对应域名的 Sitemap、robots.txt、canonical 和结构化数据，GitHub Pages、Netlify 和 Vercel 的地址分别在 `.github/workflows/pages.yml`、`netlify.toml` 和 `vercel.json` 中配置。

若使用 `<你的用户名>.github.io` 仓库，站点则发布到 `https://<你的用户名>.github.io/`。

## 更新常见问题

```
# faqs 目录中更新完对应文件后执行
python3 scripts/sync_papers.py
python3 scripts/build_pages.py
```
