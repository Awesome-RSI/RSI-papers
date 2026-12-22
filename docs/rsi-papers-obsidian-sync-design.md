# RSI-papers 基于 Obsidian 的同步与构建设计

## 1. 文档状态

本文定义 RSI-papers 项目的目标架构，不表示相关代码已经完成改造。

核心原则：

> 一个同步命令、一个 JSON 数据文件、FAQ 在同步阶段完成解析、HTML 构建阶段只负责渲染。

相关文档：

- [Paperflow Markdown 输出设计](./paperflow-markdown-output-design.md)：定义 Paperflow 的创建、跳过、强制刷新规则，以及论文 Markdown/YAML 的唯一格式规范。
- 本文：定义 RSI-papers 如何维护和消费这些笔记，以及 FAQ、`papers.json`、HTML 构建和前端读取方式。

规范归属：

- **Paperflow 文档是论文 Markdown 文件格式的唯一规范来源。**
- **本文是 `papers.json` 数据格式和网站构建流程的唯一规范来源。**

## 2. 设计目标

- 使用 Obsidian 集中维护论文元信息、摘要、总结和阅读笔记。
- 每篇论文对应一个 Markdown 文件。
- 人工或 Agent 可以修正 YAML，并持续补充正文。
- 常见问题继续使用独立目录、独立文件，通过稳定论文标识关联。
- 网站只消费统一生成的 `data/papers.json`。
- 避免多份 JSON 索引、重复解析规则和多步骤同步造成的不一致。

## 3. 非目标

- 不在本项目中重复定义 Paperflow 的提取和覆盖策略。
- 不把 FAQ 合并进论文正文。
- 不让 HTML 构建阶段承担元信息整理或 FAQ 解析。
- 不让人工直接编辑生成的 `data/papers.json`。
- 不让前端再次切分 FAQ 或加载 FAQ Markdown 源文件。

## 4. 总体架构

```text
Paperflow
  按独立输出规范创建论文 Markdown
            │
            ↓
papers-markdown/*.md
  Obsidian 中的论文笔记（输入目录为 papers-markdown）
  人工或 Agent 纠错、总结、记录阅读笔记
            │
            │       faqs/*.md
            │       独立维护常见问题
            │             │
            └──────┬──────┘
                   ↓
             sync_papers
               解析并校验 YAML
               提取指定正文内容
               解析并关联 FAQ
               生成唯一 slug
                   │
                   ↓
           data/papers.json
             唯一 JSON 数据文件
                   │
                   ↓
             build_pages.py
               只负责模板渲染
                   │
                   ↓
       论文页、FAQ 问题页、FAQ 列表页、sitemap.xml
```

职责可以概括为：

- **Markdown 是维护源。**
- **`papers.json` 是统一数据快照。**
- **HTML 是纯渲染结果。**

## 5. 目录设计

建议将仓库根目录直接作为 Obsidian Vault：

```text
RSI-papers/
├── .obsidian/              # Obsidian 配置，不由同步脚本维护
├── papers-markdown/        # 每篇论文一个 Markdown 文件（同步输入目录）
├── faqs/                   # 独立 FAQ 文件，保持现有维护方式
├── data/
│   └── papers.json         # 唯一生成的 JSON 数据文件
├── papers/                 # 构建生成的论文详情 HTML
├── questions/              # 构建生成的 FAQ 问题 HTML
├── scripts/
│   ├── sync_papers.py      # 唯一同步入口
│   └── build_pages.py      # 纯 HTML 渲染入口
└── sitemap.xml
```

不使用根目录下的 `papers/` 保存论文 Markdown，因为该目录用于生成论文详情页。
论文 Markdown 的同步输入目录约定为 `papers-markdown/`。

文件名只用于 Obsidian 展示和人工识别，不承担论文唯一标识职责。

## 6. 论文 Markdown 输入契约

### 6.1 格式规范归属

论文 Markdown 的完整字段、YAML 类型、全量模板、兼容别名和 Paperflow 覆盖规则，统一遵循：

