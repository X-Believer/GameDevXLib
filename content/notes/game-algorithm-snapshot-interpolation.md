---
title: "远端快照插值"
subtitle: "观战者接到的远端玩家位置间隔并不均匀，直接显示最新包会让角色一会停住、一会跳过去。"
kind: "游戏算法"
group: "模拟与网络"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["远端快照插值","Remote snapshot interpolation","模拟与网络","snapshot-interpolation","game development","算法回顾"]
sources: [{"label":"Glenn Fiedler · Snapshot Interpolation","url":"https://gafferongames.com/post/snapshot_interpolation/"}]
---

## 开发场景

观战者接到的远端玩家位置间隔并不均匀，直接显示最新包会让角色一会停住、一会跳过去。

## 算法原理

把远端快照按服务器时间放入缓冲区。以稍落后的渲染时间选取两帧并插值；欠包时限定外推时长或停留在最后可信状态。

```text
target = estimate_server_time() - buffer_delay
a, b = surrounding_snapshots(target)
if a and b and a.time < b.time:
  alpha = (target - a.time) / (b.time - a.time)
  render(blend(a, b, alpha))
else: render(hold_or_extrapolate_with_limit(target))
```

## 怎么复验

分别模拟抖动与连续丢包，记录缓冲欠载和可见延迟。插值延迟要跟观战场景的响应要求一起评估。 [Glenn Fiedler · Snapshot Interpolation](https://gafferongames.com/post/snapshot_interpolation/)
