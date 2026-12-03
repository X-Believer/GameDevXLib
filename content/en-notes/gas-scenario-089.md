---
title: "Why does a character sprint at full speed while aiming?"
subtitle: "Input flags express requests."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetMaxSpeed"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-088", "gas-scenario-090", "gas-7"]
interviewScenario: "A player holds sprint and then aims down sights. Speed remains at 1.4 times base, but the design expects aiming priority. What would you change first?"
---

## Concepts

Input flags express requests. The mode priority belongs in the movement rule. GAS speed, state restrictions, and movement multipliers are separate inputs.

## Suggested answer

GetMaxSpeed checks death and stun first, then sprint before ADS. With both held, sprint wins. Make the priority explicit in the shared movement decision, so prediction and server simulation use the same rule. Test both press orders and release either key. Inspect maximum and actual speed rather than relying on camera FOV.

## Follow-up

If the design combines the multipliers, what invariant should aiming impose?
