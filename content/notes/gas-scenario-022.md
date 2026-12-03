---
title: "改了任务的订阅顺序，动画第一帧的事件丢了"
subtitle: "开始播放是一次可能进入其他游戏代码的调用。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::Activate AddGameplayEventTagContainerDelegate UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::Activate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L109"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · AddGameplayEventTagContainerDelegate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L125"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L82"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-021", "gas-scenario-023", "gas-1"]
interviewScenario: "一个能力用项目的 Montage 加事件任务开门，通知放在动画开头。重构后先 PlayMontage，再注册 Gameplay Event 回调；只有最早的通知偶尔收不到。你如何检验这一改动？"
---

## 知识点

开始播放是一次可能进入其他游戏代码的调用。事件监听能否覆盖播放入口，以及启动期间能力是否仍然存在，是两个独立的生命周期问题。

## 参考回答

原任务 Activate 在 PlayMontage 前就向 ASC 登记 EventTags 的回调。播放成功返回后，它又检查 ShouldBroadcastAbilityTaskDelegates；注释说明播放可能已导致能力结束。给登记、播放、OnGameplayEvent、OnDestroy 打顺序号，对比靠近起点和稍后触发的通知。若失败只发生在订阅之前，恢复先注册的顺序，并保留播放返回后的有效性检查。

## 追问

如果播放返回前通知就结束了能力，为什么还不能无条件绑后续的取消委托？
