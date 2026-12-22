---
title: "SkillHEX: Improving Agent Skills via Hypothesis-Driven Autonomous Exploration and Exploitation"
nickname: "SkillHEX"
authors:
- "Yuru Feng"
- "Yaoqi Chen"
- "Beidi Zhao"
- "Qianxi Zhang"
- "Xinjiang Wang"
- "Jianan Lu"
- "Zhirui Wang"
- "Shusen Xu"
- "Zengzhong Li"
- "Qi Chen"
institutions:
- "Microsoft"
- "University of California, San Diego"
- "University of Science and Technology of China"
- "University of British Columbia"
year: 2026
published_at: "2026-08-06T05:51:02Z"
updated_at: "2026-08-06T05:51:02Z"
collection_added_at: "2026-09-28"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Although agent skills equip LLMs with reusable procedural knowledge, manual maintenance suffers from high costs, unscalability, and misalignment. Real-world deployments thus require autonomous, on-demand skill evolution at test time, constrained by limited interaction budgets and a lack of training or validation sets. This setting introduces a severe sparse reward challenge, where outcomes conflate multiple latent failure causes. Under such ambiguity, existing methods that greedily refine a single incumbent skill are particularly vulnerable to an exploitation trap, allowing early misdiagnoses to exhaust limited trials along unproductive trajectories. To address this, we introduce SkillHEX, a closed-loop framework coupling hypothesis-driven self-verification with evidence-guided tree search. SkillHEX translates falsifiable failure hypotheses into executable tests, producing diagnostic evidence as dense reward without additional environment attempts. This evidence guides a search over persistent skill-revision branches, dynamically balancing the exploitation of supported edits with the exploration of plausible alternatives. Evaluated on 87 tasks from SkillsBench, SkillHEX outperforms existing self-evolving methods and achieves an average pass rate of 55.9% and 57.9% using GPT-5.3-Codex and Claude Opus 4.7 under a five-iteration budget, respectively."
summary: "Tests explicit failure hypotheses against cached outputs and shares the resulting evidence across skill-revision branches to guide budget-limited test-time improvement."
doi: "10.48550/arXiv.2608.05628"
url: "https://arxiv.org/abs/2608.05628v1"
pdf: "https://arxiv.org/pdf/2608.05628v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
- "AI Safety"
arxiv_categories:
- "cs.AI"
arxiv_id: "2608.05628"
citation_count: 2
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T05:54:20Z"
github:
- "https://github.com/anthropics/skills"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
  - "LLM-generated tests"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

将失败原因假设转为可执行测试，在缓存输出上验证，再把证据共享给不同 Skill 修改分支，指导有限尝试预算下的测试时改进。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
