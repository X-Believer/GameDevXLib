---
title: "A* search"
subtitle: "An enemy must cross a map of mud and walls to approach the player. A* suits this single-source, single-goal query."
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["A* 寻路","A* search","寻路与导航","astar","game development","算法回顾"]
sources: [{"label":"Red Blob Games · A*","url":"https://www.redblobgames.com/pathfinding/a-star/introduction.html"}]
---

## Where it fits

An enemy must cross a map of mud and walls to approach the player. A* suits this single-source, single-goal query.

## How it works

Order the frontier by g+h. On a four-neighbor grid, Manhattan distance times the cheapest step is admissible. Update a node's parent and cost when relaxing a cheaper route.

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

## A test to run

Start with a map you can calculate by hand. The start is `(0, 1)` and the goal is `(4, 1)`. The direct route crosses two mud tiles, each costing 3 to enter. The other two steps cost 1 apiece, so the total is 8. Detouring by the row above costs 6. Manhattan distance estimates 4 at the start, below both route costs. Run again with `h = 0` to check that both searches find the same optimal cost of 6.

Compare route cost and queue removals with Dijkstra on a map split by a wall. With cheap diagonal moves, switch to a heuristic that matches the movement rules. [Red Blob Games · A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
