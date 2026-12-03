---
title: "Does setting Range to 1,000 guarantee a ten-metre cutoff?"
subtitle: "Aim distance, distance travelled along a path, and actor lifetime define different gameplay rules."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation Range float AGDProjectile::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · Projectile->Range = Range", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L100"}, {"label": "GDProjectile.h · float Range;", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/GDProjectile.h#L20"}, {"label": "GDProjectile.cpp · AGDProjectile::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp#L19"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-038", "gas-scenario-040", "gas-9"]
interviewScenario: "A designer sets Range to 1,000 Unreal distance units for a multiplayer hit-distance limit. How much of that rule can you establish from the native code?"
---

## Concepts

Aim distance, distance travelled along a path, and actor lifetime define different gameplay rules.

## Suggested answer

FireGun uses Range to compute an aiming point and copies it onto the projectile. AGDProjectile exposes the field to Blueprint, and native BeginPlay only calls its parent. Those facts do not establish who enforces expiry. Inspect the configured projectile Blueprint and its collision path. Record the launch position, path length, hit, and destruction on the server. For a new hard cutoff, agree on displacement from the origin or accumulated travel, then test the boundary at different speeds and on a curved trajectory.

## Follow-up

If a projectile changes speed halfway through its flight, what error does a lifespan derived from its initial speed introduce?
