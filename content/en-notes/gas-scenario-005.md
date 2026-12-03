---
title: "The hotbar says rank three, but the granted spec is rank one"
subtitle: "Character level, the ability slot used to look up rank, the input that activates the ability and the resulting spec level are separate data."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::GetAbilityLevel AGDCharacterBase::AddCharacterAbilities AbilityInputID"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::GetAbilityLevel", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L42"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "GDGameplayAbility.h · AbilityInputID", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDGameplayAbility.h#L23"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-004", "gas-scenario-006", "gas-1"]
interviewScenario: "Set character level to three, then grant a skill again. The slot looks correct and the debugger still shows Level 1 on the spec. Which input to the grant would you inspect?"
---

## Concepts

Character level, the ability slot used to look up rank, the input that activates the ability and the resulting spec level are separate data. Changing one does not propagate to the others automatically.

## Suggested answer

AddCharacterAbilities passes AbilityID from the class default object to GetAbilityLevel. It passes AbilityInputID as the separate input argument to the spec. The base implementation of GetAbilityLevel returns 1. Log both IDs, the lookup result and the granted level. For independent skill progression, implement that lookup against the skill record and decide separately how an upgrade updates existing specs.

## Follow-up

Which ID could still identify a passive that has a rank but no input binding?
