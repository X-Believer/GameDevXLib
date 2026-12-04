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

At a corner, a third-person camera can see the enemy while the weapon is still beside the wall. Start with the camera and muzzle as two distinct origins, then check what happens at spawn and during flight.

## Suggested answer

The sample fires from the weapon’s `Muzzle` socket. It takes the `CameraBoom` position and advances `Range` along the `FollowCamera` forward vector to find a distant point. `FindLookAtRotation` aims the shot from the muzzle at that point. Plot those positions from above and the two lines explain the miss: only the muzzle line crosses the wall.

`AlwaysSpawn` governs collision handling at spawn. The projectile can still hit cover during flight. To aim at the visible surface under the reticle, query along the camera sightline first and have the server check the path from the muzzle to that candidate point. Test by moving steadily out from cover and watching for the first frame in which the muzzle path clears the edge.

<figure class="archive-figure">
  <img src="../../labs/archive-figures/gas-scenario-037-en.svg" width="960" height="320" loading="lazy" decoding="async" alt="Overhead view of the camera and muzzle aiming toward the same far point. Only the muzzle path intersects cover.">
  <figcaption>Plot the camera sightline, the far point in code and the muzzle path on the same plane. Cover intersects the muzzle path.</figcaption>
</figure>

## Follow-up

If the camera and muzzle are on opposite sides of a half-open door, how should the reticle communicate that the target is visible but obstructed?
