---
title: "From VLM Planners to Robotic Agents: Self-Evolving Harnesses for History-Dependent Manipulation"
nickname: "SERA"
authors:
- "Tingwen Du"
- "Haoyu Guo"
- "Hanxue Zhang"
- "Xuanxu Wang"
- "Junting Dong"
- "Chao Gao"
- "Mingfei Han"
- "Tao Lu"
- "Mulin Yu"
- "Chunhua Shen"
- "Xiaojun Chang"
- "Zhihui Li"
institutions:
- "University of Science and Technology of China"
- "Shanghai Artificial Intelligence Laboratory"
- "Shanghai Jiao Tong University"
- "Mohamed bin Zayed University of Artificial Intelligence"
- "Zhejiang University"
- "Shanghai Artificial Intelligence Laboratory 3Shanghai Jiao Tong University"
- "Mohamed bin Zayed University of Artificial Intelligence 5Zhejiang University"
year: 2026
published_at: "2026-10-21T10:49:49Z"
updated_at: "2026-11-25T17:14:40Z"
collection_added_at: "2026-12-03"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Vision-language-action (VLA) models achieve strong performance across embodied manipulation tasks by unifying visual understanding, language conditioning, and action generation. However, long-horizon tasks can involve non-Markovian dependencies: successful decisions may require retaining task progress and past interaction outcomes, while partial observability and execution errors compound over time. Existing work has begun to address these challenges by augmenting foundation-model policies with memory and by introducing hierarchical architectures that separate high-level planning from low-level execution. We organize the high-level VLM as a robotic agent through an editable harness to maintain task context and improve planning through execution experience. We instantiate this approach as SERA (Self-Evolving Robotic Agent), with a fixed VLA executor providing low-level control. The harness maintains and updates task context using observations and execution feedback to guide subsequent planning. In simulation, self-evolution uses environment rollouts to propose and evaluate harness revisions, with the selected configuration fixed before held-out testing. On RoboMME, SERA achieves 51.38% overall success with autonomous selection, compared with 44.38% without self-evolution. We also evaluate history-dependent real robot tasks with human-reviewed harness corrections. Our exploration suggests that agentic planning is a promising direction for history-dependent robotic manipulation."
summary: "Organizes a high-level VLM planner as an agent in an editable harness around a fixed VLA executor, where the planner rewrites a bounded task-progress summary from observations and execution feedback at every planning round, and evolves the harness before testing: an analysis agent diagnoses failed RoboMME rollouts, a revision agent proposes task-scoped planning guidance, assessment criteria, and registered control rules, and a verifier compares candidate rollouts with cached baseline outcomes on development and fresh-validation panels before the selected configuration is frozen; real-robot corrections are adopted after human review."
doi: "10.48550/arXiv.2610.29560"
url: "https://arxiv.org/abs/2610.29560v2"
pdf: "https://arxiv.org/pdf/2610.29560v2"
research_directions:
- "Robotics"
research_keywords:
- "Self-Evolving Models"
- "Multimodal Learning"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.RO"
arxiv_id: "2610.29560"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  - "Human"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "LLM-as-a-judge"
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

在固定 VLA 执行器之上用可编辑 Harness 把高层 VLM 规划器组织为 Agent，规划器每轮依据观测与执行反馈重写有长度上限的任务进度摘要，并在测试前演化 Harness：分析 Agent 诊断 RoboMME 中失败的执行轨迹，修订 Agent 提出按任务限定的规划指导、执行结果评估判据和已注册的控制规则，验证器在开发面板与新验证面板上将候选配置的执行结果与缓存的基线结果对比，选定配置后冻结用于留出测试；真机实验中的修正经人工审核后采用。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
