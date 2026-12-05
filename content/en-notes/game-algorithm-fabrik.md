---
title: "FABRIK inverse kinematics"
subtitle: "A character's off-hand should follow a weapon grip as the blend changes shoulder and wrist positions."
kind: "游戏算法"
group: "角色动画"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["FABRIK 逆向运动学","FABRIK inverse kinematics","角色动画","fabrik","game development","算法回顾"]
sources: [{"label":"Epic Games · FABRIK AnimBP","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/fabrik-animation-blueprint-in-unreal-engine"}]
---

## Where it fits

A character's off-hand should follow a weapon grip as the blend changes shoulder and wrist positions.

## How it works

Move joints backward from the target, then forward from the anchored root, preserving link lengths. An unreachable goal extends the chain toward it.

```text
if beyond_chain_length(root, goal): return extend_toward(goal)
repeat until tip_is_close or reached_limit:
  chain.tip = goal
  forward_to_root_preserving_segment_lengths(chain)
  chain.root = anchor
  backward_to_tip_preserving_segment_lengths(chain)
```

## A test to run

Move the grip beyond reach and inspect tip error, iterations, and elbow flips. Add constraints when a preferred elbow direction matters. [Epic Games · FABRIK AnimBP](https://dev.epicgames.com/documentation/en-us/unreal-engine/fabrik-animation-blueprint-in-unreal-engine)
