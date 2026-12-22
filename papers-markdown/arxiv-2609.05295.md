---
title: "RISE: Recursive Improvement via Self-Extrapolating Policy Distillation"
nickname: "RISE"
authors:
- "Yang Li"
- "Semih Yavuz"
- "Shafiq Joty"
institutions:
- "Salesforce AI Research"
year: 2026
published_at: "2026-09-04T15:47:51Z"
updated_at: "2026-09-04T15:47:51Z"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "On-policy distillation (OPD) provides dense, per-token supervision for language model post-training, but its effectiveness is bottlenecked by teacher quality: external teachers suffer from distribution mismatch, while self-distillation with privileged conditioning is limited by in-context learning capacity. We propose \\textbf{RISE} (\\textbf{R}ecursive \\textbf{I}mprovement via \\textbf{S}elf-\\textbf{E}xtrapolating Policy Distillation), which constructs a synthetic teacher directly from the model's own RLVR training trajectory. By extrapolating the displacement between the current checkpoint and a trailing anchor---in parameter space or output logit space---RISE converts a sparse outcome-induced parameter update into a dense token-level target, without any external model or privileged conditioning. RISE combines RLVR and OPD in a complementary loop: outcome rewards ground the extrapolation toward correct reasoning, while the extrapolated teacher refines token-level decisions. Moreover, since the teacher is refreshed every iteration as the student improves, distillation becomes a recursive improvement mechanism rather than a one-shot compression step. Experiments spanning mathematical reasoning, multi-domain STEM, code generation, and multi-turn agentic tasks show that RISE outperforms RLVR-only training and on-policy self-distillation across all settings."
summary: "Alternates verifiable-reward training with distillation from a teacher extrapolated from its own checkpoints, refreshing the teacher as the student improves."
doi: "10.48550/arXiv.2609.05295"
url: "https://arxiv.org/abs/2609.05295v1"
pdf: "https://arxiv.org/pdf/2609.05295v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Reasoning"
- "Reinforcement Learning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2609.05295"
github:
- "https://github.com/XiaomiMiMo/MiMo-V2-Flash"
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "No validation"
  updater:
  - "Self"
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
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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

交替进行可验证奖励训练和自蒸馏，用自身检查点的变化方向外推构造教师，并随学生更新不断刷新教师。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
