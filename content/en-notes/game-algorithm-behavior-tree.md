---
title: "Behavior-tree selection and aborts"
subtitle: "A guard patrols, investigates sounds, or chases. Seeing the player must interrupt a running patrol."
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["行为树的选择与中止","Behavior-tree selection and aborts","AI 与决策","behavior-tree","game development","算法回顾"]
sources: [{"label":"Epic Games · Behavior Trees","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---overview"}]
---

## Where it fits

A guard patrols, investigates sounds, or chases. Seeing the player must interrupt a running patrol.

## How it works

Use selectors for priority and sequences for ordered work. Tasks report success, failure, or running. UE decorators can observe blackboard changes and abort branches.

```text
on relevant_blackboard_change:
  branch = first_eligible_priority_branch()
  if branch differs from running_branch:
    cancel_and_wait_for_release(running_branch)
    start(branch)
```

## A test to run

Reveal a target mid-patrol and log when the old movement request releases control. Verify stale callbacks can no longer affect the new task. [Epic Games · Behavior Trees](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---overview)
