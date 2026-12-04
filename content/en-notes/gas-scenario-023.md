---
title: "One completed crafting animation pays the reward twice"
subtitle: "Blending out is a presentation transition."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut UGDAT_PlayMontageAndWaitForEvent::OnMontageEnded UGDAT_PlayMontageAndWaitForEvent::OnAbilityCancelled"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L20"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageEnded", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L69"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnAbilityCancelled", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L55"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-022", "gas-scenario-024", "gas-1"]
interviewScenario: "A recipe animation plays to the end and grants two rewards. The Blueprint connects both OnBlendOut and OnCompleted to the same grant node. Replacing the montage produces a different set of outputs. Which callback should the award use?"
---

## Concepts

Blendout marks a transition away from the animation, while completion describes a normal ending. Cancellation and interruption are separate outcomes. Effects can use several presentation events, but a business action benefits from one well-defined commit point.

## Suggested answer

OnMontageBlendingOut dispatches OnInterrupted or OnBlendOut according to bInterrupted. OnMontageEnded emits OnCompleted on the uninterrupted path, then ends the task. An ordinary play can blend out and complete, so wiring both to the same grant can award it twice. On the authority, choose a completion rule and make the commit idempotent by craft request.

Trace all four outputs and the awarded request ID for normal completion, replacement and explicit cancellation. If the reward belongs at the hammer frame, use its precise gameplay event and define what cancellations on either side should do.

## Follow-up

If crafting should resolve on a particular animation frame, when would an explicit gameplay event be a better signal?
