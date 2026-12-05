---
title: "改进版 Perlin 噪声"
subtitle: "地形高度需要在邻近点平滑变化，同时可以用固定种子重现。"
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["改进版 Perlin 噪声","Improved Perlin noise","程序化生成","perlin-noise","game development","算法回顾"]
sources: [{"label":"Ken Perlin · GPU Gems","url":"https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-5-implementing-improved-perlin-noise"}]
---

## 开发场景

地形高度需要在邻近点平滑变化，同时可以用固定种子重现。

## 算法原理

给整数格点稳定选取梯度，计算梯度和局部偏移的点积，再用五次平滑函数插值。多尺度混合可以增加起伏，但频率受采样率约束。

```text
base = floor(position); local = position - base
for corner in cell_corners:
  gradient = select_gradient(hash(seed, base + corner))
  contributions[corner] = dot(gradient, local - corner)
return interpolate_axes(contributions, fade_quintic(local))
```

## 怎么复验

比较同一高度图使用两档分辨率时的法线。若小格采不到最高频段，减少高频层或采用过滤。 [Ken Perlin · GPU Gems](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-5-implementing-improved-perlin-noise)
