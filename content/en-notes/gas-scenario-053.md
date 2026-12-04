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

Since movement already works, check whether the key reaches the ASC through the new pawn’s ability bindings. The hero tries `BindASCInput` from `SetupPlayerInputComponent` and `OnRep_PlayerState`. The first call with a valid `InputComponent` and ASC installs the binding and sets `ASCInputBound`. Log the order of the two entry points and which component they use.

+If the binding exists, look for a granted spec with the key’s `InputID` on the owning client. Run once with the input component late and once with the `PlayerState` late, then compare with a respawn. Each new pawn should bind once, with ability input taking effect when the matching spec is present.

## Follow-up

Would a single boolean still suffice if the same pawn could replace its input component?
