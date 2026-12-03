---
title: "The hero falls over but never becomes a spectator or starts a respawn countdown"
subtitle: "Finishing death presentation and starting the server’s respawn timer are distinct handoff points."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::FinishDying AGASDocumentationGameMode::HeroDied"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · PlayAnimMontage(DeathMontage)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L255"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::FinishDying", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L155"}, {"label": "GASDocumentationGameMode.cpp · AGASDocumentationGameMode::HeroDied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-070", "gas-scenario-072", "gas-11"]
interviewScenario: "After a death montage is replaced, the animation looks right but a new hero never appears. How do you separate a slow timer from one that never started?"
---

## Concepts

Finishing death presentation and starting the server’s respawn timer are distinct handoff points. Successful playback only establishes the first part of the sequence.

## Suggested answer

Base Die calls FinishDying immediately when DeathMontage is absent. When one is configured it starts PlayAnimMontage instead. Hero FinishDying calls GameMode HeroDied on authority before invoking base destruction. Record server-side Die, FinishDying, HeroDied and timer registration. Compare the original montage, its replacement and the no-asset case. If FinishDying is missing, inspect the asset or Blueprint completion handoff rather than assuming a notify exists.

## Follow-up

If completion is observed only on the client, why can a local countdown not restore the hero?
