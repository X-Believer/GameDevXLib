---
title: "设置了 1000 的移速上限，冲刺为何仍会得到 1400？"
subtitle: "属性的评估值和移动组件最终采用的最大速度是两层数据。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::PreAttributeChange UGDCharacterMovementComponent::GetMaxSpeed SprintSpeedMultiplier"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PreAttributeChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L20"}, {"label": "GDCharacterMovementComponent.cpp · UGDCharacterMovementComponent::GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "GDCharacterMovementComponent.cpp · SprintSpeedMultiplier = 1.4f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L11"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-016", "gas-scenario-018", "gas-1"]
interviewScenario: "把具有有效属性集的英雄维持在存活、未眩晕状态，让一次加速使 MoveSpeed 评估值达到 1200，然后开始冲刺。策划希望无论如何都不超过 1000。当前上限限制的是哪个值？"
---

## 知识点

属性的评估值和移动组件最终采用的最大速度是两层数据。GetMaxSpeed 还会根据角色状态和动作请求对属性乘倍率。

## 参考回答

PreAttributeChange 把 MoveSpeed 的新值钳在 150–1000。GetMaxSpeed 对存活、未眩晕且 RequestToStartSprinting 的角色返回 GetMoveSpeed() 乘以默认 SprintSpeedMultiplier 1.4，所以限到 1000 的属性仍能产生 1400 的速度上限。分别记录属性值、冲刺标志及 GetMaxSpeed 返回值；如需绝对上限，建议按玩法在最终速度计算处约束，并验证迟缓和眩晕仍有效。

## 追问

站立与冲刺同时有不同上限时，两种规则分别应由哪层表达？
