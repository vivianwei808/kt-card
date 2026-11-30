---
id: I-03
layer: AI Native
title: AI 聊天选 SSE，不选 WebSocket
source: 第13章
tags: [SSE, 流式, Spring AI]
---

# I-03 AI 聊天选 SSE，不选 WebSocket

> 一问一答的场景用单向推送就够，浏览器原生重连、普通 HTTP 穿透防火墙，复杂度低。

## 机制

- 传统 HTTP 等三到五秒一次性返回，用户干等，体验差。
- 流式输出首字在 0.5 秒出现，之后逐字显示，像打字机。
- SSE 是单向服务器到客户端，基于 HTTP 的 text/event-stream，浏览器原生支持自动重连。
- WebSocket 是双向独立协议，需要自己写重连，可能被企业防火墙拦截。
- AI 聊天用户不会在输出过程中插嘴，SSE 足够。

## 代码落点

- `后端`：@GetMapping(produces = MediaType.TEXT_EVENT_STREAM_VALUE) 返回 Flux<String>
- `关键调用`：chatClient.prompt().user(message).stream().content()
- `上下文`：.advisors(new MessageChatMemoryAdvisor(chatMemory))
- `前端`：fetch 拿 response.body.getReader() 逐 chunk 追加

## 复用清单

- 通知推送和行情展示同样适合 SSE。
- 聊天室和协作编辑才需要 WebSocket。

## 面试一句话

AI 聊天用 SSE 因为它是单向推送且基于 HTTP，自动重连和防火墙穿透都省事。

## 常见坑

为了流式输出上 WebSocket，多写一套重连和心跳，收益为零。

---

来源：第13章
