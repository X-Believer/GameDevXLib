---
title: "Dijkstra's algorithm"
subtitle: "A tactics UI highlights every square a selected unit can reach with its remaining action points, including terrain costs."
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Dijkstra 最短路","Dijkstra's algorithm","寻路与导航","dijkstra","game development","算法回顾"]
sources: [{"label":"Red Blob Games · Dijkstra","url":"https://www.redblobgames.com/pathfinding/a-star/introduction.html"}]
---

## Where it fits

A tactics UI highlights every square a selected unit can reach with its remaining action points, including terrain costs.

## How it works

Settle nodes in increasing known distance. With nonnegative edges, the first valid minimum pop is final. Stop once the minimum exceeds the budget.

```text
dist[start] = 0; queue.push(start, 0)
while (v, d) = queue.pop_min():
  if d > budget: break
  if d != dist[v]: continue
  for (u, cost) in edges(v):
    if d + cost < dist[u]: update_and_enqueue(u, d + cost)
```

## A test to run

Compare a short muddy path with a longer paved one. Overlay movement costs rather than step counts. [Red Blob Games · Dijkstra](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
