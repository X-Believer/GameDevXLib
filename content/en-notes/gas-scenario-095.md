---
title: "Why is sprint still blocked after the stun indicator disappears?"
subtitle: "A visible icon, an owned tag, and a valid alive state can diverge."
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetMaxSpeed"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · State.Debuff.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L29"}, {"label": "GDCharacterMovementComponent.cpp · GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-094", "gas-scenario-096", "gas-7"]
interviewScenario: "The stun icon clears, but the character’s speed cap stays zero. How do you distinguish a leftover tag, the wrong ASC, and a dead-state mismatch?"
---

## Concepts

A visible icon, an owned tag, and a valid alive state can diverge. These checks precede movement mode requests in the speed rule.

## Suggested answer

Log the exact GetMaxSpeed exit. Inspect IsAlive, then State.Debuff.Stun, plus the ASC pointer and MoveSpeed on the same owner. Do not substitute the icon state for the owned tag. If the mismatch affects one endpoint, compare server effect removal with client delivery. Test both adding and removing stun while sprint is held.

## Follow-up

Should releasing stun restore held sprint automatically or require a new press?
