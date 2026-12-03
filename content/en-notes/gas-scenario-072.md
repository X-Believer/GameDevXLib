---
title: "The server restores movement while the respawn UI still shows half a second"
subtitle: "A one-shot server timer decides the respawn."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation RespawnDelay void AGDPlayerController::SetRespawnCountdown_Implementation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GASDocumentationGameMode.cpp · RespawnDelay = 5.0f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L15"}, {"label": "GASDocumentationGameMode.cpp · GetWorldTimerManager().SetTimer", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L37"}, {"label": "GDPlayerController.h · void SetRespawnCountdown(", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L33"}, {"label": "GDPlayerController.cpp · AGDPlayerController::SetRespawnCountdown_Implementation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L80"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-071", "gas-scenario-073", "gas-11"]
interviewScenario: "Under latency the new pawn is already possessed while the countdown is still running. How would you align the display without guessing a fixed network delay?"
---

## Concepts

A one-shot server timer decides the respawn. Sending a duration to start a client display conflates receipt time with start time.

## Suggested answer

HeroDied spawns and possesses a spectator, then schedules a timer for RespawnDelay, five seconds by default. Player controllers receive the same duration, and SetRespawnCountdown_Implementation needs an existing HUD. Record server scheduling, client receipt and actual server respawn. If alignment matters, expose a server deadline and calculate remaining time from synchronized server time, including when a HUD is created late.

## Follow-up

If the server revises that deadline, how should the UI invalidate the previous one?
