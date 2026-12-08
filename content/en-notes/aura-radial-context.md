---
title: "Why Arcane Shards Need a 20th Flag Bit for Impact Origin"
subtitle: "Arcane Shards lesson 11 traces radial damage settings from the ability defaults to the networked effect context."
kind: "课程对读"
group: "Aura · Arcane Shards"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "GAS Aura RadialDamageOrigin SerializeBits EffectContext Arcane Shards"
status: "字幕与提交对读"
sources: [{"label": "Instructor's lesson commit", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c415b295a43d96a5340ee36c49eaabbe0f1cc97a"}, {"label": "Constructing damage parameters", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraDamageGameplayAbility.cpp#L81-L87"}, {"label": "Writing the replication mask", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L72-L91"}]
---

<span id="what-must-each-shard-carry" aria-hidden="true"></span>

## What Information Must Each Shard Carry?

When an Aura player clicks the ground to cast Arcane Shards, the ability can deal area damage around several separate points. Suppose two shards land far apart and an enemy sits inside only the left shard's outer radius; both damage calculations can share the same ability radius settings, yet each calculation still needs its own shard impact position.

The ability asset supplies reusable radius defaults, while `GameplayEffectContext` carries the data for that specific damage application. When constructing parameters, the project records four fields: a flag indicating whether the hit deals radial damage, the inner radius, the outer radius, and the origin supplied by the current invocation. Sketching the two landing points first and identifying which three fields can match makes it easier to see which hit changes if a field goes missing once you inspect the bit flags and serialization. [Constructing damage parameters](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraDamageGameplayAbility.cpp#L81-L87) The English captions for this lesson contain 270 entries and end at 19:29.270.



## Why Write Twenty Flag Bits?

The later part of the lesson covers conditional serialization. Once radial damage is enabled, the serializer marks which optional fields have values to send, with the new flags placed at indices 16, 17, 18, and 19. [Writing the replication mask](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L72-L91)

Following a spoken bit count alone can introduce an off-by-one mistake, whereas the learning repository calls `Ar.SerializeBits(&RepBits, 20)`. Under zero-based indexing, covering index 19 requires twenty bits, and the mask carries only the flags while radii and origin are serialized separately according to those selected bits. [Reading fields selected by the mask](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AuraAbilityTypes.cpp#L175-L190)

<span id="catch-a-dropped-origin-and-an-incorrect-falloff-independently" aria-hidden="true"></span>

## How Can Serialization and Falloff Failures Be Tested Separately?

As a suggested round-trip check, enable radial damage, set the inner and outer radii to 100 and 300, set the origin to (50, 20, 0), and verify all four fields upon receipt. Repeat the check with the origin at world zero, since testing only world zero can hide a missing high bit when a default origin appears valid.

For a separate falloff check, place the target 200 units from the origin; assuming base damage of 80, minimum damage of 0, a linear falloff exponent of 1, and no obstruction or other resistance, the expected base contribution halfway between the radii is 40. The round-trip check tests serialization and the falloff check tests distance attenuation, each with its own failure condition; the referenced instructor lesson commit and final learning repository state come from separate sources, and both input sets are archive exercises.
