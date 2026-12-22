---
paper: arxiv:2609.14858
title: DreamRSI 常见问题
---

## 一句话介绍 DreamRSI 的工作

Dream-RSI 将历史发现树构建为可“做梦”的重放模拟器，以低成本离线反馈持续优化探索策略并重新用于在线发现，从而在不修改基础智能体的情况下实现可扩展的递归自我改进，并提升多领域任务中的发现效率。


## DreamRSI 主要解决什么问题，如何解决的？

### 问题背景

自主 AI 智能体要实现**递归自我改进（RSI）**，就必须不断在复杂搜索空间中发现更优方案，而“如何探索”直接决定了发现质量与效率。但探索策略本身很难管理：

- **固定探索策略**：规则一旦设定就难以调整，面对不断扩大或变化的搜索空间，容易陷入低效搜索。
    
- **在线优化探索策略**：需要在庞大的“策略搜索空间”中反复试验，并依赖长时间在线运行（long-horizon rollouts）才能获得结果，因而反馈**延迟高、成本昂贵**。

### 主要解决的问题
**如何以低成本、可扩展的方式持续评估和改进智能体的探索策略，而不是每次都依赖昂贵的在线试验。**

Dream-RSI 的思路是把历史发现过程保存为“发现树”，构建一个覆盖已探索空间的重放模拟器；

智能体在其中通过“做梦”快速获得离策略反馈、筛选并改进探索策略，再将改进后的策略用于真实在线探索。新产生的发现又会补充模拟器，形成持续自我改进的循环。

因此，它的核心贡献不是改造基础智能体，而是**显著降低“学习如何更高效探索”的成本**。

## EvoX 对比 DreamRSI 的异同点

核心区别：EvoX 和 Dream-RSI 都在优化“如何搜索”，但 EvoX 通过真实在线搜索检验新策略，Dream-RSI 先在历史发现树中离线回放、筛选策略，再把优胜策略部署上线。

### 相同点

- **优化层级相同**：都不只是优化候选答案，还优化产生答案的**元层搜索策略**。

- **基本闭环相同**：都是“执行搜索→观察反馈→修改策略→继续搜索”，无需重新训练底座模型权重。

- **目标相同**：都希望减少无效探索，在长周期自动发现任务中提高解的质量和计算效率。

- **历史都很重要**：都会利用过去的候选解、评分和策略表现来指导后续搜索。

### 不同点

| **维度**     | **EvoX**                    | **Dream-RSI**                             |
| ---------- | --------------------------- | ----------------------------------------- |
| **元层优化对象** | 联合进化候选解与搜索策略                | 在线产生候选解，但自我修改的对象仅限探索策略代码                  |
| **策略控制内容** | 父代选择、参考解／灵感集构造、局部或结构变异等     | 发现树的分支选择、探索顺序、并行分组和停止时机                   |
| **策略评估方式** | 将策略真实部署一段搜索窗口，根据在线进展判断效果    | 在累计的历史发现树中回放多个候选策略，进行低成本离策略评估             |
| **历史的作用**  | 作为候选数据库、种群状态和过去策略表现，指导新策略生成 | 不仅用于指导，还被转化为可重复使用的“回放模拟器”                 |
| **反馈成本**   | 每种策略都需要真实在线运行，反馈较慢且昂贵       | 回放阶段无需重新调用发现智能体或执行评估器，但仍需初始在线数据和策略开发模型的开销 |
| **反馈的新鲜度** | 直接反映策略对当前在线种群的真实作用          | 回放结果来自历史分布，可能与新的在线搜索状态存在差距                |
| **主要优势**   | 能根据当前搜索状态持续适应，不受历史回放范围限制    | 能廉价比较大量策略，并显式优化发现质量、调用成本和并行性              |
| **主要局限**   | 元策略搜索空间大，在线评估成本会随策略数量迅速增长   | 只能重放已经记录的节点与结果，无法模拟历史中不存在的新转移；回放更优不保证在线更优 |


### 文献定位

