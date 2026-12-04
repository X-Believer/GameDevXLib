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
interviewScenario: "给仍然存活且未眩晕的英雄叠加移速，让评估的 MoveSpeed 超过 1000，再按冲刺。属性调试值已经上限封顶，移动组件仍给出 1400。应把“无论如何不超过 1000”约束放在哪层？"
---

## 知识点

GAS 的 MoveSpeed 提供输入值，移动组件的 GetMaxSpeed 给当前动作最终的速度上限。冲刺请求、眩晕和角色存活等条件，会影响后一个结果。

## 参考回答

PreAttributeChange 把 MoveSpeed 的新值钳在 150 到 1000。GetMaxSpeed 在角色满足条件且请求冲刺时，再把它乘默认倍率 1.4，于是 1000 变成 1400。绝对上限应在最终速度上限计算处表达，再验证眩晕返回零、迟缓与普通冲刺也符合玩法要求。

把同一套加速在站立、冲刺与眩晕三种状态下记录。比较 GAS 属性值、冲刺请求和组件返回值三个字段，避免把最终速度与倍率计算的输入当成一个量。

## 追问

站立与冲刺同时有不同上限时，两种规则分别应由哪层表达？
