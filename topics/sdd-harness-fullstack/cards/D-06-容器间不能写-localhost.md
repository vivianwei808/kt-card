---
id: D-06
layer: 进化与交付
title: 容器间不能写 localhost
source: 第16章
tags: [Docker, 部署, 网络]
---

# D-06 容器间不能写 localhost

> Docker Compose 里每个容器是独立网络身份，前端调后端要写服务名，不是 127.0.0.1。

## 机制

- localhost 指向容器自己，前端容器里写 localhost:8080 找不到后端。
- Compose 里用服务名做主机名，DNS 由 Docker 网络解析。
- Nginx 是唯一公网入口，负责 HTTPS 终止和路径分流。
- SSR 前端必须保留 Node 容器，不能当纯静态文件部署。
- 数据库放在 VPC 内网，只对 ECS 私网 IP 开放白名单。

## 代码落点

- `分流规则`：/ 到 Next.js:3000，/api 到 Spring Boot:8080
- `后端配置`：数据库地址用 RDS 内网地址
- `容器网络`：Compose service 名即主机名

## 复用清单

- 本地和线上用不同环境变量，别把 localhost 写死在代码里。
- 上线前用 curl 从容器内部验证服务名可达。

## 面试一句话

容器间通信用 Compose 服务名而非 localhost，因为 localhost 在容器里指向自己。

## 常见坑

本地联调通过一上线就 502，代码里写死了 localhost:8080。

---

来源：第16章
