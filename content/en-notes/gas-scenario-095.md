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
interviewScenario: "The hero holds Sprint throughout a stun. The icon clears but the movement component still returns a speed cap of zero. How do you distinguish the wrong ASC, a stun tag that remains and a character already on the dead branch?"
---

## Concepts

The icon is an observation by the widget. The movement component computes a cap from the character and the ASC. In this sample it checks alive first and stun second, then considers sprint or aim. Diagnose it in that order.

## Suggested answer

Log each early exit in GetMaxSpeed. If IsAlive fails, identify the character and check that its health data and avatar are ready. If the alive check passes, log the ASC actually queried for State.Debuff.Stun, its count and the current MoveSpeed. The branch responsible for zero tells you which object to trace next.

Stun the hero while sprinting and let the effect clear. Compare authoritative effect removal, the change to the owner's tag count and the speed-cap results on both peers. Record when the icon hides as another observation of the same incident.

## Follow-up

Should releasing stun restore held sprint automatically or require a new press?
