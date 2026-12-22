---
title: "HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?"
authors:
- "Yuhao Wu"
- "Jingyuan Zhang"
- "Jiajun Shi"
- "Xinping Lei"
- "Qingshui Gu"
- "Yuxuan Zhang"
- "Zexuan Wang"
- "Chen He"
- "Chen Huang"
- "Maojia Song"
- "Zhiyuan Zeng"
- "Shaowen Wang"
- "Jinkai Liu"
- "Yunfeng Shi"
- "Jiaheng Liu"
- "Shen Yan"
- "Wenhao Huang"
- "Ge Zhang"
- "Wenxuan Zhang"
institutions:
- "ByteDance Seed"
- "Singapore University of Technology and Design"
- "Georgia Institute of Technology"
- "M-A-P"
- "TokenWave.AI Full author list in Contributions"
year: 2026
published_at: "2026-09-01T15:45:33Z"
updated_at: "2026-09-01T15:45:33Z"
abstract: |-
  As agents move from research prototypes to deployed tools, their capability increasingly depends on model-external execution infrastructure, commonly termed the agent harness. Changing this harness while holding model weights fixed can substantially alter task performance. Current agent evaluations typically report downstream performance under a chosen harness, leaving a model's ability to develop the harness itself comparatively underexplored. We introduce HarnessDev, a benchmark that shifts the unit of evaluation from task outputs to runnable infrastructure. HarnessDev covers two stages. In Creation, the agent starts from a minimal seed and a small number of cases, then builds a complete execution system. In Evolution, it starts from its own created harness and iteratively revises it using downstream execution feedback, with the goal of improving benchmark performance. We then evaluate each constructed harness on capability (task success on held-out benchmarks) and efficiency (execution-token cost). The reported Creation results cover six creator LLMs, four domains, and five downstream benchmarks totaling 2,207 unique downstream instances, with hidden evaluation tasks withheld from development. We find that generated harnesses remain substantially behind mature human-engineered references on code and on search and research, while matching or exceeding the selected references on writing and machine-learning experimentation, with large variation in execution cost. Evolution produces some performance gains, but they are unstable and transfer only partially to held-out tasks. Experiments with a fixed runtime model further show that the gains depend strongly on the model executing the harness, indicating limited transfer across models.
arxiv_id: "2609.01437"
doi: "10.48550/arXiv.2609.01437"
url: "https://arxiv.org/abs/2609.01437v1"
pdf: "https://arxiv.org/pdf/2609.01437v1"
github:
- "https://github.com/browser-use/browser-use"
- "https://github.com/openai/codex"
- "https://github.com/EQ-bench/eqbench3"
research_directions:
- "Software Engineering"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
arxiv_categories:
- "cs.SE"
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:49:20Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "HarnessDev"
collection_added_at: "2026-09-07"
tags:
- "Harness Optimization"
- "Self-Evolution"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

随着智能体从研究原型走向实际应用，其能力越来越依赖模型之外的执行基础设施，即 Agent Harness。即使模型权重保持不变，修改 Harness 也会显著改变任务表现；但现有评测通常只在选定的 Harness 下报告下游成绩，很少考察模型自行开发 Harness 的能力。HarnessDev 将评测对象从任务输出转向可运行的基础设施，并设置 Creation 与 Evolution 两个阶段：Creation 从极简 seed 和少量开发案例出发构建完整执行系统；Evolution 则从智能体自行创建的 Harness 出发，根据下游执行反馈反复修改，以提升基准表现。构建完成的 Harness 会从能力和效率两方面接受评测，分别考察留出基准上的任务成功率与执行 token 成本。Creation 实验覆盖 6 个创建模型、4 个领域和 5 个下游基准，共计 2,207 个独立实例，隐藏评测任务不会在开发阶段暴露。结果显示，模型生成的 Harness 在代码以及搜索与研究任务上仍明显落后于成熟的人工系统，但在写作和机器学习实验上可达到或超过所选参考系统。Evolution 虽能带来部分提升，却不够稳定，而且只能部分迁移到留出任务。固定运行模型的实验还表明，收益强烈依赖实际执行 Harness 的模型，跨模型迁移能力仍然有限。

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
