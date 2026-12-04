---
title: "高丢包下偶尔没有命中特效，伤害却到账"
subtitle: "一次性静态 Cue、可靠的受击方向 RPC 和属性状态属于不同消息与职责，不能拿任意一种的出现次数代替另外两种。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::PostGameplayEffectExecute GameplayCueNotify_Static"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · GameplayCue.Hero.FireGun.Impact", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L37"}, {"label": "GDCharacterBase.h · UFUNCTION(NetMulticast, Reliable, WithValidation)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/GDCharacterBase.h#L51"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PostGameplayEffectExecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L45"}, {"label": "README.md · GameplayCueNotify_Static", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2313"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-059", "gas-scenario-061", "gas-11"]
interviewScenario: "压力测试中某些观察者没看见一次命中火花，受击者血量正常下降。怎样证明是表现缺失，并避免把它修成双倍伤害？"
---

## 知识点

一次性静态 Cue、可靠的受击方向 RPC 和属性状态属于不同消息与职责，不能拿任意一种的出现次数代替另外两种。

## 参考回答

先给同一次命中一个能在日志里对上的标识。服务器记录目标 Health 的变化，再和受击动作及每个观察端的火花比对。README 把开火命中列为 Static Cue，并说明 Cue 多播存在不可靠路径。属性集写 Health，角色的 `PlayHitReact` 则另有可靠多播声明。

+把同一套射击分别放在无丢包和有丢包条件下重放。如果只有某些观察者漏了火花，修复落在视觉层。把服务端伤害次数一并留在验收里，可以及时发现修复时意外又走了一遍结算。

## 追问

如果改为本地预测火花，如何避免权威反馈回来时重复播放？
