---
title: "Verify by Doing: Co-Evolving Agent Execution and Evaluation without External Feedback"
nickname: "VbD"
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
- "Ant International"
- "Zhejiang University"
- "Ant International 2Zhejiang University"
year: 2026
published_at: "2026-11-11T10:07:09Z"
updated_at: "2026-11-11T10:07:09Z"
collection_added_at: "2026-11-18"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent self-improvement requires feedback about task success, yet external feedback may be unavailable at test time. Agents must then infer success from observable evidence, and incomplete verification can misguide subsequent updates. We introduce Verify by Doing (VbD), a method that co-evolves Actor and Evaluator harnesses within a single task while keeping model weights fixed. The Evaluator actively inspects artifacts and environment state with tools; its findings ground an internal signal for output selection and guide updates to both execution and verification procedures. Proposed Evaluators undergo comparative review on common candidates, while Actor updates require support from their own fresh outputs. Across AutomationBench, $τ^3$ Banking, and selected GDPval tasks, VbD achieves the highest overall scores among the compared methods operating without external feedback, with gains of 3.3, 4.1, and 2.3 percentage points over the strongest baselines on the main backbone. Ablations support the contributions of active verification and Evaluator evolution, and selection from fixed candidate pools shows that improved verification can recover successful outputs without generating new ones."
summary: "Co-evolves an Actor harness and a tool-using Evaluator harness within a single task without external labels: across rounds, the current and proposed Actors generate fresh candidate outputs, the Evaluator actively inspects saved environment states and deliverables with tools and verification scripts to produce scoped findings, a bidirectional reviewer adopts the proposed Evaluator only when both presentation orders favor its report on common candidates, and the retained Evaluator selects the incumbent output and accepts the proposed Actor only when its own fresh output wins both strict comparisons."
doi: "10.48550/arXiv.2611.15276"
url: "https://arxiv.org/abs/2611.15276v1"
pdf: "https://arxiv.org/pdf/2611.15276v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2611.15276"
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

在无外部标准答案的单任务内协同演化执行器（Actor）与可调用工具的评估器（Evaluator）Harness：每轮由当前与候选 Actor 生成新结果，Evaluator 调用工具和验证脚本主动查验环境状态与交付物以形成带作用域的查验结论；双向评审在相同候选上正反序一致认可新报告时采纳候选 Evaluator，保留的 Evaluator 据此选出当前最优输出，且仅在候选 Actor 自身新输出在两轮严格对比中均获胜时采纳该 Actor 更新，查验结论同时指导下一轮两者的提示、评分准则与技能修订。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
