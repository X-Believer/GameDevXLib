---
title: "A montage task moved from Blueprint to C++ exists but never starts"
subtitle: "An AbilityTask factory commonly constructs the object and stores parameters."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L93"}, {"label": "GDGA_FireGun.cpp · Task->ReadyForActivation()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L48"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-005", "gas-scenario-007", "gas-1"]
interviewScenario: "A montage task moves from Blueprint to C++. The factory returns an object and the completion and cancellation delegates are bound. The montage never plays, and the task's Activate breakpoint is never hit. Should you check the asset or the task lifecycle first?"
---

## Concepts

An AbilityTask handles asynchronous work while an ability is running. Creating the object prepares its arguments. A Blueprint async node takes the extra activation step, while a direct C++ call exposes those two stages separately.

## Suggested answer

Follow PlayMontageAndWaitForEvent in the sample. The factory stores the montage and event filters, then returns the task. The sample's C++ caller binds the output delegates and calls ReadyForActivation(). Only then can the task enter Activate and try to play the montage. If the factory ran but Activate did not, check whether the caller requested that startup.

Log the same task at the factory, ReadyForActivation, Activate and the PlayMontage return. If Activate still never runs, keep tracing task scheduling. Once execution reaches playback, look at the AnimInstance, asset and return value. An asset that fails immediately is also a useful test for whether the delegates are ready before the task starts.

## Follow-up

Why bind outputs before activating a task that could produce an immediate result?
