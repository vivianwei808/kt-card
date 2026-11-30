---
id: X-02
layer: 能力扩展
title: MCP 赢在标准，不在功能
source: 第12章
tags: [MCP, 标准, 选型]
---

# X-02 MCP 赢在标准，不在功能

> 直接 HTTP、Function Calling、框架工具、MCP 四种方案，只有 MCP 做到了跨模型跨平台通用。

## 机制

- 直接 HTTP 调用简单，但每个 API 一套定制代码。
- Function Calling 由模型厂商定义函数格式，跨模型不通用。
- LangChain Tools 封装在框架层，换框架就重写。
- MCP 是开放标准协议，任何 Client 能连任何 Server。
- 时间线：2024 年 11 月 Anthropic 发布，2025 年 5 月 Gemini 原生支持，年底 OpenAI、微软、AWS、GitHub 相继跟进。
- 2025 年 11 月活跃公开 MCP Server 超过一万个，同比增长 407%。

## 代码落点

- `类比`：JDBC 统一数据库连接，MCP 统一 AI 连接外部能力
- `标准地位`：一年内从实验协议变成事实标准
- `生态数据`：10,000+ 公开 Server，+407%

## 复用清单

- 能力要给别人复用时选 MCP，只在自家进程内调用用 Function Calling。
- 选型时把「跨工具通用」作为独立维度打分。

## 面试一句话

MCP 的价值是标准化，让工具一次实现、多处复用，这一点是 Function Calling 做不到的。

## 常见坑

给自家后端加个查询接口也套 MCP Server，多了一层进程通信。

---

来源：第12章
