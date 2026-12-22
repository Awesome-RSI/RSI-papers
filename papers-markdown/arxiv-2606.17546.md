---
title: "SEAGym: An Evaluation Environment for Self-Evolving LLM Agents"
nickname: "SEAGym"
authors:
- "Congjie Zheng"
- "Chuanyi Xue"
- "Bin Liang"
- "Jun Yang"
- "Changshui Zhang"
institutions:
- "Tsinghua University"
- "Department of Automation, Tsinghua University, Beijing, 100084, China"
- "Beijing National Research Center for Information Science and Technology (BNRist), Tsinghua University, Beijing, 100084, China {zhengcj24, xcy22}@mails.tsinghua.edu.cn {bliang, yangjun603}@tsinghua.edu.cn, zcs@mail.tsinghua.edu.cn"
year: 2026
published_at: "2026-06-16T05:50:55Z"
updated_at: "2026-06-16T05:50:55Z"
collection_added_at: "2026-09-15"
abstract: "Self-evolving LLM-based agents improve mainly by changing their agent harness: the structured execution layer around a base model, including prompts, memory, tools, middleware, runtime state, and the model-tool interaction loop. Existing evaluations often reduce this process to isolated task scores or a single sequential curve, obscuring whether an update produces reusable improvement, overfits recent tasks, increases cost, or harms older behavior. We introduce SEAGym, an evaluation environment for measuring agent harness updates across training, validation, test, replay, and cost records. SEAGym turns Harbor-compatible benchmarks into dynamic self-evolution task sources with train batches, frozen update-validation, held-out ID and OOD transfer views, replay diagnostics, and saved snapshot and metric records. Instantiating SEAGym on Terminal-Bench 2.0 and HLE, we compare ACE, TF-GRPO, and AHE under a shared epoch/batch protocol. The results show that these evaluation views provide complementary signals about the evolution process: frequent updates may fail to improve held-out performance, useful intermediate snapshots may collapse later, and source diversity and model backend can affect harness reliability."
doi: "10.48550/arXiv.2606.17546"
url: "https://arxiv.org/abs/2606.17546v1"
pdf: "https://arxiv.org/pdf/2606.17546v1"
tags:
- "Harness Optimization"
- "Self-Evolution"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
arxiv_id: "2606.17546"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/harbor-framework/harbor"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

SEAGym 将已有 Agent 任务改造成评测持续自我更新的环境。智能体根据训练任务的轨迹与可见反馈更新 Harness，系统则冻结各阶段快照，分别评估验证集表现、留出同分布与分布外任务的效果，以及对早期任务的保持情况。论文实验组合 Terminal-Bench 和 HLE 任务，比较更新 Memory、Skill 和代码的方法。评测流程允许调整更新单位，并记录 Token、工具调用和运行时间，以区分能力增益与额外开销；主实验将进化任务与评估数据明确分开。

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
