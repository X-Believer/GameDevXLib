---
title: "Why Wait for Attribute Changes to Refill Health After Level-Up?"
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

Suppose a character has 30/100 health before leveling up and reaches a new maximum health of 120 afterward. Filling current health immediately against the maximum already read in hand, before the maximum itself updates, can leave the HUD showing 100/120. The issue comes from the two numbers changing at different instants, so each figure can look valid when read on its own while the pair falls short of the intended result.

<span id="wait-until-the-right-maximum-is-available" aria-hidden="true"></span>
## Deferring Refills Until the New Maximum Arrives

One implementation records separate pending-refill flags for health and mana along the level-up path rather than mutating current values right away. When `PostAttributeChange` receives the corresponding maximum-value change, it checks that resource's flag, sets the current value to the new maximum only when the flag is active, and then clears the flag. Keeping separate flags for health and mana means that if health updates first, it does not consume a pending mana refill that is still waiting on its own maximum change. Equipment changes can adjust the same maximum and flow through the same attribute callback, with the flag indicating whether a level-up refill intent is present. [Setting the two pending refill flags](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L218-L235) · [Consuming the flag when its maximum changes](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L290-L304)

<span id="what-if-one-maximum-stays-the-same" aria-hidden="true"></span>
## Edge Case Check When a Maximum Stays Unchanged

To examine how the flow behaves, set up three cases: leveling up while raising both maxima, equipping an item that raises only maximum health without leveling up, and leveling up while one maximum stays fixed. The third case warrants close attention because if the expected maximum change does not occur, it is unclear when the corresponding flag gets cleared. If the flag lingers until a later equipment change triggers the callback and consumes it, the character could receive a refill at an unexpected moment. This outcome is a deduction from the current logic, and whether it happens in practice depends on the project's curves and actual callback ordering. Drawing on the Attribute Points lesson 5 captions around 04:05 on recording the refill request (running to 14:12) and the 30/100 archive exercise used to separate old and new maxima, logging the exact order of flag set and clear events helps clarify what occurred.
