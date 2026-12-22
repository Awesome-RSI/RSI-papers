---
title: "Dream-RSI: Recursive Self-Improvement through Evolving Worlds"
authors:
  - Tong Zheng
  - Xidong Wu
  - Zheng Zhang
  - Zhankui He
  - Chaoyi Zhang
  - Benjamin Coleman
  - Ruoqiao Wei
  - Di Bai
  - Haolin Liu
  - Rui Liu
  - Xue Wang
  - Yue Zhuan
  - Wang-Cheng Kang
  - Renkai Xiang
  - Heng Huang
  - Xinwu Cheng
  - Yunsong Guo
institutions:
  - Google
  - University of Maryland, College Park
  - Google DeepMind
  - University of Virginia
year: 2026
nickname: Dream-RSI
published_at: 2026-09-14T00:10:47Z
updated_at: 2026-10-06T09:37:58Z
collection_added_at: 2026-09-15
venue: arXiv preprint
publication_status: preprint
abstract: "Recursive self-improvement is becoming essential for autonomous AI agents, whose progress depends on discovering high-value solutions across complex domains. Effective exploration drives this process, yet managing and improving exploration strategies remains a major bottleneck. Current systems face a fundamental dilemma: fixed strategies fail to adapt as search spaces scale, while online policy optimization must navigate vast meta-search spaces under delayed, expensive feedback from long-horizon rollouts. We introduce \\textsc{Dream-RSI}, a framework for scalable, recursively self-improving exploration. A lightweight orchestration layer makes exploration explicit and programmable while leaving the underlying base agent unchanged. Our key insight is that accumulated discovery history can act as a replay simulator over the realized search space. By dreaming within this simulator built from historical discovery trees, \\textsc{Dream-RSI} obtains immediate, low-cost off-policy feedback to evaluate and refine exploration policies without repeated, expensive online evaluation. The improved policy is then redeployed online to drive further discovery, continuously expanding the simulator pool in a self-improving loop. Across 9 tasks in 4 domains, \\textsc{Dream-RSI} achieves competitive quality and improves discovery efficiency in several settings."
summary: Replays recorded discovery trees to evaluate and revise exploration-policy code cheaply, then redeploys the selected policy to guide fresh searches and expand the history available for improvement.
arxiv_id: "2609.14858"
doi: 10.48550/arXiv.2609.14858
url: https://arxiv.org/abs/2609.14858v2
pdf: https://arxiv.org/pdf/2609.14858v2
github:
  - https://github.com/zhengkid/Dream-RSI
  - https://github.com/algorithmicsuperintelligence/openevolve
research_directions:
  - Natural Language Processing
research_keywords:
  - Self-Evolving Models
  - AI Agents
  - Parameter-Efficient Fine-Tuning
arxiv_categories:
  - cs.CL
rsi_taxonomy:
  artifact:
    - Non-parametric
    - Harness code
    - Context
    - Memory
  mode:
    - Online
  topology:
    - Sequential
  selection:
    - Combined metrics
  updater:
    - Teacher
  source:
    - Benchmark
    - Environment
    - Executable verifier
  feedback:
    - Score
    - Binary
    - Non-binary
    - Non-score
    - Other
  frequency:
    - Batch
  scope:
    - Specialized
collection_metadata:
  collection: awesome-rsi
  type: method
  repository: https://github.com/Awesome-RSI/awesome-rsi
metadata_sources:
  - awesome-rsi
  - arxiv
  - pdf
extracted_at: 2026-12-22T10:58:18Z
warnings:
  - "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
  - 'Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {"message": "Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form", "code": "429"}'
  - 引用数暂不可用；可稍后重试，或通过环境变量配置 API Key
---

## 摘要

递归自我改进（Recursive Self-Improvement）正在成为自主人工智能智能体的一项关键能力。对于这类智能体而言，其能力进步依赖于在复杂领域中不断探索并发现高价值解决方案。有效的探索是推动这一过程的核心动力，但如何管理和优化探索策略，仍然是当前面临的主要瓶颈。

现有系统面临一个根本性困境：一方面，固定的探索策略难以随着搜索空间规模的扩大而动态适应；另一方面，在线策略优化需要在庞大的元搜索空间（Meta-Search Space）中进行探索，同时还必须应对长周期执行过程（Long-Horizon Rollouts）所带来的反馈延迟和高昂评估成本。

为此，我们提出了 **Dream-RSI**，一种面向可扩展递归自我改进探索的框架。

该框架引入了一个轻量级的编排层（Orchestration Layer），将探索过程显式化、可编程化，同时保持底层基础智能体（Base Agent）不变。

我们的核心洞察是：**不断积累的历史发现记录，可以充当一个基于真实搜索空间构建的回放模拟器（Replay Simulator）。**

具体而言，Dream-RSI 利用历史发现树（Historical Discovery Trees）构建模拟器，并在其中进行「梦境探索」（Dreaming）。通过这种方式，Dream-RSI 能够获得即时且低成本的离策略反馈（Off-Policy Feedback），从而评估和优化探索策略，而无需反复进行成本高昂的在线评估。

经过改进的探索策略随后会被重新部署到在线环境中，以驱动新一轮的探索和发现。随着新发现不断产生，模拟器资源池也会持续扩充，由此形成一个不断自我改进的闭环。

在涵盖 **4 个领域、9 项任务**的实验中，Dream-RSI 实现了具有竞争力的结果质量，并在多个实验场景下提高了发现效率。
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
