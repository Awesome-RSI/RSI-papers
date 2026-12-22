---
title: "RoboACE: Adversarial Co-Evolution for Robot Self-Improvement"
nickname: "RoboACE"
authors:
- "Delin Zhao"
- "Zhengrong Yue"
- "Junlin He"
- "Yali Wang"
institutions:
- "Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences"
year: 2026
published_at: "2026-11-09T10:29:56Z"
updated_at: "2026-11-09T10:29:56Z"
collection_added_at: "2026-12-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Robot agents can improve reusable skills, planning procedures, and recovery strategies from execution feedback, yet a fixed practice source leaves the search for new weaknesses unchanged. Useful practice depends on the agent's current capabilities, so the procedure that chooses practice must also be revisable. We present RoboACE (Robot Adversarial Co-Evolution), a framework that jointly evolves curriculum and execution harnesses around frozen foundation models. The curriculum harness uses accumulated capability evidence to propose informative challenges, while the execution harness responds with reusable revisions that expand execution capabilities. Alternating updates hold one side fixed as the other changes, and admitted challenges form fixed snapshots for comparing execution revisions. Starting from a compact set of LIBERO practice conditions, the resulting frozen deployment outperforms the evaluated controllers and agent systems across four LIBERO-family panels. On LIBERO-PRO, it reaches 74.0% success, exceeding the initial deployment by 15.0 percentage points and direct execution by its VLA controller by 13.5 points. Case studies document changes to evidence-guided practice selection, drawer-skill grounding, and controller intervention."
summary: "Co-evolves a curriculum harness and an execution harness around frozen foundation models in alternating phases. The curriculum side fixes a snapshot of LIBERO practice that exposes current execution gaps; the execution optimizer then diagnoses failures on it, revises prompts, code skills, tools, and retrievable manuals, and weighs successes, regressions, reuse, and cost before installing a candidate or keeping the stable version."
doi: "10.48550/arXiv.2611.13034"
url: "https://arxiv.org/abs/2611.13034v1"
pdf: "https://arxiv.org/pdf/2611.13034v1"
research_directions:
- "Robotics"
- "Artificial Intelligence"
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.RO"
- "cs.AI"
- "cs.CV"
arxiv_id: "2611.13034"
github:
- "https://github.com/DeLin1001/RoboACE"
- "https://github.com/Physical-Intelligence/openpi"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  - "Graph"
  selection:
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Teacher"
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

围绕冻结的基础模型交替演化课程 Harness 与执行 Harness。课程侧针对当前执行能力的缺口选择 LIBERO 练习并固定为对比快照；随后执行优化器在该快照上诊断失败，修订提示词、代码技能、工具与可检索手册，并权衡成功、退化、复用与成本，再决定安装候选版本或保留稳定版本。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
