---
title: "Ray–AABB slab test"
subtitle: "A picking ray can reject props by their bounding boxes before testing mesh triangles."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["射线与 AABB 的平板法","Ray–AABB slab test","碰撞与空间查询","ray-slabs","game development","算法回顾"]
sources: [{"label":"Physically Based Rendering · Bounds","url":"https://www.pbr-book.org/4ed/Shapes/Basic_Shape_Interface"}]
---

## Where it fits

A picking ray can reject props by their bounding boxes before testing mesh triangles.

## How it works

Intersect the ray's parameter interval with each axis slab. A parallel ray must start inside that slab.

```text
low = 0; high = maximum_ray_t
for axis in axes:
  if delta[axis] == 0:
    if origin[axis] outside [box.min[axis], box.max[axis]]: return miss
  else:
    a, b = sorted_axis_intersection_parameters(axis)
    low = max(low, a); high = min(high, b)
    if low > high: return miss
return low
```

## A test to run

Test parallel rays outside and on a face, plus origins inside the box. Clip the interval to the real picking range. [Physically Based Rendering · Bounds](https://www.pbr-book.org/4ed/Shapes/Basic_Shape_Interface)
