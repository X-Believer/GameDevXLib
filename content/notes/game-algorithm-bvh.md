---
title: "包围体层次结构 BVH"
subtitle: "静态关卡的拾取和视线测试要访问大量三角形。将近邻三角形组织成层次包围盒，能跳过整块不相交的几何。"
kind: "游戏算法"
group: "渲染与空间索引"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["包围体层次结构 BVH","Bounding volume hierarchy","渲染与空间索引","bvh","game development","算法回顾"]
sources: [{"label":"Physically Based Rendering · BVH","url":"https://www.pbr-book.org/4ed/Primitives_and_Intersection_Acceleration/Bounding_Volume_Hierarchies"}]
---

## 开发场景

静态关卡的拾取和视线测试要访问大量三角形。将近邻三角形组织成层次包围盒，能跳过整块不相交的几何。

## 算法原理

按空间位置或表面积启发式切分图元，将子节点包围盒保存在上层。最近命中的距离越来越近时，可以用它缩短射线，剪掉远端节点。

```text
if not hit_bounds(ray, node.bounds, nearest_t): return
if node.is_leaf:
  nearest_t = test_primitives(node, nearest_t)
else:
  for child in increasing_entry_distance(node.children): traverse(child)
```

## 怎么复验

对同一场景比较中点切分和 SAH 切分，分别记录构建耗时、叶访问和图元测试次数。运动幅度大时留意 refit 后重叠变多。 [Physically Based Rendering · BVH](https://www.pbr-book.org/4ed/Primitives_and_Intersection_Acceleration/Bounding_Volume_Hierarchies)
