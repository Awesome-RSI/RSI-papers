---
title: "EdgeBench: Unveiling Scaling Laws of Learning from Real-World Environments"
nickname: "EdgeBench"
authors:
- "Deyao Zhu"
- "Xin Zhou"
- "Shengling Qin"
- "Xuekai Zhu"
- "Hangliang Ding"
- "Shu Zhong"
- "Zixin Wen"
- "Zhonglin Xie"
- "Chenhui Gou"
- "Linxuan Ren"
- "Yueyang Wang"
- "Junfeng Zhong"
- "Rui Liu"
- "Tian Gao"
- "Yangguang Lin"
- "Jingyuan Zhang"
- "Maojia Song"
- "Xuan Qi"
- "Jinhong Wu"
- "Chenyang Zhang"
- "Yinzhu Piao"
- "Ziru Niu"
- "Hongbin Lin"
- "Lingxiang Meng"
- "Peng Tang"
- "Chengyao Tang"
- "Shanyu Wu"
- "Huanyu Zheng"
- "Yu Liu"
- "Liya Zhu"
- "He Wang"
- "Ming Ding"
- "Ziyu Wan"
- "Hao Liu"
- "Sibo Wang"
- "Haotian Zhu"
- "Xintian Zhang"
- "Nan Chai"
- "Yipeng Liu"
- "Panhao Lai"
- "Sihang Yuan"
- "Zixin Su"
- "Ge Zhang"
- "Wangchunshu Zhou"
- "Yantao Du"
- "Wenhao Huang"
- "Guang Shi"
institutions:
- "ByteDance Seed"
- "Performance Overall Performance over 134 Real-World Tasks During 12-Hour Environment Learning Claude Opus 4.8 GPT 5.5 GPT 5.4 GLM 5.1 DeepSeek V4 Pro 1h 2h 4h 6h 8h 12h elapsed time (hours, log scale) 10 20 30 40 50 60 Log-Sigmoid Function Precisely Fits the Environment Learning Curve model Claude Opus 4.8 GPT 5.5 GPT 5.4 GLM 5.1 DeepSeek V4 Pro R² 0.998 0.999 0.997 0.998 0.998 Smax 0.55 0.60 0.52 0.63 0.34 β 0.93 0.53 0.49 0.44 0.93 tmid 0.8h 0.9h 1.2h 4.8h 0.9h S(t) = Smax 1 + (tmid/t)β Figure 1 Overall performance follows a precise log-sigmoid relationship with environment interaction time when averaged over all 134 tasks (meanR2 = 0.998)."
year: 2026
published_at: "2026-07-06T14:39:22Z"
updated_at: "2026-07-06T14:39:22Z"
collection_added_at: "2026-08-19"
abstract: "Pretraining scaling laws reveal that model capability improves predictably with data and compute. But learning from real world environments after deployment remains far less understood. Analyzing roughly 38,000 hours of agent interaction with the environment across 134 real world tasks, we find, to the best of our knowledge, the first evidence that overall performance during environment learning follows a log-sigmoid scaling law with remarkably high precision, reaching R^2 = 0.998. Across model generations, we also find that agent learning speed roughly doubles every three months. This discovery stems from EdgeBench, a suite of 134 real world tasks with ultra-long horizons, spanning scientific discovery, software engineering, combinatorial optimization, professional knowledge work, formal mathematics, and interactive games. Each task sustains at least 12 hours of continuous agent operation under rich, multilevel feedback, and is built through substantial expert effort. We publicly release 51 tasks and our full evaluation framework to accelerate the study of how agents learn from real world experience."
doi: "10.48550/arXiv.2607.05155"
url: "https://arxiv.org/abs/2607.05155v1"
pdf: "https://arxiv.org/pdf/2607.05155v1"
tags:
- "Learning Dynamics"
- "Self-Evolution"
research_directions:
- "Natural Language Processing"
- "Machine Learning"
arxiv_categories:
- "cs.CL"
- "cs.LG"
arxiv_id: "2607.05155"
citation_count: 3
citation_source: "awesome-rsi / Semantic Scholar"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

预训练扩展定律揭示了模型能力如何随数据和算力增长，但模型部署后如何从现实环境中学习仍缺少系统认识。研究分析了智能体在 134 个真实任务中约 38,000 小时的环境交互，首次发现环境学习过程中的总体表现遵循精度很高的对数 S 形扩展定律，R² 达到 0.998；跨模型代际来看，智能体学习速度约每三个月翻一倍。这些发现来自 EdgeBench：一个包含 134 个超长程真实任务的基准，覆盖科学发现、软件工程、组合优化、专业知识工作、形式数学和交互式游戏。每项任务都提供丰富的多层反馈，并要求智能体连续运行至少 12 小时，任务构建也投入了大量专家工作。作者公开了其中 51 项任务和完整评测框架，用于推动智能体从现实经验中学习的研究。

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
