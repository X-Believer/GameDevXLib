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
interviewScenario: "角色先播放采集动作 A，再播放开门动作 B。旧任务稍晚收到取消。即使两项能力使用同一套动作资源，什么证据能让旧任务安全决定是否停播？"
---

## 知识点

某段 Montage 资源的身份和当前驱动它的能力身份都重要。资源相同不能说明这次播放仍归旧能力所有。结束任务时也要释放它在多播委托上的登记。

## 参考回答

StopPlayingMontage 同时比较 ASC 的 GetAnimatingAbility() 和 GetCurrentMontage()，都与旧任务匹配才解绑当前实例的淡出、结束回调并调用 CurrentMontageStop。OnDestroy 还移除能力取消委托和 ASC 事件容器委托。用两个不同能力配相同 Montage，日志记录两者指针和返回值；若所有权已切换，旧调用不应终止新播放。若同一能力实例还能多次并发播放同一资源，这两项检查本身不能区分两代播放。

## 追问

如果支持这种同实例重入，你会再记录什么播放代次或实例标识？
