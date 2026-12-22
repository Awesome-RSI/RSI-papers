---
title: "The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators"
nickname: "Red Queen Gödel Machine"
authors:
- "Alex Iacob"
- "Andrej Jovanović"
- "William F. Shen"
- "Daniel Burkhardt"
- "Meghdad Kurmanji"
- "Nurbek Tastan"
- "Lorenzo Sani"
- "Niccolò Alberto Elia Venanzi"
- "Jiayi Nie"
- "Ambroise Odonnat"
- "Zeyu Cao"
- "Bill Marino"
- "Xinchi Qiu"
- "Rika Antonova"
- "Nicholas D. Lane"
institutions:
- "University of Cambridge"
- "NVIDIA"
- "Flower Labs"
- "Mohamed bin Zayed University of Artificial Intelligence"
- "Inria"
- "University of Cambridge 2NVIDIA 3Flower Labs 4MBZUAI 5Inria *Equal contribution."
year: 2026
published_at: "2026-06-24T18:38:26Z"
updated_at: "2026-10-08T10:42:36Z"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Self-improving agents are state-of-the-art on agentic coding benchmarks, yet their search methods assume a stationary evaluation criterion. This ignores a central feature of evolution: species adapt as their environments change with them. We introduce the Red Queen Gödel Machine (RQGM), an evolutionary framework for recursive self-improvement under non-stationary utilities. This allows learned evaluators to improve alongside the agents they guide. On DeepSWE, the RQGM improves over its fixed-evaluator baseline by adding a complementary agent-as-a-judge code-review signal: a co-evolved reviewer grades coder patches to guide search. At low reasoning effort, the RQGM coder passes 82.1% of held-out tasks against the baseline's 75.0%, and nearly matches the GPT-6 Astra model at high effort. In scientific paper writing and reviewing, and Olympiad-level proof writing and grading, co-evolved evaluators provide an evaluation criterion. Anchored to human IMO grades, a co-evolved grader writes its own milestone rubric and exceeds static baselines at a 3x lower search cost, driving the prover to the best mean score. Since the RQGM can modify the search objective across epochs, it can regularize the search. For example, the RQGM reduces self-preference bias via an additional adversarial objective to discover reviewers equally stringent on AI and human work. Guided by these calibrated reviewers, co-evolved writers reach 1.78x-1.86x higher acceptance rates than the baseline under an agent-as-a-judge panel. The RQGM enables self-improving systems where agents and evaluators recursively bootstrap each other beyond static evaluation."
summary: "Extends archive-based self-improvement so the agent and its utility or evaluator can both evolve, while preserving stable selection within each evaluation epoch."
doi: "10.48550/arXiv.2606.26294"
url: "https://arxiv.org/abs/2606.26294v3"
pdf: "https://arxiv.org/pdf/2606.26294v3"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Multiagent Systems"
- "Neural and Evolutionary Computing"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "self-improving agents"
- "learned evaluation"
- "multi-agent systems"
- "au-"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.MA"
- "cs.NE"
arxiv_id: "2606.26294"
github:
- "https://github.com/SWE-agent/mini-swe-agent"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  frequency:
  - "Batch"
  scope:
  - "General"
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

把档案式自我改进扩展为智能体与效用函数或评价器的共同演化，同时在每个评测 epoch 内保持选择标准稳定。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
