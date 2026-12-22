---
title: "VideoHarness-RSI: Recursive Harness Self-Improvement for Long-Video Understanding with Frozen Vision-Language Models"
nickname: "VideoHarness-RSI"
authors:
- "Guoyang Xu"
- "Hao Chen"
institutions:
- "Tencent"
year: 2026
published_at: "2026-08-25T09:27:47Z"
updated_at: "2026-09-03T14:07:31Z"
collection_added_at: "2026-11-04"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Long-video understanding depends not only on the capability of a vision-language model (VLM), but also on how its limited context is constructed from a much longer video. Existing systems typically introduce hand-designed sampling, retrieval, memory, or agentic control strategies, making the context-construction program itself difficult to study as an independent optimization target. We introduce VideoHarness-RSI, a controlled framework that recursively searches executable context constructors around a frozen VLM while keeping the answering model and interface fixed. We study this baseline under complementary weak- and strong-initialization regimes. From a weak uniform constructor, recursive search progressively discovers more structured context-construction programs; from a stronger AKS harness, the same process further advances an already competitive hand-crafted frontier. The resulting harness retains its advantage under a matched cumulative visual-token control and transfers directly to additional long-video benchmarks without further search. Together, these results establish executable context construction as a distinct optimization layer and provide an auditable baseline for studying harness discovery, transfer, and efficiency around frozen VLMs."
summary: "Recursively searches executable context-construction programs that decide what a frozen vision-language model sees of a long video, keeping a candidate only when it strictly raises development accuracy."
doi: "10.48550/arXiv.2608.24302"
url: "https://arxiv.org/abs/2608.24302v2"
pdf: "https://arxiv.org/pdf/2608.24302v2"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
- "Multimodal Learning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2608.24302"
github:
- "https://github.com/Tencent/VideoHarness-RSI"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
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
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

递归搜索可执行的上下文构建程序，决定冻结的视觉语言模型从长视频中看到哪些内容；候选只有在开发集准确率严格提升时才会被保留。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
