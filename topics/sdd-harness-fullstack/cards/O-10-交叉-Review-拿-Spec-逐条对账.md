---
id: O-10
layer: OpenSpec 工作流
title: 交叉 Review：拿 Spec 逐条对账
source: 第6章
tags: [Review, 覆盖率, 质量]
---

# O-10 交叉 Review：拿 Spec 逐条对账

> 判断标准来自 Spec 而不是感觉，用另一轮 AI 检查前一轮 AI 的产出。

## 机制

- Review 时逐条读 Spec 的 WHEN/THEN，标出已覆盖、未覆盖、超出 Spec 三类。
- 已覆盖写描述，未覆盖写缺失原因，超出写风险。
- 最后给出覆盖率百分比和 Action Items 清单。
- 用另一轮 AI 检查前一轮的输出，避免自己检查自己的盲区。
- 修复成本账：写完立即 Review 是 1 倍，联调时发现 60 倍，上线后 240 倍。

## 代码落点

- `输出格式`：✅ 已覆盖 / ❌ 未覆盖 / ⚠️ 超出 Spec，最后给覆盖率与 Action Items
- `Prompt`：对照 @specs/homepage-hero.md 的每条 WHEN/THEN 输出覆盖情况
- `分级`：Critical 必先修 / Major 下批次前修 / Minor archive 前统一

## 复用清单

- 每份 Spec 交付后立刻跑一次交叉 Review，成本最低。
- 覆盖率为 100% 才启动端到端测试，避免测了没做的东西。

## 面试一句话

交叉 Review 以 Spec 为唯一判断标准，用另一轮 AI 复核，输出覆盖率与待办。

## 常见坑

让同一个会话自我检查，盲区一致，看不出漏掉的场景。

---

来源：第6章
