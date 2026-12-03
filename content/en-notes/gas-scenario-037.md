---
title: "Why does a projectile hit cover when the reticle has a clear view?"
subtitle: "Parallax separates the camera sightline from the muzzle."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ESpawnActorCollisionHandlingMethod::AlwaysSpawn"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · UKismetMathLibrary::FindLookAtRotation(Start, End)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L83"}, {"label": "GDGA_FireGun.cpp · ESpawnActorCollisionHandlingMethod::AlwaysSpawn", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L95"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-036", "gas-scenario-038", "gas-9"]
interviewScenario: "The third-person camera sees an enemy around a corner while the muzzle sits against cover. Reconstruct the firing direction and explain how to test close-range aim."
---

## Concepts

Parallax separates the camera sightline from the muzzle. The spawn collision policy and a clear flight path answer different questions.

## Suggested answer

The start is the Muzzle socket. The endpoint is the camera boom component’s location plus the follow camera’s forward vector times Range. FindLookAtRotation aims from the socket at that distant point. This code does not trace to the first surface under the reticle, and AlwaysSpawn makes no promise about the space ahead. Draw the camera sightline, the computed endpoint, and the actual muzzle path. To aim at visible surfaces, one extension would trace from the camera and then have the authority check clearance between the muzzle and that candidate point.

## Follow-up

If the camera and muzzle are on opposite sides of a half-open door, how should the reticle communicate that the target is visible but obstructed?
