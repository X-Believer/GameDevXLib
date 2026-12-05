---
title: "Dijkstra 最短路"
subtitle: "战棋回合开始时，玩家选中一个单位，界面要画出本回合剩余行动力能走到的所有格。不同地形会消耗不同点数。"
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Dijkstra 最短路","Dijkstra's algorithm","寻路与导航","dijkstra","game development","算法回顾"]
sources: [{"label":"Red Blob Games · Dijkstra","url":"https://www.redblobgames.com/pathfinding/a-star/introduction.html"}]
---

## 开发场景

战棋回合开始时，玩家选中一个单位，界面要画出本回合剩余行动力能走到的所有格。不同地形会消耗不同点数。

## 算法原理

按已知总成本从小到大扩展。非负边权保证队首的最优距离一旦确定便无需改写；只关心行动力范围时，最小候选超过预算便结束。

```text
dist[start] = 0; queue.push(start, 0)
while (v, d) = queue.pop_min():
  if d > budget: break
  if d != dist[v]: continue
  for (u, cost) in edges(v):
    if d + cost < dist[u]: update_and_enqueue(u, d + cost)
```

## 怎么复验

用最短路线跨两格泥地和较长石板路做对照。格数较少的路线可能更贵，调试叠图应显示行动力代价。 [Red Blob Games · Dijkstra](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
