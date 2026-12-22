---
title: "Verify by Doing: Co-Evolving Agent Execution and Evaluation without External Feedback"
authors:
- "Yitong Lin"
- "Jianda Chen"
- "Yihao Hu"
- "Pan Wang"
- "Hang Wang"
- "Zhihao Wen"
- "Xiaoxue Ren"
- "Wei Wu"
institutions:
- "Ant International 2Zhejiang University"
year: 2026
published_at: "2026-11-11T10:07:09Z"
updated_at: "2026-11-11T10:07:09Z"
abstract: |-
  Agent self-improvement requires feedback about task success, yet external feedback may be unavailable at test time. Agents must then infer success from observable evidence, and incomplete verification can misguide subsequent updates. We introduce Verify by Doing (VbD), a method that co-evolves Actor and Evaluator harnesses within a single task while keeping model weights fixed. The Evaluator actively inspects artifacts and environment state with tools; its findings ground an internal signal for output selection and guide updates to both execution and verification procedures. Proposed Evaluators undergo comparative review on common candidates, while Actor updates require support from their own fresh outputs. Across AutomationBench, $τ^3$ Banking, and selected GDPval tasks, VbD achieves the highest overall scores among the compared methods operating without external feedback, with gains of 3.3, 4.1, and 2.3 percentage points over the strongest baselines on the main backbone. Ablations support the contributions of active verification and Evaluator evolution, and selection from fixed candidate pools shows that improved verification can recover successful outputs without generating new ones.
arxiv_id: "2611.15276"
doi: "10.48550/arXiv.2611.15276"
url: "https://arxiv.org/abs/2611.15276v1"
pdf: "https://arxiv.org/pdf/2611.15276v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:57:14Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "VbD"
collection_added_at: "2026-11-18"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Co-evolves an Actor harness and a tool-using Evaluator harness within a single task without external labels: across rounds,
  the current and proposed Actors generate fresh candidate outputs, the Evaluator actively inspects saved environment states
  and deliverables with tools and verification scripts to produce scoped findings, a bidirectional reviewer adopts the proposed
  Evaluator only when both presentation orders favor its report on common candidates, and the retained Evaluator selects the
  incumbent output and accepts the proposed Actor only when its own fresh output wins both strict comparisons.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Graph"
  selection:
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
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
