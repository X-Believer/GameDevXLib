---
title: "主机能发射，专用服务器上为什么只有开火动作？"
subtitle: "本地播放的动作可以提供即时反馈。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ROLE_Authority UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent bReplicates true"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · GetOwningActorFromActorInfo()->GetLocalRole() == ROLE_Authority", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L73"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L82"}, {"label": "GDProjectile.cpp · bReplicates = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp#L13"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-034", "gas-scenario-036", "gas-9"]
interviewScenario: "监听服务器的主机可正常开火。进入专用服务器时，远端玩家看得到动作，却找不到服务器上的投射物。怎样区分权限和通知的问题？"
---

## 知识点

本地播放的动作可以提供即时反馈。生成可参与结算的投射物则依赖权威端收到对应事件。

## 参考回答

给同一次激活加上可关联的日志，在拥有者客户端和服务器依次记录激活、收到的事件、Owner 的 LocalRole 和生成后的 Actor。EventReceived 同时要求 Owner 有 Authority、标签精确匹配。客户端有通知而服务器没有时，先检查服务端是否播放相同蒙太奇、网格动画更新与通知配置；服务器已经进分支时，再检查 Avatar、生成结果和该对象是否复制到观察端。两人连专服比只试主机更能区分这些路径。

## 追问

如果服务器已经生成，只有射手以外的玩家看不到，你会把下一处断点从技能移到哪里？
