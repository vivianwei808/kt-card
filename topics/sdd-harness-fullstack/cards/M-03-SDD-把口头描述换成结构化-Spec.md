---
id: M-03
layer: 认知地基
title: SDD 把口头描述换成结构化 Spec
source: 第2章
tags: [SDD, Spec, 方法论]
---

# M-03 SDD 把口头描述换成结构化 Spec

> 先写 Spec 再写 Code，让 AI 在明确的接口、字段和验收标准里生成代码。

## 机制

- 需求分析阶段明确功能需求与技术约束。
- Spec 文档编写覆盖 API、数据模型、UI 与测试四类规范。
- AI 基于 Spec 约束生成代码，生成范围被文档框住。
- Spec Review 做自动化校验加人工审查。
- 迭代优化持续完善 Spec，输出质量随之提升。
- 消除歧义的效果：同一个登录需求，Spec 方式把一次通过率从 35% 提到 78%。

## 代码落点

- `Spec 五类`：API Spec / Data Model Spec / UI Spec / Test Spec / Business Logic Spec
- `落地形式`：openspec/specs/<capability>/spec.md
- `验收格式`：WHEN / THEN / AND 三段式
- `团队共享`：Spec 提交进 Git，Review 有据可依

## 复用清单

- 新功能先写 WHEN/THEN，再让 AI 动手，别倒过来补文档。
- Spec 里写清楚字段类型和错误码，前端就不用猜后端返回什么。

## 面试一句话

SDD 是把设计先行原则用在 AI 编程上，用文档化规范替代模糊口头描述，约束生成范围。

## 常见坑

Spec 写成需求散文，没有可验证的 WHEN/THEN，AI 照样自由发挥。

---

来源：第2章
