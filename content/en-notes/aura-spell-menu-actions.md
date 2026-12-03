---
title: "Why should the Equip button stay available after you spend your last skill point?"
subtitle: "A small state table separates the ability to spend a spell point from the ability to equip a learned spell."
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura SpellMenu ShouldEnableButtons Eligible Unlocked Equipped spell points UI"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Button rules for ability status and point balance", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L173-L203"}, {"label": "Recomputing the selection when points change", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L43-L60"}, {"label": "Instructor's commit for lesson 20", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/3205c2d5d9505cdf1d2e60834acdb1be18df3e06"}, {"label": "Instructor's commit for lesson 21", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c75433479d47a527037253ae1b1ba13849ea8ecf"}, {"label": "Instructor's commit for lesson 22", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/baa579d54884550130b5c6dd76e07c4f2f8f60a3"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

Spending the last spell point should disable further spending. Moving an already learned spell onto the hotbar is still a valid action. One shared “can interact” flag would lock the two actions together.

## The menu's decision table

| Current status | Can spend a spell point? | Can choose an equip slot? |
| --- | --- | --- |
| Locked | No | No |
| Eligible | With at least one point | No |
| Unlocked | With at least one point | Yes |
| Equipped | With at least one point | Yes |

These are the branches in `ShouldEnableButtons`. Spending consumes a resource; equipping changes where a learned spell is placed. Only the first action depends on the point balance. [Button rules for ability status and point balance](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L173-L203)

## Can the buttons update without another click?

The menu controller subscribes to changes in spell points, stores the new value, and recalculates the two buttons and descriptions using the currently selected ability. Select an unlocked spell and change the point balance from one to zero while the selection stays put. Spend should disable and Equip should remain available. Repeat with an eligible spell, which should still be unavailable to equip. If reselecting the spell fixes an outdated button, inspect the points callback and its route into the recalculation. [Recomputing the selection when points change](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L43-L60)

See *Spell Menu* lesson 20 near 25:29 for button states (captions through 39:21), lesson 21 near 09:01 for selected ability and points (through 12:14), and lesson 22 near 16:50 for actual spending (through 29:55). The table describes the UI. Verify grant and modification separately on the ASC.
