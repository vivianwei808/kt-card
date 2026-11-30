---
id: T-05
layer: 工具与选型
title: 组件库选型看 AI 能不能改源码
source: 第4章
tags: [前端, 组件库, shadcn]
---

# T-05 组件库选型看 AI 能不能改源码

> shadcn/ui 把组件复制进项目，AI 能直接改；Ant Design 与 MUI 是黑箱，改样式成本高。

## 机制

- shadcn/ui 组件代码在本地，完全可控，AI 能直接读源码改源码。
- Tailwind 原子类让样式改动局部化，不牵动全局主题。
- Ant Design 装在 npm 里，想改内部样式要 override 一堆 CSS 或放弃。
- MUI 的 sx prop 体系独特，AI 容易写出一致性差的配置，调试成本高。
- 判断标准：AI 生成的东西你一定会改，改不了就只能删了重来。

## 代码落点

- `推荐组合`：Tailwind CSS 4 + shadcn/ui（base-nova / neutral）+ lucide-react
- `禁止项`：styled-components / emotion / vanilla-extract / MUI / Chakra / Ant Design
- `原因`：AI 需要能读能改的本地源码

## 复用清单

- 选组件库时先问一句：AI 能不能直接改这个组件的源码。
- 设计 token 走 CSS 变量，改主题不动组件实现。

## 面试一句话

AI 编程场景下组件库的可控性优先于开箱即用，可改源码的 shadcn/ui 更合适。

## 常见坑

用重型组件库图省事，后期每个视觉细节都要跟黑箱搏斗。

---

来源：第4章
