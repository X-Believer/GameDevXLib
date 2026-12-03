---
title: "An ability still uses the previous pawn after a remote player respawns"
subtitle: "An ASC's OwnerActor and AvatarActor have different lifetimes."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::PossessedBy AGDHeroCharacter::OnRep_PlayerState AGDPlayerController::OnPossess"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268"}, {"label": "GDPlayerController.cpp · AGDPlayerController::OnPossess", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L94"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}, {"label": "Epic Games · Ability System Component and Attributes", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-052", "gas-11"]
interviewScenario: "Respawn the client hero in a two-player PIE session. Server-side abilities work, but one client activation uses the old hero’s position. Which identity should survive the respawn and which should change?"
---

## Concepts

An ASC's OwnerActor and AvatarActor have different lifetimes. Reading attributes from the PlayerState only proves that the long-lived object exists.

## Suggested answer

Compare PossessedBy on the server with OnRep_PlayerState on the client. Both initialize actor info with the PlayerState and the current hero. Log the world, ASC, owner and avatar before death, during spectating and after possession of the new pawn. If the ASC already points to the new hero, inspect any pawn reference cached by the ability or one of its components. Client BeginPlay alone can run before the PlayerState arrives.

[Project excerpt with editorial comments](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L277-L281).

```cpp
// The client OnRep_PlayerState path sets the current hero as the avatar after respawn.
// Init ASC Actor Info for clients. Server will init its ASC when it possesses a new Actor.
AbilitySystemComponent->InitAbilityActorInfo(PS, this);

// Bind player input to the AbilitySystemComponent. Also called in SetupPlayerInputComponent because of a potential race condition.
```

## Follow-up

Why can a test using only the listen host’s hero miss this?
