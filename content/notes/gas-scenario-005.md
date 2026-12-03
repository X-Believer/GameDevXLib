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
interviewScenario: "升级界面把角色等级改为 3，随后重新授予一个技能。界面的槽位正确，调试器中这个 Spec 的 Level 却是 1。应优先检查哪个数据来源？"
---

## 知识点

角色等级、技能用于查级的逻辑槽位、触发技能的输入 ID 和最终 Spec.Level 是不同数据。修改其中一项未必会更新已授予的记录。

## 参考回答

AddCharacterAbilities 从能力默认对象取 AbilityID 传给 GetAbilityLevel，并把 AbilityInputID 转为整数传给 Spec 的输入参数。基类 GetAbilityLevel 的实现直接返回 1。记录默认对象的两种 ID、查级返回值和生成的 Spec.Level；若设计有独立技能等级，让查级读明确的技能进度。另行规定升级时怎样更新已存在的 Spec。

## 追问

一个没有按键的被动能力如果也要升级，哪一种 ID 更适合识别它？
