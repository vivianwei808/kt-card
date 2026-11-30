---
id: T-04
layer: 工具与选型
title: 选 React + Next.js，理由是训练数据量
source: 第4章
tags: [前端, 选型, Next.js]
---

# T-04 选 React + Next.js，理由是训练数据量

> AI 生成质量跟框架的训练语料强相关，主流框架生成得准，生僻框架常写出伪代码。

## 机制

- React 与 Next.js 的训练数据最多，达到百万级，复杂场景表现最稳。
- Vue 与 Nuxt 3 的数据约为 React 的三分之一，偶尔混淆 Options 与 Composition 写法。
- Angular 数据较少，2 到 17 版本混杂，新旧写法容易混。
- Svelte 与 Solid 数据极少，常写出伪代码或混入 React 语法。
- Next.js App Router 的文件系统路由是强约定，AI 看文件名就懂页面结构。

## 代码落点

- `结论栈`：Next.js 14 + App Router + TypeScript + Tailwind CSS + shadcn/ui
- `约定强度`：文件路由 > 手动路由配置
- `AI 友好度`：强约定框架减少 AI 猜测成本

## 复用清单

- 选框架时把「AI 生成质量」列进决策维度，不只看生态。
- 团队已有 Vue 经验时算清迁移成本，别为 AI 友好度强行翻栈。

## 面试一句话

AI 编程场景下 React 训练语料最多、约定最强，生成质量最高，这是选型的第一理由。

## 常见坑

选冷门框架追求技术先进性，AI 生成质量差，返工时间远超收益。

---

来源：第4章
