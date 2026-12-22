---
title: "ContinualSkillBench: Can LLM Agents Truly Evolve Their Capabilities?"
authors:
- "Tianyi Guan"
- "Yiding Wang"
- "Haotong Yang"
- "Siyuan Cao"
- "Shirui Liu"
- "Yi Hu"
- "Jiaqi Li"
- "Muhan Zhang"
institutions:
- "Peking University"
- "Beijing Institute for General Artificial Intelligence"
- "Institute for Artiﬁcial Intelligence, Peking University"
year: 2026
nickname: "ContinualSkillBench"
published_at: "2026-08-04T16:15:02Z"
updated_at: "2026-10-15T07:33:16Z"
collection_added_at: "2026-08-19"
abstract: |-
  Modern agent frameworks equip large language models with external skill libraries to solve complex tasks. However, it remains unclear whether these systems can effectively evolve their skills and whether the resulting skills improve task-solving capabilities. To bridge this gap, we introduce ContinualSkillBench, a dynamic evaluation framework for in-context continual skill learning. It covers five domains, each with 100 tasks ordered by difficulty and opportunities for skill transfer. Our experiments show that sequential execution generally improves performance, but the gains vary substantially across models and domains. Moreover, across two models and three domains, retaining context and feedback without skill maintenance yields nearly the same mean performance as maintaining an explicit skill library. Explicit skills nevertheless provide selective benefits for tasks requiring reusable procedures or precise outputs. We further find that the weaker model (GPT-4o) accumulates more skills but reuses them less often, suggesting difficulty consolidating task-specific experience into reusable procedures. These findings show that current in-context skill evolution mechanisms can support continual adaptation, but still struggle to consistently consolidate experience into robust and transferable skills.
arxiv_id: "2608.03874"
doi: "10.48550/arXiv.2608.03874"
url: "https://arxiv.org/abs/2608.03874v3"
pdf: "https://arxiv.org/pdf/2608.03874v3"
github:
- "https://github.com/anthropics/claude-code"
- "https://github.com/project-numina/aimo-progress-prize](https:"
- "https://github.com/gtynnn060110-hash/continual-skill-bench-final"
- "https://github.com/harbor-framework/harbor"
- "https://github.com/openai/codex"
tags:
- "Skill Learning"
- "Continual Learning"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  - "Curriculum"
  - "Streaming"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:58:18Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
---

## 摘要

现代智能体框架常借助外部技能库完成复杂任务，但这些系统能否有效演化技能，以及演化后的技能是否真的提升任务能力，仍不明确。ContinualSkillBench 是一个用于上下文内持续技能学习的动态评测框架，覆盖 5 个代表性领域；每个领域包含 100 个相互关联的子任务，按难度递增排列，并提供跨任务复用技能的机会。实验显示，顺序执行通常能提高表现，但增益会随模型和领域显著变化。平均而言，普通上下文学习与显式维护技能的效果相近，说明不少改进来自对既往上下文和反馈的适应，而非真正抽象出可复用技能。尽管如此，显式技能仍能帮助那些依赖可复用流程或精确输出的任务。能力较弱的模型往往会积累更多、更碎片化的任务专用技能。总体上，现有上下文内技能演化可以支持持续适应，却仍难以稳定地将经验整合成稳健、可迁移的技能。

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
