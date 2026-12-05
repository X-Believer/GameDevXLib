---
title: "BFS 与泛洪填充"
subtitle: "地牢生成完以后，入口、宝箱和出口要在同一可达区域。用泛洪遍历检查哪些格从入口实际能走到。"
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["BFS 与泛洪填充","Breadth-first flood fill","寻路与导航","flood-fill","game development","算法回顾"]
sources: [{"label":"Red Blob Games · Breadth-first search","url":"https://www.redblobgames.com/pathfinding/a-star/introduction.html"}]
---

## 开发场景

地牢生成完以后，入口、宝箱和出口要在同一可达区域。用泛洪遍历检查哪些格从入口实际能走到。

## 算法原理

将入口入队，遍历可通行的邻边，发现新格就标记并入队。每跳成本相同的条件下，入队层数就是最短步数。

```text
queue = [entrance]; visited = {entrance}
while cell = queue.pop_front():
  for next in allowed_neighbors(cell):
    if next not in visited:
      visited.add(next); queue.push_back(next)
```

## 怎么复验

做两个在角上碰到的房间。四邻规则应判定它们分离；八邻规则若禁止穿角，必须同时检查那两个侧边格。 [Red Blob Games · Breadth-first search](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
