---
id: O-04
layer: OpenSpec 工作流
title: apply 按 tasks 逐条落地，一条一验证
source: 第4章
tags: [apply, 执行, 验证]
---

# O-04 apply 按 tasks 逐条落地，一条一验证

> 执行阶段严格对着 tasks 走，每条完成即验证，跑偏立刻回退。

## 机制

- 按 tasks.md 顺序执行，不擅自扩大范围。
- 每条任务完成即跑对应测试，绿灯才进入下一条。
- 执行时受 Harness 规则约束，代码风格、分层、响应格式自动套用。
- superpowers skills 在合适阶段自动触发，例如测试失败时走迭代修复。
- 出现偏离 design 的实现，需在交付说明里写清楚原因。

## 代码落点

- `执行入口`：/opsx:apply
- `验收方式`：mvn -f backend/pom.xml test / cd frontend && npm test
- `偏离记录`：交付说明里写「偏离 design 的说明」

## 复用清单

- 任务拆得越细，apply 阶段越可控。
- 一条任务一次提交，出问题好回滚。

## 面试一句话

apply 阶段是对 tasks 的机械执行加逐条验证，范围由提案锁定。

## 常见坑

执行时顺手优化别的模块，diff 变大，评审和回滚都变难。

---

来源：第4章
