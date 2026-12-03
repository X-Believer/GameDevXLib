---
title: "同一千辆矿车，为什么每帧都在读维修手册？"
subtitle: "从热字段和冷字段的访问频率，估算一次顺序遍历要跨过多少数据。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Data Locality 数据局部性 冷热分离 缓存 顺序遍历"
status: "公开章节选段与实例推演"
sources: [{"label":"Robert Nystrom · Hot/cold splitting","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/data-locality.markdown#L614-L671"}]
---

## 找到循环每帧真正触碰的字段

Nystrom 用 AI 组件说明冷热分离。每帧更新的状态若与偶发才用的掉落数据混在同一结构里，遍历的跨度就会变大。拆分的理由来自访问频率。给字段起名叫「配置」或「状态」并不会自动告诉我们它是冷还是热；要回到正在优化的具体循环。

## 算一次教学用的量级

本站假设有 1000 辆矿车，每车的里程、速度等热状态合计 16 字节，维修备注索引等冷数据占 48 字节。在紧密排列且忽略对齐开销的模型里，混排数组的跨度为 64000 字节；只遍历热数组的跨度是 16000 字节。这个差值描述连续地址的跨度。真实机器的缓存行、预取和其他线程都会影响实际流量，不能由此直接宣布程序快了四倍。

## 给拆分方案找一个不利场景

先测正常的车队移动，再测停站大修，后者恰好需要逐辆读取冷数据。记录相同车数、发布构建和相同更新时间段的中位数及较慢样本，另外检查拆分后的索引是否仍指向正确车辆。若每帧移动只省极少时间、而大修阶段增加大量散乱访问，就有理由重新考虑拆分粒度或存放顺序。
