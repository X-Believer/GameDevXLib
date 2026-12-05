---
title: "ORCA local avoidance"
subtitle: "Two groups of NPCs meet in an alley after global routing. Each needs a near-term velocity that avoids collisions."
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["ORCA 局部避碰","ORCA local avoidance","AI 与决策","orca","game development","算法回顾"]
sources: [{"label":"ORCA · 作者资料与论文","url":"https://gamma-web.iacs.umd.edu/ORCA/"}]
---

## Where it fits

Two groups of NPCs meet in an alley after global routing. Each needs a near-term velocity that avoids collisions.

## How it works

Build pairwise half-plane constraints in velocity space. Share avoidance responsibility and choose the feasible velocity closest to the preferred one.

```text
for pair in neighbors_within_horizon(agent):
  boundary = velocity_obstacle_boundary(agent, pair, horizon)
  constraints.add(reciprocal_half_plane(boundary, share = 0.5))
velocity = closest_feasible(preferred, constraints, max_speed)
```

## A test to run

Test opposing streams at a door and measure queue length. Persistent symmetry and congestion may require higher-level yielding rules. [ORCA · 作者资料与论文](https://gamma-web.iacs.umd.edu/ORCA/)
