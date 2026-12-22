---
title: "Evo-Memory: Benchmarking LLM Agent Test-time Learning with Self-Evolving Memory"
authors:
- "Tianxin Wei"
- "Noveen Sachdeva"
- "Benjamin Coleman"
- "Zhankui He"
- "Yuanchen Bei"
- "Xuying Ning"
- "Mengting Ai"
- "Yunzhe Li"
- "Jingrui He"
- "Ed H. Chi"
- "Chi Wang"
- "Shuo Chen"
- "Fernando Pereira"
- "Wang-Cheng Kang"
- "Derek Zhiyuan Cheng"
institutions:
- "University of Illinois Urbana-Champaign"
- "Google DeepMind Statefulness is essential for large language model (LLM) agents to perform long-term planning and problem-solving.\
  \ This makesmemorya critical component, yet its management and evolution remain largelyunderexplored. Existingevaluationsmostlyfocusonstaticconversationalsettings,\
  \ wherememory is passively retrieved from dialogue to answer queries, overlooking the dynamic ability to accumulate and\
  \ reuseexperienceacross evolving task streams. In real-world environments such as interactive problem assistants or embodied\
  \ agents, LLMs are required to handle continuous task streams, yet often fail to learn from accumulated interactions, losing\
  \ valuable contextual insights, a limitation that calls for test-time evolution, where LLMs retrieve, integrate, and update\
  \ memory continuously during deployment. To bridge this gap, we introduce Evo-Memory, a comprehensive streaming benchmark\
  \ and framework for evaluatingself-evolving memoryin LLM agents. Evo-Memory structures datasets into sequential task streams,\
  \ requiring LLMs to search, adapt, and evolve memory after each interaction. We unify and implement over ten representative\
  \ memory modules and evaluate them across 10 diverse multi-turn goal-oriented and single-turn reasoning and QA datasets.\
  \ To better benchmark experience reuse, we provide a baseline method, ExpRAG, for retrieving and utilizing prior experience,\
  \ and further propose ReMem, anaction–think–memory refinepipeline that tightly integrates reasoning, task actions, and memory\
  \ updates to achieve continual improvement. Keywords: LLMs, Agentic Memory, Test-time Learning, Self-evolving Agents, Lifelong\
  \ Intelligence 1. Introduction Large Language Models (LLMs) have rapidly evolved from simple chatbots into capable systems\
  \ that can write code, control browsers, and perform advanced question answering (Comanici et al., 2025). These advances\
  \ have been driven by improving inference, planning, and tool use, as shown by benchmarks emphasizing logical reasoning\
  \ and multi-step actions. Yet a fundamental capability, memory, remains largely underexplored. Memory allows LLMs to maintain\
  \ state across interactions, accumulate experience, and adapt strategies over time. Recent studies have introduced memory\
  \ modules that track dialogue histories through compression, indexing, or retrieval (Maharana et al., 2024), improvingconversational\
  \ recalland personalization. However, most of these systems only reuse static dialogue context rather than learning from\
  \ experience to improve future reasoning or decision-making. Despite these advances, existing LLM memory systems remain\
  \ largely static, retrieving information passively rather than evolving through use. Current evaluations test whether models\
  \ can recall past context but rarely assess their ability toreuse experience. In essence, agents remember what was said\
  \ but not what was learned.Conversational recallretrieves prior facts, whereasexperience reuse abstracts reasoning strategies\
  \ for future tasks. Without such reuse, models repeatedly solve similar problems, as long-term assistants often recall context\
  \ yet fail to adapt across sessions. Corresponding author(s): twei10@illinois.edu ©2026 Google DeepMind. All rights reserved\
  \ arXiv:2511.20857v2 [cs.CL] 18 May 2026"
year: 2025
published_at: "2025-11-25T21:08:07Z"
updated_at: "2026-05-18T16:18:02Z"
abstract: |-
  Statefulness is essential for large language model (LLM) agents to perform long-term planning and problem-solving. This makes memory a critical component, yet its management and evolution remain largely underexplored. Existing evaluations mostly focus on static conversational settings, where memory is passively retrieved from dialogue to answer queries, overlooking the dynamic ability to accumulate and reuse experience across evolving task streams. In real-world environments such as interactive problem assistants or embodied agents, LLMs are required to handle continuous task streams, yet often fail to learn from accumulated interactions, losing valuable contextual insights, a limitation that calls for test-time evolution, where LLMs retrieve, integrate, and update memory continuously during deployment. To bridge this gap, we introduce Evo-Memory, a comprehensive streaming benchmark and framework for evaluating self-evolving memory in LLM agents. Evo-Memory structures datasets into sequential task streams, requiring LLMs to search, adapt, and evolve memory after each interaction. We unify and implement over ten representative memory modules and evaluate them across 10 diverse multi-turn goal-oriented and single-turn reasoning and QA datasets. To better benchmark experience reuse, we provide a baseline method, ExpRAG, for retrieving and utilizing prior experience, and further propose ReMem, an action-think-memory refine pipeline that tightly integrates reasoning, task actions, and memory updates to achieve continual improvement.
arxiv_id: "2511.20857"
doi: "10.48550/arXiv.2511.20857"
url: "https://arxiv.org/abs/2511.20857v2"
pdf: "https://arxiv.org/pdf/2511.20857v2"
github:
- "https://github.com/langchain-ai/langchain"
- "https://github.com/jerryjliu/llama_index"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "Speech and dialogue systems"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "AI Agents"
- "LLMs"
- "Agentic Memory"
- "Test-time Learning"
- "Self-evolving Agents"
- "Lifelong Intelligence"
- "LLM agents"
- "experience reuse"
- "long-term planning"
- "continual learning"
- "memory management"
arxiv_categories:
- "cs.CL"
- "cs.AI"
citation_count: 223
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:41:13Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:41:07Z"
nickname: "Evo-Memory"
collection_added_at: "2026-08-19"
tags:
- "Self-Evolution"
- "Memory"
- "Continual Learning"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  - "Streaming"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

有状态能力对大语言模型智能体的长程规划与问题求解至关重要，因此记忆是关键组件，但如何管理和演化记忆仍缺少研究。现有评测大多集中在静态对话：系统从对话中被动检索记忆来回答问题，却忽视在不断变化的任务流中积累和复用经验的动态能力。在交互式问题助手或具身智能体等现实环境中，大语言模型需要持续处理任务流，却常常无法从累积交互中学习，丢失宝贵的上下文经验。这需要测试时演化，即模型在部署期间不断检索、整合和更新记忆。Evo-Memory 提供一个全面的流式基准与框架，把数据集组织成顺序任务流，要求模型每次交互后搜索、适配并演化记忆。作者统一实现了 10 余种代表性记忆模块，并在 10 个多轮目标导向、单轮推理和问答数据集上评测；还提出经验检索基线 ExpRAG，以及把推理、任务动作和记忆更新紧密结合的 ReMem 流水线。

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
