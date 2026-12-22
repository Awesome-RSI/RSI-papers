---
title: "TTSE: A Two-Track Online Self-Evolution Framework"
nickname: "TTSE"
authors:
- "Ruimin Pei"
- "Yongkang Wu"
- "Shangyi Zheng"
- "Yaqing Zhang"
- "Deyang Li"
- "Jianjun Tao"
- "Xinyu Zhang"
- "Xiang Zhang"
institutions:
- "Poisson Lab, Huawei"
year: 2026
published_at: "2026-09-21T08:47:16Z"
updated_at: "2026-09-21T08:47:16Z"
collection_added_at: "2026-09-28"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "As Large Language Model (LLM) agents are applied in continuously interactive environments, driving the evolution of their own capabilities becomes a core problem for achieving long-term autonomy. Currently, environmental knowledge is typically treated as an external fixed input rather than as part of the agent's ongoing evolution. Reinforcement learning methods usually optimize policies through environmental interaction but tend to adapt only to fixed task distributions or single environments. This paper proposes TTSE (Two-Track Self-Evolution), a dual-track online self-evolution framework that separates evolving knowledge into FACT (environmental facts, whose reliability is continuously verified through interaction evidence) and TIP (task-conditioned implementation procedures). From a decision-theoretic perspective, we decompose the agent's excess risk into environment-representation regret and conditional-execution regret, characterize the conditions under which environment-conditioned policies strictly outperform condition-agnostic policies, and bound the downstream risk in terms of FACT identification error and cross-condition mismatch cost. In practice, TTSE's ablation experiments on GDPevo validate the advantage of dual-track evolution. On the classic agent task benchmarks ALFWorld and ScienceWorld, TTSE further demonstrates superior task adaptation. Moreover, TTSE is broadly compatible with existing skill self-evolution methods; combined with the Bayesian-Agent algorithm, a single-track ablation validates the dual-track advantage, substantially improving the aggregate score across the five major domains of SOPBench over three independent repetitions. Finally, on the real end-to-end task benchmark PinchBench, TTSE is integrated into a general agent framework via retrieval-based injection and stably outperforms the baseline across three independent runs."
summary: "Separates environmental facts from conditional procedures, then uses task feedback to retire misleading rules, resolve contradictions, and update both banks for later tasks; evaluated with a dual-track ablation on GDPevo."
doi: "10.48550/arXiv.2609.24289"
url: "https://arxiv.org/abs/2609.24289v1"
pdf: "https://arxiv.org/pdf/2609.24289v1"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "LLM agents"
- "self-evolution"
- "experience memory"
- "dual-track learning"
- "procedural and declarative knowledge"
arxiv_categories:
- "cs.LG"
- "cs.AI"
arxiv_id: "2609.24289"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Benchmark"
  - "Environment"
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

将环境事实与条件化操作方法分别存储，依据任务反馈淘汰误导规则、整理冲突并更新两个规则库，供后续任务使用；在 GDPevo 上进行了双轨设计的消融实验。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
