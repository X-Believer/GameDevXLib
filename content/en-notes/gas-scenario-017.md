---
title: "Why can sprint speed reach 1,400 when MoveSpeed is capped at 1,000?"
subtitle: "The evaluated movement attribute and the speed returned by the movement component are different values."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::PreAttributeChange UGDCharacterMovementComponent::GetMaxSpeed SprintSpeedMultiplier"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PreAttributeChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L20"}, {"label": "GDCharacterMovementComponent.cpp · UGDCharacterMovementComponent::GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "GDCharacterMovementComponent.cpp · SprintSpeedMultiplier = 1.4f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L11"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-016", "gas-scenario-018", "gas-1"]
interviewScenario: "Keep a living hero unstunned. A buff attempts to raise MoveSpeed to 1,200 and the hero starts sprinting. Design wants an absolute cap of 1,000. Which value does the current cap constrain?"
---

## Concepts

The evaluated movement attribute and the speed returned by the movement component are different values. GetMaxSpeed applies character state and movement-request multipliers.

## Suggested answer

PreAttributeChange clamps the new MoveSpeed to 150–1,000. For a living, unstunned sprinting hero, GetMaxSpeed multiplies GetMoveSpeed() by the default sprint multiplier of 1.4. The capped attribute can therefore yield a speed limit of 1,400. Log the attribute, sprint flag and returned speed separately. If design wants an absolute final cap, constrain the final speed and verify that slows and stun still work.

## Follow-up

If normal movement and sprint intentionally use different caps, where would you represent each rule?
