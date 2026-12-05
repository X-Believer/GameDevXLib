---
title: "A* 寻路"
subtitle: "一个敌人需要穿过有泥地和石墙的地图，在接近玩家时绕开高代价的格子。A* 适合快速求出这种单起点、单目标的路线。"
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["A* 寻路","A* search","寻路与导航","astar","game development","算法回顾"]
sources: [{"label":"Red Blob Games · A*","url":"https://www.redblobgames.com/pathfinding/a-star/introduction.html"}]
---

## 开发场景

一个敌人需要穿过有泥地和石墙的地图，在接近玩家时绕开高代价的格子。A* 适合快速求出这种单起点、单目标的路线。

## 算法原理

开放表按 g+h 排序，g 是已花的代价，h 是到终点的乐观估值。四邻网格可用曼哈顿距离乘最小单步成本。一个格子找到更便宜的入路时，更新它的父节点和代价。

```text
frontier.push(start, h(start)); cost[start] = 0
while current = frontier.pop_cheapest_nonstale():
  if current == goal: return reconstruct(parent)
  for next in neighbors(current):
    trial = cost[current] + edge(current, next)
    if trial < cost[next]:
      relax(parent, cost, current, next, trial)
      frontier.push(next, trial + h(next))
```

## 怎么复验

先用一张能手算的小地图。起点在 `(0, 1)`，终点在 `(4, 1)`。直走会经过两块泥地，进入泥地费 3，其他步骤费 1，因此直路总成本是 8。绕到上一行，再从终点上方下来，走 6 步，总成本为 6。曼哈顿启发式在起点给出的估值是 4，低于两条路线的实际成本。找到总代价为 6 的路径后，切换成 `h = 0` 再跑一遍，两次的总代价应一致。

准备一张正中有墙的地图，比较 A* 与 Dijkstra 的总代价和出队次数。八邻且允许便宜的斜走时，先换成匹配移动规则的启发式，再跑同一组地图。 [Red Blob Games · A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
