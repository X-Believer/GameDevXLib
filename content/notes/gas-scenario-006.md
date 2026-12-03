---
title: "蓝图迁到 C++ 后，任务对象有效却没开始播放"
subtitle: "AbilityTask 工厂通常构造对象并保存参数。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L93"}, {"label": "GDGA_FireGun.cpp · Task->ReadyForActivation()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L48"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-005", "gas-scenario-007", "gas-1"]
interviewScenario: "把蓝图里的蒙太奇任务迁到 C++，工厂函数返回非空对象，输出委托也已绑定，但任务的 Activate 断点始终不进。如何区别“创建成功”和“启动成功”？"
---

## 知识点

AbilityTask 工厂通常构造对象并保存参数。蓝图的异步节点会完成后续激活步骤，直接调用 C++ 工厂时调用者需要完成这一步。

## 参考回答

查看 PlayMontageAndWaitForEvent，工厂借助 NewAbilityTask 创建对象、保存 Montage 等参数后直接返回。样例 C++ 调用处接好输出委托后显式调用 ReadyForActivation()。分别在工厂、ReadyForActivation 和任务 Activate 内记顺序。若前两步都已执行却播不出，再检查 AnimInstance、Montage 和 PlayMontage 返回值，可以把入口问题与资源问题分开。

## 追问

为何应当先绑定输出委托，再启动一个可能立即完成的任务？
