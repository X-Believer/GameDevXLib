---
title: "A hit spark disappears under packet loss but the target loses health"
subtitle: "A one-shot static cue, the reliable hit-reaction RPC and health state are separate signals with different jobs."
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDAttributeSetBase::PostGameplayEffectExecute GameplayCueNotify_Static"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · GameplayCue.Hero.FireGun.Impact", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L37"}, {"label": "GDCharacterBase.h · UFUNCTION(NetMulticast, Reliable, WithValidation)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/GDCharacterBase.h#L51"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::PostGameplayEffectExecute", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L45"}, {"label": "README.md · GameplayCueNotify_Static", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2313"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-059", "gas-scenario-061", "gas-11"]
interviewScenario: "An observer occasionally misses a spark under poor network conditions. The target still loses health. How would you prove the failure is cosmetic without introducing duplicate damage?"
---

## Concepts

A one-shot static cue, the reliable hit-reaction RPC and health state are separate signals with different jobs. Their event counts answer different questions.

## Suggested answer

Give each hit an ID you can match across logs. Record the authoritative health change, then compare it with the hit reaction and the sparks on each observer. The sample guide lists the firing impact as a static cue and documents unreliable cue multicast paths. The attribute set writes health, and the character declares `PlayHitReact` separately as a reliable multicast.

+Play the same shots with and without packet loss. When the trace shows only a missing spark on some observers, the fix belongs in presentation. Keep the server-side damage count in the acceptance check so it catches any duplicate resolution introduced by the visual fix.

## Follow-up

If the owner predicts the spark locally, how would you prevent the confirmation from playing it again?
