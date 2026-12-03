---
title: "What do you check when a Blueprint listener factory returns null?"
subtitle: "A factory can fail before any subscription exists."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ListenForAttributeChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskAttributeChanged.cpp · ListenForAttributeChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L6"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-082", "gas-scenario-084", "gas-7"]
interviewScenario: "One health listener fails immediately after switching characters, while other listeners work. The same widget sometimes binds correctly. What do you validate first?"
---

## Concepts

A factory can fail before any subscription exists. An unavailable ASC and an invalid attribute are distinct from a valid subscription that never receives a change.

## Suggested answer

ListenForAttributeChange checks both ASC validity and Attribute.IsValid. Log the ASC identity and attribute name, then distinguish an old pawn’s ASC from the active PlayerState. Defer binding while the data source is unavailable and read a fresh value after reattachment. Test a valid attribute, an invalid one, and an early call with no ASC.

## Follow-up

The batch factory checks for a nonempty array. How should it handle one invalid attribute inside that array?
