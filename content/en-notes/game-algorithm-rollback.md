---
title: "Rollback and input replay"
subtitle: "A fighting game predicts an opponent's missing input so players can act without waiting for a remote frame."
kind: "游戏算法"
group: "模拟与网络"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["回滚与输入重演","Rollback and input replay","模拟与网络","rollback","game development","算法回顾"]
sources: [{"label":"GGPO · Rollback SDK","url":"https://github.com/pond3r/ggpo"}]
---

## Where it fits

A fighting game predicts an opponent's missing input so players can act without waiting for a remote frame.

## How it works

Keep recent state and input history. On a mismatch, restore the earliest affected state, substitute confirmed inputs, and replay ticks to the present.

```text
if confirmed_input differs from recorded_prediction:
  first = earliest_mismatching_frame()
  restore(state_before[first])
  for frame in range(first, current_frame):
    state_before[frame] = snapshot()
    simulate(inputs_for(frame))
  reconcile_presentation_events()
```

## A test to run

Delay the input at frame 40 and compare corrected state hashes to a clean reference. Deduplicate presentation events during replay. [GGPO · Rollback SDK](https://github.com/pond3r/ggpo)
