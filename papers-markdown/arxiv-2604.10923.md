---
title: "Mem$^2$Evolve: Towards Self-Evolving Agents via Co-Evolutionary Capability Expansion and Experience Distillation"
nickname: "Mem²Evolve"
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
- "Beihang University"
- "Beijing Institute of Technology"
- "Independent Researcher"
- "Munich Center for Machine Learning"
- "University of Edinburgh"
- "Beihang University 2Beijing Institute of Technology 3Independent Researcher"
- "Munich Center for Machine Learning 5University of Edinburgh"
year: 2026
published_at: "2026-04-13T02:44:54Z"
updated_at: "2026-04-13T02:44:54Z"
collection_added_at: "2026-08-31"
venue: "ACL 2026"
publication_status: "accepted"
abstract: "While large language model--powered agents can self-evolve by accumulating experience or by dynamically creating new assets (i.e., tools or expert agents), existing frameworks typically treat these two evolutionary processes in isolation. This separation overlooks their intrinsic interdependence: the former is inherently bounded by a manually predefined static toolset, while the latter generates new assets from scratch without experiential guidance, leading to limited capability growth and unstable evolution. To address this limitation, we introduce a novel paradigm of co-evolutionary Capability Expansion and Experience Distillation. Guided by this paradigm, we propose the \\textbf{Mem$^{\\textbf{2}}$Evolve}, which integrates two core components: \\textbf{Experience Memory} and \\textbf{Asset Memory}. Specifically, Mem$^{2}$Evolve leverages accumulated experience to guide the dynamic creation of assets, thereby expanding the agent's capability space while simultaneously acquiring new experience to achieve co-evolution. Extensive experiments across 6 task categories and 8 benchmarks demonstrate that Mem$^{2}$Evolve achieves improvement of 18.53\\% over standard LLMs, 11.80\\% over agents evolving solely through experience, and 6.46\\% over those evolving solely through asset creation, establishing it as a substantially more effective and stable self-evolving agent framework. Code is available at: https://buaa-irip-llm.github.io/Mem2Evolve."
summary: "Co-evolves an experience memory and an asset memory: prior lessons guide the creation of tools or expert agents, whose use produces new experience for the next round."
doi: "10.48550/arXiv.2604.10923"
url: "https://arxiv.org/abs/2604.10923v1"
pdf: "https://arxiv.org/pdf/2604.10923v1"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
- "cs.AI"
arxiv_id: "2604.10923"
github:
- "https://github.com/anthropics/skills"
- "https://github.com/ryantzr1/OpenAlitaas"
- "https://github.com/github/spec-kit"
- "https://github.com/unclecode/crawl4ai"
- "https://github.com/yt-dlp/yt-dlp"
- "https://github.com/ryantzr1/OpenAlita"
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

让经验记忆与能力资产共同演化：历史经验指导新工具或专家智能体的创建，新能力在执行中又产生下一轮可复用的经验。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
