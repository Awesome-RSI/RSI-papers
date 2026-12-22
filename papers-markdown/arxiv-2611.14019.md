---
title: "Program-Aided Patchable Skill Evolution"
nickname: "PASE"
authors:
- "Jiahao Wang"
- "Yuqi Xiong"
- "Qing Yang"
- "Zhipeng Xu"
- "Zhenghao Liu"
- "Zulong Chen"
- "Yubin Bao"
institutions:
- "Northeastern University"
- "Alibaba Group"
- "School of Computer Science and Engineering, Northeastern University, Shenyang, China"
- "Alibaba Group, Hangzhou, China"
year: 2026
published_at: "2026-11-10T12:53:12Z"
updated_at: "2026-11-11T06:36:07Z"
collection_added_at: "2026-11-13"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent skills have emerged as an effective means of enabling LLM agents to solve complex, interactive tasks by encoding reusable knowledge without modifying model parameters. Recent approaches further improve skill adaptation by distilling reusable experience from agent execution trajectories and evolving skills based on downstream task feedback. However, existing methods primarily represent skills as natural language documents, intertwining procedural logic with descriptive knowledge and making skills difficult to maintain and evolve. To address this limitation, we propose PASE (Program-Aided Patchable Skill Evolution), a program-aided framework that iteratively evolves skills by associating them with executable programs. Unlike prior approaches that encode trajectory-derived experience primarily in natural language, PASE separates reusable procedural logic into editable programs, enabling targeted updates to executable components while reducing the need to repeatedly revise natural language skills. Extensive experiments across diverse models and benchmarks demonstrate that PASE consistently outperforms all baselines, by achieving over 2.8% improvements. Further analyses show that PASE exhibits greater evolutionary stability and generalisation capability, highlighting the critical role of programmatic knowledge in skill evolution. We will release all data and code via GitHub."
summary: "Pairs each natural-language skill document with a linked executable program and evolves both on training batches with a ReAct proposer that inspects trajectories, current skills and programs, and prior patches on demand to create, delete, or apply line-level edits to either component, keeping an update only when held-out validation accuracy improves."
doi: "10.48550/arXiv.2611.14019"
url: "https://arxiv.org/abs/2611.14019v2"
pdf: "https://arxiv.org/pdf/2611.14019v2"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.CL"
- "cs.AI"
arxiv_id: "2611.14019"
github:
- "https://github.com/NEUIR/PASE"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Skill"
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

将每份自然语言技能文档与关联的可执行程序配对，由 ReAct 提议者在训练任务批次上按需读取执行轨迹、当前技能与程序以及历史补丁，对技能文档或程序代码执行新建、删除或逐行修补，仅在留出验证集准确率提升时保留更新。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
