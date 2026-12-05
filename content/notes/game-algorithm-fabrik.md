---
title: "FABRIK 逆向运动学"
subtitle: "角色的左手需要黏在武器握把上，动画只给出肩部和原始手臂姿态，握把的位置每帧都可能移动。"
kind: "游戏算法"
group: "角色动画"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["FABRIK 逆向运动学","FABRIK inverse kinematics","角色动画","fabrik","game development","算法回顾"]
sources: [{"label":"Epic Games · FABRIK AnimBP","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/fabrik-animation-blueprint-in-unreal-engine"}]
---

## 开发场景

角色的左手需要黏在武器握把上，动画只给出肩部和原始手臂姿态，握把的位置每帧都可能移动。

## 算法原理

先从目标往根部调整关节，再把根放回原位向末端调整，每一步保持骨段长度。若目标超出整条链的长度，把链拉向目标。

```text
if beyond_chain_length(root, goal): return extend_toward(goal)
repeat until tip_is_close or reached_limit:
  chain.tip = goal
  forward_to_root_preserving_segment_lengths(chain)
  chain.root = anchor
  backward_to_tip_preserving_segment_lengths(chain)
```

## 怎么复验

让握把从胸前移到完全够不着的位置，观察末端误差、迭代次数及关节翻折。手肘朝向和角限制要额外约束。 [Epic Games · FABRIK AnimBP](https://dev.epicgames.com/documentation/en-us/unreal-engine/fabrik-animation-blueprint-in-unreal-engine)
