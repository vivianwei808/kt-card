---
id: X-07
layer: 能力扩展
title: MCP 连接配置三个字段各管什么
source: 第12章
tags: [MCP, 配置, 安全]
---

# X-07 MCP 连接配置三个字段各管什么

> command 是启动命令，args 是参数数组且必须绝对路径，env 注入密钥不进代码。

## 机制

- command 填启动 Server 的命令，npx、node、python 都可以。
- args 是启动参数数组，入口文件必须写绝对路径，工作目录不确定。
- env 以键值对注入环境变量，API Key 走这里，不硬编码。
- 代码可以推 Git，密钥不进版本控制。
- Host 拿到配置后拼子进程、注入环境变量、走 stdio 通信。

## 代码落点

- `{"command":"npx","args":["tsx","/abs/path/travel-server.ts"],"env":{"EXCHANGE_RATE_API_KEY":"xxx"}}`
- `安全实践`：密钥全部通过 env 注入
- `远程部署`：只改传输方式，Server 业务代码一行不改

## 复用清单

- 所有 MCP 配置的 args 用绝对路径。
- 密钥写 env，配置文件可以进仓库。

## 面试一句话

MCP 配置靠 command、args、env 三字段，密钥通过 env 注入避免进版本库。

## 常见坑

args 写相对路径，换个工作目录 Server 就启动不了。

---

来源：第12章
