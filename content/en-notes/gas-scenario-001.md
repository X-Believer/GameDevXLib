---
title: "A living hero regains all mana after changing controllers"
subtitle: "ActorInfo connects the owner and the avatar."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::PossessedBy AGDHeroCharacter::OnRep_PlayerState"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}, {"label": "Epic Games · Ability System Component and Attributes", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-002", "gas-1"]
interviewScenario: "A living hero has 20 mana out of 100. A temporary controller takes over the same Pawn and hands it back to the original player. Mana jumps to 100 on possession. Where would you trace the UE 5.3 sample to find which step treated the takeover as a respawn?"
---

## Concepts

In this sample, the PlayerState holds the Ability System Component (ASC) and the attribute set. The current Pawn is the avatar, the body that abilities act through. A new possession is a reason to check that binding again. Refilling resources is a separate rule chosen by the project.

## Suggested answer

Start at PossessedBy on the server. It gets the ASC from the PlayerState and calls InitAbilityActorInfo with the current Pawn as avatar. It then applies default attributes, clears the death tag and calls SetMana(GetMaxMana()), alongside similar writes for health and stamina. This sample treats possession as a spawn or respawn. A living takeover still enters the block that writes the maximum. The client's OnRep_PlayerState has a similar setup path, so keep client and server observations separate.

Compare first spawn, death and respawn, and a controller change while alive. On the server, log the Pawn and PlayerState identifiers, mana before possession, mana after InitializeAttributes and the value passed into SetMana. The trace separates any effect of applying defaults from the explicit refill. Gate the refill on the actual respawn or spawn rule, and let the binding run whenever the avatar needs it.

![The PlayerState retains its ASC while respawn replaces the avatar.](/labs/gas-scenarios/actor-info.svg)

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L86-L90).

```cpp
// PlayerState is the long-lived owner; this is the newly possessed pawn.
// AI won't have PlayerControllers so we can init again here just to be sure. No harm in initing twice for heroes that have PlayerControllers.
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);

// Set the AttributeSetBase for convenience attribute functions
```

## Follow-up

What happens on the next authoritative update if only the client restores the previous mana?
