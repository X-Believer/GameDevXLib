---
title: "At 3 health, why can the number say 12 while only one shooter earns the kill?"
subtitle: "Resolved damage, actual health removed, and the transition from alive to dead are distinct quantities."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation WasAlive"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · WasAlive = TargetCharacter->IsAlive()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L120"}, {"label": "GDAttributeSetBase.cpp · PC->ShowDamageNumber(LocalDamageDone, TargetCharacter)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L171"}, {"label": "GDAttributeSetBase.cpp · Source->ApplyGameplayEffectToSelf(GEBounty", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L198"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-046", "gas-scenario-048", "gas-9"]
interviewScenario: "Two enemy players hit the same target in one server frame. Each hit deals 12 after mitigation, the target has 3 health, and all controllers are valid. Explain feedback and bounty ownership."
---

## Concepts

Resolved damage, actual health removed, and the transition from alive to dead are distinct quantities.

## Suggested answer

Walk the hits in their server processing order. The first sees WasAlive true, clamps Health to zero, and passes LocalDamageDone to the damage-number display. The number can say 12 while only 3 health was removed. The live-to-dead transition and different controllers cause an instant GE with XP and Gold to be applied to that source. The second hit starts with a dead target and skips feedback and rewards gated on a previously living character. Log ordering, health before and after, and the receiving ASC. Assists would require a separate contribution policy.

## Follow-up

If the HUD should show only health actually removed, how would you preserve mitigation and overkill values for a combat replay?
