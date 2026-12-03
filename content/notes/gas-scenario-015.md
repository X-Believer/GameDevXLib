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
interviewScenario: "能力正等待动画的制作事件，另一个系统给同一 ASC 发来 UI 事件。调试器显示任务的 EventReceived 也执行了。事件确实到达，是否足以认定制作已经成功？"
---

## 知识点

事件监听的范围取决于订阅的标签容器。收到一个匹配事件、收到业务所需的特定标签，以及完成整段动画，是不同条件。

## 参考回答

样例的 C++ 调用以空 FGameplayTagContainer 创建蒙太奇事件任务，任务声明说明空容器会接收所有事件。OnGameplayEvent 复制载荷并把这次实际的 EventTag 写入副本再广播。原能力的下游处理还会比较具体标签。让两个不同标签携带相同载荷发送到同一 ASC，检查输出的 EventTag 与业务计数；制作能力可收窄订阅或在出口验证精确标签。

## 追问

如果两个事件共享父标签但代表“开始制作”和“取消制作”，业务分支该匹配父级还是完整标签？
