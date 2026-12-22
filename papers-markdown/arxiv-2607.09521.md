---
title: "SAGEAgent: A Self-Evolving Agent for Cost-Aware Modality Acquisition in Multimodal Survival Prediction"
nickname: "SAGEAgent"
authors:
- "Chongyu Qu"
- "Can Cui"
- "Zhengyi Lu"
- "Junchao Zhu"
- "Tianyuan Yao"
- "Junlin Guo"
- "Juming Xiong"
- "Yanfan Zhu"
- "Yuechen Yang"
- "Bennett A. Landman"
- "Yuankai Huo"
institutions:
- "Vanderbilt University"
- "Vanderbilt University Medical Center"
year: 2026
published_at: "2026-07-10T15:32:11Z"
updated_at: "2026-07-10T15:32:11Z"
collection_added_at: "2026-09-28"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Does every cancer patient truly need a complete diagnostic workup for accurate survival prediction? In multimodal clinical oncology, diagnostic modalities follow a clinically mandated order of escalating burden -- from demographics collected at intake to genomic profiling requiring specialized tissue analysis. Current multimodal survival methods either assume all modalities are available or passively handle missing data, but none actively reason about whether acquiring the next modality is justified for a given patient along this ordered workflow. We formulate this as a sequential decision problem and propose SAGEAgent (Sequential Acquisition Guided by Experience), a self-evolving LLM-based clinical agent that decides which diagnostic modalities to acquire for each patient, balancing predictive accuracy against clinical invasiveness. SAGEAgent reasons about each patient's evolving diagnostic state through clinical tools that translate numerical predictions into text, an episodic memory that retrieves similar past cases, and a semantic memory that accumulates reusable decision patterns from experience. Experiments on a glioma cohort combining TCGA-LGG, TCGA-GBM, and BraTS with four diagnostic modalities demonstrate that SAGEAgent achieves competitive survival prediction accuracy while reducing average acquisition burden by 55%."
summary: "Accumulates decision episodes and periodically revises explicit acquisition rules using cost and uncertainty feedback, improving which diagnostic modalities a frozen agent requests."
doi: "10.48550/arXiv.2607.09521"
url: "https://arxiv.org/abs/2607.09521v1"
pdf: "https://arxiv.org/pdf/2607.09521v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "Multimodal Learning"
- "Modality Acquisition"
- "LLM Agent"
- "Survival Prediction"
arxiv_categories:
- "cs.AI"
arxiv_id: "2607.09521"
github:
- "https://github.com/Chongyu1117/SAGEAgent"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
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

积累检查决策经验，根据成本与不确定性反馈周期性修订显式规则，让参数固定的智能体改进对后续诊断模态的选择。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
