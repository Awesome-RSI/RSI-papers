---
title: "SkillNEO: Non-Elitist Evolutionary Optimization of Agent Skills"
nickname: "SkillNEO"
authors:
- "Enze Ma"
- "Chunyu Miao"
- "Yankai Chen"
- "Jie Yang"
- "Liancheng Fang"
- "Kening Zheng"
- "Hanrong Zhang"
- "Muyao Xu"
- "Xinle Yu"
- "Chengze Li"
- "Wei-Chieh Huang"
- "Ziwei Ren"
- "Yunhao Du"
- "Zhixiang Shen"
- "Xue Liu"
- "Philip S. Yu"
- "Zhen Wang"
institutions:
- "University of Illinois Chicago"
- "Mohamed bin Zayed University of Artificial Intelligence"
- "University of California, San Diego"
- "University of California, Los Angeles"
- "Independent Researcher"
- "University of Texas at Arlington"
year: 2026
published_at: "2026-10-14T20:57:26Z"
updated_at: "2026-10-20T23:30:08Z"
collection_added_at: "2026-11-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent skills turn procedural knowledge into reusable artifacts, allowing LLM agents to accumulate and refine expertise through experience. Building on this, skill evolution iteratively improves skills using execution feedback. However, improvement may require several interdependent edits, so low-reward versions can still be worth developing. Requiring immediate reward gains can discard useful partial repairs before their benefits emerge. Non-elitist evolution allows new versions to receive further edits despite scoring below earlier ones. For agent skills, this calls for evidence of what to preserve and repair next. We introduce SkillNEO (Non-Elitist Evolutionary Optimization for Agent Skills), which separately selects a version to use and versions to keep improving. Comparing how related versions perform the same task reveals working steps to preserve and remaining failures to fix. It can also revisit and revise earlier versions using later evidence. Across 86 SkillsBench tasks in eight domains, including software engineering and office work, SkillNEO raises GPT-5.4 Mini's average reward from 49.1% to 66.4%, within GPT-5.5 and GPT-5.6 Luna's original-skill range. Mini executes tasks, proposes revisions, and edits skills; final evaluation uses the same task instances. Gains span all eight domains. The same skills improve stronger models without further editing. On the 41 tasks with modified skills, reuse improves Luna by 10.5 percentage points and places GPT-5.5 10.6 points above its published original-skill reference. Execution records show these skills can benefit stronger models even when Mini still fails some task requirements. Search histories also show lower-scoring versions leading to skills ultimately selected for use. Together, these findings show that skill evolution can turn a weaker model's partial progress into reusable procedural knowledge for improving more capable agents."
summary: "Evolves each task's skill bundle of instructions, scripts, and resources non-elitistly: a proposer compares repeated, parent–child, and sibling executions to specify edits, including grafts from other branches; lower-scoring children can still be developed, while the deployed bundle changes only when a child's three-run mean reward beats it."
doi: "10.48550/arXiv.2610.20926"
url: "https://arxiv.org/abs/2610.20926v2"
pdf: "https://arxiv.org/pdf/2610.20926v2"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
arxiv_id: "2610.20926"
github:
- "https://github.com/benchflow-ai/skillsbench-trajectories"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

以非精英方式演化每个任务的 Skill 包（指令、脚本和资源）：提议者对比同一版本的重复执行以及父子、兄弟版本的执行来指定修改，也可从其他分支嫁接流程；得分较低的子版本仍可继续改进，而部署版本只有在子版本三次运行的平均奖励超过它时才会被替换。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
