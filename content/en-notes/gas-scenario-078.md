---
title: "What created the duplicate HUD after respawn?"
subtitle: "Viewport ownership and possession are separate."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation CreateHUD"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · CreateHUD", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L11"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-077", "gas-scenario-079", "gas-7"]
interviewScenario: "After a respawn change, the host occasionally sees two overlapping HUDs with both sets of buttons active. A remote client can also receive two creation requests. How do you fix the ownership problem?"
---

## Concepts

Viewport ownership and possession are separate. A reentrant creation entry point should deduplicate by view lifetime and explicitly retain or replace subscriptions.

## Suggested answer

The sample guards creation with the controller’s UIHUDWidget pointer. Log controller, pawn, PlayerState, and widget names in CreateHUD and in any independent Blueprint creation site. Distinguish two controllers, a second Blueprint creation path, and a nulled pointer that left its widget in the viewport. Use a single creation entry point and keep rebinding separate. After three respawns, verify one viewport widget.

## Follow-up

Who should remove the old widget and detach listeners during map travel?
