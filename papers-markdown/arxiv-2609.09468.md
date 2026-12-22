---
title: "Code-to-Harness: Distilling Black-Box Optimizers from Self-Play"
nickname: "Code-to-Harness"
authors:
- "Yi Wu"
- "Zheng Ren"
- "Zhiyu Hu"
- "Haochen Wang"
- "Daryl Chang"
- "Li Wei"
- "Ting Wang"
- "Zhen Li"
- "Pooja Gupta"
- "Nitin Jindal"
- "Lukasz Heldt"
institutions:
- "Google"
year: 2026
published_at: "2026-09-08T21:33:55Z"
updated_at: "2026-09-10T23:56:08Z"
collection_added_at: "2026-10-28"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Can an agent learn a numerical search strategy through executable practice and then transfer that strategy as text? We study low-budget black-box optimization, where unaided language models remain well below strong classical optimizers. During development, an agent repeatedly writes and evaluates optimizer programs. It then distills the resulting program and practice record once into a 197-word primary Harness A, which is frozen before evaluation. Harness A reduces Gemini Flash regret by 48\\% in an independent $N=30$ study ($p<.001$), enters the GP-BO performance range on the practice family, and lowers mean regret on all three held-out BBOB landscapes. The same text improves every tested Gemini executor and transfers to Claude Sonnet, reducing regret by 43\\% and 49\\% ($p\\leq.005$). An independent end-to-end replication produces Harness B, a different program and text at the same performance tier. The same framework also attains the lowest regret on a sealed YouTube reward-tuning production benchmark. Executable practice is thus a viable way to discover a search policy, and language a portable medium for deploying it."
summary: "Iteratively improves executable black-box optimizers using development feedback, then distills the resulting program and practice history into a frozen textual harness for transfer to new tasks and models."
doi: "10.48550/arXiv.2609.09468"
url: "https://arxiv.org/abs/2609.09468v2"
pdf: "https://arxiv.org/pdf/2609.09468v2"
research_directions:
- "Machine Learning"
arxiv_categories:
- "cs.LG"
arxiv_id: "2609.09468"
citation_count: 1
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T05:48:58Z"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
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
  - "Batch"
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
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

根据开发阶段的执行反馈迭代改进黑盒优化程序，再将程序与实践记录提炼为固定的文字 Harness，迁移到新任务和不同模型。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
