---
title: "Why does moving Fireball from slot one to slot two leave an extra icon?"
subtitle: "A successful equip event identifies both the old slot and the new one. Each needs a different HUD update."
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura OverlayWidgetController hotbar slot reassignment AbilityEquipped UI events"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Broadcasting updates for both hotbar slots", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L110-L125"}, {"label": "Completing the equip action in the spell menu", "url": "https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L150-L171"}, {"label": "Instructor's commit for lesson 30", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/d7e129e4818fffd8b42f7bf354efc73df1a3a34c"}, {"label": "Instructor's commit for lesson 31", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c3050f40952709b4c4f2b89e83bd268eb2d8e92e"}, {"label": "Instructor's commit for lesson 32", "url": "https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/cb0bae2787107c78a3f78e3ca050b3a965536a90"}, {"label": "Shuyang Xing's chapter commit", "url": "https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

Move an equipped fireball from slot 1 to slot 2 on Aura’s hotbar. The ability system records slot 2, yet both cells show an icon. Compare the events each cell receives. The icon in slot 2 confirms that the new data arrived. For slot 1, look for the clear message carrying `PreviousSlotTag`.

After testing the move, equip a previously unslotted ability in an empty cell. The first placement should leave the other icons alone.

## Moving a spell changes two cells

The equip result carries the ability tag, status, destination slot and previous slot. The overlay controller first broadcasts an empty ability record addressed to `PreviousSlotTag`. It then broadcasts the actual ability's data addressed to `SlotTag`. Updating only the destination explains how a new icon can appear while the old one remains. The spell menu follows a similar two-step update and also ends slot selection and clears the selected spell. [Broadcasting updates for both hotbar slots](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L110-L125) · [Completing the equip action in the spell menu](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L150-L171)

## Test the very first equip as well

Moving an equipped spell gives the controller a valid previous slot. Equipping a spell for the first time typically does not. The controller still broadcasts the previous-slot update; each subscriber checks whether the event addresses its cell. Start with an empty loadout, equip Fireball in slot two, then move it to slot one. Log the two tags and the resulting icons on both operations. If only the tree or only the HUD retains an icon, follow that view's subscriber.

In *Spell Menu*, lesson 30 discusses occupied slots midway through (captions through 42:03). Lesson 31 covers the overlay callback near 03:16 (through 09:51), and lesson 32 covers icon reassignment near 02:40 (through 07:10).
