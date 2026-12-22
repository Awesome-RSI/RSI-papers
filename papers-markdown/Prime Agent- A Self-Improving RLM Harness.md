---
title: "Prime Agent: A Self-Improving RLM Harness"
authors:
- "Seth Karten"
- "Alex L. Zhang"
- "Kevin Thomas"
- "Sebastian Müller"
- "Elie Bakouch"
- "Daniel Auras"
- "Mika Senghaas"
- "Fares Obeid"
- "Konstantin Dunas"
- "Johannes Hagemann"
- "Sami Jaghouar"
year: 2026
published_at: "2026-08-24T17:54:19Z"
updated_at: "2026-08-24T17:54:19Z"
abstract: |-
  Language models are sequential processors, but long-horizon agency requires external information and computation beyond model weights and active context. Prime Agent is an open-source harness for long-horizon evaluation and coding-agent workflows. A persistent IPython REPL follows the Recursive Language Model abstraction for programmatic context processing and test-time compute, while Continual Harness preserves histories, memories, skills, prompts, and subagent specifications across trajectories. Recursive subagents coordinate through direct agent-to-agent communication, and the Agents View lets humans inspect and manage daemon-backed sessions. Prime Agent standardizes execution, recovery, verification, and resource accounting while leaving strategy construction to the model. This low-friction, expressive membrane prevents harness failures from becoming model failures and pushes measurement toward the model's true maximal underlying capability. Prime Agent raises ARC-AGI-3 RHAE Best@1 from 30% to 95.5% and matches or exceeds native and popular harnesses across long-context coding, GPU-kernel generation, emulator construction, and autonomous nanoGPT speedruns. On Factorio, we find refinement allows for continuous technology progression and dedicated subagents enable parallelized work. Code is available at https://github.com/PrimeIntellect-ai/prime-agent.
arxiv_id: "2608.23552"
doi: "10.48550/arXiv.2608.23552"
url: "https://arxiv.org/abs/2608.23552v1"
pdf: "https://arxiv.org/pdf/2608.23552v1"
github:
- "https://github.com/PrimeIntellect-ai/prime-agent"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Software Engineering"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Self-Evolving Models"
- "resource accounting"
- "coding agents"
- "agent communication"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.SE"
citation_count: 52
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:38Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:34Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "Prime Agent"
institutions:
- "Princeton University"
- "Prime Intellect"
- "Massachusetts Institute of Technology"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  A persistent RLM-style harness that preserves histories, memories, skills, prompts, and subagent specifications across trajectories
  so later work can build on earlier context.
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
  - "Instance result"
  updater:
  - "Self"
  source:
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Step"
  - "Event"
  - "Trajectory"
  scope:
  - "General"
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
