---
title: "SkillRefine: Cross-Source Skill Induction and Execution Validation for LLM Agents in Refinery Planning Software"
nickname: "SkillRefine"
authors:
- "Dongxiao Liu"
- "Boren Zhu"
- "Yuwen Ding"
- "Linghui Li"
- "Lei Li"
- "Xiaoyong Li"
institutions:
- "Beijing University of Posts and Telecommunications"
- "Sinopec Engineering Incorporation"
- "Beijing University of Posts and Telecommunications, Beijing, China"
- "Sinopec Engineering Incorporation, Beijing, China"
year: 2026
published_at: "2026-09-25T01:29:20Z"
updated_at: "2026-09-25T01:29:20Z"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Operating industrial planning software such as AspenTech PIMS (Process Industry Modeling System) requires an LLM agent to combine structural knowledge, procedural knowledge from expert records, and constraints revealed only during execution. These evidence sources are heterogeneous and individually incomplete: documentation describes tables and interfaces but omits task-level coordination, expert CASE records expose multi-table modification patterns without explicit schema grounding, and execution feedback reveals latent constraints only when a plan is executed. We present \\textsc{SkillRefine}, a framework that exploits the Documentation--Practice Gap between documented structure and expert practice to extract candidate coordination patterns, ground them against table definitions and COM specifications, and compile them into progressively disclosed skill packages with provenance. The library is then refined through label-free compliance screening, oracle-based match decomposition over table, row, column, and value dimensions, and signal-conditioned trajectory attribution for localized repair. We evaluate \\textsc{SkillRefine} on PIMS-Bench, a benchmark built from two AspenTech PIMS demonstration models, using disjoint construction and held-out test tasks. On the held-out test set, \\textsc{SkillRefine} achieves absolute component match F1 gains of 14\\%--30\\% across four LLM backbones, with the largest gains on complex multi-table coordination tasks."
summary: "Builds refinery-planning skills from documentation and expert records, then uses execution constraints and reference comparisons to repair skill content and retrieval metadata."
doi: "10.48550/arXiv.2609.30674"
url: "https://arxiv.org/abs/2609.30674v1"
pdf: "https://arxiv.org/pdf/2609.30674v1"
research_directions:
- "Computational Engineering, Finance, and Science"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.CE"
arxiv_id: "2609.30674"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

结合文档与专家操作记录构建炼油规划 Skill，再依据执行约束和参考结果对照，修复技能内容与检索元数据。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
