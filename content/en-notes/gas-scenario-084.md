---
title: "Did the HUD swap old and new values, or did the server correct a prediction?"
subtitle: "Two changes can have two legitimate causes."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AttributeChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskAttributeChanged.cpp · AttributeChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L4"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-083", "gas-scenario-085", "gas-7"]
interviewScenario: "After a predicted local spend, the client display goes from 60 to 40 and then back to 60. Someone wants to hide the flicker with interpolation. What do you check first?"
---

## Concepts

Two changes can have two legitimate causes. The async proxy carries old and new attribute values, not a universal identifier for network causality.

## Suggested answer

AttributeChanged broadcasts the attribute, Data.NewValue, and Data.OldValue. Check the Blueprint pins and timestamps, then correlate the same input at activation, the server attribute, and the client listener. A server rejection can legitimately undo 40. Show provisional state if useful, while returning to the authoritative value. Test one accepted and one rejected attempt so smoothing never swallows a later valid spend.

## Follow-up

How can a presentation layer flag a provisional update without making gameplay decisions?
