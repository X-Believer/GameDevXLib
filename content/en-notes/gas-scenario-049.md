---
title: "Why did a one-shot damage listener finish when health never changed?"
subtitle: "A damage execution notification and an actual health reduction are distinct events."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAbilitySystemComponent::ReceiveDamage UGDAT_WaitReceiveDamage::OnDamageReceived UGDAT_WaitReceiveDamage::OnDestroy"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDDamageExecCalculation.cpp · TargetASC->ReceiveDamage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDDamageExecCalculation.cpp#L83"}, {"label": "GDAbilitySystemComponent.cpp · UGDAbilitySystemComponent::ReceiveDamage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDAbilitySystemComponent.cpp#L6"}, {"label": "GDAT_WaitReceiveDamage.cpp · UGDAT_WaitReceiveDamage::OnDamageReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_WaitReceiveDamage.cpp#L26"}, {"label": "GDAT_WaitReceiveDamage.cpp · UGDAT_WaitReceiveDamage::OnDestroy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_WaitReceiveDamage.cpp#L30"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-048", "gas-scenario-050", "gas-9"]
interviewScenario: "A listening character receives a damage GE with zero raw damage and then a positive hit. Health stayed put on the first event, yet the listener misses the second. How would you verify the sequence?"
---

## Concepts

A damage execution notification and an actual health reduction are distinct events. A one-shot task advances when its callback arrives.

## Suggested answer

Follow the zero-damage hit first. The execution emits a `Damage` modifier only when `MitigatedDamage` is positive, so health stays put. The call to `ReceiveDamage` is outside that condition. A target using the sample GD ASC still broadcasts `ReceivedDamage`. The one-shot task ends when it receives the notification and unregisters during teardown. By the next hit, the listener is gone.

+Compare raw and mitigated damage, notification and teardown in order for the two hits. If the rule means “wait until health is lost,” filter before ending the task or listen to an event that supplies before-and-after health. A widget discarding zero after receiving the callback is too late to preserve the listener.

## Follow-up

If a future shield fully absorbs positive damage, should “first damage taken” use mitigated damage or health actually removed?
