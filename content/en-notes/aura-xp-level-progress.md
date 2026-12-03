---
title: "Why does the progress bar start over each level when total XP keeps rising?"
subtitle: "Adjacent cumulative XP thresholds define the interval shown by the HUD progress bar."
kind: "课程对读"
group: "Aura · Experience and Leveling Up"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura XP level threshold FindLevelForXP LevelUpInfo HUD progress normalized experience"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Finding the level from cumulative XP", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Data/LevelUpInfo.cpp#L6-L25"}, {"label": "Computing progress from adjacent thresholds", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L88-L107"}, {"label": "Instructor's commit for lesson 2", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/034289d3ca474f7bcb4232437474dac6d55d8b14"}, {"label": "Instructor's commit for lesson 10", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/b6339559413b7ebc76564241dd9081cce8dfa4a3"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/18a2b3501cf558f6480d141b33fb8c4fa6ef5d61"}]
---

A player earns one XP and a nearly full bar begins again near zero. The character stores cumulative XP, while the HUD shows the fraction of the current level completed. Those two quantities naturally behave differently at a level boundary.

## Calculate one bar by hand

Suppose the interval spans 100 to 260 total XP and the character has 140. That is 40 earned within an interval 160 points wide, so the bar should read 25%. Dividing 140 by 260 gives roughly 54% and never resets at the lower threshold. Aura uses `FindLevelForXP` first, looks up adjacent cumulative thresholds, then divides the XP above the lower threshold by their difference using floating-point arithmetic. [Finding the level from cumulative XP](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Data/LevelUpInfo.cpp#L6-L25) · [Computing progress from adjacent thresholds](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L88-L107)

## Test the threshold and the end of the table

For a threshold of 100, enter 99, 100 and 101 XP. Check whether level-up occurs at equality and inspect the fraction immediately afterward. Check the table for strictly increasing thresholds too: equal consecutive entries make the interval length zero. Treat maximum level as a separate display case. The lookup has its own stopping condition at the end of the array, where the UI may have no next threshold to show.

In *Experience and Leveling Up*, lesson 2 covers level lookup near 10:03 (captions through 16:10), and lesson 10 covers the HUD progress display (through 14:50). The 100 and 260 thresholds are illustrative.
