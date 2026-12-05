---
title: "流场寻路"
subtitle: "塔防的一波敌人从几条路涌向同一座基地。每个敌人单独计算路径会重复计算大量相同路段。"
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["流场寻路","Flow-field pathfinding","寻路与导航","flow-field","game development","算法回顾"]
sources: [{"label":"Red Blob Games · Flow fields","url":"https://www.redblobgames.com/pathfinding/tower-defense/"}]
---

## 开发场景

塔防的一波敌人从几条路涌向同一座基地。每个敌人单独计算路径会重复计算大量相同路段。

## 算法原理

从终点沿反向边求整个可达区域的距离。每格选满足自身距离等于边成本加后继距离的下一步，单位只读方向场。

```text
distance = shortest_paths(reverse_graph, goal)
for cell in passable_cells:
  if cell != goal and distance[cell] is finite:
    direction[cell] = argmin(edge(cell, n) + distance[n] for n in neighbors(cell))
```

## 怎么复验

开关一扇门后比较重算耗时和单位改变方向的时刻。距离场代表静态通行成本，局部避让需另行处理。 [Red Blob Games · Flow fields](https://www.redblobgames.com/pathfinding/tower-defense/)
