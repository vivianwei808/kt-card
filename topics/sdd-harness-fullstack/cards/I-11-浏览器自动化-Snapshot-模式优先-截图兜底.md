---
id: I-11
layer: AI Native
title: 浏览器自动化：Snapshot 模式优先，截图兜底
source: 第14章
tags: [浏览器自动化, 采集, Playwright]
---

# I-11 浏览器自动化：Snapshot 模式优先，截图兜底

> Accessibility Snapshot 是结构化 DOM，Token 约为截图的十分之一，遇到验证码再切视觉模式。

## 机制

- Browser Use 四层：LLM 大脑、Agent 协调者、Playwright 手眼、真实浏览器。
- Agent Loop 四步：观察截图快照、思考差距、行动点击输入、验证再次快照。
- Snapshot 模式快且省 Token，作为首选。
- Vision 模式把截图给模型看，适合验证码和复杂布局。
- 稳定性三坑：页面加载慢要 wait_for，弹窗要先关闭，Token 高就切 Snapshot。

## 代码落点

- `工具`：navigate_page / click / fill / take_snapshot / take_screenshot / evaluate_script
- `配置`：{"mcpServers":{"playwright":{"command":"npx","args":["@playwright/mcp"]}}}
- `原则`：任务具体、给容错空间、结果要求结构化

## 复用清单

- 数据藏在登录和交互后面时，用浏览器自动化。
- 任务描述写清提取前几个结果，别让 Agent 漫无目的浏览。

## 面试一句话

浏览器自动化适合需交互的数据采集，Snapshot 模式省 Token，Vision 模式处理视觉场景。

## 常见坑

每次都用截图，Token 消耗高且模型看不清小字。

---

来源：第14章
