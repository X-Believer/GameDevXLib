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
interviewScenario: "A new OnCharacterDied listener inspects the ASC during its callback and finds evidence of the previous state. Should the listener simply wait one frame?"
---

## Concepts

A synchronous delegate exposes the state at its broadcast site. Zero health, disabled collision and completed GAS cleanup are different observable moments.

## Suggested answer

Die first attempts to remove character-granted abilities, disables capsule collision, clears motion and broadcasts OnCharacterDied. It then cancels abilities, removes marked effects and adds the loose Dead tag. Log state on both sides of the broadcast and name what the consumer actually needs. If it requires completed cleanup, provide a clearly defined completion point and regression-test existing listeners. An arbitrary frame delay hides the event contract.

## Follow-up

If a listener can request another ability inside that callback, where would you guard against re-entry?