**EvoX 是 Dream-RSI 在问题定义上最接近的工作**：两者都研究搜索策略自身的进化。Dream-RSI 的主要差异化不在于首次提出“优化搜索策略”，而在于把元策略评估从**昂贵的在线试错**转变为**基于历史发现树的离线回放**，同时把控制范围扩展到分支、并行与停止决策。

从方法上看，两者也具有互补性：可以用 EvoX 的在线策略生成机制提出候选策略，再用 Dream-RSI 的回放模拟器进行低成本预筛选。

## DreamRSI 中，历史经验回放器（模拟器）是如何设计的？

![[Pasted image 20261221170441.png]]
把每次在线探索留下的完整发现树，包装成一个“初始只显示根节点、之后按策略逐步揭示历史节点”的只读环境。

它不训练模型，而是由**历史数据库、节点揭示机制、统一策略接口和评分器**组成的回放系统。

### 1. 模拟器的数据来源：在线发现树

每次在线探索从根节点 $r$ 开始，根节点表示初始工作区，分数设为 0。之后每次发现尝试产生一个节点 $v$ ，保存：
- 唯一的父节点；
- 从父节点继承的工作区快照；
- 本次生成的历史与观察信息；
- 固定评估器给出的分数 $s_v$​ ；
- 执行成本等相关记录。

探索策略每次可以选择根节点或当前叶节点继续扩展。
* 选择根节点意味着开启新分支；
* 选择叶节点意味着沿当前分支继续深入。

由于叶节点被扩展后就不再是叶节点，所以在这套接口下，**非根节点至多有一个孩子，而根节点可以拥有多个孩子**。整棵树因此可以理解为“根部不断分叉，每条分支向后延伸”的结构。

一轮在线探索结束后，完整发现树 $T_t$​ 被加入历史：
$$
H_t​=H_{t−1}​∪{T_t​}
$$

其中每棵树都成为一个独立的“回放世界”，所有历史树共同构成模拟器池。

### 2. 举例说明完整发现树的数据长什么样？如何组织？包含哪些信息？

对照官方 `google-research/dream-rsi` 代码：
* 发现树采用“完整工作区目录＋轻量 `raw_scores.json` 快照”的两层结构；
* 代码、日志等大文件按节点目录保存，回放器主要读取扁平的节点表和评分结果，再通过 `parent_id` 重建树。

下面用一个 **2 条分支、每条分支 2 次尝试**的迷你树说明。（分数是演示数据，不是论文真实实验结果）

#### 1. 这棵发现树长什么样

```text
初始程序／baseline：score = 0.4
│
├── 分支 0：坐标下降方向
│   │
│   ├── b0_a0：第 0 次探索，score = 0.5
│   │   intent = "explore"
│   │   parent_id = null
│   │
│   └── b0_a1：在第 0 次基础上改进，score = 0.7
│       intent = "refine"
│       parent_id = "b0_a0"
│
└── 分支 1：另一种算法方向
    │
    ├── b1_a0：第 0 次探索，score = 0.3
    │   intent = "explore"
    │   parent_id = null
    │
    └── b1_a1：在第 0 次基础上改进，score = 0.9
        intent = "refine"
        parent_id = "b1_a0"
```

其中，节点 ID 的规则是：
```text
b<分支编号>_a<尝试编号>

b0_a0 = 分支 0、第 0 次尝试
b0_a1 = 分支 0、第 1 次尝试
b1_a0 = 分支 1、第 0 次尝试
```

#### 2. 磁盘上如何组织

```text
history/iter000/
├── raw_scores.json                 # 回放器使用的轻量快照
├── history.json                    # 所有节点的索引
│
├── .baseline/
│   └── eval/
│       └── score.json              # 初始程序的评估结果
│
├── explore_b0/
│   ├── attempt_00/                 # b0_a0 的完整档案
│   │   ├── meta.json               # ID、父节点、状态、时间等
│   │   ├── proposal.md             # 智能体提出的修改方案
│   │   ├── artifact/
│   │   │   └── program.py          # 候选程序
│   │   ├── eval/
│   │   │   └── score.json          # 该候选的详细评估结果
│   │   ├── logs/                   # 执行日志
│   │   └── agent_log/              # 智能体完整交互轨迹
│   │
│   └── attempt_01/                 # b0_a1，结构相同
│
└── explore_b1/
    ├── attempt_00/                 # b1_a0
    └── attempt_01/                 # b1_a1
```

