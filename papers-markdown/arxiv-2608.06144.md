---
title: "FinEvo-Bench: A Longitudinal Benchmark for Self-Evolving Agents in Professional Financial Workflows"
nickname: "FinEvo-Bench"
authors:
- "Bo Deng"
- "Kang Zhou"
- "Lifan Guo"
- "Chongyang Tao"
- "Xuanren Chen"
- "Chenggang Xie"
- "Renzhao Liang"
- "Feng Chen"
- "Chi Zhang"
institutions:
- "Beihang University"
- "Qwen DianJin Team, Alibaba Cloud Computing"
- "Beihang University 2Qwen DianJin Team, Alibaba Cloud Computing"
year: 2026
published_at: "2026-08-06T15:14:54Z"
updated_at: "2026-10-01T14:14:56Z"
collection_added_at: "2026-08-19"
abstract: "Agents used over time encounter recurring professional work: each case requires different evidence and judgment, while the underlying workflow can be reused. Benchmarks built from independent tasks cannot reveal whether an agent turns earlier experience into better procedures for later cases. We introduce FinEvo-Bench, a longitudinal benchmark designed around this structure. It contains 120 open-ended tasks drawn from real cases across 20 business scenes in six financial domains. Each scene contains six substantively different cases that share a professional workflow and an expert-authored rubric for task quality and financial compliance. Constructing and validating the benchmark required approximately 1,200 person-hours. Finance provides a natural test bed because recurring analyses apply shared professional and compliance requirements to heterogeneous inputs, producing case-specific analyses and conclusions. We evaluate four self-evolving agent scaffolds with Qwen3.7-Max on three independently shuffled, globally interleaved task streams. A Claude Code rubric judge backed by Claude Opus~4.6 evaluates all outputs, and paired state-reset controls estimate each scaffold's gain from retained experience. Evolving runs score 9.33--19.37 points higher and trigger 0.12--0.44 fewer compliance issues per task than their paired controls. Paired score gains at within-scene ranks~4--6 exceed those at ranks~1--3 by 6.10--8.70 points. FinEvo-Bench measures whether retained experience improves later professional work under continued use."
doi: "10.48550/arXiv.2608.06144"
url: "https://arxiv.org/abs/2608.06144v2"
pdf: "https://arxiv.org/pdf/2608.06144v2"
tags:
- "Self-Evolution"
- "Finance & Business"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2608.06144"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
  - "Memory"
  mode:
  - "Online"
  - "Random order"
  - "Streaming"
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

多数智能体基准将任务彼此独立地评测，无法判断一个任务中的经验是否能帮助后续任务；已有自我演化基准也很少同时覆盖专业工作流、开放式交付物和多维评测。FinEvo-Bench 包含 120 个基于真实案例的任务，覆盖六个金融领域中的 20 类业务场景。机构提供的专业流程界定操作与约束，合规案例提供任务事实；每个场景包含 6 个共享同一专业流程、但内容实质不同的案例，并配有人工审核的任务质量与金融合规评分标准。研究在同一 Qwen3.7-Max 骨干模型上比较 4 种自我演化智能体框架，并使用 3 条独立打乱、全局交错的任务流。配对的非演化对照用于估计保留经验带来的增益，另由基于 Claude Opus 4.6 的独立 Claude Code 评分智能体评测全部输出。Letta 的演化后得分最高（91.65），平均合规问题最少（每任务 0.09 个）；Codex 的自我演化增益最大（+19.37）。总体上，演化使得分提高 9.33 至 19.37 分，并使每项任务的合规问题减少 0.12 至 0.44 个。FinEvo-Bench 同时衡量专业表现与自我演化能力，即智能体将既往经验转化为后续改进的效率。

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
