---
title: "技能结束了，收枪动画为什么还在播？"
subtitle: "技能实例、AbilityTask、蒙太奇实例各有生命周期。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnDestroy UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · Event.Montage.EndAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L65"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnDestroy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L185"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L209"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-039", "gas-scenario-041", "gas-9"]
interviewScenario: "提前结束通知已经触发，玩家可以开始下一次操作，上一段动画却还在收尾。如何区分设计行为和委托泄漏？"
---

## 知识点

技能实例、AbilityTask、蒙太奇实例各有生命周期。允许动画继续不代表任务仍能消费 Gameplay Event。

## 参考回答

FireGun 将 bStopWhenAbilityEnds 传为 false，专门处理 Event.Montage.EndAbility 后返回。任务 OnDestroy 会移除 ASC 事件委托，此配置下技能自然结束不会在该清理分支停动画。取消走单独的 OnAbilityCancelled，StopPlayingMontage 会核对当前动画技能和具体蒙太奇。给连续两次激活编号，分别记录首个任务销毁后的事件次数和正在播放的动画，检查新一轮只生成一次。

## 追问

如果设计要求硬控立即打断、正常结束保留后摇，需要覆盖哪两条独立路径？
