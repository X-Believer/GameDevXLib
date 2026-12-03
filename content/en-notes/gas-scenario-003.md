---
title: "A granted passive stays dormant after a stun wears off"
subtitle: "Granting creates a spec."
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGameplayAbility::OnAvatarSet ActivateAbilityOnGranted"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGameplayAbility.cpp · UGDGameplayAbility::OnAvatarSet", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L18"}, {"label": "GDGameplayAbility.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L14"}, {"label": "GDGameplayAbility.h · ActivateAbilityOnGranted", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDGameplayAbility.h#L32"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-002", "gas-scenario-004", "gas-1"]
interviewScenario: "The hero receives a passive with ActivateAbilityOnGranted enabled during a stun. After the stun ends the spec exists, but the expected persistent effect never appears. Where would you look for the activation attempt?"
---

## Concepts

Granting creates a spec. Automatic activation still has eligibility checks. Removing a blocking tag changes what a later attempt can do.

## Suggested answer

Break in OnAvatarSet and record the spec handle, the result of TryActivateAbility and the owned tags at that instant. The base ability blocks activation under State.Debuff.Stun. This hook calls TryActivateAbility(Spec.Handle, false) and schedules no retry on failure. If the design requires recovery, observe stun removal on a machine permitted to activate the ability, confirm the same spec is still granted and inactive, and retry there.

## Follow-up

If an existing passive must survive a stun, what would you inspect in activation eligibility and in the already-applied effect?
