---
id: F-11
layer: 全栈实战
title: OpenAPI 把契约从人脑搬到编译期
source: 第7章
tags: [OpenAPI, 契约, TypeScript]
---

# F-11 OpenAPI 把契约从人脑搬到编译期

> 后端改字段名，前端 tsc 立刻报错，不再等上线才发现登录白屏。

## 机制

- springdoc-openapi 扫描 Java Controller 自动生成 JSON Schema。
- openapi-typescript 读取 Schema 生成 TS 类型定义 schema.d.ts。
- tsc 编译时检查前端代码是否用了不存在的字段。
- 关键前置改造：把 Map<String,Object> 换成正式的 Response DTO，否则编译器管不了 key。
- 效果：后端把 access_token 改成 accessToken，前端编译报 TS2339，写代码阶段就拦住。

## 代码落点

- `管线`：LoginResponse.java → api-docs.json → schema.d.ts
- `命令`：npm run generate:api-types
- `报错示例`：Property 'access_token' does not exist on type 'LoginResponse'. Did you mean 'accessToken'?

## 复用清单

- 跨语言前后端一律用 OpenAPI 生成类型，别手写 interface。
- 把生成命令接进构建脚本，改完后端自动重新生成。

## 面试一句话

OpenAPI 让前后端契约由机器强制同步，字段改名在编译期就暴露，不拖到运行时。

## 常见坑

后端继续用 Map 返回数据，Schema 里全是 additionalProperties，生成不出有用的类型。

---

来源：第7章
