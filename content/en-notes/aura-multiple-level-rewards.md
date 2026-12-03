---
title: "One XP award takes you up two levels. Which two reward rows do you read?"
subtitle: "Work through an XP grant that crosses two level boundaries to check the reward table's indexing convention."
kind: "课程对读"
group: "Aura · Experience and Leveling Up"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura XP level thresholds attribute points spell points multi-level rewards table index"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Computing levels gained and summing rewards", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L206-L235"}, {"label": "Looking up rewards by level", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L140-L154"}, {"label": "Instructor's commit for lesson 2", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/034289d3ca474f7bcb4232437474dac6d55d8b14"}, {"label": "Instructor's commit for lesson 12", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/f197fc9fcedfd461c6be022de023d3a18a5adf5d"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/18a2b3501cf558f6480d141b33fb8c4fa6ef5d61"}]
---

A quest raises the character two levels, but the HUD plays one level-up effect. The number of animations tells you little about whether both rewards were granted. A test that gains just one level at a time can miss an indexing error.

## Which level does a reward row describe?

Aura adds the incoming XP to the existing total, finds the new level, and subtracts the previous level to get the number of levels gained. On a jump from level three to five, the loop looks up rows **three and four**. Each row here rewards leaving that level. A table authored as rewards for reaching a level would be shifted by one. The loop adds attribute points and spell points independently, so the two reward curves can differ. [Computing levels gained and summing rewards](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L206-L235) · [Looking up rewards by level](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L140-L154)

## Choose numbers that expose a wrong row

Give row three two attribute points and one spell point. Give row four five attribute points and three spell points. The jump from three to five should award seven attribute points and four spell points. If all rows grant one, the wrong pair could look right. Now split the same XP into two awards that cross the same boundaries. Compare both final point balances and total XP.

In *Experience and Leveling Up*, lesson 12 covers the reward fields and level-up near 11:07 (captions through 21:56); lesson 2 covers threshold lookup near 10:03 (through 16:10). The sample rewards above are test data.
