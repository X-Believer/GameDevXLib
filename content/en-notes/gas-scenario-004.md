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
interviewScenario: "The server has already granted a hero their startup abilities. A debugging menu adds Gather to CharacterAbilities and calls AddCharacterAbilities again. The array contains the new class, yet Gather is missing from the ASC. Where should you gather evidence?"
---

## Concepts

CharacterAbilities is a startup configuration list in this sample. The ASC maintains a separate runtime list, made of the FGameplayAbilitySpec records that have actually been granted. To see whether the hero can use Gather, check the runtime list. A configuration edit does not send the new record there by itself.

## Suggested answer

Check the three guards at the start of AddCharacterAbilities. Even on the server with a valid ASC, the method returns early when bCharacterAbilitiesGiven is already true. The flag was set after the initial loop. Gather appears in the data but the code never reaches the line that builds and grants its spec. A runtime unlock can use its own grant path and save the returned handle alongside a clear unlock identifier.

Log the configured array, the values of the guards and the count of Gather specs on the ASC. Grant startup abilities once, then submit Gather twice as a runtime unlock. Old abilities should keep their counts and Gather should have one grant record.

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
