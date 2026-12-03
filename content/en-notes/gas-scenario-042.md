---
title: "Hitscan redesign: what makes a client-reported hit acceptable?"
subtitle: "TargetData transports a targeting result."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · SpawnActorDeferred<AGDProjectile>", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L97"}, {"label": "README.md · ServerSetReplicatedTargetData()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2162"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-041", "gas-scenario-043", "gas-9"]
interviewScenario: "The team wants to replace the sample projectile with a hitscan shot. The shooter saw a hit as the target passed behind moving cover. Which result should drive damage?"
---

## Concepts

TargetData transports a targeting result. Its authority, time basis, and tolerated error are gameplay decisions.

## Suggested answer

Establish the baseline: FireGun spawns a server projectile, and the README points to the separate GASShooter sample for hitscan. In a redesign, the client could show immediate aim feedback and submit a shot sequence, direction, and candidate hit. The server would check the equipped item, cadence, origin, and range, then resolve occlusion at an agreed time before applying damage. If the design includes lag compensation, define the history window. Test a moving door at several latencies and compare shooter feedback, server decisions, and health changes.

## Follow-up

Without historical collision snapshots, what tradeoff would you explain to the designer responsible for moving cover?
