---
title: "Which Two Reward Rows Should a Multi-Level XP Gain Look Up?"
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

A quest finishes, the HUD plays a single level-up effect, and the character jumps two levels at once. Counting animations does not tell you whether both level rewards arrived, and a bug in row lookup across multi-level jumps is easy to miss when tests only gain one level at a time.

<span id="which-level-does-a-reward-row-describe" aria-hidden="true"></span>
## Reward Row Semantics and Independent Point Totals

In this setup, Aura adds the incoming XP to the current total to find the new level and subtracts the previous level to get the count of levels gained, so a jump from level 3 to level 5 queries rows 3 and 4, where each row represents the reward for leaving that level.

If a designer authors the table as rewards for reaching a level instead, the rows shift by one even when the sheet looks sensible, while summing attribute points and spell points separately allows each reward track to follow its own curve. [Computing levels gained and summing rewards](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L206-L235) · [Looking up rewards by level](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L140-L154)

<span id="choose-numbers-that-expose-a-wrong-row" aria-hidden="true"></span>
## Asymmetric Test Values and Split-Grant Comparisons

Catching a shifted lookup requires distinct test numbers rather than uniform ones across rows, since a table filled with 1s can mask picking the wrong row; with row 3 granting 2 attribute points and 1 spell point and row 4 granting 5 attribute points and 3 spell points, jumping from level 3 to level 5 should add 7 attribute points and 4 spell points.

You can also split the same XP grant into two smaller awards crossing the same level boundaries and compare final point balances and total XP against the single-grant run to check for discrepancies; in Experience and Leveling Up, reward fields and level-up appear around 11:07 in lesson 12 (captions through 21:56) alongside threshold lookup around 10:03 in lesson 2 (through 16:10), and the sample values above are test data rather than balance recommendations.
