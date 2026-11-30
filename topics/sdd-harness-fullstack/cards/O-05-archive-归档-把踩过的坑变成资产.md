---
id: O-05
layer: OpenSpec 工作流
title: archive 归档，把踩过的坑变成资产
source: 第4章
tags: [archive, 知识沉淀, 复盘]
---

# O-05 archive 归档，把踩过的坑变成资产

> 变更完成后归档，同时把经验写进 knowledge/，下一次同类任务直接复用。

## 机制

- 把 changes/<name>/ 移入 changes/archive/<date>-<name>/，保留完整决策链。
- 踩坑写入 knowledge/ai-error-log.md，只增不删。
- 经验写入 knowledge/lessons-learned.md，供后续任务参考。
- 约定写入 knowledge/conventions.md，逐步沉淀为规则文件。
- 归档后更新 exec-plans 里的完成状态。

## 代码落点

- `归档目录`：openspec/changes/archive/2026-06-08-auth-frontend-integration/
- `经验文件`：knowledge/lessons-learned.md
- `约定文件`：knowledge/conventions.md

## 复用清单

- 每次归档写三条：做对了什么、踩了什么坑、下次怎么改。
- 定期把反复出现的经验升级成 rules 文件。

## 面试一句话

archive 不只是移动目录，更重要的是把经验沉淀成下一次可以直接用的知识。

## 常见坑

变更做完不归档，半年后没人说得清当时为什么这么设计。

---

来源：第4章
