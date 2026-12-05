---
title: "Fixed-timestep accumulator"
subtitle: "The same elapsed time should advance the same number of simulation ticks at 60 and 144 Hz rendering."
kind: "游戏算法"
group: "模拟与网络"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["固定时间步累加器","Fixed-timestep accumulator","模拟与网络","fixed-step","game development","算法回顾"]
sources: [{"label":"Glenn Fiedler · Fix Your Timestep","url":"https://gafferongames.com/post/fix_your_timestep/"}]
---

## Where it fits

The same elapsed time should advance the same number of simulation ticks at 60 and 144 Hz rendering.

## How it works

Accumulate elapsed time, consume fixed steps, and use the remainder to interpolate snapshot rendering. Bound catch-up work per frame.

```text
accumulator += elapsed
while accumulator >= dt and steps < budget:
  previous = current
  current = advance_simulation(current, dt)
  accumulator -= dt; steps += 1
render(interpolate(previous, current, clamp(accumulator / dt, 0, 1)))
```

## A test to run

Replay a stall and log step count, residual time, and cap hits. Define how simulation debt is handled after the budget is exhausted. [Glenn Fiedler · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
