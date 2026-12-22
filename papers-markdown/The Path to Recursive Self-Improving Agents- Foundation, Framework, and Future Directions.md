---
title: "The Path to Recursive Self-Improving Agents: Foundation, Framework, and Future Directions"
year: 2026
published_at: 2026-08-13T14:49:09Z
updated_at: 2026-08-13T14:59:30Z
abstract: Agent systems based on foundation models have advanced rapidly and can now accomplish increasingly complex tasks with greater autonomy. However, manually developing and refining agent systems requires substantial human effort and time, motivating a shift toward agent systems that can improve themselves. In this survey, we study self-improving agent systems that autonomously transform experience and evaluation feedback into persistent updates to their components. To compare the self-improvement capabilities of diverse agent systems, we introduce a five-level grading standard, ranging from manual improvement to general recursive self-improvement. Furthermore, we propose a unified research framework that jointly models the foundation model, agent harness, agent data system, agent trainer, and the mechanism governing their improvement as a coupled system. Guided by this framework, we systematically review the literature on self-improvement and provide a taxonomy covering self-improvement in individual components and co-improvement across components. In addition, this survey identifies open research problems on the path toward recursive self-improving agents. Overall, this survey provides a foundation for studying self-improving agent systems and a roadmap for future research.
doi: 10.48550/ARXIV.2604.25850
pdf: https://www.preprints.org/frontend/manuscript/3c41418aa2e782b90ee5da995565ecac/download_pub
github:
  - https://github.com/openai/codex
  - https://github.com/THUDM/slime
  - https://github.com/D2I-ai/awesome-recursive-self-improving-agents
research_directions:
  - Self-Evolving Models
research_keywords:
  - Self-Evolving Models
  - AI agent
  - recursive self-improvement
  - self-improving agent
  - LLM
  - artificial intelligence
metadata_sources:
  - pdf
extracted_at: 2026-12-22T10:00:13Z
warnings:
  - "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
  - 'Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {"message": "Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form", "code": "429"}'
  - 引用数暂不可用；可稍后重试，或通过环境变量配置 API Key
  - 未识别到作者
  - 未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据
nickname: Path to RSI Agents
authors:
  - Shuaiqi Liu
  - Zhengkai Lin
  - Yuxiang Zhang
  - Yuanyi Ren
  - Yue Wu
  - Yongbin Li
  - Zheng Wang
  - Zhihang Fu
  - Jieping Ye
citation_count: 21
citation_source: OpenAlex
citation_checked_at: 2026-12-22T04:05:10Z
---

## 摘要

基于基础模型（Foundation Models）的智能体系统近年来取得了快速发展，已经能够以更高的自主性完成日益复杂的任务。然而，智能体系统的开发与优化仍然高度依赖人工投入，需要耗费大量时间和精力。这推动了智能体系统向**具备自我改进能力的智能体系统（Self-Improving Agent Systems）**转变。

在本综述中，我们研究了自我改进型智能体系统，即能够自主地将运行经验和评估反馈转化为其内部组件的持久性更新，从而不断改进自身的智能体系统。

为了比较不同智能体系统的自我改进能力，我们提出了一套包含五个等级的分级标准，涵盖从**人工改进（Manual Improvement）**到**通用递归自我改进（General Recursive Self-Improvement）**的不同发展阶段。

此外，我们提出了一个统一的研究框架，将**基础模型（Foundation Model）、智能体运行框架（Agent Harness）、智能体数据系统（Agent Data System）、智能体训练器（Agent Trainer）以及支配这些组件改进的机制（Improvement Mechanism）**联合建模，将它们视为一个相互耦合的整体系统。

在这一框架的指导下，我们系统性地梳理了自我改进领域的相关研究，并提出了一套分类体系，涵盖两个主要方向：

- **单个组件的自我改进（Self-Improvement in Individual Components）**：各个组件独立实现自身能力的持续优化。
    
- **跨组件的协同改进（Co-Improvement Across Components）**：多个组件之间相互协作、相互促进，实现系统层面的共同进化。
    

此外，本综述还识别并讨论了迈向递归自我改进智能体（Recursive Self-Improving Agents）过程中尚待解决的关键研究问题。

总体而言，本综述为自我改进型智能体系统的研究提供了基础性的理论框架，并为未来的研究方向与技术发展路径提供了系统性的路线图。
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
