---
title: "扫描与剪枝"
subtitle: "桌面物理里有许多小道具，它们相邻两帧的位置通常只变化一点，可以复用大部分空间排序结果。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["扫描与剪枝","Sweep and prune","碰撞与空间查询","sweep-prune","game development","算法回顾"]
sources: [{"label":"Cohen 等 · I-COLLIDE","url":"https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/cohen95.pdf"}]
---

## 开发场景

桌面物理里有许多小道具，它们相邻两帧的位置通常只变化一点，可以复用大部分空间排序结果。

## 算法原理

把 AABB 投影到一个轴，排序区间端点并扫描活跃区间。只有投影重叠的候选才检查其他轴；端点顺序变化少时适合局部修正。

```text
endpoints.sort_by(position, start_before_end)
for endpoint in endpoints:
  if endpoint.is_start:
    for other in active: test_remaining_axes(endpoint.object, other)
    active.add(endpoint.object)
  else: active.remove(endpoint.object)
```

## 怎么复验

让物体沿扫描轴排开再沿垂直轴堆满，比较候选数量。若接触边界应算重叠，同位置的起点要在终点移除前处理。 [Cohen 等 · I-COLLIDE](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/cohen95.pdf)
