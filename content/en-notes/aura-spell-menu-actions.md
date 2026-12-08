---
title: "When Spell Points Hit Zero, Why Should Equip Stay Available?"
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

<span id="the-menus-decision-table" aria-hidden="true"></span>
## Separating Spend Rules From Equip Slot Selection

Once a player spends their final available spell point in a menu, spending more points should be disabled, yet placing an already learned spell onto a hotbar remains a completely valid action. If the UI relies on a single shared “can interact” flag, those two distinct intents get locked together, preventing players from equipping unlocked spells simply because their point balance reached zero.

Looking at how `ShouldEnableButtons` branches, spending a point consumes a resource, whereas choosing an equip slot changes where a learned spell is placed, and only the first action depends on the spell point balance. Rather than letting a zero balance block hotbar assignment, the menu logic needs to evaluate each action against its own conditions. [Button rules for ability status and point balance](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L173-L203)

| Current status | Can spend a spell point? | Can choose an equip slot? |
| --- | --- | --- |
| Locked | No | No |
| Eligible | With at least one point | No |
| Unlocked | With at least one point | Yes |
| Equipped | With at least one point | Yes |

This table describes UI visibility states; actual ability grants and modifications should still be verified separately on the ASC. For reference within the Spell Menu series, button states appear in lesson 20 near 25:29 (captions through 39:21), selected ability and point handling in lesson 21 near 09:01 (through 12:14), and actual point spending in lesson 22 near 16:50 (through 29:55).

<span id="can-the-buttons-update-without-another-click" aria-hidden="true"></span>
## Refreshing Buttons and Descriptions Without Reselecting

When the menu controller subscribes to spell point changes, stores the updated balance, and recalculates both buttons along with the descriptions from the currently selected ability, the UI can reflect point shifts immediately. If reselecting a spell resolves a stale button state, it is worth inspecting the points callback first to confirm it routes into that same recalculation path. [Recomputing the selection when points change](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L43-L60)

To walk through how this behavior is meant to hold up in a test scenario:

* Select an unlocked spell and drop the point balance from one to zero while keeping the selection unchanged, checking that Spend disables while Equip stays available.
* Repeat the balance drop with an eligible but locked spell, confirming that equipping remains unavailable in that state as well.
