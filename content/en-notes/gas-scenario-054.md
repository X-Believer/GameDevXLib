---
title: "The owner has a HUD, but a late observer sees no overhead health bar"
subtitle: "The screen HUD belongs to the local player controller."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDPlayerController::CreateHUD AGDHeroCharacter::InitializeFloatingStatusBar AGDPlayerState::HealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · AGDPlayerController::CreateHUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::InitializeFloatingStatusBar", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L240"}, {"label": "GDPlayerState.cpp · AGDPlayerState::HealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-053", "gas-scenario-055", "gas-11"]
interviewScenario: "Compare the owner’s screen HUD with the overhead bar on another client. Why can one be missing after the server has already spawned the hero?"
---

## Concepts

The screen HUD belongs to the local player controller. Each client also creates its own overhead widget for a character, with separate references and readiness conditions.

## Suggested answer

CreateHUD creates one widget on a local player controller and requires a widget class and PlayerState. InitializeFloatingStatusBar checks the hero’s ASC, local controller and bar class, then seeds the widget with current health and mana. Instrument both paths, identify the first failed guard and check whether OnRep_PlayerState retries it. On a late join, verify both the initial value and subsequent changes.

## Follow-up

If the initial percentage is right but never updates, which attribute callback would you inspect next?
