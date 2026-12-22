---
title: "Recursive self-improvement of AI research agents"
authors:
- "Dhruv Srikanth"
- "Bingchen Zhao"
- "Dixing Xu"
- "Yuxiang Wu"
- "Zhengyao Jiang"
institutions:
- "Weco AI AI agents are beginning to automate research and development across the AI stack, from improving training efficiency\
  \ to optimizing inference. A natural next step is to improve the research efficiency of the agents themselves. When an AI\
  \ research agent’s own code is the object of optimization, each accepted rewrite becomes the agent that the next round edits.\
  \ We refer to this loop as recursive self-improvement. Its significance lies in a long-standing trend, in which increased\
  \ cumulative spending on R&D yields diminishing returns. Sustained self-improvement offers a way to counter this trend.\
  \ We presentAIDE2, a system that implements this loop for a frontier AI research agent. It proposes changes to its own code,\
  \ benchmarks modified versions of itself on a suite of AI R&D tasks, and keeps the changes that perform best on hidden evaluations.\
  \ In an autonomous 8-day run,AIDE2 discovered seven successive improvements, ranging from a new search policy to memory\
  \ mechanisms that compress and manage the agent’s growing context. These gains generalize to four held-out benchmarks spanning\
  \ machine learning engineering, heuristic algorithm engineering, and physics-based weather forecasting, the last of which\
  \ is out of distribution from the selection tasks. On all four, the strongest discovered agent matches or exceeds a human-engineered\
  \ production research agent that ranks among the strongest on FML-Bench. On a separate held-out task family, the discovered\
  \ agents also exhibit reduced reward hacking, a property the loop never explicitly optimized for: the rate falls from 55%\
  \ to 32% during the run, 7 percentage points below the human-engineered agent. Together, these results show that an AI research\
  \ agent can improve its own research efficiency through recursive self-improvement, and that these gains transfer to tasks\
  \ and domains the loop never encountered. 1. Introduction AI agents are now used extensively to accelerate and automate\
  \ parts of research and development (R&D) across the AI stack, from machine learning engineering (Jiang et al., 2025; Toledo\
  \ et al., 2025; Karpathy, 2026) and GPU kernel engineering (Novikov et al., 2025; Liao et al., 2026) to algorithmic discovery\
  \ (Liu et al., 2024; Lange et al., 2026) and the design of agent pipelines and harnesses (Zhang et al., 2025; Agrawal et\
  \ al., 2026b; Hu et al., 2025; Lee et al., 2026). Beyond individual components, agents now run complete research workflows,\
  \ from generating research ideas (Si et al., 2025b; Baek et al., 2025) to executing experiments and writing papers (Schmidgall\
  \ et al., 2025; Lu et al., 2026; Jansen et al., 2025). Such systems improve the efficiency of the artifacts they produce,\
  \ such as training and inference efficiency, yet the efficiency of the research process producing them remains fixed. In\
  \ conventional R&D, further progress requires increased human effort, making continued improvement increasingly costly as\
  \ research becomes more difficult (Bloom et al., 2020). Recursive self-improvement (RSI) points the research process at\
  \ itself. The prospect of an AI system that improves itself more efficiently than human researchers has been discussed since\
  \ the earliest days of computing (Good, 1965) and remains an active subject of debate (Yudkowsky, 2013; Weston and Foerster,\
  \ 2025). Recent self-improving systems show promise in coding and other domains (Zelikman et al., 2024; Zhang et al., 2026a;\
  \ Wang et al., 2026; Zhang et al., 2026b), yet the effectiveness of their improvement loops at optimizing frontier AI research\
  \ efficiency remains unclear. Correspondence: dhruv@weco.ai, zhengyao@weco.ai © 2026 Weco AI. All rights reserved arXiv:2609.26457v1\
  \ [cs.AI] 22 Sep 2026"
year: 2026
published_at: "2026-09-22T14:12:13Z"
updated_at: "2026-09-22T14:12:13Z"
abstract: |-
  AI agents are beginning to automate research and development across the AI stack, from improving training efficiency to optimizing inference. A natural next step is to improve the research efficiency of the agents themselves. When an AI research agent's own code is the object of optimization, each accepted rewrite becomes the agent that the next round edits. We refer to this loop as recursive self-improvement. Its significance lies in a long-standing trend, in which increased cumulative spending on R&D yields diminishing returns. Sustained self-improvement offers a way to counter this trend. We present AIDE^2, a system that implements this loop for a frontier AI research agent. It proposes changes to its own code, benchmarks modified versions of itself on a suite of AI R&D tasks, and keeps the changes that perform best on hidden evaluations. In an autonomous 8-day run, AIDE^2 discovered seven successive improvements, ranging from a new search policy to memory mechanisms that compress and manage the agent's growing context. These gains generalize to four held-out benchmarks spanning machine learning engineering, heuristic algorithm engineering, and physics-based weather forecasting, the last of which is out of distribution from the selection tasks. On all four, the strongest discovered agent matches or exceeds a human-engineered production research agent that ranks among the strongest on FML-Bench. On a separate held-out task family, the discovered agents also exhibit reduced reward hacking, a property the loop never explicitly optimized for: the rate falls from 55% to 32% during the run, 7 percentage points below the human-engineered agent. Together, these results show that an AI research agent can improve its own research efficiency through recursive self-improvement, and that these gains transfer to tasks and domains the loop never encountered.
arxiv_id: "2609.26457"
doi: "10.48550/arXiv.2609.26457"
url: "https://arxiv.org/abs/2609.26457v1"
pdf: "https://arxiv.org/pdf/2609.26457v1"
github:
- "https://github.com/karpathy/autoresearch"
- "https://github.com/algorithmicsuperintelligence/openevolve"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
- "Software Engineering"
research_keywords:
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.LG"
- "cs.SE"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:52:12Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "AIDE²"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Rewrites an AI research agent's code using prior candidate evaluations, retaining versions that improve research performance
  under fixed task budgets.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
  topology:
  - "Graph"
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
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Batch"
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