[Paperflow Markdown 输出设计](./paperflow-markdown-output-design.md)

本文不重复维护另一份 YAML 模板，避免两份规范逐渐不一致。

RSI-papers 对输入的基本要求：

- 每篇论文一个 Markdown 文件。
- 元信息位于严格的 YAML Front Matter。
- `title` 必填。
- 有 arXiv ID 或 DOI 时必须记录对应字段。
- 缺失的可选字段直接省略。
- 旧别名不得替代规范字段。
- Obsidian 个人扩展字段默认不进入网站数据。

### 6.2 稳定论文标识

按以下优先级生成论文标识：

```text
arxiv_id → doi → 规范化 title
```

对应形式：

```text
arxiv:<arXiv ID>
doi:<DOI>
title:<规范化标题>
```

标题规范化规则：

- 转为小写。
- 合并连续空白。
- 去除首尾空白。
- 保留标题原有标点。

论文文件名和 Obsidian 双链不参与稳定标识计算。

### 6.3 正文与网站字段映射

只约定两个机器读取的固定二级标题：

| Markdown 小节 | 生成的论文字段 |
| --- | --- |
| `## 摘要` | `abstract_zh` |
| `## 核心思路` | `summary_zh` |

解析规则：

- 只识别独立的二级标题。
- 内容从当前二级标题之后开始，到下一个二级标题之前结束。
- 代码块中的标题不参与解析。
- 保留正文中的 Markdown 格式。
- 空小节省略对应 JSON 字段。
- 不在 YAML 中重复读取或输出 `abstract_zh`、`summary_zh`。

以下内容第一阶段只保存在 Obsidian，不进入 `papers.json`：

- 创新点。
- 局限性。
- 下一步工作。
- 阅读笔记。

未来网站需要展示这些内容时，再单独扩展数据契约。

### 6.4 Obsidian 维护方式

论文创建后，人工或 Agent 可以：

- 修正 YAML 中的错误。
- 编写和修改摘要、核心思路。
- 持续补充创新点、局限性和下一步工作。
- 在阅读笔记中使用 Obsidian 双链、嵌入和其他 Markdown 功能。
- 调整不参与网站同步的正文内容。

论文创建后的 Obsidian 文件是权威维护源，生成的 `papers.json` 不是人工编辑入口。

## 7. FAQ 设计

### 7.1 维护方式

FAQ 保持现有方式：

- 存放在独立的 `faqs/` 目录。
- 每个 FAQ 文档使用独立 Markdown 文件。
- 通过 Front Matter 中的 `paper` 字段关联论文。
- 同一篇论文允许关联多个 FAQ 文件。
- 每个二级标题表示一个问题，标题下方为答案。

示例：

```markdown
---
paper: arxiv:2508.05004
title: R-Zero 常见问题
---

## 这个方法需要外部训练数据吗？

不需要……

## 必须重新训练基础模型吗？

不必须……
```

### 7.2 关联规则

`paper` 使用与论文相同的稳定标识：

```text
arxiv:<arXiv ID>
doi:<DOI>
title:<规范化标题>
```

优先级为 `arxiv_id → doi → title`。

使用标题关联时，如果论文标题被人工修正，FAQ 中的 `paper` 字段也需要同步修改。因此，有 arXiv ID 或 DOI 时不推荐使用标题关联。

### 7.3 同步阶段解析

`sync_papers` 负责：

- 解析 FAQ Front Matter。
- 校验 `paper` 和文档标题。
- 将每个二级标题解析为问题。
- 将问题下方的内容保留为 Markdown 答案。
- 忽略代码块中的伪标题。
- 校验 FAQ 是否匹配到唯一论文。
- 将解析结果直接写入对应论文的 `faqs` 字段。

FAQ 文档未填写 `title` 时，使用默认标题 `常见问题`。

关联失败、重复标识或格式错误都应终止同步，不生成孤立 FAQ。

## 8. 统一同步命令

只保留一个同步入口：

```bash
python3 scripts/sync_papers.py
```

不再要求单独执行 `sync_faqs`。

