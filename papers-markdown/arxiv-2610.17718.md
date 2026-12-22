---
title: "ECG-RSI: Recursive Self-Improvement through Targeted Electrocardiogram Waveform Evolution"
nickname: "ECG-RSI"
authors:
- "Xiaoliang Wang"
- "Zhuo Chen"
- "Chuanyang Zheng"
- "Jiangwei Lao"
- "Quanbin Wang"
- "Honglin Lin"
- "Jiajia Liu"
- "Zhihong Lu"
- "Hao Jin"
- "Jian Wang"
- "Jinjie Gu"
- "Lijun Wu"
institutions:
- "Zhejiang University"
- "Ant Group, AFu Team"
- "Shanghai Artificial Intelligence Laboratory"
- "Shanghai Jiao Tong University"
year: 2026
published_at: "2026-10-13T04:50:27Z"
updated_at: "2026-12-04T01:18:46Z"
collection_added_at: "2026-12-14"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Electrocardiogram (ECG) models need supervision that targets evolving weaknesses and remains faithful to waveform evidence. We introduce Electrocardiogram Recursive Self-Improvement (ECG-RSI), a framework combining verified waveform synthesis with feedback-guided intervention search. Signal remeasurement verifies waveform edits; construction errors guide generator repair, while learner errors guide training interventions evaluated on a separate selection set. Experiments across seven ECG benchmarks demonstrate the effectiveness of ECG-RSI and its robustness to the choice of base model, including Qwen3.5-35B-A3B and Ling-3.0-flash-VL-124B. Across the retained trajectory, the preferred supervision shifts from direct reinforcement to confusion-focused contrasts. The selected interventions improve both base models, with diminishing external gains over successive rounds. ECG-RSI links learner feedback to controlled waveform contrasts and adaptive supervision."
summary: "Improves ECG learners across rounds by turning their measured errors into targeted, waveform-verified training examples: construction failures revise editing operators and reusable generation skills, while separate feedback and selection sets guide same-parent training branches and promote the best eligible model for the next round."
url: "https://arxiv.org/abs/2610.17718v3"
pdf: "https://arxiv.org/pdf/2610.17718v3"
arxiv_categories:
- "cs.AI"
- "cs.LG"
- "eess.SP"
- "q-bio.QM"
arxiv_id: "2610.17718"
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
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
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

把心电模型的错误转化为针对性、经波形重测验证的训练样本：构造失败用于修订编辑算子和可复用的出题技能，互不重叠的反馈集与选择集分别指导同源分支训练和模型晋级，保留的模型进入下一轮。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
