---
title: "SkillRevise: Improving LLM-Authored Agent Skills via Trace-Conditioned Skill Revision"
authors:
- "Yuxuan Liu"
- "Zhaochen Su"
- "Lingyun Xie"
- "Yuhao Zhang"
- "Qing Zong"
- "Jiahe Guo"
- "Zhongwei Xie"
- "Yiyan Ji"
- "Yauwai Yim"
- "Hongyu Luo"
- "Xiyu Ren"
- "Ruan Chenyu"
- "Haoran Li"
- "Yangqiu Song"
institutions:
- "The Hong Kong University of Science and Technology, Hong Kong SAR, China"
- "Harbin Institute of Technology, Harbin, China 3Harbin Institute of Technology, Shenzhen, China"
- "Nanjing University, Nanjing, China 5The University of Hong Kong, Hong Kong SAR, China"
- "Hong Kong University of Science and Technology"
- "Harbin Institute of Technology"
- "Nanjing University"
- "University of Hong Kong"
year: 2026
published_at: "2026-05-31T10:19:13Z"
updated_at: "2026-09-03T18:05:54Z"
abstract: |-
  Agent skills are procedural artifacts that enable LLM agents to execute workflows, verify constraints, and recover from failures. Existing self-evolving methods refine skills using accumulated trajectories. However, they struggle in cold-start settings, where only an initial, imperfect skill is available. Consequently, skill construction defaults to expert authoring or one-shot LLM generation. Expert-authored skills are costly and may not align with how LLM agents actually execute tasks, while one-shot generated skills can be syntactically well formed yet behaviorally weak. To bridge this gap, we propose SkillRevise, an execution-grounded framework designed to iteratively refine these initial skills. SkillRevise diagnoses skill defects from execution evidence, retrieves relevant repair principles from a general memory, and applies execution-anchored edits. By re-executing candidates and measuring empirical utility, it retains the best observed skill within the revision budget. Evaluated across three main benchmarks, two domain-specific studies, and six LLMs, SkillRevise substantially outperforms one-shot baselines, improving the base agent's success rate on SkillsBench from 36.05% to 61.63%. Furthermore, the revised skills transfer across both executors and task environments, suggesting that SkillRevise captures reusable procedural knowledge beyond any single executor. Our code is available at https://github.com/HKUST-KnowComp/skillrevise.
arxiv_id: "2606.01139"
doi: "10.48550/arXiv.2606.01139"
url: "https://arxiv.org/abs/2606.01139v4"
pdf: "https://arxiv.org/pdf/2606.01139v4"
github:
- "https://github.com/HKUST-KnowComp/skillrevise"
research_directions:
- "Artificial Intelligence"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "LLM agents"
- "procedural knowledge"
- "self-evolving agents"
- "skill transfer"
arxiv_categories:
- "cs.AI"
citation_count: 60
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:44:17Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:44:10Z"
nickname: "SkillRevise"
collection_added_at: "2026-09-15"
venue: "Findings of EMNLP 2026"
publication_status: "accepted"
summary: >-
  Diagnoses skill defects from execution traces and verifier feedback, revises the skill with repair principles, and returns
  the best tested candidate within a bounded budget.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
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
  - "Trajectory"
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
