---
title: "Where do six reserve rounds go when reloading is interrupted by a weapon swap?"
subtitle: "The magazine belongs to an item and the shared reserve to the character."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · concepts-as-design-itemattributes-plainfloats", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L37"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnMontageBlendingOut", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L20"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-028", "gas-scenario-030", "gas-9"]
interviewScenario: "Design an extension with a 4/10 magazine and six shared reserve rounds. Define when the transfer commits and what must remain conserved."
---

## Concepts

The magazine belongs to an item and the shared reserve to the character. Animation completion, cancellation, and cost commitment are different events.

## Suggested answer

The sample supplies a firing montage task that distinguishes interruption from ordinary completion, but no reload implementation. Choose the insertion notify as the commit point. Retain the source item, recheck available space and reserve on the server, then debit and credit min(space, reserve) in one settlement. Cancellation before the notify leaves 4 and 6. One completed transfer yields 10 and 0. Duplicate notifies and late notifies from the unequipped gun must never transfer twice.

## Follow-up

If the design reserves rounds at reload start, who owns the reservation when the attempt is canceled?
