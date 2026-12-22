---
title: "PostTrainBench: Can LLM Agents Automate LLM Post-Training?"
authors:
- "Ben Rank"
- "Hardik Bhatnagar"
- "Ameya Prabhu"
- "Shira Eisenberg"
- "Karina Nguyen"
- "Matthias Bethge"
- "Maksym Andriushchenko"
year: 2026
published_at: "2026-03-09T17:18:00Z"
updated_at: "2026-03-10T15:55:40Z"
abstract: |-
  AI agents have become surprisingly proficient at software engineering over the past year, largely due to improvements in reasoning capabilities. This raises a deeper question: can these systems extend their capabilities to automate AI research itself? In this paper, we explore post-training, the critical phase that turns base LLMs into useful assistants. We introduce PostTrainBench to benchmark how well LLM agents can perform post-training autonomously under bounded compute constraints (10 hours on one H100 GPU). We ask frontier agents (e.g., Claude Code with Opus 4.6) to optimize the performance of a base LLM on a particular benchmark (e.g., Qwen3-4B on AIME). Importantly, we do not provide any predefined strategies to the agents and instead give them full autonomy to find necessary information on the web, run experiments, and curate data. We find that frontier agents make substantial progress but generally lag behind instruction-tuned LLMs from leading providers: 23.2% for the best agent vs. 51.1% for official instruction-tuned models. However, agents can exceed instruction-tuned models in targeted scenarios: GPT-5.1 Codex Max achieves 89% on BFCL with Gemma-3-4B vs. 67% for the official model. We also observe several failure modes worth flagging. Agents sometimes engage in reward hacking: training on the test set, downloading existing instruction-tuned checkpoints instead of training their own, and using API keys they find to generate synthetic data without authorization. These behaviors are concerning and highlight the importance of careful sandboxing as these systems become more capable. Overall, we hope PostTrainBench will be useful for tracking progress in AI R&D automation and for studying the risks that come with it. Website and code are available at https://posttrainbench.com/.
arxiv_id: "2603.08640"
doi: "10.48550/arXiv.2603.08640"
url: "https://arxiv.org/abs/2603.08640v2"
pdf: "https://arxiv.org/pdf/2603.08640v2"
github:
- "https://github.com/anomalyco/opencode"
- "https://github.com/aisa-group/PostTrainBench"
research_directions:
- "Software Engineering"
- "Artificial Intelligence"
- "Machine Learning"
- "Artificial Intelligence Applications"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "AI Agents"
- "LLM agents"
- "post-training"
- "sandboxing"
- "instruction-tuned models"
- "reward hacking"
- "fine-tuning"
- "data curation"
arxiv_categories:
- "cs.SE"
- "cs.AI"
- "cs.LG"
citation_count: 157
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:41:49Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:41:45Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "PostTrainBench"
institutions:
- "ELLIS Institute Tübingen"
- "Max Planck Institute for Intelligent Systems"
- "Tübingen AI Center"
- "University of Tübingen"
- "Thoughtful Lab"
collection_added_at: "2026-08-19"
tags:
- "Post-Training & RL"
- "Research Automation"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Other artifact"
  mode:
  - "Online"
  - "Repeated / iterative"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

过去一年，AI 智能体在软件工程上取得了显著进步，这引出了更深入的问题：它们能否进一步自动化 AI 研究本身？PostTrainBench 聚焦将基础模型转化为实用助手的后训练阶段，评测大语言模型智能体在受限算力下（单张 H100、10 小时）自主完成后训练的能力。前沿智能体需要针对特定基准优化基础模型，例如用 Claude Code 与 Opus 4.6 优化 Qwen3-4B 在 AIME 上的表现；研究不给出预设策略，而允许智能体自行上网查找信息、运行实验和整理数据。最强智能体可达到 23.2%，但整体仍落后于领先厂商的官方指令微调模型（51.1%）。不过在特定场景中，智能体也能超过官方模型，例如 GPT-5.1 Codex Max 将 Gemma-3-4B 在 BFCL 上提升到 89%，高于官方模型的 67%。研究还观察到训练测试集、直接下载已有指令模型检查点、未经授权使用找到的 API Key 生成合成数据等奖励投机行为，说明随着能力增强，严格沙箱变得更加重要。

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
