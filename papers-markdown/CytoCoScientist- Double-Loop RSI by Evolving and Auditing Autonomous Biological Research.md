---
title: "CytoCoScientist: Double-Loop RSI by Evolving and Auditing Autonomous Biological Research"
authors:
- "Jun Huo"
- "Junjie Pang"
- "Kai Liao"
- "Ruofan Jin"
- "Chuan Wang"
- "Yue Wang"
- "Xiaofeng Shi"
- "Di Wang"
- "Qiuyi Li"
- "Yuan He"
- "Yan Gao"
- "Xiaorong Zhang"
- "Meng Sun"
- "Qian Zhang"
- "Yong Zhang"
- "Ziqing Deng"
- "Yuxiang Li"
- "Tao Qin"
- "Xun Xu"
- "Haiguang Liu"
- "Qijin Yin"
- "Shaoshuai Li"
institutions:
- "BGI Research"
- "University of Chinese Academy of Sciences"
- "Zhongguancun Academy"
- "Capital Medical University"
- "BGIResearch"
- "UniversityoftheChineseAcademyofSciences"
- "ZhongguancunAcademy"
- "DepartmentofCardiacSurgery,BeijingAnzhenHospital,CapitalMedicalUniversity"
- "BeijingInstituteofBrainDisorders,CapitalMedicalUniversity"
- "Dec 2026"
year: 2026
nickname: "CytoCoScientist"
published_at: "2026-11-27T14:09:28Z"
updated_at: "2026-12-20T14:42:40Z"
collection_added_at: "2026-12-10"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: |-
  In long-horizon biological research, data leakage, compositional shifts, and reference changes can inflate apparent gains, while later checks can overturn earlier interpretations. We present CytoCoScientist, an autonomous biological research system that couples an Evolution Loop with an Audit Loop to implement Double-Loop RSI (within-task recursive self-improvement under fixed model parameters). Its Branch-and-Audit Harness combines multi-branch candidate search with operation preconditions, layered review (R0-R4), completion gating, and independent trajectory-level meta-review to determine which results can support a conclusion. Its Trace-and-Revise Context combines isolated subagent execution, a revisable timeline, provenance-linked hierarchical memory (L1-L3), and on-demand domain skills to revise superseded interpretations and retain reusable experience. We evaluate CytoCoScientist across five studies. On OpenProblems single-cell denoising, the evolved estimator reduces three-tissue mean squared error by 4.7% relative to MAGIC. A late-fusion survival pipeline improves the C-index by 0.0508 over matched DeepProg on the fixed TCGA-LUAD evaluation split. In sepsis, CytoCoScientist shifts from single-draw proteomics to within-patient trajectories. In paired esophageal squamous cell carcinoma lymph nodes, it distinguishes intrinsic memory B-cell TOP2A elevation from compositional shifts and examines the cellular origin of CXCL13. In acute aortic dissection, it aligns five blood-derived modalities, identifies a cross-material SMAD3 association, and retracts an unsupported chromatin-contact claim. By evolving and auditing research trajectories, CytoCoScientist can refine computational implementations, biological hypotheses, analytical designs, and scientific conclusions.
summary: >-
  Drives within-task recursive self-improvement for long-horizon biological research around a persistent research state: a
  central main agent delegates evidence acquisition, hypothesis evolution, program evolution, bioinformatics analysis, and
  manuscript drafting to isolated subagents over explicit DAG candidate search spaces, gates pool updates and study completion
  through deterministic checks, independent LLM domain review, and outer-loop meta-review, and maintains a revisable timeline,
  three-tier provenance-linked memory, and on-demand domain skills.
arxiv_id: "2611.37495"
doi: "10.48550/arXiv.2611.37495"
url: "https://arxiv.org/abs/2611.37495v2"
pdf: "https://arxiv.org/pdf/2611.37495v2"
github:
- "https://github.com/Cyto-System/Cyto"
- "https://github.com/earendil-works/pi"
- "https://github.com/Cyto-System/Cyto.CoScientist"
research_directions:
- "Artificial Intelligence"
- "q-bio.BM"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "q-bio.BM"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Instance result"
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Joint"
  source:
  - "Benchmark"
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
  - "Step"
  - "Event"
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:58:18Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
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
