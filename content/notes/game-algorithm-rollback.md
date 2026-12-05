---
title: "回滚与输入重演"
subtitle: "对战玩家不能每帧等待异地对手的输入。客户端会先预测缺失输入，对手包到达后才知道猜得是否正确。"
kind: "游戏算法"
group: "模拟与网络"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["回滚与输入重演","Rollback and input replay","模拟与网络","rollback","game development","算法回顾"]
sources: [{"label":"GGPO · Rollback SDK","url":"https://github.com/pond3r/ggpo"}]
---

## 开发场景

对战玩家不能每帧等待异地对手的输入。客户端会先预测缺失输入，对手包到达后才知道猜得是否正确。

## 算法原理

保存若干最近帧的状态和输入。一旦预测错误，从受影响最早的帧恢复，写入已确认输入并逐帧重演到当前时刻。

```text
if confirmed_input differs from recorded_prediction:
  first = earliest_mismatching_frame()
  restore(state_before[first])
  for frame in range(first, current_frame):
    state_before[frame] = snapshot()
    simulate(inputs_for(frame))
  reconcile_presentation_events()
```

## 怎么复验

人为延迟第 40 帧的方向输入，比较重演后状态哈希和无延迟参考结果。特效与音效要识别已播事件，避免回滚时重复触发。 [GGPO · Rollback SDK](https://github.com/pond3r/ggpo)
