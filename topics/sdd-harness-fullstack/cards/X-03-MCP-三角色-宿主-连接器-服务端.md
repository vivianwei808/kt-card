---
id: X-03
layer: 能力扩展
title: MCP 三角色：宿主、连接器、服务端
source: 第12章
tags: [MCP, 架构, 三角色]
---

# X-03 MCP 三角色：宿主、连接器、服务端

> Host 决定什么时候用，Client 负责怎么连，Server 负责能干什么。

## 机制

- Host 是 AI 应用本身，例如 Qoder、Cursor、ChatGPT Desktop，用户直接交互的窗口。
- Client 是连接器，每个 Client 维护与一个 Server 的一对一连接。
- Server 是能力提供方，独立进程或远程服务，暴露可调用能力。
- 类比手机、每个 App 的网络模块、每个 App 的后端服务。
- 一个 Host 可以同时连多个 Server，各自独立运行互不影响。

## 代码落点

- `Host`：Qoder 识别需求并分派调用
- `Client`：维护 1:1 连接
- `Server`：ExchangeRate / Weather / Attraction 各自一个

## 复用清单

- 设计时先分清谁决定用、谁负责连、谁提供能力。
- Server 内部实现对上完全透明，可随时替换。

## 面试一句话

MCP 分宿主、连接器、服务端三角色，宿主决定何时用，连接器管连接，服务端提供能力。

## 常见坑

把 Host 和 Server 混在一个进程里写，失去解耦和独立替换的好处。

---

来源：第12章
