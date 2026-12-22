---
title: "From VLM Planners to Robotic Agents: Self-Evolving Harnesses for History-Dependent Manipulation"
authors:
- "Tingwen Du"
- "Haoyu Guo"
- "Hanxue Zhang"
- "Xuanxu Wang"
- "Junting Dong"
- "Chao Gao"
- "Mingfei Han"
- "Tao Lu"
- "Mulin Yu"
- "Chunhua Shen"
- "Xiaojun Chang"
- "Zhihui Li"
institutions:
- "University of Science and Technology of China"
- "Shanghai Artificial Intelligence Laboratory 3Shanghai Jiao Tong University"
- "Mohamed bin Zayed University of Artificial Intelligence 5Zhejiang University"
year: 2026
published_at: "2026-10-21T10:49:49Z"
updated_at: "2026-11-25T17:14:40Z"
abstract: |-
  Vision-language-action (VLA) models achieve strong performance across embodied manipulation tasks by unifying visual understanding, language conditioning, and action generation. However, long-horizon tasks can involve non-Markovian dependencies: successful decisions may require retaining task progress and past interaction outcomes, while partial observability and execution errors compound over time. Existing work has begun to address these challenges by augmenting foundation-model policies with memory and by introducing hierarchical architectures that separate high-level planning from low-level execution. We organize the high-level VLM as a robotic agent through an editable harness to maintain task context and improve planning through execution experience. We instantiate this approach as SERA (Self-Evolving Robotic Agent), with a fixed VLA executor providing low-level control. The harness maintains and updates task context using observations and execution feedback to guide subsequent planning. In simulation, self-evolution uses environment rollouts to propose and evaluate harness revisions, with the selected configuration fixed before held-out testing. On RoboMME, SERA achieves 51.38% overall success with autonomous selection, compared with 44.38% without self-evolution. We also evaluate history-dependent real robot tasks with human-reviewed harness corrections. Our exploration suggests that agentic planning is a promising direction for history-dependent robotic manipulation.
arxiv_id: "2610.29560"
doi: "10.48550/arXiv.2610.29560"
url: "https://arxiv.org/abs/2610.29560v2"
pdf: "https://arxiv.org/pdf/2610.29560v2"
research_directions:
- "Robotics"
research_keywords:
- "Self-Evolving Models"
- "Multimodal Learning"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.RO"
citation_count: 14
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-22T09:55:37Z"
metadata_sources:
- "arxiv"
- "pdf"
- "semantic_scholar"
extracted_at: "2026-12-22T09:55:24Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
nickname: "SERA"
collection_added_at: "2026-12-03"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Organizes a high-level VLM planner as an agent in an editable harness around a fixed VLA executor, where the planner rewrites
  a bounded task-progress summary from observations and execution feedback at every planning round, and evolves the harness
  before testing: an analysis agent diagnoses failed RoboMME rollouts, a revision agent proposes task-scoped planning guidance,
  assessment criteria, and registered control rules, and a verifier compares candidate rollouts with cached baseline outcomes
  on development and fresh-validation panels before the selected configuration is frozen; real-robot corrections are adopted
  after human review.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  - "Human"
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
