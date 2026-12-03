---
title: "Why does looking up weaken movement after a camera refactor?"
subtitle: "Input space should match the movement mode."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation MoveForward MoveRight"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · MoveForward", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L64"}, {"label": "GDHeroCharacter.cpp · MoveRight", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L65"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-095", "gas-scenario-097", "gas-7"]
interviewScenario: "A pitch-enabled camera refactor replaces the original forward vector with the full control rotation. Ground acceleration weakens while looking up. Which constraint was lost?"
---

## Concepts

Input space should match the movement mode. Ground movement often uses camera yaw to build horizontal axes, keeping pitch from consuming the input’s horizontal component.

## Suggested answer

Both MoveForward and MoveRight build their axes from FRotator(0,Yaw,0). Log the raw vector, its projected horizontal magnitude, and resulting acceleration at several pitches. Preserve planar ground input. If flight is a new mode, include pitch there with its own constraints. Compare distance over the same interval for level, up, and down views.

## Follow-up

Where should analog magnitude be preserved for diagonal gamepad input?
