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
interviewScenario: "An instant Health heal clamps to MaxHealth. It is replaced with a non-periodic ten-second modifier. A reviewer expects PostGameplayEffectExecute to handle every change to current health. How would you check that assumption?"
---

## Concepts

An executed modifier changing a base value follows a different path from an ongoing modifier in an aggregator. PreAttributeChange and PostGameplayEffectExecute have different responsibilities.

## Suggested answer

The explicit Health clamp lives in PostGameplayEffectExecute. In this set, PreAttributeChange handles the three maximum resources and MoveSpeed, with no corresponding ordinary Health clamp. At 90/100, compare an instant +30 with a non-periodic timed +30. Record base, current, both callbacks and the value after expiry. Test periodic execution separately if design wants healing over time, or define capacity and expiry rules if the intent is temporary health.

## Follow-up

Why does a ten-second duration alone fail to specify a heal every second?
