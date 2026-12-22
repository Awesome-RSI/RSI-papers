---
title: "GDPevo: Evaluating Agent Self-Evolution on Real Business Tasks"
authors:
- "Leijun Zhou"
- "Zhihao Liu"
- "Xiang Qu"
- "Chenxu Liu"
- "Yifei Liu"
- "Yanke Yu"
- "Jingzhe Xu"
- "Xuejun Wu"
- "Buyue Qian"
- "Xi Chen"
- "Yaowei Zheng"
- "Junhao Hu"
institutions:
- "A separate family of benchmarks instead measures evolution over time, tracking how performance improves with accumulated\
  \ experience within a single long-horizon deployment (e.g., EdgeBench [7]) rather than across a train–test split. 1 arXiv:2608.03764v1\
  \ [cs.AI] 4 Aug 2026"
- "New York University Agent self-evolution updates an agent’s persistent state from prior experience and reuses it to solve\
  \ related tasks more effectively. Evaluating self-evolution is difficult: existing benchmarks provide limited coverage of\
  \ economically valuable task domains; do not always design training and test tasks such that test-time gains can be attributed\
  \ to training experience; and remain vulnerable to data contamination. We presentGDPevo, an evolution-native benchmark grounded\
  \ in GDP-related enterprise workflows, together with the fully automated data pipeline that generates it. Its core mechanism,rule\
  \ hybridization, decomposes each enterprise workflow into atomic business rules, distributes subsets of these rules across\
  \ training tasks, and recombines them in held-out test tasks, so that test-time gains are attributable.GDPevospans CRM,\
  \ ERP, finance, healthcare, legal, and data-centric workflows. Its V1 release contains 120 tasks in 12 groups, with 5 training\
  \ and 5 held-out test tasks per group; full automation lets the pipeline expand the suite to 240 tasks in 24 groups (V2)\
  \ within two days, providing a practical response to contamination. UsingGDPevo, we evaluate four agents (harness + model)\
  \ under four supervision types. Self-evolution consistently improves held-out accuracy by up to 16 .44 pp. But the best\
  \ evolved agents remain far below a fully informed oracle ceiling of 91 .6%, indicating that the self-evolution ability\
  \ of current agents remains far from fully realized. We publicly release the pipeline, benchmark, and full evaluation results:\
  \ https://github.com/Prism-Shadow/GDPevo. Date:August 5, 2026 Correspondence:Junhao Hu (hu@prismshadow.com), Yaowei Zheng\
  \ (zheng@prismshadow.com) 1 Introduction In the AI era, once a task can beautomatedandevaluated, it is rarely far from being\
  \ solved at scale. To bring these two capabilities to agentic task solving, agent self-evolution has emerged as a promising\
  \ paradigm. Under this paradigm, an agent continuously improves task performance by updating its internal state, such as\
  \ parametric states and non-parametric states (e.g., memory, skills, prompts, or harness code), based on prior interactions\
  \ and reusing the resulting state in subsequent related tasks [ 1]. Automation includes techniques, such as continual learning\
  \ [2], experiential learning [ 3, 4], and recursive self-improvement [5, 6], for performing these internal updates. Evaluation,\
  \ on the other hand, determines whether these updates actually improve subsequent behavior. Although the literature now\
  \ offers many techniques to automate self-evolution, evaluation methodology remains less mature. We focus on evolution benchmarks\
  \ that measure learning through an explicit train–test split 1, falling into two categories. First, evolution-native benchmarks\
  \ are designed to test whether an agent learns from training experience and transfers what it learns to held-out tasks.\
  \ They deliberately construct the train–test split so that the capabilities an agent acquires on the training tasks are\
  \ genuinely required and exercised on the test tasks [8, 9, 10, 11]. Second, evolution-adaptive benchmarks repurpose task\
  \ suites originally designed for static, single-episode capability measurement, such as interactive reasoning environments\
  \ and software-engineering tasks [3, 4, 12, 13]. They introduce no deliberate design and directly split the suite into training\
  \ and test sets, reporting whether the experience gained while solving the training set improves performance on the test\
  \ set."
year: 2026
published_at: "2026-08-04T14:51:56Z"
updated_at: "2026-08-04T14:51:56Z"
abstract: |-
  Agent self-evolution updates an agent's persistent state from prior experience and reuses it to solve related tasks more effectively. Evaluating self-evolution is difficult: existing benchmarks provide limited coverage of economically valuable task domains, do not always design training and test tasks such that test-time gains can be attributed to training experience, and remain vulnerable to data contamination. We present GDPevo, an evolution-native benchmark grounded in GDP-related enterprise workflows, together with the fully automated data pipeline that generates it. Its core mechanism, rule hybridization, decomposes each enterprise workflow into atomic business rules, distributes subsets of these rules across training tasks, and recombines them in held-out test tasks so that test-time gains are attributable. GDPevo spans CRM, ERP, finance, healthcare, legal, and data-centric workflows. Its V1 release contains 120 tasks in 12 groups, with five training and five held-out test tasks per group. Full automation enables the pipeline to expand the suite to 240 tasks in 24 groups (V2) within two days, providing a practical response to contamination. Using GDPevo, we evaluate four agents, each comprising a harness and a model, under four supervision types. Self-evolution consistently improves held-out accuracy by up to 16.44 percentage points. But the best evolved agents remain far below the fully informed oracle ceiling of 91.6%, indicating that the self-evolution ability of current agents remains far from fully realized. We publicly release the pipeline, benchmark, and full evaluation results at https://github.com/Prism-Shadow/GDPevo.
arxiv_id: "2608.03764"
doi: "10.48550/arXiv.2608.03764"
url: "https://arxiv.org/abs/2608.03764v1"
pdf: "https://arxiv.org/pdf/2608.03764v1"
github:
- "https://github.com/Prism-Shadow/GDPevo"
- "https://github.com/bird-bench/livesqlbench"
research_directions:
- "Artificial Intelligence"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "ERP"
- "healthcare workflow"
- "business rules"
- "business workflows"
- "generative AI agents"
- "automated data processing pipeline"
- "contaminated data"
- "held-out evaluation"
arxiv_categories:
- "cs.AI"
citation_count: 9
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:46:52Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:46:47Z"
nickname: "GDPevo"
collection_added_at: "2026-08-19"
tags:
- "Self-Evolution"
- "Finance & Business"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
  mode:
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

智能体自我演化会根据既往经验更新持久状态，并在相关任务中复用这些状态以取得更好表现。然而，自我演化很难评测：现有基准对高经济价值任务的覆盖有限，训练与测试任务的设计未必能将测试增益明确归因于训练经验，而且容易受到数据污染。GDPevo 是一个面向演化设计、以 GDP 相关企业工作流为基础的基准，并配套全自动数据生成流水线。其核心机制“规则杂交”会把企业工作流拆解为原子业务规则，将不同规则子集分配到训练任务，再在留出测试任务中重新组合，从而使测试阶段的增益具有可归因性。GDPevo 覆盖 CRM、ERP、金融、医疗、法律和数据工作流。V1 包含 12 组共 120 个任务，每组有 5 个训练任务和 5 个留出测试任务；全自动流水线可在两天内扩展到 24 组、240 个任务的 V2，以降低污染风险。研究在 4 种监督信号下评测了 4 个由 Harness 和模型组成的智能体，自我演化可使留出准确率最高提升 16.44 个百分点。但最强演化智能体仍远低于 91.6% 的完整信息上限，说明当前智能体的自我演化能力尚未被充分实现。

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
