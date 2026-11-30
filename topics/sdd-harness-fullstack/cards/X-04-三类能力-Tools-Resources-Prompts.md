---
id: X-04
layer: 能力扩展
title: 三类能力：Tools、Resources、Prompts
source: 第12章
tags: [MCP, Tools, 协议]
---

# X-04 三类能力：Tools、Resources、Prompts

> Tools 是可调用函数，Resources 是可读数据，Prompts 是预置模板，底层走 JSON-RPC 2.0。

## 机制

- Tools 是 AI 可调用的函数，相当于遥控器上的按钮。
- Resources 是 AI 可读取的数据源，相当于书架上的资料。
- Prompts 是预定义的交互模板，相当于标准化工作流程单。
- 通信底层用 JSON-RPC 2.0，轻量、无状态、标准化。
- 启动流程：启动 Server、Host 配置连接、自动发现能力、按需调用。

## 代码落点

- `Tools`：get_exchange_rate("USD","CNY")
- `Resources`：resource://rates/history 返回最近 30 天序列
- `Prompts`：prompt://travel-planner 预设旅行规划对话格式

## 复用清单

- 只读数据用 Resources，有副作用用 Tools，别把查询写成 Tool。
- Prompt 模板适合固化复杂对话流程。

## 面试一句话

MCP 暴露三类能力，函数用 Tools、数据用 Resources、流程模板用 Prompts。

## 常见坑

所有能力都做成 Tool，只读数据也被当成动作调用。

---

来源：第12章
