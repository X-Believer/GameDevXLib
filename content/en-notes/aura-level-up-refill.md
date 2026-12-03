---
title: "When leveling up raises maximum health, when should the character heal?"
subtitle: "Leveling up and receiving the new maximum are separate events. Aura carries the refill request between them."
kind: "课程对读"
group: "Aura · Attribute Points"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura PostAttributeChange level up MaxHealth MaxMana refill event order derived attributes"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Setting the two pending refill flags", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L218-L235"}, {"label": "Consuming the flag when its maximum changes", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L290-L304"}, {"label": "Instructor's commit for lesson 5", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/05fa47d72ccd71a6d36a0f32cad1e304b2141311"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/8befb03f403885ff0147accdf6d0c17e91767dc6"}]
---

A character has 30/100 health and levels up to a new maximum of 120. Filling health immediately from the old maximum can leave the HUD reading 100/120. Both values might be individually correct at the instant they were read.

## Wait until the right maximum is available

The level-up path sets separate pending flags for health and mana. When `PostAttributeChange` sees the corresponding maximum change, it checks the relevant flag, sets the current resource to its new maximum and clears that flag. If health updates first, it leaves the pending mana refill in place. Equipment can change the same maximum and reach the same callback; the flag identifies the outstanding level-up request. [Setting the two pending refill flags](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L218-L235) · [Consuming the flag when its maximum changes](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L290-L304)

## What if one maximum stays the same?

Try three cases. Raise both maxima on level-up. Equip an item that raises only maximum health without a level-up. Then level up while one maximum stays fixed. In the third case, record when the corresponding flag is cleared. If it survives until a later equipment change, the player might receive an unexpected refill. Whether that happens depends on the configured curves and actual callback order. Log the set and clear events before diagnosing the outcome.

The *Attribute Points* lesson 5 captions discuss recording the refill request near 04:05 and end at 14:12. The 30/100 example is an archive exercise.
