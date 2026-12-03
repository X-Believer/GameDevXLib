---
title: "Why do C++ HUD setters run without changing anything on screen?"
subtitle: "BlueprintImplementableEvent declares a contract."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation void SetCurrentHealth"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHUDWidget.h · void SetCurrentHealth", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/UI/GDHUDWidget.h#L32"}, {"label": "GDPlayerController.cpp · CreateWidget<UGDHUDWidget>", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L38"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-096", "gas-scenario-098", "gas-7"]
interviewScenario: "After swapping a HUD asset, logs show SetCurrentHealth and SetMaxHealth calls, but the view stays unchanged. Where do you examine the C++ to Blueprint boundary?"
---

## Concepts

BlueprintImplementableEvent declares a contract. Calling it from C++ is separate from providing Blueprint logic that updates the visible widget.

## Suggested answer

GDHUDWidget declares the events. CreateHUD instantiates the configured UIHUDWidgetClass and sends initial data. Inspect the concrete runtime class, find the event implementation in that widget Blueprint, and check which component it updates. Temporarily update a visible test label to separate a wrong instance, an unimplemented event, and a stale widget reference.

## Follow-up

How would you automate a test that the C++ call changes visible text?
