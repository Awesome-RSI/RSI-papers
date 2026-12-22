---
title: "Evaluation-Free Recursive Self-Improvement for Coding Agents"
nickname: "ELITE"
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
- "Jilin University"
- "King Abdullah University of Science and Technology"
- "School of Artificial Intelligence, Jilin University"
- "King Abdullah University of Science and Technology (KAUST) November 17, 2026"
year: 2026
published_at: "2026-11-16T13:05:46Z"
updated_at: "2026-11-16T13:05:46Z"
collection_added_at: "2026-11-18"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Recent self-improving coding agents have achieved strong benchmark performance by iteratively modifying their own executable implementations. A common pattern uses downstream task-derived evidence to decide which candidates or lineages continue evolving, which we term evaluate-and-select. Obtaining this signal requires repeatedly executing evolved agents on downstream tasks, so broader exploration incurs increasing evaluation cost, while repeated optimization against a fixed evaluation distribution may encourage benchmark-specific adaptation. We ask: can coding agents self-improve without downstream task evaluation inside the evolution loop? We introduce Explore-then-Integrate (ELITE), which integrates implementation mechanisms rather than selecting a single exploratory child to continue the lineage. At each generation, ELITE proposes diverse focused improvements, implements them independently from the same parent, and inspects the resulting programs to identify complementary, redundant, and conflicting mechanisms before reimplementing a compatible subset as one coherent descendant. No downstream task outcomes or task-solving trajectories of evolved candidates are used to guide evolution; only deterministic checks of structural and operational validity are used inside the loop. On SWE-bench Pro, ELITE improves the initial agent from 60.0% to 85.6%, compared with 86.7% for the Darwin Godel Machine (DGM) and 88.3% for the Huxley-Godel Machine (HGM), while using zero candidate task evaluations and reducing observed wall-clock evolution time by 8.8x and 3.2x, respectively, under the evaluated configurations. In cross-benchmark transfer without further adaptation, ELITE averages 73.3% on SWE-bench Verified and 69.3% on Polyglot. Together, these results demonstrate the feasibility of coding-agent self-improvement without downstream candidate task evaluation in our setting."
summary: "Evolves a coding agent's source repository over generations without downstream task evaluations: a proposal step generates K focused improvement hypotheses from the parent source and compact evolution history, the agent implements each independently from the same parent, a deterministic gate filters out invalid patches, and an integration step inspects the surviving implementations to reimplement compatible mechanisms into one descendant accepted only if it passes compilation, interface, and smoke-test gates."
doi: "10.48550/arXiv.2611.21056"
url: "https://arxiv.org/abs/2611.21056v1"
pdf: "https://arxiv.org/pdf/2611.21056v1"
research_directions:
- "Natural Language Processing"
- "Neural and Evolutionary Computing"
research_keywords:
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.CL"
- "cs.NE"
arxiv_id: "2611.21056"
github:
- "https://github.com/SWE-agent/mini-swe-agent"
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

在不运行下游评测任务的情况下跨代演化编程智能体的源码仓库：提议步骤根据父版本源码与精简演化历史生成 K 条聚焦的改进假设，智能体从同一父版本分别独立实现各候选并经确定性门控过滤无效补丁，再由整合步骤审查合格候选的实现机制，筛除冗余或冲突部分并将互补机制重新实现为单一后代，通过编译、接口与冒烟测试门控后即作为下一代智能体。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
