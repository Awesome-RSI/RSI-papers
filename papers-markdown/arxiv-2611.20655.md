---
title: "MetaAct: Self-Evolving Executable Action Constraints for Embodied Language Agents"
nickname: "MetaAct"
authors:
- "Jiaxing Zhao"
- "Hanwen Wang"
- "Di Liu"
- "Shaoteng Liu"
- "Jing-Ran Su"
- "Yanheng Li"
- "Qian Zha"
- "Jiaxi Li"
- "Hongbin Xie"
- "Haoran Zhang"
- "Xuan Song"
- "Haoxuan Che"
institutions:
- "Jilin University"
- "Southern University of Science and Technology"
- "Northwestern Polytechnical University"
- "The Hong Kong Polytechnic University"
- "City University of Hong Kong"
- "Peking University"
- "XGEN Labs"
- "Jilin University 2Southern University of Science and Technology 3Northwestern Polytechnical University"
- "The Hong Kong Polytechnic University 5City University of Hong Kong 6Peking University"
year: 2026
published_at: "2026-11-16T07:11:07Z"
updated_at: "2026-11-16T07:11:07Z"
collection_added_at: "2026-11-22"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Self-evolving language agents have emerged as a promising paradigm for continuously improving agent behavior through experience. However, most existing approaches evolve textual artifacts, which can influence action preferences but cannot reliably enforce action admissibility in embodied environments with discrete and often irreversible actions. We propose MetaAct, which shifts self-evolution from textual guidance to executable action constraints by synthesizing GEAR (Grounded Executable Action Rules) from execution feedback. Each rule is represented as a typed specification, compiled into a deterministic guard, and validated offline through trajectory replay without additional model calls or environment interactions. Across four benchmarks, MetaAct improves task performance; on ScienceWorld and WebShop, violations drop from 70% to 0% and 40% to 1%, with score gains of +10.1 and +8.0. Our code is available at https://github.com/BaiCubed/MetaAct."
summary: "Synthesizes typed Grounded Executable Action Rules (GEAR) from contrastive failed and successful trajectories, compiles them into deterministic action-masking guards with replanning trigger messages, and validates or refines candidates offline via counterexample-guided trajectory replay over failure coverage and effective-action false-block thresholds before deployment or online stream updates."
doi: "10.48550/arXiv.2611.20655"
url: "https://arxiv.org/abs/2611.20655v1"
pdf: "https://arxiv.org/pdf/2611.20655v1"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.CL"
arxiv_id: "2611.20655"
github:
- "https://github.com/BaiCubed/MetaAct"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Benchmark"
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
  - "Batch"
  scope:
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

从成功与失败轨迹的对比证据中合成带类型的可执行动作规则（GEAR），编译为带重规划提示的确定性动作掩码守卫，并通过基于历史轨迹回放的反例引导搜索在部署前或在线交互流中检验失败覆盖率与有效动作误拦率阈值。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
