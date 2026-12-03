---
title: "Why does regeneration disappear after respawn, then stack when reapplied?"
subtitle: "The hero’s ASC survives pawn replacement."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::AddStartupEffects RemoveActiveEffectsWithTags bStartupEffectsApplied AGDHeroCharacter::PossessedBy"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::AddStartupEffects", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L315"}, {"label": "GDCharacterBase.cpp · RemoveActiveEffectsWithTags", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L248"}, {"label": "GDAbilitySystemComponent.h · bStartupEffectsApplied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDAbilitySystemComponent.h#L21"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-072", "gas-scenario-074", "gas-11"]
interviewScenario: "A duration or infinite regeneration effect is both a startup effect and marked for removal on death. It works on the first life and disappears on the next. Which lifetime rule needs attention?"
---

## Concepts

The hero’s ASC survives pawn replacement. An effect applied once per ASC and one rebuilt for every life require different re-entry rules.

## Suggested answer

Die removes active effects matching Effect.RemoveOnDeath. AddStartupEffects returns when bStartupEffectsApplied is set, and possession of a new hero still uses the same PlayerState ASC. Across two lives record ASC identity, effect handle, removals and the startup flag. Decide whether regeneration should persist or be rebuilt. If it should restart, restore only the intended effect and test repeated possession for stacking.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L317-L320).

```cpp
// The ASC flag can cause an early return. Decide which effects should be reconstructed on respawn.
if (GetLocalRole() != ROLE_Authority || !AbilitySystemComponent.IsValid() || AbilitySystemComponent->bStartupEffectsApplied)
{
    return;
}
```

## Follow-up

Why could globally clearing bStartupEffectsApplied duplicate a different persistent bonus?
