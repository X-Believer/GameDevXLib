---
title: "角色挨打只写一次参数，材质怎么自己把闪白消退？"
subtitle: "让角色报告最近受击时刻，由表现层推算闪光进度，再检查重复命中的视觉效果。"
kind: "课程对读"
group: "ActionRoguelike · 材质反馈"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "TimeToHit 动态材质 材质时间 受击闪白 视觉反馈"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"玩家收到负生命变化时写入时刻","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueCharacter.cpp#L132-L145"},{"label":"训练假人更新同名材质参数","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueTargetDummy.cpp#L30-L36"},{"label":"AI 角色发送材质时间","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L43-L60"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

做一个受击闪白，不一定要让每个角色在 Tick 中逐帧改亮度。个人实现让玩家角色、训练假人和敌人都给材质提供最近一次受击的时间，材质据此可以求出距离受击已经过去多久。

## 一次事件如何维持短暂的视觉效果？

当生命变化量小于零，代码把世界时间写入命名标量。假人的调用直接使用 TimeToHit，角色使用事先约定的参数名。设计一个短闪时，材质端可用“当前时间减去上次受击时间”得到阶段，再按持续秒数计算淡出权重。这里的曲线是理解机制的示例；本篇对照的是 C++ 写入点和课程字幕，没有从二进制材质资产反推出具体节点曲线。[玩家收到负生命变化时写入时刻](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueCharacter.cpp#L132-L145) [训练假人更新同名材质参数](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueTargetDummy.cpp#L30-L36) [AI 角色发送材质时间](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L43-L60)

这个方法自然产生一种连击表现：第二次命中覆盖时间戳，闪白从头开始，而不会把两次强度相加。若期望猛烈连击比单次受击更亮，需要另外传递强度或累计值。对照面板时还要确认材质时间和代码传入的世界时间使用一致的时间基准。

## 三种输入分清颜色为何不变

分别施加一次伤害、一次治疗和两次短间隔的伤害，记录写入次数与参数值。治疗应不触发该分支；两次受击应写入两个不同时刻。如果数据写对而仅某种敌人的材质不亮，先核实该网格对应的材质参数名，再查颜色混合与衰减。

## 对读位置

课程字幕定位到Lecture 8 第 03 节 05:40 的受击时间参数、Lecture 13 第 05 节 03:16 的参数名核对。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
