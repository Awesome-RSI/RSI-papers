---
title: "NovaHarness: Recursive Self-Improvement of Financial Agent Harnesses"
authors:
- "Ziyang He"
- "Yong Hu"
year: 2026
published_at: "2026-12-04T09:57:03Z"
updated_at: "2026-12-04T09:57:03Z"
abstract: |-
  Financial agents are increasingly critical for real-world financial analysis. Their performance depends heavily on the harness orchestrating retrieval and reasoning, but effective harnesses are hard to design by hand. This has motivated recursive self-improvement (RSI) to evolve agent harnesses automatically. Existing harness RSI mostly targets coding, where binary, verifiable outcomes provide a clear feedback signal. However, financial tasks lack such a signal and exhibit high execution variance: across repeated runs of the same task, scores average a 10-point standard deviation, and runs with identical scores differ in token usage by up to 9.24x. This variance complicates attribution and substantially raises the cost of evaluation. To address these challenges, we introduce NovaHarness, evolved financial agent harnesses and the RSI framework that produces them. To diagnose failures, the framework turns this variance into signal by contrasting high- and low-scoring runs of the same task along a financial evidence chain to pinpoint where the harness breaks down. To lower evaluation cost, it tests candidate changes jointly in a randomized on/off pool, randomly toggling each on or off with per-task balance, ideally reducing evaluation runs for K candidates from O(K) to O(1) and deciding eight changes in 62.2% less time than one-by-one testing. Evolved independently on FrontierFinance, FinFIRST, and Hedge-Bench, NovaHarness outperforms Self-Harness by 13.4% on average and surpasses the hand-engineered Finance Agent v2 on all three benchmarks. Beyond benchmark gains, these runs distill actionable takeaways for financial agent harness design. Code is available at https://github.com/NashnovaResearch/NovaHarness .
arxiv_id: "2612.07186"
doi: "10.48550/arXiv.2612.07186"
url: "https://arxiv.org/abs/2612.07186v1"
pdf: "https://arxiv.org/pdf/2612.07186v1"
github:
- "https://github.com/vals-ai/finance-agent-v2,2026"
- "https://github.com/earendil-works/pi,2026"
- "https://github.com/NashnovaResearch/NovaHarness"
- "https://github.com/vals-ai/finance-agent-v2"
- "https://github.com/earendil-works/pi"
research_directions:
- "Computational Engineering, Finance, and Science"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CE"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:59:41Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "NovaHarness"
institutions:
- "NashNova Research"
collection_added_at: "2026-12-10"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves financial agent harnesses by contrasting high- and low-scoring runs (or equal-score high- and low-cost runs) of
  the same task along a seven-link financial evidence chain with executable failure-separation predicates, and evaluates up
  to eight candidate edits jointly in a randomized on/off pool via fixed-effects OLS before two-level non-inferiority, as-of
  cutoff, and permutation-calibrated validation checks merge passing changes.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  - "Combined metrics"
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
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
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
