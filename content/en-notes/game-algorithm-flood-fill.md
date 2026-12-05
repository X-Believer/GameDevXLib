---
title: "Breadth-first flood fill"
subtitle: "A generated dungeon should place its entrance, reward, and exit in the same reachable region."
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["BFS 与泛洪填充","Breadth-first flood fill","寻路与导航","flood-fill","game development","算法回顾"]
sources: [{"label":"Red Blob Games · Breadth-first search","url":"https://www.redblobgames.com/pathfinding/a-star/introduction.html"}]
---

## Where it fits

A generated dungeon should place its entrance, reward, and exit in the same reachable region.

## How it works

Queue the entry and mark each passable neighbor when enqueuing. With uniform costs, the BFS layer also gives shortest step distance.

```text
queue = [entrance]; visited = {entrance}
while cell = queue.pop_front():
  for next in allowed_neighbors(cell):
    if next not in visited:
      visited.add(next); queue.push_back(next)
```

## A test to run

Test rooms touching at a corner. Four-neighbor rules separate them. Eight-neighbor movement that disallows corner cutting must also test the two side cells. [Red Blob Games · Breadth-first search](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
