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
interviewScenario: "一个蓝图把“合成完成”同时接到了任务的 OnBlendOut 和 OnCompleted。正常播放收到两份奖励，被另一段动画顶掉时又收不到预期结果。两个出口各说明什么？"
---

## 知识点

开始淡出可以作为表现衔接点，整段播放自然结束才是另一种结局。被打断或被明确取消也分别有回调。业务上发放一次结果应选定一个确认时点。

## 参考回答

OnMontageBlendingOut 根据 bInterrupted 广播 OnInterrupted 或 OnBlendOut；OnMontageEnded 只有在未打断时广播 OnCompleted，然后 EndTask。一次正常播放可以先经过淡出，再经过完成。建议用自然结束、中途被另一 Montage 替换、主动取消三组记录四个委托，并让奖励在指定的权威完成条件只提交一次。

## 追问

如果奖励应在动画中的某个制作帧生效，为什么精确 Gameplay Event 可能比淡出更合适？
