---
title: "行为树的选择与中止"
subtitle: "守卫有巡逻、调查声音和追击三类行为。发现玩家时，追击必须能打断仍在执行的巡逻。"
kind: "游戏算法"
group: "AI 与决策"
status: "原理与复验"
categories: ["algorithms"]
keywords: ["行为树的选择与中止","Behavior-tree selection and aborts","AI 与决策","behavior-tree","game development","算法回顾"]
sources: [{"label":"Epic Games · Behavior Trees","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---overview"}]
---

## 开发场景

守卫有巡逻、调查声音和追击三类行为。发现玩家时，追击必须能打断仍在执行的巡逻。

## 算法原理

选择节点按条件和优先级挑分支，顺序节点推进子任务。任务要明确成功、失败与执行中。在 UE 中可通过黑板观察与装饰器中止实现响应。

```text
on relevant_blackboard_change:
  branch = first_eligible_priority_branch()
  if branch differs from running_branch:
    cancel_and_wait_for_release(running_branch)
    start(branch)
```

## 怎么复验

巡逻未走完时切换能见目标，记录旧任务何时归还移动控制权。恢复巡逻前检查旧回调是否还会触发。 [Epic Games · Behavior Trees](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---overview)
