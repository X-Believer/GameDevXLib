---
title: "Remote snapshot interpolation"
subtitle: "Remote player snapshots arrive unevenly, producing visible stutter if rendered immediately."
kind: "游戏算法"
group: "模拟与网络"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["远端快照插值","Remote snapshot interpolation","模拟与网络","snapshot-interpolation","game development","算法回顾"]
sources: [{"label":"Glenn Fiedler · Snapshot Interpolation","url":"https://gafferongames.com/post/snapshot_interpolation/"}]
---

## Where it fits

Remote player snapshots arrive unevenly, producing visible stutter if rendered immediately.

## How it works

Buffer snapshots by server time and render slightly behind the newest state. Interpolate between enclosing snapshots and bound any extrapolation.

```text
target = estimate_server_time() - buffer_delay
a, b = surrounding_snapshots(target)
if a and b and a.time < b.time:
  alpha = (target - a.time) / (b.time - a.time)
  render(blend(a, b, alpha))
else: render(hold_or_extrapolate_with_limit(target))
```

## A test to run

Simulate jitter and consecutive drops. Measure underruns against the extra presentation latency. [Glenn Fiedler · Snapshot Interpolation](https://gafferongames.com/post/snapshot_interpolation/)
