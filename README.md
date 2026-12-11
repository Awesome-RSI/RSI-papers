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

## 发布到 GitHub Pages

1. 将代码推送到 `Awesome-RSI/RSI-papers` 的 `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
3. 推送后 `Deploy GitHub Pages` 工作流自动发布。组织站点地址为 `https://awesome-rsi.github.io/RSI-papers/`；使用自定义域名时可在 Pages 设置中配置。

若使用 `<你的用户名>.github.io` 仓库，站点则发布到 `https://<你的用户名>.github.io/`。
