---
title: "Marching Squares contours"
subtitle: "Fog or a danger zone is simulated as a field and needs contour lines for the minimap."
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Marching Squares 等值线","Marching Squares contours","程序化生成","marching-squares","game development","算法回顾"]
sources: [{"label":"D3 · Marching Squares 实现","url":"https://github.com/d3/d3-contour/blob/main/src/contours.js"}]
---

## Where it fits

Fog or a danger zone is simulated as a field and needs contour lines for the minimap.

## How it works

Classify the four corners against a threshold, connect intersected edges by case, and interpolate edge positions for continuous values.

```text
for cell in grid:
  case_id = corner_threshold_bits(cell, iso)
  for edge_a, edge_b in resolve_case(case_id, cell):
    emit_segment(interpolate(edge_a, iso), interpolate(edge_b, iso))
```

## A test to run

Test an alternating high-low saddle. Neighboring tiles must share sampling and ambiguity policies. [D3 · Marching Squares 实现](https://github.com/d3/d3-contour/blob/main/src/contours.js)
