---
id: O-09
layer: OpenSpec 工作流
title: changes 是提案区，specs 是真相区
source: 第4章
tags: [OpenSpec, changes, 版本管理]
---

# O-09 changes 是提案区，specs 是真相区

> 不能直接改 specs/，需求演化先在 changes/ 写提案，通过后合并进 specs/。

## 机制

- specs/ 是真相仓库，描述每个模块现在应该是什么样。
- changes/ 是变更管理区，记录要改什么、为什么改、影响哪些模块。
- 提案通过后才合并进 specs/，形成可追溯的演化链。
- 每个 change 对应一个独立 capability，命名与 change 名一致。
- 精细粒度的好处：archive 时各归各位、零冲突，支持多个区块并行 apply。

## 代码落点

- `目录结构`：openspec/specs/<capability>/spec.md 与 openspec/changes/<name>/
- `capability 命名`：change homepage-shell 对应 capability homepage-shell
- `对照`：把多个 change 写进一个 capability 会在 archive 时反复编辑同一文件

## 复用清单

- 需求变更一律走 changes，别直接动 specs。
- 一个 change 一个 capability，评审和回滚都以 change 为单位。

## 面试一句话

specs 是当前真相，changes 是变更提案，二者分离才能追溯需求演化。

## 常见坑

直接改 specs 图省事，改了什么、为什么改全无记录。

---

来源：第4章
