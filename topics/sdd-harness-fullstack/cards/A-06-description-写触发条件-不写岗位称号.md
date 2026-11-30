---
id: A-06
layer: Agent Teams
title: description 写触发条件，不写岗位称号
source: 第11章
tags: [Agent, description, 触发]
---

# A-06 description 写触发条件，不写岗位称号

> 「代码审查专家」会乱触发，「实现完成后对照 Spec 逐条对账，输出覆盖率报告」不会。

## 机制

- description 是 AI 决定要不要派这个人的唯一依据。
- 精准写法包含触发时机、动作和产出物三要素。
- 模糊写法只有称号，代码风格、性能优化、重构建议都可能误触发。
- Skill 的 when-to-use 起同样作用，例如「任何会改变运行时行为的代码改动」。
- 行业正在收敛到 AGENTS.md 与 SKILL.md 这套开放标准。

## 代码落点

- `好例子`：Spec 合规审查员，在代码实现完成后对照原始 Spec 逐条对账，输出覆盖率与 Action Items
- `坏例子`：代码审查专家
- `Skill 例子`：when-to-use 为任务可独立或需并发或主上下文快满

## 复用清单

- 写完 description 自问：AI 在什么时刻该叫它，答不上就重写。
- 把产出物写进 description，方便后续串联。

## 面试一句话

description 决定 Agent 与 Skill 的触发时机，必须写清场景、动作和产出。

## 常见坑

description 写成职位名，AI 拿它当关键词匹配，触发完全随机。

---

来源：第11章
