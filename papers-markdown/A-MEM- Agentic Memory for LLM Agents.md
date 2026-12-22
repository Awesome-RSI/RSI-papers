---
title: "A-MEM: Agentic Memory for LLM Agents"
authors:
- "Wujiang Xu"
- "Zujie Liang"
- "Kai Mei"
- "Hang Gao"
- "Juntao Tan"
- "Yongfeng Zhang"
institutions:
- "Rutgers University 2Independent Researcher 3AIOS Foundation"
- "Rutgers, The State University of New Jersey"
- "Ant Group (China)"
- "Salesforce (United States)"
year: 2025
published_at: "2025-02-17T18:36:14Z"
updated_at: "2025-10-08T01:46:37Z"
abstract: |-
  While large language model (LLM) agents can effectively use external tools for complex real-world tasks, they require memory systems to leverage historical experiences. Current memory systems enable basic storage and retrieval but lack sophisticated memory organization, despite recent attempts to incorporate graph databases. Moreover, these systems' fixed operations and structures limit their adaptability across diverse tasks. To address this limitation, this paper proposes a novel agentic memory system for LLM agents that can dynamically organize memories in an agentic way. Following the basic principles of the Zettelkasten method, we designed our memory system to create interconnected knowledge networks through dynamic indexing and linking. When a new memory is added, we generate a comprehensive note containing multiple structured attributes, including contextual descriptions, keywords, and tags. The system then analyzes historical memories to identify relevant connections, establishing links where meaningful similarities exist. Additionally, this process enables memory evolution - as new memories are integrated, they can trigger updates to the contextual representations and attributes of existing historical memories, allowing the memory network to continuously refine its understanding. Our approach combines the structured organization principles of Zettelkasten with the flexibility of agent-driven decision making, allowing for more adaptive and context-aware memory management. Empirical experiments on six foundation models show superior improvement against existing SOTA baselines. The source code for evaluating performance is available at https://github.com/WujiangXu/A-mem, while the source code of the agentic memory system is available at https://github.com/WujiangXu/A-mem-sys.
arxiv_id: "2502.12110"
doi: "10.48550/arXiv.2502.12110"
url: "https://arxiv.org/abs/2502.12110v11"
pdf: "https://arxiv.org/pdf/2502.12110v11"
github:
- "https://github.com/WujiangXu/AgenticMemory"
- "https://github.com/WujiangXu/A-mem-sys"
- "https://github.com/ollama/ollama"
- "https://github.com/BerriAI/litellm"
- "https://github.com/mem0ai/mem0"
- "https://github.com/huggingface/smolagents"
research_directions:
- "Natural Language Processing"
- "Human-Computer Interaction"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Large Language Models"
- "AI Agents"
- "LLM agents"
- "agentic memory"
- "evolution of memory"
- "knowledge networks"
- "memory organization"
- "dynamic indexing"
- "knowledge representation"
- "memory management"
arxiv_categories:
- "cs.CL"
- "cs.HC"
citation_count: 2080
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:39:21Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:39:15Z"
nickname: "A-MEM"
collection_added_at: "2026-08-31"
venue: "NeurIPS 2025"
publication_status: "accepted"
summary: >-
  Turns each new memory into a structured note and lets it revise summaries, attributes, and links of related historical memories
  in a Zettelkasten-style graph.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "LLM feedback"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Event"
  scope:
  - "General"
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
