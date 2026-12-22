---
title: "EvoAgentBench: Benchmarking Agent Self-Evolution via Ability Transfer"
nickname: "EvoAgentBench"
authors:
- "Xingze Gao"
- "Chuanrui Hu"
- "Hongda Chen"
- "Pengfei Yao"
- "Zhao Wang"
- "Yi Bai"
- "Zhengwei Wu"
- "Yunyun Han"
- "Xiaofeng Cong"
- "Jie Gui"
- "Yafeng Deng"
- "Teng Li"
institutions:
- "Anhui University"
- "EverMind, Shanda Group"
- "Southeast University"
- "Anhui University 2EverMind, Shanda Group 3Southeast University {xingze.gao, chuanrui.hu, hongda.chen, yaopengfei}@shanda.com {zhao.wang, baiyi, hanyunyun, dengyafeng}@shanda.com"
year: 2026
published_at: "2026-07-06T15:17:09Z"
updated_at: "2026-07-06T15:17:09Z"
collection_added_at: "2026-08-19"
abstract: "Agent self-evolution in long-horizon LLM systems is largely procedural: useful experience is not merely stored information, but reusable procedures for searching, debugging, and verification. Yet current evaluations do not isolate this form of transfer. Agent benchmarks test single-episode task solving; memory benchmarks target information retention rather than procedural reuse. We introduce EvoAgentBench, a benchmark for agent self-evolution via Ability-guided transfer across four agentic domains: web research, algorithmic reasoning, software engineering, and knowledge work. EvoAgentBench extracts trace-grounded Abilities from agent executions, canonicalizes them into operational units, and builds domain-specific Ability Graphs linking tasks that share procedural overlap. By design, every test task is backed by verified training-side Ability support. Across a 528/267 train/test split, two scaffolds, and three backbones, curated Ability content transfers reliably across model families, but no current automatic method sustains positive gain in all settings. EvoAgentBench shifts self-evolution evaluation from aggregate accuracy comparison to fine-grained diagnosis of experience encoding, routing, and uptake. The benchmark is publicly available at https://huggingface.co/datasets/EverMind-AI/EvoAgentBench."
doi: "10.48550/arXiv.2607.05202"
url: "https://arxiv.org/abs/2607.05202v1"
pdf: "https://arxiv.org/pdf/2607.05202v1"
tags:
- "Self-Evolution"
- "Continual Learning"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2607.05202"
citation_count: 5
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/openclaw/openclaw"
- "https://github.com/HKUDS/nanobot"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
  mode:
  - "Offline"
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

长程大语言模型系统中的智能体自我演化主要是一种流程能力：有用经验不仅是可保存的信息，更是用于搜索、调试和验证的可复用步骤。现有智能体基准通常只测单次任务求解，而记忆基准偏重信息保留，都没有把这种流程迁移单独测出来。EvoAgentBench 覆盖网页研究、算法推理、软件工程和知识工作四个智能体领域，通过能力引导的迁移评测自我演化。它从智能体执行轨迹中提取能力，将其规范化为可操作单元，再构建领域能力图，把流程上存在重叠的任务连接起来；每个测试任务都由训练侧已核验的能力提供支持。在 528 个训练任务、267 个测试任务、两种 Scaffold 和三个骨干模型上的实验表明，人工整理的能力内容可以跨模型家族可靠迁移，但目前没有一种自动方法能在所有设置中保持正增益。该基准把自我演化评测从汇总准确率比较推进到对经验编码、路由和吸收过程的细粒度诊断。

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
