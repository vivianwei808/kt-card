---
id: F-13
layer: 全栈实战
title: 景点是 PGC，字段多且要动态查询
source: 第9章
tags: [全栈, 查询, JPA]
---

# F-13 景点是 PGC，字段多且要动态查询

> 结构化数据字段多，列表要支持城市筛选加多维度排序，用 JPA Specification 拼条件。

## 机制

- PGC 是平台维护的结构化数据，字段包括名称中英、描述、封面、图片集、标签、cityId、状态。
- cityId 必填，景点必须归属城市，因此 CityEntity 要先建。
- 列表接口支持 cityId、sortBy、page、size 四个参数，不传就不加条件。
- 用 JPA Specification 动态拼接，避免为每种组合写一个方法。
- 排行榜数据量小，用 limit 参数即可，不需要游标分页。

## 代码落点

- `GET /api/spots?cityId=xxx&sortBy=rating&page=1&size=12`
- `GET /api/spots/ranking?by=rating&limit=10`
- `排序维度`：rating / popularity / bookmarks

## 复用清单

- 筛选组合超过三种时直接上 Specification，别写一堆 if。
- 排行榜这类小数据集用 limit，别过度设计分页。

## 面试一句话

PGC 数据结构化程度高，查询用动态条件拼接，排行榜按数据量选简单分页。

## 常见坑

为每种排序写一个 Repository 方法，参数一多组合爆炸。

---

来源：第9章
