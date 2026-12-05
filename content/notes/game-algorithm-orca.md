---
title: "ORCA 局部避碰"
subtitle: "两队 NPC 在窄巷相向行进，各自已经有全局路径。每个角色要调整当前速度，避免在短时间内相撞。"
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["ORCA 局部避碰","ORCA local avoidance","AI 与决策","orca","game development","算法回顾"]
sources: [{"label":"ORCA · 作者资料与论文","url":"https://gamma-web.iacs.umd.edu/ORCA/"}]
---

## 开发场景

两队 NPC 在窄巷相向行进，各自已经有全局路径。每个角色要调整当前速度，避免在短时间内相撞。

## 算法原理

根据相对位置、速度和时间范围，为每对邻居建立速度半平面。双方按模型分担改速责任，再在允许范围内求尽量接近偏好速度的解。

```text
for pair in neighbors_within_horizon(agent):
  boundary = velocity_obstacle_boundary(agent, pair, horizon)
  constraints.add(reciprocal_half_plane(boundary, share = 0.5))
velocity = closest_feasible(preferred, constraints, max_speed)
```

## 怎么复验

安排两组角色在门口对穿，观察速度与排队长度。完全对称或目标持续对冲时，任务层还需要让行优先级。 [ORCA · 作者资料与论文](https://gamma-web.iacs.umd.edu/ORCA/)
