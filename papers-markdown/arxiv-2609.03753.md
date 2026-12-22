---
title: "SimSkill: A Self-Evolving LLM Agent for Skill and Knowledge Accumulation in Traffic Simulation"
nickname: "SimSkill"
authors:
- "Qi Liu"
- "Qinzheng Wang"
- "Can Li"
- "Yiming Bie"
- "Wanjing Ma"
institutions:
- "Jilin University"
- "Tongji University"
year: 2026
published_at: "2026-09-03T12:23:56Z"
updated_at: "2026-09-11T01:33:19Z"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Cumulative culture enables humans to preserve, reuse, and extend knowledge and skills across experiences and generations. Inspired by this principle, we introduce \\textit{SimSkill}, a self-evolving agent built around the Simulation of Urban MObility (SUMO) traffic simulator. SimSkill continually identifies capability gaps, generates and solves environment-grounded tasks, verifies solutions through an action--critic loop, and consolidates experience into episodic, procedural, and semantic memory. Through autonomous exploration, it builds a library of reusable skills and knowledge spanning major stages of the traffic-simulation workflow. We evaluate SimSkill on two held-out benchmarks across three backbone LLMs, with each result independently verified. It improves verified success by up to 25 percentage points, and ablations show complementary contributions from procedural and semantic memory. Its benefits remain backbone- and budget-dependent, as memory does not improve every model or uniformly reduce inference cost. More broadly, SimSkill illustrates a natural-language-centered design paradigm for LLM-based agent systems. Its high-level control logic, operating principles, and accumulated knowledge are expressed in natural language, while an LLM integrates them with executable tools and code to realize precise and reproducible execution. All code and experimental data are publicly available at https://github.com/qiliuchn/SimSkill-V1."
summary: "Explores traffic-simulation tasks through an action–critic loop and consolidates completed episodes into reusable code skills and linked knowledge pages."
doi: "10.48550/arXiv.2609.03753"
url: "https://arxiv.org/abs/2609.03753v3"
pdf: "https://arxiv.org/pdf/2609.03753v3"
research_directions:
- "Artificial Intelligence"
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "Parameter-Efficient Fine-Tuning"
- "Large language model agents"
- "self-evolving AI systems"
- "continual learning"
- "agent"
arxiv_categories:
- "cs.AI"
- "cs.MA"
arxiv_id: "2609.03753"
github:
- "https://github.com/qiliuchn/SimSkill-V1"
- "https://github.com/karpathy/442a6bf555914893e9891c11519de94f"
- "https://github.com/multica-ai/andrej-karpathy-skills"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

通过执行与评审闭环探索交通仿真任务，再把完成的经历整理为可复用代码 Skill 和相互关联的知识记忆。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
