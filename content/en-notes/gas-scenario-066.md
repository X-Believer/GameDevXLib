---
title: "An old respawn timer destroys a hero who has already been revived"
subtitle: "A controller captured by a timer and the pawn it possesses when the timer fires have different lifetimes."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGASDocumentationGameMode::HeroDied OldSpectatorPawn"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GASDocumentationGameMode.cpp · AGASDocumentationGameMode::HeroDied", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L24"}, {"label": "GASDocumentationGameMode.cpp · APawn* OldSpectatorPawn = Controller->GetPawn()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L75"}, {"label": "GASDocumentationGameMode.cpp · OldSpectatorPawn->Destroy()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L77"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-065", "gas-scenario-067", "gas-11"]
interviewScenario: "Add an administrative early revive. The player possesses a new pawn after two seconds, then gets replaced again at five seconds. How would you prove a stale server callback is responsible?"
---

## Concepts

A controller captured by a timer and the pawn it possesses when the timer fires have different lifetimes. A valid death request can become stale during a new life.

## Suggested answer

HeroDied binds the controller into the timer delegate and stores the handle locally. RespawnHero later takes Controller->GetPawn() as its old spectator, unpossesses it and destroys it without verifying that it is the original spectator. Record pawn identities at death, early revive and timeout. Consider storing cancellable timers per controller or verifying the expected spectator and life identifier on callback. Test duplicate requests and departure as well.

## Follow-up

Even if the early-revive path clears a timer, what identity should the callback verify for itself?
