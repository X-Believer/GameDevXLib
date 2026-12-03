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
interviewScenario: "Two effects with the same tag have different handles. After the menu closes, a change on the earlier handle still hits its old subscription. What would you audit?"
---

## Concepts

A stack delegate belongs to a handle. Remembering the latest handle does not describe a many-handle subscription. Removing top-level addition and removal callbacks also does not remove each child listener.

## Suggested answer

The addition path subscribes to every match but overwrites ActiveEffectHandle. EndTask uses only that member for unbinding. Log registration and removal for each handle. Track handle-to-delegate registrations, clean each when removed, and clear the remaining valid delegates in EndTask. Reopen the menu repeatedly and mutate both effects.

## Follow-up

How can cleanup remain safe and idempotent when an effect disappears before you look up its delegate?
