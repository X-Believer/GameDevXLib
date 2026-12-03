---
title: "同一次命中，攻击者看见数字，队友只看见受击动作"
subtitle: "拥有者客户端 RPC 与目标角色多播有不同的接收者。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation if void AGDPlayerController::ShowDamageNumber_Implementation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · if (SourceActor != TargetActor)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L166"}, {"label": "GDPlayerController.h · void ShowDamageNumber(", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L27"}, {"label": "GDPlayerController.cpp · AGDPlayerController::ShowDamageNumber_Implementation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L64"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-067", "gas-scenario-069", "gas-11"]
interviewScenario: "三人测试中，只有攻击者看到伤害数字，其他观察者能看到敌人的受击反应。如何判定这种差异是否符合项目意图？"
---

## 知识点

拥有者客户端 RPC 与目标角色多播有不同的接收者。视觉组件挂在目标身上并不会自动改变 RPC 的接收者。

## 参考回答

属性集在 SourceActor 与 TargetActor 不同时查找来源的玩家控制器，然后请求 ShowDamageNumber。控制器头文件声明它是 Client RPC，实现里才创建组件并附到目标根节点。受击方向另由角色多播。建议比较玩家来源、AI 来源和自伤情形，分别记录控制器、EffectCauser 和目标 Actor。尤其要注意 SourceActor 可能被上下文替换成效果制造者，实际条件比较的是 Actor 身份。

## 追问

为何只给伤害文字组件打开复制，不能保证每个观察者都得到同样的数字？
