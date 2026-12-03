---
title: "The meteor decal is visible. Why does it still need confirmation?"
subtitle: "A TargetActor can display a candidate location continuously."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGameplayAbilityTargetActor_GroundTrace UGDGA_FireGun::EventReceived"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · AGameplayAbilityTargetActor_GroundTrace", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2774"}, {"label": "README.md · UAbilitySystemComponent::TargetConfirm()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2781"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::EventReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L46"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-040", "gas-scenario-042", "gas-9"]
interviewScenario: "You are reusing the meteor’s ground indicator for another area spell. An artist assumes that seeing the circle means the spell was cast. Explain preview, confirmation, and cancellation."
---

## Concepts

A TargetActor can display a candidate location continuously. The confirmation mode controls when targeting produces data that the ability can consume.

## Suggested answer

The README describes the sample meteor as a ground decal on AGameplayAbilityTargetActor_GroundTrace and notes that this class does not support Instant confirmation. In UserConfirmed mode, the bound confirm input or the ASC’s TargetConfirm signals confirmation. Cancel input or TargetCancel follows a separate path. For the new spell, count preview updates, confirm callbacks, and applied effects. Move the circle and cancel: expect zero damage. Trace FireGun separately because it creates its projectile from a montage event.

## Follow-up

If the ground becomes invalid on the confirmation frame, where would you recheck the selected point?
