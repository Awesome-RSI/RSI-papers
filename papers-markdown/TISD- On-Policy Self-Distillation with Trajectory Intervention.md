---
title: "TISD: On-Policy Self-Distillation with Trajectory Intervention"
authors:
- "Taeckyung Lee"
- "Rinat Amankos"
- "Jeonghye Kim"
- "Hyungjun Yoon"
- "Woogyeol Jin"
- "Sung-Ju Lee"
institutions:
- "KAIST {taeckyung, profsj}@kaist.ac.kr project page taeckyung/TISD"
year: 2026
published_at: "2026-09-25T06:37:02Z"
updated_at: "2026-09-25T06:37:02Z"
abstract: |-
  On-policy self-distillation (OPSD) provides dense teacher targets, but evaluates them only along student-sampled rollouts. When the privileged teacher favors an alternative action at a visited prefix, OPSD can provide a target for the branch decision but cannot supervise the successor contexts induced by that action unless the student samples it. This creates a training-time data-collection bottleneck and suggests a different role for teacher-student disagreement: proposing a trajectory branch rather than identifying a sufficient local repair. Our diagnostic framework using controlled token interventions reveals that a teacher-preferred token at peak disagreement can improve student continuation success, while its local corrective value is limited. Motivated by this finding, we introduce a simple branch-regenerate-distill algorithm, Trajectory-Intervention Self-Distillation (TISD). TISD forces a teacher-selected branch action, returns suffix generation to the student, and distills the full trajectory under the privileged-context-conditioned teacher. Across the coding models, TISD improves average Avg@4 over SDPO by 1.2 percentage points. Across the science domains, it improves average Avg@128 by 0.8 points under an equal-step budget and by 0.3 points under an equal-time budget. These results support teacher-guided branching as a way to expose useful successor contexts for self-distillation.
arxiv_id: "2609.30878"
doi: "10.48550/arXiv.2609.30878"
url: "https://arxiv.org/abs/2609.30878v1"
pdf: "https://arxiv.org/pdf/2609.30878v1"
github:
- "https://github.com/taeckyung/TISD"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
arxiv_categories:
- "cs.AI"
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:52:57Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "TISD"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Uses teacher–student disagreement to branch a student rollout, regenerates its continuation, and distills the resulting
  trajectories while updating the teacher from the student.
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Joint"
  source:
  - "Train/dev set"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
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
