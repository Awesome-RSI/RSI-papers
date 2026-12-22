---
title: "Meta$^2$: Precomputing Reusable Knowledge for Online Harness Evolution in Long-Horizon Agents"
nickname: "Meta²"
authors:
- "Lingzhi Yuan"
- "Yiguang Cai"
- "Weize Liu"
- "Siqi Yang"
- "Feijiang Han"
- "Yongkyun Lee"
- "Udari Madhushani Sehwag"
- "Furong Huang"
institutions:
- "University of Maryland"
- "University of Washington"
- "University of Illinois Urbana-Champaign"
- "Scale AI"
- "All Purpose AI"
- "University of Maryland; 2University of Washington; 3University of Illinois at Urbana-Champaign; 4Scale AI; ∀ All Purpose AI Harness optimization improves long-horizon agents by refining the prompts, tools, memory, and hooks around a frozen model. Offline methods can learn from completed trajectories, but deploy one shared harness for the task agent that may overfits training tasks and cannot react to evidence revealed during a new run. Online evolution can adapt before, during or after one run through an evolver, but may have to reason about every intervention from scratch, or rely on verifier feedback which is usually unavailable at test-time. We introduce Meta2, which moves offline optimization one level up: rather than optimizing a shared harness, it learns reusable knowledge for harness evolution and applies it within each task online. Offline, Meta2 learns a textual Meta-Skill ℳ by contrasting training rollouts of the same task agent under three configurations: without an evolver, with an evolver guided by the current version of ℳ, and with an evolver given privileged verifier information available only during training. Contrasts in trajectories and outcomes are aggregated across tasks to refine ℳ into reusable guidance on when and how to evolve, when to leave the harness unchanged, and which interventions to avoid. Online, an evolver combines the frozen ℳ with emerging trajectory evidence to decide whether to KEEP the harness unchanged or EVOL VE it through a task-local edit. Each edit shapes the remainder of the same run, preserving its environment state and accumulated progress. This way, evolution guidance transfers across tasks while realized harness edits remain task-local, and held-out verifier feedback is never available to the evolver. On two long- horizon benchmarks Terminal-Bench 2.1 and DeepSWE 1.1, Meta2 achieves the highest performance among evaluated methods with GPT-5.6-Terra, reaching 81.00% and 44.44%, respectively. Ablations support the value of contrastive evolution guidance and keeping online harness edits task-local. Project: https://meta-square.github.io/ 1. Introduction Long-horizon agents do not act through a model alone. They act through a harness: prompts that frame decisions, a context policy that preserves information, tools and hooks that enable actions, and checks for completion [ 26, 35, 45, 51]. These mechanisms are often fixed before execution, yet the need to adapt them emerges during execution. A missing tool becomes apparent when the agent tries to use it; an overlooked constraint may surface in an intermediate artifact; and a one-time warning may need to become a recurring check. A harness chosen in advance must anticipate such situations before the trajectory that exposes them exists. Because different tasks expose different interface and control needs, hand-designed harnesses [ 3, 5, 36, 49] must either anticipate a wide range of situations or be specialized manually. Automatic harness optimization reduces this burden, but most methods still make their consequential choices outside the active run. Offline methods optimize prompts, memory, tools, workflows, or complete harness programs on training tasks and deploy one shared artifact [ 1, 20, 24, 50, 54, 56, 58, 60]. This shared artifact may overfit training tasks and cannot react to evidence revealed during a new run. Online methods adapt the harness after the target task becomes available. Some customize it from the target instruction before execution ( pre-run) or revise it using feedback from completed attempts ( after-run) [ 39, 43, 57]. Recent systems support within-run evolution by updating prompts, tools, skills, or memory during execution [ 6, 18, 46, 47]. Such within-run harness evolution can be viewed as a practical step ∗Equal contribution. Preprint. Correspondence: {lingzhiy,furongh}@umd.edu. arXiv:2611.05139v1 [cs.AI] 3 Nov 2026"
year: 2026
published_at: "2026-11-03T16:19:21Z"
updated_at: "2026-11-03T16:19:21Z"
collection_added_at: "2026-11-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Harness optimization improves long-horizon agents by refining the prompts, tools, memory, and hooks around a frozen model. Offline methods can learn from completed trajectories, but deploy one shared harness that may overfit training tasks and cannot react to evidence revealed during a new run. Online evolution can adapt before, during, or after one run through an evolver, but may have to reason about every intervention from scratch or rely on verifier feedback that is usually unavailable at test time. We introduce Meta$^2$, which moves offline optimization one level up: rather than optimizing a shared harness, it learns reusable knowledge for harness evolution and applies it within each task online. Offline, Meta$^2$ learns a textual Meta-Skill $M$ by contrasting training rollouts of the same task agent under three configurations: without an evolver, with an evolver guided by the current version of $M$, and with an evolver given privileged verifier information available only in training. Contrasts in trajectories and outcomes are aggregated across tasks to refine $M$ into reusable guidance on when and how to evolve, when to leave the harness unchanged, and which interventions to avoid. Online, an evolver combines the frozen $M$ with emerging trajectory evidence to decide whether to KEEP the harness unchanged or EVOLVE it through a task-local edit. Each edit applies to the rest of the same run without resetting its environment or progress. Thus, evolution guidance transfers across tasks while harness edits remain task-local, and held-out verifier feedback is never available to the evolver. On two long-horizon benchmarks, Terminal-Bench 2.1 and DeepSWE 1.1, Meta$^2$ achieves the highest performance among evaluated methods with GPT-5.6-Terra, reaching 81.00% and 44.44%, respectively. Ablations support the value of contrastive evolution guidance and keeping online harness edits task-local."
summary: "Learns a textual Meta-Skill offline by contrasting training runs of the same task agent without an evolver, with an evolver guided by the current Meta-Skill, and with an evolver given verifier access; at test time, the frozen Meta-Skill guides an evolver that keeps or edits the agent's harness at checkpoints within each run, discarding edits afterward."
doi: "10.48550/arXiv.2611.05139"
url: "https://arxiv.org/abs/2611.05139v1"
pdf: "https://arxiv.org/pdf/2611.05139v1"
research_directions:
- "Artificial Intelligence"
arxiv_categories:
- "cs.AI"
arxiv_id: "2611.05139"
github:
- "https://github.com/deepseek-ai/deepseek-harness"
- "https://github.com/earendil-works/pi"
- "https://github.com/nex-agi/NexAU"
- "https://github.com/openai/codex"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Step"
  - "Event"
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

离线对比同一任务智能体在三种设置下的训练运行（不加演化器、由当前 Meta-Skill 指导的演化器、能看到验证器信息的演化器），学习文本形式的 Meta-Skill；测试时，冻结的 Meta-Skill 指导演化器在每次运行的检查点决定保留或修改智能体的 Harness，修改只在本次运行内有效。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
