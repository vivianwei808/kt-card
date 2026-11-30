---
id: T-01
layer: 工具与选型
title: AI 编程工具分三层：插件、IDE、Agent
source: 第3章
tags: [工具, 选型, 工作流]
---

# T-01 AI 编程工具分三层：插件、IDE、Agent

> 插件层不改工作流，IDE 层把 AI 内置进编辑器，Agent 层独立执行任务，选型先确定要哪一层。

## 机制

- 插件层无感融入，代表是 GitHub Copilot 与腾讯云 CodeBuddy，不改变原有工作流。
- IDE 层把 AI 原生内置，代表是 Cursor、Qoder、Trae，编辑器本身就是 AI 产品。
- Agent 层自主执行，代表是 Claude Code 与 OpenAI Codex，独立进程读写文件跑命令。
- 层越高自主性越强，也越需要护栏约束。
- 同一团队可以混搭：日常补全用插件，重构用 IDE，批量任务用 Agent。

## 代码落点

- `插件层`：VS Code + GitHub Copilot
- `IDE 层`：Cursor / Qoder / Trae
- `Agent 层`：Claude Code / OpenAI Codex

## 复用清单

- 先按团队工作流定层，再在层内比价格和模型。
- 引入 Agent 层时同步上线护栏，否则改动范围不可控。

## 面试一句话

AI 编程工具按自主性分插件、IDE、Agent 三层，层越高越需要工程约束配套。

## 常见坑

按功能列表横向比工具，忽略层与工作流的匹配，买回来用不上。

---

来源：第3章
