---
title: "AnchorGUI: Asymmetric Memory for Dual-Scale Learning in GUI Navigation"
nickname: "AnchorGUI"
authors:
- "Shengjie Jin"
- "Zelong Sun"
- "Hengbo Xu"
- "Yanbiao Ma"
- "Zhiwu Lu"
institutions:
- "Renmin University of China"
year: 2026
published_at: "2026-09-14T12:22:26Z"
updated_at: "2026-09-14T12:22:26Z"
collection_added_at: "2026-10-12"
venue: "Computer Vision - ECCV 2026, LNCS 17038, pp. 97-113, Springer (2026)"
publication_status: "accepted"
abstract: "Vision-Language Models (VLMs) enable autonomous GUI navigation, but agents still struggle to process and learn from dense, continuous visual histories. This bottleneck hinders both immediate error correction within a single episode (intra-trial) and experience distillation across multiple attempts (cross-trial). We trace these challenges to an empirical informational asymmetry in GUI navigation: while expected transitions can often be compressed into lightweight textual summaries, unexpected outcomes benefit from preserved screenshots as causal evidence for accurate diagnosis. Building on this insight, we propose AnchorGUI, a unified framework driven by the Cognitive State Anchor (CSA). The CSA acts as a per-step primitive that actively compares expected and observed transitions, converting passive multimodal trajectories into explicit prediction-error signals. These signals orchestrate a dual-scale learning mechanism via an asymmetric memory. For intra-trial correction, a sliding window selectively retains visual evidence for detected mismatches, providing immediate, visually-grounded feedback. For cross-trial distillation, this asymmetric memory focuses the computationally expensive credit assignment search space on likely failure steps. Experiments across four benchmarks validate the effectiveness of our approach. On AndroidWorld, AnchorGUI achieves a 57.3% success rate with a $2.4\\times$ token reduction per step. Furthermore, cross-trial distillation reaches 69.2% success (+11.9% gain), significantly outperforming standard reflection methods while maintaining sub-linear context scaling."
summary: "Turns unexpected GUI outcomes into visual evidence for immediate correction and reusable strategies that help agents avoid repeating mistakes across attempts."
doi: "10.1007/978-3-032-37447-9_6"
url: "https://arxiv.org/abs/2609.15457v1"
pdf: "https://arxiv.org/pdf/2609.15457v1"
research_directions:
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Multimodal Learning"
- "GUI Navigation"
- "Vision-Language Models"
- "Multimodal"
arxiv_categories:
- "cs.CV"
arxiv_id: "2609.15457"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Joint"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Step"
  - "Trajectory"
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

将 GUI 中的意外结果转化为即时纠错所需的视觉证据和可复用策略，帮助 Agent 在后续尝试中避免重复犯错。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
