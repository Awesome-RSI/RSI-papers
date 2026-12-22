---
title: "OpenSkill: Open-World Self-Evolution for LLM Agents"
authors:
- "Zhiling Yan"
- "Dingjie Song"
- "Hanrong Zhang"
- "Wei Liang"
- "Yuxuan Zhang"
- "Yutong Dai"
- "Lifang He"
- "Philip S. Yu"
- "Ran Xu"
- "Xiang Li"
- "Lichao Sun"
institutions:
- "Lehigh University"
- "University of Illinois Chicago"
- "University of British Columbia"
- "Vector Institute"
- "Salesforce AI Research"
- "Massachusetts General Hospital and Harvard Medical School ∗Equal contribution, †Corresponding author Self-evolving agents\
  \ requires adaptation after deployment, but existing approaches assume a usable learning loop, such as curated skills, successful\
  \ trajectories, or verifier signals. Real open-world deployments may provide none of these, offering only a task prompt.\
  \ In this work, we studyopen- world self-evolution, where an agent must build both its skills and its own verification signals\
  \ from scratch, using open-world resources but no target-task supervision. We proposeOpenSkill, a framework that bootstraps\
  \ this loop: it acquires grounded knowledge and verification anchors from documentation, repositories, and the web, synthesizes\
  \ them into transferable skills, and refines those skills against self-built virtual tasks grounded in the anchors rather\
  \ than in target answers. The open world thus supplies both the knowledge to be learned and a supervision-independent practice\
  \ environment, with target-task supervision reserved for final evaluation. Across three benchmarks and two target agents,OpenSkillattains\
  \ the best automated pass rate while satisfying the no-supervision constraint. Analysis shows its skills transfer across\
  \ models without model-specific adaptation, and its self-built verifier aligns with ground-truth outcomes despite never\
  \ accessing them. Code:https://github.com/OpenLAIR/OpenSkill Website:https://openlair.github.io/openskill/ 1 Introduction\
  \ LLM agents can use tools and external resources to solve open-ended tasks beyond text generation (Yao et al., 2022; Schick\
  \ et al., 2023; Zhou et al., 2023; Nakano et al., 2021; Yang et al., 2024). Because such tasks change across environments,\
  \ self-evolving agents aim to improve after deployment by accumulating reusable knowledge or behavior (Shinn et al., 2023;\
  \ Wang et al., 2023; Zhang et al., 2026b; Xia et al., 2026). Existing self-evolving agents often assume a usable learning\
  \ loop, such as curated skills, successful traces, or task feedback (Zhang et al., 2026b; Xia et al., 2026). Real open-world\
  \ deployments may provide only a seed task prompt, with no initial skills or verifier for judging improvement. We call this\
  \ capabilityopen-world self-evolution(Figure 1). Here the agent starts from only a seed task prompt and open-world resources,\
  \ and must build both its skills and its verification signals from scratch. These resources include independently accessible\
  \ evidence such as documentation, repositories, papers, tutorials, and web pages, but exclude hidden target answers, rewards,\
  \ verifier outputs, or solution traces. Facts alone are not enough: the same evidence must supply the learning loop itself.\
  \ This means building two coupled components:skill contentthat captures what to learn, and averification signalthat can\
  \ improve those skills without target-task supervision. Limitation 1: skill construction.Existing approaches often rely\
  \ on human-written skills, model-generated knowledge, or skills distilled from successful trajectories (Wang et al., 2023;\
  \ Zhang et al., 2026b; Huang et al., 2025a; Ma et al., 2026; Yang et al., 2026). These sources are costly, bounded by prior\
  \ knowledge, or unavailable before successful task attempts. In an open-world setting, the agent must instead infer what\
  \ to learn, acquire external evidence, and turn it into reusable skills. This matters because many tasks require current\
  \ or domain-specific knowledge, and recent benchmarks show that skill quality is often the limiting 1 arXiv:2606.06741v1\
  \ [cs.AI] 4 Jun 2026"
- "Salesforce (United States)"
- "Harvard University"
- "Massachusetts General Hospital"
year: 2026
published_at: "2026-06-04T21:55:48Z"
updated_at: "2026-06-04T21:55:48Z"
abstract: |-
  Self-evolving agents requires adaptation after deployment, but existing approaches assume a usable learning loop, such as curated skills, successful trajectories, or verifier signals. Real open-world deployments may provide none of these, offering only a task prompt. In this work, we study open-world self-evolution, where an agent must build both its skills and its own verification signals from scratch, using open-world resources but no target-task supervision. We propose OpenSkill, a framework that bootstraps this loop: it acquires grounded knowledge and verification anchors from documentation, repositories, and the web, synthesizes them into transferable skills, and refines those skills against self-built virtual tasks grounded in the anchors rather than in target answers. The open world thus supplies both the knowledge to be learned and a supervision-independent practice environment, with target-task supervision reserved for final evaluation. Across three benchmarks and two target agents, OpenSkill attains the best automated pass rate while satisfying the no-supervision constraint. Analysis shows its skills transfer across models without model-specific adaptation, and its self-built verifier aligns with ground-truth outcomes despite never accessing them.
arxiv_id: "2606.06741"
doi: "10.48550/arXiv.2606.06741"
url: "https://arxiv.org/abs/2606.06741v1"
pdf: "https://arxiv.org/pdf/2606.06741v1"
github:
- "https://github.com/OpenLAIR/OpenSkill"
- "https://github.com/anthropics/skills"
- "https://github.com/openai/codex"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
- "Domain Adaptation and Few-Shot Learning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "self-evolving agents"
- "LLM agents"
- "open-world learning"
- "transferable skills"
- "skill acquisition"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
citation_count: 24
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:45:05Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:44:58Z"
nickname: "OpenSkill"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Builds skills and virtual tests from open-world resources, then uses execution diagnostics and targeted retrieval to refine
  skills before target-task use.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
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
