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
interviewScenario: "The hero starts gathering, then begins opening a door. The old task receives cancellation late. Both abilities may use the same montage asset. What evidence can the old task safely use?"
---

## Concepts

The montage asset and the ability currently driving it each carry information about ownership. Sharing an asset does not establish that the old ability still owns the live playback. Task destruction also needs to remove multicast subscriptions.

## Suggested answer

StopPlayingMontage requires both the ASC’s animating ability and current montage to match. Only then does it unbind the active instance’s blend-out and end delegates and call CurrentMontageStop. OnDestroy removes the ability cancellation and ASC gameplay-event delegates as well. Test two distinct abilities with one asset and log both pointers and the stop result. If the same ability instance can launch the same asset concurrently, these comparisons alone cannot distinguish playback generations.

## Follow-up

What playback generation or instance identity would you add to support that re-entry case?
