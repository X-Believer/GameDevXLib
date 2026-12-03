---
title: "把回复生命改为持续加成，满血上限为何要重新审查？"
subtitle: "已执行的效果对基础值的修改，与持续 Modifier 在聚合器里的贡献有不同回调边界。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::PostGameplayEffectExecute UGDAttributeSetBase::PreAttributeChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PostGameplayEffectExecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L45"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PreAttributeChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L20"}, {"label": "README.md · concepts-as-postgameplayeffectexecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L43"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-018", "gas-scenario-020", "gas-1"]
interviewScenario: "一份修改 Health 的瞬时治疗原本可靠地钳在 MaxHealth。把技能改成非周期、持续十秒的属性修饰后，评审仍声称 PostGameplayEffectExecute 会处理每一次当前值变化。怎样审查这个结论？"
---

## 知识点

已执行的效果对基础值的修改，与持续 Modifier 在聚合器里的贡献有不同回调边界。PreAttributeChange 和 PostGameplayEffectExecute 处理的事情不同。

## 参考回答

沿属性集检查，处理 Health 后按 MaxHealth 钳制位于 PostGameplayEffectExecute；PreAttributeChange 的分支关注三种上限与 MoveSpeed，没有对应的普通 Health 钳制。可在 90/100 时分别施加瞬时 +30 和非周期持续 +30，记录基础值、当前值、两个回调与效果移除后的结果。若设计想表达随时间累计回血，另测周期执行；若设计是临时容量，需明确上限与恢复规则。

## 追问

为什么把持续时间设为十秒本身，并不等价于“每秒执行一次治疗”？
