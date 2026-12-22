# Paperflow Markdown 输出设计

## 1. 文档状态

本文定义 Paperflow 的目标输出契约，不表示相关代码已经完成改造。

Paperflow 的核心职责是：

> 提取论文收录元信息，以“一篇论文一个 Markdown 文件”的方式创建 Obsidian 笔记；默认跳过已存在论文，不输出 JSON 或 CSV。

本文是论文 Markdown 文件格式、YAML 字段和 Paperflow 覆盖规则的唯一规范来源。RSI-papers 的同步、FAQ 和网站数据格式由 [RSI-papers 基于 Obsidian 的同步与构建设计](./rsi-papers-obsidian-sync-design.md) 定义。

## 2. 职责边界

### 2.1 Paperflow 负责

- 获取并整理论文收录元信息。
- 将元信息写入严格的 YAML Front Matter。
- 创建论文正文的标准小节模板。
- 每篇论文只创建一个 Markdown 文件。
- 根据稳定论文标识识别已存在论文。
- 在明确强制刷新时更新其管理的 YAML 元信息。
- 报告创建、跳过、刷新和失败结果。

### 2.2 Paperflow 不负责

- 不输出 JSON 或 CSV。
- 不生成 `papers.json`。
- 不生成 `slug`。
- 不解析或关联 FAQ。
- 不维护 `faqs/` 目录。
- 不生成 HTML 或 sitemap。
- 不自动维护人工摘要、核心思路和阅读笔记。
- 不默认覆盖已经存在的论文笔记。

## 3. 输出位置与文件组织

输出目录必须可配置，不在 Paperflow 中硬编码某台机器上的 Obsidian Vault 路径。

目标目录约定为 RSI-papers 仓库的论文同步输入目录：

```text
<Obsidian Vault>/papers-markdown/
```

文件组织规则：

- 每篇论文对应一个 `.md` 文件。
- 文件名用于人工阅读和 Obsidian 展示，不承担唯一标识职责。
- 文件名可以使用论文简称或标题，并进行必要的文件系统字符清理。
- 文件重命名不影响论文身份。
- 是否存在同一论文必须扫描 Front Matter 判断，不能只检查目标文件名。
- Paperflow 只创建论文笔记，不在该目录生成 FAQ 文件。

## 4. 已存在论文的处理

### 4.1 稳定标识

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

DOI 比较前统一转为小写，并移除 `https://doi.org/` 或 `http://doi.org/` 前缀。

### 4.2 默认执行

- 新论文：创建完整 Markdown 笔记。
- 已存在论文：完整跳过，不修改 YAML 和正文。
- 输出跳过结果及对应笔记位置。
- 多个已有文件对应同一稳定标识时，报告重复，不自动合并或覆盖。
- 已存在文件无法解析时，报告错误，不得将其视为不存在后创建另一份笔记。

### 4.3 强制刷新

`--force` 的语义是强制刷新 Paperflow 管理的 YAML 元信息：

- 重新提取并重建其管理的 YAML 字段。
- 保留正文，不删除摘要、核心思路、创新点、局限性和阅读笔记。
- 保留无法识别的额外 YAML 字段。
- 明确提示人工纠正过的受管字段可能被覆盖。
- 整篇笔记重建不属于默认流程；未来如确有需要，应使用独立且语义明确的操作，并要求指定论文或额外确认。

无论默认执行还是强制刷新，都不能因为提取失败而留下空文件或半份文件。

## 5. 最终版论文 Markdown 模板

现有同步逻辑共有 31 个规范论文内容字段。Paperflow 输出格式按以下方式承载：

- 29 个字段可以出现在 YAML Front Matter 中。
- `abstract_zh`、`summary_zh` 分别由正文的“摘要”和“核心思路”承载，不在 YAML 中重复填写。
- `slug`、`faqs` 是下游同步生成字段，Paperflow 不输出。
- 以下是全量结构模板，不代表所有字段必填。Paperflow 只填写能够可靠提取的字段，无法确定的字段直接省略。

