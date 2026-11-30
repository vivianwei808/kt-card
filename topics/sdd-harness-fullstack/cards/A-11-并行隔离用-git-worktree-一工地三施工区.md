---
id: A-11
layer: Agent Teams
title: 并行隔离用 git worktree，一工地三施工区
source: 第11章
tags: [git worktree, 并行, 隔离]
---

# A-11 并行隔离用 git worktree，一工地三施工区

> 三个子需求各开一个 worktree，互不覆盖，最后依次 merge 回主干。

## 机制

- 不隔离的问题一：Agent A 和 Agent B 同时改一个文件，互相覆盖。
- 问题二：两个 Agent 读同一份上下文，上下文腐烂加倍。
- 问题三：一个 Agent 改了数据库，另一个 Agent 的测试假设失效。
- 解法是给每条并行线开独立 worktree，目录隔离、分支隔离。
- 合并顺序按依赖来，先合被依赖的，再合依赖方。

## 代码落点

- `git worktree add ../wanderchina-profile feature/user-profile`
- `git worktree add ../wanderchina-notifications feature/user-notifications`
- `git worktree add ../wanderchina-messages feature/user-messages`

## 复用清单

- 并行任务超过两条就开 worktree，别在同一目录抢文件。
- worktree 目录名带功能名，方便切回。

## 面试一句话

git worktree 给并行 Agent 提供目录级隔离，避免文件覆盖和上下文互相污染。

## 常见坑

多个会话在同一个目录并行开发，合并时冲突处理花的时间超过省下的。

---

来源：第11章
