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

The execution outputs a Damage modifier only for positive MitigatedDamage, but the call to the target ASC’s ReceiveDamage sits outside that condition. A GD ASC broadcasts ReceivedDamage. Once the task receives it, TriggerOnce ends the task and destruction removes its binding. Log raw and mitigated values, broadcasts, and destruction for both executions. To wait for the first actual loss of health, filter before ending the task or subscribe to an event carrying health before and after. Discarding zero in the outer UI cannot preserve the task.

## Follow-up

If a future shield fully absorbs positive damage, should “first damage taken” use mitigated damage or health actually removed?
