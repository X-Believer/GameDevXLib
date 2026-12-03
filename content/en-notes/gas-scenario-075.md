---
title: "Only the enemy hero stops respawning in a renamed level"
subtitle: "Players and AI share the death handoff, spectator and timer, but resolve their spawn positions differently."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGASDocumentationGameMode::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GASDocumentationGameMode.cpp · AGASDocumentationGameMode::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L46"}, {"label": "GASDocumentationGameMode.cpp · EnemySpawnPoint->GetActorTransform()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L86"}, {"label": "GASDocumentationGameMode.cpp · FindPlayerStart(Controller)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L68"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-074", "gas-11"]
interviewScenario: "After duplicating a level and renaming its enemy spawn marker, player respawns still work. The AI hero fails when the timer expires. How would you isolate the difference using the same death sequence?"
---

## Concepts

Players and AI share the death handoff, spectator and timer, but resolve their spawn positions differently. Trace the first step at which the paths diverge.

## Suggested answer

GameMode BeginPlay scans actors and caches the one whose GetName() exactly equals EnemyHeroSpawn. RespawnHero uses FindPlayerStart for players and directly reads EnemySpawnPoint’s transform for AI. Run the original and renamed map, logging the marker found at startup, controller type and timer callback. A proposed improvement is an explicit level reference or marker, diagnostics for zero or multiple matches, and a test that preserves the spectator when spawning fails.

## Follow-up

What evidence would distinguish a missing marker from a failed load of the hero class?
