---
title: "Why can a death listener still see an active ability or no Dead tag?"
subtitle: "A synchronous delegate exposes the state at its broadcast site."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDPlayerState::HealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · OnCharacterDied.Broadcast(this)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L240"}, {"label": "GDCharacterBase.cpp · AbilitySystemComponent->AddLooseGameplayTag(DeadTag)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L250"}, {"label": "GDPlayerState.cpp · AGDPlayerState::HealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-069", "gas-scenario-071", "gas-11"]
interviewScenario: "A widget reads the ASC during OnCharacterDied. The target has lost its last health and collision is off, yet cleanup may not have cancelled every ability or added Dead. Which signal should a UI use if it needs cleanup to be complete?"
---

## Concepts

A synchronous delegate runs its listeners at the broadcast line. Reaching zero health, removing a character from play and finishing ability cleanup are distinct observable moments. Identify which moment a listener needs.

## Suggested answer

Read Die in order. The server attempts to revoke character-granted abilities, disables capsule collision and clears movement before broadcasting OnCharacterDied. At that line it has not yet called CancelAllAbilities, removed effects carrying the cleanup tag or written the loose Dead tag. A listener that needs the completed state should observe an explicit point where that state is ready.

For one death, trace the broadcast, listener entry, cancellation and tag write. Check which earlier behavior existing listeners need before changing the event contract. A one-frame delay moves the read to another time without describing what the event guarantees.

## Follow-up

If a listener can request another ability inside that callback, where would you guard against re-entry?
