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
interviewScenario: "A crafting ability plays a montage and waits for the gameplay event emitted when the hammer lands. The UI sends a different event to the same ASC, and EventReceived runs too. What must be verified before granting the crafted item?"
---

## Concepts

A task subscribes through a tag container and reports the event tag that actually arrived. Crafting completion is a gameplay condition. The ability has to define which notification may commit its result.

## Suggested answer

The sample C++ creates the montage task with an empty FGameplayTagContainer. This task uses an empty container to receive all events. OnGameplayEvent copies the payload and writes the actual EventTag before broadcasting. Match the expected crafting tag before granting an item, and narrow the subscription where useful. Actions with a common parent tag can still require distinct exact matches.

Send a UI event and a craft event to the same ASC with the same payload. Log the reported EventTag and the number of items awarded. Only the intended tag should trigger the grant.

## Follow-up

If a shared parent covers both craft-start and craft-cancel, what should the final business decision match?
