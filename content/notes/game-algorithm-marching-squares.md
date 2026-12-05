---
title: "Marching Squares 等值线"
subtitle: "小地图的迷雾和毒圈以连续场计算，绘制时需要从网格样本里抽出一条边界线。"
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Marching Squares 等值线","Marching Squares contours","程序化生成","marching-squares","game development","算法回顾"]
sources: [{"label":"D3 · Marching Squares 实现","url":"https://github.com/d3/d3-contour/blob/main/src/contours.js"}]
---

## 开发场景

小地图的迷雾和毒圈以连续场计算，绘制时需要从网格样本里抽出一条边界线。

## 算法原理

每个格子的四角按是否超过阈值生成配置。根据配置连接有交点的格边，若画的是连续场，可插值求交点的实际位置。

```text
for cell in grid:
  case_id = corner_threshold_bits(cell, iso)
  for edge_a, edge_b in resolve_case(case_id, cell):
    emit_segment(interpolate(edge_a, iso), interpolate(edge_b, iso))
```

## 怎么复验

用四角高低交错的鞍形格检查歧义如何处理。相邻块须采用相同的全局采样、阈值和连线规则。 [D3 · Marching Squares 实现](https://github.com/d3/d3-contour/blob/main/src/contours.js)
