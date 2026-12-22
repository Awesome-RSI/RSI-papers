---
title: "MLS-Bench: A Holistic and Rigorous Assessment of AI Systems on Building Better AI"
nickname: "MLS-Bench"
authors:
- "Bohan Lyu"
- "Yucheng Yang"
- "Siqiao Huang"
- "Jiaru Zhang"
- "Qixin Xu"
- "Xinghan Li"
- "Xinyang Han"
- "Yicheng Zhang"
- "Huaqing Zhang"
- "Runhan Huang"
- "Kaicheng Yang"
- "Zitao Chen"
- "Wentao Guo"
- "Junlin Yang"
- "Xinyue Ai"
- "Wenhao Chai"
- "Yadi Cao"
- "Ziran Yang"
- "Kun Wang"
- "Dapeng Jiang"
- "Huan-ang Gao"
- "Shange Tang"
- "Chengshuai Shi"
- "Simon S. Du"
- "Max Simchowitz"
- "Jiantao Jiao"
- "Dawn Song"
- "Chi Jin"
institutions:
- "University of California, Berkeley"
- "Shanghai Jiao Tong University"
- "Princeton University"
- "Tsinghua University"
- "University of California, San Diego"
- "Carnegie Mellon University"
- "University of Washington"
- "Purdue University"
- "Harvard University"
- "University of Pennsylvania"
year: 2026
published_at: "2026-05-09T04:29:46Z"
updated_at: "2026-12-16T05:30:12Z"
collection_added_at: "2026-09-20"
abstract: "Modern AI progress has been driven by ML methods that are generalizable across settings and scalable to larger regimes. As large language models demonstrate advanced capabilities in reasoning, coding, and engineering tasks, it is increasingly important to understand whether they can discover such methods rather than only apply existing ones. We introduce MLS-Bench, a benchmark for evaluating whether AI systems can invent generalizable and scalable ML methods. MLS-Bench contains 140 tasks across 12 domains, each requiring an agent to improve one targeted component of an ML system or algorithm and demonstrate that the improvement generalizes across controlled settings and scales. We find that current agents remain far from reliably surpassing human-designed methods, and that engineering-style tuning is easier for them than genuine method invention. We further study the effects of test-time scaling, adaptive compute allocation, and context provision on agents' discovery performance, together with case studies of their behavior. Our analyses suggest that the bottleneck is not only in proposing new methods, but also in the scientific insight needed to plan, validate, and scale claims about them. More search, compute, or context alone does not remove this bottleneck. We build and maintain a community platform for cumulative and comparable iteration, and release the data and code at https://mls-bench.com."
doi: "10.48550/arXiv.2605.08678"
url: "https://arxiv.org/abs/2605.08678v4"
pdf: "https://arxiv.org/pdf/2605.08678v4"
tags:
- "Research Automation"
research_directions:
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Reasoning"
arxiv_categories:
- "cs.LG"
arxiv_id: "2605.08678"
citation_count: 7
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/autolabhq/autolab"
- "https://github.com/karpathy/autoresearch"
- "https://github.com/algorithmicsuperintelligence/openevolve"
- "https://github.com/MLSysOps/MLE-agent"
- "https://github.com/harbor-framework/harbor"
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
---

## 摘要

现代 AI 的进展依赖于可跨设置泛化、并能随规模扩展的 ML 方法。随着大语言模型在推理、编程和工程任务上展现出更强能力，一个关键问题是它们能否发现这类方法，而不只是套用已有方法。MLS-Bench 用于评测 AI 系统能否发明可泛化、可扩展的 ML 方法，包含 12 个领域的 140 个任务，每个任务要求智能体改进 ML 系统或算法中一个特定组件，并证明该改进能在受控设置和不同规模上继续成立。任务给定研究问题、相关源码和至少三个强人类基线（含当前最佳方法），可编辑范围限定在被研究的组件本身，评测流程保持冻结；得分以基线锚定（最差基线为 0，最佳基线为 0.5），并在多个评测设置上取几何平均，用于考察跨设置泛化。结果显示，当前智能体仍远未能可靠超过人类设计的方法，工程式调参对它们比真正的方法发明更容易。作者还研究了测试时扩展、自适应计算分配和上下文提供对发现能力的影响，并给出行为案例分析：瓶颈不仅在于提出新方法，也在于规划、验证和扩展相关论断所需的科学洞察，仅增加搜索、算力或上下文并不能消除这一瓶颈。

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
