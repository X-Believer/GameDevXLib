---
title: "How do you clean up a menu watching two independent armor effects?"
subtitle: "A stack delegate belongs to a handle."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EndTask"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskEffectStackChanged.cpp · OnGameplayEffectStackChangeDelegate(ActiveEffectHandle)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L33"}, {"label": "AsyncTaskEffectStackChanged.cpp · EndTask", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L14"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-086", "gas-scenario-088", "gas-7"]
interviewScenario: "A player has the same armor buff from two sources, with active effect handles A and B. Apply them in that order, close the menu and then increase A's stacks. The closed subscription still gets a callback. Which cleanup is missing?"
---

## Concepts

A tag identifies the kind of effect. An active handle identifies a specific instance. The ASC's add and remove delegates are entry points, while the stack delegates attached to A and B are two separate registrations. Cleanup has to account for both layers.

## Suggested answer

Check OnActiveGameplayEffectAddedCallback. Each match registers a stack delegate on the current handle, while ActiveEffectHandle stores only the last value. Once B overwrites A, EndTask can remove the ASC's entry callbacks and the stack delegate on B. It does not visit A's registration through that path.

Store one subscription record per handle. Remove the corresponding entry when an effect leaves, and iterate any remaining entries when the menu closes, checking that each delegate still exists. Change the stack counts on both A and B after repeated open-close cycles. Neither handle should call into the closed widget.

## Follow-up

How can cleanup remain safe and idempotent when an effect disappears before you look up its delegate?
