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

基于基础模型（Foundation Models）的智能体系统近年来取得了快速发展，已经能够以更高的自主性完成日益复杂的任务。然而，智能体系统的开发与优化仍然高度依赖人工投入，需要耗费大量时间和精力。这推动了智能体系统向**具备自我改进能力的智能体系统（Self-Improving Agent Systems）** 转变。

在本综述中，我们研究了自我改进型智能体系统，即能够自主地将运行经验和评估反馈转化为其内部组件的持久性更新，从而不断改进自身的智能体系统。

为了比较不同智能体系统的自我改进能力，我们提出了一套包含五个等级的分级标准，涵盖从**人工改进（Manual Improvement）**到**通用递归自我改进（General Recursive Self-Improvement）**的不同发展阶段。

此外，我们提出了一个统一的研究框架，将**基础模型（Foundation Model）、智能体运行框架（Agent Harness）、智能体数据系统（Agent Data System）、智能体训练器（Agent Trainer）以及支配这些组件改进的机制（Improvement Mechanism）**联合建模，将它们视为一个相互耦合的整体系统。

在这一框架的指导下，我们系统性地梳理了自我改进领域的相关研究，并提出了一套分类体系，涵盖两个主要方向：

- **单个组件的自我改进（Self-Improvement in Individual Components）**：各个组件独立实现自身能力的持续优化。
    
- **跨组件的协同改进（Co-Improvement Across Components）**：多个组件之间相互协作、相互促进，实现系统层面的共同进化。
    

此外，本综述还识别并讨论了迈向递归自我改进智能体（Recursive Self-Improving Agents）过程中尚待解决的关键研究问题。

总体而言，本综述为自我改进型智能体系统的研究提供了基础性的理论框架，并为未来的研究方向与技术发展路径提供了系统性的路线图。

## 问题与背景

* 智能体系统的开发与优化仍然高度依赖人工投入，需要耗费大量时间和精力。

## 主要工作

1. 能够自主地将运行经验和评估反馈转化为其内部组件的持久性更新，从而不断改进自身的智能体系统。
2. 此外，提出了一个统一的研究框架。将**基础模型（Foundation Model）、智能体运行框架（Agent Harness）、智能体数据系统（Agent Data System）、智能体训练器（Agent Trainer）以及支配这些组件改进的机制（Improvement Mechanism）**联合建模，将它们视为一个相互耦合的整体系统。
3. 在这一框架的指导下，系统性地梳理了自我改进领域的相关研究，并提出了一套分类体系，涵盖两个主要方向：
	- **单个组件的自我改进（Self-Improvement in Individual Components）**：各个组件独立实现自身能力的持续优化。
	- **跨组件的协同改进（Co-Improvement Across Components）**：多个组件之间相互协作、相互促进，实现系统层面的共同进化。
4. 此外，讨论了迈向递归自我改进智能体（Recursive Self-Improving Agents）过程中尚待解决的关键研究问题。

从 **“统一的分析框架”和“每次改进实际作用的范围”** 两个角度，
* 先提供一套统一框架，用来描述、比较和评估不同智能体的自我改进能力及其与真正 RSI 的距离。
* 系统梳理了：

| 分类            | 含义                            | 在综述中的位置                                      |
| ------------- | ----------------------------- | -------------------------------------------- |
| **单个组件的自我改进** | 每轮主要修改 Harness、数据系统或训练器等某一个组件 | 第 3–5 节分别梳理，覆盖记忆、技能、工具、提示词、数据生成、反馈与训练方法等大量工作 |
| **跨组件的协同改进**  | 同时或相互配合地修改多个组件，处理组件间的依赖与相互影响  | 第 6 节集中讨论，是单组件改进的进一步扩展                       |

![[Pasted image 20261223184622.png]]

整体闭环流程如下
```
反馈→诊断→提出修改→评估→整合
```

这篇综述以系统级闭环统摄全部研究，以单组件改进为现有工作的主要基础，再进一步讨论跨组件协同以及最终的递归自我改进。

## 核心思路

以五组件模型界定“改什么”，以四阶段闭环规定“怎么改”，以五级标准判断“改到什么程度”，最终以 $Imp$ 能否自我更新以及能否可靠泛化来衡量真正的 RSI。

### 1. 用系统视角理解自我改进

不把智能体等同于基础模型，而是将整个系统表示为：

$$
x_t=(M_t,H_t,D_t,T_t,Imp_t)
$$
分别对应**基础模型、运行框架、数据系统、训练器和改进机制**。五者相互依赖，系统性能瓶颈可能来自单个组件，也可能来自组件之间的不匹配。

![[Pasted image 20261223184947.png]]

### 2. 用统一闭环描述所有改进方法

不同方法都可以抽象为四个阶段：

$$
\text{诊断瓶颈}\rightarrow\text{提出候选修改}
\rightarrow\text{评估与选择}\rightarrow\text{整合并持久化}
$$

核心是把运行经验和评估反馈转化为**能够保留到后续轮次的持久更新**，而不是只对当前输出做一次临时修正。

