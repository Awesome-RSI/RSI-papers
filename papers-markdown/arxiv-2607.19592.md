---
title: "Knowledge-Centric Self-Improvement"
nickname: "KSI"
authors:
- "Xuefei Julie Wang"
- "Lauren Hyoseo Yoon"
- "Chengrui Qu"
- "Amanda Zichang Wang"
- "Atharva Sehgal"
- "Eric Mazumdar"
- "Yisong Yue"
institutions:
- "California Institute of Technology"
year: 2026
published_at: "2026-07-21T21:38:39Z"
updated_at: "2026-07-21T21:38:39Z"
collection_added_at: "2026-09-28"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Self-improving AI systems typically treat the agent as the object that improves, by optimizing prompts, workflows, harnesses, or even the agent's own code. This agent-centric view can make improvements expensive to maintain and difficult to transfer, because gains become tied to a particular agent design, task distribution, or adaptation run. We study a complementary paradigm: knowledge-centric self-improvement, in which agents remain generic and disposable while the persistent object is a curated knowledge base that agents can leverage for future tasks. We conduct controlled case studies to operationalize this idea via a simple protocol. Agents attempt one task, then contribute evidence-grounded insights to a shared knowledge base via task-level and cross-task forums, followed by knowledge distillation. Because self-improvement is contained in the knowledge rather than the agent, improvement can be more inspectable, transferable, and portable. Across abstract reasoning, coding, and terminal benchmarks, this protocol improves solve rates while reducing dollar cost relative to agent-centric baselines. The resulting distilled knowledge also transfers to held-out tasks and across LLM families, indicating that the improvement is not merely an LLM- or run-specific behavior. These results support a new view of self-improving agentic systems: progress can be driven primarily by the curated persistent knowledge. Code is available at https://github.com/recursive-knowledge/KSI."
summary: "Keeps task agents disposable while evolving a shared knowledge base through evidence-grounded task forums, cross-task discussion, and distillation into guidance for later agents."
doi: "10.48550/arXiv.2607.19592"
url: "https://arxiv.org/abs/2607.19592v1"
pdf: "https://arxiv.org/pdf/2607.19592v1"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "Knowledge Distillation"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
- "cs.MA"
arxiv_id: "2607.19592"
github:
- "https://github.com/recursive-knowledge/KSI"
- "https://github.com/krafton-ai/KIRA"
- "https://github.com/algorithmicsuperintelligence/openevolve"
- "https://github.com/block/goose"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  updater:
  - "Joint"
  source:
  - "Benchmark"
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Ground truth"
  - "Other"
  frequency:
  - "Trajectory"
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

每次任务使用新的智能体会话，通过有证据支撑的任务讨论、跨任务讨论和知识整理，持续更新供后续智能体使用的共享知识库。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
