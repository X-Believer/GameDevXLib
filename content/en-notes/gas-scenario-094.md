---
title: "Why does the stat say 600 while sprint’s cap is 840?"
subtitle: "Attribute base value, aggregated current value, and the mode-adjusted cap are different quantities."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetMoveSpeedBaseValue GetMaxSpeed"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · GetMoveSpeedBaseValue", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L220"}, {"label": "GDCharacterMovementComponent.cpp · GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-093", "gas-scenario-095", "gas-7"]
interviewScenario: "Base speed is 600. The HUD shows 600 while sprint sets the movement cap to 840. Which numbers should a stat panel expose?"
---

## Concepts

Attribute base value, aggregated current value, and the mode-adjusted cap are different quantities. Instantaneous velocity also depends on acceleration, terrain, and constraints.

## Suggested answer

GetMoveSpeedBaseValue reads the attribute data’s base. GetMoveSpeed returns the current attribute. GetMaxSpeed may return zero for a restricted state or multiply current speed in sprint or ADS. Name the HUD field explicitly. Log base, current, cap, and actual velocity for baseline, a speed buff, and sprint. Do not diagnose a multiplier from current velocity alone.

## Follow-up

Which value should drive animation blending when a room applies a slow?
