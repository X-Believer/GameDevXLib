---
title: "Why does only the remote client miss its first HUD?"
subtitle: "Possession and PlayerState replication are separate entry points."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation OnRep_PlayerState"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L106"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-076", "gas-scenario-078", "gas-7"]
interviewScenario: "A listen host has a HUD, but a separate client sees none on first connection. It appears only after respawn. How do you debug the creation timing?"
---

## Concepts

Possession and PlayerState replication are separate entry points. Local controller ownership determines whether a viewport exists. Network authority governs gameplay changes.

## Suggested answer

GDPlayerController::OnRep_PlayerState retries CreateHUD to accommodate different arrival orders. Compare host and client logs for the PlayerState pointer, local-controller result, and configured widget class. Distinguish an early return from a missing class or a callback that never ran. Verify with a separate client joining for the first time, before any respawn.

## Follow-up

How would you reattach an existing HUD if the PlayerState object itself changes?
