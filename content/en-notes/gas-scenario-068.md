---
title: "Only the attacker sees the damage number, while teammates see the hit reaction"
subtitle: "An owning-client RPC and a target actor multicast have different audiences."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation if void AGDPlayerController::ShowDamageNumber_Implementation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · if (SourceActor != TargetActor)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L166"}, {"label": "GDPlayerController.h · void ShowDamageNumber(", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L27"}, {"label": "GDPlayerController.cpp · AGDPlayerController::ShowDamageNumber_Implementation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L64"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-067", "gas-scenario-069", "gas-11"]
interviewScenario: "In a three-client test the attacker sees a number, while other observers only see the enemy flinch. Is the difference expected for this project?"
---

## Concepts

An owning-client RPC and a target actor multicast have different audiences. Attaching a widget to a victim does not change the RPC’s recipient.

## Suggested answer

The attribute set checks SourceActor against TargetActor and asks the source player controller to show a damage number. Its declaration is a Client RPC. Only its implementation constructs a component and attaches it to the target root. Hit direction uses a separate character multicast. Compare player damage, AI damage and self-damage while logging controller, effect causer and target. SourceActor can be replaced by the context’s effect causer, so inspect the actual actor identity comparison.

## Follow-up

Why is enabling replication on a damage-text component insufficient to give all observers the same number?
