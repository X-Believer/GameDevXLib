---
title: "GJK convex distance queries"
subtitle: "Two convex proxies approach in melee, and the query must find whether a gap remains."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["GJK 凸体距离查询","GJK convex distance queries","碰撞与空间查询","gjk","game development","算法回顾"]
sources: [{"label":"Erin Catto · Computing Distance using GJK","url":"https://box2d.org/publications/"}]
---

## Where it fits

Two convex proxies approach in melee, and the query must find whether a gap remains.

## How it works

Use support mappings in the Minkowski difference and iteratively refine a simplex toward the origin. A simplex containing the origin indicates intersection.

```text
simplex = initial_support(minkowski_difference)
repeat until converged:
  closest, simplex = closest_point_and_active_vertices(simplex, origin)
  if inside_or_close_to_origin(closest): return contact
  p = support(A, -closest) - support(B, closest)
  if cannot_improve(closest, p): return length(closest)
  simplex.add(p)
```

## A test to run

Test glancing and deeply overlapping shapes and log iteration counts. Use a penetration method such as EPA when a separation result is needed inside overlap. [Erin Catto · Computing Distance using GJK](https://box2d.org/publications/)
