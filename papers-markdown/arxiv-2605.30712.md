---
title: "ExpHarness: Model-Agnostic Experience Learning through a Trainable Harness"
nickname: "ExpGraph"
authors:
- "Tao Feng"
- "Chongrui Ye"
- "Fangxu Yu"
- "Tianyang Luo"
- "Jingjun Xu"
- "Xueqiang Xu"
- "Haozhen Zhang"
- "Weizhi Zhang"
- "Zijie Lei"
- "Zhigang Hua"
- "Yan Xie"
- "Shuang Yang"
- "Jiaxuan You"
institutions:
- "University of Illinois Urbana-Champaign"
- "Nanyang Technological University"
- "Meta Monetization AI"
- "University of Maryland"
- "Harvard University"
- "University of Illinois Chicago"
year: 2026
published_at: "2026-05-29T01:04:41Z"
updated_at: "2026-10-04T04:56:17Z"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Large language model (LLM) agents increasingly operate within a harness, the scaffolding that determines what enters the executor's context, yet the experience they accumulate across tasks rarely flows back into this harness. Existing approaches include executor fine-tuning and external memory retrieval, but combining task-adaptive retrieval with experience reuse across frozen executors remains challenging. To this end, we introduce ExpHarness, a learnable experience harness that improves frozen and replaceable LLM executors without modifying their parameters. Specifically, ExpHarness distills trajectories into reusable skills and failure lessons within a self-evolving experience graph, and trains a lightweight retrieval copilot that decides, per task, how broadly to explore the graph and how strongly to favor historically useful experiences over merely similar ones. The copilot is optimized with reinforcement learning from a utility-grounded reward combining the with/without-experience score difference and an absolute-performance term; the same reward updates the graph during training. Extensive experiments on ExpSuite, spanning 10 static benchmarks and 2 agentic environments, show that ExpHarness improves over the strongest baseline by 12.1% and 4.5% on static tasks and by 21.4% and 12.7% on agentic tasks with the smaller and larger executors, respectively, while reducing interaction steps by up to 21.6%. Transfer experiments further examine reuse of the learned harness across executors of different scales and reasoning capabilities, with joint graph and copilot transfer performing closest to target-specific training among the evaluated transfer variants."
summary: "Converts task histories into a maintained experience graph and learns retrieval from measured gains over no-memory runs, while leaving the task executor frozen."
doi: "10.48550/arXiv.2605.30712"
url: "https://arxiv.org/abs/2605.30712v2"
pdf: "https://arxiv.org/pdf/2605.30712v2"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
arxiv_id: "2605.30712"
github:
- "https://github.com/ulab-uiuc/ExpHarness"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
  scope:
  - "General"
  - "Specialized"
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

把任务历史整理为持续维护的经验图谱，通过使用记忆与不使用记忆的实测差异学习检索策略，任务执行模型保持固定。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
