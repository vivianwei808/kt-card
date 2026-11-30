---
id: H-06
layer: Harness 护栏
title: BaseEntity 把公共字段收在一处
source: 第8章
tags: [Harness, BaseEntity, 数据模型]
---

# H-06 BaseEntity 把公共字段收在一处

> UUID 主键、创建更新时间、软删除标记统一放在抽象基类，业务实体只写业务字段。

## 机制

- 字段包括 id（UUID）、createdAt、updatedAt、createdBy、deleted。
- 生命周期用 @PrePersist 设置创建时间，@PreUpdate 更新时间。
- 项目未启用 Auditing，因此不用 @CreatedDate 注解。
- 继承策略：新业务实体 extends BaseEntity，已有且带状态枚举的实体暂不改造。
- 抽象类标 @MappedSuperclass，不单独建表。

## 代码落点

- `@MappedSuperclass public abstract class BaseEntity`
- `@Id @GeneratedValue(strategy = GenerationType.UUID) private UUID id;`
- `@Column(name = "is_deleted") private boolean deleted = false;`
- `所有查询带 deleted = false 条件`

## 复用清单

- 模块做到第三个时再抽基类，前两个照写。
- 软删除字段统一命名，别一处 is_deleted 一处 deleted。

## 面试一句话

BaseEntity 用 @MappedSuperclass 收拢公共字段，UUID 主键加软删除，业务实体只保留业务属性。

## 常见坑

每个实体各写一套时间字段和删除标记，查询时漏掉软删除条件。

---

来源：第8章
