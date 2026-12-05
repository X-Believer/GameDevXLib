---
title: "Reservoir sampling"
subtitle: "A loot generator scans an unknown-length stream of valid positions and needs one uniform sample."
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["蓄水池抽样","Reservoir sampling","程序化生成","reservoir","game development","算法回顾"]
sources: [{"label":"Jeffrey S. Vitter · Random sampling with a reservoir","url":"https://dl.acm.org/doi/10.1145/3147.3165"}]
---

## Where it fits

A loot generator scans an unknown-length stream of valid positions and needs one uniform sample.

## How it works

Replace the current sample with probability 1/i at valid position i. The probability of selecting and retaining any item is identical.

```text
sample = none; count = 0
for value in valid_stream:
  count += 1
  if uniform_integer(1, count) == 1: sample = value
return sample
```

## A test to run

Reorder a known stream and inspect frequencies over many seeds. Deterministic replay requires a stable order and random source. [Jeffrey S. Vitter · Random sampling with a reservoir](https://dl.acm.org/doi/10.1145/3147.3165)
