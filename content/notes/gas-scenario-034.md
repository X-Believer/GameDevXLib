---
title: "换了开火蒙太奇，动画还在，投射物去哪了？"
subtitle: "蒙太奇播放、Gameplay Event 派发、技能消费标签是三个可分别观察的步骤。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::Activate UGDGA_FireGun::EventReceived"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::Activate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L109"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::EventReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L46"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-033", "gas-scenario-035", "gas-9"]
interviewScenario: "只替换射击动画资源后，角色会举枪，也能正常收枪，服务端的生成计数却始终为零。你会怎样缩小范围？"
---

## 知识点

蒙太奇播放、Gameplay Event 派发、技能消费标签是三个可分别观察的步骤。

## 参考回答

从 ActivateAbility 追到任务的 Activate。调用方先绑定 EventReceived 再调用 ReadyForActivation，任务先注册 ASC 的事件委托，再播放蒙太奇。播放成功只能说明第二段调用返回成功。对照旧资源和新资源，在服务端同时记录通知所在帧、实际派发标签、技能是否仍活跃。只有 Event.Montage.SpawnProjectile 才能进入生成分支。如果 EndAbility 通知提前，任务可能先解绑，即使随后经过了发射帧也收不到。

## 追问

若播放速率从 1 倍改到 2 倍，你会如何验证通知顺序和每次激活的生成次数？
