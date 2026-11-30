---
id: A-12
layer: Agent Teams
title: 二阶段评审：Maker 做完，Checker 分开查
source: 第11章
tags: [评审, 质量门禁, Maker-Checker]
---

# A-12 二阶段评审：Maker 做完，Checker 分开查

> spec-reviewer 查有没有做，测试 Agent 查做得对不对，两道都过才发合并交接单。

## 机制

- 第一阶段 Spec 合规评审，由 spec-reviewer 做代码与 Spec 的双向对账。
- 输出表格标出已覆盖、未覆盖、超出，任何未覆盖退回重做。
- 第二阶段代码质量评审，由测试 Agent 跑 Playwright E2E，覆盖率到 100% 才启动。
- 两个阶段看不同维度，一个看有没有做，一个看做得对不对。
- 业界叫 Maker-Checker，主上下文不接收没过评审的代码。

## 代码落点

- `阶段一`：spec-reviewer 只读，输出覆盖率与 Action Items
- `阶段二`：Playwright E2E 全绿才算通过
- `门禁`：任一项不过不发合并交接单

## 复用清单

- 评审角色只给只读权限，改动权留给提出方。
- 两阶段顺序固定，先合规再质量。

## 面试一句话

二阶段评审用不同角色从不同维度检查，避免自己检查自己的盲区。

## 常见坑

让写代码的 Agent 自己评审，覆盖率永远报 100%。

---

来源：第11章