虽然命令合并，内部仍应保持清晰的函数边界：

```text
1. 扫描并读取 papers-markdown/**/*.md
2. 严格解析和校验 YAML
3. 提取摘要和核心思路
4. 规范化论文数据
5. 检查论文标识重复
6. 为论文生成唯一 slug
7. 建立 paper_key 到论文的索引
8. 扫描并解析 faqs/**/*.md
9. 校验 FAQ 关联并附加到对应论文
10. 固定顺序排序，保证输出可重复
11. 全部校验成功后，原子写入 data/papers.json
```

### 8.1 重复论文处理

一篇论文只有一个权威 Markdown 文件，因此不使用多来源数据合并策略：

- 不使用“更长字符串优先”。
- 不使用“引用数取最大值”来合并不同文件。
- 不对重复论文进行静默数组合并。

发现重复稳定标识时，直接报错并列出所有冲突文件，由人工决定保留或合并。

### 8.2 原子更新

只有论文、FAQ 和 slug 全部处理成功后，才能替换 `data/papers.json`。

任何阶段失败时：

- 保留原有 `papers.json`。
- 不留下半份新文件。
- 输出具体文件、字段和错误原因。

## 9. `papers.json` 数据契约

### 9.1 文件与序列化格式

`data/papers.json` 是唯一生成的 JSON 数据文件，采用以下格式：

- 顶层是论文对象数组，不使用 `{ "papers": [...] }` 包装。
- 每个数组元素代表一篇论文。
- 文件使用 UTF-8 编码，中文不转义为 Unicode 转义序列。
- 使用两个空格缩进，文件末尾保留换行。
- 论文数组采用固定排序规则，不能依赖文件系统遍历顺序。
- 同一论文对象中的字段按本节约定的规范顺序输出。
- FAQ 文档按 `source` 路径排序，问题保持在原 FAQ 文档中的顺序。
- 缺失值、空字符串、空数组和空对象对应的可选字段直接省略，不输出 `null` 占位。
- `title` 和 `slug` 是论文对象的必填字段，其余论文字段按需出现。

顶层结构如下：

```text
Array<Paper>
```

### 9.2 论文对象完整字段列表

下表列出 `papers.json` 中允许出现的全部论文字段。除 `slug`、`faqs` 外，其余字段与现有 31 个规范输出字段保持一致。

