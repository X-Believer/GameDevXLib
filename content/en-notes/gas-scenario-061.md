---
title: "After swapping playback nodes, only the caster sees the attack montage"
subtitle: "A local animation instance can play a montage without the ASC tracking that montage as part of an activation."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::Activate Animation Montages are not replicating to clients"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::Activate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L109"}, {"label": "README.md · Animation Montages are not replicating to clients", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L155"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-060", "gas-scenario-062", "gas-11"]
interviewScenario: "An ability now plays an animation through an ordinary animation node. The owner sees it. A third-person observer does not. What path would you compare?"
---

## Concepts

A local animation instance can play a montage without the ASC tracking that montage as part of an activation. An observer must also resolve the intended avatar and animation instance.

## Suggested answer

The sample task gets the animation instance from actor info, then calls ASC PlayMontage with the ability and activation info. The README troubleshooting section distinguishes the GAS task from an ordinary playback node. Check the server's current ability and montage first, then the independent observer's avatar, asset and playing montage. Inspect animation graph slot blending after those checks.

## Follow-up

What observation in a run where nobody sees the animation would put the failure upstream of playback?
