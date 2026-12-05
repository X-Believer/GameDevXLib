---
title: "扫掠 AABB"
subtitle: "一个小箱体在两次物理更新间移动的距离超过墙的厚度，仅检查起点和终点会漏掉中途相撞。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["扫掠 AABB","Swept AABB collision","碰撞与空间查询","swept-aabb","game development","算法回顾"]
sources: [{"label":"Box2D · Swept box query","url":"https://box2d.org/documentation/group__tree.html"}]
---

## 开发场景

一个小箱体在两次物理更新间移动的距离超过墙的厚度，仅检查起点和终点会漏掉中途相撞。

## 算法原理

两盒线性平移时，以相对位移求解。把目标盒按移动盒的半尺寸扩展，再把移动盒中心的线段与扩展盒做平板求交。

```text
expanded = target_bounds.expand(mover_half_extents)
relative_translation = mover_translation - target_translation
return segment_intersection(mover_center, relative_translation, expanded, t_range = [0, 1])
```

## 怎么复验

让箱体一帧内完全穿墙，检查第一个命中分数是否在 0 到 1 之间。旋转和初始重叠需单独定义行为。 [Box2D · Swept box query](https://box2d.org/documentation/group__tree.html)
