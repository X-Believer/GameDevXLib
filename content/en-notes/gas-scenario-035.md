---
title: "Why does firing work on the listen host but fail on a dedicated server?"
subtitle: "Animation can provide immediate local feedback."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ROLE_Authority UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent bReplicates true"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · GetOwningActorFromActorInfo()->GetLocalRole() == ROLE_Authority", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L73"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::OnGameplayEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L82"}, {"label": "GDProjectile.cpp · bReplicates = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp#L13"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-034", "gas-scenario-036", "gas-9"]
interviewScenario: "A remote player can see the firing animation. A dedicated server appears to have no corresponding projectile, although the listen host fires normally. How would you separate an authority issue from a missing notify?"
---

## Concepts

Animation can provide immediate local feedback. The projectile that carries damage depends on the relevant event reaching the authority.

## Suggested answer

Correlate one activation across the owning client and the server. Log activation, the received tag, the owner’s local role, and the resulting actor. EventReceived requires both authority on the owning actor and an exact tag match. If only the client sees the notify, inspect server-side montage selection, mesh animation updates, and notify settings. If the server reaches the branch, check the avatar, spawn result, and replication to the observer. Two remote clients on a dedicated server expose distinctions a listen-host test can hide.

## Follow-up

The server has the actor and the shooter sees it, but an observer does not. Where would you move the next breakpoint?
