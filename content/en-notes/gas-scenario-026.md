---
title: "Two identical weapons: why did the wrong magazine lose a round?"
subtitle: "An ability class can be shared while each transferable item owns different state."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::GetGunComponent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::GetGunComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L150"}, {"label": "GDCharacterBase.cpp · FGameplayAbilitySpec(StartupAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L285"}, {"label": "README.md · concepts-as-design-itemattributes-plainfloats", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L37"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-027", "gas-9"]
interviewScenario: "Extension: one character carries two copies with 7 and 2 rounds. Firing the second should leave 7 and 1. How do you guarantee that?"
---

## Concepts

An ability class can be shared while each transferable item owns different state. Instancing policy alone does not identify the item paying the cost.

## Suggested answer

The native hero exposes one weapon mesh through GetGunComponent. Its startup ability spec uses the character as its source and has no pair of magazines. In the README’s equipment design, store each clip on its item and grant the ability with that item as SourceObject. Check and debit that same source at commit. Looking up the currently equipped item again in a later callback can select another gun. Log both instance IDs and counts in a fire-then-immediately-switch test.

## Follow-up

If a teammate picks up the item with one round left, which values should travel with it?
