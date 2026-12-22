---
title: "Agent Plasticity: Measuring Self-Improvement Through Experience"
authors:
- "Harman Singh"
- "Anton Bakhtin"
- "Rulin Shao"
- "Gabriel Synnaeve"
- "Ilia Kulikov"
- "Rob Fergus"
- "Sanjeev Arora"
- "Kurt Keutzer"
- "Jason Weston"
- "Anuj Mahajan"
- "Anirudh Goyal"
institutions:
- "UC Berkeley"
- "Meta Superintelligence Labs"
- "University of Washington"
- "Princeton University AI agents increasingly operate in environments where they can diagnose failures and improve through\
  \ experience, yet existing evaluations largely measure what an agent can do at a fixed point in time rather than how effectively\
  \ it learns. Evaluating self-improvement requires answering three questions: does future performance improve and generalize\
  \ beyond the interactions that enabled learning; how efficiently are new capabilities acquired; and where does the self-improvement\
  \ process break down? To answer these questions, we study self-improvement in a controlled setting where agents amortize\
  \ past experience into reusable artifacts that are inherited by future instances. At each checkpoint, we measure performance\
  \ on training and held-out environment interactions while accounting for learning cost. Weintroduceagent plasticity, theefficiencywithwhichanagentconvertsexperienceintogainsin\
  \ future held-out performance. Across multiple environments, frontier models exhibit sharply different improvement trajectories\
  \ despite comparable opportunities to learn. Some achieve substantial and persistent gains, while others remain near or\
  \ below their initial performance, and gains within the training regime often transfer only partially to out-of-distribution\
  \ conditions. Endpoint capability and acquisition efficiency also diverge: the agent that ultimately performs best need\
  \ not be the one that improves most efficiently. Tracing failures through the improvement loop further reveals different\
  \ candidate bottlenecks. Agents with low plasticity often fail to reuse relevant artifacts, whereas more plastic agents\
  \ may still fail despite reusing relevant artifacts, pointing to limitations in artifact quality, generalization, or application.\
  \ Evaluating self-improving agents requires measuring not only what they can do, but how effectively they become better\
  \ through experience. Correspondence:Harman Singh (harmans@berkeley.edu), Anirudh Goyal (agi@meta.com) 10−1 100 101 102\
  \ 103 Cumulative learning cost (USD, log scale) 0 20 40 60 80 100Held-out ID score (%) Learning curves: Chess + Go + Hex\
  \ (mean) Claude Fable 5 Claude Opus 5 GPT-5.6 Sol Claude Opus 4.8 GPT-5.5 GPT-5.6 Luna Saturation point Not saturated Fable\
  \ 5Opus 55.6 SolOpus 4.8GPT-5.55.6 Luna 0 100 200 300Psat (pp per $1,000) 57 233 298 14 P (not sat.) Psat = 0 Psat (plasticity\
  \ to saturation) Figure 1 Frontier agents differ widely in how efficiently experience helps them self-improve.(left) Held-out\
  \ ID (in- distribution environment) score against cumulative learning cost. (right) plasticityP sat, i.e., Held-out ID score\
  \ gain up to saturation point (solid stars on the left) per unit of learning cost. See Section 3.4."
year: 2026
published_at: "2026-10-06T17:58:57Z"
updated_at: "2026-10-06T17:58:57Z"
abstract: |-
  AI agents increasingly operate in environments where they can diagnose failures and improve through experience, yet existing evaluations largely measure what an agent can do at a fixed point in time rather than how effectively it learns. Evaluating self-improvement requires answering three questions: does future performance improve and generalize beyond the interactions that enabled learning; how efficiently are new capabilities acquired; and where does the self-improvement process break down? To answer these questions, we study self-improvement in a controlled setting where agents amortize past experience into reusable artifacts that are inherited by future instances. At each checkpoint, we measure performance on training and held-out environment interactions while accounting for learning cost. We introduce agent plasticity, the efficiency with which an agent converts experience into gains in future held-out performance. Across multiple environments, frontier models exhibit sharply different improvement trajectories despite comparable opportunities to learn. Some achieve substantial and persistent gains, while others remain near or below their initial performance, and gains within the training regime often transfer only partially to out-of-distribution conditions. Endpoint capability and acquisition efficiency also diverge: the agent that ultimately performs best need not be the one that improves most efficiently. Tracing failures through the improvement loop further reveals different candidate bottlenecks. Agents with low plasticity often fail to reuse relevant artifacts, whereas more plastic agents may still fail despite reusing relevant artifacts, pointing to limitations in artifact quality, generalization, or application. Evaluating self-improving agents requires measuring not only what they can do, but how effectively they become better through experience.
arxiv_id: "2610.08902"
doi: "10.48550/arXiv.2610.08902"
url: "https://arxiv.org/abs/2610.08902v1"
pdf: "https://arxiv.org/pdf/2610.08902v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
citation_count: 4
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-22T09:54:11Z"
metadata_sources:
- "arxiv"
- "pdf"
- "semantic_scholar"
extracted_at: "2026-12-22T09:54:04Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
nickname: "Agent Plasticity"
collection_added_at: "2026-10-12"
tags:
- "Self-Evolution"
- "Learning Dynamics"
- "Skill Learning"
- "Memory"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  - "Streaming"
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

AI 智能体越来越多地在能够诊断失败、通过经验改进的环境中运行，但现有评测主要衡量智能体在某个固定时点能做什么，而非它学习得有多有效。评测自我改进需要回答三个问题：未来表现是否提升，并能否泛化到学习所依据的交互之外；获取新能力的效率有多高；自我改进过程在哪些环节失效？为回答这些问题，我们在受控设置中研究自我改进：智能体将过去的经验转化为可复用产物，供后续实例继承。在每个检查点，我们衡量训练交互和留出环境交互上的表现，同时记录学习成本。我们提出智能体可塑性（agent plasticity），即智能体将经验转化为未来留出评测表现提升的效率。在多个环境中，即使获得相近的学习机会，前沿模型也呈现出明显不同的改进轨迹。有些模型取得显著且持续的提升，另一些则维持在初始表现附近，甚至低于初始水平；训练设置中的收益往往也只能部分迁移到分布外条件。最终能力和能力获取效率同样存在差异：最终表现最好的智能体，未必改进得最高效。沿改进循环追踪失败，还揭示了不同的潜在瓶颈。可塑性较低的智能体经常无法复用相关产物，而可塑性较高的智能体即使复用了相关产物，仍可能失败，表明产物质量、泛化能力或使用方式存在局限。评测自我改进智能体，不仅要衡量它们能做什么，还要衡量它们通过经验变得更好的效率。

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
