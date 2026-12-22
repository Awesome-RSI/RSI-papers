---
title: "Evaluation-Free Recursive Self-Improvement for Coding Agents"
authors:
- "Zhe Ren"
- "Guowei Rong"
- "Yimeng Chen"
- "Nanbo Li"
- "Piotr Piękos"
- "Mateusz Ostaszewski"
- "Dandan Guo"
- "Jürgen Schmidhuber"
institutions:
- "School of Artificial Intelligence, Jilin University"
- "King Abdullah University of Science and Technology (KAUST) November 17, 2026"
year: 2026
published_at: "2026-11-16T13:05:46Z"
updated_at: "2026-11-16T13:05:46Z"
abstract: |-
  Recent self-improving coding agents have achieved strong benchmark performance by iteratively modifying their own executable implementations. A common pattern uses downstream task-derived evidence to decide which candidates or lineages continue evolving, which we term evaluate-and-select. Obtaining this signal requires repeatedly executing evolved agents on downstream tasks, so broader exploration incurs increasing evaluation cost, while repeated optimization against a fixed evaluation distribution may encourage benchmark-specific adaptation. We ask: can coding agents self-improve without downstream task evaluation inside the evolution loop? We introduce Explore-then-Integrate (ELITE), which integrates implementation mechanisms rather than selecting a single exploratory child to continue the lineage. At each generation, ELITE proposes diverse focused improvements, implements them independently from the same parent, and inspects the resulting programs to identify complementary, redundant, and conflicting mechanisms before reimplementing a compatible subset as one coherent descendant. No downstream task outcomes or task-solving trajectories of evolved candidates are used to guide evolution; only deterministic checks of structural and operational validity are used inside the loop. On SWE-bench Pro, ELITE improves the initial agent from 60.0% to 85.6%, compared with 86.7% for the Darwin Godel Machine (DGM) and 88.3% for the Huxley-Godel Machine (HGM), while using zero candidate task evaluations and reducing observed wall-clock evolution time by 8.8x and 3.2x, respectively, under the evaluated configurations. In cross-benchmark transfer without further adaptation, ELITE averages 73.3% on SWE-bench Verified and 69.3% on Polyglot. Together, these results demonstrate the feasibility of coding-agent self-improvement without downstream candidate task evaluation in our setting.
arxiv_id: "2611.21056"
doi: "10.48550/arXiv.2611.21056"
url: "https://arxiv.org/abs/2611.21056v1"
pdf: "https://arxiv.org/pdf/2611.21056v1"
github:
- "https://github.com/SWE-agent/mini-swe-agent"
research_directions:
- "Natural Language Processing"
- "Neural and Evolutionary Computing"
research_keywords:
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.CL"
- "cs.NE"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:57:41Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "ELITE"
collection_added_at: "2026-11-18"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves a coding agent's source repository over generations without downstream task evaluations: a proposal step generates
  K focused improvement hypotheses from the parent source and compact evolution history, the agent implements each independently
  from the same parent, a deterministic gate filters out invalid patches, and an integration step inspects the surviving implementations
  to reimplement compatible mechanisms into one descendant accepted only if it passes compilation, interface, and smoke-test
  gates.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  updater:
  - "Joint"
  source:
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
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