因此，一个节点不只是 `{id, score}`，而是**一次发现尝试的完整档案目录**。`raw_scores.json` 中的 `path` 指向这个目录，回放器需要评分时读取快照，需要诊断时仍可回到原始产物和日志。

#### 3. `raw_scores.json` 里具体保存什么
下面是这棵树的简化完整示例。字段遵循官方 `RawTrace → RawNode → CellRaw` 三层结构。

```json
{
  "version": 1,
  "workspace": "mini",
  "exported_at": "2026-01-01T00:10:00+00:00",
  "n_problems": 1,

  "baseline": {
    "evaluated": true,
    "combined_score": 0.4,
    "n_valid": 1,
    "n_total": 1,
    "sol_times_ms": [null],
    "valids": [null],
    "max_gaps": [null],
    "error": null
  },

  "nodes": [
    {
      "id": "b0_a0",
      "branch": 0,
      "attempt": 0,
      "parent_id": null,
      "intent": "explore",
      "tags": ["explore"],
      "path": "/workspace/history/iter000/explore_b0/attempt_00",
      "created_at": "2026-01-01T00:00:00+00:00",
      "status": "done",
      "raw": {
        "evaluated": true,
        "combined_score": 0.5,
        "n_valid": 1,
        "n_total": 1,
        "sol_times_ms": [null],
        "valids": [null],
        "max_gaps": [null],
        "error": null
      }
    },
    {
      "id": "b1_a0",
      "branch": 1,
      "attempt": 0,
      "parent_id": null,
      "intent": "explore",
      "tags": ["explore"],
      "path": "/workspace/history/iter000/explore_b1/attempt_00",
      "created_at": "2026-01-01T00:00:01+00:00",
      "status": "done",
      "raw": {
        "evaluated": true,
        "combined_score": 0.3,
        "n_valid": 1,
        "n_total": 1,
        "sol_times_ms": [null],
        "valids": [null],
        "max_gaps": [null],
        "error": null
      }
    },
    {
      "id": "b0_a1",
      "branch": 0,
      "attempt": 1,
      "parent_id": "b0_a0",
      "intent": "refine",
      "tags": ["refine"],
      "path": "/workspace/history/iter000/explore_b0/attempt_01",
      "created_at": "2026-01-01T00:00:02+00:00",
      "status": "done",
      "raw": {
        "evaluated": true,
        "combined_score": 0.7,
        "n_valid": 1,
        "n_total": 1,
        "sol_times_ms": [null],
        "valids": [null],
        "max_gaps": [null],
        "error": null
      }
    },
    {
      "id": "b1_a1",
      "branch": 1,
      "attempt": 1,
      "parent_id": "b1_a0",
      "intent": "refine",
      "tags": ["refine"],
      "path": "/workspace/history/iter000/explore_b1/attempt_01",
      "created_at": "2026-01-01T00:00:03+00:00",
      "status": "done",
      "raw": {
        "evaluated": true,
        "combined_score": 0.9,
        "n_valid": 1,
        "n_total": 1,
        "sol_times_ms": [null],
        "valids": [null],
        "max_gaps": [null],
        "error": null
      }
    }
  ]
}
```

#### 4. 字段可以分成五组

| 信息类别        | 代表字段                                                         | 用途                                    |
| ----------- | ------------------------------------------------------------ | ------------------------------------- |
| **节点身份**    | `id`、`branch`、`attempt`、`created_at`                         | 确定节点是谁、属于哪条分支、何时产生                    |
| **树的拓扑**    | `parent_id`                                                  | 确定从哪个候选继续改进，是重建树的关键                   |
| **探索语义与状态** | `intent`、`tags`、`status`                                     | 区分 explore／refine、done／failed／pending |
| **原始评估结果**  | `raw.evaluated`、`combined_score`、`n_valid`、`n_total`、`error` | 判断是否执行过、得分多少、是否完整通过、为何失败              |
| **逐测试用例结果** | `sol_times_ms`、`valids`、`max_gaps`                           | 保存每个问题的运行时间、有效性和误差等详细指标               |

