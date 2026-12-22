---
title: "Procedural Graphs: Self-Evolving Execution Structures for LLM Agents"
authors:
- "Yuxing Lu"
- "Yicheng Chen"
- "Shanchan Wu"
- "Sercan Ö. Arık"
institutions:
- "Google"
- "Georgia Institute of Technology"
- "Peking University Large language models are increasingly deployed as agents that plan over long horizons and act through\
  \ externaltools. Mostagentsselectactionsthroughunconstrainedgenerationoveranaccumulatinghistory, leaving implicit the procedural\
  \ knowledge of what to do, in what order, and under which conditions. As trajectories lengthen, agents can lose track of\
  \ their objectives, invoke tools out of order, and repeat unproductive actions. We introduce the Procedural Graph: just\
  \ as a knowledge graph organizes factual knowledge into (entity, relation, entity) triplets forwhat-isquestions, a Procedural\
  \ Graph organizes procedural knowledge into (procedure, relation, procedure) triplets forwhat-to-doquestions. At each decision\
  \ step, the framework localizes the agent’s active node, and a guidance model translates the surrounding subgraph into step-level\
  \ situational guidance that biases the solver’s next action without dictating it. The graph is self-evolving: an LLM refiner\
  \ contrasts failed trajectories with successful ones and edits the graph’s topology and attributes, committing edits that\
  \ preserve or improve held-out validation performance while retaining rejected ones to discourage repetition. Starting from\
  \ a minimal skeleton, the loop builds graphs that match or surpass hand-designed ones. It can also repair a flawed expert\
  \ prior. Across multiple datasets, task types, and LLMs, the Procedural Graph delivers consistent gains over memory-based\
  \ baselines, and self-evolution further improves performance without manual engineering. 1. Introduction Large language\
  \ models (LLMs) are increasingly deployed as autonomous agents that plan over long horizons and act through external tools\
  \ (Qin et al., 2024; Sumers et al., 2023). Most agents make decisions through unconstrained generation conditioned on a\
  \ flat, growing log of prior actions and observations. This places the burden of procedural coherence on free-form generation:\
  \ the agent must identify relevant observations, infer which steps remain, and choose an action that respects their dependencies.\
  \ As trajectories lengthen, agents can lose track of their objectives, invoke tools out of order, and repeat unproductive\
  \ actions. Existing approaches provide procedural structure through textual memory, conditional guidelines, and explicit\
  \ workflows. Memory and self-reflection methods (Shinn et al., 2023; Zhao et al., 2024) record past experience as free-form\
  \ text and retrieve it for reuse in the context. Although these records preserve useful experience, the solver must still\
  \ reconstruct how it applies to the current step and how it constrains the steps that follow. State-conditioned guidelines\
  \ (Fu et al., 2024) provide more targeted advice, but retrieve rules without explicitly connecting successive procedural\
  \ steps. Workflows and state machines (Xiao et al., 2024; Zhang et al., 2023) make those steps explicit and constrain execution,\
  \ but often require manual design. Automated workflow search reduces manual design effort by optimizing workflow structure\
  \ offline (Zhang et al., 2025). The remaining challenge is to combine an editable procedure representation with guidance\
  \ that is conditioned on the agent’s current progress. We argue that an agent needs procedural knowledge that is structured\
  \ enough to steer it away from invalid behavior, flexible enough to preserve reasoning freedom, responsive to its current\
  \ progress, Corresponding author: soarik@google.com arXiv:2609.09153v1 [cs.AI] 8 Sep 2026"
year: 2026
published_at: "2026-09-08T17:59:41Z"
updated_at: "2026-09-08T17:59:41Z"
abstract: |-
  Large language models are increasingly deployed as agents that plan over long horizons and act through external tools. Most agents select actions through unconstrained generation over an accumulating history, leaving implicit the procedural knowledge of what to do, in what order, and under which conditions. As trajectories lengthen, agents can lose track of their objectives, invoke tools out of order, and repeat unproductive actions. We introduce the Procedural Graph: just as a knowledge graph organizes factual knowledge into (entity, relation, entity) triplets for what-is questions, a Procedural Graph organizes procedural knowledge into (procedure, relation, procedure) triplets for what-to-do questions. At each decision step, the framework localizes the agent's active node, and a guidance model translates the surrounding subgraph into step-level situational guidance that biases the solver's next action without dictating it. The graph is self-evolving: an LLM refiner contrasts failed trajectories with successful ones and edits the graph's topology and attributes, committing edits that preserve or improve held-out validation performance while retaining rejected ones to discourage repetition. Starting from a minimal skeleton, the loop builds graphs that match or surpass hand-designed ones. It can also repair a flawed expert prior. Across multiple datasets, task types, and LLMs, the Procedural Graph delivers consistent gains over memory-based baselines, and self-evolution further improves performance without manual engineering.
arxiv_id: "2609.09153"
doi: "10.48550/arXiv.2609.09153"
url: "https://arxiv.org/abs/2609.09153v1"
pdf: "https://arxiv.org/pdf/2609.09153v1"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.MA"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:50:16Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Procedural Graphs"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Builds a procedural graph from successful and failed trajectories, validates graph edits before retaining them, and turns
  relevant subgraphs into step-level guidance for later tasks.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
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
