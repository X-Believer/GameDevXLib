---
title: "Ability input works after respawn but fails on the first join"
subtitle: "Movement input and ASC activation use different paths."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::BindASCInput AGDHeroCharacter::SetupPlayerInputComponent AGDCharacterBase::AddCharacterAbilities"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::BindASCInput", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L313"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::SetupPlayerInputComponent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L60"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-052", "gas-scenario-054", "gas-11"]
interviewScenario: "A remote player can move immediately but cannot trigger an ability until the next spawn. How would you separate a missing input binding from a missing grant?"
---

## Concepts

Movement input and ASC activation use different paths. Component readiness, input binding and the arrival of a granted spec are independently observable.

## Suggested answer

The hero attempts BindASCInput from both SetupPlayerInputComponent and OnRep_PlayerState. It needs a valid input component and ASC, and ASCInputBound must still be false. Record both entry times, the bound component and the pressed InputID. Then check whether the owning client has a matching spec. Delay each dependency in turn and verify that the new pawn binds exactly once in either order.

## Follow-up

Would a single boolean still suffice if the same pawn could replace its input component?
