---
title: "Does a timed health modifier inherit the clamp used by an instant heal?"
subtitle: "An executed modifier changing a base value follows a different path from an ongoing modifier in an aggregator."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::PostGameplayEffectExecute UGDAttributeSetBase::PreAttributeChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PostGameplayEffectExecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L45"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PreAttributeChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L20"}, {"label": "README.md · concepts-as-postgameplayeffectexecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L43"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-018", "gas-scenario-020", "gas-1"]
interviewScenario: "A hero has 90 out of 100 health. An instant heal adds 30 and is clamped. The effect is changed to a ten-second nonperiodic Health modifier. Which values and callbacks would show whether it still behaves like the intended heal?"
---

## Concepts

A GAS attribute has a base and current value. An instant effect can execute a base-value change. A nonperiodic duration modifier contributes to the current value while active, and that contribution disappears on removal. Duration alone describes its lifetime.

## Suggested answer

The sample clamps a Health modification after an effect executes, in PostGameplayEffectExecute. Its PreAttributeChange handles maximum attributes and MoveSpeed. Review the current-value evaluation path for the new temporary modifier. If design calls for healing each second, use a periodic effect and verify that path separately.

Begin at 90 out of 100 and apply instant +30 and nonperiodic duration +30 in separate runs. Log base health, current health, both callbacks and the state after expiry.

## Follow-up

Why does a ten-second duration alone fail to specify a heal every second?
