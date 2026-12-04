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

On the observing client, log the capsule position and the visible mesh offset together. This project sets its two distance thresholds to 92 and 140 in `GetPredictionData_Client`. Give the same simulated proxy corrections of 80, 110 and 160 units on level ground. Enable smoothing and start each trial with zero mesh offset.

From UE 5.3’s `SmoothCorrection`, expect initial mesh offsets of 80, 92 and zero. Follow the first two across several frames to see the offset decay. If all three start at zero in your trace, check the proxy role and smoothing mode before interpreting the position data.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-064-en.svg" width="960" height="320" loading="lazy" decoding="async" alt="Capsule corrections of 80, 110 and 160 correspond to initial mesh offsets of 80, 92 and 0.">
  <figcaption>For each correction, record the capsule position alongside the visible mesh’s compensating offset.</figcaption>
</figure>

## Follow-up

Why must you allow the previous mesh offset to settle before starting each test?
