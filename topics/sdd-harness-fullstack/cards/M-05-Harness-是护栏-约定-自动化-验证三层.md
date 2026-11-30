---
id: M-05
layer: 认知地基
title: Harness 是护栏：约定、自动化、验证三层
source: 第2章
tags: [Harness, 护栏, 自动化]
---

# M-05 Harness 是护栏：约定、自动化、验证三层

> SDD 指方向，Harness 保证不跑偏，用规则文件、钩子和测试把人工审查自动化。

## 机制

- 约定层 Convention：用规则文件告诉 AI 团队的规矩，如技术栈、命名、目录结构。
- 自动化层 Automation：pre-commit hook、ESLint、Prettier、CI 安全扫描自动检查。
- 验证层 Validation：自动化测试加 AI Code Review，对照 Spec 验收标准逐条查。
- 六大能力：规范约束、架构一致性守护、自动化测试集成、文档体系管理、协作流程规范、质量度量。
- 引入后实测：合并冲突减少 60%，Code Review 时间缩短 45%。

## 代码落点

- `约定层`：AGENTS.md + .qoder/rules/*.md + .cursorrules
- `自动化层`：ESLint / Prettier / pre-commit / CI
- `验证层`：JUnit + Vitest + Playwright + spec-reviewer
- `模板库`：.harness/templates/ 统一文档格式

## 复用清单

- 把团队里口口相传的约定先落成规则文件，护栏才有作用点。
- 每加一条规则，配一条机器检查，否则规则会退化成标语。

## 面试一句话

Harness 是把人工的规范检查、质量验收自动化，让 AI 输出始终落在工程标准内。

## 常见坑

只写规则文件不接 CI，规则靠 AI 自觉执行，等于没有护栏。

---

来源：第2章
