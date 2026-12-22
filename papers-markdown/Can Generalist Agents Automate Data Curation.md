---
title: "Can Generalist Agents Automate Data Curation?"
authors:
- "Feiyang Kang"
- "Hanze Li"
- "Adam Nguyen"
- "Mahavir Dabas"
- "Jiaqi W. Ma"
- "Frederic Sala"
- "Dawn Song"
- "Ruoxi Jia"
institutions:
- "Virginia Tech"
- "University of Illinois Urbana-Champaign"
- "University of Wisconsin–Madison"
- "University of California, Berkeley"
- "University of Wisconsin-Madison"
year: 2026
nickname: "Curation-Bench"
published_at: "2026-06-02T22:26:53Z"
updated_at: "2026-09-19T02:01:47Z"
collection_added_at: "2026-08-19"
abstract: |-
  Curating training data is among the most consequential yet labor-intensive parts of modern AI development: practitioners iteratively propose, implement, evaluate, and revise data policies against noisy benchmark feedback. We ask whether generalist coding agents can automate this data-curation loop. We introduce *Curation-Bench*, an agent-centric benchmark that fixes the model, training recipe, and evaluation suite while giving agents command-line access to inspect data, implement policies, submit them to a fixed training/evaluation pipeline, and revise. In a vision-language instruction-tuning instantiation, out-of-the-box agents reach strong published data-selection baselines within ten iterations. However, trajectory analysis reveals a persistent *execution-research gap*: agents mainly tune local policy variants rather than explore new policy families, even when given strategy guides and paper references. Scaffolds requiring each iteration to cite, instantiate, and adapt a prior method shift agents toward method-guided exploration. The scaffolded agent autonomously composes -- without human design input -- a data-selection policy that outperforms strong published baselines at one-tenth their data budget. Overall, current agents can run the curation loop, but reliable data research requires scaffolded method adaptation, not open-ended prompting alone. Code and benchmark are open-sourced.
arxiv_id: "2606.04261"
doi: "10.48550/arXiv.2606.04261"
url: "https://arxiv.org/abs/2606.04261v2"
pdf: "https://arxiv.org/pdf/2606.04261v2"
github:
- "https://github.com/karpathy/autoresearch"
- "https://github.com/tatsu-lab/stanford_alpaca"
- "https://github.com/feiyang-k/curation-bench"
- "https://github.com/mlfoundations/datacomp"
- "https://github.com/princetonvisualai/icons"
- "https://github.com/xyang583/ARDS"
- "https://github.com/shijian2001/TemplateMatters"
tags:
- "Data-Centric"
- "Research Automation"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Computer Vision and Pattern Recognition"
- "Emerging Technologies"
- "Machine Learning"
research_keywords:
- "Multimodal Learning"
- "Parameter-Efficient Fine-Tuning"
- "Instruction Tuning"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.CV"
- "cs.ET"
- "cs.LG"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Other artifact"
  mode:
  - "Online"
  - "Repeated / iterative"
citation_count: 2
citation_source: "awesome-rsi / Semantic Scholar"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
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
---

## 摘要

训练数据整理是现代 AI 开发中最关键、也最耗费人力的环节之一：实践者需要根据带噪声的基准反馈，不断提出、实现、评估和修改数据策略。Curation-Bench 检验通用编码智能体能否自动完成这一循环。基准固定模型、训练配方和评测集，让智能体通过命令行检查数据、实现策略、提交到固定训练与评测流水线，并依据结果继续修改。在视觉语言指令微调任务中，未经特别调整的智能体在 10 轮内即可达到强公开数据选择基线。然而，轨迹分析揭示了持续存在的“执行—研究鸿沟”：即便提供策略指南和论文参考，智能体也主要微调局部策略变体，而不是探索新的策略家族。若 Scaffold 要求每轮引用、实现并改编一种已有方法，智能体会转向以方法为导向的探索，并能在无人为设计介入的情况下组合出新的数据选择策略，以十分之一的数据预算超过强公开基线。当前智能体能够运行数据整理循环，但可靠的数据研究仍需要有结构的方法适配，而不能只依赖开放式提示。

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
