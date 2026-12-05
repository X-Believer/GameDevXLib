---
title: "GJK 凸体距离查询"
subtitle: "一个角色使用圆角凸体做碰撞代理，近身攻击需要知道两个凸形状之间是否还有一段距离。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["GJK 凸体距离查询","GJK convex distance queries","碰撞与空间查询","gjk","game development","算法回顾"]
sources: [{"label":"Erin Catto · Computing Distance using GJK","url":"https://box2d.org/publications/"}]
---

## 开发场景

一个角色使用圆角凸体做碰撞代理，近身攻击需要知道两个凸形状之间是否还有一段距离。

## 算法原理

用支持函数取得沿方向点积最大的点，在闵可夫斯基差上维护简单形，反复寻找离原点更近的候选。含原点对应相交。

```text
simplex = initial_support(minkowski_difference)
repeat until converged:
  closest, simplex = closest_point_and_active_vertices(simplex, origin)
  if inside_or_close_to_origin(closest): return contact
  p = support(A, -closest) - support(B, closest)
  if cannot_improve(closest, p): return length(closest)
  simplex.add(p)
```

## 怎么复验

测试仅擦过边缘以及形状高度重合的用例，记录迭代和容差。在深度相交时需要 EPA 或其他接触构建方法给出可靠分离信息。 [Erin Catto · Computing Distance using GJK](https://box2d.org/publications/)
