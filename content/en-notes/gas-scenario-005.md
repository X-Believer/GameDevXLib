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
interviewScenario: "The character reaches level 3 and the hotbar reports the upgrade. The server grants the ability again, and the new FGameplayAbilitySpec still shows Level 1. Which path produces that value?"
---

## Concepts

Character level, ability level, ability identity and input binding are separate data here. A granted ability has its own Spec.Level. The visible level on a hotbar confirms that the data bound to the widget changed.

## Suggested answer

Start with the arguments used to build the spec in AddCharacterAbilities. It reads AbilityID from the class default object and sends that to GetAbilityLevel. The separate AbilityInputID argument is for input. The sample base class returns 1 from GetAbilityLevel, so each grant on this path creates a level-one record. A game with individual skill progression can read the server's progression state and define when an existing spec is updated.

Compare the UI's displayed number, the input ID, the ID passed for the level lookup, the lookup result and the new spec level. Then rebind the input while leaving progression alone. An input-only change should leave the level lookup unchanged.

## Follow-up

Which ID could still identify a passive that has a rank but no input binding?
