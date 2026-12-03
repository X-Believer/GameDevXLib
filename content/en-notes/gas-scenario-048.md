---
title: "A side hit always plays the front reaction. What should you inspect first?"
subtitle: "A hit location can be classified in the victim’s local frame."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::GetHitReactDirection"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · GetHitResult()->Location", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L142"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::GetHitReactDirection", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L73"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-047", "gas-scenario-049", "gas-9"]
interviewScenario: "Damage is correct, yet moving the shooter and rotating the victim still produces a front reaction. Is the issue in the coordinate maths or the hit passed into the effect?"
---

## Concepts

A hit location can be classified in the victim’s local frame. Missing hit data takes an explicit fallback in the sample.

## Suggested answer

Inspect the applied spec’s EffectContext for an FHitResult. With none, the attribute set selects the front tag directly. Otherwise it passes HitResult.Location. GetHitReactDirection projects the offset from the actor onto its right and forward axes, compares absolute magnitudes to select the axis, and uses the sign to select the side. Draw the world position and both projections. Test a point to the right, one behind, and the exact centre. A centre point produces two zeros and also selects front, which should be distinguishable from a missing hit in logs.

## Follow-up

For a sphere sweep where Location and ImpactPoint differ, what visual test would help you choose the point to drive reaction sectors?
