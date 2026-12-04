---
title: "旧交互取消时，怎样避免停掉新交互的动画？"
subtitle: "某段 Montage 资源的身份和当前驱动它的能力身份都重要。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage UGDAT_PlayMontageAndWaitForEvent::OnDestroy"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L209"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnDestroy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L185"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-023", "gas-scenario-025", "gas-1"]
interviewScenario: "角色先做采集 A，再开启开门 B，两种能力恰好使用同一 Montage。A 的任务晚一步取消，角色此时在播 B。旧任务需要确认什么，才能安全停下它拥有的那次播放？"
---

## 知识点

一份 Montage 资源可以多次被播放。对停止动作而言，应区分资源、发起能力和当前播放的所有权。任务自身还持有需要清理的事件订阅。

## 参考回答

StopPlayingMontage 同时检查 ASC 当前的 GetAnimatingAbility() 和 GetCurrentMontage()。两项都仍与旧任务匹配，才解除当前实例的淡出和结束回调并调用 CurrentMontageStop。OnDestroy 则清理旧任务登记的能力和标签委托。当 A 与 B 的资源相同而能力不同，这组判断能保护 B。

用不同能力绑定同一资源，日志记录当前能力、资源、停播返回值和 B 是否继续播放。若允许同一能力实例重入并播放同一个 Montage，还需单独识别播放代次，两项指针无法分开这样的请求。

## 追问

如果支持这种同实例重入，你会再记录什么播放代次或实例标识？
