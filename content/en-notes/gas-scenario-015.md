---
title: "An unrelated interaction event fires the task’s output pin"
subtitle: "The subscribed tag container determines how broad the listener is."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent UGDGA_FireGun::EventReceived"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L82"}, {"label": "GDGA_FireGun.cpp · MontageToPlay, FGameplayTagContainer()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L41"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::EventReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L46"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-014", "gas-scenario-016", "gas-1"]
interviewScenario: "A crafting ability is waiting for a montage event. Another system sends a UI event to the same ASC and EventReceived fires. Does that establish that crafting succeeded?"
---

## Concepts

The subscribed tag container determines how broad the listener is. Receiving an event, receiving a particular gameplay tag and completing the montage are different conditions.

## Suggested answer

The sample C++ caller creates the montage task with an empty FGameplayTagContainer. The task header documents that an empty container accepts all events. OnGameplayEvent copies the payload, writes the actual event tag onto the copy and broadcasts it. The original ability then checks specific tags downstream. Send two tags with identical payloads to the same ASC and compare the delivered tags and craft completion counts. Narrow the subscription or check the exact tag at the decision point.

## Follow-up

If a shared parent covers both craft-start and craft-cancel, what should the final business decision match?
