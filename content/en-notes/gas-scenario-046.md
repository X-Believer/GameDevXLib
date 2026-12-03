---
title: "Health dropped by ten. Why was there no hit reaction?"
subtitle: "Damage is an intermediate attribute for a resolution."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation const float LocalDamageDone"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · const float LocalDamageDone = GetDamage()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L109"}, {"label": "GDAttributeSetBase.cpp · SetDamage(0.f)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L110"}, {"label": "GDAttributeSetBase.cpp · Data.EvaluatedData.Attribute == GetHealthAttribute()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L204"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-045", "gas-scenario-047", "gas-9"]
interviewScenario: "A level trap uses an instant GE to add -10 to Health. The health bar moves, but the reaction normally seen after a weapon hit is missing. Where do the two paths diverge?"
---

## Concepts

Damage is an intermediate attribute for a resolution. Direct Health changes and Damage-based hits enter different branches of the attribute-set callback.

## Suggested answer

Inspect Data.EvaluatedData.Attribute. For Damage, the callback saves the accumulated value in LocalDamageDone, resets Damage, subtracts positive damage from clamped Health, and considers hit direction, damage numbers, and a kill bounty. Direct Health modification reaches only the health-clamp branch of this callback; other health listeners may still run. Apply both forms of ten-point health loss to the same live target and compare attributes, reactions, numbers, and source context. Then decide whether the trap should share the combat damage path.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L109-L112).

```cpp
// Read and clear the temporary attribute. A GE targeting Health directly follows a different branch.
const float LocalDamageDone = GetDamage();
SetDamage(0.f);

if (LocalDamageDone > 0.0f)
```

## Follow-up

A poison cloud should deal damage and award kills without staggering the victim on every tick. Where would you make that policy configurable?
