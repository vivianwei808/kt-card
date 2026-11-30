---
id: I-10
layer: AI Native
title: 传统爬虫输在选择器，LLM 采集赢在语义
source: 第14章
tags: [爬虫, 采集, LLM]
---

# I-10 传统爬虫输在选择器，LLM 采集赢在语义

> 网站一改版选择器全废，LLM 读 Markdown 抽字段不依赖 class 名。

## 机制

- 传统爬虫写死 CSS 选择器，class 一改名脚本报废。
- 动态渲染的页面静态 HTML 是空壳，requests 拿不到数据。
- 反爬升级后出现 403、IP 封禁、指纹检测。
- LLM 驱动采集三层：Crawl4AI 把 HTML 转 Markdown，LLM 把 Markdown 抽成 JSON，浏览器自动化处理登录翻页。
- 长期成本对比：传统爬虫初始便宜但每月每站要花两三天维护，LLM 采集初始贵但 Token 持续降价。

## 代码落点

- `单页 Markdown 约 3000 到 5000 Token，单次提取总成本约 5000 到 8000 Token`
- `按通义千问-Max 价格算，单次约 0.1 到 0.2 元，20 个景点约 2 到 4 元`
- `选型树`：有 API 用 API，静态页用 Crawl4AI，需登录用 Browser Use

## 复用清单

- 能用公开 API 的优先用 API，别自己爬。
- 采集 Prompt 要求输出 JSON，方便直接入库。

## 面试一句话

LLM 采集抗改版、懂语义，长期维护成本低于写死选择器的传统爬虫。

## 常见坑

爬公开个人信息或高频请求，踩法律红线和 DDoS 风险。

---

来源：第14章
