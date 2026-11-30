---
id: D-02
layer: 进化与交付
title: spec-reviewer 双向对账：查漏加抓超纲
source: 第15章
tags: [Review, 对账, 质量]
---

# D-02 spec-reviewer 双向对账：查漏加抓超纲

> 正向看 Spec 每条有没有实现，反向看代码每处有没有 Spec 依据，工具只有只读三件套。

## 机制

- 正向对账从 Spec 到代码，逐条找实现，找不到标为未覆盖。
- 反向对账从代码到 Spec，冒出没要求的功能就是超纲。
- 超纲实现没评审、没验收、没测试，是代码库腐烂的主要来源。
- spec-reviewer 的 tools 只有 Read、Grep、Glob，交出诊断书不动代码。
- 输出覆盖率表与按严重度分级的 Action Items。

## 代码落点

- `工具授权`：Read, Grep, Glob
- `输出三态`：✅ 已覆盖 / ❌ 未覆盖 / ⚠️ 超纲
- `严重度`：Critical 必先修 / Major 下批次前修 / Minor archive 前统一

## 复用清单

- 每个 change 完成后跑一次双向对账，别等上线后补。
- Critical 项由人亲眼过一遍再签字。

## 面试一句话

双向对账同时查遗漏和超纲，只读 Agent 输出诊断，修改决定权在人。

## 常见坑

只做正向查漏，代码里多出来的功能长期没人发现。

---

来源：第15章
