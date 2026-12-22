---
title: "HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution"
nickname: "HarnessEvolve"
authors:
- "Wen Jiang"
- "Mingmin Chu"
- "Yimeng Tian"
- "Qianxin Zhang"
- "Haofei Yang"
- "Rui Yang"
- "Yang Liu"
- "Tao Lv"
- "Fangming Li"
institutions:
- "ICT AI Competence Center, Huawei Technologies"
year: 2026
published_at: "2026-09-01T07:31:18Z"
updated_at: "2026-09-01T07:31:18Z"
collection_added_at: "2026-09-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Self-evolving agents advance toward autonomy by optimizing their harness---prompts, skills, tools, and execution logic---based on environmental feedback. This paradigm, however, is hampered by three challenges: \\textit{credit assignment failure}, where terminal success/failure feedback makes it ambiguous which step caused the error; \\textit{shortcut learning}, where agents memorize task-specific patterns rather than acquire generalizable capabilities; and \\textit{catastrophic forgetting}, where unguarded updates degrade previously acquired competence. In this paper, we introduce HarnessEvolve, a self-evolving framework that learns from reference trajectories to achieve reliable agent self-evolution. HarnessEvolve decouples the execution agent from the evolutionary pipeline, assigning execution, evaluation, optimization, and gating to independent agent modules, enabling generalizable and stable harness improvements. Specifically, HarnessEvolve overcomes credit assignment failure by generating reference trajectories (execution paths produced when given the ground-truth answers) and aligning failed executions against them to extract error signals, which are clustered to reveal systematic failure patterns. To prevent shortcut learning and catastrophic forgetting, candidate harness updates must pass two gates: a quality gate that filters data leakage and prompt bloat, and a performance gate that accepts each update if it improves on the current batch without degrading recent batches, with epoch-end validation on a held-out set selecting the best-performing accepted agent snapshot. We conduct extensive experiments on several benchmarks spanning open-domain and enterprise scenarios, using different models and agent frameworks. Results demonstrate that HarnessEvolve consistently outperforms state-of-the-art baselines across all benchmarks and settings, confirming reliability across task domains."
summary: "Compares failed runs with verified reference trajectories to localize root causes, then accepts harness edits only after quality and recent-performance gates."
doi: "10.48550/arXiv.2609.00829"
url: "https://arxiv.org/abs/2609.00829v1"
pdf: "https://arxiv.org/pdf/2609.00829v1"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.LG"
- "cs.AI"
arxiv_id: "2609.00829"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Artifact validation"
  - "Combined metrics"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

把失败轨迹与已验证的参考轨迹对照以定位根因，再让 Harness 修改依次通过质量检查和近期性能门槛。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
