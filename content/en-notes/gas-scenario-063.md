---
title: "Root motion stays scaled after an ability is cancelled"
subtitle: "The scale lives on the character and can outlive the task."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L20"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::StopPlayingMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L209"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-062", "gas-scenario-064", "gas-11"]
interviewScenario: "An artist sets a non-unit root-motion translation scale for a dash. Full playback looks fine, but a cancellation sometimes affects the next animation. How would you test the reset?"
---

## Concepts

The scale lives on the character and can outlive the task. Normal blend-out, interruption and explicit cancellation follow different callback paths.

## Suggested answer

After successful playback the task sets scale on authority or a locally predicted autonomous proxy. A matching blend-out resets it to one. StopPlayingMontage unbinds blend-out and end delegates on that instance before stopping it, so explicitly measure the cancellation path. Record the scale at playback, cancellation and the start of the next montage. If the reset is missing, perform it in cleanup that still owns the scale so an older task cannot overwrite its successor.

## Follow-up

How would you chain two montages to prove the old cleanup leaves the successor’s scale alone?
