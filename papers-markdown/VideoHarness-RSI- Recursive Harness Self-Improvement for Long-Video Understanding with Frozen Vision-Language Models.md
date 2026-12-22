---
title: "VideoHarness-RSI: Recursive Harness Self-Improvement for Long-Video Understanding with Frozen Vision-Language Models"
authors:
- "Guoyang Xu"
- "Hao Chen"
year: 2026
published_at: "2026-08-25T09:27:47Z"
updated_at: "2026-09-03T14:07:31Z"
abstract: |-
  Long-video understanding depends not only on the capability of a vision-language model (VLM), but also on how its limited context is constructed from a much longer video. Existing systems typically introduce hand-designed sampling, retrieval, memory, or agentic control strategies, making the context-construction program itself difficult to study as an independent optimization target. We introduce VideoHarness-RSI, a controlled framework that recursively searches executable context constructors around a frozen VLM while keeping the answering model and interface fixed. We study this baseline under complementary weak- and strong-initialization regimes. From a weak uniform constructor, recursive search progressively discovers more structured context-construction programs; from a stronger AKS harness, the same process further advances an already competitive hand-crafted frontier. The resulting harness retains its advantage under a matched cumulative visual-token control and transfers directly to additional long-video benchmarks without further search. Together, these results establish executable context construction as a distinct optimization layer and provide an auditable baseline for studying harness discovery, transfer, and efficiency around frozen VLMs.
arxiv_id: "2608.24302"
doi: "10.48550/arXiv.2608.24302"
url: "https://arxiv.org/abs/2608.24302v2"
pdf: "https://arxiv.org/pdf/2608.24302v2"
github:
- "https://github.com/Tencent/VideoHarness-RSI"
research_directions:
- "Artificial Intelligence"
- "Multimodal Machine Learning Applications"
research_keywords:
- "Self-Evolving Models"
- "Multimodal Learning"
- "long video understanding"
- "vision-language models"
- "context construction"
- "recursive search"
- "transfer learning"
- "video summarization"
arxiv_categories:
- "cs.AI"
citation_count: 17
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:46Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:38Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "VideoHarness-RSI"
institutions:
- "Tencent"
collection_added_at: "2026-11-04"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Recursively searches executable context-construction programs that decide what a frozen vision-language model sees of a
  long video, keeping a candidate only when it strictly raises development accuracy.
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
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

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
