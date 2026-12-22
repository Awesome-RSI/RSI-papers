---
title: "Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents"
nickname: "Ecdysis"
authors:
- "Ruiqing Yue"
- "Yu Cui"
- "Zhuoyu Sun"
- "Sicheng Pan"
- "Xianhong Xue"
- "Tingyu Li"
- "Ting Li"
- "Wenzhuo Zhu"
- "Yi Chen"
- "Yifei Liu"
- "Baohan Huang"
- "Zhe Cui"
- "Haibin Zhang"
- "Cong Zuo"
institutions:
- "Chengdu Institute of Computer Applications, Chinese Academy of Sciences"
- "University of Chinese Academy of Sciences"
- "Beijing Institute of Technology"
- "Beijing University of Technology"
- "Yangtze Delta Region Institute of Tsinghua University, Zhejiang"
- "Jiaxing Key Laboratory of Artificial Intelligence and Cyber Resilience"
- "University of Chinese Academy of Sciences 3Beijing Institute of Technology"
- "Beijing University of Technology 5Yangtze Delta Region Institute of Tsinghua University, Zhejiang"
- "Jiaxing Key Laboratory of Artificial Intelligence and Cyber Resilience https://github.com/cuiyu-ai/Ecdysis Project Lead: Yu Cui <cuiyu@bit.edu.cn>"
year: 2026
published_at: "2026-09-10T15:09:08Z"
updated_at: "2026-09-20T14:51:46Z"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Self-evolving runtime harnesses can substantially improve the capabilities of large language model (LLM) agents and provide a promising paradigm for optimizing agent execution. Existing failure-driven approaches often treat observed agent failures as direct evidence for harness modification. A key challenge in failure-driven harness evolution is that observed failures can reflect either limitations of the underlying model or systematic deficiencies of the harness. Directly optimizing against individual failures can therefore induce model-specific accommodation and impair generalization across tasks and models. We study whether failure evidence accumulated across task instances can provide a more reliable signal for harness training. Our key insight is that failures recurring across distinct tasks provide stronger inductive evidence for systematic harness deficiencies than isolated failures. Based on this insight, we propose Ecdysis, which aggregates failure evidence across task instances before promoting recurring failure patterns into persistent harness evolution, biasing evolution toward repairs that are more likely to generalize beyond individual model behaviors. Ecdysis further employs collaborative failure analysis to refine modification specifications, trading additional evolution-time reasoning for improved modification quality. Across multiple LLMs and benchmarks, Ecdysis improves the reasoning accuracy of evolved harnesses by 18.56% over existing harness evolution while achieving up to 1.84x faster harness training. Ecdysis also enables more data-efficient training. Fine-grained analysis shows that Ecdysis reduces model-specific accommodation during evolution, while the resulting harnesses exhibit stronger cross-LLM generalization and lower inference-time token consumption."
summary: "Turns batches of agent failures into repair specifications, edits executable runtime harnesses, and retains patches only when training-set performance improves."
doi: "10.48550/arXiv.2609.11677"
url: "https://arxiv.org/abs/2609.11677v2"
pdf: "https://arxiv.org/pdf/2609.11677v2"
research_directions:
- "Software Engineering"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.SE"
- "cs.AI"
arxiv_id: "2609.11677"
github:
- "https://github.com/cuiyu-ai/Ecdysis"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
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
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

把一批任务中的失败整理为修复说明，修改可执行的运行时 Harness，并以训练任务上的总体表现决定保留修改还是回退。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
