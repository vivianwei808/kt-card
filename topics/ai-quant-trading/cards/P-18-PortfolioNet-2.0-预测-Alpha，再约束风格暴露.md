---
id: P-18
layer: M
title: PortfolioNet 2.0：预测 Alpha，再约束风格暴露
source: 课程资料/20251216-华泰证券-金工深度研究：PortfolioNet 2.0，如何兼取风格收益与Pure Alpha.pdf，第 1 页
tags: [组合优化, Alpha, 风格约束]
---

# P-18 PortfolioNet 2.0：预测 Alpha，再约束风格暴露

> 报告将 Alpha 与风格预测分开建模，再用可微优化器生成组合权重。

## 机制

- Alpha 模块预测个股超额，风格模块预测组合风格暴露。
- BephaFormer 融合预测，LinSAT 将目标和约束转成组合权重。
- 报告说明风格预测用于训练和约束，不直接作为组合回测信号。

## 来源线索

- 《PortfolioNet 2.0，如何兼取风格收益与 Pure Alpha》，PDF 第 1 页

## 复用

- 区分 Alpha 预测、风格预测和优化器输出。
- 核对持仓约束、成交假设和回测样本。

## 常见错误

把不同模型模块的预测值混成一个未经说明的交易信号。

---

来源：课程资料/20251216-华泰证券-金工深度研究：PortfolioNet 2.0，如何兼取风格收益与Pure Alpha.pdf，第 1 页
