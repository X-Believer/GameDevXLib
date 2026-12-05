---
title: "Sweep and prune"
subtitle: "Props on a tabletop usually move only a little from frame to frame. Much of their spatial order can be reused."
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["扫描与剪枝","Sweep and prune","碰撞与空间查询","sweep-prune","game development","算法回顾"]
sources: [{"label":"Cohen 等 · I-COLLIDE","url":"https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/cohen95.pdf"}]
---

## Where it fits

Props on a tabletop usually move only a little from frame to frame. Much of their spatial order can be reused.

## How it works

Sort AABB interval endpoints along one axis, scan an active set, and test the remaining axes only for overlapping projections.

```text
endpoints.sort_by(position, start_before_end)
for endpoint in endpoints:
  if endpoint.is_start:
    for other in active: test_remaining_axes(endpoint.object, other)
    active.add(endpoint.object)
  else: active.remove(endpoint.object)
```

## A test to run

Compare a spread-out scene with one compressed along the sweep axis. Process starts before removals at ties if touching counts as overlap. [Cohen 等 · I-COLLIDE](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/cohen95.pdf)
