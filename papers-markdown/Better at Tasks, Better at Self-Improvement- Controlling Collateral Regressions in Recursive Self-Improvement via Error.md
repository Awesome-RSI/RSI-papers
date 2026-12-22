---
title: "Better at Tasks, Better at Self-Improvement? Controlling Collateral Regressions in Recursive Self-Improvement via\
  \ Error Books"
authors:
- "Yizhuo Li"
- "Hongliang Sun"
- "Bolin Zhang"
- "Yao Zhu"
- "Qingbin Liu"
- "Dianhui Chu"
- "Zhiying Tu"
- "Dianbo Sui"
institutions:
- "Harbin Institute of Technology"
- "Harbin Institute of Technology Beijing Research Institute"
- "Tencent"
year: 2026
nickname: "ErrorBook-RSI"
published_at: "2026-12-10T12:46:28Z"
updated_at: "2026-12-10T12:46:28Z"
collection_added_at: "2026-12-11"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: |-
  Recursive Self-Improvement (RSI) seeks agents that rewrite their own code so that task gains strengthen future self-improvement. Standard evaluations track final task accuracy alone, leaving open whether an improved agent becomes better at improving itself. Auditing HyperAgents (DGM-H) on IMO-GradingBench under same-start controls exposes an asymmetric two-channel failure: the evolved meta-agent raises targeting (93.3% vs. 29.2%) and newly solved items (16.3% vs. 10.5%, p < 0.0001), yet leaves collateral regressions uncontrolled (17.8% vs. 20.1%, above the 13.0% self-noise), causing negative held-out net change. We introduce ErrorBook-RSI, which compiles parent-candidate differences into a two-ledger Error Book separating regressions to fix from gains to keep, runs one surgical repair, and applies a noise-calibrated gate. At the task level (EB-Task), it beats greedy selection on IMO-GradingBench (8 wins, 2 ties, 0 losses; +3.6 pp, p = 0.0039) and cuts regressions by 4.0 pp across three Peer Review generations (p = 0.0039), reaching 64.1% and 77.5% blind accuracy on $M_T$. Applied recursively to evolve domain-agnostic improvers (EB-Meta) solely on Peer Review under a locked budget, it cuts excess loss by nearly 90% vs. $M_0$ on unseen Peer Review parents and transfers zero-shot to IMO-GradingBench (56.7% accuracy, -1.4 pp excess loss). Code is available at https://github.com/zampttt/rsi-recursion-audit.
summary: >-
  Compiles parent–candidate validation differences into a two-ledger Error Book that separates collateral regressions to fix
  from newly solved items to keep, runs one surgical LLM repair call, and gates acceptance on net gain, seed-anchor regression
  bounds, and parent self-noise at both the task-agent level (EB-Task) and the domain-agnostic meta-improver level (EB-Meta).
arxiv_id: "2612.16674"
doi: "10.48550/arXiv.2612.16674"
url: "https://arxiv.org/abs/2612.16674v1"
pdf: "https://arxiv.org/pdf/2612.16674v1"
github:
- "https://github.com/zampttt/rsi-recursion-audit"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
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
