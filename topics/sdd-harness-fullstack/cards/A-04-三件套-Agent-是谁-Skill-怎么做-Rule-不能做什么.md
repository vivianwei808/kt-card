---
id: A-04
layer: Agent Teams
title: 三件套：Agent 是谁，Skill 怎么做，Rule 不能做什么
source: 第11章
tags: [Agent, Skill, Rule]
---

# A-04 三件套：Agent 是谁，Skill 怎么做，Rule 不能做什么

> Agent 定身份和权限，Skill 给循环装方法论，Rule 给记忆划红线。

## 机制

- Agent 放在 .qoder/agents/，回答你是谁、能干什么，tools 字段做最小权限授权。
- Skill 放在 .qoder/skills/，回答这类事怎么做，靠 when-to-use 条件加载。
- Rule 放在 .qoder/rules/，回答什么事绝对不能做，trigger 为 always_on 全局生效。
- 对应关系：Tools 配 Agent，Loop 配 Skill，Memory 配 Rule。
- 岗位类比：Agent 是岗位 JD，Skill 是培训教材，Rule 是员工手册。

## 代码落点

- `Agent 示例`：spec-reviewer.md，tools 只有 Read/Grep/Glob
- `Skill 示例`：test-driven-development，when-to-use 为任何改变运行时行为的代码
- `Rule 示例`：coding-conventions.md，trigger: always_on

## 复用清单

- 新增角色先写 Agent，再配 Skill，最后确认受哪些 Rule 约束。
- 审查类角色的 tools 只给只读权限。

## 面试一句话

三件套分别管身份权限、方法论和红线，一个按需调用、一个条件加载、一个全局生效。

## 常见坑

把方法论写进 Agent 提示词，所有角色都要复制一遍，改一处漏五处。

---

来源：第11章
