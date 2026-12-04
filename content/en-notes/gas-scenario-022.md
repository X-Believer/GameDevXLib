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
interviewScenario: "An ability waits for a notification near the beginning of a door montage. A refactor moves PlayMontage before gameplay-event registration, and only the earliest notification sometimes disappears. How do you verify whether ordering or the asset caused it?"
---

## Concepts

Starting playback can enter other game code. An asynchronous task needs its listener in place in time, and an ability may finish while playback starts. Code that resumes after the call needs to check whether the task can still broadcast.

## Suggested answer

The original Activate registers the EventTags callback before requesting playback. After a successful call it checks ShouldBroadcastAbilityTaskDelegates again, because the ability might have ended during playback setup. Sequence the registration, playback call, event and OnDestroy in the trace. If the event came before the registration, restore the original order and preserve the check after playback.

Compare early and late notification positions in the same asset. Then make the first event immediately finish the ability. Check delivery of the early notification and cleanup when playback starts a path that ends the ability.

## Follow-up

If a notify ends the ability before playback returns, why is it unsafe to bind the later cancellation callback unconditionally?
