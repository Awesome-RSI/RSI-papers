---
title: "SkillFlow:Benchmarking Lifelong Skill Discovery and Evolution for Autonomous Agents"
nickname: "SkillFlow"
authors:
- "Ziao Zhang"
- "Kou Shi"
- "Shiting Huang"
- "Avery Nie"
- "Yu Zeng"
- "Yiming Zhao"
- "Zhen Fang"
- "Qishen Su"
- "Haibo Qiu"
- "Wei Yang"
- "Qingnan Ren"
- "Shun Zou"
- "Wenxuan Huang"
- "Lin Chen"
- "Zehui Chen"
- "Feng Zhao"
institutions:
- "University of Science and Technology of China"
- "University of Toronto"
- "University of Sydney"
- "University of Toronto 3University of Sydney /gl⌢beProject Page"
year: 2026
published_at: "2026-04-19T07:51:46Z"
updated_at: "2026-04-19T07:51:46Z"
collection_added_at: "2026-08-19"
abstract: "As the capability frontier of autonomous agents continues to expand, they are increasingly able to complete specialized tasks through plug-and-play external skills. Yet current benchmarks mostly test whether models can use provided skills, leaving open whether they can discover skills from experience, repair them after failure, and maintain a coherent library over time. We introduce SkillFlow, a benchmark of 166 tasks across 20 families in which task construction within each family follows a Domain-Agnostic Execution Flow (DAEF) that defines an agent workflow framework, allowing these tasks to share a consistent workflow. Agents are evaluated under an Agentic Lifelong Learning protocol in which they begin without skills, solve tasks sequentially within each family, externalize lessons through trajectory- and rubric-driven skill patches, and carry the updated library forward. Experiments reveal a substantial capability gap. For Claude Opus 4.6, lifelong skill evolution improves task success from 62.65% to 71.08% (+8.43 points). However, high skill usage does not necessarily imply high utility: Kimi K2.5 gains only +0.60 points despite 66.87% skill usage, while Qwen-Coder-Next reaches only a 44.58% task completion rate and still regresses relative to the vanilla setting. SkillFlow contributes a structured testbed for this direction and an in-depth empirical analysis of skill discovery, patching, transfer, and their failure modes under lifelong evaluation."
doi: "10.48550/arXiv.2604.17308"
url: "https://arxiv.org/abs/2604.17308v1"
pdf: "https://arxiv.org/pdf/2604.17308v1"
tags:
- "Skill Learning"
- "Continual Learning"
research_directions:
- "Artificial Intelligence"
arxiv_categories:
- "cs.AI"
arxiv_id: "2604.17308"
citation_count: 15
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/ZhangZi-a/SkillFlow"
- "https://github.com/anthropics/claude-code"
- "https://github.com/ComposioHQ/awesome-claude-skills"
- "https://github.com/google-gemini/gemini-cli"
- "https://github.com/harbor-framework/harbor"
- "https://github.com/MoonshotAI/kimi-cli"
- "https://github.com/QwenLM/qwen-code"
- "https://github.com/VoltAgent/awesome-openclaw-skills"
- "https://github.com/anthropics/skills"
- "https://github.com/openai/codex"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  - "Offline"
  - "Offline → Online"
  - "Repeated / iterative"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

随着自主智能体能力边界不断扩展，它们越来越多地借助即插即用的外部技能完成专业任务。现有基准主要检验模型能否使用给定技能，却没有回答智能体能否从经验中发现技能、在失败后修复技能，并长期维护结构一致的技能库。SkillFlow 包含 20 个任务家族、共 166 项任务。每个家族中的任务遵循领域无关执行流（DAEF），从而共享一致工作流。智能体在“智能体终身学习”协议下从无技能状态开始，在每个家族内依次解题，并依据执行轨迹和评分标准把经验写成技能补丁，持续沿用更新后的技能库。Claude Opus 4.6 的任务成功率由 62.65% 提升到 71.08%，但高技能使用率并不等于高效用：Kimi K2.5 的技能使用率达到 66.87%，却只增加 0.60 个百分点；Qwen-Coder-Next 的任务完成率只有 44.58%，甚至低于无技能设置。SkillFlow 为终身场景中的技能发现、修补、迁移及其失败模式提供了结构化试验平台。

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
