---
title: "两名角色只隔了半步，为什么分格查询却找不到邻居？"
subtitle: "用五个坐标和一个暴力对照，检查空间分区有没有漏掉跨边界的近邻。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "空间分区 邻居查询 宽阶段 格子 Spatial Partition"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · At arm’s length","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/spatial-partition.markdown#L291-L345"}]
---

## 近邻可以站在不同的格子里

把角色登记到网格里能减少候选对，但“同一格”和“距离够近”是两种判断。Nystrom 在讨论交互半径时把邻格也纳入检查。格子负责快速挑出候选，实际距离仍决定是否发生交互。移动后没有及时更新所属格子，会让这个保证失效。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/spatial-partition.markdown#L291-L345)

## 五个坐标暴露两个漏判

本站用 Python 将边长设为 10、交互半径设为 1。五个点依次为 (9.8,3)、(10.2,3)、(18,3)、(10.1,3.1)、(30,3)，从零开始编号。枚举所有不同点对得到三组近邻：0–1、0–3、1–3。只找同格时却只剩 1–3。前两组恰好分布在 x=10 的边界两侧。把这套小输入保留成回归样例，优化候选收集时就有独立的正确答案。

## 半径翻倍，要跟着改哪一处？

固定查询周围一圈格子的前提，是查询范围不会跨过更远的格子。如果玩法允许半径超过格宽，应先算出包围范围覆盖的最小、最大格坐标，再逐一挑选。为每个候选对规定唯一顺序可以防止重复触发。验收时同时比较候选数量、最终点对及触发次数，只看帧耗无法发现“因漏算而更快”。
