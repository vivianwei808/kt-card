---
id: F-05
layer: 全栈实战
title: Mock 先行：契约不变，切换只改一行
source: 第9章
tags: [Mock, 契约, 前后端]
---

# F-05 Mock 先行：契约不变，切换只改一行

> 接口格式在 explore 阶段定死，前端先用假数据跑通 UI，后端就位后换数据源即可。

## 机制

- 第一步定义 API 契约，确定 JSON 格式并写好 TypeScript 类型。
- 第二步造 mock 数据，按契约造十五到二十条假数据，前端先跑通界面。
- 第三步后端就位后把 import mock 换成 fetch API，契约没变所以改动很小。
- 好处是前端不依赖后端进度，两个会话真正并行。
- 前提是契约写得足够精确，字段命名和日期格式都在探索阶段定死。

## 代码落点

- `契约示例`：interface Attraction { id, name, nameZh, description, cityId, coverImage, gallery, tags }
- `mock 文件`：mockSpots.ts，15 条假数据
- `切换点`：import mockSpots → fetch('/api/spots')

## 复用清单

- 任何前后端并行项目都用 mock 先行。
- 契约里把命名风格和日期格式写死，减少集成问题。

## 面试一句话

Mock 先行的价值在于用固定契约解耦前后端进度，集成时只换数据源。

## 常见坑

mock 字段随手写，和后端实体不一致，集成时全部返工。

---

来源：第9章
