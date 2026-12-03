---
title: "Why does a newly opened menu show zero armor stacks?"
subtitle: "An effect addition, a snapshot and a stack change describe different things."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ListenForGameplayEffectStackChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskEffectStackChanged.cpp · ListenForGameplayEffectStackChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L6"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-084", "gas-scenario-086", "gas-7"]
interviewScenario: "The player already has two stacks before opening a menu. The menu subscribes once and stays at zero until another application. How do you initialize it correctly?"
---

## Concepts

An effect addition, a snapshot and a stack change describe different things. A future-only subscription can miss both the existing count and subsequent events for a handle it never attached to.

## Suggested answer

The factory subscribes to addition and removal. The addition callback attaches the stack delegate for a handle. Query existing matching effects and their counts when opening the menu, bind their handles, and reconcile updates that arrive during setup. Verify two stacks before opening, a third after opening, and complete removal.

## Follow-up

If each caster can own a separate armor effect, which counts belong in one displayed total?
