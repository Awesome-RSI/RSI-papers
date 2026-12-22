---
title: "HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry"
authors:
- "Tingyang Chen"
- "Shuo Lu"
- "Kang Zhao"
- "Weicheng Meng"
- "Hanlin Teng"
- "Tianhao Li"
- "Chao Li"
- "Xule Liu"
- "Jian Liang"
- "Zhizhong Zhang"
- "Yuan Xie"
- "Heng Qu"
- "Kun Shao"
- "Jian Luan"
year: 2026
published_at: "2026-06-12T08:27:11Z"
updated_at: "2026-07-23T03:12:37Z"
abstract: |-
  AI agent performance depends critically on the runtime harness, comprising the prompts, tools, memory, and control flow that mediate how a model observes, reasons, and acts. Yet today's harnesses remain largely hand-crafted and static: each new model or task still demands bespoke scaffolding, and the rich traces produced during execution are rarely distilled back into systematic improvement. We introduce HarnessX, a foundry for composable, adaptive, and evolvable agent harnesses. HarnessX assembles typed harness primitives via a substitution algebra, adapts them through AEGIS, a trace-driven multi-agent evolution engine grounded in an operational mirror between symbolic adaptation and reinforcement learning, and closes the harness-model loop by turning trajectories into both harness updates and model training signal. Across five benchmarks (ALFWorld, GAIA, WebShop, tau^3-Bench, and SWE-bench Verified), HarnessX yields an average gain of +14.5% (up to +44.0%), with gains largest where baselines are lowest. These results suggest that agent progress need not come from model scaling alone: composing and evolving runtime interfaces from execution feedback is an actionable and complementary lever. Project homepage: https://darwin-agent.github.io/HarnessX/.
arxiv_id: "2606.14249"
doi: "10.48550/arXiv.2606.14249"
url: "https://arxiv.org/abs/2606.14249v3"
pdf: "https://arxiv.org/pdf/2606.14249v3"
github:
- "https://github.com/langchain-ai/langchain"
- "https://github.com/anthropics/claude-code"
- "https://github.com/bytedance/deer-flow"
- "https://github.com/langchain-ai/langgraph"
- "https://github.com/jerryjliu/llama_index"
- "https://github.com/huggingface/smolagents"
research_directions:
- "Artificial Intelligence"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Reinforcement Learning"
- "Multi-Agent Systems"
- "AI Agents"
- "execution traces"
arxiv_categories:
- "cs.AI"
citation_count: 90
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:45:19Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:45:13Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "HarnessX"
institutions:
- "Darwin Agent Team"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Composes typed harness primitives, evolves prompts, tools, memory, and control flow from execution traces, and can turn
  the resulting trajectories into model-training signals.
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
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
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Ground truth"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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
