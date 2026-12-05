---
title: "分离轴定理"
subtitle: "俯视角游戏用凸多边形表示旋转过的障碍物和角色脚印。AABB 仅用来筛候选，接下来还需要精确判断凸多边形是否重叠。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["分离轴定理","Separating axis theorem","碰撞与空间查询","sat","game development","算法回顾"]
sources: [{"label":"Erin Catto · SAT for collision","url":"https://box2d.org/posts/2026/07/simd-for-collision/"}]
---

## 开发场景

俯视角游戏用凸多边形表示旋转过的障碍物和角色脚印。AABB 仅用来筛候选，接下来还需要精确判断凸多边形是否重叠。

## 算法原理

把两多边形投影到双方的边法线上。任一轴上区间分离便可返回。如果都重叠，仍要额外求接触点或处理穿透响应。

```text
for axis in edge_normals(shape_a) + edge_normals(shape_b):
  a = project_interval(shape_a, axis)
  b = project_interval(shape_b, axis)
  if a.max < b.min or b.max < a.min: return separated
return overlapping_or_touching
```

## 怎么复验

准备两个包围盒相交但轮廓分离的旋转矩形。若同时用投影量比较穿透深度，先对轴归一化。 [Erin Catto · SAT for collision](https://box2d.org/posts/2026/07/simd-for-collision/)
