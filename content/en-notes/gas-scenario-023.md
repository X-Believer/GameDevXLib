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
interviewScenario: "A Blueprint connects the crafting reward to both OnBlendOut and OnCompleted. Normal playback pays twice. Replacing the montage produces a different outcome. What does each output establish?"
---

## Concepts

Blending out is a presentation transition. Natural completion is a later outcome. Interruption and explicit cancellation have their own callbacks. The reward needs a defined point at which it becomes final.

## Suggested answer

OnMontageBlendingOut emits OnInterrupted or OnBlendOut according to bInterrupted. OnMontageEnded emits OnCompleted only for a non-interrupted ending and then ends the task. One normal run can therefore reach both blend-out and completion. Trace all four delegates for natural completion, replacement by another montage and explicit cancellation. Commit the reward once at the chosen authoritative condition.

## Follow-up

If crafting should resolve on a particular animation frame, when would an explicit gameplay event be a better signal?
