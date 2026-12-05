---
title: "网格 DDA 射线遍历"
subtitle: "体素关卡里，鼠标需要选出视线穿过的第一个实体方块。逐个测试整张体素图会浪费大量工作。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["网格 DDA 射线遍历","Grid DDA ray traversal","碰撞与空间查询","grid-dda","game development","算法回顾"]
sources: [{"label":"Amanatides 与 Woo · Fast Voxel Traversal","url":"https://www.eecs.yorku.ca/~amana/research/grid.pdf"}]
---

## 开发场景

体素关卡里，鼠标需要选出视线穿过的第一个实体方块。逐个测试整张体素图会浪费大量工作。

## 算法原理

沿每轴维护到下一道格线的参数和每格增量，选择最早交叉的轴前进。方向反向时相应轴步长为负，零方向的跨格时间视为无穷。

```text
cell, step, next_boundary, delta = initialize_ray_grid_intersection()
while cell is in grid:
  if solid(cell): return cell
  axes = earliest_crossing_axes(next_boundary)
  advance(cell, step, axes, tie_policy)
  next_boundary[axes] += delta[axes]
```

## 怎么复验

从格线和格角各打出一条对角射线。多个轴同时过界时，要先定义只检查实际进入的格，还是将所有相切格也视为候选。 [Amanatides 与 Woo · Fast Voxel Traversal](https://www.eecs.yorku.ca/~amana/research/grid.pdf)
