---
title: "EvoX: Meta-Evolution for Automated Discovery"
authors:
- "Shu Liu"
- "Shubham Agarwal"
- "Monishwaran Maheswaran"
- "Mert Cemri"
- "Zhifei Li"
- "Qiuyang Mang"
- "Ashwin Naren"
- "Ethan Boneh"
- "Audrey Cheng"
- "Melissa Z. Pan"
- "Alexander Du"
- "Kurt Keutzer"
- "Alvin Cheung"
- "Alexandros G. Dimakis"
- "Koushik Sen"
- "Matei Zaharia"
- "Ion Stoica"
institutions:
- "UC Berkeley 2Stanford University 3Bespoke Labs"
abstract: |-
  :Recent work such as AlphaEvolve has shown that combining LLM-driven optimization with evolutionary search can effectively improve programs, prompts, and algorithms across domains. In this paradigm, previously evaluated solutions are reused to guide the model toward new candidate solutions. Crucially, the effectiveness of this evolution process depends on the search strategy: how prior solutions are selected and varied to generate new candidates. However, most existing methods rely on fixed search strategies with predefined knobs (e.g., explore–exploit ratios) that remain static throughout execution. While effective in some settings, these approaches often fail to adapt across tasks, or even within the same task as the search space changes over time. We introduce EvoX, an adaptive evolution method that optimizes its own evolution process. EvoX jointly evolves candidate solutions and the search strategies used to generate them, continuously updating how prior solutions are selected and varied based on progress. This enables the system to dynamically shift between different search strategies during the optimization process. Across nearly 200 real-world optimization tasks, EvoX outperforms existing AI-driven evolutionary methods including AlphaEvolve, OpenEvolve, GEPA, and ShinkaEvolve on the majority of tasks. Table 1:EvoX across optimization tasks.We compare EvoX against strong human-designed methods and prior AI discovery systems, including AlphaEvolve, GEPA, ShinkaEvolve, and OpenEvolve, across mathematical optimization, systems performance optimization (e.g., GPU-to-model placement), and algorithm engineering tasks (e.g., Frontier-CS). For Frontier-CS, we report median scores over 172 competitive programming problems. Arrows indicate whether higher (↑) or lower (↓) scores are better. AllopenAI frameworks are evaluated under a fixed budget of 100 iterations, and the best result among them is reported as “AI Best.” AlphaEvolve results are taken directly from its original publication. Task Human Best AlphaEvolve EvoX MATHEMATICS Circle-Packing (↑) 2.634 2.6352.636 MinMaxMinDist (↓) 4.16584 4.165794.16578 Task Human Best AI Best EvoX SYSTEMSOPTIMIZATION Cloud Transfer (↓) 626.24 645.72623.69 GPU Placement (↑) 21.89 26.2630.52 Txn Scheduling (↑) 2724.8 43294347.8 ALGORITHMS Frontier-CS (↑) – 56.275.5 * denotes equal contribution. Code is available athttps://github.com/skydiscover-ai/skydiscover. 1 arXiv:2602.23413v2 [cs.LG] 16 Mar 2026 EvoX: Meta-Evolution for Automated Discovery (a) Overall system architecture (b) Evolved search (blue) breakthroughs Figure 1:Evolving the search strategy.(a)System architecture.EvoX has two coupled loops: an inner loop that evolves solutions, and an outer loop that evolves thesearch strategythat governs generation. (b)Effect of search evolution.A strategy with fixed exploration-exploitation ratio (MAP-Elites, red) stagnates, while an evolving search strategy (blue) produces discrete performance breakthroughs.
arxiv_id: "2602.23413"
doi: "10.48550/arXiv.2602.23413"
url: "https://arxiv.org/abs/2602.23413v2"
pdf: "https://arxiv.org/pdf/2602.23413"
github:
- "https://github.com/skydiscover-ai/skydiscover"
research_directions:
- "Large Language Models"
- "Parameter-Efficient Fine-Tuning"
research_keywords:
- "Large Language Models"
- "Parameter-Efficient Fine-Tuning"
metadata_sources:
- "pdf"
extracted_at: "2026-12-22T10:40:58Z"
warnings:
- "arXiv 元数据获取失败：The read operation timed out"
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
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
