---
id: I-07
layer: AI Native
title: Function Calling 调自家业务，MCP 接外部系统
source: 第13章
tags: [Function Calling, MCP, 选型]
---

# I-07 Function Calling 调自家业务，MCP 接外部系统

> 查景点查帖子这类应用内函数用 Spring AI 注册 @Bean 就够，开放给别人复用再升级 MCP。

## 机制

- Function Calling 是模型内置能力，函数注册在应用进程内，紧耦合。
- MCP 是开放标准协议，Client 与 Server 独立进程，松耦合。
- 跨平台能力上 MCP 通用，Function Calling 依赖具体框架。
- 本项目要调的是自家后端的查景点和查帖子，用 Function Calling 成本最低。
- 未来要把查景点开放给其他 AI 应用，再升级为 MCP Server。

## 代码落点

- `Function Calling`：Spring AI @Bean 注册函数
- `MCP`：独立 Server 进程加 JSON-RPC 连接
- `类比`：Function Calling 是内置模块，MCP 是 USB 标准

## 复用清单

- 先在应用内用 Function Calling，有跨系统复用需求再抽 MCP。
- 函数 description 仍决定调用准确率。

## 面试一句话

Function Calling 适合应用内集成，MCP 适合跨系统复用，两者是同一思路的不同层次。

## 常见坑

所有内部函数都包成 MCP Server，多一层进程通信，调试也变复杂。

---

来源：第13章
