---
title: "CytoCoScientist: Within-Task Recursive Self-Improvement for Autonomous Biological Research"
nickname: "CytoCoScientist"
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
year: 2026
published_at: "2026-11-27T14:09:28Z"
updated_at: "2026-11-27T14:09:28Z"
collection_added_at: "2026-12-10"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "We present CytoCoScientist, an autonomous biological research system built for long-horizon scientific exploration that realizes within-task recursive self-improvement (RSI) under fixed model parameters across bioinformatics algorithm development and open-ended bioinformatics inquiry. During a multi-stage investigation, retrieved literature and empirical outcomes continually reshape how hypotheses, computational methods, and analytical workflows are judged and revised, separating whether a result was produced from whether it is admissible to support a conclusion. A central main agent sustains this self-correcting loop over a persistent research state through three coupled mechanisms: multi-branch evolution in explicit candidate search spaces that decouples branch selection from critique-guided revision; evidence-based control spanning pre-execution checks, layered post-execution review, completion gating, and independent outer-loop meta-review; and isolated subagent execution paired with a revisable timeline, hierarchical provenance-linked memory, and on-demand domain skills that update superseded interpretations while accumulating reusable experience. CytoCoScientist reduced three-tissue MSE by 4.7% versus MAGIC on OpenProblems and improved C-index by 0.0508 over matched DeepProg on the fixed TCGA-LUAD split. It traced within-patient sepsis trajectories, distinguished memory B-cell TOP2A elevation from compositional shifts, and examined CXCL13 origin in paired ESCC nodes. In acute aortic dissection, it aligned five blood modalities, found a cross-material SMAD3 association, and retracted an unsupported chromatin-contact claim. By coupling open-ended exploration with empirical admissibility control, CytoCoScientist enables autonomous systems to refine not only computational implementations, but also the underlying biological hypotheses, analytical designs, and scientific conclusions."
summary: "Drives within-task recursive self-improvement for long-horizon biological research around a persistent research state: a central main agent delegates evidence acquisition, hypothesis evolution, program evolution, bioinformatics analysis, and manuscript drafting to isolated subagents over explicit DAG candidate search spaces, gates pool updates and study completion through deterministic checks, independent LLM domain review, and outer-loop meta-review, and maintains a revisable timeline, three-tier provenance-linked memory, and on-demand domain skills."
doi: "10.48550/arXiv.2611.37495"
url: "https://arxiv.org/abs/2611.37495v1"
pdf: "https://arxiv.org/pdf/2611.37495v1"
research_directions:
- "Artificial Intelligence"
- "q-bio.BM"
research_keywords:
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.AI"
- "q-bio.BM"
arxiv_id: "2611.37495"
github:
- "https://github.com/Cyto-System/Cyto"
- "https://github.com/earendil-works/pi"
- "https://github.com/Cyto-System/Cyto.CoScientist"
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

围绕持久研究状态实现长程自主生物研究的任务内递归自改进：主智能体将文献取证、假设演化、算法程序演化、生信分析与论文撰写委派给隔离上下文的子智能体，在显式有向无环图候选空间中追踪单亲修改、多亲重组与历史节点重评，经确定性校验、独立领域模型方法学审查与外环元评审拦截数据泄漏或伪重复并完成结项门控，同时维护可修订时间线、三层溯源研究记忆与按需演化的生信技能。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
