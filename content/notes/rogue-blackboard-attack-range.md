---
title: "目标已经消失，行为树里的“可攻击”为什么还可能为真？"
subtitle: "从距离与视线的组合条件，追到黑板值没有重新写入的分支。"
kind: "课程对读"
group: "ActionRoguelike · 行为树"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Blackboard Behavior Tree Service 视线 范围 黑板键 失效"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"服务读取目标与写布尔键","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32"},{"label":"AI 的目标数据来源","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L99"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

Rogue 的敌人原本能够攻击一名玩家。把玩家移到墙后，服务还能拿到目标，只是这一轮看不到他。再把玩家移出场景，服务连测量对象都找不到了。调试时记下两次的 `TargetActor` 和攻击范围布尔值，还要分开记录攻击任务有没有实际执行。若任务因为目标无效而退出，黑板上仍可能留着上次的范围判断。

## 已知目标和失去目标走了不同分支

服务每次更新先读 TargetActor，拿到控制器和 Pawn 后才比较距离与视线。距离不超过 2000，并且 LineOfSightTo 成功时写 true；两项中只要一项失败就写 false。距离恰好等于 2000 也在范围内。这个布尔值合并两个理由，调距离阈值时最好同时记录视线结果。[服务读取目标与写布尔键](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32)

如果 TargetActor 为空，整个计算块都会跳过。该次调用不会主动覆盖旧的布尔键；旧值是否会继续影响决策，取决于树的装饰器和其他写入者。要让服务本身完整描述“当前可否攻击”，可以在缺目标或无有效 Pawn 时显式清键。项目内视野与受伤等其他路径还会改写目标对象，应核实所有写入者的约定。[服务读取目标与写布尔键](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32) [AI 的目标数据来源](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L99)

## 重演一次从真到空的过渡

让目标先在无遮挡、阈值内的位置出现，确认黑板得到 true，再令目标失效，观察下一次服务更新。与把活目标移到墙后作对照：后者会明确写 false。只测试开局就没有目标，通常看不出旧真值残留的区别。

## 对读位置

课程字幕定位到Lecture 10 第 03 节 15:33 的攻击范围与 22:36 的视线条件，另对照 Lecture 13 第 04 节 04:14 的目标检查。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
