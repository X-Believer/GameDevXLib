---
title: "Why fill in the damage data before FinishSpawning?"
subtitle: "Deferred spawning separates allocating an instance from finishing construction."
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FGameplayEffectSpecHandle DamageEffectSpecHandle"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · Projectile->FinishSpawning(MuzzleTransform)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L101"}, {"label": "GDProjectile.h · FGameplayEffectSpecHandle DamageEffectSpecHandle", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/GDProjectile.h#L23"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-037", "gas-scenario-039", "gas-9"]
interviewScenario: "A refactor assigns the projectile fields after FinishSpawning. What assumptions would you retest if its collision shape overlaps a target at birth?"
---

## Concepts

Deferred spawning separates allocating an instance from finishing construction. Invalid asset configuration can prevent initialization from completing.

## Suggested answer

The current sequence creates the outgoing effect spec, sets Data.Damage, calls SpawnActorDeferred, assigns DamageEffectSpecHandle and Range, and only then calls FinishSpawning. Construction scripts or early gameplay callbacks can therefore see the inputs. Measure the actual Blueprint collision order. With the muzzle overlapping a target, record handle validity during construction, BeginPlay, and the first hit. Also try missing effect and projectile classes. A defensive change would validate the spec and spawn result before dereferencing either.

## Follow-up

If one activation produces several projectiles, which per-projectile inputs should be available before each spawn finishes?
