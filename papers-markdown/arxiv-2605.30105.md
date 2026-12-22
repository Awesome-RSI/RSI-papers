---
title: "Learning from Repair Experience: Self-Evolving Agents for Automated Vulnerability Repair"
nickname: "EvoRepair"
authors:
- "Haichuan Hu"
- "Guoqing Xie"
- "Quanjun Zhang"
- "Jiawei Liu"
- "Shengcheng Yu"
- "Chunrong Fang"
- "Zhenyu Chen"
- "Liang Xiao"
institutions:
- "Nanjing University of Science and Technology"
- "Nanjing University"
- "Technical University of Munich"
- "Nanjing University of Science and Technology, Nanjing, China"
- "Nanjing University, Nanjing, China"
- "Technical University of Munich, Munich, Germany"
year: 2026
published_at: "2026-05-28T15:46:58Z"
updated_at: "2026-10-21T08:48:32Z"
collection_added_at: "2026-11-03"
venue: "ICSE 2027"
publication_status: "accepted"
abstract: "Large Language Models (LLMs) have shown promise for automated vulnerability repair (AVR), but they still face several limitations, including the lack of intra-vulnerability experience accumulation and the lack of cross-vulnerability experience reuse. As a result, LLMs may repeatedly make similar mistakes during iterative repair and underutilize valuable repair knowledge from historical vulnerabilities. To address these challenges, we propose EvoRepair, an experience-based self-evolving AVR agent framework that enables LLMs to accumulate, refine, and leverage domain-specific knowledge across long-horizon vulnerability repairs. EvoRepair follows a cyclic learn-and-repair process that retrieves relevant past experiences to guide repair, extracts new experiences from repair trajectories, and updates an experience bank using quality-aware scoring. We evaluate EvoRepair against 15 representative vulnerability repair baselines on PATCHEVAL and SEC-bench. Results show that EvoRepair achieves the best overall performance, reaching 93.47% on PATCHEVAL, 87.00% on SEC-bench, and 90.46% overall. In particular, EvoRepair outperforms the latest LLM-based baseline LoopRepair by 39.56% and 33.50% on PATCHEVAL and SEC-bench, respectively, and surpasses IntentFix by 70.86% and 50.50%. Across both benchmarks, EvoRepair also exceeds the recent self-evolving agent Live-SWE-Agent by 6.98% overall. Additional transfer experiments on VUL4J further demonstrate the robustness of EvoRepair across models, programming languages, and datasets. These findings demonstrate that experience-based self-evolution substantially strengthens agentic AVR and goes beyond existing self-evolving techniques."
summary: "Retrieves past repair experience to guide each vulnerability repair, distills every repair trajectory into a structured experience, and keeps, replaces, or merges bank entries by their LLM-judged quality."
doi: "10.48550/arXiv.2605.30105"
url: "https://arxiv.org/abs/2605.30105v3"
pdf: "https://arxiv.org/pdf/2605.30105v3"
research_directions:
- "Software Engineering"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "Automated Vulnera-"
arxiv_categories:
- "cs.SE"
arxiv_id: "2605.30105"
citation_count: 6
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T05:46:55Z"
github:
- "https://github.com/iSEngLab/Learn-from-Repair-"
- "https://github.com/anthropics/claude-code"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  mode:
  - "Online"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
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

检索过往修复经验指导每次漏洞修复，把每条修复轨迹提炼成结构化经验，并按 LLM 评判的质量保留、替换或融合经验库条目。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
