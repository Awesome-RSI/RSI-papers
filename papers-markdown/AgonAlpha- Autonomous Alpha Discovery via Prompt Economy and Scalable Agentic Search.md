---
title: "AgonAlpha: Autonomous Alpha Discovery via Prompt Economy and Scalable Agentic Search"
authors:
- "Weicheng Ye"
- "Youran Sun"
- "Xingyu Ren"
- "Shunyao Yu"
- "Chugang Yi"
- "Haizhao Yang"
institutions:
- "The Chinese University of Hong Kong"
- "University of Maryland"
- "Department of Physics, The Chinese University of Hong Kong, Hong Kong SAR, China"
- "Department of Mathematics, University of Maryland, College Park, MD, USA"
- "Department of Computer Science, University of Maryland, College Park, MD, USA Contents"
year: 2026
nickname: "AgonAlpha"
published_at: "2026-08-04T16:00:35Z"
updated_at: "2026-08-04T16:00:35Z"
collection_added_at: "2026-11-12"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: |-
  Language models can propose many plausible trading factors, but an autonomous research system must also allocate its evaluation budget, verify its own evidence, and preserve how each candidate was produced. We present AgonAlpha, an architecture that searches over frozen research artifacts---hypotheses, executable expressions, platform evidence, rationales, and review status---rather than formulas alone. To our knowledge, AgonAlpha is the first alpha-mining system to combine verified artifact search, a fresh-context adversarial reviewer with re-execution and veto authority, and pending-aware parallel budget allocation, together with a complete public evidence trail. Independent deployments on WorldQuant BRAIN produced SPECTACULAR-grade alphas across five users and six model backends, with Fitness reaching 9.50 and Sharpe reaching 3.48, while retaining prompt-to-expression provenance for every submission.
summary: >-
  Searches for trading alphas as a tree of frozen research artifacts—each pairing a hypothesis, executable FASTEXPR formula,
  WorldQuant BRAIN simulation evidence, economic rationale, and review verdict that descendants inherit—allocating lineages
  with pending-aware PW-MCTS while each proposer–reviewer pipeline refines 16 candidates through a halving tournament and
  a fresh-context reviewer audits evidence integrity with re-execution and veto authority.
arxiv_id: "2608.11250"
doi: "10.48550/arXiv.2608.11250"
url: "https://arxiv.org/abs/2608.11250v1"
pdf: "https://arxiv.org/pdf/2608.11250v1"
research_directions:
- "Artificial Intelligence"
- "Multiagent Systems"
- "q-fin.CP"
- "q-fin.PM"
arxiv_categories:
- "cs.AI"
- "cs.MA"
- "q-fin.CP"
- "q-fin.PM"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  - "Other artifact"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Joint"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Trajectory"
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:58:18Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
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
