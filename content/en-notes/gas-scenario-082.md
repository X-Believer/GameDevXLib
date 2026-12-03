---
title: "Why does one health change produce two UI callbacks after swapping HUD skins?"
subtitle: "An async Blueprint proxy can outlive a widget."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ListenForAttributesChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskAttributeChanged.cpp · ListenForAttributesChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-081", "gas-scenario-083", "gas-7"]
interviewScenario: "The pawn stays put, but each HUD swap adds a duplicate log on the next attribute change. How would you prove an old subscription survived?"
---

## Concepts

An async Blueprint proxy can outlive a widget. Several proxy objects on the same ASC attribute delegate each receive the same change.

## Suggested answer

Log task, ASC, attribute, and widget identities at ListenForAttributesChange and EndTask. The sample removes this instance from each delegate in EndTask, and the README calls for doing that from widget Destruct. Pair creation with teardown and group the duplicate callbacks by proxy identity. After ten swaps, only the current widget should receive each change.

## Follow-up

If the widget is hidden rather than destroyed, when should it remain subscribed?
