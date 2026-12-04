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
interviewScenario: "The hero is stunned when the server grants a passive ability marked ActivateAbilityOnGranted. It would apply a lasting effect once activated. After the stun clears, the ability is still on the ASC list and the effect is absent. How would you find the step that stopped?"
---

## Concepts

Once granted, the ability has an FGameplayAbilitySpec on the ASC, including a handle that can be used for later activation attempts. A passive effect applied from activation only appears after that logic runs. The list confirms the grant, and the activation needs its own trace.

## Suggested answer

Check that the sample's OnAvatarSet entered the ActivateAbilityOnGranted branch for this spec. TryActivateAbility(Spec.Handle, false) then checks the conditions at that moment. The base ability blocks State.Debuff.Stun, so log the return value and tags while the stun is still present. This automatic path tries once. Removing the tag makes another attempt eligible, if the project schedules one.

Trace the same handle through the grant, the automatic attempt during stun and removal of the last stun tag. If the design calls for a retry, observe the tag clearing on the side allowed to activate and confirm the spec still exists and is inactive. Apply two sources of stun and remove one first to verify the retry waits until the last source is gone.

## Follow-up

If an existing passive must survive a stun, what would you inspect in activation eligibility and in the already-applied effect?
