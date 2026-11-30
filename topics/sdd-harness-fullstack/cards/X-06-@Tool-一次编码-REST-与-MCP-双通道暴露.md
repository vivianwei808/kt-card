---
id: X-06
layer: 能力扩展
title: @Tool 一次编码，REST 与 MCP 双通道暴露
source: 第12章
tags: [Spring AI, MCP, Tool]
---

# X-06 @Tool 一次编码，REST 与 MCP 双通道暴露

> Service 方法加 @Tool 注解，既是对外 REST 接口，也是 Agent 可调用的工具。

## 机制

- 方法名就是 Agent 看到的工具标识，description 决定何时被调用。
- @ToolParam 定义输入参数，Agent 会自动校验输入合法性。
- Server 内部可以串联多个外部 API，对 Host 完全透明。
- 天气缓存 TTL 三十分钟，汇率缓存六小时，按数据变化频率定。
- Server 是独立进程，有自己的生命周期和自治权。

## 代码落点

- `@Tool(description = "Get current weather for a city.")`
- `@ToolParam(description = "City name") String city`
- `缓存键`：service:weather:{city}，TTL 30min
- `缓存键`：service:exchange-rate:{base}，TTL 6h

## 复用清单

- description 写精准，它是被正确调用的概率。
- 对外 API 有自己的限流，缓存放在 Server 内部最省事。

## 面试一句话

Spring AI 的 @Tool 让一个方法同时对外提供 REST 和 MCP 两种通道，避免重复实现。

## 常见坑

description 写成方法名的直译，Agent 分不清两个相似工具该用哪个。

---

来源：第12章
