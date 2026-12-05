---
title: "Separating axis theorem"
subtitle: "A top-down game represents rotated obstacles and character footprints as convex polygons after a coarse AABB test."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["分离轴定理","Separating axis theorem","碰撞与空间查询","sat","game development","算法回顾"]
sources: [{"label":"Erin Catto · SAT for collision","url":"https://box2d.org/posts/2026/07/simd-for-collision/"}]
---

## Where it fits

A top-down game represents rotated obstacles and character footprints as convex polygons after a coarse AABB test.

## How it works

Project both polygons onto the edge normals of both shapes. A separating interval ends the test. Contact generation is a separate operation.

```text
for axis in edge_normals(shape_a) + edge_normals(shape_b):
  a = project_interval(shape_a, axis)
  b = project_interval(shape_b, axis)
  if a.max < b.min or b.max < a.min: return separated
return overlapping_or_touching
```

## A test to run

Test rotated rectangles with intersecting AABBs and disjoint outlines. Normalize axes before comparing penetration measures. [Erin Catto · SAT for collision](https://box2d.org/posts/2026/07/simd-for-collision/)
