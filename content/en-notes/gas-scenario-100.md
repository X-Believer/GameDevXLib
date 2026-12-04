---
title: "How do you verify the HUD no longer polls every frame?"
subtitle: "Event-driven presentation should scale with changes in state."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetGameplayAttributeValueChangeDelegate AttributeChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · GetGameplayAttributeValueChangeDelegate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "AsyncTaskAttributeChanged.cpp · AttributeChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L4"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-099", "gas-7"]
interviewScenario: "The team switched the HUD to delegates, but a Blueprint may still read every stat on Tick. The display looks fine either way. What evidence would you need?"
---

The player is idle and the resource-bar animation has finished. Its visible value should stay steady. To see whether the HUD still reads attributes underneath, compare a reproducible idle window with a sequence of damage and mana changes, then count how often the UI is asked to update.

The player is idle and the resource-bar animation has finished. Its visible value should stay steady. To see whether the HUD still reads attributes underneath, compare a reproducible idle window with a sequence of damage and mana changes, then count how often the UI is asked to update.

## Concepts

Event-driven presentation should scale with changes in state. Idle and burst conditions measure different workload shapes. A C++ delegate registration only proves there is an event path.

## Suggested answer

Count initial snapshots, attribute callbacks, UMG ticks, setters, and widget recreations. Compare an idle interval with a fixed cadence of health and mana changes and inspect the UI thread in Insights. BeginPlay registers ASC delegates, and Blueprint async nodes handle several main-HUD updates. Check for a retained second writer. If interpolation is a visual requirement, update only during active presentation transitions.

## Follow-up

With many AI nameplates, how would you separate off-screen UI work from attribute replication costs?
