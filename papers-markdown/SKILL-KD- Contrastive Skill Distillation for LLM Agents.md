---
title: "SKILL-KD: Contrastive Skill Distillation for LLM Agents"
authors:
- "Qiming Shi"
- "Yibo Dou"
- "Jiawen Zhu"
- "Yulong Tao"
- "Linbo Jin"
- "Zhaolu Kang"
- "Yunfan Zhou"
- "Di Weng"
institutions:
- "State Key Lab of CAD&CG, Zhejiang University"
- "School of Software Technology, Zhejiang University"
- "School of Software and Microelectronics, Peking University"
- "Alibaba Group"
year: 2026
published_at: "2026-07-30T11:27:37Z"
updated_at: "2026-10-13T09:38:38Z"
abstract: |-
  Skill-based prompting has become a practical mechanism for improving LLM agents, yet existing methods often treat skills as summaries of the agent's own experience or of successful demonstrations. This creates a mismatch for weaker student agents. A failed trajectory may not reveal the missing knowledge or strategy, while a teacher trajectory may be too implicit to internalize. We propose SKILL-KD, a contrastive skill distillation framework that treats skills as an explicit distillation medium between agents of different capabilities. Given a student failure and the teacher trajectory on the same task, SKILL-KD distills their actionable discrepancy into a textual skill patch, evaluates it by re-running the student, and iteratively refines it when the student still fails. To prevent skill drift from repeated local updates, SKILL-KD maintains trace-linked edit histories and performs Drift-Aware Skill Consolidation to decide whether each patch is added, merged, or skipped. Across five agent benchmarks and two student settings, SKILL-KD consistently improves frozen student agents over fixed-model adaptation baselines.
arxiv_id: "2607.28048"
doi: "10.48550/arXiv.2607.28048"
url: "https://arxiv.org/abs/2607.28048v4"
pdf: "https://arxiv.org/pdf/2607.28048v4"
research_directions:
- "Artificial Intelligence"
- "Domain Adaptation and Few-Shot Learning"
research_keywords:
- "Large Language Models"
- "AI Agents"
- "contrastive learning"
- "LLM agents"
- "teacher-student knowledge transfer"
arxiv_categories:
- "cs.AI"
citation_count: 6
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:46:36Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:46:30Z"
nickname: "SKILL-KD"
collection_added_at: "2026-11-02"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  When a frozen student fails, contrasts its trajectory with a stronger teacher's on the same task to write a skill patch,
  keeps the patch only after the student succeeds on a rerun, and consolidates patches using trace-linked edit histories to
  limit skill drift.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Instance result"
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
  - "Other"
  frequency:
  - "Event"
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
