---
title: "Why does the recovery animation continue after the ability ends?"
subtitle: "An ability, its task, and the montage instance have separate lifetimes."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnDestroy UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · Event.Montage.EndAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L65"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnDestroy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L185"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L209"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-039", "gas-scenario-041", "gas-9"]
interviewScenario: "An early end notify frees the player to act, but the tail of the previous animation is still visible. How would you distinguish intentional overlap from a leaked listener?"
---

## Concepts

An ability, its task, and the montage instance have separate lifetimes. Continued animation does not establish that the task still consumes gameplay events.

## Suggested answer

FireGun passes false for bStopWhenAbilityEnds and explicitly returns after Event.Montage.EndAbility. Task destruction removes the ASC event delegate. With this setting, ordinary ability teardown does not stop the montage in that cleanup branch. Cancellation has a separate OnAbilityCancelled path, and StopPlayingMontage checks both the animating ability and its montage. Number two consecutive activations, count events delivered after the first task is destroyed, and inspect the active montage independently. Verify the second activation spawns once.

## Follow-up

Which two paths need coverage if hard crowd control must stop playback immediately but normal completion should preserve recovery?
