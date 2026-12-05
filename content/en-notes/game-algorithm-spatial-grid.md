---
title: "Uniform grid and spatial hashing"
subtitle: "Hundreds of projectiles and targets update together. A neighborhood query can limit pair tests to plausible candidates."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["均匀网格与空间哈希","Uniform grid and spatial hashing","碰撞与空间查询","spatial-grid","game development","算法回顾"]
sources: [{"label":"Game Programming Patterns · Spatial Partition","url":"https://github.com/munificent/game-programming-patterns/blob/master/book/spatial-partition.markdown"}]
---

## Where it fits

Hundreds of projectiles and targets update together. A neighborhood query can limit pair tests to plausible candidates.

## How it works

Floor the coordinates to cell indices. Insert bounds into all covered buckets, deduplicate query results, and do exact tests on candidates.

```text
lo = floor(aabb.min / cell_size); hi = floor(aabb.max / cell_size)
for cell in inclusive_grid_range(lo, hi): grid[cell].add(proxy_id)
candidates = unique(concat(grid[cell] for cell in query_range))
return [id for id in candidates if exact_overlap(query, shapes[id])]
```

## A test to run

Measure maximum bucket occupancy when every unit crowds into one room. Include negative coordinates, where integer truncation differs from floor. [Game Programming Patterns · Spatial Partition](https://github.com/munificent/game-programming-patterns/blob/master/book/spatial-partition.markdown)
