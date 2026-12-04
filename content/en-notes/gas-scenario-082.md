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

After the skin swap, use one hit that you know will change health. Log the async proxy and current widget identities. The three UI messages may come from three proxies, or one proxy may be firing three times. Trace each object back to `ListenForAttributesChange` and `EndTask`, noting the ASC and attribute it subscribed to.

+The sample’s `EndTask` calls `RemoveAll(this)` for each attribute, and the guide calls for ending the task in the widget’s `Destruct` event. After the fix, repeat the toggle ten times. Use one hit per cycle and check that only the current widget receives one notification.

## Follow-up

If the widget is hidden rather than destroyed, when should it remain subscribed?
