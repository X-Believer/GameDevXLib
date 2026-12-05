---
title: "Recast navmesh construction"
subtitle: "A 3D level has ramps, stairs, and passages with different clearances. Agent radius, height, slope and climb constraints determine where each agent can travel."
kind: "游戏算法"
group: "寻路与导航"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Recast 导航网格生成","Recast navmesh construction","寻路与导航","navmesh-build","game development","算法回顾"]
sources: [{"label":"Recast Navigation · Build pipeline","url":"https://github.com/recastnavigation/recastnavigation"}]
---

## Where it fits

A 3D level has ramps, stairs, and passages with different clearances. Agent radius, height, slope and climb constraints determine where each agent can travel.

## How it works

Rasterize triangles into height spans, filter and erode for the agent, partition walkable regions, and polygonize contours. Runtime queries are a separate stage.

```text
spans = rasterize(walkable_triangles, cell_size, cell_height)
compact = filter_and_compact(spans, climb, headroom, slope)
erode(compact, agent_radius)
regions = partition(compact)
navmesh = triangulate_or_polygonize(trace_contours(regions))
```

## A test to run

Test a narrow door and a low ceiling with two agent sizes. Inspect erosion and clearance before diagnosing a routing failure. [Recast Navigation · Build pipeline](https://github.com/recastnavigation/recastnavigation)