### 3. 按改进范围区分单组件与跨组件改进

- **单组件自我改进**：主要修改记忆、提示词、工具、数据生成或训练方法等某一类对象。
- **跨组件协同改进**：协调修改多个组件，例如联合优化数据系统与训练器，处理组件间的依赖关系。

统一闭环并不意味着每轮都要修改整个系统；单组件更新同样可以是其中的一次迭代。

### 4. 用自主性等级衡量系统走到了哪一步

综述将能力分为五级：

- **L1：人工改进**——所有修改由人完成。
- **L2：辅助改进**——系统能诊断或提议，但人负责验证和实施。
- **L3：程序化自我改进**——系统能自主提出、验证并应用修改，但改进机制固定。
- **L4：有界 RSI**——系统还能修改改进机制，但局限于特定领域。
- **L5：通用 RSI**——这种递归改进能力还能跨广泛领域泛化。

### 5. 把 RSI 的本质定义为“改进如何改进”

普通自我改进主要改变 $M/H/D/T$ ，而 RSI 还要求 $Imp$ 本身可以被更新：

$$
Imp_t\rightarrow Imp_{t+1}
$$

因此，**持续变强、多轮优化、跨组件协同都不自动等于 RSI**；真正的判据是系统能否优化产生后续改进的机制。

### 6. 从“能否改进”转向“能否长期、可靠、通用地改进”

评估不能只看某轮任务分数是否提高，还要考察**成本、组件兼容性、安全性、长期累积收益、能力退化以及跨领域泛化**。局部分数提升可能只是过拟合评估器，并不一定代表系统整体或改进能力真正增强。



## 创新点

严格来说，这是一篇**综述型论文**，创新主要体现在**概念界定、统一建模和分类组织**，而不是提出了新的训练算法或实现了通用 RSI。

![[Pasted image 20261223192250.png]]
### improve how to improve

更早的研究已经反复表达了类似理念，例如：

- **I. J. Good 在 1965 年**设想的“智能爆炸”，就包含更聪明的机器继续设计更优机器的递归过程；
- **元学习／Learning to Learn**研究如何优化学习策略本身；
- **Schmidhuber 于 2003 年提出的 Gödel Machine**，则明确研究具有自指能力、能够修改自身改进程序的系统。

本文相对有新颖的部分是：将这一旧理念放进当代 LLM 智能体的五组件框架中，把改进机制显式记为 $Imp$ ，再用“$Imp$ 是否可修改”和“能否跨领域泛化”建立 L1–L5 分级，并用这套判据重新组织现有研究。

## 局限性

框架解释力较强，但操作化、实证验证和长期递归证据仍然不足。

毕竟是综述，讨论了“如何用一套共同语言理解 RSI”，但在“如何严格测量 RSI、证明持续复合改进，以及可靠地实现通用 RSI”方面还需后续研究。

## 下一步工作

论文第 7 节将下一步工作归纳为 五个开放问题。长期评估、基础设施、跨域泛化、安全控制、人机协同。

### 1. 长周期、真实世界的评估

不能只测试一次修改是否提高基准分数，而要观察系统在**不断变化的任务、目标、预算、工具和环境中**，经过多轮自我修改后是否仍然提升：

- 可靠性与鲁棒性；
- 实际效用；
- 原有能力是否保留；
- 改进机制本身是否变得更好。

核心问题是：**短期收益能否转化为长期、可持续的改进。**

### 2. 构建可观察、可扩展、可修改的训练与推理基础设施

RSI 系统需要以智能体容易读取和操作的方式，统一表示：

- 执行轨迹与训练记录；
- 验证结果与版本历史；
- 计算及资源消耗。

这样才能让智能体**观察、复现、比较并安全地修改改进过程**。换句话说，不仅要让系统能改，还要让它“看得清自己为什么成功或失败、过去改过什么”。

### 3. 从有界 RSI 走向通用 RSI

需要让改进机制能够跨任务和跨领域迁移，而不是只在固定基准上有效。
同时，还要避免把某领域有效的策略机械套用到不适用的领域。因此，关键不是简单复制修改规则，而是让系统学会判断：**哪些改进知识可以迁移，哪些必须针对新环境重新学习。**

### 4. 保证递归自我修改的安全性与可控性

未来系统需要把“能力组件可以修改”与“治理组件必须受到保护”区分开，并配套：

- 更严格的修改前验证；
- 持续运行监控；
- 可回滚版本；
- 安全警报与事件日志；
- 必要的人工审查。

核心挑战是：**既保留自我改进能力，又防止系统绕过约束、破坏评估或积累不可逆风险。**

### 5. 推动人类专家与智能体协同改进

在高风险、高价值应用中，不应简单追求完全排除人类，而应研究：

- 何时主动邀请专家介入；
- 采用什么交互形式最有效；
- 如何向专家提供可解释的证据；
- 如何把专家反馈转化为可复用、可持久化的改进资源。

这意味着人的角色可以从“逐步操作系统”转向**提供判断、治理边界和高价值反馈**。
