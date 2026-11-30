---
id: F-14
layer: 全栈实战
title: 缓存就一个 if-else，配好依赖和过期
source: 第9章
tags: [Redis, 缓存, 性能]
---

# F-14 缓存就一个 if-else，配好依赖和过期

> 先查 Redis，有就返回，没有就查库写回并设五分钟过期，数据变更时删掉旧键。

## 机制

- 排行榜每次都全表排序，一百个请求跑一百趟数据库。
- 加 spring-boot-starter-data-redis 依赖，配 host 与 port，Spring 自动装配 RedisTemplate。
- 核心逻辑：cached 不为空直接返回，为空则查库、写缓存、设过期。
- 键格式为 spot:ranking:{type}，避免不同榜单互相覆盖。
- 验证方式看日志：第一次有 SQL 输出，第二次没有，说明命中缓存。
- 效果从约 50 毫秒降到约 5 毫秒，快十倍。

## 代码落点

- `依赖`：spring-boot-starter-data-redis
- `配置`：spring.data.redis.host / port
- `键`：spot:ranking:heat，TTL 5 分钟
- `失效`：景点数据变更时删除对应键

## 复用清单

- 读多写少、所有用户看同一份结果的场景优先加缓存。
- 订单、支付、购物车这类强一致场景不要缓存。

## 面试一句话

缓存策略是先查缓存再回源，配 TTL 和主动失效，适合读多写少的聚合查询。

## 常见坑

只加 TTL 不做主动失效，数据更新后用户仍看到旧榜单直到过期。

---

来源：第9章
