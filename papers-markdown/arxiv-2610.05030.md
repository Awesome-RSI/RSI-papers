---
title: "EVISKILL: Grounding Skill Evolution in Replayable Evidence"
nickname: "EviSkill"
authors:
- "Yan Zhou"
- "Yili Wang"
- "Yiwei Dai"
- "Qinggang Zhang"
- "Xin Wang"
institutions:
- "Jilin University"
- "School of Artificial Intelligence, Jilin University, Changchun, China"
year: 2026
published_at: "2026-10-04T07:50:39Z"
updated_at: "2026-10-04T07:50:39Z"
collection_added_at: "2026-10-12"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Continual skill evolution enables LLM agents to accumulate and refine reusable procedural knowledge from interaction experience without updating model parameters. Its effectiveness depends on determining not only what to change, but also why a change is justified and when it should become persistent guidance. However, existing experience-driven methods can lose the behavioral evidence and task contexts supporting edits. Moreover, a global validation outcome provides an incomplete judgment of its constituent changes: locally supported corrections may be discarded with a rejected revision, while evidence may require further experience to inform useful updates. To this end, we introduce EVISKILL, an evidence-driven framework that organizes execution observations into Replayable Evidence Cards and synthesizes edits with explicit links to their supporting contexts. Targeted replay verifies these edits through re-execution and provides feedback for correction. Across epochs, EVISKILL preserves evidence and provisionally retains supported edits for further refinement, while global validation governs their incorporation into the final skill. Experiments on three interactive benchmarks across six LLM backbones demonstrate the effectiveness of this approach."
summary: "Grounds skill edits in trace-linked evidence, verifies them through local replay and global validation, and carries supported provisional edits into later evolution rounds."
doi: "10.48550/arXiv.2610.05030"
url: "https://arxiv.org/abs/2610.05030v1"
pdf: "https://arxiv.org/pdf/2610.05030v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
arxiv_id: "2610.05030"
github:
- "https://github.com/Zhouyaner/eviskill"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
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

把 Skill 修改与具体轨迹证据关联，通过局部回放和整体验证检查效果，并将有局部证据支持的待验证修改保留到后续轮次。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
