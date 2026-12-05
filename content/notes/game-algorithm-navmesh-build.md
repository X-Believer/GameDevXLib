---
title: "Recast 导航网格生成"
subtitle: "三维关卡有斜坡、楼梯、桥下通道和高度不同的角色。角色能否通过取决于净高、半径、允许坡度与抬脚高度。"
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Recast 导航网格生成","Recast navmesh construction","寻路与导航","navmesh-build","game development","算法回顾"]
sources: [{"label":"Recast Navigation · Build pipeline","url":"https://github.com/recastnavigation/recastnavigation"}]
---

## 开发场景

三维关卡有斜坡、楼梯、桥下通道和高度不同的角色。角色能否通过取决于净高、半径、允许坡度与抬脚高度。

## 算法原理

将三角形光栅化为紧凑的跨高层数据，按角色参数过滤、侵蚀，再把连续区域转为轮廓和导航多边形。运行时对网格执行的是另一阶段的查询。

```text
spans = rasterize(walkable_triangles, cell_size, cell_height)
compact = filter_and_compact(spans, climb, headroom, slope)
erode(compact, agent_radius)
regions = partition(compact)
navmesh = triangulate_or_polygonize(trace_contours(regions))
```

## 怎么复验

用一条窄门和一处低顶做两个用例。小角色通过而大角色失败时，查看侵蚀范围和净高筛选结果，避免把烘焙失败误认成 A* 搜索失败。 [Recast Navigation · Build pipeline](https://github.com/recastnavigation/recastnavigation)
