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
interviewScenario: "A montage task factory returns a valid object and the C++ caller binds its output delegates. The breakpoint in Activate never fires. How do you tell successful creation from successful startup?"
---

## Concepts

An AbilityTask factory commonly constructs the object and stores parameters. A Blueprint latent node handles the later activation step. A caller using the C++ factory must arrange that step.

## Suggested answer

PlayMontageAndWaitForEvent creates the task with NewAbilityTask, stores the montage and other parameters, then returns. The sample C++ caller binds the output delegates and explicitly calls ReadyForActivation(). Trace the factory, readiness call and task Activate in order. Once activation is confirmed, inspect the animation instance, montage and PlayMontage return value to diagnose playback independently.

## Follow-up

Why bind outputs before activating a task that could produce an immediate result?
