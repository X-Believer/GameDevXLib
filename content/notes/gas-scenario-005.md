---
title: "快捷栏显示三级，授予的能力却始终一级"
subtitle: "角色等级、技能用于查级的逻辑槽位、触发技能的输入 ID 和最终 Spec.Level 是不同数据。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::GetAbilityLevel AGDCharacterBase::AddCharacterAbilities AbilityInputID"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::GetAbilityLevel", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L42"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "GDGameplayAbility.h · AbilityInputID", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDGameplayAbility.h#L23"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-004", "gas-scenario-006", "gas-1"]
interviewScenario: "角色练到 3 级，快捷栏也显示升级成功。服务器重新发放这个技能，查看新建 FGameplayAbilitySpec 时，Level 仍是 1。应该沿哪条数据链找出这个 1？"
---

## 知识点

角色等级、技能等级、技能标识和输入绑定在这里是不同数据。运行时每个已授予能力读自己的 Spec.Level。快捷栏显示了某个等级，只能说明它绑定的数据已更新。

## 参考回答

从 AddCharacterAbilities 中创建 Spec 的参数出发。它在能力默认对象读 AbilityID，传给 GetAbilityLevel 作查级。AbilityInputID 是传给 Spec 的另一项参数，用于输入。样例的基类 GetAbilityLevel 直接返回 1，所以这条路径反复发放也只会创建一级记录。产品要支持独立技能等级时，在查级函数里读取服务器持有的技能进度，并规定现有 Spec 何时更新。

对照记录界面显示值、输入 ID、查级所用 ID、查级返回值和新 Spec 的 Level。再给技能换键保持进度不变，避免查级误用映射到键位上的枚举。

## 追问

一个没有按键的被动能力如果也要升级，哪一种 ID 更适合识别它？
