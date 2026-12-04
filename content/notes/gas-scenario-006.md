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
interviewScenario: "把蓝图里的蒙太奇任务搬到 C++。工厂返回了对象，完成和取消委托也已经绑定。蒙太奇始终不播，断点显示任务的 Activate 没进。应先检查资源还是先检查任务生命周期？"
---

## 知识点

AbilityTask 承担能力执行中的异步工作。创建对象时只是填好参数。蓝图的异步节点会额外完成任务激活，直接写 C++ 时则可以清楚地看到两个生命周期阶段。

## 参考回答

沿示例的 PlayMontageAndWaitForEvent 查看，新对象记住 Montage、事件过滤等参数后就从工厂返回。样例 C++ 在输出委托就绪后调用 ReadyForActivation()，任务随后才有机会进入 Activate，尝试播放蒙太奇。工厂断点已经命中而 Activate 没命中时，优先检查是否遗漏这次启动调用。

在工厂、ReadyForActivation、任务 Activate 和 PlayMontage 返回处分别记录对象标识与顺序。Activate 仍没进时继续检查任务有没有成功调度。到了播放分支再看 AnimInstance、蒙太奇与返回值。用可立即失败的资源做一轮，确认回调早于激活准备就绪。

## 追问

为何应当先绑定输出委托，再启动一个可能立即完成的任务？
