---
title: "泊松圆盘采样"
subtitle: "在树林里随机放置树苗时，希望它们有间距，又不至于排成格子。"
kind: "游戏算法"
group: "程序化生成"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["泊松圆盘采样","Poisson-disk sampling","程序化生成","poisson-disk","game development","算法回顾"]
sources: [{"label":"Robert Bridson · Fast Poisson Disk Sampling","url":"https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf"}]
---

## 开发场景

在树林里随机放置树苗时，希望它们有间距，又不至于排成格子。

## 算法原理

在活跃样本周围半径 r 到 2r 的环域取候选，用规则网格只检查附近样本。连续尝试失败后，把这一个活跃样本退休。

```text
active = [first_sample]; samples = [first_sample]
while active is not empty:
  p = random_choice(active)
  for attempt in range(k):
    q = random_point_in_annulus(p, r, 2*r)
    if in_domain(q) and neighbors_far_enough(q, r): add_and_continue(q)
  if no_candidate_was_added: active.remove(p)
```

## 怎么复验

为同一随机种子统计最近邻最小距离和样本密度。若先在平面采样再投到地形，确认设计约束说的是平面距离还是表面距离。 [Robert Bridson · Fast Poisson Disk Sampling](https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph07-poissondisk.pdf)
