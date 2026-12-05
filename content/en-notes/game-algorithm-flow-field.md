---
title: "Flow-field pathfinding"
subtitle: "A tower-defense wave approaches a shared base from several entrances, repeating much of the same routing work."
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["流场寻路","Flow-field pathfinding","寻路与导航","flow-field","game development","算法回顾"]
sources: [{"label":"Red Blob Games · Flow fields","url":"https://www.redblobgames.com/pathfinding/tower-defense/"}]
---

## Where it fits

A tower-defense wave approaches a shared base from several entrances, repeating much of the same routing work.

## How it works

Run reverse shortest paths from the destination. Each cell selects a successor satisfying distance equals edge cost plus successor distance.

```text
distance = shortest_paths(reverse_graph, goal)
for cell in passable_cells:
  if cell != goal and distance[cell] is finite:
    direction[cell] = argmin(edge(cell, n) + distance[n] for n in neighbors(cell))
```

## A test to run

Toggle a gate and measure field rebuild time and when units turn. Use local avoidance separately from the static field. [Red Blob Games · Flow fields](https://www.redblobgames.com/pathfinding/tower-defense/)
