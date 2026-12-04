---
title: "How can a delayed cancellation avoid stopping a newer interaction?"
subtitle: "The montage asset and the ability currently driving it each carry information about ownership."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage UGDAT_PlayMontageAndWaitForEvent::OnDestroy"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L209"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnDestroy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L185"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-023", "gas-scenario-025", "gas-1"]
interviewScenario: "A character gathers with A, then opens a door with B. Both abilities happen to use the same montage. A receives a late cancellation while B is playing. What can the old task verify before it stops the playback it owns?"
---

## Concepts

One montage asset can be played several times. A stop request needs to distinguish the asset, the ability that started it and who owns the current playback. The task also has to clean up its own event registrations.

## Suggested answer

StopPlayingMontage checks both the ASC's GetAnimatingAbility() and GetCurrentMontage(). If both still match, it unbinds the blendout and end callbacks on the instance and calls CurrentMontageStop. OnDestroy cleans up the cancelled-ability and gameplay event registrations. Matching the ability as well as the asset protects playback once B owns it.

Give two different abilities the same montage. Record the current ability and asset, stop result and whether B remains active. If the same ability instance can reenter with the same asset, track the playback generation separately to distinguish those requests.

## Follow-up

What playback generation or instance identity would you add to support that re-entry case?
