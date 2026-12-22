# RSI-papers

用于展示论文元信息的 GitHub Pages 静态网站，支持标题、作者、摘要和关键词搜索，以及年份筛选和排序。

## 添加论文

在 `~/.cache/papers` 中放入一个或多个 `.json` 文件。同步脚本优先读取各目录下的 `papers.json` 汇总文件，避免与单篇文件重复；同时兼容 Paperflow 格式（作者对象、`published_at`、`arxiv_url`、`pdf_url`、`research_keywords`、`github_links`）。通用格式支持单篇对象、论文数组，或包含 `papers` 数组的对象：

```json
{
  "title": "论文标题",
  "authors": ["作者一", "作者二"],
  "year": 2026,
  "venue": "会议或期刊",
  "abstract": "论文摘要",
  "doi": "10.0000/example",
  "url": "https://example.org/paper",
  "pdf": "https://example.org/paper.pdf",
  "tags": ["RSI", "LLM"]
}
```

字段均可选，`authors` 和 `tags` 也接受逗号分隔的字符串。同步并本地预览：

```bash
python3 scripts/sync_papers.py
python3 -m http.server 8000
```

打开 <http://localhost:8000>。元数据变更后，重新运行同步脚本并提交生成的 `data/papers.json`。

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

`paper` 使用与论文同步脚本相同的稳定标识，按以下优先级选择：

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

同一篇论文可以关联多个 Markdown 文件，新增或修改后运行：

```bash
python3 scripts/sync_faqs.py
```

脚本会校验论文标识和问题格式，生成 `data/faqs.json`。如果标识未匹配到论文，脚本会报错并指出对应文件。网站会在论文详情页自动展示关联问答；未配置问答的论文不受影响。提交时一并包含 `faqs/` 中的 Markdown 和生成后的 `data/faqs.json`。

## 发布到 GitHub Pages

1. 将代码推送到 `Awesome-RSI/RSI-papers` 的 `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
3. 推送后 `Deploy GitHub Pages` 工作流自动发布。组织站点地址为 `https://awesome-rsi.github.io/RSI-papers/`；使用自定义域名时可在 Pages 设置中配置。

发布工作流会先运行 `scripts/build_pages.py`，为每篇论文生成独立的静态详情页（`papers/<slug>.html`，含专属 title/description/canonical/结构化数据，利于搜索引擎收录），并更新 `sitemap.xml` 与 `data/paper_slugs.json`。本地预览或调试时可手动运行：

```bash
python3 scripts/build_pages.py
```

生成产物（`papers/`、`data/paper_slugs.json`）已加入 `.gitignore`，由 CI 在部署时重新生成；`sitemap.xml` 保留在仓库中作为基线。更换站点域名时，修改 `scripts/sync_papers.py` 中的 `SITE_URL`。

若使用 `<你的用户名>.github.io` 仓库，站点则发布到 `https://<你的用户名>.github.io/`。

## 更新常见问题

```
# faqs 目录中更新完对应文件后执行
python3 ./scripts/sync_faqs.py
python3 scripts/build_pages.py
```