此外，节点的 `meta.json` 还保存：

```json
{
  "id": "b0_a1",
  "parent_id": "b0_a0",
  "branch": 0,
  "seq": 2,
  "cycle": 0,
  "intent": "refine",
  "status": "done",
  "created_at": "2026-01-01T00:00:02+00:00",
  "tags": ["refine"],
  "artifact_relpath": "artifact/main.md"
}
```

其中 `cycle` 表示它属于第几轮在线探索，`artifact_relpath` 指定主要产物位置。

### 3. 固定评估器是如何设计的？

Dream-RSI 的固定评估器不是一个通用神经网络评分模型，而是每个任务自带的一套不可被探索策略修改的自动评估协议。

它负责把候选程序转换为可比较的标量分数，并保证在线探索、固定策略基线和历史回放使用相同的评价标准。

整体流程是：
```text
候选程序
  → 正确性／约束检查
  → 计算任务性能指标
  → 转换为越大越好的 combined_score
  → 写入 eval/score.json
  → 导出到 raw_scores.json
  → 在线反馈与离线回放共同使用
```

### 1. 统一接口：每个任务提供一个 `evaluator.py`

官方代码要求评估器暴露：

```python
def evaluate(program_path) -> dict:
    ...
```
返回字典中至少应包含一个数值分数，通常是：
```python
{
    "combined_score": 0.85
}
```

每个任务通常提供三样东西：
```text
problem.txt / task.triton   # 给智能体看的问题定义
init_program.py             # 初始候选程序
evaluator.py                # 固定评估器
```

因此，**任务目标如何计算属于评估器，探索策略只决定把预算花在哪里，不能顺便修改评分规则。**

### 2. 一个节点如何被评估

假设智能体在节点 `b0_a1` 中生成了：
```text
explore_b0/attempt_01/
├── proposal.md
└── artifact/
    └── program.py
```

框架会按以下步骤处理。

#### 第一步：检查输出是否完整
默认候选程序路径是：

```python
eval_program = "artifact/program.py"
```

智能体必须同时提供：

- 非空的 `proposal.md`；
    
- 实际的候选程序 `artifact/program.py`。
    

缺文件或方案为空时，不会进入正常评分流程，而是把节点标记为失败。

#### 第二步：在独立子进程中调用评估器

`evaluate_node()` 调用：
```python
metrics = run_evaluator(
    evaluator_path,
    program_path,
    timeout_sec=config.eval_timeout_sec,
)
```

具体执行过程是：

1. 启动一个新的 Python 解释器；
    
2. 从指定路径动态加载任务的 `evaluator.py`；
    
3. 调用 `evaluate(program_path)`；
    
4. 通过特殊 stdout 标记 `__DRSI_RESULT__` 返回 JSON；
    
5. 把完整结果写入该节点的 `eval/score.json`。
    

这里主要是**进程隔离、超时控制和结果解析**，不应把它理解为完整的安全沙箱。

#### 第三步：处理异常与超时
框架为异常情况准备了统一结果：

- 评估器或候选程序不存在：`score = 0`；
    
- 评估器加载或执行异常：`error + score = 0`；
    
- 超过时间限制：杀死对应进程组，返回超时错误和 0 分；
    
- 没有返回合法 JSON：返回解析错误和 0 分。
    

如果候选已经消耗了在线执行预算，却因崩溃等原因没有生成 `score.json`，导出历史时也会把它补成“**已评估、0 分**”，避免回放器误以为这次尝试没有花预算。

### 3. 评估器内部通常采用“先正确、后性能”的设计

