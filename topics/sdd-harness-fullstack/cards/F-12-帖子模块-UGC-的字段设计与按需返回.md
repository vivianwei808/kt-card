---
id: F-12
layer: 全栈实战
title: 帖子模块：UGC 的字段设计与按需返回
source: 第8章
tags: [全栈, CRUD, 帖子]
---

# F-12 帖子模块：UGC 的字段设计与按需返回

> 帖子只有标题、Markdown 正文、封面、标签、状态五个业务字段，列表不返回正文。

## 机制

- UGC 内容字段简单，核心是自由文本，类比朋友圈。
- PostEntity 继承 BaseEntity，业务字段为 authorId、title、content、coverImage、tags、status。
- tags 用 JSON 存储而非关联表，遵循 YAGNI。
- 列表接口返回 PostSummary 不含正文，详情接口才返回完整 Markdown。
- 写操作需要 JWT，读操作公开。

## 代码落点

- `端点`：POST /api/posts、GET /api/posts、GET /api/posts/{id}
- `响应`：PostResponse 继承 BaseResponse，自带 request_id
- `校验`：标题为空返回 422 validation_error，未登录返回 401

## 复用清单

- 列表接口一律返回摘要，正文按需加载。
- 业务字段用 record 定义 DTO，别直接返回 Entity。

## 面试一句话

UGC 模块字段少而自由，设计重点是按需返回和写读权限分离。

## 常见坑

列表接口带全文，首页一次拉回几十篇正文，首屏明显变慢。

---

来源：第8章
