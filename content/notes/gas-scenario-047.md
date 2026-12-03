---
title: "剩 3 血时吃到两发伤害，为什么飘字可写 12，击杀奖励却只发一次？"
subtitle: "一次命中的计算结果、目标实际损失的生命和由生转死的状态变化是三种不同的量。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation WasAlive"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · WasAlive = TargetCharacter->IsAlive()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L120"}, {"label": "GDAttributeSetBase.cpp · PC->ShowDamageNumber(LocalDamageDone, TargetCharacter)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L171"}, {"label": "GDAttributeSetBase.cpp · Source->ApplyGameplayEffectToSelf(GEBounty", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L198"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-046", "gas-scenario-048", "gas-9"]
interviewScenario: "两个玩家在同一帧先后打中同一目标，每次减伤后 12 点，目标只剩 3 血。假设双方控制器有效且属于敌方，如何解释反馈和奖励归属？"
---

## 知识点

一次命中的计算结果、目标实际损失的生命和由生转死的状态变化是三种不同的量。

## 参考回答

按服务器实际处理顺序展开第一发。扣前 WasAlive 为真，扣后 Health 被钳到零，显示值传的是 LocalDamageDone，因此可显示 12，实际只少 3。扣后死亡且攻击者和目标控制器不同，给该来源应用含 XP 与 Gold 的瞬时 GE。第二发开始时目标已死，跳过只为原先存活角色执行的反馈与奖励分支。记录处理顺序、前后血量和奖励接收 ASC；若产品需要助攻，另建贡献记录规则。

## 追问

如果 UI 改显示实际损失的生命值，如何保留护甲减免与过量伤害给战斗回放使用？
