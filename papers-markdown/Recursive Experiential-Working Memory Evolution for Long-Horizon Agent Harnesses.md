---
title: "Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses"
authors:
- "Zhaochen Yu"
- "Yingcheng Wu"
- "Zhenfei Yin"
- "Kaiyuan Chen"
- "Zhe Zhao"
- "Mengdi Wang"
- "Shuicheng Yan"
- "Ling Yang"
institutions:
- "NUS 2Stanford University 3University of Oxford 4Princeton University https://github.com/Gen-Verse/Recuris Recursive self-improvement\
  \ (RSI) remains hard in long-horizon tasks, where growing histories obscure the task state and misalign skill invocation.\
  \ We introduceRecuris, a recursive Experiential– Working Memory architecture for long-horizon agent harnesses, in which\
  \ Working Memory tracks task progress and guides skill selection from Experiential Memory, grounding skill use in current\
  \ needs rather than the full history. This coupling also turns execution into structured evidence that localizes failures\
  \ to specific memory components. Across tasks, a fixed Meta-Agent turns that evidence into localized, validation-gated updates\
  \ to Skill Memory that reshape execution and yield new evidence, forming abounded recursive memory-evolution loop. Across\
  \ four long-horizon benchmarks and ten models, Recuris improves task success in 35 of the 37 completed model–benchmark pairs,\
  \ carrying frontier models to SOTA-level task success: on\U0001D70F2-Bench it adds+17.8 points toGPT-5.6 Soland +15.6 toClaude\
  \ Opus 5, taking Opus 5 to87.9%, and+16.6/+13.5points on Qwen3.6-27B/35B on SkillFlow. The advantage widens as the interaction\
  \ horizon grows, to+32.2points on the longest tasks, and common long-horizon failures fall by up to80%. These results position\
  \ recursively evolving memory as a scalable foundation for RSI, enabling agents to continuously transform accumulated experience\
  \ into increasingly effective long-horizon behavior. 0 25 50 75 100 Task success on that row's benchmark (%) FRONTIER MODELS\
  \ τ2-Retail Doubao-2.0-Pro GPT-5.6 Sol Claude Opus 5 SkillFlow Doubao-2.0-Pro τ2-Airline GPT-5.6 Sol OPEN-WEIGHT MODELS\
  \ SkillFlow Qwen3.6-27B Qwen3.6-35B τ2-Retail Granite-4.1-3B GPT-OSS-20B Qwen3.6-27B agent alone + Recuris (avg@4) Gain\
  \ Performance from 3B to Frontier Models 58.1 81.4 +23.3 58.3 76.1 +17.8 72.4 87.9 +15.6 34.6 51.4 +16.8 79.0 86.0 +7.0\
  \ 42.2 58.7 +16.6 35.3 48.8 +13.5 9.7 23.0 +13.4 50.6 60.8 +10.2 62.8 71.2 +8.3 ≤ 15 15–18 18–21 21–24 24–31 >31 median\
  \ turns to complete 0 25 50 75 100Task Success (%) +12.5 +20.0 +27.9 +28.7 +25.7 +32.2 Long-Horizon Performance longer tasks,\
  \ larger gains Halluc. completion Omitted writes Zero-write episodes Wrong 1st tool call Error cascades Missed reads 0 25\
  \ 50 75 100 Failure Rate (agent alone = 100) ↓ 86% ↓ 80% ↓ 62% ↓ 44% ↓ 24% ↓ 20% Failure-Mode Reduction Cut by 20–86% Figure\
  \ 1| Recuris improves task success from 3B open-weight models to frontier models. Performance across (i) task success (%),\
  \ (ii) task success by episode length, and (iii) six long-horizon failure modes, each rescaled so the agent alone=100, where\
  \ a bar at 20 is an80%reduction."
year: 2026
published_at: "2026-08-25T17:56:35Z"
updated_at: "2026-08-25T17:56:35Z"
abstract: |-
  Recursive self-improvement (RSI) remains hard in long-horizon tasks, where growing histories obscure the task state and misalign skill invocation. We introduce Recuris, a recursive Experiential-Working Memory architecture for long-horizon agent harnesses, in which Working Memory tracks task progress and guides skill selection from Experiential Memory, grounding skill use in current needs rather than the full history. This coupling also turns execution into structured evidence that localizes failures to specific memory components. Across tasks, a fixed Meta-Agent turns that evidence into localized, validation-gated updates to Skill Memory that reshape execution and yield new evidence, forming a bounded recursive memory-evolution loop. Across four long-horizon benchmarks and ten models, Recuris improves task success in 35 of the 37 completed model-benchmark pairs, carrying frontier models to SOTA-level task success: on tau-bench it adds +17.8 points to GPT-5.6 Sol and +15.6 to Claude Opus 5, taking Opus 5 to 87.9%, and +16.6/+13.5 points on Qwen3.6-27B/35B on SkillFlow. The advantage widens as the interaction horizon grows, to +32.2 points on the longest tasks, and common long-horizon failures fall by up to 80%. These results position recursively evolving memory as a scalable foundation for RSI, enabling agents to continuously transform accumulated experience into increasingly effective long-horizon behavior. Code: https://github.com/Gen-Verse/Recuris
arxiv_id: "2608.24876"
doi: "10.48550/arXiv.2608.24876"
url: "https://arxiv.org/abs/2608.24876v1"
pdf: "https://arxiv.org/pdf/2608.24876v1"
github:
- "https://github.com/Gen-Verse/Recuris"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Self-Evolving Models"
- "recursive self-improvement"
- "skill selection"
- "episodic memory"
- "long-horizon tasks"
- "meta-agents"
- "failure localization"
- "large language models"
- "working memory"
arxiv_categories:
- "cs.AI"
- "cs.CL"
citation_count: 27
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:52Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:46Z"
nickname: "Recuris"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Couples working and experiential memory so long-horizon execution localizes memory failures, then lets a fixed meta-agent
  make validation-gated updates to skill memory.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  - "Offline → Online"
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
  - "Non-score"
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
