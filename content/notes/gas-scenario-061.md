---
title: "换了播放节点后，只有施法者能看见攻击蒙太奇"
subtitle: "动画实例本机能播放，与 ASC 跟踪本次能力的动画是两件事。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::Activate Animation Montages are not replicating to clients"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::Activate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L109"}, {"label": "README.md · Animation Montages are not replicating to clients", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L155"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-060", "gas-scenario-062", "gas-11"]
interviewScenario: "把自定义攻击能力的蒙太奇改用普通动画播放，拥有者仍然正常，第三人称观察者却没看到。应该沿哪条路径比对？"
---

## 知识点

动画实例本机能播放，与 ASC 跟踪本次能力的动画是两件事。观察者还要有指向正确 Avatar 的动画实例。

## 参考回答

对照项目任务 Activate，它从 ActorInfo 获取 AnimInstance，再调用 ASC 的 PlayMontage，传入能力和激活信息。README 的故障排查也区分普通播放节点与 GAS 任务。先在服务端确认当前能力和蒙太奇，再到独立观察端核对 Avatar、蒙太奇资源和当前播放状态，最后才查具体动画蓝图的插槽混合。

## 追问

如何用一次所有人都看不到动画的反例，把问题缩小到播放之前？
