---
title: "Designer-RSI: Evolving Procedural Memory from User Traffic for Graphic Design Agent"
authors:
- "Hongyang Du"
- "Lan Yan"
- "Christian Flores"
- "Asim Kadav"
institutions:
- "Adobe 2Brown University Correspondence:hongyang_du@brown.edu Deployed software agents face a continuous stream of user\
  \ requests while their foundation-model weights remain frozen between releases. Recursive self-improvement (RSI) via external\
  \ memory offers a practical path to continual adaptation, yet prior methods largely assume programmatic verifiers, cheap\
  \ retries, or a single global prompt. Creative software breaks these assumptions, as open-ended visual briefs lack ground\
  \ truth, VLM judges are noisy, and multi-step tool executions are costly and confounded by external assets. We present Designer-RSI,\
  \ which evolves a modularSKILL.md skill bank from unlabeled design trajectories for an agent spanning over230raster, vector,\
  \ and layout tools. Designer-RSI coupleswidening(acquiring new skills for recurring capability gaps) withdeepening(revising\
  \ failing skills by contrasting successful and failed runs), and screens updates through a Pareto-stylematched replay gatethat\
  \ requires strict gains on sampled briefs without local regressions. Across held-out product briefs, eight external benchmarks,\
  \ and two backbones, traffic-driven evolution outperforms static documentation skills, lifts execution success up to99.8%,\
  \ improves requirement fulfillment, and reaches up to a67.6% blind win rate over the base agent. Ablations further show\
  \ that skill acquisition and revision are strongly synergistic: neither suffices alone, and reliable gains require evolving\
  \ coverage and execution quality together. 1 Introduction Once deployed, software agents process a continuous stream of\
  \ user requests that expose missing workflows, brittle tool sequences, and recurring failure modes. Because frontier foundation\
  \ models remain frozen between releases, deployed agentsrepeatthesamemistakesacrosssessions. Recursiveself-improvement(RSI)[\
  \ 9,35,37]offersadirectwaytoclose this loop: an agent executes tasks, distills operational lessons from its trajectories,\
  \ and uses the updated capabilities to serve subsequent traffic. Despite growing interest, practical demonstrations of RSI\
  \ remain largely confined to sandboxed environments with clean programmatic verifiers, such as code generation with unit\
  \ tests [35, 37], game worlds with explicit state checks [28], or short-horizon tasks where same-task retries are cheap\
  \ [23,31,39]. In creative software, live traffic lacks ground-truth outputs and human labels, while unverified updates risk\
  \ breaking live workflows. Professional graphic design shows why complex creative systems resist both static prompt engineering\
  \ and off-the-shelf memoryevolution. Turninganopen-endedbriefintoaneditable,multi-layerdocument[ 10,13,14]requiresorchestrating\
  \ over 230tools across photo editing, vector illustration, and page layout [16,29]. Upfront manual curation falls short:\
  \ workflows distilled from product documentation fail to outperform a no-skill baseline because help articles explain individual\
  \ features in isolation rather than end-to-end workflows. At the same time, design trajectories break standard assumptions\
  \ in agent memory learning [21,31,33,38,39,41]: visual outputs lack programmatic oracles while VLM judges exhibit run-to-run\
  \ drift and order bias [7, 27, 30, 40] confounded by retrieved stock assets; capabilities span hundreds of tools that must\
  \ be retrieved selectively rather than stuffed into one prompt; and single sessions run up to15 minutes and hundreds of\
  \ thousands of tokens, ruling out online trial-and-error retries. To make RSI work in this setting, we build Designer-RSI\
  \ around an external, human-auditableskill bankof modular SKILL.md workflows while keeping all foundation models frozen\
  \ (Figure 1). Our offline evolution loop rests on two principles. First, procedural memory evolves along two coupled axes:wideningexpands\
  \ coverage by distilling new skills when uncovered subtasks recur across requests, whiledeepeningimproves reliability by\
  \ revising failure-prone skills through contrasts between their successful and failed executions. Second, we decouple open-ended\
  \ proposal from conservative admission: every candidate addition or revision must pass amatched replay gate[18, 25] that\
  \ compares 1 arXiv:2609.22086v3 [cs.AI] 23 Nov 2026"
year: 2026
published_at: "2026-09-18T17:59:56Z"
updated_at: "2026-11-23T22:35:29Z"
abstract: |-
  Deployed software agents face a continuous stream of user requests while their foundation-model weights remain frozen between releases. Recursive self-improvement (RSI) via external memory offers a practical path to continual adaptation, yet prior methods largely assume programmatic verifiers, cheap retries, or a single global prompt. Creative software breaks these assumptions, as open-ended visual briefs lack ground truth, VLM judges are noisy, and multi-step tool executions are costly and confounded by external assets. We present Designer-RSI, which evolves a modular skill bank from unlabeled design trajectories for an agent spanning over 230 raster, vector, and layout tools. Designer-RSI couples widening (acquiring new skills for recurring capability gaps) with deepening (revising failing skills by contrasting successful and failed runs), and screens updates through a Pareto-style matched replay gate that requires strict gains on sampled briefs without local regressions. Across held-out product briefs, eight external benchmarks, and two backbones, traffic-driven evolution outperforms static documentation skills, lifts execution success up to 99.8%, improves requirement fulfillment, and reaches up to a 67.6% blind win rate over the base agent. Ablations further show that skill acquisition and revision are strongly synergistic: neither suffices alone, and reliable gains require evolving coverage and execution quality together.
arxiv_id: "2609.22086"
doi: "10.48550/arXiv.2609.22086"
url: "https://arxiv.org/abs/2609.22086v3"
pdf: "https://arxiv.org/pdf/2609.22086v3"
research_directions:
- "Artificial Intelligence"
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "cs.CV"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:51:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Designer-RSI"
collection_added_at: "2026-09-28"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Expands and repairs a graphic-design agent's procedural skill bank from user-task experience, admitting changes only when
  matched replays improve outcomes without regressing observed successes.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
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
  - "Specialized"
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
