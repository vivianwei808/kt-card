---
id: F-10
layer: 全栈实战
title: 双 token：短命门禁卡加长命身份证
source: 第7章
tags: [JWT, 刷新, 安全]
---

# F-10 双 token：短命门禁卡加长命身份证

> access_token 十五分钟放内存，refresh_token 七天放 HttpOnly Cookie，过期自动续发。

## 机制

- access_token 像门禁卡，有效期短，每次请求都带，丢了风险小。
- refresh_token 像身份证，有效期长，存 HttpOnly Cookie 加服务端 DB，保管更严。
- 流程：access 过期返回 401，前端带 refresh 调 /auth/refresh，服务端续发新 token 对。
- 全程用户无感，不会看到「请重新登录」。
- 单飞刷新：多个并发请求只触发一次刷新，避免刷新风暴。

## 代码落点

- `存储策略`：access 放内存或 localStorage，refresh 放 HttpOnly Cookie
- `接口`：POST /api/auth/refresh 返回新 access_token 与 refresh_token
- `并发控制`：Promise 锁，同一时刻只有一次刷新在飞

## 复用清单

- 鉴权模块默认上双 token，别用单个七天 token。
- Cookie 必须配 HttpOnly、Secure、SameSite 三个属性。

## 面试一句话

双 token 用短命 access 加长命 refresh 缩小泄露后的爆炸半径，并用单飞刷新避免并发风暴。

## 常见坑

只用一个 access_token 设七天有效期，泄露后攻击者能用整整七天。

---

来源：第7章
