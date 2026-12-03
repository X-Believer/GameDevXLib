---
title: "A montage task misses only the event at the start of playback"
subtitle: "Starting animation can re-enter game code."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::Activate AddGameplayEventTagContainerDelegate UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::Activate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L109"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · AddGameplayEventTagContainerDelegate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L125"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L82"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-021", "gas-scenario-023", "gas-1"]
interviewScenario: "A door ability uses the sample’s montage-and-event task. After refactoring it plays the montage before registering for gameplay events. Only the earliest notify occasionally disappears. How would you test the change?"
---

## Concepts

Starting animation can re-enter game code. Covering the start of playback with a subscription and verifying the ability is still alive afterward are separate lifetime requirements.

## Suggested answer

The original Activate registers the EventTags delegate on the ASC before calling PlayMontage. After a successful return it checks ShouldBroadcastAbilityTaskDelegates because playback may already have ended the ability. Number the registration, playback, OnGameplayEvent and OnDestroy calls. Compare a notify at the beginning with a later one. If the early event precedes registration, restore the original order and retain the post-playback validity check.

## Follow-up

If a notify ends the ability before playback returns, why is it unsafe to bind the later cancellation callback unconditionally?
