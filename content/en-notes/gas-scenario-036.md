---
title: "How would you show a shot immediately without displaying two projectiles?"
subtitle: "Visual prediction can be narrower than gameplay prediction."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDProjectile::AGDProjectile"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDProjectile.cpp · AGDProjectile::AGDProjectile", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDProjectile.cpp#L8"}, {"label": "GDGA_FireGun.cpp · SpawnActorDeferred<AGDProjectile>", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L97"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-035", "gas-scenario-037", "gas-9"]
interviewScenario: "A teammate proposes removing the authority guard so the client spawns a projectile as well. Predict what two players would see and propose a testable alternative."
---

## Concepts

Visual prediction can be narrower than gameplay prediction. Actor replication does not automatically reconcile two independently spawned actors.

## Suggested answer

The sample spawns AGDProjectile on the server. Its constructor enables replication and creates a ProjectileMovement component. A second instance spawned by the firing client can coexist with the incoming server replica. For visual feedback, one extension would render a local tracer with no damage path and match it to the authoritative result using a per-shot identifier. Fade or correct that tracer on reconciliation. Keep damage on the confirmed server instance. Under simulated latency, test a rejected shot and two rapid accepted shots. Count visible trails, server spawns, and target health changes separately.

## Follow-up

If the predicted trail already reached a wall while the server projectile is still in flight, which impact feedback would you defer?
