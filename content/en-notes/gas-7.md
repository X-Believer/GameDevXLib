---
title: "Why does the hero's Ability System Component live on PlayerState?"
subtitle: "Compare the hero's persistent ASC with the minion's character-owned ASC. Who receives active Gameplay Effect details under Mixed and Minimal replication?"
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 AbilitySystemComponent ASC PlayerState replication Mixed Minimal OwnerActor AvatarActor NetUpdateFrequency"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label": "PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp"}, {"label": "Minion character", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp"}, {"label": "Hero character", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp"}, {"label": "Mixed-mode ownership requirements", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-rm"}, {"label": "Epic's guide to the ASC and Actors", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
---

## Interview answer

A hero can outlive any one pawn. `AGDPlayerState` creates the ASC and attribute set, and the hero retrieves them through its player state. When the pawn changes, the player state stays the owner and the replacement hero becomes the avatar. A minion's abilities usually share its lifetime, so `AGDMinionCharacter` creates its own ASC and attribute set and acts as both owner and avatar.

The hero uses `Mixed` replication. The owning client receives active Gameplay Effect details; other relevant clients can still receive Gameplay Tags and Cues. The minion uses `Minimal`, which sends no active effect details to clients. Attributes, such as replicated health, have their own replication declarations and conditions. Assess those separately before deciding what a remote UI can display.

## Reading the code

A client needs its copy of the player state before it can find the hero's ASC. With a pawn-owned ASC the dependency is simpler, but destroying the pawn destroys the component. For `Mixed` mode, check the network ownership chain as well. In this sample the ASC's owner actor is a `PlayerState` owned by the controller. Pointing the ASC's avatar at the hero does not establish that network ownership. [Sample guide to replication modes](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-rm)

These excerpts come from the player state, minion, and hero respectively.

```cpp
// The player's ASC belongs to the PlayerState and uses Mixed replication.
AbilitySystemComponent = CreateDefaultSubobject<UGDAbilitySystemComponent>(TEXT("AbilitySystemComponent"));
AbilitySystemComponent->SetIsReplicated(true);
AbilitySystemComponent->SetReplicationMode(EGameplayEffectReplicationMode::Mixed);
NetUpdateFrequency = 100.0f; // Project-specific PlayerState update frequency.

// The minion owns its own ASC and uses Minimal replication.
HardRefAbilitySystemComponent = CreateDefaultSubobject<UGDAbilitySystemComponent>(TEXT("AbilitySystemComponent"));
HardRefAbilitySystemComponent->SetReplicationMode(EGameplayEffectReplicationMode::Minimal);

// The hero uses the PlayerState's ASC. PS is the owner and this pawn is the avatar.
AbilitySystemComponent = Cast<UGDAbilitySystemComponent>(PS->GetAbilitySystemComponent());
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
```

The sample raises the player state's `NetUpdateFrequency` to make changes visible sooner. The value is an update-frequency setting, not a guarantee of 100 packets or updates per second. If a remote minion UI needs a buff timer, consider replicating a narrowly scoped expiration timestamp, or revisit the replication mode if other consumers also need full active effects. Compare freshness and bandwidth under realistic load.

## Follow-up

Which pieces of data would you inspect to explain a stale minion buff timer? How would you measure the effect of changing the player state's update frequency?

## Source code and references

[PlayerState](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp) · [Minion character](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp) · [Hero character](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp) · [Sample guide to replication modes](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-rm) · [Epic's guide to the ASC and Actors](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3)
