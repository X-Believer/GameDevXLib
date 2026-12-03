---
title: "换弹到一半切枪，六颗备用弹应该去哪？"
subtitle: "弹匣属于物品实例，共享储备属于角色。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · concepts-as-design-itemattributes-plainfloats", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L37"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L20"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-028", "gas-scenario-030", "gas-9"]
interviewScenario: "设计一项扩展：弹匣为 4/10，共享储备为 6，换弹动画中途切枪。请说明提交时刻和守恒条件。"
---

## 知识点

弹匣属于物品实例，共享储备属于角色。动画播完、用户取消和费用提交并非同一事件。

## 参考回答

本地只有开火蒙太奇任务，可借它区分正常结束与中断；换弹系统本身并未提供。先约定在上弹通知到达时才提交。服务端记住源物品，复核当前弹匣空间和储备，再按 min(空位, 储备) 在同次结算扣储备、加弹匣。通知前取消应维持 4 和 6；成功一次应为 10 和 0。重复通知或切枪后收到旧通知都不能转移第二次。

## 追问

若设计要求开头就预留备用弹，取消时怎样明确预留的归属？
