---
id: D-04
layer: 进化与交付
title: 三层测试体系，塌陷的底座是 Service 单测
source: 第15章
tags: [测试, 金字塔, Service]
---

# D-04 三层测试体系，塌陷的底座是 Service 单测

> Controller 与 Repository 测得很全，真正承载业务规则的 Service 层一个测试都没有。

## 机制

- 单元测试覆盖单个 Service 逻辑，依赖全 mock，用 JUnit 5 加 Mockito。
- 集成测试覆盖真实持久层与 HTTP 层，用 @DataJpaTest 加 H2 和 @WebMvcTest。
- 端到端测试覆盖用户视角完整链路，用 Playwright。
- 原则是能用单元测试覆盖的逻辑不放进集成测试。
- 本案七个零测试 Service 包括 AuthService、JwtService、TokenBlacklistService、PostService、CommentService、VoteService、BookmarkService。

## 代码落点

- `补测优先级`：认证相关 > 内容写操作 > 互动类
- `测试位置`：backend/src/test/java/.../service/
- `跑法`：mvn -f backend/pom.xml test

## 复用清单

- 新模块先写 Service 单测，再写 Controller 测试。
- 按优先级分批补，别一次铺七个类。

## 面试一句话

测试金字塔的底座应该是 Service 单元测试，只测外围会让核心业务逻辑裸奔。

## 常见坑

拿测试类数量当质量指标，数量不少但关键逻辑全没覆盖。

---

来源：第15章
