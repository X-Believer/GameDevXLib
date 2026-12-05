---
title: "Swept AABB collision"
subtitle: "A fast-moving box can move completely through a thin wall between discrete samples."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["扫掠 AABB","Swept AABB collision","碰撞与空间查询","swept-aabb","game development","算法回顾"]
sources: [{"label":"Box2D · Swept box query","url":"https://box2d.org/documentation/group__tree.html"}]
---

## Where it fits

A fast-moving box can move completely through a thin wall between discrete samples.

## How it works

For linear translation, use relative motion. Expand the target by the moving half extents and intersect the center segment with the expanded bounds.

```text
expanded = target_bounds.expand(mover_half_extents)
relative_translation = mover_translation - target_translation
return segment_intersection(mover_center, relative_translation, expanded, t_range = [0, 1])
```

## A test to run

Build a case whose endpoints are clear but whose middle overlaps. Define initial-overlap and rotation behavior separately. [Box2D · Swept box query](https://box2d.org/documentation/group__tree.html)
