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
interviewScenario: "Stack movement bonuses on a living, unstunned hero until the evaluated MoveSpeed exceeds 1000, then request sprint. The attribute is capped while the movement component returns 1400. Where should a hard cap of 1000 be enforced?"
---

## Concepts

GAS supplies MoveSpeed as an input. The movement component's GetMaxSpeed supplies the current movement limit. Sprint requests, stun and whether the character is alive can affect that final value.

## Suggested answer

PreAttributeChange clamps new MoveSpeed to 150–1000. For a hero who can sprint and has requested it, GetMaxSpeed then multiplies that attribute by the default 1.4, yielding 1400. An absolute cap belongs in the final limit calculation. Verify that a stunned character still gets zero and that slowing and ordinary sprinting behave as intended.

Use the same bonus in ordinary movement, a sprint and stun. Log the attribute, sprint request and component result side by side.

## Follow-up

If normal movement and sprint intentionally use different caps, where would you represent each rule?