```markdown
---
# 基本信息
title: "R-Zero: Self-Evolving Reasoning LLM from Zero Data"
nickname: "R-Zero"
authors:
  - "Chengsong Huang"
  - "Wenhao Yu"
institutions:
  - "Tencent AI Seattle Lab"
  - "Washington University in St. Louis"
year: 2026
published_at: "2025-08-07T03:38:16Z"
updated_at: "2026-02-13T18:53:32Z"
collection_added_at: "2026-09-20"
venue: "ICLR 2026"
publication_status: "accepted"

# 原文摘要与英文总结；没有可靠内容时省略
abstract: |-
  Original-language abstract goes here.
summary: >-
  Optional English summary goes here.

# 标识与链接
arxiv_id: "2508.05004"
doi: "10.48550/arXiv.2508.05004"
url: "https://arxiv.org/abs/2508.05004v4"
pdf: "https://arxiv.org/pdf/2508.05004v4"
github:
  - "https://github.com/Chengsong-Huang/R-Zero"

# 研究分类与主题
tags:
  - "RSI"
  - "LLM"
research_directions:
  - "Artificial Intelligence"
  - "Natural Language Processing"
research_keywords:
  - "Large Language Models"
  - "Reasoning"
  - "Reinforcement Learning"
  - "Self-Evolving Models"
arxiv_categories:
  - "cs.LG"
  - "cs.AI"
  - "cs.CL"
rsi_taxonomy:
  artifact:
    - "Parametric"
  mode:
    - "Offline"
  topology:
    - "Sequential"
  selection:
    - "No validation"
  updater:
    - "Joint"
  source:
    - "LLM feedback"
  feedback:
    - "Score"
    - "Binary"
  frequency:
    - "Batch"
  scope:
    - "General"

# 引用信息
citation_count: 350
citation_source: "OpenAlex"
citation_checked_at: "2026-12-21T06:24:57Z"

# 收录与提取过程信息
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
  - "pdf"
  - "openalex"
  - "arxiv"
  - "awesome-rsi"
extracted_at: "2026-12-21T06:24:52Z"
warnings:
  - "arXiv 元数据获取失败：未返回该版本的论文信息"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

由人工或 Agent 后续整理论文解决的问题、核心机制，以及方法如何运行。Paperflow 不自动覆盖。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
```

## 6. YAML 完整字段清单

| 字段 | YAML 类型 | 要求与含义 |
| --- | --- | --- |
| `title` | 字符串 | 论文完整标题，必填 |
| `nickname` | 字符串 | 论文或方法简称 |
| `authors` | 字符串数组 | 作者姓名，不使用作者对象或逗号分隔字符串 |
| `institutions` | 字符串数组 | 作者机构 |
| `year` | 整数 | 发表或收录年份 |
| `published_at` | 字符串 | 首次发布时间，使用 ISO 8601 格式 |
| `updated_at` | 字符串 | 论文版本更新时间，使用 ISO 8601 格式 |
| `collection_added_at` | 字符串 | 加入合集的日期，使用 `YYYY-MM-DD` |
| `venue` | 字符串 | 会议、期刊或预印本平台 |
| `publication_status` | 字符串 | 例如 `accepted`、`preprint` |
| `abstract` | 多行字符串 | 原文摘要，可选 |
| `summary` | 多行字符串 | 英文总结，可选 |
| `arxiv_id` | 字符串 | 不带版本号的 arXiv ID，作为首选稳定标识 |
| `doi` | 字符串 | 只保存 DOI 本身，不保存 DOI URL 前缀 |
| `url` | 字符串 | 论文主页或 arXiv 摘要页完整 URL |
| `pdf` | 字符串 | 论文 PDF 完整 URL |
| `github` | 字符串数组 | 所有相关代码仓库完整 URL |
| `tags` | 字符串数组 | 展示和筛选标签 |
| `research_directions` | 字符串数组 | 研究方向 |
| `research_keywords` | 字符串数组 | 论文或提取过程提供的研究关键词 |
| `arxiv_categories` | 字符串数组 | 例如 `cs.LG`、`cs.AI` |
| `rsi_taxonomy` | 对象 | RSI 分类体系，各分类值为字符串数组 |
| `citation_count` | 整数 | 引用次数，非负整数 |
| `citation_source` | 字符串 | 引用数据来源，例如 `OpenAlex` |
| `citation_checked_at` | 字符串 | 引用数据检查时间，使用 ISO 8601 格式 |
| `collection_metadata` | 对象 | 收录合集信息 |
| `metadata_sources` | 字符串数组 | 元信息来源，例如 `pdf`、`arxiv`、`openalex` |
| `extracted_at` | 字符串 | Paperflow 提取时间，使用 ISO 8601 格式 |
| `warnings` | 字符串数组 | 提取、校验或补全过程中的警告 |

正文承载的字段：

| 正文小节 | 对应内容 | Paperflow 行为 |
| --- | --- | --- |
| `## 摘要` | 后续生成 `abstract_zh` | 只创建空小节或引导文字，不自动改写 |
| `## 核心思路` | 后续生成 `summary_zh` | 只创建空小节或引导文字，不自动改写 |

Paperflow 不得输出以下字段：

| 字段 | 原因 |
| --- | --- |
| `abstract_zh` | 已由正文“摘要”承载，避免双数据源 |
| `summary_zh` | 已由正文“核心思路”承载，避免双数据源 |
| `slug` | 由下游同步阶段根据完整论文集合生成 |
| `faqs` | 由下游同步阶段解析独立 FAQ 文件生成 |

## 7. 嵌套字段格式

`rsi_taxonomy` 使用以下子字段，全部必须是字符串数组：

```text
artifact、mode、topology、selection、updater、source、feedback、frequency、scope
```

即使某个分类只有一个值，也必须写成数组：

```yaml
rsi_taxonomy:
  artifact:
    - "Parametric"
```

