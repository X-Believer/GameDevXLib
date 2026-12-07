---
title: "Should the Menu Submit When You Pick a Passive Spell and Click an Active Slot?"
subtitle: "Trace a spell from selection to an equip request, checking the spell's type against the slot's accepted type."
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura spell menu passive active AbilityType SlotTag SpellRowGlobePressed equip request"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Entering slot selection and checking the ability type", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L126-L148"}, {"label": "Canceling slot selection when another spell is selected", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L63-L73"}, {"label": "Instructor's commit for lesson 29", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/e94c3dd6c0dadc5116473f03d7eaeb16bd58bfa5"}, {"label": "Instructor's commit for lesson 30", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/d7e129e4818fffd8b42f7bf354efc73df1a3a34c"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

Imagine a player selects a passive aura and then accidentally clicks the hotbar slot bound to their main attack. If that single click immediately overwrote the active spell, a routine misclick would silently rewrite the entire loadout. Aura's Spell Menu prevents this by splitting assignment into two distinct phases: entering slot selection and confirming a compatible destination.

<span id="three-identities-in-one-click" aria-hidden="true"></span>

## Separating Three Identities Inside One Slot Click

When `SpellRowGlobePressed` fires, the menu actually evaluates three separate pieces of identity data rather than treating the slot as a single monolithic target. The selected ability tag is used to look up the spell's `AbilityType`, the clicked slot carries its own `SlotTag`, and the spell type accepted by that row arrives as an independent argument. `SpellRowGlobePressed` first verifies whether the menu is actively waiting for a slot selection, and then performs an exact tag match between the spell's `AbilityType` and the row's accepted type—dispatching the equip request only when they align. Comparing only the spell name against the slot name would blur the line between where an ability goes (`SlotTag`) and what is actually permitted to fit there. [Entering slot selection and checking the ability type](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L126-L148)

<span id="what-happens-if-the-player-changes-their-mind" aria-hidden="true"></span>

## Handling Mid-Selection Switches and Verifying the Menu Path

A player might also click Equip and then select a different spell before ever clicking a target slot. In the personal implementation, entering a new selection flow broadcasts a stop-waiting notification and clears the pending state so a stale selection cannot leak into the next action. [Canceling slot selection when another spell is selected](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L63-L73)

To verify that this ordinary front-end menu path behaves cleanly before the authoritative equip operation runs its own checks, test the following sequence of inputs and note both whether an equip request fires and whether the slot highlighting clears:

1. Click an empty slot directly without pressing Equip first.
2. Select a passive spell, then click an active slot.
3. Enter slot selection, switch to another spell, and then click the original slot.
4. Finish with a valid same-type pairing as a control case.

For exact reference points in the Spell Menu material, Lesson 29 covers the type comparison around 15:23 (captions run to 22:46), while Lesson 30 examines occupied slot behavior around 14:50 (captions run to 42:03). The visual updates that happen once an equip request actually succeeds are covered in the companion hotbar refresh article.
