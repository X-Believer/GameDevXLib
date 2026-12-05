---
title: "Improved Perlin noise"
subtitle: "Terrain elevations should vary smoothly and be reproducible."
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["改进版 Perlin 噪声","Improved Perlin noise","程序化生成","perlin-noise","game development","算法回顾"]
sources: [{"label":"Ken Perlin · GPU Gems","url":"https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-5-implementing-improved-perlin-noise"}]
---

## Where it fits

Terrain elevations should vary smoothly and be reproducible.

## How it works

Hash lattice points to gradients, dot them with local displacements, and interpolate with the quintic fade. Higher octaves need sufficient sample resolution.

```text
base = floor(position); local = position - base
for corner in cell_corners:
  gradient = select_gradient(hash(seed, base + corner))
  contributions[corner] = dot(gradient, local - corner)
return interpolate_axes(contributions, fade_quintic(local))
```

## A test to run

Compare normals across two grid resolutions. Drop or filter octaves whose frequencies the grid cannot sample. [Ken Perlin · GPU Gems](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-5-implementing-improved-perlin-noise)
