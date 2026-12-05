---
title: "Boids 群体转向"
subtitle: "鱼群穿过礁石时需要散开、跟上邻居，再重新汇合。单个个体用附近同伴的数据求转向。"
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Boids 群体转向","Boids flocking","AI 与决策","boids","game development","算法回顾"]
sources: [{"label":"Craig Reynolds · Boids","url":"https://www.red3d.com/cwr/boids/"}]
---

## 开发场景

鱼群穿过礁石时需要散开、跟上邻居，再重新汇合。单个个体用附近同伴的数据求转向。

## 算法原理

分别累加分离、对齐和聚拢三个转向请求，并限制加速度和最大速度。先算当前帧的所有转向，再统一更新位置。

```text
snapshot = copy(agent_states)
for agent in snapshot:
  neighbors = grid.query_radius(agent.position, radius)
  force = w1 * separate(neighbors) + w2 * align(neighbors) + w3 * cohere(neighbors)
  pending[agent] = limit(force, max_acceleration)
integrate_all(snapshot, pending, dt)
```

## 怎么复验

比较随机调整鱼的更新顺序前后的录屏。若结果取决于数组顺序，检查是否有个体读取了某个同伴刚更新的位置。 [Craig Reynolds · Boids](https://www.red3d.com/cwr/boids/)
