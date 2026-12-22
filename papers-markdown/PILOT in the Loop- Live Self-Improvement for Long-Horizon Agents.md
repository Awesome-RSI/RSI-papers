---
title: "PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents"
authors:
- "Yang Xiao"
- "Yusong Sun"
- "Haoyi Wu"
- "Wenyang Hui"
- "Wen Da"
- "Zhaokai Luo"
- "Mu Chuan"
- "Yao Hu"
- "Wenjie Li"
- "Chengyue Jiang"
year: 2026
published_at: "2026-08-27T02:06:22Z"
updated_at: "2026-08-27T02:06:22Z"
abstract: |-
  Long-horizon agent runs generate experience that can improve both the current run and future work. Most self-improvement methods process this experience only after execution ends, so they cannot redirect the active run or immediately apply and validate lessons learned from it. We argue that self-improvement should instead be live, using emerging experience both to redirect the active run and to update the persistent harness. Existing agent architectures do not fully support this goal. Single-agent self-correction combines task execution and trajectory assessment within one context, while subagent delegation separates execution but typically cannot redirect an active subagent. We present PILOT, a supervisor-worker harness for live self-improvement through two coupled mechanisms: (1) live steering lets a separate supervisor redirect or abort the active worker during execution; and (2) live self-evolution distils procedures and failure modes revealed during execution into reusable skills and memory. Across two frozen backbones and three benchmarks, PILOT ranks first in five of six configurations. On Terminal-Bench 2.0, PILOT outperforms counterpart harnesses by up to 9.8 percentage points. In the self-improvement setting, PILOT gains 14.6 points with GLM-5.1 and 12.4 points with Kimi-K2.6. Mean output tokens fall by 42.9% and 47.4%, while successful evaluations per million output tokens rise by 110.3% and 134.0%, respectively.
arxiv_id: "2608.26530"
doi: "10.48550/arXiv.2608.26530"
url: "https://arxiv.org/abs/2608.26530v1"
pdf: "https://arxiv.org/pdf/2608.26530v1"
github:
- "https://github.com/anomalyco/opencode"
- "https://github.com/harbor-framework/harbor"
- "https://github.com/NousResearch/hermes-agent"
- "https://github.com/SWE-agent/mini-swe-agent"
- "https://github.com/earendil-works/pi"
- "https://github.com/XiaoYang66/Pilot"
research_directions:
- "Artificial Intelligence"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Self-Evolving Models"
- "long-horizon agents"
- "large language models"
- "agent harnesses"
arxiv_categories:
- "cs.AI"
citation_count: 6
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:59Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:52Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "PILOT"
institutions:
- "AllSpark Team"
collection_added_at: "2026-09-28"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  A live supervisor steers active workers and updates reusable skills and memory during execution; successful runs contribute
  their updates to the shared state used in later iterations.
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
  - "No validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "LLM feedback"
  - "Benchmark"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Event"
  - "Batch"
  scope:
  - "General"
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
