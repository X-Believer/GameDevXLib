---
title: "Why does a startup ability disappear on death while an equipment grant of the same class remains?"
subtitle: "An ability class describes behavior."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::AddCharacterAbilities AGDCharacterBase::RemoveCharacterAbilities this"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::RemoveCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L47"}, {"label": "GDCharacterBase.cpp · Spec.SourceObject == this", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L58"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-073", "gas-scenario-075", "gas-11"]
interviewScenario: "Grant the same ability class twice from distinct sources, then kill and respawn the hero. How would you establish which spec should be removed with the old pawn?"
---

## Concepts

An ability class describes behavior. A spec handle identifies a particular grant. Character cleanup filters by both the source object and membership in the startup list.

## Suggested answer

AddCharacterAbilities grants on the server with the character as SourceObject. RemoveCharacterAbilities checks authority and the grant flag, collects handles whose source is this character and whose class is in CharacterAbilities, then clears those handles in a second pass. Record both handles with distinct source objects before death and around the new grant. Equipment should own its own removal path. Check cancellation of active executions separately from removal of a spec.

## Follow-up

What would the existing filter do if equipment mistakenly used the pawn as its source object?