| 顺序 | 字段 | JSON 类型 | 必填 | 来源与格式 |
| --- | --- | --- | --- | --- |
| 1 | `title` | `string` | 是 | 论文 YAML；完整标题 |
| 2 | `nickname` | `string` | 否 | 论文 YAML；论文或方法简称 |
| 3 | `authors` | `array<string>` | 否 | 论文 YAML；作者姓名数组 |
| 4 | `institutions` | `array<string>` | 否 | 论文 YAML；机构名称数组 |
| 5 | `year` | `integer` | 否 | 论文 YAML；四位年份，不使用字符串 |
| 6 | `published_at` | `string` | 否 | 论文 YAML；ISO 8601 日期或日期时间 |
| 7 | `updated_at` | `string` | 否 | 论文 YAML；ISO 8601 日期或日期时间 |
| 8 | `collection_added_at` | `string` | 否 | 论文 YAML；`YYYY-MM-DD` |
| 9 | `venue` | `string` | 否 | 论文 YAML；会议、期刊或预印本平台 |
| 10 | `publication_status` | `string` | 否 | 论文 YAML；例如 `accepted`、`preprint` |
| 11 | `abstract` | `string` | 否 | 论文 YAML；原文摘要 |
| 12 | `abstract_zh` | `string` | 否 | 正文 `## 摘要`；保留 Markdown |
| 13 | `summary` | `string` | 否 | 论文 YAML；英文总结 |
| 14 | `summary_zh` | `string` | 否 | 正文 `## 核心思路`；保留 Markdown |
| 15 | `doi` | `string` | 否 | 论文 YAML；DOI 本身，不带 DOI URL 前缀 |
| 16 | `url` | `string` | 否 | 论文 YAML；论文主页完整 URL |
| 17 | `pdf` | `string` | 否 | 论文 YAML；PDF 完整 URL |
| 18 | `tags` | `array<string>` | 否 | 论文 YAML；人工展示和筛选标签 |
| 19 | `research_directions` | `array<string>` | 否 | 论文 YAML；研究方向 |
| 20 | `research_keywords` | `array<string>` | 否 | 论文 YAML；研究关键词 |
| 21 | `arxiv_categories` | `array<string>` | 否 | 论文 YAML；arXiv 分类 |
| 22 | `arxiv_id` | `string` | 否 | 论文 YAML；不带版本号的 arXiv ID |
| 23 | `citation_count` | `integer` | 否 | 论文 YAML；非负整数 |
| 24 | `citation_source` | `string` | 否 | 论文 YAML；引用数据来源 |
| 25 | `citation_checked_at` | `string` | 否 | 论文 YAML；ISO 8601 日期时间 |
| 26 | `github` | `array<string>` | 否 | 论文 YAML；代码仓库完整 URL 数组 |
| 27 | `rsi_taxonomy` | `object` | 否 | 论文 YAML；结构见 9.3 |
| 28 | `collection_metadata` | `object` | 否 | 论文 YAML；结构见 9.3 |
| 29 | `metadata_sources` | `array<string>` | 否 | 论文 YAML；元信息来源 |
| 30 | `extracted_at` | `string` | 否 | 论文 YAML；ISO 8601 日期时间 |
| 31 | `warnings` | `array<string>` | 否 | 论文 YAML；提取或校验警告 |
| 32 | `slug` | `string` | 是 | 同步阶段生成；当前论文集合中唯一 |
| 33 | `faqs` | `array<FaqDocument>` | 否 | 同步阶段生成；结构见 9.4 |

条件约束：

- 有 arXiv ID 或 DOI 时，应在论文对象中保留对应字段，以维持稳定标识和 FAQ 关联。
- `authors`、`institutions`、`tags`、`research_directions`、`research_keywords`、`arxiv_categories`、`github`、`metadata_sources` 和 `warnings` 必须输出为数组，不能退化为逗号分隔字符串。
- `github` 即使只有一个仓库也使用数组。
- `abstract`、`abstract_zh`、`summary`、`summary_zh` 和 FAQ `content` 都是 JSON 字符串；字符串内部可以包含 Markdown，换行由 JSON 序列化器转义。
- 不输出旧字段 `arxiv_url`、`pdf_url`、`github_links`。
- 不输出仅供 Obsidian 个人使用的额外 YAML 字段。
- 不输出完整论文正文、创新点、局限性、下一步工作和阅读笔记，除非未来单独扩展数据契约。
- 不输出 `paper_key`、`paperIndex`、`paperUrl` 等可以从论文数据或数组位置派生的冗余字段。

### 9.3 嵌套元信息格式

`rsi_taxonomy` 是对象。允许出现以下子字段，每个子字段都是 `array<string>`：

```text
artifact
mode
topology
selection
updater
source
feedback
frequency
scope
```

结构如下：

```json
{
  "artifact": ["Parametric"],
  "mode": ["Offline"],
  "topology": ["Sequential"],
  "selection": ["No validation"],
  "updater": ["Joint"],
  "source": ["LLM feedback"],
  "feedback": ["Score", "Binary"],
  "frequency": ["Batch"],
  "scope": ["General"]
}
```

`collection_metadata` 的结构如下：

| 子字段 | JSON 类型 | 必填 | 含义 |
| --- | --- | --- | --- |
| `collection` | `string` | 父对象存在时是 | 所属合集 |
| `type` | `string` | 否 | 收录类型 |
| `repository` | `string` | 否 | 公开仓库完整 URL |

示例：

```json
{
  "collection": "awesome-rsi",
  "type": "method",
  "repository": "https://github.com/Awesome-RSI/awesome-rsi"
}
```

