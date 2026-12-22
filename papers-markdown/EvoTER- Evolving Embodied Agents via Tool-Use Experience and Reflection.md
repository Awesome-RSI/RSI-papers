---
title: "EvoTER: Evolving Embodied Agents via Tool-Use Experience and Reflection"
authors:
- "Yingting Zhou"
- "Yuyin Zhou"
- "Yongliang Wang"
- "Haoran Li"
- "Dongbin Zhao"
year: 2026
published_at: "2026-11-20T16:28:51Z"
updated_at: "2026-11-20T16:28:51Z"
abstract: |-
  Long-horizon embodied tasks require agents to ground instructions in changing observations, coordinate heterogeneous tools, and recover from failures that can propagate through downstream operations. Although existing LLM-based agents retain experience and refine reusable skills, successful local repairs do not by themselves establish complete-task gains over the current shared procedure library. We present EvoTER, an experience-driven framework that enables embodied agents to self-evolve tool-use skills without updating model parameters. EvoTER operates through a three-role evolution loop: Explorer records tool-use trajectories; Diagnoser distills successful and failed executions into skills for tool selection, parameter computation, postcondition checks, and recovery; and Validator retains candidate revisions only when they improve complete-task success in fresh sessions. In simulation, EvoTER improves overall task success from a pre-evolution baseline of 53.60% to 80.40%. In real-world experiments, simulation initialization reduces the attempts required to acquire short-horizon skills, while continued real-world evolution improves long-horizon success from 20% to 80%-100% across tasks and enables the evolving skill library to incorporate new tool functionality introduced after simulation development. Project page: https://evoter-project.github.io/
arxiv_id: "2611.27797"
doi: "10.48550/arXiv.2611.27797"
url: "https://arxiv.org/abs/2611.27797v1"
pdf: "https://arxiv.org/pdf/2611.27797v1"
research_directions:
- "Robotics"
research_keywords:
- "Large Language Models"
- "Agent-Based Systems"
- "AI-Enabled Robotics"
arxiv_categories:
- "cs.RO"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:58:44Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "EvoTER"
institutions:
- "Institute of Automation, Chinese Academy of Sciences"
- "University of Chinese Academy of Sciences"
collection_added_at: "2026-11-26"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves an embodied agent's observation-grounded tool-use skill library through an Explorer–Diagnoser–Validator loop: Explorer
  logs tool-use trajectories, Diagnoser distills tool-selection, argument-computation scripts, postcondition checks, and recovery
  rules (accessing privileged simulator state only when exploration stagnates), and Validator accepts a revised library only
  when complete-task success improves in fresh sessions using ordinary tools, before transferring and further evolving the
  library on a real robot.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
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
