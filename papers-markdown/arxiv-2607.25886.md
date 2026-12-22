---
title: "RSIBench-Data: Benchmarking Data-Centric Research for Recursive Self-Improvement"
nickname: "RSIBench-Data"
authors:
- "Fanqing Meng"
- "Lingxiao Du"
- "Qiguang Chen"
- "Ziqi Zhao"
- "Haocheng Lu"
- "Mengkang Hu"
- "Michael Qizhe Shieh"
institutions:
- "Evolvent AI"
- "National University of Singapore"
- "Evolvent AI 2National University of Singapore ∗Equal contribution. †Corresponding authors. /gtbgithub.com/evolvent-ai/RSIBench-Data/g♀bersibench.co"
year: 2026
published_at: "2026-07-28T15:46:41Z"
updated_at: "2026-07-28T15:46:41Z"
collection_added_at: "2026-08-19"
abstract: "Recursive self-improvement requires turning evidence of model failures into better models. Data-centric post-training research entails diagnosing capability gaps, designing and validating training-data strategies, and learning from checkpoint feedback. Can LLM agents automate this loop? Existing benchmarks entangle research decisions with optimization, serving, evaluation, and systems implementation, obscuring agents' research capability. We introduce RSIBench-Data, a controlled benchmark of LLM agents as data-centric researchers with a fixed post-training stack. Agents iteratively revise training-data strategies for a fixed target model; training and serving use Tinker-backed services, official evaluation runs through Harbor and E2B sandboxes, and budgets are fixed across agents. We evaluate four frontier agents on six benchmarks across software engineering, terminal use, scientific question answering, and mathematics. Agents demonstrate core data-centric research capabilities: in 58.33\\% of settings, they improve upon the first valid attempt by refining strategies from feedback. However, improvement is inconsistent. Among searches continuing after the best observed score, 78.26\\% end with a lower-scoring final attempt, while the rest only recover the same peak. A strong candidate may therefore appear early or midway through a run even as later revisions fail. Trajectory analysis identifies four patterns in stronger runs: accurate hypotheses, validation-grounded supervision, behavior-aligned data, and preservation of strong checkpoints. These findings suggest that current agents can make useful data-centric discoveries but cannot yet translate feedback into consistent improvements. RSIBench-Data provides a measurable, auditable testbed for the research capabilities required for recursive self-improvement. We open-source our code at https://github.com/evolvent-ai/RSIBench-Data."
doi: "10.48550/arXiv.2607.25886"
url: "https://arxiv.org/abs/2607.25886v1"
pdf: "https://arxiv.org/pdf/2607.25886v1"
tags:
- "Data-Centric"
- "Research Automation"
research_directions:
- "Software Engineering"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.SE"
- "cs.CL"
arxiv_id: "2607.25886"
citation_count: 3
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/evolvent-ai/RSIBench-Data"
- "https://github.com/thinking-machines-lab/tinker"
- "https://github.com/SWE-agent/mini-swe-agent"
- "https://github.com/anthropics/claude-code"
- "https://github.com/openai/codex"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Other artifact"
  mode:
  - "Online"
  - "Repeated / iterative"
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

递归自我改进要求系统把模型失败的证据转化为更好的模型。数据中心的后训练研究需要诊断能力缺口、设计并验证训练数据策略，再从检查点反馈中学习。RSIBench-Data 用固定后训练技术栈，将研究决策与优化、服务、评测和系统实现分离，用于受控地评测大语言模型智能体的数据研究能力。智能体会反复修改固定目标模型的训练数据策略；训练与服务由 Tinker 支持，官方评测在 Harbor 和 E2B 沙箱中运行，所有智能体预算相同。研究在软件工程、终端操作、科学问答和数学等 6 个基准上评测 4 个前沿智能体。58.33% 的设置中，智能体能根据反馈改进首次有效尝试，体现了基础的数据研究能力，但进步并不稳定：在最佳得分之后仍继续搜索的轨迹中，78.26% 最终以更低分结束，其余也只能恢复到先前峰值。较强轨迹通常具备准确假设、以验证为依据的监督、与行为相匹配的数据，以及对高质量检查点的保留。当前智能体已经能够得到有价值的数据中心发现，但还不能稳定地把反馈转化为持续改进。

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
