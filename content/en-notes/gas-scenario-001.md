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
interviewScenario: "Briefly hand a surviving hero to another controller, then return control to the player. Mana goes from 20/100 to 100/100 without a death. Where does possession acquire respawn semantics?"
---

## Concepts

ActorInfo connects the owner and the avatar. Possession may require a new binding. Refilling a resource requires a separate gameplay decision.

## Suggested answer

Follow PossessedBy on the server. It takes the ASC from PlayerState, initializes it with the PS and the current pawn, applies DefaultAttributes, clears DeadTag, and writes the maximum health, mana and stamina into the current pools. OnRep_PlayerState contains similar client-side work. Log mana before possession, after attribute initialization and after SetMana. Compare initial spawn, death and reacquiring a living pawn before moving the refill to the appropriate event.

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
