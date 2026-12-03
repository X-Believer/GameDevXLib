---
title: "A player selects a passive skill and then an active slot. Should the menu submit the change?"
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

A player chooses a passive aura and then clicks the slot bound to their main attack. If that click immediately replaced the attack, a routine selection mistake would change the entire loadout. Aura separates entering slot selection from confirming a compatible destination.

## Three identities in one click

The selected ability tag looks up the spell's `AbilityType`. The slot has its own `SlotTag`, and the type accepted by that row arrives as another argument. `SpellRowGlobePressed` first checks whether the menu is waiting for a slot. It then compares the spell type with the accepted type using an exact tag match. Only a match sends the equip request. The slot tag answers “where?” and the type check answers “what fits there?” [Entering slot selection and checking the ability type](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L126-L148)

## What happens if the player changes their mind?

Selecting another spell while a slot selection is pending broadcasts the stop-waiting notification and clears the pending state. Try clicking an empty slot without pressing Equip, pairing a passive spell with an active slot, and switching spells before selecting the original slot. Finish with a valid pairing. For each input, check both whether a request was sent and whether the highlighting cleared. This verifies the ordinary menu path; the authoritative equip operation has its own checks. [Canceling slot selection when another spell is selected](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L63-L73)

In *Spell Menu*, lesson 29 compares types near 15:23 and lesson 30 discusses occupied slots near 14:50. The captions end at 22:46 and 42:03. The companion hotbar article follows the result after an equip succeeds.