`collection_metadata` 使用以下子字段：

| 子字段 | YAML 类型 | 含义 |
| --- | --- | --- |
| `collection` | 字符串 | 所属合集，例如 `awesome-rsi`；父对象存在时必填 |
| `type` | 字符串 | 收录类型，例如 `method` |
| `repository` | 字符串 | 合集对应的公开仓库 URL，可选 |

`collection_metadata.repository` 不得写入本机绝对路径、`~/` 路径或 `file://` 地址，避免将本机路径传入公开网站数据。

## 8. 去重与规范字段规则

Paperflow 只输出规范字段，不同时保留兼容别名：

| 旧格式或兼容写法 | 最终规范 | 处理规则 |
| --- | --- | --- |
| `arxiv_url` | `url` | 只输出 `url` |
| `pdf_url` | `pdf` | 只输出 `pdf` |
| `github_links` | `github` | 统一为字符串数组，保留全部有效仓库链接 |
| `authors: [{name: ...}]` | `authors: [...]` | 统一为作者姓名字符串数组 |
| 逗号分隔的 `authors` | `authors: [...]` | 输出前拆分为字符串数组 |
| 逗号分隔的 `tags` | `tags: [...]` | 输出前拆分为字符串数组 |
| DOI 完整 URL | `doi` | 去除 HTTP 和 DOI 域名前缀，只保留 DOI 本身 |
| 缺少 `year` | `year` | 可以从 `published_at` 推导，输出为整数 |

需要特别区分：

- `tags` 与 `research_keywords` 不是同义字段。`tags` 偏展示和筛选，`research_keywords` 偏论文原始或提取关键词。
- 不得为了兼容旧逻辑而复制出两份相同的 `tags` 和 `research_keywords`。
- `url` 是论文页面的通用规范字段，即使实际地址是 arXiv 页面，也不再另存 `arxiv_url`。
- `github` 始终使用数组，即使只有一个仓库也不写成字符串。
- `abstract` 与中文摘要不是同一字段，不互相复制。
- `summary` 与中文核心思路不是同一字段，不互相复制。

## 9. YAML 严格约束

采用 JSON 兼容的严格 YAML 子集：

- 只允许字符串、数字、布尔值、空值、数组和对象。
- 禁止重复字段。
- 禁止自定义 YAML 标签和会导致数据类型不稳定的隐式转换。
- `arxiv_id`、DOI、日期和时间统一写成带引号的字符串。
- `year`、`citation_count` 等数值字段必须使用数字。
- `authors`、`institutions`、`tags`、`research_directions`、`research_keywords`、`arxiv_categories`、`github`、`metadata_sources` 和 `warnings` 必须使用字符串数组。
- `rsi_taxonomy` 的分类值必须使用字符串数组。
- 标题等包含冒号的标量应加引号。
- 多行 `abstract`、`summary` 使用 YAML 块字符串。
- 缺失字段直接省略，不使用空字符串、空数组或空对象占位。
- `title` 必填；有 arXiv ID 或 DOI 时必须记录相应字段。
- 不输出无法可靠提取或猜测得到的元信息。

## 10. 创建与刷新安全性

- 新文件应先完成全部提取和格式校验，再一次性写入。
- 写入失败不得留下可被误认为有效论文的半份文件。
- 默认跳过已有论文时，不进行任何格式化重写。
- 强制刷新时，只替换 Paperflow 管理的 Front Matter 字段。
- 强制刷新必须从原始正文字节层面保留 Front Matter 之后的内容，不重新渲染或重排正文 Markdown。
- 额外个人 YAML 字段可以保留，但不得替代规范字段。
- 本机路径、凭据和其他不应公开的信息不得写入公开元信息。

## 11. 与 RSI-papers 的接口

Paperflow 的唯一交付物是符合本文规范的论文 Markdown 文件。

RSI-papers 后续负责：

- 读取论文 YAML。
- 从“摘要”和“核心思路”提取中文内容。
- 解析独立 FAQ 并关联论文。
- 生成唯一 `slug`。
- 生成唯一的 `data/papers.json`。
- 使用统一 JSON 渲染 HTML。

两个项目之间不传递中间 JSON 或 CSV，也不要求 Paperflow 调用 RSI-papers 的同步脚本。

## 12. 验收标准

Paperflow 改造后应满足：

- 每篇论文只输出一个 Markdown 文件。
- 不输出 JSON 或 CSV。
- 输出字段符合本文的规范字段和类型要求。
- 默认根据稳定标识跳过已存在论文，而不是根据文件名重复创建。
- 默认跳过时不修改已有文件的任何内容。
- 强制刷新时保留正文和额外 YAML 字段。
- 不在 YAML 中输出 `abstract_zh`、`summary_zh`、`slug` 或 `faqs`。
- 无法提取的可选字段直接省略，不猜测、不补造。
- 提取或写入失败时不留下半份 Markdown 文件。
