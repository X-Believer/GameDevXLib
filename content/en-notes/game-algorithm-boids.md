---
title: "Boids flocking"
subtitle: "A school of fish parts around a reef, follows nearby companions, then reforms."
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["Boids 群体转向","Boids flocking","AI 与决策","boids","game development","算法回顾"]
sources: [{"label":"Craig Reynolds · Boids","url":"https://www.red3d.com/cwr/boids/"}]
---

## Where it fits

A school of fish parts around a reef, follows nearby companions, then reforms.

## How it works

Combine separation, alignment, and cohesion forces and bound acceleration and speed. Read the same snapshot for all agents before applying updates.

```text
snapshot = copy(agent_states)
for agent in snapshot:
  neighbors = grid.query_radius(agent.position, radius)
  force = w1 * separate(neighbors) + w2 * align(neighbors) + w3 * cohere(neighbors)
  pending[agent] = limit(force, max_acceleration)
integrate_all(snapshot, pending, dt)
```

## A test to run

Shuffle the update order and compare replays. Divergence can expose reads of partially updated neighbor state. [Craig Reynolds · Boids](https://www.red3d.com/cwr/boids/)
