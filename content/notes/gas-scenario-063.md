---
title: "取消带根运动的技能后，下一段动画的位移倍率偶尔不对"
subtitle: "倍率作用在角色上，生命周期可能长于任务。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L20"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L209"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-062", "gas-scenario-064", "gas-11"]
interviewScenario: "美术为一段冲刺设置非 1 的根运动平移倍率。完整播完没事，在中途取消后偶尔影响下一段。怎么验证是否遗漏了复位？"
---

## 知识点

倍率作用在角色上，生命周期可能长于任务。正常淡出、被其他动画打断、显式取消经过不同回调。

## 参考回答

任务成功播放后，在权威端或本地预测的自主代理设置倍率。匹配的蒙太奇淡出时才恢复 1。StopPlayingMontage 会解绑该实例的淡出和结束委托再停止。因此取消路径值得实测，不能预设一定会走正常复位。在相同角色上记录播放、取消和新动画开始时的倍率。若确认遗漏，建议在有所有权保护的清理处复位，避免旧任务改写新技能的倍率。

## 追问

怎样安排两段动画连续切换，证明清理不会误伤后继任务？
