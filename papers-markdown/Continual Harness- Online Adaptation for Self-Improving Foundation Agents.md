---
title: "Continual Harness: Online Adaptation for Self-Improving Foundation Agents"
authors:
- "Seth Karten"
- "Joel Zhang"
- "Tersoo Upaa"
- "Ruirong Feng"
- "Wenzhe Li"
- "Chengshuai Shi"
- "Chi Jin"
- "Kiran Vodrahalli"
institutions:
- "Princeton University 2ARISE Foundation 3Google DeepMind ∗Equal contribution."
year: 2026
published_at: "2026-05-11T05:21:33Z"
updated_at: "2026-05-11T05:21:33Z"
abstract: |-
  Coding harnesses such as Claude Code and OpenHands wrap foundation models with tools, memory, and planning, but no equivalent exists for embodied agents' long-horizon partial-observability decision-making. We first report our Gemini Plays Pokemon (GPP) experiments. With iterative human-in-the-loop harness refinement, GPP became the first AI system to complete Pokemon Blue, Yellow Legacy on hard mode, and Crystal without a lost battle. In the hardest stages, the agent itself began iterating on its strategy through long-context memory, surfacing emergent self-improvement signals alongside human-in-the-loop refinement. Continual Harness removes the human fully from this loop: a reset-free self-improving harness for embodied agents that formalizes and automates what we observed. Starting from only a minimal environment interface, the agent alternates between acting and refining its own prompt, sub-agents, skills, and memory, drawing on any past trajectory data. Prompt-optimization methods require episode resets; Continual Harness adapts online within a single run. On Pokemon Red and Emerald across frontier models, Continual Harness starting from scratch substantially reduces button-press cost relative to the minimalist baseline and recovers a majority of the gap to a hand-engineered expert harness, with capability-dependent gains, despite starting from the same raw interface with no curated knowledge, no hand-crafted tools, and no domain scaffolding. We then close the loop with the model itself: an online process-reward co-learning loop, in which an open-source agent's rollouts through the refining harness are relabeled by a frontier teacher and used to update the model, drives sustained in-game milestone progress on Pokemon Red without resetting the environment between training iterations.
arxiv_id: "2605.09998"
doi: "10.48550/arXiv.2605.09998"
url: "https://arxiv.org/abs/2605.09998v1"
pdf: "https://arxiv.org/pdf/2605.09998v1"
github:
- "https://github.com/NousResearch/hermes-agent"
- "https://github.com/psteinb/openclaw"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Reinforcement Learning in Robotics"
research_keywords:
- "Self-Evolving Models"
- "long-horizon decision-making"
- "online adaptation"
- "partial observability"
- "self-improving agents"
- "prompt optimization"
- "embodied agents"
- "Pokémon games"
- "Claude Code"
arxiv_categories:
- "cs.LG"
- "cs.AI"
citation_count: 101
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:43:31Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:43:22Z"
nickname: "Continual Harness"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Refines prompts, subagents, skills, and memory every few environment steps without resetting the episode, and optionally
  co-learns model weights from process-reward-labeled rollouts.
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Harness code"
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
  - "Self"
  - "Teacher"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Step"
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
