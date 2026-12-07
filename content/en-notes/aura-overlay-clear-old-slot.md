---
title: "Ghost Icons After Swapping GAS Skill Slots: Tracing UI Event Flows and Dual-Slot Updates"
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

When building an action bar on top of Unreal Engine's Gameplay Ability System (GAS), developers frequently encounter a revealing UI synchronization bug: dragging an equipped Fireball from Slot 1 to Slot 2 leaves the underlying Ability System Component cleanly bound only to Slot 2, yet the HUD still renders Fireball icons in both slots simultaneously. Rather than claiming this reproduces a defect in the official course build, we use this symptom as a diagnostic lens to examine how data changes propagate to the view layer. When backend bindings have already shifted cleanly, a lingering ghost icon usually points to an incomplete event broadcast that updated the destination without clearing the origin.

<span id="moving-a-spell-changes-two-cells" aria-hidden="true"></span>

## Dual-Broadcast Mechanics Across HUD and Spell Menus

A complete equipment success payload carries four essential pieces of data: the ability tag, its updated status, the destination slot (`SlotTag`), and the prior slot (`PreviousSlotTag`). If an Overlay controller reacts to a slot swap by broadcasting a single update aimed solely at the new `SlotTag`, the widget sitting in the old slot receives no notification and simply retains its previous visual state. To prevent this in a custom Overlay controller implementation, the callback must execute a two-step broadcast: first, it constructs an empty ability payload addressed to `PreviousSlotTag` to wipe the old slot clean, and immediately afterward, it broadcasts the actual ability data to refresh the target `SlotTag`. [Broadcasting updates for both hotbar slots](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L110-L125)

A parallel dual-update pattern governs the Spell Menu widget flow. When a player reassigns an already equipped ability inside the menu, the controller triggers a similar pair of slot updates while also exiting the slot-selection waiting state and clearing the active selection highlight. [Completing the equip action in the spell menu](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L150-L171) If testing reveals that a ghost icon lingers in either the Spell Tree or the main HUD—but not both—you should trace the specific widget subscriber that failed to handle the empty payload. Conversely, seeing duplicate icons on screen is never enough on its own to assume the server state is healthy; backend bindings still require direct verification.

<span id="test-the-very-first-equip-as-well" aria-hidden="true"></span>

## First-Time Equip Edge Cases and Regression Testing

Designing for a two-step broadcast introduces a natural edge case: equipping an unassigned ability for the very first time. Because no valid prior slot exists, a unified controller pipeline will still emit a payload targeting an invalid or empty `PreviousSlotTag`. Individual slot subscribers must therefore filter incoming broadcasts strictly against their own assigned slot tags, safely ignoring empty payloads that do not belong to them.

To verify both paths systematically, run a dedicated regression sequence—distinct from the diagnostic symptom scenario described at the outset. Start by equipping an unassigned Fireball directly into Slot 2, logging the fired events and confirming that only Slot 2 displays an icon. Next, move that Fireball from Slot 2 to Slot 1, verifying whether a clearing payload keyed to `PreviousSlotTag` properly reaches Slot 2 and leaves the HUD with a single active icon. Although this sequence moves in the opposite direction of our opening example, it cleanly exercises both initial assignment and cross-slot migration. If you are reviewing the original Aura course material to trace these mechanics, use the following subtitle ranges as structural signposts rather than exact event timestamps:

- **Lecture 30 (mid-section, subtitles up to 42:03)**: Handling occupied slots during reassignment.
- **Lecture 31 (approx. 03:16 to 09:51)**: Implementing the Overlay controller callback for equipment updates.
- **Lecture 32 (approx. 02:40 to 07:10)**: Reassigning action bar icons and refreshing widget visuals.
