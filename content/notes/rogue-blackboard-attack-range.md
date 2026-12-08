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

想象这样一个场景：Rogue 里的敌人正对着一名玩家准备发动攻击，此时将玩家移到一堵墙后，服务（Service）节点依然持有目标引用，只是本轮失去了视野；但如果直接把玩家移出当前场景，服务连用于测量的目标对象都找不到了。在排查这类状态不同步问题时，应该分别记录这两种情况下的 `TargetActor` 与攻击范围布尔键状态，同时独立追踪攻击任务本身是否实际执行。因为当目标失效导致攻击任务提前退出时，黑板上往往还保留着上一轮留下的攻击范围判定结果。

<span id="已知目标和失去目标走了不同分支" aria-hidden="true"></span>

## 有目标与无目标分属两条执行分支

服务的每次更新都会先读取 `TargetActor`，只有顺利获取到对应的控制器与 Pawn，程序才会进入距离和视线的比较阶段。在满足距离不超过 2000 个单位（恰好等于 2000 也在有效范围内）且 `LineOfSightTo` 返回成功这两个条件时，服务才会向黑板写入 `true`；只要其中任意一项未通过，就会写入 `false`。由于最终的布尔值同时捆绑了距离与视野两层判断，在调整距离阈值时，最好把视线检测的结果也一并记录下来，避免误判失败原因。[服务读取目标与写布尔键](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32)

然而，一旦 `TargetActor` 为空，整个计算代码块就会被直接跳过，本次调用不会主动覆盖黑板里原有的布尔键。这个残留的旧值后续是否会干扰行为树决策，取决于树上装饰器（Decorator）的配置以及其他写入方的逻辑。如果希望该服务能够完整、准确地反映“当前是否可攻击”，可以考虑在缺少目标或无法获取有效 Pawn 时显式清理该键值。此外，项目中的视野感知与受伤回调等其他路径也可能改写目标对象，排查时需要将所有写入方的约定放在一起核对。[服务读取目标与写布尔键](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueBTService_CheckAttackRange.cpp#L9-L32) [AI 的目标数据来源](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L99)

<span id="重演一次从真到空的过渡" aria-hidden="true"></span>

## 重现从有效到空值的状态过渡

要验证这一残留现象，不能只测试开局就没有目标的情况——默认空状态下很难看出旧真值未被清理的差异。更可靠的做法是构建一组对照实验：先让目标出现在无遮挡且距离小于等于 2000 的位置，确认黑板上的布尔键变为 `true`；随后让目标彻底失效并移出场景，观察服务在下一次更新时的状态变化。将这一结果与“把存活目标移到墙后”作对比，就能清晰看到区别：后者因为目标依然存在，会明确向黑板写入 `false`，而前者则保留了先前的 `true`。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间定位与源码参考

相关逻辑在课程中的具体定位如下：Lecture 10 第 03 节的 15:33 处讲解了攻击范围判定，22:36 处讲解了视线条件；Lecture 13 第 04 节的 04:14 处则涉及目标有效性的检查。对应的源码实现可对照 Shuyang Xing 的个人学习提交 `be43c84`。
