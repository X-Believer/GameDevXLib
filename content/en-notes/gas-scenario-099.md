---
title: "Why does the stamina ratio stay stale when only maximum stamina changes?"
subtitle: "Current value, cap, and regeneration can use separate callbacks even within one attribute family."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation StaminaChanged MaxStaminaChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · StaminaChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L157"}, {"label": "GDPlayerState.cpp · MaxStaminaChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L158"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-098", "gas-scenario-100", "gas-7"]
interviewScenario: "Spending stamina updates the bar, but an upgrade affecting only its maximum does not. Which delegate paths should you inspect?"
---

## Concepts

Current value, cap, and regeneration can use separate callbacks even within one attribute family. A derived UI value needs both inputs from a consistent data source.

## Suggested answer

BeginPlay binds stamina and its maximum separately. StaminaChanged delegates main-HUD display to Blueprint, whereas MaxStaminaChanged calls SetMaxStamina only. Trace both setters and the UMG async binding, then check whether a changed cap invokes the common ratio calculation. Test current stamina 25 and cap increasing from 50 to 100, expecting a change from one half to one quarter.

## Follow-up

How can multiple attribute events within one frame trigger one UI recomputation?
