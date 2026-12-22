---
title: "Continual Harness: Online Adaptation for Self-Improving Foundation Agents"
nickname: "Continual Harness"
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
- "Princeton University"
- "ARISE Foundation"
- "Google DeepMind"
- "Princeton University 2ARISE Foundation 3Google DeepMind ∗Equal contribution."
year: 2026
published_at: "2026-05-11T05:21:33Z"
updated_at: "2026-05-11T05:21:33Z"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Coding harnesses such as Claude Code and OpenHands wrap foundation models with tools, memory, and planning, but no equivalent exists for embodied agents' long-horizon partial-observability decision-making. We first report our Gemini Plays Pokemon (GPP) experiments. With iterative human-in-the-loop harness refinement, GPP became the first AI system to complete Pokemon Blue, Yellow Legacy on hard mode, and Crystal without a lost battle. In the hardest stages, the agent itself began iterating on its strategy through long-context memory, surfacing emergent self-improvement signals alongside human-in-the-loop refinement. Continual Harness removes the human fully from this loop: a reset-free self-improving harness for embodied agents that formalizes and automates what we observed. Starting from only a minimal environment interface, the agent alternates between acting and refining its own prompt, sub-agents, skills, and memory, drawing on any past trajectory data. Prompt-optimization methods require episode resets; Continual Harness adapts online within a single run. On Pokemon Red and Emerald across frontier models, Continual Harness starting from scratch substantially reduces button-press cost relative to the minimalist baseline and recovers a majority of the gap to a hand-engineered expert harness, with capability-dependent gains, despite starting from the same raw interface with no curated knowledge, no hand-crafted tools, and no domain scaffolding. We then close the loop with the model itself: an online process-reward co-learning loop, in which an open-source agent's rollouts through the refining harness are relabeled by a frontier teacher and used to update the model, drives sustained in-game milestone progress on Pokemon Red without resetting the environment between training iterations."
summary: "Refines prompts, subagents, skills, and memory every few environment steps without resetting the episode, and optionally co-learns model weights from process-reward-labeled rollouts."
doi: "10.48550/arXiv.2605.09998"
url: "https://arxiv.org/abs/2605.09998v1"
pdf: "https://arxiv.org/pdf/2605.09998v1"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.LG"
- "cs.AI"
arxiv_id: "2605.09998"
github:
- "https://github.com/NousResearch/hermes-agent"
- "https://github.com/psteinb/openclaw"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

在不重置环境的情况下，每隔若干步根据近期轨迹更新 Prompt、子智能体、技能和记忆，并可利用过程奖励标注的轨迹继续更新模型参数。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
