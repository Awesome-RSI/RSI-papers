---
title: "Mem$^2$Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation"
authors:
- "Zihao Cheng"
- "Zeming Liu"
- "Yingyu Shan"
- "Xinyi Wang"
- "Xiangrong Zhu"
- "Yunpu Ma"
- "Hongru Wang"
- "Yuhang Guo"
- "Wei Lin"
- "Yunhong Wang"
institutions:
- "Beihang University 2Beijing Institute of Technology 3Independent Researcher"
- "Munich Center for Machine Learning 5University of Edinburgh"
- "Beihang University"
- "Beijing Institute of Technology"
- "Independent Researcher"
- "Munich Center for Machine Learning"
- "Ludwig-Maximilians-Universität München"
- "University of Edinburgh"
year: 2026
published_at: "2026-04-13T02:44:54Z"
updated_at: "2026-04-13T02:44:54Z"
abstract: |-
  While large language model--powered agents can self-evolve by accumulating experience or by dynamically creating new assets (i.e., tools or expert agents), existing frameworks typically treat these two evolutionary processes in isolation. This separation overlooks their intrinsic interdependence: the former is inherently bounded by a manually predefined static toolset, while the latter generates new assets from scratch without experiential guidance, leading to limited capability growth and unstable evolution. To address this limitation, we introduce a novel paradigm of co-evolutionary Capability Expansion and Experience Distillation. Guided by this paradigm, we propose the \textbf{Mem$^{\textbf{2}}$Evolve}, which integrates two core components: \textbf{Experience Memory} and \textbf{Asset Memory}. Specifically, Mem$^{2}$Evolve leverages accumulated experience to guide the dynamic creation of assets, thereby expanding the agent's capability space while simultaneously acquiring new experience to achieve co-evolution. Extensive experiments across 6 task categories and 8 benchmarks demonstrate that Mem$^{2}$Evolve achieves improvement of 18.53\% over standard LLMs, 11.80\% over agents evolving solely through experience, and 6.46\% over those evolving solely through asset creation, establishing it as a substantially more effective and stable self-evolving agent framework. Code is available at: https://buaa-irip-llm.github.io/Mem2Evolve.
arxiv_id: "2604.10923"
doi: "10.48550/arXiv.2604.10923"
url: "https://arxiv.org/abs/2604.10923v1"
pdf: "https://arxiv.org/pdf/2604.10923v1"
github:
- "https://github.com/anthropics/skills"
- "https://github.com/ryantzr1/OpenAlitaas"
- "https://github.com/github/spec-kit"
- "https://github.com/unclecode/crawl4ai"
- "https://github.com/yt-dlp/yt-dlp"
- "https://github.com/ryantzr1/OpenAlita"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "self-evolving agents"
- "experience memory"
- "coevolution"
- "LLM agents"
- "expert agents"
- "agent evolution"
arxiv_categories:
- "cs.CL"
- "cs.AI"
citation_count: 32
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:42:30Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:42:22Z"
nickname: "Mem²Evolve"
collection_added_at: "2026-08-31"
venue: "ACL 2026"
publication_status: "accepted"
summary: >-
  Co-evolves an experience memory and an asset memory: prior lessons guide the creation of tools or expert agents, whose use
  produces new experience for the next round.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  - "Offline → Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Executable verifier"
  - "LLM-generated tests"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Trajectory"
  - "Batch"
  scope:
  - "General"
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
