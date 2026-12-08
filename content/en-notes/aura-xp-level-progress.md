---
title: "Why Does the XP Bar Reset Near Zero When Total XP Keeps Rising?"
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

When a character goes from 100 to 101 XP, a nearly full progress bar can drop back near zero even though no UI data was lost. Character state tracks cumulative XP, whereas the bar displays progress within the current level bracket, so the two values behave differently right as a threshold is crossed.

<span id="calculate-one-bar-by-hand" aria-hidden="true"></span>

## Calculate a Level Bracket by Hand

Suppose an illustrative interval runs from 100 to 260 total XP and the character has 140 XP (100 and 260 are example figures chosen for easy arithmetic, not actual project thresholds). That puts the character 40 points into a span of 160 points, which corresponds to 25% of the bracket. Dividing 140 by 260 directly yields roughly 54% and never resets at the lower boundary.

In practice, Aura calls `FindLevelForXP` first to resolve the current level, looks up the adjacent cumulative thresholds, and then divides the XP above the lower threshold by the interval width using floating-point arithmetic [Finding the level from cumulative XP](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Data/LevelUpInfo.cpp#L6-L25) ·. [Computing progress from adjacent thresholds](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L88-L107) These mechanics align with *Experience and Leveling Up*, covering level lookup in lesson 2 near 10:03 (captions through 16:10) and HUD progress display in lesson 10 (through 14:50).

<span id="test-the-threshold-and-the-end-of-the-table" aria-hidden="true"></span>

## Check Thresholds, Monotonicity, and the End of the Table

Boundary inputs around a threshold—such as 99, 100, and 101 XP against a 100-point boundary—are worth testing closely. They show whether leveling happens upon reaching equality and what fraction appears right after the transition.

The threshold table should also be checked to ensure strictly increasing values, since two identical consecutive entries produce a zero-length interval. Maximum level warrants its own display handling as well: lookup logic has a stopping condition at the end of the array, while the HUD may have no next threshold to display, meaning normal-level behavior alone does not confirm the top end.
