---
title: "The new firing montage plays. Where is the projectile?"
subtitle: "Montage playback, dispatching a gameplay event, and consuming its tag are three separate observations."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::Activate UGDGA_FireGun::EventReceived"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::Activate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L109"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::EventReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L46"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-033", "gas-scenario-035", "gas-9"]
interviewScenario: "After swapping the montage, the hero raises and lowers the gun normally, but the server counts zero spawns. Where would you put your breakpoints?"
---

## Concepts

Montage playback, dispatching a gameplay event, and consuming its tag are three separate observations.

## Suggested answer

Follow ActivateAbility into the task. The ability binds EventReceived before ReadyForActivation, and the task registers its ASC event delegate before playing the montage. Successful playback establishes only that the play call succeeded. Compare the old and new assets. On the server, record the notify frame, the tag actually dispatched, and whether the ability is still active. Only Event.Montage.SpawnProjectile enters the spawn branch. An earlier end-ability notify can tear down the listener before the firing frame arrives.

## Follow-up

If playback speed doubles, how would you verify event order and count spawns per activation?