`repository` 不得是本机绝对路径、`~/` 路径或 `file://` 地址。无法公开的本地路径应在同步时移除，而不是写入 `papers.json`。

### 9.4 FAQ 嵌套格式

每篇论文的 `faqs` 是 FAQ 文档数组。没有 FAQ 时省略整个 `faqs` 字段，不输出空数组。

```text
FaqDocument = {
  source: string,
  title: string,
  questions: Array<FaqQuestion>
}

FaqQuestion = {
  title: string,
  content: string
}
```

`FaqDocument` 字段：

| 字段 | JSON 类型 | 必填 | 含义 |
| --- | --- | --- | --- |
| `source` | `string` | 是 | 相对于仓库根目录的 FAQ 源文件路径，统一使用 `/` 分隔 |
| `title` | `string` | 是 | FAQ 文档标题；源文件未指定时使用 `常见问题` |
| `questions` | `array<FaqQuestion>` | 是 | 已解析的问题数组，至少包含一个问题 |

`FaqQuestion` 字段：

| 字段 | JSON 类型 | 必填 | 含义 |
| --- | --- | --- | --- |
| `title` | `string` | 是 | 问题标题，来源于 FAQ 的二级标题 |
| `content` | `string` | 是 | Markdown 答案，不转为纯文本 |

FAQ 数据只保存拆分后的问题，不重复保存完整 FAQ Markdown。

### 9.5 完整格式示例

以下示例为了展示完整结构而填写了所有可选字段，不代表每篇论文都必须提供全部字段。

```json
[
  {
    "title": "R-Zero: Self-Evolving Reasoning LLM from Zero Data",
    "nickname": "R-Zero",
    "authors": [
      "Chengsong Huang",
      "Wenhao Yu"
    ],
    "institutions": [
      "Tencent AI Seattle Lab",
      "Washington University in St. Louis"
    ],
    "year": 2026,
    "published_at": "2025-08-07T03:38:16Z",
    "updated_at": "2026-02-13T18:53:32Z",
    "collection_added_at": "2026-09-20",
    "venue": "ICLR 2026",
    "publication_status": "accepted",
    "abstract": "Original-language abstract goes here.",
    "abstract_zh": "由人工或 Agent 编写的**中文摘要**。",
    "summary": "Optional English summary goes here.",
    "summary_zh": "论文解决的问题、核心机制，以及方法如何运行。",
    "doi": "10.48550/arXiv.2508.05004",
    "url": "https://arxiv.org/abs/2508.05004v4",
    "pdf": "https://arxiv.org/pdf/2508.05004v4",
    "tags": [
      "RSI",
      "LLM"
    ],
    "research_directions": [
      "Artificial Intelligence",
      "Natural Language Processing"
    ],
    "research_keywords": [
      "Large Language Models",
      "Reasoning",
      "Reinforcement Learning",
      "Self-Evolving Models"
    ],
    "arxiv_categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL"
    ],
    "arxiv_id": "2508.05004",
    "citation_count": 350,
    "citation_source": "OpenAlex",
    "citation_checked_at": "2026-12-21T06:24:57Z",
    "github": [
      "https://github.com/Chengsong-Huang/R-Zero"
    ],
    "rsi_taxonomy": {
      "artifact": [
        "Parametric"
      ],
      "mode": [
        "Offline"
      ],
      "topology": [
        "Sequential"
      ],
      "selection": [
        "No validation"
      ],
      "updater": [
        "Joint"
      ],
      "source": [
        "LLM feedback"
      ],
      "feedback": [
        "Score",
        "Binary"
      ],
      "frequency": [
        "Batch"
      ],
      "scope": [
        "General"
      ]
    },
    "collection_metadata": {
      "collection": "awesome-rsi",
      "type": "method",
      "repository": "https://github.com/Awesome-RSI/awesome-rsi"
    },
    "metadata_sources": [
      "pdf",
      "openalex",
      "arxiv",
      "awesome-rsi"
    ],
    "extracted_at": "2026-12-21T06:24:52Z",
    "warnings": [
      "arXiv 元数据获取失败：未返回该版本的论文信息"
    ],
    "slug": "r-zero-self-evolving-reasoning-llm-from-zero-data",
    "faqs": [
      {
        "source": "faqs/arxiv-2508.05004.md",
        "title": "R-Zero 常见问题",
        "questions": [
          {
            "title": "这个方法需要外部训练数据吗？",
            "content": "不需要。课程由模型自身交互生成。"
          },
          {
            "title": "必须重新训练基础模型吗？",
            "content": "需要更新模型参数，但**不依赖外部人工标注数据**。"
          }
        ]
      }
    ]
  }
]
```

