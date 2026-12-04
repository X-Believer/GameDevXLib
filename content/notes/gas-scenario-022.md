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
interviewScenario: "开门技能等待短蒙太奇最前面一个通知。重构把 PlayMontage 放到订阅 Gameplay Event 之前，此后只有最早的事件偶尔丢失。怎样验证是订阅顺序还是动画资源的问题？"
---

## 知识点

开始播放可能引发其他游戏逻辑，异步任务需要先建立事件接收的边界。过程中能力也可能结束，播放返回后的代码要再确认任务是否还能广播。

## 参考回答

比较原版 Activate，在请求 PlayMontage 之前注册 EventTags 回调。播放成功后，原代码再次查 ShouldBroadcastAbilityTaskDelegates，防止能力已经退出时继续登记其余委托。把订阅、播放、OnGameplayEvent 和 OnDestroy 都打上顺序号。事件若抢在订阅前发生，恢复原版顺序，同时保留返回后的判断。

用同一动作资源对照早通知和晚通知，再重复让首个事件立即结束能力。第一轮验证能收到早通知，后一轮看退出后的委托与清理。

## 追问

如果播放返回前通知就结束了能力，为什么还不能无条件绑后续的取消委托？
