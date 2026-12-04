---
title: "完整播一次动画却发了两份完成奖励"
subtitle: "开始淡出可以作为表现衔接点，整段播放自然结束才是另一种结局。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut UGDAT_PlayMontageAndWaitForEvent::OnMontageEnded UGDAT_PlayMontageAndWaitForEvent::OnAbilityCancelled"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L20"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageEnded", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L69"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnAbilityCancelled", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L55"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-022", "gas-scenario-024", "gas-1"]
interviewScenario: "配方动画正常播完时给了两份奖励。蓝图把同一个发放节点接到 OnBlendOut 与 OnCompleted。换成另一段蒙太奇打断它时，输出组合又不同。哪一个回调适合业务决定提交奖励？"
---

## 知识点

淡出开始表示当前动画在退出，正常结束表示该蒙太奇走完了。取消和中断也是不同结局。界面可以使用多个表现提示，发放要定义一个有唯一含义的时点。

## 参考回答

跟踪 OnMontageBlendingOut，它按 bInterrupted 走 OnInterrupted 或 OnBlendOut。OnMontageEnded 只有未打断时才广播 OnCompleted，随后 EndTask。自然结束时先淡出后完成，两个分支连在同一个发放节点就发两次。权威一侧可以用一次完成条件加上按本次制作标识的去重。

分开录自然结束、被覆盖和主动取消。记录四个输出与已发放的制作 ID。如果设计定义奖励在落锤帧产生，用精确制作事件表达这个时点，并单独约定此前取消与事后取消的结果。

## 追问

如果奖励应在动画中的某个制作帧生效，为什么精确 Gameplay Event 可能比淡出更合适？
