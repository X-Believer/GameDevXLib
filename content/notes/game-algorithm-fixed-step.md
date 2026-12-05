---
title: "固定时间步累加器"
subtitle: "同一段实际时间里，60 Hz 和 144 Hz 渲染应推动同样多次模拟。渲染不必等到下一次逻辑更新才改变显示。"
kind: "游戏算法"
group: "模拟与网络"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["固定时间步累加器","Fixed-timestep accumulator","模拟与网络","fixed-step","game development","算法回顾"]
sources: [{"label":"Glenn Fiedler · Fix Your Timestep","url":"https://gafferongames.com/post/fix_your_timestep/"}]
---

## 开发场景

同一段实际时间里，60 Hz 和 144 Hz 渲染应推动同样多次模拟。渲染不必等到下一次逻辑更新才改变显示。

## 算法原理

真实帧长进入累加器，每满一个固定步就推进一次。剩余量用于渲染时对前后两个快照插值，单帧补算次数设上限。

```text
accumulator += elapsed
while accumulator >= dt and steps < budget:
  previous = current
  current = advance_simulation(current, dt)
  accumulator -= dt; steps += 1
render(interpolate(previous, current, clamp(accumulator / dt, 0, 1)))
```

## 怎么复验

回放一次触发长帧的时序，记录每帧模拟步数、剩余时间和达到补算上限的次数。超出预算后优先明确怎么处理欠下的模拟时间。 [Glenn Fiedler · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
