---
title: "P^2O: Joint Policy and Prompt Optimization"
nickname: "P²O"
authors:
- "Xinyu Lu"
- "Kaiqi Zhang"
- "Jinglin Yang"
- "Boxi Cao"
- "Yaojie Lu"
- "Hongyu Lin"
- "Min He"
- "Xianpei Han"
- "Le Sun"
institutions:
- "Institute of Software, Chinese Academy of Sciences"
- "University of Chinese Academy of Sciences"
- "Institute of Information Engineering, Chinese Academy of Sciences"
- "National Computer Network Emergency Response Technical Team/Coordination Center of China"
- "Chinese Information Processing Laboratory, Institute of Software, Chinese Academy of Sciences"
- "School of Cyber Security, University of Chinese Academy of Sciences"
year: 2026
published_at: "2026-03-23T12:08:47Z"
updated_at: "2026-12-18T08:14:31Z"
collection_added_at: "2026-09-02"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Reinforcement Learning with Verifiable Rewards (RLVR) enhances Large Language Model (LLM) reasoning but suffers from advantage collapse: when all rollouts of a query receive identical rewards, the group variance vanishes, most damagingly on hard samples, where scaling rollout budgets yields little. We introduce Joint Policy and Prompt Optimization (P$^2$O) to mitigate this collapse by alternating continuous policy updates with discrete prompt evolution. P$^2$O mines hard samples with a success-rate threshold, evolves reasoning prompts for them with GEPA, and internalizes the elicited trajectories via context distillation, which optimizes each trajectory under the original query and thus removes inference-time prompting, with a Context Ratio Mask (CRM) filtering out extreme likelihood ratios. P$^2$O restores critical advantage signals and surpasses the GRPO baseline by up to 7.9 points in average accuracy on six held-out benchmarks across all training datasets and backbones, while also outperforming DAPO and other baselines. The gains are especially pronounced on hard benchmarks, reaching up to 14.7 points above GRPO on average across AIME24 and AIME25. Our findings expose the limits of standard exploration in sparse-reward environments, illuminating the potential of unifying evolutionary algorithms with reinforcement learning. This integration of discrete semantic search and continuous parameter updates provides a self-reinforcing framework that facilitates more effective LLM alignment."
summary: "A self-improvement loop that alternates policy and prompt optimization: evolved prompts give policy learning better exploration templates, while the improving policy supplies increasingly difficult, high-value seeds for the next prompt round; prompt-induced gains are distilled into the model parameters."
doi: "10.48550/arXiv.2603.21877"
url: "https://arxiv.org/abs/2603.21877v5"
pdf: "https://arxiv.org/pdf/2603.21877v5"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Parameter-Efficient Fine-Tuning"
- "AI Safety"
arxiv_categories:
- "cs.LG"
- "cs.AI"
arxiv_id: "2603.21877"
github:
- "https://github.com/zlkqz/P2O"
- "https://github.com/QwenLM/Qwen2.5-Math"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Self"
  source:
  - "Benchmark"
  - "Executable verifier"
  - "LLM feedback"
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

一个纯自我改进闭环：交替进行策略优化与提示词优化，由演化提示词为策略学习提供更优探索模板，再把策略不断提升后发现的更难样本作为下一轮提示词演化的高价值 seed，并将提示词带来的增益蒸馏进模型参数。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