不再生成：

```text
data/faqs.json
data/faq_papers.json
data/paper_slugs.json
```

## 10. HTML 构建设计

只保留一个构建入口：

```bash
python3 scripts/build_pages.py
```

`build_pages.py` 的输入只有：

- `data/papers.json`。
- HTML 模板。
- 静态资源和必要的站点配置。

它负责：

- 渲染论文详情页。
- 渲染 FAQ 问题页。
- 将轻量 FAQ 列表数据内联到 FAQ 列表 HTML。
- 生成或更新 `sitemap.xml`。
- 将页面需要的数据内联到相应 HTML。

它不再负责：

- 读取论文或 FAQ Markdown。
- 解析 YAML。
- 切分 FAQ 问题。
- 校验论文与 FAQ 的关联。
- 生成 slug。
- 生成其他 JSON 索引文件。

## 11. 前端读取方式

目标状态下：

- 论文详情页直接读取论文记录中的 `faqs`。
- FAQ 问题页直接使用已解析的 `questions[].content`。
- FAQ 列表页使用构建阶段内联的轻量数据，不下载完整 `papers.json`。
- 前端不再请求 `data/faqs.json`。
- 前端不再请求 `data/faq_papers.json`。
- 前端不再请求 `data/paper_slugs.json`。
- 前端不再请求 FAQ Markdown 源文件。
- 前端不再重复实现 FAQ 问题切分逻辑。

FAQ 列表的内联数据只需要包含渲染列表所需的信息，例如论文索引、论文名称、问题标题、摘要和页面地址，不包含全部论文元信息。

## 12. 错误处理原则

以下情况应使同步失败：

- YAML 缺少结束分隔线或无法解析。
- YAML 存在重复字段或错误字段类型。
- 论文缺少标题。
- 论文稳定标识重复。
- slug 无法唯一生成。
- FAQ 缺少 `paper` 字段。
- FAQ 没有任何有效问题。
- FAQ 未匹配到论文。
- 同一 FAQ 标识匹配到多篇论文。

错误信息应尽量包含：

```text
文件路径 + 行号或字段名 + 错误原因 + 修复建议
```

## 13. 最终职责边界

| 组件 | 负责 | 不负责 |
| --- | --- | --- |
| Paperflow | 按独立规范创建和强制刷新论文 Markdown | 持续维护笔记、输出 JSON/CSV、处理 FAQ |
| Obsidian | 人工或 Agent 维护论文内容 | 生成网站数据 |
| `sync_papers` | 解析、校验、关联 FAQ、生成 slug、输出统一 JSON | 渲染 HTML |
| `build_pages.py` | 使用统一 JSON 渲染 HTML 和 sitemap | 读取 Markdown、解析 FAQ、生成 JSON |
| 前端 | 展示已处理的数据 | 关联论文、切分 FAQ、加载维护源文件 |

## 14. 验收标准

设计实施后应满足：

- 新增或修改论文和 FAQ 后，只需运行一个同步命令。
- 同步只生成 `data/papers.json` 这一个 JSON 文件。
- FAQ 在同步阶段完成解析并关联到论文。
- 构建阶段不读取任何论文或 FAQ Markdown。
- 同一输入重复同步得到一致的数据快照。
- 任一输入校验失败时，不覆盖已有的 `papers.json`。
- 论文 Markdown 格式与 Paperflow 输出设计文档保持一致。
- 网站不再依赖其他 FAQ 或 slug JSON 索引。
