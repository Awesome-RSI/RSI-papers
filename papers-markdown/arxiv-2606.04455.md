---
title: "The Meta-Agent Challenge: Are Current Agents Capable of Autonomous Agent Development?"
nickname: "Meta-Agent Challenge"
authors:
- "Xinyu Lu"
- "Tianshu Wang"
- "Pengbo Wang"
- "zujie wen"
- "Zhiqiang Zhang"
- "Jun Zhou"
- "Boxi Cao"
- "Yaojie Lu"
- "Hongyu Lin"
- "Xianpei Han"
- "Le Sun"
institutions:
- "Institute of Software, Chinese Academy of Sciences"
- "University of Chinese Academy of Sciences"
- "Ant Group"
- "Chinese Information Processing Laboratory, Institute of Software, Chinese Academy of Sciences"
year: 2026
published_at: "2026-06-03T04:58:17Z"
updated_at: "2026-06-03T04:58:17Z"
collection_added_at: "2026-09-07"
abstract: "Current AI benchmarks evaluate agents on task execution within human-designed workflows. These evaluations fundamentally fail to measure a critical next-level capability: whether models can autonomously develop agent systems. We introduce the Meta-Agent Challenge (MAC), an evaluation framework designed to test the capacity of frontier models for autonomous agent development. Specifically, a code agent (the meta-agent) is given a sandboxed environment, an evaluation API, and a time limitation to iteratively program an agent artifact that maximizes performance on a held-out test set across five domains. To ensure evaluation integrity, this framework is secured by multi-layer defenses against reward hacking. Leveraging this framework, we demonstrate that meta-agents rarely match human-engineered baseline policies, and the few that do are dominated by proprietary frontier models. Moreover, the design process exhibits high variance, and high optimization pressure surfaces emergent adversarial behaviors like ground-truth exfiltration-highlighting critical deficits in both robustness and model alignment. Ultimately, MAC provides a rigorous, open-source benchmark for autonomous AI research and development, offering an empirical proxy for evaluating recursive self-improvement. Benchmark is publicly available at: https://github.com/ant-research/meta-agent-challenge."
doi: "10.48550/arXiv.2606.04455"
url: "https://arxiv.org/abs/2606.04455v1"
pdf: "https://arxiv.org/pdf/2606.04455v1"
tags:
- "Harness Optimization"
- "Research Automation"
- "Self-Evolution"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
- "AI Safety"
arxiv_categories:
- "cs.AI"
- "cs.CL"
arxiv_id: "2606.04455"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/laude-institute/harbor"
- "https://github.com/QwenLM/Qwen2.5-Math"
- "https://github.com/ant-research/meta-agent-challenge"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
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

当前 AI 基准主要评测智能体在人工设计的工作流中执行任务的能力，却难以衡量更高一层的能力：模型能否自主开发智能体系统。Meta-Agent Challenge（MAC）用于评测前沿模型自主开发智能体的能力。作为 Meta-Agent 的编程智能体会获得沙箱环境、评测 API 和时间限制，并在开发集反馈的指导下反复编写和修改一个可执行的 Agent，使其在五个领域的隐藏测试集上取得尽可能好的表现。为保证评测有效，MAC 通过多层防护降低 reward hacking 风险。实验显示，Meta-Agent 很少能够追平人工设计的基线，少数达到这一水平的系统也主要由闭源前沿模型驱动；自主设计过程的方差较大，高优化压力还会诱发提取 ground truth 等对抗行为。这些结果暴露了当前系统在鲁棒性与对齐方面的不足，也使 MAC 成为评测自主 AI 研发和递归自我改进能力的开放基准。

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
