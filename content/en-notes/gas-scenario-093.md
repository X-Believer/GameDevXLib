---
title: "Why did sprint prediction disappear after replacing CharacterMovement?"
subtitle: "Compiling a custom saved move is insufficient."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetPredictionData_Client AllocateNewMove"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · GetPredictionData_Client", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L59"}, {"label": "GDCharacterMovementComponent.cpp · AllocateNewMove", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L163"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-092", "gas-scenario-094", "gas-7"]
interviewScenario: "A hero variant uses a shared movement component. GAS attributes remain valid, but predicted sprint no longer works. What runtime types would you inspect?"
---

## Concepts

Compiling a custom saved move is insufficient. The component type, client prediction data type, and allocated move type must form a continuous path.

## Suggested answer

The sample creates FGDNetworkPredictionData_Client in GetPredictionData_Client and FGDSavedMove in AllocateNewMove. Log the actual component class, the prediction data construction, and move allocations. If the replacement never reaches that path it never packs the flags. Fix component construction or merge the behavior into the common component, then retest rapid sprint edges against server decoding.

## Follow-up

How would you make a wrong component instance fail visibly in a development build?
