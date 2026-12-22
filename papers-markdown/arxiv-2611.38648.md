---
title: "EvoSkill3D: Benchmarking Skill-Centric Recursive Self-Improvement in 3D Coding Agents"
nickname: "EvoSkill3D"
authors:
- "Bolong Feng"
- "Tianyu He"
- "Pengfei Zhou"
- "Zeyu Liang"
- "Wenbo Yuan"
- "Yihan Ma"
- "Guanfei Duan"
- "Kaixing Li"
- "Ruizhi Qiu"
- "Dakai Wang"
- "Yuanfan Yang"
- "Wei Wang"
- "Wangbo Zhao"
institutions:
- "Shanghai Jiao Tong University"
- "South China University of Technology"
- "National University of Singapore"
- "The Hong Kong University of Science and Technology"
- "Anhui Scivisual Technology Co., Ltd."
- "Jilin University"
- "China University of Mining Technology - Xuzhou"
- "Northeast Forest University"
- "Independent Researcher"
year: 2026
published_at: "2026-11-28T08:43:29Z"
updated_at: "2026-12-01T12:37:40Z"
collection_added_at: "2026-12-04"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Recent advances in LLM-based agents have enabled code-driven 3D modeling. Existing benchmarks evaluate diverse modeling tasks using geometric, structural, and visual metrics. However, they primarily focus on individual task outcomes, leaving skill acquisition from feedback, cross-task transfer, and multi-skill composition largely unexplored. We introduce \\textbf{EvoSkill3D}, a unified benchmark and recursive self-improvement framework for studying skill evolution in 3D coding agents. EvoSkill3D-Bench comprises 1,000 reconstruction tasks organized around five foundational modeling skills, including challenging multi-skill scenarios. By integrating skill-oriented task organization with ground-truth-based evaluation, it provides fine-grained geometric feedback to diagnose modeling deficiencies and guide skill refinement. Building on this design, we develop EvoSkill3D-RSI, an Actor--Evaluator--Evolver framework that enables agents to learn from experience and accumulate reusable skills across tasks. These skills are maintained in a hierarchical Library--Tree--Graph structure to support skill organization, reuse, and cross-skill interaction. To assess these capabilities, EvoSkill3D-Bench further establishes evaluation protocols for skill acquisition, cross-task transfer, and multi-skill composition. Together, EvoSkill3D provides a unified testbed for evaluating and advancing self-improving 3D coding agents."
summary: "Introduces a 1,000-task 3D modeling benchmark and an Actor–Evaluator–Evolver framework for 3D coding agents: density-adaptive surface partitioning supplies localized regional geometry and detail scores for targeted within-task code revisions, while batch reviews consolidate verified modeling procedures, applicability conditions, counterexamples, and executable Python helpers into a hierarchical Library–Tree–Graph skill memory."
doi: "10.48550/arXiv.2611.38648"
url: "https://arxiv.org/abs/2611.38648v2"
pdf: "https://arxiv.org/pdf/2611.38648v2"
research_directions:
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CV"
arxiv_id: "2611.38648"
github:
- "https://github.com/Fabulous1496/EvoSkill3D"
- "https://github.com/FreeCAD/FreeCAD-library"
- "https://github.com/google-deepmind/mujoco_menagerie"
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
  selection:
  - "Artifact validation"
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
  - "Ground truth"
  - "LLM-as-a-judge"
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

提出包含 1,000 个重建任务的 3D 建模基准与 Actor–Evaluator–Evolver 递归自改进框架：通过自适应几何密度分块提供局部区域几何与细节得分以指导当前任务内的针对性代码重修，并在每批次任务复盘后将建模流程、适用条件、反例与可执行 Python 工具函数经语法与依赖校验后沉淀至“库–树–图”三层技能记忆。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
