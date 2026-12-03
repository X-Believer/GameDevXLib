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

README 将 FireGun 命中列为 Static Cue，也说明 Cue 多播存在不可靠路径。项目属性集写 Health，PlayHitReact 则在角色头文件声明为可靠多播。建议给同一次效果标识记录服务器生命变化、受击反应和各客户端火花，分别在无丢包与丢包条件回放。若只有火花缺失，按视觉需求优化呈现，保持结算只在原来的权威路径发生。

## 追问

如果改为本地预测火花，如何避免权威反馈回来时重复播放？
