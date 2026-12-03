---
title: "Appending a class to the startup array produces no new spec"
subtitle: "The character array is grant configuration."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::AddCharacterAbilities bCharacterAbilitiesGiven"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "GDAbilitySystemComponent.h · bCharacterAbilitiesGiven", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDAbilitySystemComponent.h#L20"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-003", "gas-scenario-005", "gas-1"]
interviewScenario: "After spawn a debug menu appends Gather to CharacterAbilities and calls AddCharacterAbilities on the server again. The array looks correct, but the hero cannot gather. Where would you look?"
---

## Concepts

The character array is grant configuration. The ASC’s activatable specs describe the grants that actually exist. Editing the array does not synchronize it with that live list.

## Suggested answer

Check the early return in AddCharacterAbilities. In addition to authority and a valid ASC, the function tests bCharacterAbilitiesGiven, which the first pass sets to true. Log the array, the number of times execution enters the loop and the count of matching specs. A runtime unlock can issue one grant and retain its handle. Resetting the startup guard would reissue the whole existing loadout.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L277-L280).

```cpp
// The grant guard runs before the array is read, so an added entry may be skipped.
if (GetLocalRole() != ROLE_Authority || !AbilitySystemComponent.IsValid() || AbilitySystemComponent->bCharacterAbilitiesGiven)
{
    return;
}
```

## Follow-up

If the same unlock notification arrives twice in one frame, what record would make the grant idempotent?
