---
title: "一次无关的交互事件也点亮了技能节点的输出引脚"
subtitle: "事件监听的范围取决于订阅的标签容器。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent UGDGA_FireGun::EventReceived"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L82"}, {"label": "GDGA_FireGun.cpp · MontageToPlay, FGameplayTagContainer()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L41"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::EventReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L46"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-014", "gas-scenario-016", "gas-1"]
interviewScenario: "制作技能在播放动画，等待锤子落下的 Gameplay Event。此时 UI 系统向同一个 ASC 发了另一种事件，EventReceived 输出也被执行。收到事件后，还应验证什么才能发放产物？"
---

## 知识点

任务监听的范围由订阅的标签容器决定，回调会带回实际抵达的事件标签。制作完成是业务条件，要同时明确哪个通知可以提交结果。

## 参考回答

示例 C++ 创建蒙太奇事件任务时传空的 FGameplayTagContainer，该任务约定会接收所有事件。OnGameplayEvent 把实收 EventTag 写入复制的载荷后广播。下游应在发放前核对预期的制作标签，也可缩小任务的订阅范围。若业务需要区分共享父标签的两个动作，就比较具体标签。

向同一个 ASC 连发一个 UI 标签和一个制作标签，故意用相同载荷。核对任务收到的实际 EventTag 和制作结果计数，确保只有目标事件能发放。

## 追问

如果两个事件共享父标签但代表“开始制作”和“取消制作”，业务分支该匹配父级还是完整标签？
