---
title: "TransHarness: From Benchmark Overfitting to Transferable Harness Evolution"
nickname: "TransHarness"
authors:
- "Tianze Xia"
- "Zimo Wang"
- "Heng Tong"
- "Zhaoxiang Liu"
- "Shiguo Lian"
- "Fan Huang"
- "Wenyu Liu"
- "Yunchao Wei"
- "Xinggang Wang"
institutions:
- "Huazhong University of Science and Technology"
- "Unicom Data Intelligence, China Unicom"
- "Xiamen University"
- "Beijing Jiaotong University"
year: 2026
published_at: "2026-11-25T04:15:25Z"
updated_at: "2026-12-14T14:34:54Z"
collection_added_at: "2026-11-30"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Harness evolution offers a path to improving coding agents without updating model weights. However, existing methods can overfit their evolution benchmarks, producing gains that fail to carry over to new tasks. To address this challenge, we introduce Transferable Harness Evolution (TransHarness), which evolves harness intervention policies from same-task success-failure contrasts. These policies couple execution-context triggers with diagnostic guidance, enabling task-dependent checks and corrections beyond the source executions. Cross-task replay and independent semantic selection retain policies that intervene selectively and ground corrections in current-task evidence rather than source-specific solutions. We further curate an independent evolution set for cross-distribution transfer and conduct a cross-benchmark evaluation covering multiple strong models and a range of lightweight and mature harnesses. Experiments show that, with only 300 source trajectories from outside the test distribution, TransHarness further improves strong agents across distinct target benchmarks, demonstrating transferable harness evolution beyond benchmark overfitting. Specifically, TransHarness achieves state-of-the-art scores of 76.4% on DeepSWE v1.1 and 95.5% on Terminal-Bench 2.1, surpassing the strongest baseline model, GPT-6 Astra, by 2.4 and 5.6 percentage points, respectively."
summary: "Evolves transferable harness intervention policies from same-task success–failure contrasts on an independent source task set: each policy pairs an executable runtime-context trigger with diagnostic reassessment guidance, and candidates must pass authoring review, archived cross-task trajectory replay checks with a failure-preferential activation gate, and three independent semantic generalization criteria before being composed and frozen for target benchmarks."
doi: "10.48550/arXiv.2611.33757"
url: "https://arxiv.org/abs/2611.33757v3"
pdf: "https://arxiv.org/pdf/2611.33757v3"
research_directions:
- "Artificial Intelligence"
arxiv_categories:
- "cs.AI"
arxiv_id: "2611.33757"
github:
- "https://github.com/QwenLM/qwen-code"
- "https://github.com/deepseek-ai/deepseek-harness"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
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
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

在独立源任务集上对比同题成功与失败轨迹以演化可迁移的 Harness 干预策略：每条策略由检查运行时状态的触发条件代码与引导模型对照当前任务要求和证据重查的诊断提示组成，候选规则须依次通过审查修订、跨任务历史轨迹回放的失败优先触发门控以及三项独立语义泛化判据，再按序组合并冻结后迁移至目标基准测试。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