一个典型的任务评估器可以抽象为：
```python
def evaluate(program_path):
    candidate = load_candidate(program_path)

    correctness = check_correctness(candidate)
    if not correctness.passed:
        return {
            "combined_score": 0.0,
            "error": correctness.error,
        }

    performance = measure_performance(candidate)

    return {
        "combined_score": performance.higher_is_better_score,
        "n_valid": correctness.n_valid,
        "n_total": correctness.n_total,
        "metadata": performance.details,
    }
```

它包含两类信号：

- **正确性门槛**：编译是否成功、输出是否有效、数值是否匹配、约束是否满足；
    
- **优化目标**：运行速度、数学构造质量、目标函数值等。
    

只有先通过任务规定的正确性检查，性能指标才有意义。

### 4. 不同任务的评分协议

| 任务                  | 正确性／约束检查                                                    | `combined_score`                                         |     |   |   |          |     |   |   |     |
| ------------------- | ----------------------------------------------------------- | -------------------------------------------------------- | --- | - | - | -------- | --- | - | - | --- |
| **Sum–Difference**  | 集合去重后包含 2～512 个整数，元素范围及比值约束必须合法；评估器重新计算目标                   | (C(A)=\frac{\log(                                        | A+A | / | A | )}{\log( | A-A | / | A | )}) |
| **Autocorrelation** | 评估器重新计算 $C_3$，并检查程序自报值是否一致                                  | $1.4556427953745406/C_3$，从而统一为越高越好                       |     |   |   |          |     |   |   |     |
| **Circle Packing**  | 圆必须位于单位正方形内且不能重叠，容差为 $10^{-12}$                             | 所有圆的半径之和                                                 |     |   |   |          |     |   |   |     |
| **Lasso Path**      | 编译 C++ 求解器，并确保 17 个合成问题上的目标值都与 scikit-learn 相差不超过 $10^{-6}$ | 求解时间几何平均值的倒数 $1/\operatorname{geomean}(\text{ms})$，否则为 0 |     |   |   |          |     |   |   |     |
| **KernelBench**     | 内核必须编译成功，并在 5 个随机输入上匹配 PyTorch 参考模型                         | 正确时为 $1/\text{latency\_ms}$，否则为 0                        |     |   |   |          |     |   |   |     |


其中，KernelBench 使用 fp32、CUDA Event 和 100 次计时运行求平均延迟；评估在独立 GPU 服务器的新子进程中执行，并限制单 GPU 并发，避免相互干扰计时。

Lasso 还区分了两种评估：

- **发现时评估器**：17 个合成问题，用于引导在线搜索；
    
- **最终留出评估**：6 个额外数据集，用于检验发现的求解器是否泛化。
    

这意味着论文最终报告的质量并不只是对发现时评分函数过拟合的结果。

### 5. 初始程序也用同一个评估器

框架会用相同的 `evaluate_node()` 评估 `init_program.py`，把结果保存为：
```python
.baseline/eval/score.json
```

之后便可计算：
$$
  
Δbaseline​=s_v​−s_baseline​
$$
如果节点有父节点，还可以计算：
$$
Δparent​=s_v​−s_parent
$$
因此，评估器同时提供：

- 候选程序的绝对质量；
    
- 相对初始程序的改进；
    
- 相对父代候选的改进；
    
- 编译、运行、正确性等失败诊断。

### 6. 它在回放模拟器中的作用

在线阶段，评估器真实运行并产生：​

```text
节点 → eval/score.json → raw_scores.json → Observation
```
离线阶段则完全不同：
```text
候选探索策略选择节点
  → 直接读取已保存的 score
  → 不重新运行候选程序
  → 不重新调用固定评估器
```

这正是 Dream-RSI 能低成本比较大量探索策略的原因：**昂贵的程序执行与评分只在线做一次，之后被所有回放策略反复利用。**

最后需要区分：“固定”指**评估代码、测试集、参考实现和评分协议不随策略进化**，并不意味着运行时间测量完全没有噪声，也不意味着评估器不可能被候选程序钻空子；因此留出评估和最终在线验证仍然必要。


