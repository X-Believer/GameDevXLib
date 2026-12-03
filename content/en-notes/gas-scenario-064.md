---
title: "Small corrections look smooth, but a remote character snaps after a larger one"
subtitle: "Network smoothing handles the offset between the remote capsule and its visible mesh."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDCharacterMovementComponent::GetPredictionData_Client MaxSmoothNetUpdateDist NoSmoothNetUpdateDist"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · UGDCharacterMovementComponent::GetPredictionData_Client", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L59"}, {"label": "GDCharacterMovementComponent.cpp · MaxSmoothNetUpdateDist = 92.f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L68"}, {"label": "GDCharacterMovementComponent.cpp · NoSmoothNetUpdateDist = 140.f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L69"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-063", "gas-scenario-065", "gas-11"]
interviewScenario: "Apply three horizontal position corrections on level ground. An observer sees a smooth recovery, a shortened recovery and a snap. How would you separate visual smoothing from authoritative positioning?"
---

## Concepts

Network smoothing handles the offset between the remote capsule and its visible mesh. It changes the transition the observer sees without changing the position accepted by the server.

## Suggested answer

GetPredictionData_Client sets smoothing distances to 92 and 140. Following the UE 5.3 SmoothCorrection path, use a simulated proxy with smoothing enabled and zero initial mesh offset. Apply horizontal corrections of 80, 110 and 160 units and record both capsule position and mesh offset. The expected new offset magnitudes are 80, 92 and zero, followed by convergence. If all three snap, verify the role and smoothing mode first.

## Follow-up

Why must you allow the previous mesh offset to settle before starting each test?
