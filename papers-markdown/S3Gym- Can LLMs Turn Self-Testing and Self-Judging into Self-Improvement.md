---
title: "S3Gym: Can LLMs Turn Self-Testing and Self-Judging into Self-Improvement?"
authors:
- "Jiajun Shi"
- "Siyuan Tao"
- "Yuhao Wu"
- "Zexuan Wang"
- "Jingyuan Zhang"
- "Jiaheng Liu"
- "Xinping Lei"
- "Xinrong Zhang"
- "Siyuan Fang"
- "Zhewen Tan"
- "Tianle Cai"
- "Junhao Fang"
- "Jiameng Huang"
- "Yueyang Wang"
- "Jinkai Liu"
- "Yuxuan Zhang"
- "Jian Yang"
- "Zhoujun Li"
- "Shen Yan"
- "Wenhao Huang"
- "Ge Zhang"
institutions:
- "ByteDance Seed"
- "M-A-P"
- "TokenWave.AI Full author list in Contributions"
- "University of British Columbia"
year: 2026
published_at: "2026-08-31T17:05:41Z"
updated_at: "2026-08-31T17:05:41Z"
abstract: |-
  Large language models (LLMs) increasingly interact with external environments and accumulate substantial behavioral experience, yet existing agent benchmarks largely evaluate them as fixed policies. It therefore remains unclear whether an agent can actively test its behavior, judge the resulting experience, and use that experience to improve future decisions. We introduce \textbf{S\textsuperscript{3}Gym}, an interactive benchmark for evaluating LLM self-improvement through three coupled capabilities: \textbf{Self-Testing}, \textbf{Self-Judging}, and \textbf{Self-Improvement}. S$^3$Gym separates permissive exploration from strict held-out evaluation and instantiates this protocol in seven text-based games with executable environment verifiers. We evaluate three pathways for incorporating interaction experience: direct History ICL, score-conditioned Summary Memory, and parameter Training. Our experiments reveal that self-improvement is neither automatic nor uniform. Context-level experience improves performance for several model--game pairs, but the most effective pathway depends strongly on the task structure: summaries are beneficial when experience can be compressed into reusable strategic rules, yet often underperform raw history when success depends on precise, state-contingent information. Parameter training produces substantial gains on some tasks, but also exhibits unstable improvement and severe negative transfer on others. These findings show that recognizing successful actions is insufficient; agents must also transform feedback into executable and transferable policies. S$^3$Gym provides a unified framework for diagnosing this process and identifying the bottlenecks that prevent agents from translating interaction experience into reliable self-improvement.
arxiv_id: "2608.31100"
doi: "10.48550/arXiv.2608.31100"
url: "https://arxiv.org/abs/2608.31100v1"
pdf: "https://arxiv.org/pdf/2608.31100v1"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.CL"
citation_count: 4
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-22T09:49:10Z"
metadata_sources:
- "arxiv"
- "pdf"
- "semantic_scholar"
extracted_at: "2026-12-22T09:49:05Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
nickname: "S3Gym"
collection_added_at: "2026-09-15"
tags:
- "Self-Evolution"
- "Memory"
- "Continual Learning"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

S3Gym 评测智能体能否把主动探索和自我判断转化为更好的后续行为。它在七种文本游戏中设置较宽松的探索阶段，以及采用不同随机种子、条件更严格的评估阶段。探索经验可通过完整历史、摘要记忆或参数更新保留下来。探索时由 Agent 自行判断表现，环境验证器的真实评分保留在基准侧；最终评估使用验证器，且评估轨迹不会回流到学习过程。实验比较三种经验复用方式的最终成绩、相对初始模型的提升，以及自我判断是否可靠。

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
