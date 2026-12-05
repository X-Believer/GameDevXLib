---
title: "Bounding volume hierarchy"
subtitle: "Picking and visibility tests in a static level need to reject many triangles quickly."
kind: "游戏算法"
group: "渲染与空间索引"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["包围体层次结构 BVH","Bounding volume hierarchy","渲染与空间索引","bvh","game development","算法回顾"]
sources: [{"label":"Physically Based Rendering · BVH","url":"https://www.pbr-book.org/4ed/Primitives_and_Intersection_Acceleration/Bounding_Volume_Hierarchies"}]
---

## Where it fits

Picking and visibility tests in a static level need to reject many triangles quickly.

## How it works

Split primitives by position or surface-area cost. Put child bounds at each parent, and shorten a closest-hit ray as nearer intersections are found.

```text
if not hit_bounds(ray, node.bounds, nearest_t): return
if node.is_leaf:
  nearest_t = test_primitives(node, nearest_t)
else:
  for child in increasing_entry_distance(node.children): traverse(child)
```

## A test to run

Compare midpoint and SAH builds using build time, leaf visits, and primitive tests. Large motions may degrade a refitted tree. [Physically Based Rendering · BVH](https://www.pbr-book.org/4ed/Primitives_and_Intersection_Acceleration/Bounding_Volume_Hierarchies)
