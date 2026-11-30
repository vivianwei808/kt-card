---
id: I-02
layer: AI Native
title: Spring AI 把模型切成可替换的后端
source: 第13章
tags: [Spring AI, 模型接入, 配置]
---

# I-02 Spring AI 把模型切成可替换的后端

> 业务代码只调 ChatClient，换模型改 base-url、api-key、model 三行配置。

## 机制

- 业务代码用 ChatClient.prompt().user(...).call().content()，不出现厂商 SDK。
- application.yml 配 base-url、api-key、chat.options.model 三项。
- 切百炼填 dashscope.aliyuncs.com，切 DeepSeek 填 api.deepseek.com，业务代码零改动。
- 面向接口编程的思路与 JDBC、JPA 一致。
- 生产环境还要补异常处理与 Fallback、限流防刷、API Key 安全三件事。

## 代码落点

- `配置`：spring.ai.openai.base-url / api-key / chat.options.model
- `密钥`：yml 用 ${DASHSCOPE_API_KEY}，不硬编码
- `限流`：Redis 加 RateLimitService 控制每分钟调用次数

## 复用清单

- 所有模型调用走后端代理，浏览器永远看不到 API Key。
- 主模型挂了自动 fallback 到备用模型。

## 面试一句话

Spring AI 用统一 ChatClient 抽象屏蔽模型差异，换模型只改配置，业务代码不动。

## 常见坑

前端直接调大模型 API，密钥暴露，账单和安全都失控。

---

来源：第13章
