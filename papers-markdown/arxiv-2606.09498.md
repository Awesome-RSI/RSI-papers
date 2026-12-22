---
title: "Self-Harness: Harnesses That Improve Themselves"
nickname: "Self-Harness"
authors:
- "Hangfan Zhang"
- "Shao Zhang"
- "Kangcong Li"
- "Chen Zhang"
- "Yang Chen"
- "Yiqun Zhang"
- "Lei Bai"
- "Shuyue Hu"
institutions:
- "Shanghai Artificial Intelligence Laboratory"
- "Shanghai Artificial Intelligence Laboratory,{zhanghangfan,zhangshao,hushuyue}@pjlab.org.cn"
year: 2026
published_at: "2026-06-08T13:50:23Z"
updated_at: "2026-08-20T08:48:51Z"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "The performance of LLM-based agents is jointly shaped by their base models and the harnesses that mediate their interaction with the environment. Because different models exhibit distinct behaviors, effective harness design is inherently model-specific. Yet agent harnesses are still largely engineered by human experts, a paradigm that scales poorly as modern LLMs become increasingly diverse and rapidly evolving. In this paper, we introduce Self-Harness, a new paradigm in which an LLM-based agent improves its own operating harness, without relying on human engineers or stronger external agents. We operationalize Self-Harness as an iterative loop with three stages: Weakness Mining, which identifies model-specific failure patterns from execution traces; Harness Proposal, which generates diverse yet minimal harness modifications tied to these failures; and Proposal Validation, which accepts candidate edits only after regression testing. We instantiate Self-Harness across Terminal-Bench-2.0, SWE-bench Verified, and AppWorld using a minimal initial harness and three base models from diverse families: MiniMax M2.5, Qwen3.5-35B-A3B, and GLM-5. Across all nine model--benchmark combinations, every final harness improves both held-in and held-out pass rates, with overall relative gains of up to 132%. Qualitative analyses further show that the retained mechanisms address benchmark-specific bottlenecks in artifact handling and runtime control, software-patch verification, and application-state retrieval. These results suggest a path toward LLM-based agents that are not merely shaped by their harnesses, but can also participate in reshaping them."
summary: "Uses the same fixed model to mine recurring failures, propose bounded edits to its own harness, and merge only candidates that pass held-in and held-out regression tests."
doi: "10.48550/arXiv.2606.09498"
url: "https://arxiv.org/abs/2606.09498v3"
pdf: "https://arxiv.org/pdf/2606.09498v3"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
arxiv_categories:
- "cs.CL"
arxiv_id: "2606.09498"
citation_count: 170
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T06:06:41Z"
github:
- "https://github.com/langchain-ai/deepagents"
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
  - "Combined metrics"
  updater:
  - "Self"
  source:
  - "Benchmark"
  - "Executable verifier"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

由同一个固定模型归纳反复出现的失败，提出对自身 Harness 的局部修改，并只合并通过 held-in 与 held-out 回归测试的候选方案。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
