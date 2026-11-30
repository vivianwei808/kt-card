---
id: A-01
layer: Agent Teams
title: Agent 四部分：大脑、工具、记忆、循环
source: 第11章
tags: [Agent, 架构, 上下文]
---

# A-01 Agent 四部分：大脑、工具、记忆、循环

> LLM 负责理解生成，Tools 是手，Memory 是有限脑容量，Loop 是规划执行检查决策。

## 机制

- LLM 做理解与生成，相当于大脑。
- Tools 覆盖读写文件、执行命令、调用 API、搜索浏览，相当于手。
- Memory 就是上下文窗口，有上限，这是单 Agent 所有问题的根源。
- Autonomous Loop 按规划、执行、检查、决策四步循环。
- 类比会用电脑的实习生：给任务能自己想步骤，但脑容量有限。

## 代码落点

- `四部分`：LLM / Tools / Memory / Loop
- `循环步骤`：Plan → Act → Observe → Decide
- `工具授权写进 Agent 文件的 tools 字段`

## 复用清单

- 设计 Agent 时按四部分逐项配置，别只写提示词。
- 上下文吃紧时先看 Loop 是否在重复读取已知信息。

## 面试一句话

Agent 由模型、工具、记忆和自主循环组成，上下文窗口上限是它的根本约束。

## 常见坑

把 Agent 当成一个更长的 Prompt，四部分缺三，行为完全不可控。

---

来源：第11章
