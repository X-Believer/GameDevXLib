---
title: "射线与 AABB 的平板法"
subtitle: "点击场景点选道具时，拾取射线先测试物体包围盒，通过后才值得检查网格。"
kind: "游戏算法"
group: "碰撞与空间查询"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["射线与 AABB 的平板法","Ray–AABB slab test","碰撞与空间查询","ray-slabs","game development","算法回顾"]
sources: [{"label":"Physically Based Rendering · Bounds","url":"https://www.pbr-book.org/4ed/Shapes/Basic_Shape_Interface"}]
---

## 开发场景

点击场景点选道具时，拾取射线先测试物体包围盒，通过后才值得检查网格。

## 算法原理

每轴算射线进入和离开平板区间的 t，整体近端取最大值、远端取最小值。轴向速度为零时，原点必须在该轴的区间内。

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

## 怎么复验

分别测平行于墙面且位于外侧、位于边界和原点在盒内的射线。有限长度拾取还要裁到实际距离区间。 [Physically Based Rendering · Bounds](https://www.pbr-book.org/4ed/Shapes/Basic_Shape_Interface)
