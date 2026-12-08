---
title: "敌人刚发现玩家，为什么又突然转向另一位玩家？"
subtitle: "对照视觉回调与受伤回调，解释谁有权改写 AI 当前目标。"
kind: "课程对读"
group: "ActionRoguelike · AI 感知"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "PawnSensing 目标切换 感知 受伤事件 黑板 仇恨"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"订阅感知和属性变化","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L32-L48"},{"label":"黑板访问与发现提示","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

假设玩家 A 正在 AI 视线内，玩家 B 从侧面造成一次伤害。此刻敌人应该追谁？这是一个具体的战斗设计决定，需要先弄清个人项目目前的实际行为，再谈距离、威胁或协同战斗带来的额外规则。

<span id="两个事件写入同一个键" aria-hidden="true"></span>

## 同一目标键的两条写入路径与反馈边界

组件初始化后，角色分别订阅看到 Pawn 和生命变化。视觉路径只在看见的 Pawn 与现有目标不同时写黑板，并多播发现提示；连续看到已锁定的同一人也不会反复触发发现提示。[订阅感知和属性变化](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L32-L48) 受伤路径要求生命变化为负、来源非空且不是自己，再把伤害发起者写入同一个 TargetActor，而回血不会换目标。[黑板访问与发现提示](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119)

这里没有出现“旧目标优先维持几秒”或“伤害累计最高者优先”的排序，不同来源的有效写入都可能覆盖之前的对象。由于发现图标只从视觉路径发出，一次换目标没有图标也可能完全符合当前实现，排查时应把视觉反馈与黑板内容分别检查。[黑板访问与发现提示](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L79-L119)

<span id="记录一次双人诱导" aria-hidden="true"></span>

## 双人诱导序列与源码定位

在假设的双人诱导场景中，可以让 AI 先发现 A，再由 B 造成伤害，最后让视觉事件再次报告 A，并为两种回调分别记录时间、来源和写入前后的目标。若设计需要更稳定的追击，用这份序列讨论最短锁定时间、视线丢失期限或伤害优先级，比直接调大视野距离更有针对性。



## 对读位置

对照资料时，课程字幕定位到 Lecture 11 第 03 节 09:34 的目标记录与 Lecture 13 第 02 节 02:21 的受伤反应，源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
