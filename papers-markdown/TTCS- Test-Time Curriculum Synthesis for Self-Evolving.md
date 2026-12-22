---
title: "TTCS: Test-Time Curriculum Synthesis for Self-Evolving"
authors:
- "Chengyi Yang"
- "Zhishang Xiang"
- "Yunbo Tang"
- "Zongpei Teng"
- "Chengsong Huang"
- "Fei Long"
- "Yuhan Liu"
- "Jinsong Su"
institutions:
- "Xiamen University 2Key Lab of Digital Protection and Intelligent Processing of Intangible Cultural Heritage of Fujian-Taiwan\
  \ (XMU), Ministry of Culture and Tourism"
- "Washington University in St. Louis 4Renmin University of China"
year: 2026
published_at: "2026-01-30T06:38:02Z"
updated_at: "2026-10-20T08:25:47Z"
abstract: |-
  Test-Time Training offers a promising way to improve the reasoning ability of large language models (LLMs) by adapting the model using only the test questions. However, existing methods struggle with difficult reasoning problems for two reasons: raw test questions are often too difficult to yield high-quality pseudo-labels, and the limited size of test sets makes continuous online updates prone to instability. To address these limitations, we propose TTCS, a co-evolving test-time training framework. Specifically, TTCS initializes two policies from the same pretrained model: a question synthesizer and a reasoning solver. These policies evolve through iterative optimization: the synthesizer generates progressively challenging question variants conditioned on the test questions, creating a structured curriculum tailored to the solver's current capability, while the solver updates itself using self-consistency rewards computed from multiple sampled responses on both original test and synthetic questions. Crucially, the solver's feedback guides the synthesizer to generate questions aligned with the model's current capability, and the generated question variants in turn stabilize the solver's test-time training. Experiments show that TTCS consistently strengthens the reasoning ability on challenging mathematical benchmarks and transfers to general-domain tasks across different LLM backbones, highlighting a scalable path towards dynamically constructing test-time curricula for self-evolving. Our code and implementation details are available at https://github.com/XMUDeepLIT/TTCS.
arxiv_id: "2601.22628"
doi: "10.48550/arXiv.2601.22628"
url: "https://arxiv.org/abs/2601.22628v3"
pdf: "https://arxiv.org/pdf/2601.22628v3"
github:
- "https://github.com/XMUDeepLIT/TTCS"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Natural Language Processing"
- "Topic Modeling"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "test-time training"
- "self-consistency"
- "curriculum learning"
- "pseudo-labeling"
- "mathematical reasoning"
- "transfer learning"
- "online adaptation"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.CL"
citation_count: 25
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:41:31Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:41:26Z"
nickname: "TTCS"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Co-evolves a question synthesizer and a solver during test-time training: the synthesizer generates progressively harder
  variants of the test questions guided by solver feedback, and the solver updates its weights with self-consistency rewards
  on both original and synthesized questions.
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Joint"
  source:
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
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
