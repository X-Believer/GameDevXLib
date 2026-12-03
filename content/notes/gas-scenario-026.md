---
title: "两把同型号武器，为什么扣了另一把的弹？"
subtitle: "武器类型可以共享能力类，物品实例却有各自可携带、可交接的状态。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::GetGunComponent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::GetGunComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L150"}, {"label": "GDCharacterBase.cpp · FGameplayAbilitySpec(StartupAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L285"}, {"label": "README.md · concepts-as-design-itemattributes-plainfloats", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L37"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-027", "gas-9"]
interviewScenario: "扩展需求：同一角色携带弹匣分别为 7 和 2 的两把武器。对第二把开火后，怎样保证结果为 7 和 1？"
---

## 知识点

武器类型可以共享能力类，物品实例却有各自可携带、可交接的状态。能力实例化策略本身没有指明哪一把是费用来源。

## 参考回答

本地角色通过 GetGunComponent 拿到一个枪械网格，启动能力的 Spec 源对象是角色自身，代码没有两个独立弹匣。按 README 的装备方案，把弹匣存在物品实例，授予技能时把该物品设为 SourceObject。提交时检查并扣减同一个来源，避免在异步回调里重新查“当前装备”。用开火后立即换枪的用例记录两个实例标识和前后弹数。

## 追问

把只剩 1 发的武器转交队友，哪些数据应当跟随物品？
