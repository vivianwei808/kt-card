---
id: F-08
layer: 全栈实战
title: JWT 是带签名的明信片
source: 第7章
tags: [JWT, 鉴权, 签名]
---

# F-08 JWT 是带签名的明信片

> Header 说明算法，Payload 存用户信息，Signature 防篡改，但 Payload 只做 base64 编码不加密。

## 机制

- 三段式结构：header.payload.signature，用点分隔。
- Payload 是 base64 编码不是加密，任何人都能解码看到内容。
- Signature 用 HMAC-SHA256 对 header.payload 加 Secret Key 计算，改了内容封印就对不上。
- Secret Key 相当于公章，必须存在服务端环境变量，绝不能放前端。
- 最小必要原则：Payload 只放 userId、role、exp，不塞昵称头像手机号。

## 代码落点

- `Header`：{"alg":"HS256","typ":"JWT"}
- `Payload`：{userId: 123, role: "USER", exp: 1710000000}
- `Signature`：HMAC-SHA256(header.payload, SECRET_KEY)

## 复用清单

- 签 token 前对照最小必要原则，Payload 越短越好。
- JWT 必须配 HTTPS，否则 Token 在网络层明文传输。

## 面试一句话

JWT 由头部、载荷、签名三段组成，载荷只是编码不是加密，安全性全靠签名和 HTTPS。

## 常见坑

把敏感字段放进 Payload，以为 JWT 自带加密。

---

来源：第7章
