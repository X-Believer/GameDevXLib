---
title: "Why does replicating the damage origin for Arcane Shards take a twentieth flag bit?"
subtitle: "Arcane Shards lesson 11 traces radial damage settings from the ability defaults to the networked effect context."
kind: "课程对读"
group: "Aura · Arcane Shards"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "GAS Aura RadialDamageOrigin SerializeBits EffectContext Arcane Shards"
status: "字幕与提交对读"
sources: [{"label": "Instructor's lesson commit", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c415b295a43d96a5340ee36c49eaabbe0f1cc97a"}, {"label": "Constructing damage parameters", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraDamageGameplayAbility.cpp#L81-L87"}, {"label": "Writing the replication mask", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L72-L91"}]
---

An Aura player can click the ground to cast Arcane Shards, and the ability can deal area damage around several different points. Imagine that two shards land far apart and an enemy is inside only the left shard’s outer radius. Both damage calculations can use the same radius settings, but each calculation needs the position of its own shard. The `GameplayEffectContext` carries data for that damage application, while the ability asset supplies reusable defaults. Sketch the two impacts first. When you reach the bit flags and serialization, you can identify which hit changes if a field goes missing.

## What must each shard carry?

The lesson follows several shards landing at different positions. They can share the ability's inner and outer radius defaults, but each calculation needs its own impact origin. Aura records four fields: whether the hit deals radial damage, the inner radius, the outer radius and the origin supplied by this invocation. The effect context carries them to the damage calculation. Draw two landing points and identify which three fields can match. The English captions for this lesson contain 270 entries and end at 19:29.270. [Constructing damage parameters](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraDamageGameplayAbility.cpp#L81-L87)

## Why write twenty flag bits?

The latter part of the lesson covers conditional serialization. Once radial damage is enabled, the serializer marks which optional fields have values to send. The new flags occupy indices 16, 17, 18 and 19. The implementation calls `Ar.SerializeBits(&RepBits, 20)`: covering zero-based index 19 takes twenty bits. The mask only contains flags. The radii and origin are serialized separately according to the selected bits. This distinction resolves a possible off-by-one when following the spoken bit count. [Writing the replication mask](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L72-L91) · [Reading fields selected by the mask](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L175-L190)

## Catch a dropped origin and an incorrect falloff independently

For a suggested round-trip test, enable radial damage, set the radii to 100 and 300, and set the origin to (50, 20, 0). Compare all four fields on receipt. Repeat with the origin at world zero. Testing only zero can hide a missing high bit because a default origin looks correct. For a second check, place the target 200 units from the origin. With base damage 80, minimum damage zero and linear falloff exponent one, the expected base contribution halfway between the radii is 40, assuming no obstruction or other resistance. The first check tests serialization; the second tests falloff. These inputs are archive exercises. The listed sources distinguish the instructor's lesson commit from the learning repository's implementation.
