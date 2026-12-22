---
title: "Token-Efficient Agent Skill Evolution via Adaptive Experience Selection and Empirical Convergence"
nickname: "Skill-SEC"
authors:
- "Wenzhe Zhang"
- "Jiaxin Qi"
- "Jiaying Li"
- "Baisheng Lai"
- "Jianqiang Huang"
institutions:
- "Computer Network Information Center, Chinese Academy of Sciences"
- "Dalian University of Technology"
- "Durham University"
year: 2026
published_at: "2026-12-13T12:13:20Z"
updated_at: "2026-12-13T12:13:20Z"
collection_added_at: "2026-12-16"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Skill evolution effectively enhances foundation model agents by distilling execution feedback from target tasks into reusable operational rules. However, existing optimizers incur substantial token costs as they process training examples over multiple batches or epochs. We trace this overhead to sample redundancy from untargeted, repeated rollouts and process redundancy from continual revision and validation. To address these issues, we propose Skill Evolution with Selection and Empirical Convergence (Skill-SEC), a token-efficient closed-loop framework. Given a training set, Skill-SEC uses the current Skill and repair history to infer uncovered failure modes before execution and prioritize tasks that test them. It accepts edits when execution evidence supports their transferability and triggers termination once fresh-task outcomes under an unchanged Skill reach empirical stability, avoiding recurrent validation. Across four benchmarks and five foundation models, Skill-SEC achieves performance comparable to strong iterative optimizers, with median reductions in evolution token use of $35.7\\times$ relative to SkillOpt and $20.7\\times$ relative to SkillOpt-Lite."
summary: "Alternates uniform exploration with Skill-conditioned task selection that ranks unexecuted training tasks by falsifiable failure hypotheses, repair-pattern failure rates, diversity, and length, applies atomic Skill edits on failures via contrastive empty-Skill diagnosis without validation gating, and resets trailing observation windows on each edit until adjacent windows stabilize to stop evolution early."
url: "https://arxiv.org/abs/2612.20695v1"
pdf: "https://arxiv.org/pdf/2612.20695v1"
arxiv_categories:
- "cs.LG"
- "cs.AI"
arxiv_id: "2612.20695"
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
  - "No validation"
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
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Event"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

交替执行随机探索与基于当前技能及修订历史的定向选题（结合可证伪失败假设、修补模式失败率、多样性与长度评分），在任务失败时对照无技能诊断轨迹执行原子级技能修订且无需验证门控，并在每次修订后重置观测窗口，直至相邻窗口在固定技能下的失败率趋于稳定后提前终止进化。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
