---
id: T-06
layer: 工具与选型
title: 后端选 Spring Boot，靠分层约束和大模型集成
source: 第4章
tags: [后端, Spring Boot, 选型]
---

# T-06 后端选 Spring Boot，靠分层约束和大模型集成

> Spring Boot 的训练数据是 NestJS 的十倍以上，Controller、Service、Repository 的强制分层让 AI 天然按层写。

## 机制

- 训练数据碾压：Spring Boot 代码量约为 NestJS 的 10 倍、Express 结构化代码的 2 到 3 倍。
- 强制四层分层：Controller 接请求、Service 写逻辑、Repository 管数据，AI 不会把业务塞进 Controller。
- Spring AI 提供统一 ChatModel 接口，换模型改配置即可热切换。
- 连接池、重试、超时由框架托管，AI 不用手写。
- FastAPI 适合 ML 服务，不适合作为 Web 业务后端。

## 代码落点

- `结论栈`：Spring Boot 3.3.x + Spring AI + JPA + MySQL
- `分层落点`：controller / service / repository / dto
- `对照`：NestJS 装饰器加 DI，Express 几乎无约束

## 复用清单

- 选后端框架时把「分层约束强度」作为独立维度评估。
- 用 Spring AI 统一模型接入，业务代码不出现具体厂商 SDK。

## 面试一句话

Spring Boot 在 AI 编程场景胜出，靠的是训练数据量、强制分层和大模型原生集成三件事。

## 常见坑

选 Express 图轻量，AI 生成的结构五花八门，后期重构成本极高。

---

来源：第4章
