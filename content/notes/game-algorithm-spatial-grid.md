---
title: "均匀网格与空间哈希"
subtitle: "数百个投射物和目标同时更新时，逐一检查所有配对会浪费时间。近邻查询只需访问可能相交的桶。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["均匀网格与空间哈希","Uniform grid and spatial hashing","碰撞与空间查询","spatial-grid","game development","算法回顾"]
sources: [{"label":"Game Programming Patterns · Spatial Partition","url":"https://github.com/munificent/game-programming-patterns/blob/master/book/spatial-partition.markdown"}]
---

## 开发场景

数百个投射物和目标同时更新时，逐一检查所有配对会浪费时间。近邻查询只需访问可能相交的桶。

## 算法原理

由坐标向下取整得到整数格号。把跨格的包围盒写入覆盖的格子，查询可能相交的桶后去重，再做实际碰撞测试。

```text
lo = floor(aabb.min / cell_size); hi = floor(aabb.max / cell_size)
for cell in inclusive_grid_range(lo, hi): grid[cell].add(proxy_id)
candidates = unique(concat(grid[cell] for cell in query_range))
return [id for id in candidates if exact_overlap(query, shapes[id])]
```

## 怎么复验

用全体单位挤进同一房间的场景记录最拥挤桶和候选对数；同时测试负坐标，C++ 的整数截断不能代替 floor。 [Game Programming Patterns · Spatial Partition](https://github.com/munificent/game-programming-patterns/blob/master/book/spatial-partition.markdown)
