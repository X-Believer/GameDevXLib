---
title: "Grid DDA ray traversal"
subtitle: "Voxel picking needs the first solid block along a view ray, without testing every block in the world."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["网格 DDA 射线遍历","Grid DDA ray traversal","碰撞与空间查询","grid-dda","game development","算法回顾"]
sources: [{"label":"Amanatides 与 Woo · Fast Voxel Traversal","url":"https://www.eecs.yorku.ca/~amana/research/grid.pdf"}]
---

## Where it fits

Voxel picking needs the first solid block along a view ray, without testing every block in the world.

## How it works

Track the next boundary time and time increment on each axis. Advance along the earliest axis, with signed steps and infinite time for parallel axes.

```text
cell, step, next_boundary, delta = initialize_ray_grid_intersection()
while cell is in grid:
  if solid(cell): return cell
  axes = earliest_crossing_axes(next_boundary)
  advance(cell, step, axes, tie_policy)
  next_boundary[axes] += delta[axes]
```

## A test to run

Cast rays from grid lines and through grid corners. Define a tie policy for cells that are only touched at a boundary. [Amanatides 与 Woo · Fast Voxel Traversal](https://www.eecs.yorku.ca/~amana/research/grid.pdf)
